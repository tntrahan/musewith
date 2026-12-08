"use strict";(()=>{function Er(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function en(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function Di(t){let{r:e,g:o,b:n}=Er(t);return .2126*en(e)+.7152*en(o)+.0722*en(n)}function Wt(t,e){let o=Di(t),n=Di(e),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function on(t){let{r:e,g:o,b:n}=Er(t),r=en(e),i=en(o),s=en(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=b=>b>.008856?Math.cbrt(b):7.787*b+16/116,p=d(a),u=d(l),m=d(c);return{l:116*u-16,a:500*(p-u),b:200*(u-m)}}function fa({r:t,g:e,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function co(t,e,o){let n=Er(t),r=Er(e);return fa({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function nn(t,e,o=4.5){let r=e.every(i=>Di(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=co(t,r,i/100);if(e.every(a=>Wt(s,a)>=o))return s}return r}function Eo(t,e,o,n=4.5){for(let r=0;r<=100;r++){let i=co(t,o,r/100);if(e.every(s=>Wt(i,s)>=n))return i}return null}function $r(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,r=u=>u**3>.008856?u**3:(u-16/116)/7.787,i=r(o)*.95047,s=r(e),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,p]=l.map(u=>{let m=Math.max(0,Math.min(1,u));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return fa({r:c,g:d,b:p})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ga=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ba=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ar=globalThis,Mr=Ar.ShadowRoot&&(Ar.ShadyCSS===void 0||Ar.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Hi=Symbol(),wa=new WeakMap,On=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Hi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(Mr&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=wa.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&wa.set(o,e))}return e}toString(){return this.cssText}},va=t=>new On(typeof t=="string"?t:t+"",void 0,Hi),mt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[i+1],t[0]);return new On(o,t,Hi)},ya=(t,e)=>{if(Mr)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),r=Ar.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,t.appendChild(n)}},Vi=Mr?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return va(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Tp,defineProperty:Rp,getOwnPropertyDescriptor:Op,getOwnPropertyNames:_p,getOwnPropertySymbols:zp,getPrototypeOf:Pp}=Object,Tr=globalThis,xa=Tr.trustedTypes,Ip=xa?xa.emptyScript:"",Fp=Tr.reactiveElementPolyfillSupport,_n=(t,e)=>t,zn={toAttribute(t,e){switch(e){case Boolean:t=t?Ip:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},Rr=(t,e)=>!Tp(t,e),ka={attribute:!0,type:String,converter:zn,reflect:!1,useDefault:!1,hasChanged:Rr};Symbol.metadata??=Symbol("metadata"),Tr.litPropertyMetadata??=new WeakMap;var Xe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=ka){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,o);r!==void 0&&Rp(this.prototype,e,r)}}static getPropertyDescriptor(e,o,n){let{get:r,set:i}=Op(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ka}static _$Ei(){if(this.hasOwnProperty(_n("elementProperties")))return;let e=Pp(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_n("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_n("properties"))){let o=this.properties,n=[..._p(o),...zp(o)];for(let r of n)this.createProperty(r,o[r])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)o.unshift(Vi(r))}else e!==void 0&&o.push(Vi(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ya(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:zn).toAttribute(o,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,o){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:zn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,o,n,r=!1,i){if(e!==void 0){let s=this.constructor;if(r===!1&&(i=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??Rr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Xe.elementStyles=[],Xe.shadowRootOptions={mode:"open"},Xe[_n("elementProperties")]=new Map,Xe[_n("finalized")]=new Map,Fp?.({ReactiveElement:Xe}),(Tr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wi=globalThis,Ca=t=>t,Or=Wi.trustedTypes,Sa=Or?Or.createPolicy("lit-html",{createHTML:t=>t}):void 0,qi="$lit$",Ke=`lit$${Math.random().toFixed(9).slice(2)}$`,Ui="?"+Ke,Bp=`<${Ui}>`,Mo=document,In=()=>Mo.createComment(""),Fn=t=>t===null||typeof t!="object"&&typeof t!="function",Gi=Array.isArray,Ta=t=>Gi(t)||typeof t?.[Symbol.iterator]=="function",ji=`[ 	
\f\r]`,Pn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,La=/-->/g,Ea=/>/g,$o=RegExp(`>|${ji}(?:([^\\s"'>=/]+)(${ji}*=${ji}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),$a=/'/g,Aa=/"/g,Ra=/^(?:script|style|textarea|title)$/i,Yi=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),st=Yi(1),Oa=Yi(2),_a=Yi(3),Jt=Symbol.for("lit-noChange"),Tt=Symbol.for("lit-nothing"),Ma=new WeakMap,Ao=Mo.createTreeWalker(Mo,129);function za(t,e){if(!Gi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Sa!==void 0?Sa.createHTML(e):e}var Pa=(t,e)=>{let o=t.length-1,n=[],r,i=e===2?"<svg>":e===3?"<math>":"",s=Pn;for(let a=0;a<o;a++){let l=t[a],c,d,p=-1,u=0;for(;u<l.length&&(s.lastIndex=u,d=s.exec(l),d!==null);)u=s.lastIndex,s===Pn?d[1]==="!--"?s=La:d[1]!==void 0?s=Ea:d[2]!==void 0?(Ra.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=$o):d[3]!==void 0&&(s=$o):s===$o?d[0]===">"?(s=r??Pn,p=-1):d[1]===void 0?p=-2:(p=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?$o:d[3]==='"'?Aa:$a):s===Aa||s===$a?s=$o:s===La||s===Ea?s=Pn:(s=$o,r=void 0);let m=s===$o&&t[a+1].startsWith("/>")?" ":"";i+=s===Pn?l+Bp:p>=0?(n.push(c),l.slice(0,p)+qi+l.slice(p)+Ke+m):l+Ke+(p===-2?a:m)}return[za(t,i+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Bn=class t{constructor({strings:e,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=e.length-1,l=this.parts,[c,d]=Pa(e,o);if(this.el=t.createElement(c,n),Ao.currentNode=this.el.content,o===2||o===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=Ao.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(qi)){let u=d[s++],m=r.getAttribute(p).split(Ke),b=/([.?@])?(.*)/.exec(u);l.push({type:1,index:i,name:b[2],strings:m,ctor:b[1]==="."?zr:b[1]==="?"?Pr:b[1]==="@"?Ir:Ro}),r.removeAttribute(p)}else p.startsWith(Ke)&&(l.push({type:6,index:i}),r.removeAttribute(p));if(Ra.test(r.tagName)){let p=r.textContent.split(Ke),u=p.length-1;if(u>0){r.textContent=Or?Or.emptyScript:"";for(let m=0;m<u;m++)r.append(p[m],In()),Ao.nextNode(),l.push({type:2,index:++i});r.append(p[u],In())}}}else if(r.nodeType===8)if(r.data===Ui)l.push({type:2,index:i});else{let p=-1;for(;(p=r.data.indexOf(Ke,p+1))!==-1;)l.push({type:7,index:i}),p+=Ke.length-1}i++}}static createElement(e,o){let n=Mo.createElement("template");return n.innerHTML=e,n}};function To(t,e,o=t,n){if(e===Jt)return e;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Fn(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(t),r._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(e=To(t,r._$AS(t,e.values),r,n)),e}var _r=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,r=(e?.creationScope??Mo).importNode(o,!0);Ao.currentNode=r;let i=Ao.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new rn(i,i.nextSibling,this,e):l.type===1?c=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(c=new Fr(i,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=Ao.nextNode(),s++)}return Ao.currentNode=Mo,r}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},rn=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,r){this.type=2,this._$AH=Tt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=To(this,e,o),Fn(e)?e===Tt||e==null||e===""?(this._$AH!==Tt&&this._$AR(),this._$AH=Tt):e!==this._$AH&&e!==Jt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ta(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Tt&&Fn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Mo.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Bn.createElement(za(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new _r(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(e){let o=Ma.get(e.strings);return o===void 0&&Ma.set(e.strings,o=new Bn(e)),o}k(e){Gi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of e)r===o.length?o.push(n=new t(this.O(In()),this.O(In()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=Ca(e).nextSibling;Ca(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ro=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,r,i){this.type=1,this._$AH=Tt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Tt}_$AI(e,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)e=To(this,e,o,0),s=!Fn(e)||e!==this._$AH&&e!==Jt,s&&(this._$AH=e);else{let a=e,l,c;for(e=i[0],l=0;l<i.length-1;l++)c=To(this,a[n+l],o,l),c===Jt&&(c=this._$AH[l]),s||=!Fn(c)||c!==this._$AH[l],c===Tt?e=Tt:e!==Tt&&(e+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(e)}j(e){e===Tt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},zr=class extends Ro{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Tt?void 0:e}},Pr=class extends Ro{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Tt)}},Ir=class extends Ro{constructor(e,o,n,r,i){super(e,o,n,r,i),this.type=5}_$AI(e,o=this){if((e=To(this,e,o,0)??Tt)===Jt)return;let n=this._$AH,r=e===Tt&&n!==Tt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==Tt&&(n===Tt||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Fr=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){To(this,e)}},Ia={M:qi,P:Ke,A:Ui,C:1,L:Pa,R:_r,D:Ta,V:To,I:rn,H:Ro,N:Pr,U:Ir,B:zr,F:Fr},Np=Wi.litHtmlPolyfillSupport;Np?.(Bn,rn),(Wi.litHtmlVersions??=[]).push("3.3.3");var Fa=(t,e,o)=>{let n=o?.renderBefore??e,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new rn(e.insertBefore(In(),i),i,void 0,o??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xi=globalThis,uo=class extends Xe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Fa(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Jt}};uo._$litElement$=!0,uo.finalized=!0,Xi.litElementHydrateSupport?.({LitElement:uo});var Dp=Xi.litElementPolyfillSupport;Dp?.({LitElement:uo});(Xi.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ba=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Hp(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Oo(t,e,o="vertical",n="smooth"){let r=Hp(t,e),i=r.top+e.scrollTop,s=r.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?e.scrollTo({top:i,behavior:n}):i+t.clientHeight>d&&e.scrollTo({top:i-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ft(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,r)=>{let{update:i}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),p=this[c];d!==p&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,p)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vp=Object.defineProperty,jp=Object.getOwnPropertyDescriptor,Na=t=>{throw TypeError(t)},f=(t,e,o,n)=>{for(var r=n>1?void 0:n?jp(e,o):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(r=(n?s(e,o,r):s(r))||r);return n&&r&&Vp(e,o,r),r},Da=(t,e,o)=>e.has(t)||Na("Cannot "+o),Ha=(t,e,o)=>(Da(t,e,"read from private field"),o?o.call(t):e.get(t)),Va=(t,e,o)=>e.has(t)?Na("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),ja=(t,e,o,n)=>(Da(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $t=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wp={attribute:!0,type:String,converter:zn,reflect:!1,hasChanged:Rr},qp=(t=Wp,e,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function E(t){return(e,o)=>typeof o=="object"?qp(t,e,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Nt(t){return E({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var _o=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ht(t,e){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return _o(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return _o(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Up=mt`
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
`,Gp=/;\s+$/;function Yp(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Wa(t){let{property:e,value:o,element:n}=t;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Gp)||(r+=";"),r+=" ");let i=`${e}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Br,Rt=class extends uo{constructor(){super(),Va(this,Br,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Up,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){Ha(this,Br)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),ja(this,Br,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=Wa({property:Yp(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=Wa({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Br=new WeakMap;f([E()],Rt.prototype,"dir",2);f([E()],Rt.prototype,"lang",2);f([E({type:Boolean,reflect:!0,attribute:"did-ssr"})],Rt.prototype,"didSSR",2);var Ki=new Set,sn=new Map,Ze,Zi="ltr",Ji="en",qa=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(qa){let t=new MutationObserver(Ua);Zi=document.documentElement.dir||"ltr",Ji=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Nn(...t){t.map(e=>{let o=e.$code.toLowerCase();sn.has(o)?sn.set(o,Object.assign(Object.assign({},sn.get(o)),e)):sn.set(o,e),Ze||(Ze=e)}),Ua()}function Ua(){qa&&(Zi=document.documentElement.dir||"ltr",Ji=document.documentElement.lang||navigator.language),[...Ki.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Nr=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ki.add(this.host)}hostDisconnected(){Ki.delete(this.host)}dir(){return`${this.host.dir||Zi}`.toLowerCase()}lang(){let e=`${this.host.lang||Ji}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ze?Ze.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=sn.get(`${i}-${s}`),l=sn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[e]||i&&i[e]||o.includeFallback&&Ze&&Ze[e])}term(e,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(Ze&&Ze[e])i=Ze[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i=="function"?i(...o):i}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ga={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Nn(Ga);var Ya=Ga;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends Nr{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Nn(Ya);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var be={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},po=t=>(...e)=>({_$litDirective$:t,values:e}),Pe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ot=po(class extends Pe{constructor(t){if(super(t),t.type!==be.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let r=!!e[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pe=class extends Rt{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new qt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Oo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Oo(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,r=t+n;for(;t<this.tabs.length;){if(o=this.tabs[r]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Oo(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new ga({name:o.panel})),this.dispatchEvent(new ba({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return st`
      <div
        part="base tab-group"
        class=${Ot({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?st`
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

          ${this.hasScrollControls?st`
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
    `}};pe.css=Ba;f([ht(".tab-group")],pe.prototype,"tabGroup",2);f([ht(".body slot")],pe.prototype,"defaultSlot",2);f([ht(".nav")],pe.prototype,"nav",2);f([Nt()],pe.prototype,"hasScrollControls",2);f([E({reflect:!0})],pe.prototype,"active",2);f([E()],pe.prototype,"placement",2);f([E()],pe.prototype,"activation",2);f([E({attribute:"without-scroll-controls",type:Boolean})],pe.prototype,"withoutScrollControls",2);f([ft("active")],pe.prototype,"updateActiveTab",1);f([ft("withoutScrollControls",{waitUntilFirstUpdate:!0})],pe.prototype,"updateScrollControls",1);pe=f([$t("wa-tab-group")],pe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xp=0,ho=class extends Rt{constructor(){super(...arguments),this.attrId=++Xp,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return st`
      <div
        part="base tab-panel"
        class=${Ot({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ho.css=Xa;f([E({reflect:!0})],ho.prototype,"name",2);f([E({type:Boolean,reflect:!0})],ho.prototype,"active",2);f([E({reflect:!0})],ho.prototype,"role",2);f([ft("active")],ho.prototype,"handleActiveChange",1);ho=f([$t("wa-tab-panel")],ho);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kp=0,we=class extends Rt{constructor(){super(...arguments),this.attrId=++Kp,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,st`
      <div
        part="base tab"
        class=${Ot({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};we.css=Ka;f([ht(".tab")],we.prototype,"tab",2);f([E({reflect:!0})],we.prototype,"panel",2);f([E({type:Boolean,reflect:!0})],we.prototype,"active",2);f([E({type:Boolean,reflect:!0})],we.prototype,"disabled",2);f([E({type:Number,reflect:!0})],we.prototype,"tabIndex",2);f([E({reflect:!0})],we.prototype,"slot",2);f([E({reflect:!0})],we.prototype,"role",2);f([ft("active")],we.prototype,"handleActiveChange",1);f([ft("disabled")],we.prototype,"handleDisabledChange",1);we=f([$t("wa-tab")],we);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dr=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let r in e.validity){if(r==="valid")continue;let i=r;e.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zp=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Gt=class extends Rt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Hr))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Zp()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of t){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Gt.formAssociated=!0;f([E({reflect:!0})],Gt.prototype,"name",2);f([E({type:Boolean})],Gt.prototype,"disabled",2);f([E({state:!0,attribute:!1})],Gt.prototype,"valueHasChanged",2);f([E({state:!0,attribute:!1})],Gt.prototype,"hasInteracted",2);f([E({attribute:"custom-error",reflect:!0})],Gt.prototype,"customError",2);f([E({attribute:!1,state:!0,type:Object})],Gt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za={small:"s",medium:"m",large:"l"},Ja=new Set;function Ie(t,e){e in Za&&!Ja.has(`${t}:${e}`)&&(Ja.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Za[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mo=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fe=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vr=mt`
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
 */var le=t=>t??Tt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var el=Symbol.for(""),Jp=t=>{if(t?.r===el)return t?._$litStatic$};var Qi=(t,...e)=>({_$litStatic$:e.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[r+1],t[0]),r:el}),tl=new Map,ts=t=>(e,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(i=o[c],(r=Jp(i))!==void 0);)l+=r+e[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(e[n]),d){let p=s.join("$$lit$$");(e=tl.get(p))===void 0&&(s.raw=s,tl.set(p,e=s)),o=a}return t(e,...o)},jr=ts(st),E1=ts(Oa),$1=ts(_a);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vt=class extends Gt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new mo(this,"[default]","start","end"),this.localize=new qt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Dr()]}handleSizeChange(){Ie(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),t.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===t&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Hr)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,r=!1;[...t].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Qi`a`:Qi`button`;return jr`
      <${e}
        part="base button"
        class=${Ot({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${le(t?void 0:this.disabled)}
        type=${le(t?void 0:this.type)}
        title=${this.title}
        name=${le(t?void 0:this.name)}
        value=${le(t?void 0:this.value)}
        href=${le(t?this.href:void 0)}
        target=${le(t?this.target:void 0)}
        download=${le(t?this.download:void 0)}
        rel=${le(t&&this.rel?this.rel:void 0)}
        role=${le(t?void 0:"button")}
        aria-disabled=${le(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?jr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?jr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};vt.shadowRootOptions={...Gt.shadowRootOptions,delegatesFocus:!0};vt.css=[Qa,Vr,Fe];f([ht(".button")],vt.prototype,"button",2);f([ht("slot:not([name])")],vt.prototype,"labelSlot",2);f([Nt()],vt.prototype,"invalid",2);f([Nt()],vt.prototype,"isIconButton",2);f([E()],vt.prototype,"title",2);f([E({reflect:!0})],vt.prototype,"variant",2);f([E({reflect:!0})],vt.prototype,"appearance",2);f([E({reflect:!0})],vt.prototype,"size",2);f([ft("size")],vt.prototype,"handleSizeChange",1);f([E({attribute:"with-caret",type:Boolean,reflect:!0})],vt.prototype,"withCaret",2);f([E({attribute:"with-start",type:Boolean})],vt.prototype,"withStart",2);f([E({attribute:"with-end",type:Boolean})],vt.prototype,"withEnd",2);f([E({type:Boolean})],vt.prototype,"disabled",2);f([E({type:Boolean,reflect:!0})],vt.prototype,"loading",2);f([E({type:Boolean,reflect:!0})],vt.prototype,"pill",2);f([E()],vt.prototype,"type",2);f([E({reflect:!0})],vt.prototype,"name",2);f([E({reflect:!0})],vt.prototype,"value",2);f([E({reflect:!0})],vt.prototype,"href",2);f([E()],vt.prototype,"target",2);f([E()],vt.prototype,"rel",2);f([E()],vt.prototype,"download",2);f([E({attribute:"formaction"})],vt.prototype,"formAction",2);f([E({attribute:"formenctype"})],vt.prototype,"formEnctype",2);f([E({attribute:"formmethod"})],vt.prototype,"formMethod",2);f([E({attribute:"formnovalidate",type:Boolean})],vt.prototype,"formNoValidate",2);f([E({attribute:"formtarget"})],vt.prototype,"formTarget",2);f([ft("disabled",{waitUntilFirstUpdate:!0})],vt.prototype,"handleDisabledChange",1);f([ft("href")],vt.prototype,"handleHrefChange",1);f([ft("loading",{waitUntilFirstUpdate:!0})],vt.prototype,"handleLoadingChange",1);vt=f([$t("wa-button")],vt);vt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ol=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var es=class extends Rt{constructor(){super(...arguments),this.localize=new qt(this)}render(){return st`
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
    `}};es.css=ol;es=f([$t("wa-spinner")],es);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nl=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rl=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var il=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var os="",ns="";function fo(){return os||(os=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),os}function Dn(){return ns||(ns=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),ns}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qp="",rs="";function sl(){return Qp.replace(/\/$/,"")}function th(t){rs=t}function al(){if(!rs){let t=document.querySelector("[data-fa-kit-code]");t&&th(t.getAttribute("data-fa-kit-code")||"")}return rs}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ll="7.3.0";function is(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function eh(t,e,o){let n=is(t,e,o),r=sl();if(r)return`${r}/${n}/${t}.svg`;let i=al();return i.length>0?`https://ka-p.fontawesome.com/releases/v${ll}/svgs/${n}/${t}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${ll}/svgs/${n}/${t}.svg`}var oh={name:"default",resolver:(t,e,o)=>eh(t,e||fo(),o||Dn()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||fo(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...t.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},cl=oh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dl={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function nh(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Hn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},ul=new Map,rh={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Hn[o]??Hn.solid)[t]??Hn.regular[t]??Hn.regular["circle-question"];return l?nh(l):""},r=is(t,fo(),Dn()),i=dl[r];if(!i)return n();let s=ul.get(r);return s||(s=i().then(a=>a.default,()=>{}),ul.set(r,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Vn=rh;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wr=[cl,Vn],ss=new Set;function as(t){ss.add(t)}function ls(t){ss.delete(t)}function jn(t){return Wr.find(e=>e.name===t)}function qr(t,e){pl(t),Wr.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),ss.forEach(o=>{o.library===t&&o.setIcon()})}function pl(t){Wr=Wr.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:E2}=Ia;var hl=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var ml=t=>t.strings===void 0;var ih={},fl=(t,e=ih)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wn=Symbol(),Ur=Symbol(),cs,ds=new Map,Yt=class extends Rt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=st`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Wn:Ur}catch{return Ur}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Wn;cs||(cs=new DOMParser);let s=cs.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Wn}catch{return Wn}}}connectedCallback(){super.connectedCallback(),as(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),ls(this)}async getIconSource(){let t=jn(this.library),e=this.family||fo();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?jn(this.library):void 0;if(!t){this.svg=null;return}let n=ds.get(t);n||(n=this.resolveIcon(t,o),ds.set(t,n));let r=await n;r===Ur&&ds.delete(t);let i=await this.getIconSource();if(t===i.url){if(hl(r)){this.svg=r;return}switch(r){case Ur:case Wn:this.svg=null,this.dispatchEvent(new nl);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new rl)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=jn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:st`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Yt.css=il;f([Nt()],Yt.prototype,"svg",2);f([E({reflect:!0})],Yt.prototype,"name",2);f([E({reflect:!0})],Yt.prototype,"family",2);f([E({reflect:!0})],Yt.prototype,"variant",2);f([E({reflect:!0})],Yt.prototype,"canvas",2);f([E({attribute:"auto-width",type:Boolean,reflect:!0})],Yt.prototype,"autoWidth",2);f([E({attribute:"swap-opacity",type:Boolean,reflect:!0})],Yt.prototype,"swapOpacity",2);f([E()],Yt.prototype,"src",2);f([E()],Yt.prototype,"label",2);f([E({reflect:!0})],Yt.prototype,"library",2);f([E({type:Number,reflect:!0})],Yt.prototype,"rotate",2);f([E({type:String,reflect:!0})],Yt.prototype,"flip",2);f([E({type:String,reflect:!0})],Yt.prototype,"animation",2);f([ft("label")],Yt.prototype,"handleLabelChange",1);f([ft(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Yt.prototype,"setIcon",1);Yt=f([$t("wa-icon")],Yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gl=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wl=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var an=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ln=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var un=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zo=[];function Gr(t){pn(t),zo.push(t)}function pn(t){for(let e=zo.length-1;e>=0;e--)if(zo[e]===t){zo.splice(e,1);break}}function Yr(t){return zo.length>0&&zo[zo.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Je(t,e){return new Promise(o=>{function n(r){r.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function us(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function hn(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function ps(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qn=class extends Pe{constructor(e){if(super(e),this.it=Tt,e.type!==be.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===Tt||e==null)return this._t=void 0,this.it=e;if(e===Jt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};qn.directiveName="unsafeHTML",qn.resultType=1;var vl=po(qn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yt=class extends Gt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new mo(this,"hint","label"),this.localize=new qt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>st`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&Yr(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):t.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(t.key?.length===1||t.key==="Backspace"){let r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[wl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){Ie(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Gr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),pn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new bl),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Oo(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?vl(o):o:null}else if(e===this.maxOptionsVisible)return st`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new ln;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await hn(this.popup.popup,"show"),this.currentOption&&Oo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new un)}else{let t=new cn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await hn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new dn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Je(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Je(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return st`
      <div
        part="form-control"
        class=${Ot({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${Ot({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${Ot({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?st`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?st`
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
          class=${Ot({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};yt.css=[gl,an,Fe];f([ht(".select")],yt.prototype,"popup",2);f([ht(".combobox")],yt.prototype,"combobox",2);f([ht(".display-input")],yt.prototype,"displayInput",2);f([ht(".value-input")],yt.prototype,"valueInput",2);f([ht(".listbox")],yt.prototype,"listbox",2);f([Nt()],yt.prototype,"displayLabel",2);f([Nt()],yt.prototype,"currentOption",2);f([Nt()],yt.prototype,"selectedOptions",2);f([E({reflect:!0})],yt.prototype,"name",2);f([E({attribute:!1})],yt.prototype,"defaultValue",1);f([E({attribute:"value",reflect:!1})],yt.prototype,"value",1);f([E({reflect:!0})],yt.prototype,"size",2);f([ft("size")],yt.prototype,"handleSizeChange",1);f([E()],yt.prototype,"placeholder",2);f([E({type:Boolean,reflect:!0})],yt.prototype,"multiple",2);f([E({attribute:"max-options-visible",type:Number})],yt.prototype,"maxOptionsVisible",2);f([E({type:Boolean})],yt.prototype,"disabled",2);f([E({attribute:"with-clear",type:Boolean})],yt.prototype,"withClear",2);f([E({type:Boolean,reflect:!0})],yt.prototype,"open",2);f([E({reflect:!0})],yt.prototype,"appearance",2);f([E({type:Boolean,reflect:!0})],yt.prototype,"pill",2);f([E()],yt.prototype,"label",2);f([E({reflect:!0})],yt.prototype,"placement",2);f([E({attribute:"hint"})],yt.prototype,"hint",2);f([E({attribute:"with-label",type:Boolean})],yt.prototype,"withLabel",2);f([E({attribute:"with-hint",type:Boolean})],yt.prototype,"withHint",2);f([E({type:Boolean,reflect:!0})],yt.prototype,"required",2);f([E({attribute:!1})],yt.prototype,"getTag",2);f([ft("disabled",{waitUntilFirstUpdate:!0})],yt.prototype,"handleDisabledChange",1);f([ft("value",{waitUntilFirstUpdate:!0})],yt.prototype,"handleValueChange",1);f([ft("open",{waitUntilFirstUpdate:!0})],yt.prototype,"handleOpenChange",1);yt=f([$t("wa-select")],yt);yt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xl=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qe=class extends Rt{constructor(){super(...arguments),this.localize=new qt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ie(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new yl)}render(){return st`
      <slot part="content" class="content"></slot>

      ${this.withRemove?st`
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
    `}};Qe.css=[xl,Vr,Fe];f([E({reflect:!0})],Qe.prototype,"variant",2);f([E({reflect:!0})],Qe.prototype,"appearance",2);f([E({reflect:!0})],Qe.prototype,"size",2);f([ft("size")],Qe.prototype,"handleSizeChange",1);f([E({type:Boolean,reflect:!0})],Qe.prototype,"pill",2);f([E({attribute:"with-remove",type:Boolean})],Qe.prototype,"withRemove",2);Qe=f([$t("wa-tag")],Qe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var kl=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Un(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(r=>Un(r,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Un(r,--e)}return e>-1?Un(n,--e):n.textContent??""}return o.hasChildNodes()?Un(o.childNodes,--e):""}var Ee=class extends Rt{constructor(){super(...arguments),this.localize=new qt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Un(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Tt):st`
      ${t?st`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:st`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Ee.css=kl;f([ht(".label")],Ee.prototype,"defaultSlot",2);f([Nt()],Ee.prototype,"current",2);f([E({reflect:!0})],Ee.prototype,"value",2);f([E({type:Boolean})],Ee.prototype,"disabled",2);f([E({type:Boolean,attribute:!1})],Ee.prototype,"selected",2);f([E({type:Boolean,attribute:"selected"})],Ee.prototype,"defaultSelected",2);f([E()],Ee.prototype,"label",1);Ee=f([$t("wa-option")],Ee);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sl=mt`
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
`;var Be=Math.min,$e=Math.max,Yn=Math.round,Xn=Math.floor,Ne=t=>({x:t,y:t}),sh={left:"right",right:"left",bottom:"top",top:"bottom"};function hs(t,e,o){return $e(t,Be(e,o))}function Po(t,e){return typeof t=="function"?t(e):t}function go(t){return t.split("-")[0]}function Io(t){return t.split("-")[1]}function ms(t){return t==="x"?"y":"x"}function Kr(t){return t==="y"?"height":"width"}function De(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Zr(t){return ms(De(t))}function $l(t,e,o){o===void 0&&(o=!1);let n=Io(t),r=Zr(t),i=Kr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[i]>e.floating[i]&&(s=Gn(s)),[s,Gn(s)]}function Al(t){let e=Gn(t);return[Xr(t),e,Xr(e)]}function Xr(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Ll=["left","right"],El=["right","left"],ah=["top","bottom"],lh=["bottom","top"];function ch(t,e,o){switch(t){case"top":case"bottom":return o?e?El:Ll:e?Ll:El;case"left":case"right":return e?ah:lh;default:return[]}}function Ml(t,e,o,n){let r=Io(t),i=ch(go(t),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),e&&(i=i.concat(i.map(Xr)))),i}function Gn(t){let e=go(t);return sh[e]+t.slice(e.length)}function dh(t){var e,o,n,r;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(r=t.left)!=null?r:0}}function fs(t){return typeof t!="number"?dh(t):{top:t,right:t,bottom:t,left:t}}function Fo(t){let{x:e,y:o,width:n,height:r}=t;return{width:n,height:r,top:o,left:e,right:e+n,bottom:o+r,x:e,y:o}}function Tl(t,e,o){let{reference:n,floating:r}=t,i=De(e),s=Zr(e),a=Kr(s),l=go(e),c=i==="y",d=n.x+n.width/2-r.width/2,p=n.y+n.height/2-r.height/2,u=n[a]/2-r[a]/2,m;switch(l){case"top":m={x:d,y:n.y-r.height};break;case"bottom":m={x:d,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:p};break;case"left":m={x:n.x-r.width,y:p};break;default:m={x:n.x,y:n.y}}let b=Io(e);return b&&(m[s]+=u*(b==="end"?1:-1)*(o&&c?-1:1)),m}async function Rl(t,e){var o;e===void 0&&(e={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:p="floating",altBoundary:u=!1,padding:m=0}=Po(e,t),b=fs(m),y=a[u?p==="floating"?"reference":"floating":p],L=Fo(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(y)))==null||o?y:y.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),B=p==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,Y=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),G=await(i.isElement==null?void 0:i.isElement(Y))&&await(i.getScale==null?void 0:i.getScale(Y))||{x:1,y:1},ot=Fo(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:B,offsetParent:Y,strategy:l}):B);return{top:(L.top-ot.top+b.top)/G.y,bottom:(ot.bottom-L.bottom+b.bottom)/G.y,left:(L.left-ot.left+b.left)/G.x,right:(ot.right-L.right+b.right)/G.x}}var uh=50,Ol=async(t,e,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Rl},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:r}),{x:d,y:p}=Tl(c,n,l),u=n,m=0,b={};for(let M=0;M<i.length;M++){let y=i[M];if(!y)continue;let{name:L,fn:B}=y,{x:Y,y:G,data:ot,reset:gt}=await B({x:d,y:p,initialPlacement:n,placement:u,strategy:r,middlewareData:b,rects:c,platform:a,elements:{reference:t,floating:e}});d=Y??d,p=G??p,b[L]={...b[L],...ot},gt&&m<uh&&(m++,typeof gt=="object"&&(gt.placement&&(u=gt.placement),gt.rects&&(c=gt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:r}):gt.rects),{x:d,y:p}=Tl(c,u,l)),M=-1)}return{x:d,y:p,placement:u,strategy:r,middlewareData:b}},_l=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=Po(t,e)||{};if(c==null)return{};let p=fs(d),u={x:o,y:n},m=Zr(r),b=Kr(m),M=await s.getDimensions(c),y=m==="y",L=y?"top":"left",B=y?"bottom":"right",Y=y?"clientHeight":"clientWidth",G=i.reference[b]+i.reference[m]-u[m]-i.floating[b],ot=u[m]-i.reference[m],gt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),Lt=gt?gt[Y]:0;(!Lt||!await(s.isElement==null?void 0:s.isElement(gt)))&&(Lt=a.floating[Y]||i.floating[b]);let Z=G/2-ot/2,ut=Lt/2-M[b]/2-1,et=Be(p[L],ut),ne=Be(p[B],ut),Bt=Lt-M[b]-ne,ie=Lt/2-M[b]/2+Z,jt=hs(et,ie,Bt),Kt=!l.arrow&&Io(r)!=null&&ie!==jt&&i.reference[b]/2-(ie<et?et:ne)-M[b]/2<0,Le=Kt?ie<et?ie-et:ie-Bt:0;return{[m]:u[m]+Le,data:{[m]:jt,centerOffset:ie-jt-Le,...Kt&&{alignmentOffset:Le}},reset:Kt}}});var zl=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:p=!0,fallbackPlacements:u,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:M=!0,...y}=Po(t,e);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let L=go(r),B=De(a),Y=go(a)===a,G=await(l.isRTL==null?void 0:l.isRTL(c.floating)),ot=u||(Y||!M?[Gn(a)]:Al(a)),gt=b!=="none";!u&&gt&&ot.push(...Ml(a,M,b,G));let Lt=[a,...ot],Z=await l.detectOverflow(e,y),ut=[],et=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&ut.push(Z[L]),p){let jt=$l(r,s,G);ut.push(Z[jt[0]],Z[jt[1]])}if(et=[...et,{placement:r,overflows:ut}],!ut.every(jt=>jt<=0)){var ne,Bt;let jt=(((ne=i.flip)==null?void 0:ne.index)||0)+1,Kt=Lt[jt];if(Kt&&(!(p==="alignment"?B!==De(Kt):!1)||et.every(Zt=>De(Zt.placement)===B?Zt.overflows[0]>0:!0)))return{data:{index:jt,overflows:et},reset:{placement:Kt}};let Le=(Bt=et.filter(Ye=>Ye.overflows[0]<=0).sort((Ye,Zt)=>Ye.overflows[1]-Zt.overflows[1])[0])==null?void 0:Bt.placement;if(!Le)switch(m){case"bestFit":{var ie;let Ye=(ie=et.filter(Zt=>{if(gt){let se=De(Zt.placement);return se===B||se==="y"}return!0}).map(Zt=>[Zt.placement,Zt.overflows.filter(se=>se>0).reduce((se,ao)=>se+ao,0)]).sort((Zt,se)=>Zt[1]-se[1])[0])==null?void 0:ie[0];Ye&&(Le=Ye);break}case"initialPlacement":Le=a;break}if(r!==Le)return{reset:{placement:Le}}}return{}}}};var ph=new Set(["left","top"]);async function hh(t,e){let{placement:o,platform:n,elements:r}=t,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=go(o),a=Io(o),l=De(o)==="y",c=ph.has(s)?-1:1,d=i&&l?-1:1,p=Po(e,t),{mainAxis:u,crossAxis:m,alignmentAxis:b}=typeof p=="number"?{mainAxis:p,crossAxis:0,alignmentAxis:null}:{mainAxis:p.mainAxis||0,crossAxis:p.crossAxis||0,alignmentAxis:p.alignmentAxis};return a&&typeof b=="number"&&(m=a==="end"?b*-1:b),l?{x:m*d,y:u*c}:{x:u*c,y:m*d}}var Pl=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=e,l=await hh(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Il=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:r,platform:i}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:B=>{let{x:Y,y:G}=B;return{x:Y,y:G}}},...c}=Po(t,e),d={x:o,y:n},p=await i.detectOverflow(e,c),u=De(r),m=ms(u),b=d[m],M=d[u],y=(B,Y)=>hs(Y+p[B==="y"?"top":"left"],Y,Y-p[B==="y"?"bottom":"right"]);s&&(b=y(m,b)),a&&(M=y(u,M));let L=l.fn({...e,[m]:b,[u]:M});return{...L,data:{x:L.x-o,y:L.y-n,enabled:{[m]:s,[u]:a}}}}}};var Fl=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:r,elements:i}=e,{apply:s=()=>{},...a}=Po(t,e),l=await r.detectOverflow(e,a),c=go(o),d=Io(o),p=De(o)==="y",{width:u,height:m}=n.floating,b,M;c==="top"||c==="bottom"?(b=c,M=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(M=c,b=d==="end"?"top":"bottom");let y=m-l.top-l.bottom,L=u-l.left-l.right,B=Be(m-l[b],y),Y=Be(u-l[M],L),G=e.middlewareData.shift,ot=!G,gt=B,Lt=Y;G!=null&&G.enabled.x&&(Lt=L),G!=null&&G.enabled.y&&(gt=y),ot&&!d&&(p?Lt=u-2*$e(l.left,l.right):gt=m-2*$e(l.top,l.bottom)),await s({...e,availableWidth:Lt,availableHeight:gt});let Z=await r.getDimensions(i.floating);return u!==Z.width||m!==Z.height?{reset:{rects:!0}}:{}}}};function Jr(){return typeof window<"u"}function No(t){return Nl(t)?(t.nodeName||"").toLowerCase():"#document"}function ce(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function He(t){var e;return(e=(Nl(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Nl(t){return Jr()?t instanceof Node||t instanceof ce(t).Node:!1}function Ae(t){return Jr()?t instanceof Element||t instanceof ce(t).Element:!1}function eo(t){return Jr()?t instanceof HTMLElement||t instanceof ce(t).HTMLElement:!1}function Bl(t){return!Jr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof ce(t).ShadowRoot}function Kn(t){let{overflow:e,overflowX:o,overflowY:n,display:r}=Me(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&r!=="inline"&&r!=="contents"}function Dl(t){return/^(table|td|th)$/.test(No(t))}function Zn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var mh=/transform|translate|scale|rotate|perspective|filter/,fh=/paint|layout|strict|content/,Bo=t=>!!t&&t!=="none",gs;function mn(t){let e=Ae(t)?Me(t):t;return Bo(e.transform)||Bo(e.translate)||Bo(e.scale)||Bo(e.rotate)||Bo(e.perspective)||!Qr()&&(Bo(e.backdropFilter)||Bo(e.filter))||mh.test(e.willChange||"")||fh.test(e.contain||"")}function Hl(t){let e=bo(t);for(;eo(e)&&!fn(e);){if(mn(e))return e;if(Zn(e))return null;e=bo(e)}return null}function Qr(){return gs==null&&(gs=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),gs}function fn(t){return/^(html|body|#document)$/.test(No(t))}function Me(t){return ce(t).getComputedStyle(t)}function Jn(t){return Ae(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function bo(t){if(No(t)==="html")return t;let e=t.assignedSlot||t.parentNode||Bl(t)&&t.host||He(t);return Bl(e)?e.host:e}function Vl(t){let e=bo(t);return fn(e)?(t.ownerDocument||t).body:eo(e)&&Kn(e)?e:Vl(e)}function to(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let r=Vl(t),i=r===((n=t.ownerDocument)==null?void 0:n.body),s=ce(r);if(i){let a=ti(s);return e.concat(s,s.visualViewport||[],Kn(r)?r:[],a&&o?to(a):[])}else return e.concat(r,to(r,[],o))}function ti(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function ql(t){let e=Me(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,r=eo(t),i=r?t.offsetWidth:o,s=r?t.offsetHeight:n,a=Yn(o)!==i||Yn(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function ws(t){return Ae(t)?t:t.contextElement}function gn(t){let e=ws(t);if(!eo(e))return Ne(1);let o=e.getBoundingClientRect(),{width:n,height:r,$:i}=ql(e),s=(i?Yn(o.width):o.width)/n,a=(i?Yn(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var gh=Ne(0);function Ul(t){let e=ce(t);return!Qr()||!e.visualViewport?gh:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function bh(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===ce(t)}function Do(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let r=t.getBoundingClientRect(),i=ws(t),s=Ne(1);e&&(n?Ae(n)&&(s=gn(n)):s=gn(t));let a=bh(i,o,n)?Ul(i):Ne(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,p=r.height/s.y;if(i&&n){let u=ce(i),m=Ae(n)?ce(n):n,b=u,M=ti(b);for(;M&&m!==b;){let y=gn(M),L=M.getBoundingClientRect(),B=Me(M),Y=L.left+(M.clientLeft+parseFloat(B.paddingLeft))*y.x,G=L.top+(M.clientTop+parseFloat(B.paddingTop))*y.y;l*=y.x,c*=y.y,d*=y.x,p*=y.y,l+=Y,c+=G,b=ce(M),M=ti(b)}}return Fo({width:d,height:p,x:l,y:c})}function ei(t,e){let o=Jn(t).scrollLeft;return e?e.left+o:Do(He(t)).left+o}function Gl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-ei(t,o),r=o.top+e.scrollTop;return{x:n,y:r}}function wh(t){let{elements:e,rect:o,offsetParent:n,strategy:r}=t,i=r==="fixed",s=He(n),a=e?Zn(e.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Ne(1),d=Ne(0),p=eo(n);if((p||!i)&&((No(n)!=="body"||Kn(s))&&(l=Jn(n)),p)){let m=Do(n);c=gn(n),d.x=m.x+n.clientLeft,d.y=m.y+n.clientTop}let u=s&&!p&&!i?Gl(s,l):Ne(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+u.x,y:o.y*c.y-l.scrollTop*c.y+d.y+u.y}}function vh(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function yh(t){let e=Jn(t),o=t.ownerDocument.body,n=$e(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),r=$e(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),i=-e.scrollLeft+ei(t),s=-e.scrollTop;return Me(o).direction==="rtl"&&(i+=$e(t.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var xh=25;function kh(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=ce(t),i=He(t),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let u=!Qr()||e==="fixed";n?u||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,d=s.offsetTop))}if(ei(i)<=0){let u=i.ownerDocument,m=u.body,b=getComputedStyle(m),M=u.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,y=Math.abs(i.clientWidth-m.clientWidth-M),L=getComputedStyle(i).scrollbarGutter==="stable both-edges"?y/2:y;L<=xh&&(a-=L)}return{width:a,height:l,x:c,y:d}}function Ch(t,e){let o=Do(t,!0,e==="fixed"),n=o.top+t.clientTop,r=o.left+t.clientLeft,i=gn(t),s=t.clientWidth*i.x,a=t.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function jl(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=kh(t,o,e);else if(e==="document")n=yh(He(t));else if(Ae(e))n=Ch(e,o);else{let r=Ul(t);n={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Fo(n)}function Sh(t,e){let o=e.get(t);if(o)return o;let n=to(t,[],!1).filter(a=>Ae(a)&&No(a)!=="body"),r=null,i=Me(t).position==="fixed",s=i?bo(t):t;for(;Ae(s)&&!fn(s);){let a=Me(s),l=mn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(p=>p!==s):r=a,s=bo(s)}return e.set(t,n),n}function Lh(t){let{element:e,boundary:o,rootBoundary:n,strategy:r}=t,s=[...o==="clippingAncestors"?Zn(e)?[]:Sh(e,this._c):[].concat(o),n],a=jl(e,s[0],r),l=a.top,c=a.right,d=a.bottom,p=a.left;for(let u=1;u<s.length;u++){let m=jl(e,s[u],r);l=$e(m.top,l),c=Be(m.right,c),d=Be(m.bottom,d),p=$e(m.left,p)}return{width:c-p,height:d-l,x:p,y:l}}function Eh(t){let{width:e,height:o}=ql(t);return{width:e,height:o}}function $h(t,e,o){let n=eo(e),r=He(e),i=o==="fixed",s=Do(t,!0,i,e),a={scrollLeft:0,scrollTop:0},l=Ne(0);if((n||!i)&&((No(e)!=="body"||Kn(r))&&(a=Jn(e)),n)){let u=Do(e,!0,i,e);l.x=u.x+e.clientLeft,l.y=u.y+e.clientTop}!n&&r&&(l.x=ei(r));let c=r&&!n&&!i?Gl(r,a):Ne(0),d=s.left+a.scrollLeft-l.x-c.x,p=s.top+a.scrollTop-l.y-c.y;return{x:d,y:p,width:s.width,height:s.height}}function bs(t){return Me(t).position==="static"}function Wl(t,e){if(!eo(t)||Me(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return He(t)===o&&(o=o.ownerDocument.body),o}function Yl(t,e){let o=ce(t);if(Zn(t))return o;if(!eo(t)){let r=bo(t);for(;r&&!fn(r);){if(Ae(r)&&!bs(r))return r;r=bo(r)}return o}let n=Wl(t,e);for(;n&&Dl(n)&&bs(n);)n=Wl(n,e);return n&&fn(n)&&bs(n)&&!mn(n)?o:n||Hl(t)||o}var Ah=async function(t){let e=this.getOffsetParent||Yl,o=this.getDimensions,n=await o(t.floating);return{reference:$h(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Mh(t){return Me(t).direction==="rtl"}var Qn={convertOffsetParentRelativeRectToViewportRelativeRect:wh,getDocumentElement:He,getClippingRect:Lh,getOffsetParent:Yl,getElementRects:Ah,getClientRects:vh,getDimensions:Eh,getScale:gn,isElement:Ae,isRTL:Mh};function Xl(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Th(t,e,o){let n=null,r,i=He(t);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,p){d===void 0&&(d=!1),p===void 0&&(p=1),s();let u=t.getBoundingClientRect(),{left:m,top:b,width:M,height:y}=u;if(d||e(),!M||!y)return;let L=Xn(b),B=Xn(i.clientWidth-(m+M)),Y=Xn(i.clientHeight-(b+y)),G=Xn(m),gt={rootMargin:-L+"px "+-B+"px "+-Y+"px "+-G+"px",threshold:$e(0,Be(1,p))||1},Lt=!0;function Z(ut){let et=ut[0].intersectionRatio;if(!Xl(u,t.getBoundingClientRect()))return a();if(et!==p){if(!Lt)return a();et?a(!1,et):r=setTimeout(()=>{a(!1,1e-7)},1e3)}Lt=!1}try{n=new IntersectionObserver(Z,{...gt,root:i.ownerDocument})}catch{n=new IntersectionObserver(Z,gt)}n.observe(t)}let l=ce(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Kl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=ws(t),d=r||i?[...c?to(c):[],...e?to(e):[]]:[];d.forEach(L=>{r&&L.addEventListener("scroll",o),i&&L.addEventListener("resize",o)});let p=c&&a?Th(c,o,i):null,u=-1,m=null;s&&(m=new ResizeObserver(L=>{let[B]=L;B&&B.target===c&&m&&e&&(m.unobserve(e),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var Y;(Y=m)==null||Y.observe(e)})),o()}),c&&!l&&m.observe(c),e&&m.observe(e));let b,M=l?Do(t):null;l&&y();function y(){let L=Do(t);M&&!Xl(M,L)&&o(),M=L,b=requestAnimationFrame(y)}return o(),()=>{var L;d.forEach(B=>{r&&B.removeEventListener("scroll",o),i&&B.removeEventListener("resize",o)}),p?.(),(L=m)==null||L.disconnect(),m=null,l&&cancelAnimationFrame(b)}}var Zl=Pl;var Jl=Il,Ql=zl,vs=Fl;var tc=_l;var ec=(t,e,o)=>{let n=new Map,r=o??{},i={...Qn,...r.platform,_c:n};return Ol(t,e,{...r,platform:i})};function oc(t){return Rh(t)}function ys(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Rh(t){for(let e=t;e;e=ys(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=ys(t);e;e=ys(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||mn(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function nc(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Oh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),At=class extends Rt{constructor(){super(...arguments),this.localize=new qt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Oh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||nc(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=Kl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[Zl({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(vs({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!nc(this.anchor)&&this.boundary==="scroll"&&(e=to(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(Ql({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Jl({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(vs({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(tc({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Qn.getOffsetParent(n,oc):Qn.getOffsetParent;ec(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Qn,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,p="",u="",m="",b="";if(this.arrowPlacement==="start"){let M=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?M:"",b=a?"":M}else if(this.arrowPlacement==="end"){let M=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":M,b=a?M:"",m=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(b=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",p=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(b=typeof c=="number"?`${c}px`:"",p=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:p,right:u,bottom:m,left:b,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Cl)}render(){return st`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${Ot({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${Ot({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?st`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};At.css=Sl;f([ht(".popup")],At.prototype,"popup",2);f([ht(".arrow")],At.prototype,"arrowEl",2);f([E({attribute:!1,type:Boolean})],At.prototype,"SUPPORTS_POPOVER",2);f([E()],At.prototype,"anchor",2);f([E({type:Boolean,reflect:!0})],At.prototype,"active",2);f([E({reflect:!0})],At.prototype,"placement",2);f([E()],At.prototype,"boundary",2);f([E({type:Number})],At.prototype,"distance",2);f([E({type:Number})],At.prototype,"skidding",2);f([E({type:Boolean})],At.prototype,"arrow",2);f([E({attribute:"arrow-placement"})],At.prototype,"arrowPlacement",2);f([E({attribute:"arrow-padding",type:Number})],At.prototype,"arrowPadding",2);f([E({type:Boolean})],At.prototype,"flip",2);f([E({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],At.prototype,"flipFallbackPlacements",2);f([E({attribute:"flip-fallback-strategy"})],At.prototype,"flipFallbackStrategy",2);f([E({type:Object})],At.prototype,"flipBoundary",2);f([E({attribute:"flip-padding",type:Number})],At.prototype,"flipPadding",2);f([E({type:Boolean})],At.prototype,"shift",2);f([E({type:Object})],At.prototype,"shiftBoundary",2);f([E({attribute:"shift-padding",type:Number})],At.prototype,"shiftPadding",2);f([E({attribute:"auto-size"})],At.prototype,"autoSize",2);f([E()],At.prototype,"sync",2);f([E({type:Object})],At.prototype,"autoSizeBoundary",2);f([E({attribute:"auto-size-padding",type:Number})],At.prototype,"autoSizePadding",2);f([E({attribute:"hover-bridge",type:Boolean})],At.prototype,"hoverBridge",2);At=f([$t("wa-popup")],At);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rc=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ve=class extends Rt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){oi(t.target)?.classList.add("button-focus")}handleBlur(t){oi(t.target)?.classList.remove("button-focus")}handleMouseOver(t){oi(t.target)?.classList.add("button-hover")}handleMouseOut(t){oi(t.target)?.classList.remove("button-hover")}render(){return st`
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
    `}};Ve.css=[rc];f([ht("slot")],Ve.prototype,"defaultSlot",2);f([Nt()],Ve.prototype,"disableRole",2);f([Nt()],Ve.prototype,"hasOutlined",2);f([E()],Ve.prototype,"label",2);f([E({reflect:!0})],Ve.prototype,"orientation",2);f([ft(["label","disableRole"])],Ve.prototype,"handleLabelChange",1);Ve=f([$t("wa-button-group")],Ve);function oi(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ic=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var re=class extends Rt{constructor(){super(...arguments),this.localize=new qt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof Gt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new ln;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ps(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await us(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new un)}else{let e=new cn;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ps(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await us(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new dn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Je(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Je(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return st`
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
          class=${Ot({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};re.css=ic;f([ht("details")],re.prototype,"details",2);f([ht("summary")],re.prototype,"header",2);f([ht(".body")],re.prototype,"body",2);f([ht(".expand-icon-slot")],re.prototype,"expandIconSlot",2);f([Nt()],re.prototype,"isAnimating",2);f([E({type:Boolean,reflect:!0})],re.prototype,"open",2);f([E()],re.prototype,"summary",2);f([E({reflect:!0})],re.prototype,"name",2);f([E({type:Boolean,reflect:!0})],re.prototype,"disabled",2);f([E({reflect:!0})],re.prototype,"appearance",2);f([E({attribute:"icon-placement",reflect:!0})],re.prototype,"iconPlacement",2);f([ft("open",{waitUntilFirstUpdate:!0})],re.prototype,"handleOpenChange",1);re=f([$t("wa-details")],re);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sc=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*xs(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*xs(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ac(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Ih(e)})}var _h=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),zh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Ph=t=>{let e=t?.localName;if(!e||!!!_h.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!zh.get(n)};function Ih(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(Ph).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Fh(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var ks=typeof window<"u"&&"ontouchstart"in window,tr=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!ks&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Fh(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),ks&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),ks&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var lc="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var cc=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=lc[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ve(t,e,o){let n=r=>Object.is(r,-0)?0:r;return t<e?n(e):t>o?n(o):n(t)}function dc(t=""){return`${t}${cc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var uc="important",Bh=" !"+uc,Ho=po(class extends Pe{constructor(t){if(super(t),t.type!==be.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let r=e[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(Bh);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?uc:""):o[n]=r}}return Jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cs(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var Nh=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,r=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let i=Cs(n,t.min,t.step),s=Cs(r,t.min,t.step);if(i||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=i?n:r;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Cs(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),wt=class extends Gt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new mo(this,"hint","label"),this.localize=new qt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Nh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return ve(e,this.min,this.max)}let t=this._value??this.defaultValue;return ve(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Ie(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new tr(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new tr(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new tr(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new tr(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=ve(this.minValue,this.min,this.maxValue),this.maxValue=ve(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=ve(t,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,p=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},m=(n||o?p.end-d:d-p.start)/p.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":ac(t,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=ve(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of xs())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ve(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ve(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),i=Ot({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=st`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ot({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=st`
      <div
        id="hint"
        part="hint"
        class=${Ot({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?st`
          <div id="markers" part="markers">
            ${s.map(u=>st`<span part="marker" class="marker" style=${Ho({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",d=r?st`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",p=(u,m)=>this.withTooltip?st`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(m):this.localize.number(m)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let u=ve(this.getPercentageFromValue(this.minValue),0,100),m=ve(this.getPercentageFromValue(this.maxValue),0,100);return st`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Ho({"--start":`${Math.min(u,m)}%`,"--end":`${Math.max(u,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Ho({"--position":`${u}%`})}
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
              style=${Ho({"--position":`${m}%`})}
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
      `}else{let u=ve(this.getPercentageFromValue(this.value),0,100),m=ve(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return st`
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
              style=${Ho({"--start":`${m}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Ho({"--position":`${u}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${p("thumb",this.value)}
      `}}};wt.formAssociated=!0;wt.observeSlots=!0;wt.css=[Fe,an,sc];f([ht("#slider")],wt.prototype,"slider",2);f([ht("#thumb")],wt.prototype,"thumb",2);f([ht("#thumb-min")],wt.prototype,"thumbMin",2);f([ht("#thumb-max")],wt.prototype,"thumbMax",2);f([ht("#track")],wt.prototype,"track",2);f([ht("#tooltip")],wt.prototype,"tooltip",2);f([E()],wt.prototype,"label",2);f([E({attribute:"hint"})],wt.prototype,"hint",2);f([E({reflect:!0})],wt.prototype,"name",2);f([E({type:Number,attribute:"min-value"})],wt.prototype,"minValue",2);f([E({type:Number,attribute:"max-value"})],wt.prototype,"maxValue",2);f([E({attribute:"value",reflect:!0,type:Number})],wt.prototype,"defaultValue",2);f([Nt()],wt.prototype,"value",1);f([E({type:Boolean,reflect:!0})],wt.prototype,"range",2);f([E({type:Boolean})],wt.prototype,"disabled",2);f([E({type:Boolean,reflect:!0})],wt.prototype,"readonly",2);f([E({reflect:!0})],wt.prototype,"orientation",2);f([E({reflect:!0})],wt.prototype,"size",2);f([ft("size")],wt.prototype,"handleSizeChange",1);f([E({attribute:"indicator-offset",type:Number})],wt.prototype,"indicatorOffset",2);f([E({type:Number})],wt.prototype,"min",2);f([E({type:Number})],wt.prototype,"max",2);f([E({type:Number})],wt.prototype,"step",2);f([E({type:Boolean})],wt.prototype,"autofocus",2);f([E({attribute:"tooltip-distance",type:Number})],wt.prototype,"tooltipDistance",2);f([E({attribute:"tooltip-placement",reflect:!0})],wt.prototype,"tooltipPlacement",2);f([E({attribute:"with-markers",type:Boolean})],wt.prototype,"withMarkers",2);f([E({attribute:"with-tooltip",type:Boolean})],wt.prototype,"withTooltip",2);f([E({attribute:"with-label",type:Boolean})],wt.prototype,"withLabel",2);f([E({attribute:"with-hint",type:Boolean})],wt.prototype,"withHint",2);f([E({attribute:!1})],wt.prototype,"valueFormatter",2);wt=f([$t("wa-slider")],wt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pc=mt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function hc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Dt=class extends Rt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Yr(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&hc(this.anchor,e)),n=!!(e&&hc(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=dc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),pn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new ln;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Gr(this)),this.body.hidden=!1,this.popup.active=!0,await hn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new un)}else{let t=new cn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),pn(this),await hn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new dn)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Je(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Je(this,"wa-after-hide")}render(){return st`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${Ot({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Dt.css=pc;Dt.dependencies={"wa-popup":At};f([ht("slot:not([name])")],Dt.prototype,"defaultSlot",2);f([ht(".body")],Dt.prototype,"body",2);f([ht("wa-popup")],Dt.prototype,"popup",2);f([E()],Dt.prototype,"placement",2);f([E({type:Boolean,reflect:!0})],Dt.prototype,"disabled",2);f([E({type:Number})],Dt.prototype,"distance",2);f([E({type:Boolean,reflect:!0})],Dt.prototype,"open",2);f([E({type:Number})],Dt.prototype,"skidding",2);f([E({attribute:"show-delay",type:Number})],Dt.prototype,"showDelay",2);f([E({attribute:"hide-delay",type:Number})],Dt.prototype,"hideDelay",2);f([E()],Dt.prototype,"trigger",2);f([E({attribute:"without-arrow",type:Boolean,reflect:!0})],Dt.prototype,"withoutArrow",2);f([E()],Dt.prototype,"for",2);f([Nt()],Dt.prototype,"anchor",2);f([ft("open",{waitUntilFirstUpdate:!0})],Dt.prototype,"handleOpenChange",1);f([ft("for")],Dt.prototype,"handleForChange",1);f([ft(["distance","placement","skidding"])],Dt.prototype,"handleOptionsChange",1);f([ft("disabled")],Dt.prototype,"handleDisabledChange",1);Dt=f([$t("wa-tooltip")],Dt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mc=mt`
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
 */var fc=po(class extends Pe{constructor(t){if(super(t),t.type!==be.PROPERTY&&t.type!==be.ATTRIBUTE&&t.type!==be.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ml(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Jt||e===Tt)return e;let o=t.element,n=t.name;if(t.type===be.PROPERTY){if(e===o[n])return Jt}else if(t.type===be.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Jt}else if(t.type===be.ATTRIBUTE&&o.getAttribute(n)===e+"")return Jt;return fl(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ut=class extends Gt{constructor(){super(...arguments),this.hasSlotController=new mo(this,"hint"),this.localize=new qt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Dr()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){Ie(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:fc(this.checked);return st`
      <label
        part="base switch"
        class=${Ot({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${le(this.name)}
          value=${le(this.value)}
          .checked=${le(n)}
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
        class=${Ot({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ut.shadowRootOptions={...Gt.shadowRootOptions,delegatesFocus:!0};Ut.css=[an,Fe,mc];f([ht('input[type="checkbox"]')],Ut.prototype,"input",2);f([E()],Ut.prototype,"title",2);f([E({reflect:!0})],Ut.prototype,"name",2);f([E({reflect:!0})],Ut.prototype,"value",1);f([E({reflect:!0})],Ut.prototype,"size",2);f([ft("size")],Ut.prototype,"handleSizeChange",1);f([E({type:Boolean})],Ut.prototype,"disabled",2);f([E({type:Boolean,attribute:!1})],Ut.prototype,"checked",1);f([E({type:Boolean,attribute:"checked",reflect:!0})],Ut.prototype,"defaultChecked",2);f([E({type:Boolean,reflect:!0})],Ut.prototype,"required",2);f([E({attribute:"hint"})],Ut.prototype,"hint",2);f([E({attribute:"with-hint",type:Boolean})],Ut.prototype,"withHint",2);f([ft(["checked","defaultChecked"])],Ut.prototype,"handleStateChange",1);f([ft("disabled",{waitUntilFirstUpdate:!0})],Ut.prototype,"handleDisabledChange",1);Ut=f([$t("wa-switch")],Ut);Ut.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var jc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var ni={"chevron-down":gc,"chevron-up":bc,"chevron-left":wc,"chevron-right":vc,check:yc,xmark:xc,"circle-xmark":kc,minus:Cc,plus:Sc,eye:Lc,"eye-slash":Ec,"grip-vertical":$c,ellipsis:Ac,"arrow-up":Mc,"arrow-down":Tc,"arrow-left":Rc,"arrow-right":Oc,trash:_c,pencil:zc,undo:Pc,"text-b":Ic,"text-italic":Fc,"text-underline":Bc,"text-aa":Nc,"text-align-left":Dc,"text-align-center":Hc,"text-align-right":Vc,"text-align-justify":jc},Wc=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;qr("system",{resolver:(t,e,o,n)=>ni[t]?Wc(ni[t]):Vn.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});qr("default",{resolver:t=>Wc(ni[t]??ni.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var qc=matchMedia("(prefers-color-scheme: dark)"),Uc=()=>document.documentElement.classList.toggle("wa-dark",qc.matches);Uc();qc.addEventListener("change",Uc);var Ss={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Ls(t,e){return!Ss[e]||!/^\s*<a[\s>]/.test(t)?t:t.replace(/<a\b/,`<a data-mw-icon="${e}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Gc(t){return t.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var mm=t=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${t.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,fm={round:"999px",soft:"8px",square:"0"};function Yc(t){if(!t)return[];let e=t.show==="icons",o=t.size?`${t.size}px`:e?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(Ss))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${mm(i)};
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
  border-radius: ${fm[t.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}var Vt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Xc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Kc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Zc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ri=["topLeft","topRight","bottomRight","bottomLeft"],Jc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Qc=120,td={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},ed={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},od={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},nd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},rd={top:"Top",center:"Center",bottom:"Bottom"};var id={both:"Icons and words",icons:"Icons only"},sd={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Es=[14,32];function ad(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var Vo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ii=Object.keys(Vo),$s={words:"Words",emoji:"Emoji",both:"Emoji and words"},ld=30;function si(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var he={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},cd={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},wo=["fact","link","text"],er={pill:"Pill",box:"Box",line:"Plain line"},or={pill:"Pill",button:"Button",text:"Plain text link"},gm=40,bn=999;function ai(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var li=400;function ci(t){return t.trim().length>0&&t.length<=li&&!/[<>]/.test(t)}function wn(t){return t.trim().length>0&&t.length<=gm&&!/[<>]/.test(t)}var jo=24,dd=5;var ud=["blur","field","image","color","gradient","group"],pd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},hd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},md={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},fd=["image","color","gradient"],nr={start:"Left",center:"Center",end:"Right",between:"Spread out"},te=80,di=12,Te=24,vn=64,ui=400,gd=["start","center","end"],As={start:"Left",center:"Center",end:"Right"},Ms={start:"Top",center:"Middle",end:"Bottom"};var pi={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},bd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},wd={left:"Left",center:"Center",right:"Right",justify:"Both edges"},vd={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},yd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},xd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},kd=4,Cd={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Sd={bottom:"Bottom",top:"Top",both:"Top and bottom"},Ts=[4,48],Ld={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Ed=["all","top","right","bottom","left"],rr=[12,120],$d={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},ir=[24,1200],Ad={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Rs=80,Md=12,Td=200;function vo(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Os(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function Rd(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function Od(t,e,o){if(o.includes("|"))return o.split("|").some(n=>Od(t,e,n));if(o.startsWith("raw:"))return Rd(e,o).trim()!=="";if(o.startsWith("field:"))return Os(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Wo(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=t;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Od(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Rd(o,s);if(s==="board.name")return vo(e.board.name);if(s==="board.tagline")return vo(e.board.tagline);if(s.startsWith("field:")){let a=Os(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=Os(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function zd(t){return new Set([...Object.keys(t.tokens.elements??{}),...Object.keys(t.moves??{})])}function Pd(t){return Object.fromEntries(Object.entries(t.moves??{}).flatMap(([e,o])=>o.order?.length?[[e,o.order]]:[]))}var hi=t=>`[data-mw-el="${t}"]`;function mi(t,e){return typeof t=="string"?pi[t].css:t[e]}var bm={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},wm={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},vm={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},ym={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},xe=t=>`${Math.round(t*100)/100}px`,xm=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function km(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${xm(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${xe(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.underline!==void 0&&e.push(`text-decoration-line: ${t.underline?"underline":"none"}`),t.case){let[o,n]=ym[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${xe(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${xe(t.padX)}`,`padding-right: ${xe(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${xe(t.padY)}`,`padding-bottom: ${xe(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${xe(t.radius)}`),t.shadow&&e.push(`box-shadow: ${bm[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),t.textShadow&&e.push(t.textGradient?`filter: ${vm[t.textShadow]}`:`text-shadow: ${wm[t.textShadow]}`),t.width!==void 0&&e.push(`width: ${xe(t.width)}`,"max-width: 100%"),t.ratio&&t.ratio!=="free"&&e.push(`aspect-ratio: ${Cm[t.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),t.ratio==="free"&&e.push("aspect-ratio: auto","height: auto"),t.ratio==="circle"?e.push("border-radius: 50%"):t.ratio&&t.radius===void 0&&e.push("border-radius: 0"),t.focus&&e.push(`object-position: ${t.focus}`,`background-position: ${t.focus}`),e.push(...$m(t)),e}var Cm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function Sm(t){let e=[];return t.ratio&&t.ratio!=="free"?e.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(t.ratio==="free"||t.width!==void 0)&&e.push("width: 100%","height: auto","max-width: none"),t.ratio&&e.push("border-radius: inherit"),t.focus&&e.push(`object-position: ${t.focus}`),e}function _s(t,e,o){let n=[];t.color&&n.push(`color: ${mi(t.color,e)}`);let r=o??qo,i=!t.gradient&&t.background?mi(t.background,e):void 0,s=[];if(t.textGradient&&s.push({image:r(t.textGradient),size:"auto",clip:"text"}),t.texture)for(let[a,l]of Lm(t.texture,e))s.push({image:a,size:l,clip:"padding-box"});if(t.gradient&&s.push({image:r(t.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),t.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(t.stroke&&n.push(`-webkit-text-stroke: ${xe(t.stroke.width*2)} ${mi(t.stroke.color,e)}`,"paint-order: stroke fill"),t.border){let a=t.border,l=`${xe(a.width)} ${a.style} ${mi(a.color,e)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Lm(t,e){let o=`color-mix(in srgb, var(--color-text) ${Math.round(t.strength*100)}%, transparent)`;switch(t.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=e==="dark"?1:0,r=Math.round(t.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Id(i),"160px 160px"]]}}}var Id=t=>`url("data:image/svg+xml,${t.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Em={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function _d(t,e){let o=`<path d='${Em[t]}'/>`;return Id(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${e?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function $m(t){let e=t.edge;if(!e)return[];let o=e.size,n=`${o*2}px ${o}px`,r=`${_d(e.shape,!0)} top center / ${n} repeat-x`,i=`${_d(e.shape,!1)} bottom center / ${n} repeat-x`,s=(d,p)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${p}px) no-repeat`,a=e.side==="bottom"?[i,s("top",o-1)]:e.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(t.padY??6)+o;return e.side!=="top"&&l.push(`padding-bottom: ${xe(c)}`),e.side!=="bottom"&&l.push(`padding-top: ${xe(c)}`),l}var zs=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Fd(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[s,a]of Object.entries(t.tokens.elements??{}))if(e.push(zs(hi(s),[...km(a),..._s(a,n)])),e.push(zs(`${hi(s)} img`,Sm(a))),o[r]){let l=_s(a,n).join(),c=_s(a,r);c.join()!==l&&e.push(zs(`:root[data-theme="${r}"] ${hi(s)}`,c))}let i=Object.entries(t.moves??{}).filter(s=>!!s[1].nudge&&(s[1].nudge[0]!==0||s[1].nudge[1]!==0));return i.length&&e.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${i.map(([s,a])=>`  ${hi(s)} {
    translate: ${a.nudge[0]}px ${a.nudge[1]}px !important;
  }`).join(`
`)}
}`),e.filter(Boolean)}function fi(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function yn(t){return`${Math.round(t*1e3)/10}%`}function sr(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function ke(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function qo(t,e=1){let o=i=>e>=1?i:`color-mix(in srgb, ${i} ${yn(e)}, transparent)`,n=ke(t).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${r}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function Am(t){let e=[];for(let[o,n]of Object.entries(t)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${me(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${qo(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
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
}`))}return e}function Mm(t){if(t.gradient)return qo(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${yn(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function Ps(t,e,o,n,r){return[...n?[`--bg-image: ${qo(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...r&&!n?[`--bg-image: ${Mm(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${yn(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${yn(o.panel)}, transparent);`]}var Tm={compact:.75,cozy:1,spacious:1.3},Rm={none:0,soft:.08,strong:.25};function me(t){return`${Math.round(t*100)/100}px`}function Bd(t){let e=t.tokens,o=e.typography,n=Tm[e.shape.density],r=Rm[e.shape.shadow],i=[`--font-decorative: ${fi(o.headingFont)}, serif;`,`--font-display: ${fi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${fi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${me(o.baseSizePx)};`,`--font-size-small: ${me(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${me(o.baseSizePx)};`,`--font-size-large: ${me(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${me(4*n)};`,`--spacing-sm: ${me(8*n)};`,`--spacing-md: ${me(16*n)};`,`--spacing-lg: ${me(24*n)};`,`--spacing-xl: ${me(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${me(e.shape.radiusPx)};`,`--radius-md: ${me(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${me(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${t.images.background&&sr(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],d=e.backgroundDim,p=y=>sr(t)==="gradient"?e.backdrop.gradient[y]:void 0,u=y=>{let L=e.backdrop?.overlay?.[y];return L&&t.images.background&&sr(t)==="photo"&&L.strength>0?{photo:t.images.background,layer:L}:void 0};l.push(`:root {
  ${[...i,...Ps(a,d[s.defaultTheme],e.panelOpacity[s.defaultTheme],p(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let y of["light","dark"]){let L=s[y];L&&l.push(`:root[data-theme="${y}"] {
  ${Ps(L,d[y],e.panelOpacity[y],p(y),u(y)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let y of["light","dark"]){let L=s[y];l.push(`@media (prefers-color-scheme: ${y}) {
  :root:has(#redirect-screen) {
    ${Ps(L,d[y],e.panelOpacity[y],p(y),u(y)).join(`
    `)}
  }
}`)}let m=y=>Object.entries(e.groupColors).map(([L,B])=>`--group-${L}: ${typeof B=="string"?B:B[y]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let y of["light","dark"])s[y]&&l.push(`:root[data-theme="${y}"] {
  ${m(y).join(`
  `)}
}`)}for(let y of Object.keys(e.groupColors)){let L=`.group-${y}`;l.push(`${L},
${L} a:link,
${L} a:visited,
${L} a:hover,
${L} a:focus,
${L} a:active {
  color: var(--group-${y});
}`)}l.push(...Am(e.covers??{})),l.push(...Yc(e.menuIcons)),c.push(...Fd(t));let b={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[y,L]of Object.entries(e.shape.corners??{})){let B=ri.filter(ot=>L[ot]!==void 0);if(!B.length)continue;let Y=B.map(ot=>`  border-${b[ot]}-radius: ${me(L[ot])} !important;`).join(`
`),G=y==="header"||y==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${y} {
${Y}${G}
}`)}let M=Object.entries(e.positions??{});if(M.length){let y=M.map(([L,{x:B,y:Y}])=>{let G=yn(B),ot=yn(Y);return`  [data-mw-move="${L}"] {
    position: absolute;
    left: calc(16px + (100% - 32px) * ${B});
    top: calc(16px + (100% - 32px) * ${Y});
    transform: translate(-${G}, -${ot});
    margin: 0;
  }`});l.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${y.join(`
`)}
}`)}for(let[y,L]of Object.entries(e.avatars??{})){let B=_m(L);B.length&&l.push(`.mw-av-${y} img:not([aria-hidden="true"] img) {
${B.map(Y=>`  ${Y} !important;`).join(`
`)}
}`)}for(let[y,L]of Object.entries(e.typography.spotFonts??{})){let B=Kc[y];B&&l.push(`${B} {
  font-family: ${fi(L)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Nd(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var Om={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function _m(t){let e=[],o=`var(${Om[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var Fs=["none","botanical","celestial","deco","minimal"];function zm(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var Et=t=>Number(t.toFixed(2));function Ce(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function ee(t,e,o,n,r){let i=o*Math.PI/180,s=t+Math.cos(i)*n,a=e+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,p=(t+s)/2,u=(e+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${Et(t)} ${Et(e)} Q${Et(p+c)} ${Et(u+d)} ${Et(s)} ${Et(a)} Q${Et(p-c)} ${Et(u-d)} ${Et(t)} ${Et(e)}Z"/>`;let m=-Math.sin(i)*.45,b=Math.cos(i)*.45,M=(y,L,B)=>`M${Et(t+y)} ${Et(e+L)} Q${Et(p+c*B+y)} ${Et(u+d*B+L)} ${Et(s)} ${Et(a)} L${Et(t+y)} ${Et(e+L)}Z`;return`<path fill="#000" stroke="none" d="${M(m,b,1)} ${M(-m,-b,-1)}"/>`}function Is(t,e,o){return`M${Et(t-o)} ${Et(e)} a${o} ${o} 0 1 0 ${Et(o*2)} 0 a${o} ${o} 0 1 0 ${Et(-o*2)} 0Z`}function xn(t,e,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,p=(s+c*180/o)*Math.PI/180;a.push(`${Et(t+Math.cos(p)*d)} ${Et(e+Math.sin(p)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Is(t,e,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Pm(t,e){let o=e>.6,n=1+Math.round(e*3),r=t()<.5,i=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=ee(12,16,-60,9,o)+ee(12,12,-120,9,o):s+=ee(12,18,-35,8,o)+ee(12,14,-145,8,o)+ee(12,10,-90,7,o),r&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let p=d*(70/(n+1));a+=ee(100-p-10,10,-150-t()*20,8,o),a+=ee(100+p+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=ee(100,12,-90,10,o)+ee(100,12,-45,9,o)+ee(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=ee(100,16,-60,12,o)+ee(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=ee(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Is(100,12,3)} ${Is(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=ee(6,30,-20,9,o)+ee(18,8,70,9,o),e>.4&&(c+=ee(9,18,-45,8,o)+ee(30,6,30,8,o)),{divider:Ce(200,24,a),mark:Ce(24,24,s),corner:Ce(48,48,c)}}function Im(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+xn(19,6,4,2.6,.9):xn(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),i=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=xn(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=xn(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':xn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,p=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,u=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=xn(p,u,4,c%2?2:3.2,.9)}return{divider:Ce(200,24,s),mark:Ce(24,24,r),corner:Ce(48,48,a)}}function Fm(t,e){let o=3+Math.round(e*4),n=t()<.6,r=(d,p,u)=>{let b="";for(let M=0;M<o;M++){let y=Math.PI-M*Math.PI/o-(M===0?0:.035),L=Math.PI-(M+1)*Math.PI/o+(M===o-1?0:.07/2);b+=`M${Et(d)} ${Et(p)} L${Et(d+Math.cos(y)*u)} ${Et(p-Math.sin(y)*u)} A${u} ${u} 0 0 1 ${Et(d+Math.cos(L)*u)} ${Et(p-Math.sin(L)*u)}Z `}return`<path fill="#000" stroke="none" d="${b.trim()}"/>`},i=(d,p,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${p-u} L${d+u} ${p} L${d} ${p+u} L${d-u} ${p}Z M${d} ${p-u/2} L${d+u/2} ${p} L${d} ${p+u/2} L${d-u/2} ${p}Z M${d} ${p-u/5} L${d+u/5} ${p} L${d} ${p+u/5} L${d-u/5} ${p}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let p=4+d*6;c+=`<path stroke-width="1.2" d="M${p} 44 V${p} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:Ce(200,24,a),mark:Ce(24,24,s),corner:Ce(48,48,c)}}function Bm(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:Ce(200,24,i),mark:Ce(24,24,r),corner:Ce(48,48,s)}}function Dd(t){let e=t.family;if(!Fs.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=zm(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),r=e==="botanical"?Pm(o,n):e==="celestial"?Im(o,n):e==="deco"?Fm(o,n):Bm(o,n);return{...r,corner:Nm(r.corner)}}function Nm(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${Et(Number(o)*1.9)}"`)}var Dm=["forums","posts","profile","topics","members","stats"];function ar(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=Hm(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Dm]:[]}}function Hd(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function Hm(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var Vm=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Vd(t,e){return Vm.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function gi(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function jm(t,e,o){let n=e.modifiers??{};for(let i of Object.keys(o))if(!(e.retired&&i in e.retired)&&!(i in n))throw new Error(`${e.id} has no option "${i}"`);let r=e.bodyClass?[e.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${t.toLowerCase()}-${i}-${String(a)}`)}return r}function jd(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var Wm=["above","under","left","right","footer"];function Wd(t){let e=Object.fromEntries(Wm.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(e[`zone-${r}`]+=i),"")),...e}}function qm(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function qd(t,e,o){let n=[],r=Vt.flatMap(L=>jm(L,e[L].manifest,t.parts[L].modifiers));for(let L of Vt)r.push(`mw-part-${L}-${t.parts[L].part.split(".").pop()}`);let i=t.tokens.forumImages,s=i.style==="auto"?e.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?e.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let p=t.tokens.ornament,u=Dd(p);u&&r.push(`mw-ornament-${p.family}`,...Hd(ar(p)));for(let[L,B]of Object.entries(u??{})){let Y=Vd(L,B);Y&&n.push({check:"ornament",message:Y})}let m=u?`:root {
  --orn-divider: ${gi(u.divider)};
  --orn-mark: ${gi(u.mark)};
  --orn-corner: ${gi(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,b=t.tokens.themes,M={"theme-init":o.themeInit.trim(),"fonts-href":Nd(t),"body-class":r.join(" "),"theme-toggle":b.light&&b.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Wo(o.baseJs,t,{"default-theme":b.defaultTheme,"toggle-config":qm(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Bd(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Vt.map(L=>e[L].css)].join(`
`),bodyClasses:r,raw:M,issues:n}}var Um={cols:12,gapX:8,gapY:6,place:{}};function je(t,e){return t.grid??(e?Um:void 0)}var lr=t=>typeof t=="string"?t:t.kind,Re=(t,e,o,n)=>{let r=Math.round(Number(t));return Number.isFinite(r)?Math.max(e,Math.min(o,r)):n},Ud=t=>gd.includes(t)?t:void 0;function Bs(t,e){if(!t)return null;let o=Re(t.c,1,e,0);if(!o)return null;let n={c:o,w:Re(t.w,1,e-o+1,1),r:Re(t.r,1,Te,1),h:Re(t.h,1,Te,1)},r=Ud(t.x),i=Ud(t.y);return r&&(n.x=r),i&&(n.y=i),n}var cr=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;var bi=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0),Gd=(t,e)=>t.r-e.r||t.c-e.c;function Gm(t,e){return{cols:Re(e?.cols??t.cols,1,di,t.cols),minRows:Re(e?.rows??t.rows??1,1,Te,1),fill:!!t.fill,gapX:Re(e?.gapX??t.gapX??12,0,vn,12),gapY:Re(e?.gapY??t.gapY??8,0,vn,8),rowMin:Re(e?.rowMin??t.rowMin??0,0,ui,0)}}function oo(t,e,o){let n=Gm(t,o),r=[],i=[];e.forEach((a,l)=>{let c=o?.cells?.[l],d=Bs(c!==void 0?c:t.place[lr(a)],n.cols);d&&!r.some(p=>cr(p.cell,d))?r.push({entry:a,index:l,cell:d}):i.push({entry:a,index:l})});for(let a of i){let l=bi(r.map(c=>c.cell))+1;l>Te||r.push({...a,cell:{c:1,w:n.cols,r:l,h:1}})}r.sort((a,l)=>Gd(a.cell,l.cell));let s=(o?.held??[]).slice(0,jo);return{cols:n.cols,rows:Math.max(n.minRows,bi(r.map(a=>a.cell))),fill:n.fill,gapX:n.gapX,gapY:n.gapY,rowMin:n.rowMin,items:r,held:s}}function Yd(t,e,o=!1){let n=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px${Xm(t)}`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${e?` data-mw-grid="${e}"`:""} style="${n}">`}var Ym=40;function Xm(t){if(t.fill)return"";let e=bi(t.items.map(i=>i.cell)),o=new Set;for(let i of t.items)for(let s=i.cell.r;s<i.cell.r+i.cell.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=e;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Ym,t.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function Xd(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}function kn(t,e,o){let n=oo(t,e,o);return{list:n.items.map(r=>r.entry),cells:n.items.map(r=>r.cell),held:n.held.slice()}}function Kd(t,e,o,n){for(let r=t.list.length-1;r>=0;r--){if(!cr(t.cells[r],e))continue;let[i]=t.list.splice(r,1);t.cells.splice(r,1),t.held.push({entry:i,...o&&!cr(o,e)?{spot:o,by:n}:{}})}}function Zd(t,e,o){t.list.push(e),t.cells.push(o);let n=t.list.map((r,i)=>({e:r,c:t.cells[i]})).sort((r,i)=>Gd(r.c,i.c));t.list=n.map(r=>r.e),t.cells=n.map(r=>r.c)}function Cn(t,e,o,n){let r={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},i=Bs(o,n);if(!i||!r.list[e])return t;let[s]=r.list.splice(e,1),[a]=r.cells.splice(e,1);return Kd(r,i,a,lr(s)),Zd(r,s,{...i,...a.x&&!o.x?{x:a.x}:{},...a.y&&!o.y?{y:a.y}:{}}),r}function Uo(t,e,o,n){let r={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},i=Bs(o,n);return!i||r.list.length>=jo?t:(Kd(r,i,void 0,lr(e)),Zd(r,e,i),r)}function Sn(t,e,o,n){let r=t.held[e];if(!r)return t;let i={...t,held:t.held.filter((s,a)=>a!==e)};return Uo(i,r.entry,o,n)}function dr(t,e){return{list:t.list.filter((o,n)=>n!==e),cells:t.cells.filter((o,n)=>n!==e),held:t.held.slice()}}function wi(t,e){return{...t,held:t.held.filter((o,n)=>n!==e)}}function ur(t,e,o,n,r){let i=t.cells[e];if(!i)return t;let s=t.cells.filter((p,u)=>u!==e),a=Re(o,1,r-i.c+1,i.w),l=Re(n,1,Te-i.r+1,i.h),c=(p,u)=>!s.some(m=>cr(m,{...i,w:p,h:u}));for(;a>1&&!c(a,Math.min(l,i.h));)a--;for(;l>1&&!c(a,l);)l--;if(!c(a,l))return t;let d=t.cells.slice();return d[e]={c:i.c,w:a,r:i.r,h:l},{...t,cells:d}}function Ns(t,e,o,n){let r=t.cells[e];if(!r)return t;let i=t.cells.slice(),s={c:r.c,w:r.w,r:r.r,h:r.h};return o&&(s.x=o),n&&(s.y=n),i[e]=s,{...t,cells:i}}function Jd(t,e,o){if(e===o)return t;let n=[],r=[],i=[];t.list.forEach((a,l)=>{let c=t.cells[l],d=Math.min(o,Math.max(1,Math.round((c.c-1)*o/e)+1)),p=Math.max(1,Math.min(o-d+1,Math.round(c.w*o/e))),u={...c,c:d,w:p};n.some(m=>cr(m,u))?i.push(a):(n.push(u),r.push(a))});let s={list:r,cells:n,held:t.held.slice()};for(let a of i)s=Uo(s,a,{c:1,w:o,r:bi(s.cells)+1,h:1},o);return s}function fe(t,e,o,n){(t.slots??={})[e]=o.list.slice();let r=t.grid?.[e]??{},i={};for(let a of["cols","rows","gapX","gapY","rowMin"]){let l=n&&a in n?n[a]:r[a];l!==void 0&&(i[a]=l)}i.cells=o.cells.map(a=>({...a})),o.held.length&&(i.held=o.held.map(a=>({...a}))),(t.grid??={})[e]=i,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let s=t.pieces?.[e];if(s)for(let a of Object.keys(s))o.list.includes(a)||delete s[a];s&&!Object.keys(s).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function Qd(t,e,o){let n=s=>JSON.stringify(s),r=t.map((s,a)=>({k:n(s),kind:lr(s),cell:e[a]??null,used:!1})),i=o.map(s=>{let a=r.find(l=>!l.used&&l.k===n(s));if(a)return a.used=!0,a.cell});return o.forEach((s,a)=>{if(i[a]!==void 0)return;let l=r[a];l&&!l.used&&l.kind===lr(s)?(l.used=!0,i[a]=l.cell):i[a]=null}),i}var tu=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`);function ye(t,e){let o=[],n=0;return t.forEach((r,i)=>{let s=e?.row?.[i];for(i>0&&(s===void 0||s>n)&&(n+=1);o.length<=n;)o.push({items:[]});let a=e?.nudge?.[String(i)];o[n].items.push({entry:r,...a&&(a[0]||a[1])?{nudge:[vi(a[0]),vi(a[1])]}:{}})}),o.forEach((r,i)=>{let s=e?.align?.[String(i)];s&&Object.hasOwn(nr,s)&&(r.align=s)}),o.filter(r=>r.items.length)}var vi=t=>Math.max(-te,Math.min(te,Math.round(Number(t)||0)));function Km(t){let e=[],o=[],n={},r={};t.filter(a=>a.items.length).forEach((a,l)=>{a.align&&(n[String(l)]=a.align);for(let c of a.items)c.nudge&&(c.nudge[0]||c.nudge[1])&&(r[String(e.length)]=[vi(c.nudge[0]),vi(c.nudge[1])]),e.push(c.entry),o.push(l)});let s={...o.every((a,l)=>a===l)?{}:{row:o},...Object.keys(n).length?{align:n}:{},...Object.keys(r).length?{nudge:r}:{}};return Object.keys(s).length?{list:e,layout:s}:{list:e}}function Go(t,e,o,n){let r=t.map(a=>({...a,items:a.items.slice()})),i=r[e];if(!i||!i.items[o])return r;if(n==="left"||n==="right"){let a=n==="left"?o-1:o+1;return a<0||a>=i.items.length||([i.items[o],i.items[a]]=[i.items[a],i.items[o]]),r}let[s]=i.items.splice(o,1);if(i.items.length)r.splice(n==="up"?e:e+1,0,{items:[s]});else{let a=n==="up"?e-1:e+1;if(a<0||a>=r.length)return i.items.push(s),r;n==="up"?r[a].items.push(s):r[a].items.unshift(s),r.splice(e,1)}return r.filter(a=>a.items.length)}function Hs(t,e,o,n,r,i){if(e===n&&o===r)return t;let s=t.map(d=>({...d,items:d.items.slice()})),a=s[n]?.items[r],[l]=s[e]?.items.splice(o,1)??[];if(!l||!a)return t;let c=s.findIndex(d=>d.items.includes(a));if(i==="above"||i==="below")s.splice(i==="above"?c:c+1,0,{items:[l]});else{let d=s[c].items.indexOf(a);s[c].items.splice(i==="before"?d:d+1,0,l)}return s.filter(d=>d.items.length)}function We(t,e,o,n){let{list:r,layout:i}=Km(o),s=t.grid?.[e];if(s){s.cells=Qd(t.slots?.[e]??n.slice(),s.cells??[],r),(t.slots??={})[e]=r,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;return}r.length===n.length&&r.every((c,d)=>c===n[d])?delete t.slots?.[e]:(t.slots??={})[e]=r,t.slots&&!Object.keys(t.slots).length&&delete t.slots,i?(t.layout??={})[e]=i:delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let l=t.pieces?.[e];if(l)for(let c of Object.keys(l))r.includes(c)||delete l[c];l&&!Object.keys(l).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function pr(t,e,o,n,r,i,s){e!==r&&Vs(t,e,o,n,t,r,i,s)}function Vs(t,e,o,n,r,i,s,a){let l=ye(t.slots?.[e]??o,t.layout?.[e]),c=no(l,n);if(!c)return;let d=ye(r.slots?.[i]??s,r.layout?.[i]),p=a?no(d,a.index):null;if(a&&!p)return;let[u]=l[c[0]].items.splice(c[1],1),m={entry:u.entry};p?a.where==="above"||a.where==="below"?d.splice(a.where==="above"?p[0]:p[0]+1,0,{items:[m]}):d[p[0]].items.splice(a.where==="before"?p[1]:p[1]+1,0,m):d.push({items:[m]}),We(t,e,l.filter(b=>b.items.length),o),We(r,i,d,s)}function no(t,e){let o=0;for(let n=0;n<t.length;n++)for(let r=0;r<t[n].items.length;r++)if(o++===e)return[n,r];return null}var eu=t=>typeof t=="string"?t:t.kind;function Ds(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function ou(t,e,o,n){if(n&&!e.some(s=>s.items.length))return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let r=0,i=e.map(s=>{let a=s.items.map(l=>{let c=o(l.entry);return t.template==="wrapper"&&(c=Ls(c,eu(l.entry))),l.nudge&&(c=Ds(c,`data-mw-nudge style="--mw-nx:${l.nudge[0]}px;--mw-ny:${l.nudge[1]}px"`)),n&&(c=Ds(c,`data-mw-piece="${n}.${r}" data-mw-kind="${typeof l.entry=="string"?l.entry:l.entry.kind}"`)),r++,c});return a.length>1||s.align?`<div class="mw-row mw-row-${s.align??"start"}">${a.join(`
`)}</div>`:a[0]});return tu(t,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function nu(t,e,o,n,r){let i=oo(je(t,o),e,o);if(!i.items.length&&!r)return"";let s=i.items.map(a=>{let{attrs:l,style:c}=Xd(a.cell),d=n(a.entry);return t.template==="wrapper"&&(d=Ls(d,eu(a.entry))),d=Zm(d,l,c),r&&(d=Ds(d,`data-mw-piece="${r}.${a.index}" data-mw-kind="${typeof a.entry=="string"?a.entry:a.entry.kind}"`)),d});return tu(t,[`${Yd(i,r,!t.grid)}
${s.join(`
`)}
</div>`])}function Zm(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${i}${n[3]}>`+t.slice(n.index+n[0].length)}var ru=/\{\{label:(\w+)\|([^}]*)\}\}/g,Jm=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Qm(t){return[...t.matchAll(ru)].map(e=>({role:e[1],label:e[2]}))}function iu(t,e,o){let n=new Set(e.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${t} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!wn(r))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(r=>o.hide?.includes(r.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function tf(t,e){let o=new Set(e?.hide??[]);return t.replace(Jm,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(ru,(n,r,i)=>e?.labels?.[r]!==void 0?vo(e.labels[r]):i)}function ef(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>e?.labels?.[r]!==void 0?vo(e.labels[r]):i)}function su(t,e,o){for(let[n,r]of Object.entries(e.pieces??{}))for(let i of Object.keys(r))if(!o[n]?.includes(i))throw new Error(`${t.id} slot "${n}" has no "${i}" piece to set`);return(n,r)=>e.pieces?.[n]?.[r]}var ro=t=>typeof t=="string"?t:t.kind,of=t=>wo.includes(t),nf={fact:"fact",link:"link"},au=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function js(t,e){let o=ro(e);return au(e)?nf[o]:t.blocks[o]}var rf=t=>au(t)?`${ro(t)}-styled`:ro(t);function sf(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!ci(t.text))throw new Error("Bad words for a text piece");return}if(!wn(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=bn))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!ai(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?er:or;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function lu(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(e.kind==="text"){if(s==="text")return vo(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return vo(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return vo(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var af=/\{\{slot:([\w-]+)\}\}/g;function yi(t,e){Ws(t,e);let o=t.slots??{},n=e.slots??{};for(let i of[...Object.keys(n),...Object.keys(e.layout??{})])if(!(i in o))throw new Error(`${t.id} has no slot "${i}"`);let r={};for(let[i,s]of Object.entries(o)){let a=n[i]??s.default;if(a.length>jo)throw new Error(`${t.id} slot "${i}" holds more than ${jo} pieces`);let l=new Set;for(let c of a){let d=ro(c);if(!(d in he))throw new Error(`Unknown piece "${d}"`);if(!s.blocks[d])throw new Error(`${t.id} slot "${i}" cannot hold "${d}"`);if(of(d)){sf(c);continue}if(typeof c!="string")throw new Error(`"${d}" takes no settings`);if(l.has(d))throw new Error(`${t.id} slot "${i}" holds "${d}" twice`);l.add(d)}r[i]=a}return r}function Ws(t,e){for(let[o,n]of Object.entries(t.retired??{})){let r=e.modifiers;if(!(!r||!(o in r))){if(r[o]===!1)for(let[i,s]of Object.entries(t.slots??{})){let a=e.slots?.[i]??s.default,l=a.indexOf(n);if(l<0)continue;let c=ye(a,e.layout?.[i]),d=no(c,l);e.grid?.[i]?((e.slots??={})[i]=a.filter((p,u)=>u!==l),e.grid[i].cells=e.grid[i].cells?.filter((p,u)=>u!==l)):We(e,i,c.map((p,u)=>u===d[0]?{...p,items:p.items.filter((m,b)=>b!==d[1])}:p),s.default)}delete r[o]}}for(let[o,n]of Object.entries(t.slots??{})){let r=Object.keys(n.from??{});if(r.some(i=>e.slots?.[i]||e.layout?.[i]||e.grid?.[i]||e.pieces?.[i])){if(r.some(i=>e.slots?.[i])){let i=[];for(let a of r)for(let l of e.slots?.[a]??n.from[a])(typeof l!="string"||!i.includes(l))&&i.push(l);let s=new Set(r.flatMap(a=>n.from[a]));n.default.forEach((a,l)=>{!s.has(a)&&!i.includes(a)&&i.splice(Math.min(l,i.length),0,a)}),(e.slots??={})[o]=i.slice(0,jo)}for(let i of r)e.pieces?.[i]&&(e.pieces[o]={...e.pieces[i],...e.pieces[o]??{}}),delete e.slots?.[i],delete e.layout?.[i],delete e.grid?.[i],delete e.pieces?.[i];for(let i of["slots","layout","grid","pieces"])e[i]&&!Object.keys(e[i]).length&&delete e[i]}}}function lf(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function cu(t,e,o,n,r,i=!1){let s=yi(o,n),a=su(o,n,s),l=t,c=new Set;for(;/\{\{slot:/.test(l);)if(l=l.replace(af,(p,u)=>{if(c.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return c.add(u),d(u)}),c.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l;function d(p){let u=lf(o,p,e);return(je(u,n.grid?.[p])?(m,b)=>nu(u,s[p],n.grid?.[p],m,b):(m,b)=>ou(u,ye(s[p],n.layout?.[p]),m,b))(m=>{let b=r(js(u,m));if(typeof m!="string")return lu(b,m,y=>`<!-- |field_${y}| -->`);let M=a(p,m);return M&&iu(`${o.id} slot "${p}" ${m}`,Qm(b),M),tf(b,M)},i?`${o.section}.${p}`:void 0)}}function du(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let r=yi(e,o),i=su(e,o,r);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let b of l.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))c.set(b[1],b[2]);let d=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],p=d?JSON.parse(d):{},u=r[a];if(!u)throw new Error(`${e.id} has no slot "${a}"`);let m=e.slots[a];return(je(m,o.grid?.[a])?(b,M)=>nu(m,u,o.grid?.[a],b,M):(b,M)=>ou(m,ye(u,o.layout?.[a]),b,M))(b=>{let M=c.get(rf(b))??"";if(typeof b!="string")return lu(M,b,L=>p[L]??"");let y=i(a,b);return y&&iu(`${e.id} slot "${a}" ${b}`,[...M.matchAll(/<mw-f k="(\w+)">/g)].map(L=>({role:L[1],label:""})),y),ef(M,y)},n?`${e.section}.${a}`:void 0)})}function uu(t,e,o,n){if(!t.slots)return e;let r=yi(t,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l)i.add(js(t.slots[a],c));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function pu(t,e,o){let n={...t.fields};if(!t.slots)return n;let r=yi(t,e);for(let[i,s]of Object.entries(r))for(let a of s){let l=typeof a=="string"?e.pieces?.[i]?.[a]:void 0;for(let[c,d]of Object.entries(o(js(t.slots[i],a))??{}))l?.hide?.includes(c)||(n[c]=l?.labels?.[c]?{...d,label:l.labels[c]}:d);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}function hu(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var mu=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function fu(t){let e=Vo[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function cf(t,e){let o=Vo[t],n=mu(e?.words?.trim()||o.label),r=e?.emoji?.trim(),i=e&&r&&si(r)?e.show:"words";if(i==="words"&&n===o.label)return fu(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${mu(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function gu(t,e){if(!e)return t;for(let o of ii){let n=cf(o,e[o]),r=fu(o);n!==r&&(t=df(t,r,n))}return t}function df(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var uf=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);function yo(t,e,o){let n=t.indexOf(o,e);return n<0?t.length:n+o.length}function hr(t,e){let o=e+1;for(;o<t.length;){let n=t[o];if(t.startsWith("<!--",o))o=yo(t,o+4,"-->");else if(t.startsWith("{{",o))o=yo(t,o+2,"}}");else if(n==='"'||n==="'"){let r=o+1;for(;r<t.length&&t[r]!==n;)r=t.startsWith("<!--",r)?yo(t,r+4,"-->"):r+1;o=r+1}else{if(n===">")return o;o++}}return t.length-1}var pf=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function wu(t,e){return e==="all"?t:t.replace(pf,(o,n)=>e.has(n)?o:"")}function bu(t,e){let o=/^<([a-zA-Z][\w:-]*)/.exec(t.slice(e,e+80))[1].toLowerCase(),n=hr(t,e);if(uf.has(o)||t[n-1]==="/")return n+1;let r=1,i=n+1;for(;i<t.length;)if(t.startsWith("<!--",i))i=yo(t,i+4,"-->");else if(t.startsWith("{{",i))i=yo(t,i+2,"}}");else if(t[i]==="<"){let s=/^<(\/?)([a-zA-Z][\w:-]*)/.exec(t.slice(i,i+80));if(!s||s[2].toLowerCase()!==o){i=s&&!s[1]?hr(t,i)+1:i+1;continue}if(s[1]){r-=1;let a=yo(t,i,">");if(r===0)return a;i=a}else{let a=hr(t,i);t[a-1]!=="/"&&(r+=1),i=a+1}}else i++;return t.length}function vu(t,e){let o=t;for(let[n,r]of Object.entries(e)){if(!r.length)continue;let i=`data-mw-el="${n}"`,s=0;for(;;){let a=o.indexOf(i,s);if(a<0)break;let l=o.lastIndexOf("<",a);for(;l>0&&!/^<[a-zA-Z]/.test(o.slice(l,l+2));)l=o.lastIndexOf("<",l-1);let c=hr(o,l),d=bu(o,l),p=[],u=c+1,m=o.lastIndexOf("</",d-1);for(;u<m;)if(o.startsWith("<!--",u))u=yo(o,u+4,"-->");else if(o.startsWith("{{",u))u=yo(o,u+2,"}}");else if(/^<[a-zA-Z]/.test(o.slice(u,u+2))){let L=bu(o,u),B=o.slice(u,hr(o,u)+1),Y=new RegExp(`data-mw-el="${n.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}\\.(\\d+)"`).exec(B);Y&&p.push({start:u,end:L,n:Number(Y[1])}),u=L}else u++;let b=L=>{let B=r.indexOf(L);return B<0?r.length+L:B},M=[...p].sort((L,B)=>b(L.n)-b(B.n)),y=o.slice(0,p[0]?.start??d);p.length>1&&(p.forEach((L,B)=>{y+=o.slice(M[B].start,M[B].end),y+=o.slice(L.end,p[B+1]?.start??L.end)}),y+=o.slice(p[p.length-1].end),o=y),s=a+i.length}}return o}function yu(t,e,o,n={}){let r={};for(let m of Vt){let b=t.parts[m].part,M=e.parts[b];if(!M)throw new Error(`Preview data for ${b} is not loaded`);if(M.manifest.section!==m)throw new Error(`${b} is a ${M.manifest.section} part, not ${m}`);r[m]=M}let i=Object.fromEntries(Vt.map(m=>{let b=r[m];return[m,{manifest:b.manifest,css:uu(b.manifest,b.css,t.parts[m],M=>b.blocks[M]?.css??"")}]})),s=qd(t,i,{...e.base,wrapper:""}),a=m=>r[m].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=m=>{let b=Vt.find(B=>r[B].manifest.slot===m),M=b?a(b):void 0,y=M?.wrapper;if(!b||!y)return"";let L=r[b];return Wo(cu(y,"wrapper",L.manifest,t.parts[b],B=>M.blocks?.[B]??L.blocks[B]?.html??"",n.markPieces),t,l)},d=Vt.map(m=>{let b=a(m)?.crumbs;return b?Wo(b,t,l):""}).join(""),p=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(m,b,M)=>{let y=a(b),L=y?.regions[Number(M)];if(L===void 0)throw new Error(`${r[b].manifest.id} has no region ${M} on the ${o} page`);let B=b;return Wo(du(L,r[B].manifest,t.parts[B],n.markPieces),t,y.values)}),u=Wo(e.page.shell,t,{...s.raw,...l,"core-BOARD":p,...Wd(c("header")),...jd(t,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return u=wu(vu(u,Pd(t)),n.inspect?"all":zd(t)),t.tokens.menuIcons||(u=Gc(u)),u=gu(u,t.tokens.buttons),n.theme&&(u=u.replace("<html",`<html data-theme="${n.theme}"`)),{html:u,issues:s.issues}}var xu="A-Za-z0-9_-",qs=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,xi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function ku(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function Cu(t,e=Math.random){let o=new Set;for(let u of t.matchAll(qs))for(let m of u[3].split(/\s+/))m&&o.add(m);let n=new Set,r=[];for(let u of t.matchAll(xi)){ku(u[2],m=>(n.add(m),m));for(let m of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(m[1])}let i=t.replace(xi,"").replace(qs," "),s=u=>new RegExp(`(^|[^${xu}])${u.replace(/[-]/g,"\\-")}($|[^${xu}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||r.some(b=>u.includes(b))||s(u))continue;let m;do m="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(u,m),a[m]=u}let d=u=>l.get(u)??u;return{html:t.replace(qs,(u,m,b,M)=>`${m}${b}${M.split(/(\s+)/).map(d).join("")}${b}`).replace(xi,(u,m,b,M)=>m+ku(b,d)+M),map:a}}function Su(t){return t.replace(xi,(e,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}function ki(t){return t.split(/[:(]/)[0].trim()}var Us=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function hf(t,e,o){let n=Us(o);if(!n.length)return 0;let r=[Us(ki(e)),Us(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function Lu(t,e,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=hf(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Eu(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var mf={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function $u(t,e){return Object.entries(t).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:mf[n.kind],field:r?Number(r[1]):e[o]??null}})}var mr=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Au(t,e){let o=e.filter(i=>i.field!==null),n=e.filter(i=>i.field===null),r=i=>`<li><h3>${mr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${mr(i.about)}</p>`:""}<p class="kind">${mr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${mr(t)}: field sheet</title>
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
<h1>${mr(t)}: field sheet</h1>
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
`}var Se=4.5,Mu=12,Gs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function gr(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:co(o.background,o.panel??o.surface,n.panel),card:co(o.background,o.card??o.surfaceAlt,n.card)}}function Tu(t){let e=[];for(let o of["light","dark"]){let n=gr(t,o);if(!n)continue;for(let[i,s]of Gs){let a=Wt(n[i],n[s]);a<Se&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${Se}:1`})}let r=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=ke(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=Wt(n.text,s.color);c<Se&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${Se}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Wt(a,n[l]);c<Se&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${Se}:1`})}}for(let i of t.tokens.prefixes){let s=Wt(i.color,n.surface);s<Se&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${Se}:1`})}}return e.push(...ff(t)),e}function fr(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=gr(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??co(n.border,n.text,.5):n[e]??null}function Ys(t,e,o,n){let r=t.tokens.elements?.[e];if(!r||r.hide||!t.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?ke(r.gradient).map(l=>l.color):r.background?[fr(t,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=ke(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>Wt(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?fr(t,r.color,o):n?.color||gr(t,o).text;return a?{ratio:Math.min(...s.map(l=>Wt(a,l))),fg:a,bgs:s}:null}function ff(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let r=Ys(t,n,o);r&&r.ratio<Se&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${Se}:1`})}return e}function gf(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function Ru(t){let e=gf(t);return e+1e-9<Mu?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${Mu}px`}]:[]}var _u=/^#[0-9a-f]{6}$/,bf=t=>_u.test(t);function Ci(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),_u.test(e)?e:null}function Ou(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,r=(e&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function Si(t,e,o){let n=r=>{let i=(r+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function wf(t,e=7){let o=on(t);return Array.from({length:e},(n,r)=>$r({...o,l:92-77*r/(e-1)}))}function vf(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&bf(o)).slice(0,12):[]}catch{return[]}}var Xt=(t,e={},o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},Li=null;function Yo(t){let e=Ci(t.value)??"#000000",o=Ou(e),n=Xt("div",{class:"cp"}),r=Xt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),i=Xt("span",{class:"cp-chip","aria-hidden":"true"}),s=Xt("span",{class:"cp-code"});r.append(i,s);let a=Xt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(r,a);let l=Xt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Xt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Xt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),p=Xt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Xt("div",{class:"cp-tools"});u.append(p);let m=window.EyeDropper;if(m){let Z=Xt("button",{type:"button",class:"cp-small"},"Pick from screen");Z.addEventListener("click",()=>{new m().open().then(ut=>{let et=Ci(ut.sRGBHex);et&&G(et)}).catch(()=>{})}),u.append(Z)}let b=Xt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),M=Xt("div",{class:"cp-reuse"}),y=Xt("p",{class:"cp-contrast","aria-live":"polite"}),L=Xt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,u,Xt("p",{class:"cp-head"},"Lighter and darker"),b,M,y,L);let B=(Z,ut)=>{let et=Xt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${ut} ${Z}`,"aria-label":`${ut} ${Z}`});return et.style.background=Z,Z===e&&et.setAttribute("aria-current","true"),et.addEventListener("click",()=>G(Z)),et};function Y(Z=!1){i.style.background=e,s.textContent=e,r.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${Si(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),Z||(d.value=String(Math.round(o.h))),document.activeElement!==p&&(p.value=e),b.replaceChildren(...wf(e).map((et,ne)=>B(et,ne<3?"Lighter":ne>3?"Darker":"Middle")));let ut=t.against?.();if(ut){let et=Wt(e,ut.hex);y.textContent=`Against ${ut.label}: ${et.toFixed(1)} to 1. ${et>=4.5?"Easy to read.":et>=3?"Fine for big text only.":"Hard to read."}`,y.className=`cp-contrast ${et>=4.5?"cp-ok":"cp-low"}`}else y.textContent=""}function G(Z,ut){e=Z,o=ut??Ou(Z),Y(!!ut),t.onInput(e)}function ot(){M.replaceChildren();let Z=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",vf().map(ut=>({label:"Mood color",hex:ut}))]];for(let[ut,et]of Z){let ne=new Set,Bt=et.flatMap(jt=>{let Kt=Ci(jt.hex);return!Kt||ne.has(Kt)?[]:(ne.add(Kt),[{label:jt.label,hex:Kt}])});if(!Bt.length)continue;let ie=Xt("div",{class:"cp-swatches",role:"list","aria-label":ut});ie.append(...Bt.map(jt=>B(jt.hex,jt.label))),M.append(Xt("p",{class:"cp-head"},ut),ie)}}let gt=Z=>{let ut=l.getBoundingClientRect(),et=Math.min(1,Math.max(0,(Z.clientX-ut.left)/ut.width)),ne=1-Math.min(1,Math.max(0,(Z.clientY-ut.top)/ut.height)),Bt={h:o.h,s:et,v:ne};G(Si(Bt.h,et,ne),Bt)};l.addEventListener("pointerdown",Z=>{l.setPointerCapture(Z.pointerId),gt(Z)}),l.addEventListener("pointermove",Z=>{l.hasPointerCapture(Z.pointerId)&&gt(Z)}),l.addEventListener("keydown",Z=>{let ut=Z.shiftKey?.1:.02,et={...o};if(Z.key==="ArrowLeft")et.s=Math.max(0,et.s-ut);else if(Z.key==="ArrowRight")et.s=Math.min(1,et.s+ut);else if(Z.key==="ArrowUp")et.v=Math.min(1,et.v+ut);else if(Z.key==="ArrowDown")et.v=Math.max(0,et.v-ut);else return;Z.preventDefault(),G(Si(et.h,et.s,et.v),et)}),d.addEventListener("input",()=>{let Z={...o,h:Number(d.value)};G(Si(Z.h,Z.s,Z.v),Z)}),p.addEventListener("input",()=>{let Z=Ci(p.value);p.setAttribute("aria-invalid",Z?"false":"true"),Z&&Z!==e&&G(Z)}),p.addEventListener("blur",()=>{p.value=e,p.setAttribute("aria-invalid","false")});let Lt=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),Li===Lt&&(Li=null)};return r.addEventListener("click",()=>{if(!a.hidden)return Lt();Li?.(),Li=Lt,ot(),Y(),a.hidden=!1,r.setAttribute("aria-expanded","true"),t.onOpen?.()}),L.addEventListener("click",()=>{Lt(),r.focus()}),a.addEventListener("keydown",Z=>{Z.key==="Escape"&&(Lt(),r.focus())}),Y(),n}var Xo=(t,e,o)=>Math.max(e,Math.min(o,t));function Ko(t,e,o){let n=on(t);return $r({l:e(n.l),a:n.a*o,b:n.b*o})}function zu(t,e){let o=e==="dark",n=o?.8:.6,r=on(t.background).l,i=o?Xo(100-r,6,16):Xo(100-r,92,97),s=d=>Math.abs(on(d).l-r),a={...t};a.background=Ko(t.background,()=>i,n);for(let d of["surface","panel"]){let p=t[d];p&&(a[d]=Ko(p,()=>o?Xo(i+s(p)*1.2,i,26):Xo(i+s(p)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let p=t[d];p&&(a[d]=Ko(p,()=>o?Xo(i+s(p)*1.2,i+3,30):Xo(i-s(p)*.4,82,i-3),n))}let l=(d,p)=>u=>Xo(100-u,d,p);a.border=Ko(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Ko(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Ko(t.text,o?l(82,94):l(8,22),n),a.textMuted=Ko(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=nn(a.text,c,7),a.textMuted=nn(a.textMuted,c,4.5),a.link=nn(t.link,c,4.5),a.accent=nn(t.accent,[a.background,a.surface],3),a.onAccent=nn(t.onAccent,[a.accent],4.5),a}var yf={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Ei={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Zo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},xf={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Pu={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Oe={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Iu=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Fu=["panel","card","borderStrong"],kf={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Cf={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},Sf={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Lf={above:"Above the header",below:"Under the header",tworows:"Two rows"},Ln=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function C(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Pt(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var Ef=0;function D(t,e,o){let n=C("div",{class:"tune-row"});n.dataset.find=e;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=e;else if(r)r.setAttribute("label",e);else{let i=`tune-${++Ef}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(C("label",{for:i},e))}return n.append(o),t.append(n),n}var Xs="(max-width: 699px)",de="__none";function dt(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",r=Pt("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)r.append(Pt("wa-option",{value:s.value||de},s.label));return(s=>{let a=s||(n?"":de);r.setAttribute("value",a),r.value=a})(e),r.addEventListener("change",()=>o(r.value===de?"":r.value)),r}function Ct(t,e,o,n,r,i){let s=C("span",{class:"tune-slider"}),a=Pt("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=C("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=C("output",{}),d=(String(o).split(".")[1]??"").length,p=u=>{let m=r(u),b=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=b?b[1]:m};return l.value=String(n),p(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),p(u),i(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(e,Math.max(t,u))-t)/o)*o+t).toFixed(d));l.value=String(m),a.value=m,p(m),i(m)}),s.append(a,l,c),s}function En(t,e){let o=Pt("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function qe(t,e,o,n){let r=Pt("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return r.append(Pt("wa-icon",{name:t,label:e})),r.disabled=o,r.addEventListener("click",n),r}function xo(t,e,o,n){let r=Pt("wa-details",{class:t,summary:e,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function br(t,e,o,n){let r=C("div",{class:"tune-grad"}),i=C("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=qo({...e,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(p=>({color:p.color,at:Math.round(p.at)}));let d=ke(l);l.from=d[0].color,l.to=d[d.length-1].color},a=ke(e);if(a.forEach((l,c)=>{let d=C("div",{class:"tune-grad-stop"}),p=`Color ${c+1}`;d.append(C("span",{class:"tune-grad-name"},p),Yo({label:p,value:l.color,palette:n,onInput:m=>o(b=>{let M=ke(b);M[c].color=m,s(b,M)})}));let u=Ct(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(b=>{let M=ke(b);M[c].at=m,s(b,M)}));if(u.classList.add("tune-grad-at"),d.append(u),a.length>2){let m=C("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${p.toLowerCase()}`),m.addEventListener("click",()=>o(b=>{let M=ke(b);M.splice(c,1),s(b,M)},!0)),d.append(m)}r.append(d)}),a.length<dd){let l=C("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=ke(c),p=0;for(let M=1;M<d.length;M++)d[M].at-d[M-1].at>d[p+1].at-d[p].at&&(p=M-1);let u=d[p],m=d[p+1],b=[1,3,5].map(M=>Math.round((parseInt(u.color.slice(M,M+2),16)+parseInt(m.color.slice(M,M+2),16))/2).toString(16).padStart(2,"0"));d.splice(p+1,0,{color:`#${b.join("")}`,at:(u.at+m.at)/2}),s(c,d)},!0)),r.append(l)}D(r,"Shape",dt([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&D(r,e.shape==="conic"?"Starting angle":"Direction",Ct(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(D(r,"Center, left to right",Ct(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),D(r,"Center, top to bottom",Ct(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(r)}function Bu(t,e){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>tn());let c=matchMedia(Xs);c.addEventListener("change",()=>tn());let d=null,p=null,u=null,m=null;function b(w,g,$,S){let k=`${r}:${g}`,T=n.has(k)||!a.has(r)&&!w.querySelector("wa-details.tune-group");T&&n.add(k);let _=xo("tune-group",g,T,P=>P?n.add(k):n.delete(k));return S&&_.append(C("p",{class:"tune-also"},`Also changes: ${S}.`)),$&&_.append(C("p",{class:"tune-note"},$)),w.append(_),_}function M(w,g,$){let S=Pt("wa-select",{size:"small",value:w||de});g&&S.append(Pt("wa-option",{value:de},typeof g=="string"?g:"Same as body text"));let k=e.fonts.some(T=>T.fonts.includes(w??""));w&&!k&&S.append(Pt("wa-option",{value:w},w));for(let T of e.fonts){S.append(C("small",{},T.label));for(let _ of T.fonts)S.append(Pt("wa-option",{value:_},_))}return S.value=w||de,S.addEventListener("change",()=>$(S.value===de?"":S.value)),S}let y=!1;function L(){if(y)return;y=!0;let w=e.fonts.flatMap(S=>S.fonts),g=[...new Set(w.join(""))].join(""),$=document.createElement("link");$.rel="stylesheet",$.href=`https://fonts.googleapis.com/css2?${w.map(S=>`family=${encodeURIComponent(S).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(g)}&display=swap`,document.head.append($)}function B(w,g,$){let S=C("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),k=Pt("wa-select",{size:"small",value:w.font||de,class:"tune-words-font","aria-label":"Font"});k.append(Pt("wa-option",{value:de},"The layout's font"));for(let q of e.fonts){k.append(C("small",{},q.label));for(let K of q.fonts){let lt=Pt("wa-option",{value:K},K);lt.style.fontFamily=`"${K}", system-ui, sans-serif`,k.append(lt)}}w.font&&!e.fonts.some(q=>q.fonts.includes(w.font))&&k.append(Pt("wa-option",{value:w.font},w.font)),k.value=w.font||de,w.font&&(k.style.fontFamily=`"${w.font}", system-ui, sans-serif`),k.addEventListener("wa-show",L),k.addEventListener("pointerenter",L,{once:!0}),k.addEventListener("focusin",L,{once:!0}),k.addEventListener("change",()=>$(q=>q.font=k.value===de?void 0:k.value,!0)),S.append(k);let T=C("div",{class:"tune-words-strip"}),_=(q,K,lt,_t)=>{let at=Pt("wa-button",{size:"small",appearance:lt?"accent":"outlined",variant:lt?"brand":"neutral",class:"tune-icon-btn",title:K});return at.setAttribute("aria-pressed",String(lt)),at.append(Pt("wa-icon",{name:q,label:K})),at.addEventListener("click",_t),at},P=Pt("wa-button-group",{label:"Bold, italic, underline"}),A=(w.weight??g.weight)>=600;P.append(_("text-b","Bold",A,()=>$(q=>q.weight=A?400:700,!0)),_("text-italic","Italic",w.italic===!0,()=>$(q=>q.italic=w.italic?void 0:!0,!0)),_("text-underline","Underline",w.underline===!0,()=>$(q=>q.underline=w.underline?void 0:!0,!0))),T.append(P);let x=Pt("wa-select",{size:"small",value:w.case??de,class:"tune-words-case","aria-label":"Letters",title:"Letters"});x.append(Pt("wa-option",{value:de},"Aa"));for(let[q,K]of Object.entries(bd))x.append(Pt("wa-option",{value:q},K));x.value=w.case??de,x.addEventListener("change",()=>$(q=>q.case=x.value===de?void 0:x.value,!0)),T.append(x);let R=Pt("wa-button-group",{label:"Line up"});for(let[q,K]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let lt=w.align===q;R.append(_(K,`Line up: ${wd[q]}`,lt,()=>$(_t=>_t.align=lt?void 0:q,!0)))}T.append(R);let O=w.size??(Math.round(g.size)||16),N=C("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),I=C("output",{"aria-live":"polite"},`${O} px`);w.size===void 0&&I.classList.add("tune-unset-out");let W=q=>$(K=>K.size=Math.min(rr[1],Math.max(rr[0],O+q)),!0);if(N.append(qe("minus","Smaller text",O<=rr[0],()=>W(-1)),I,qe("plus","Bigger text",O>=rr[1],()=>W(1))),T.append(N),S.append(T),w.size!==void 0||w.font||w.weight!==void 0||w.italic!==void 0||w.underline!==void 0||w.case||w.align){let q=C("button",{type:"button",class:"tune-link"},"Words back to the layout's own");q.addEventListener("click",()=>$(K=>{for(let lt of["size","font","weight","italic","underline","case","align"])delete K[lt]},!0)),S.append(q)}return S}function Y(w,g){let $=C("section",{class:"tune-inspect","aria-label":"The element you picked"}),S=$,k={layout:C("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:C("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},T=n.has("insp-tab:style")||g.phone&&!n.has("insp-tab:layout")?"style":"layout",_=(h,v,z=k.style)=>{let j=`insp:${h}`,X=xo("tune-inspect-group",h,n.has(j)||v&&!n.has(`!${j}`),tt=>{n.delete(tt?`!${j}`:j),n.add(tt?j:`!${j}`)});z.append(X),S=X},P=C("div",{class:"tune-inspect-head"}),A=g.name.indexOf(": "),x=C("div");x.append(C("h3",{},A>0?g.name.slice(0,A):g.name)),A>0&&x.append(C("p",{class:"tune-note tune-inspect-what"},g.name.slice(A+2))),P.append(x);let R=C("button",{type:"button",class:"pv-btn"},"Done");R.addEventListener("click",()=>e.pick?.(null)),P.append(R),S.append(P);let O=C("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[h,v]of[["layout","Layout"],["style","Style"]]){let z=C("button",{type:"button",role:"tab",id:`tune-tab-${h}`,"aria-controls":`tune-pane-${h}`,"aria-selected":String(h===T)},v);z.tabIndex=h===T?0:-1,z.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${h}`);for(let[j,X]of Object.entries(k))X.hidden=j!==h;for(let j of O.querySelectorAll("[role=tab]")){let X=j===z;j.setAttribute("aria-selected",String(X)),j.tabIndex=X?0:-1}}),z.addEventListener("keydown",j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;let X=O.querySelector(`[role=tab]:not(#${z.id})`);X.click(),X.focus()}),O.append(z)}$.append(O);for(let[h,v]of Object.entries(k))v.setAttribute("aria-labelledby",`tune-tab-${h}`),v.hidden=h!==T,$.append(v);if(S=k.layout,!g.phone&&g.piece){let[h,v,z]=g.piece.split("."),j=e.parts.find(tt=>tt.id===e.spec().parts[h]?.part),X=j?.slots?.[v];if(X){let tt=C("div",{class:"tune-inspect-place"});tt.append(C("p",{class:"tune-inspect-sub"},`Where it sits in ${X.label.replace(/^The /,"the ")}`)),ut(tt,h,v,X,j?.zones?j.slots:void 0,Number(z));let nt=C("button",{type:"button",class:"tune-link"},`Every piece in ${X.label.replace(/^The /,"the ")}`);nt.addEventListener("click",()=>{let ct=Pu[h];ct&&(r=ct),n.add(`${r}:Layout`),tn(),t.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),tt.append(nt);let U=e.splitParts?.(g.piece)??[];if(U.length){let ct=g.piece,rt=C("button",{type:"button",class:"pv-btn"},"Split into pieces");rt.addEventListener("click",()=>e.splitPiece?.(ct)),tt.append(C("p",{class:"tune-note"},`Split it into ${U.join(", ")}, so each moves on its own.`),rt)}k.layout.append(tt)}}let N=g.address,I=e.spec().tokens.elements?.[N]??{},W=e.theme(),q=e.spec().tokens.themes[W],K=(h,v=!1)=>e.change(z=>{let j=z.tokens.elements??={},X=j[N]??={};h(X);for(let tt of Object.keys(X))X[tt]===void 0&&delete X[tt];Object.keys(X).length||delete j[N],Object.keys(j).length||delete z.tokens.elements},v),lt=h=>h===""?void 0:h;D(k.layout,"Hide it",En(!!I.hide,h=>K(v=>v.hide=h||void 0))),g.phone&&k.layout.append(C("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let _t=(h,v,z,j)=>{let X=v===void 0?"":typeof v=="string"?v:"own";D(S,h,dt([{value:"",label:"The layout's own"},...Object.entries(pi).map(([tt,nt])=>({value:tt,label:nt.label})),{value:"own",label:"A color of my own"}],X,tt=>K(nt=>{if(tt==="own"){let U=/^#[0-9a-f]{6}$/i.test(z)?z.toLowerCase():q.accent;j(nt,{light:U,dark:U})}else j(nt,lt(tt))},!0))),v&&typeof v!="string"&&D(S,`${h}, ${W} theme`,Yo({label:h,value:v[W],palette:Bt,onInput:tt=>K(nt=>j(nt,{...v,[W]:tt}))}))};_("Colors",!1),_t("Text color",I.color,g.now.color,(h,v)=>h.color=v),_t("Fill",I.gradient?void 0:I.background,g.now.background,(h,v)=>{h.background=v,delete h.gradient}),D(S,"Gradient fill",En(!!I.gradient,h=>K(v=>{h?v.gradient={from:q.accent,to:q.surface,angle:135,shape:"linear",stops:[{color:q.accent,at:0},{color:q.surface,at:100}]}:delete v.gradient},!0))),I.gradient&&br(S,I.gradient,(h,v)=>K(z=>h(z.gradient),v),Bt);let at=C("div",{class:"tune-warnings","aria-live":"polite"});S.append(at),p=()=>{at.textContent="";let h=e.spec(),v=e.theme(),z=Ys(h,N,v,g.seen?.theme===v?g.seen:void 0);if(!z)return;let j=z.ratio.toFixed(2);if(z.ratio>=Se){at.append(C("p",{class:"tune-ok"},`Easy to read: ${j} to 1.`));return}at.append(C("p",{class:"tune-warn-head"},`This text may be hard to read: ${j} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let X=h.tokens.elements?.[N]??{},tt=v==="light"?"dark":"light",nt=(Ht,Qt)=>{let ge=h.tokens.themes[tt]?fr(h,Ht,tt):null;return v==="light"?{light:Qt,dark:ge??Qt}:{light:ge??Qt,dark:Qt}},U=C("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),ct=new Set,rt=(Ht,Qt,ge,Tn)=>{if(!Qt||ct.has(Ht+Qt+ge))return;ct.add(Ht+Qt+ge);let Rn=C("button",{type:"button",class:"tune-choice"}),Ni=C("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Ni.style.color=Qt,Ni.style.background=ge,Rn.append(Ni,C("span",{},Ht)),Rn.addEventListener("click",()=>K(Tn,!0)),U.append(Rn)},pt=z.bgs[0],Mt=z.bgs.every(Ht=>Wt(Ht,"#000000")<Wt(Ht,"#ffffff"));if(z.letters){at.append(C("p",{class:"tune-note"},"The hardest part is the gradient color "+z.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Ht,Qt,ge]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",Mt?"#ffffff":"#000000",7]]){let Tn=Eo(z.fg,z.bgs,Qt,ge);Tn&&rt(Ht,Tn,pt,Rn=>Rn.color=nt(X.color,Tn))}let ae=!X.gradient&&X.background?fr(h,X.background,v):null;if(ae){let Ht=Wt(z.fg,"#000000")<Wt(z.fg,"#ffffff"),Qt=Eo(ae,[z.fg],Ht?"#ffffff":"#000000");Qt&&rt(Ht?"Lighter fill":"Darker fill",z.fg,Qt,ge=>ge.background=nt(X.background,Qt))}U.childElementCount&&(at.append(C("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),at.append(U))},p(),_("Words",!g.now.pic),k.style.prepend(S),S.append(B(I,g.now,K));let Q=(h,v,z,j,X,tt,nt)=>{let U=I[v]??Math.min(j,Math.max(z,Math.round(tt/X)*X)),ct=D(S,h,Ct(z,j,X,U,nt,rt=>{ct.classList.remove("tune-unset"),K(pt=>pt[v]=rt)}));if(I[v]===void 0)ct.classList.add("tune-unset");else{let rt=C("button",{type:"button",class:"tune-link"},"Use the layout's own");rt.addEventListener("click",()=>K(pt=>delete pt[v],!0)),ct.append(rt)}},bt=xo("tune-inspect-group tune-more","More word settings",n.has("insp:more"),h=>h?n.add("insp:more"):n.delete("insp:more"));S.append(bt);let xt=S;S=bt,D(S,"Weight",dt([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(h=>({value:String(h),label:yf[h]??String(h)}))],I.weight?String(I.weight):"",h=>K(v=>v.weight=h?Number(h):void 0))),Q("Letter spacing","spacing",-2,20,.5,g.now.spacing,h=>`${h} px`),Q("Line height","lineHeight",.8,3,.05,g.now.lineHeight||1.4,h=>`${h}\xD7`),S=xt;let It=xo("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(I.textGradient||I.stroke||I.textShadow),h=>h?n.add("insp:fx"):n.delete("insp:fx"));S.append(It),S=It,D(S,"Gradient letters",En(!!I.textGradient,h=>K(v=>{h?v.textGradient={from:q.accent,to:q.text,angle:90,shape:"linear",stops:[{color:q.accent,at:0},{color:q.text,at:100}]}:delete v.textGradient},!0))),I.textGradient&&(S.append(C("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),br(S,I.textGradient,(h,v)=>K(z=>h(z.textGradient),v),Bt));let zt=I.stroke?.width??0;if(D(S,"Outline",Ct(0,kd,.5,zt,h=>h?`${h} px`:"None",h=>K(v=>{h?v.stroke={width:h,color:v.stroke?.color??"text"}:delete v.stroke},!!h!=!!zt))),I.stroke&&_t("Outline color",I.stroke.color,q.text,(h,v)=>h.stroke={width:h.stroke?.width??1,color:v??"text"}),D(S,"Text shadow",dt([{value:"",label:"None"},...Object.entries(xd).map(([h,v])=>({value:h,label:v}))],I.textShadow??"",h=>K(v=>v.textShadow=lt(h)))),S=xt,g.now.pic){_("Picture",!0),D(S,"Shape",dt([{value:"",label:"The layout's own"},...Object.entries($d).map(([h,v])=>({value:h,label:v}))],I.ratio??"",h=>K(v=>v.ratio=lt(h),!0)));{let h=Math.round(Math.min(ir[1],Math.max(ir[0],g.now.width||200))),v=D(S,"Width",Ct(ir[0],ir[1],1,I.width??h,z=>`${z} px`,z=>{v.classList.remove("tune-unset"),K(j=>j.width=z)}));if(I.width===void 0)v.classList.add("tune-unset");else{let z=C("button",{type:"button",class:"tune-link"},"Use the layout's own");z.addEventListener("click",()=>K(j=>delete j.width,!0)),v.append(z)}}D(S,"What stays in view",dt([{value:"",label:"The layout's own"},...Object.entries(Ad).map(([h,v])=>({value:h,label:v}))],I.focus??"",h=>K(v=>v.focus=lt(h),!0))),S.append(C("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),k.style.prepend(S)}_("Shape and box",!1),Q("Room at the sides","padX",0,Rs,1,g.now.padX,h=>`${h} px`),Q("Room above and below","padY",0,Rs,1,g.now.padY,h=>`${h} px`);let F=I.border;if(D(S,"Border",dt([{value:"",label:"The layout's own"},...Object.entries(vd).map(([h,v])=>({value:h,label:v})),{value:"none",label:"No border"}],F?F.width===0?"none":F.style:"",h=>K(v=>{h?h==="none"?v.border={width:0,style:"solid",color:"border",sides:"all"}:v.border={width:v.border?.width||2,style:h,color:v.border?.color??"border",sides:v.border?.sides??"all"}:delete v.border},!0))),F&&F.width>0&&(D(S,"Border width",Ct(1,Md,1,F.width,h=>`${h} px`,h=>K(v=>v.border.width=h))),D(S,"Border on",dt(Ed.map(h=>({value:h,label:h==="all"?"Every side":`The ${h} only`})),F.sides,h=>K(v=>v.border.sides=h))),_t("Border color",F.color,q.border,(h,v)=>h.border.color=v??"border")),Q("Corners","radius",0,Td,1,g.now.radius,h=>`${h} px`),D(S,"Edge shape",dt([{value:"",label:"Straight (the layout's own)"},...Object.entries(Cd).map(([h,v])=>({value:h,label:v}))],I.edge?.shape??"",h=>K(v=>{h?v.edge={shape:h,side:v.edge?.side??"bottom",size:v.edge?.size??12}:delete v.edge},!0))),I.edge){let h=I.edge;D(S,"Shaped side",dt(Object.entries(Sd).map(([v,z])=>({value:v,label:z})),h.side,v=>K(z=>z.edge={...h,side:v}))),D(S,"Edge size",Ct(Ts[0],Ts[1],1,h.size,v=>`${v} px`,v=>K(z=>z.edge={...z.edge,size:v}))),S.append(C("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}D(S,"Texture",dt([{value:"",label:"None"},...Object.entries(Ld).map(([h,v])=>({value:h,label:v}))],I.texture?.kind??"",h=>K(v=>{h?v.texture={kind:h,strength:v.texture?.strength??.12}:delete v.texture},!0))),I.texture&&D(S,"Texture strength",Ct(3,50,1,Math.round(I.texture.strength*100),h=>`${h} %`,h=>K(v=>v.texture={...v.texture,strength:h/100}))),D(S,"Shadow",dt([{value:"",label:"The layout's own"},...Object.entries(yd).map(([h,v])=>({value:h,label:v}))],I.shadow??"",h=>K(v=>v.shadow=lt(h))));{let h=D(S,"How solid",Ct(10,100,5,Math.round((I.opacity??(g.now.opacity||1))*100),v=>`${v} %`,v=>{h.classList.remove("tune-unset"),K(z=>z.opacity=v/100)}));I.opacity===void 0&&h.classList.add("tune-unset")}if(!g.phone){let v=e.spec().moves?.[N]?.nudge??[0,0],z=(tt,nt=!1)=>e.change(U=>{let ct=U.moves??={},rt=ct[N]??={};tt(rt),rt.nudge&&!rt.nudge[0]&&!rt.nudge[1]&&delete rt.nudge,Object.keys(rt).length||delete ct[N],Object.keys(ct).length||delete U.moves},nt);_("Nudge it a little",!1,k.layout),S.append(C("p",{class:"tune-note"},"A layout change. Nudges show on screens wider than a phone.")),D(S,"Nudge left or right",Ct(-te,te,1,v[0],tt=>`${tt} px`,tt=>z(nt=>nt.nudge=[tt,nt.nudge?.[1]??0]))),D(S,"Nudge up or down",Ct(-te,te,1,v[1],tt=>`${tt} px`,tt=>z(nt=>nt.nudge=[nt.nudge?.[0]??0,tt])));let j=g.kids??[],X=g.me===void 0?-1:j.indexOf(g.me);if(j.length>1&&X>=0&&g.parents[0]){let tt=g.parents[0].address,nt=C("div",{class:"tune-row tune-order"});nt.append(C("span",{},`Place ${X+1} of ${j.length} in the box around it`));let U=ct=>e.change(rt=>{let pt=X+ct;if(pt<0||pt>=j.length)return;let Mt=[...j];[Mt[X],Mt[pt]]=[Mt[pt],Mt[X]];let ae=rt.moves??={},Ht=ae[tt]??={};Mt.every((Qt,ge)=>ge===0||Qt>Mt[ge-1])?delete Ht.order:Ht.order=Mt,Object.keys(Ht).length||delete ae[tt],Object.keys(ae).length||delete rt.moves},!0);nt.append(qe("arrow-up","Move earlier",X===0,()=>U(-1)),qe("arrow-down","Move later",X===j.length-1,()=>U(1))),S.append(nt)}}let it=C("div",{class:"tune-inspect-foot"});g.parents.length&&D(it,"Pick the box around it",dt([{value:"",label:"Choose a bigger box\u2026"},...g.parents.map(h=>({value:h.address,label:h.name}))],"",h=>h&&e.pick?.(h))),k.layout.append(it),$.append(C("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let V=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");V.disabled=!e.spec().tokens.elements?.[N]&&!e.spec().moves?.[N],V.addEventListener("click",()=>e.change(h=>{delete h.tokens.elements?.[N],delete h.moves?.[N],h.tokens.elements&&!Object.keys(h.tokens.elements).length&&delete h.tokens.elements,h.moves&&!Object.keys(h.moves).length&&delete h.moves},!0)),$.append(V),w.append($)}function G(w,g,$,S){let k=[],T=Gs.filter(([W])=>W===w).map(([,W])=>W),_=T.map(W=>g[W]),P=g[S[0]??T[0]],A=(W,q,K,lt,_t)=>{!K||k.some(at=>at.role===q&&at.color===K)||k.push({label:W,role:q,color:K,fg:lt,bg:_t})},x=Oe[w].toLowerCase(),R=Eo(g[w],_,"#000000"),O=Eo(g[w],_,"#ffffff");A(`Darker ${x}`,w,R,R??"",P),A(`Lighter ${x}`,w,O,O??"",P);let N=_.every(W=>Wt(W,"#000000")<Wt(W,"#ffffff")),I=Eo(g[w],_,N?"#ffffff":"#000000",7);A(`Extra clear ${x}`,w,I,I??"",P);for(let W of S){if(W==="panel"||W==="card"||!$[W])continue;let q=Wt(g[w],"#000000")<Wt(g[w],"#ffffff"),K=Eo($[W],[g[w]],q?"#ffffff":"#000000");A(`${q?"Lighter":"Darker"} ${Oe[W].toLowerCase()}`,W,K,g[w],K??"")}return k}function ot(){let w=e.spec(),g=e.theme();if(p?.(),d){d.textContent="";let $=Tu(w).filter(S=>S.message.startsWith(`${g} theme`));if(!$.length)m=null,d.append(C("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(C("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=C("ul",{class:"tune-warn"}),k=gr(w,g),T=w.tokens.themes[g],_=new Map;for(let P of $){let A=P.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(A&&A[1]in Oe){let x=A[1];_.set(x,[..._.get(x)??[],A[2]]),S.append(C("li",{},`${Oe[x]} on ${Oe[A[2]].toLowerCase()}: ${A[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(A=P.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let x=A[1],R=C("li",{},`Text you styled yourself, on its fill: ${A[2]} to 1. `);if(e.pick){let O=C("button",{type:"button",class:"tune-link"},"Show it");O.addEventListener("click",()=>e.pick?.(x)),R.append(O)}S.append(R)}else S.append(C("li",{},P.message.replace(/^\w+ theme: /,"")))}d.append(S),m&&!_.has(m)&&(m=null);for(let[P,A]of _){let x=C("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===P)},`Fix ${Oe[P].toLowerCase()}`);x.addEventListener("click",()=>{m=m===P?null:P,ot()}),d.append(x)}if(m){let P=m,A=C("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Oe[P].toLowerCase()}`});A.append(C("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let R of G(P,k,T,_.get(P))){let O=C("button",{type:"button",class:"tune-choice"}),N=C("span",{class:"tune-sample","aria-hidden":"true"},"Aa");N.style.color=R.fg,N.style.background=R.bg,O.append(N,C("span",{},R.label)),O.addEventListener("click",()=>{m=null,e.change(I=>{I.tokens.themes[g][R.role]=R.color},!0)}),A.append(O)}let x=C("button",{type:"button",class:"pv-btn"},"Keep my colors");x.addEventListener("click",()=>{m=null,ot()}),A.append(x),d.append(A)}}}if(u){let $=Ru(w);u.textContent=$.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!$.length}}let gt;function Lt(w,g){let S=e.spec().parts[g],k="navigation.none",T=C("div",{class:"tune-part"});if(g==="navigation"&&e.parts.some(A=>A.id===k)){let A=S.part===k,x=C("label",{class:"tune-check"});x.append(En(A,R=>e.change(O=>{if(R){gt=O.parts.navigation;let N=O.parts.navigation.modifiers.phonebar;O.parts.navigation={part:k,modifiers:N===void 0?{}:{phonebar:N}}}else O.parts.navigation=gt??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),T.append(x)}let _=e.parts.filter(A=>A.section===g&&A.id!==k);S.part!==k&&D(T,Ei[g],dt(_.map(A=>({value:A.id,label:A.name})),S.part,A=>e.change(x=>{let R=e.parts.find(lt=>lt.id===A)?.modifiers??{},O=Object.fromEntries(Object.entries(x.parts[g].modifiers).filter(([lt,_t])=>R[lt]?.values.includes(_t))),N=e.parts.find(lt=>lt.id===A)?.slots??{},I=Object.fromEntries(Object.entries(x.parts[g].slots??{}).filter(([lt,_t])=>N[lt]&&_t.every(at=>N[lt].kinds.includes(typeof at=="string"?at:at.kind)))),W={};for(let[lt,_t]of Object.entries(x.parts[g].pieces??{}))for(let[at,Q]of Object.entries(_t)){let bt=N[lt]?.facts?.[at]?.map(zt=>zt.role)??[],xt=Q.hide?.filter(zt=>bt.includes(zt))??[],It=Object.fromEntries(Object.entries(Q.labels??{}).filter(([zt])=>bt.includes(zt)));!bt.length||bt.every(zt=>xt.includes(zt))||!xt.length&&!Object.keys(It).length||((W[lt]??={})[at]={...xt.length?{hide:xt}:{},...Object.keys(It).length?{labels:It}:{}})}let q=new Set(Object.keys(N)),K=Object.fromEntries(Object.entries(x.parts[g].layout??{}).filter(([lt])=>q.has(lt)&&lt in I));x.parts[g]={part:A,modifiers:O,...Object.keys(I).length?{slots:I}:{},...Object.keys(W).length?{pieces:W}:{},...Object.keys(K).length?{layout:K}:{}}},!0)));let P=e.parts.find(A=>A.id===S.part);for(let[A,x]of Object.entries(P?.modifiers??{})){let R=S.modifiers[A]??x.default;D(T,x.label,dt(x.values.map(O=>({value:String(O),label:Lf[String(O)]??Ln(O)})),String(R),O=>e.change(N=>{let I=x.values.find(W=>String(W)===O);N.parts[g].modifiers[A]=I}))).classList.add("tune-sub")}for(let[A,x]of Object.entries(P?.slots??{}))ut(T,g,A,x,P?.zones?P.slots:void 0);w.append(T)}function Z(w,g,$,S,k){pr(w,g,k[g].default,$,S,k[S].default)}function ut(w,g,$,S,k,T){let _=je(S,e.spec().parts[g].grid?.[$]);if(_)return et(w,g,$,S,_,T);let P=e.spec().parts[g],A=P.slots?.[$]??S.default,x=ye(A,P.layout?.[$]),R=(Q,bt=!0)=>e.change(xt=>We(xt.parts[g],$,Q,S.default),bt),O=Q=>typeof Q=="string"?he[Q]??Ln(Q):Q.kind==="text"?`Your words: ${Q.text.length>28?Q.text.slice(0,28).trimEnd()+"\u2026":Q.text}`:(Q.kind==="fact"?`Fact: ${Q.label} (field ${Q.field})`:`Link: ${Q.label}`)+(Q.style?`, ${(Q.kind==="fact"?er:or)[Q.style]}`:""),N=C("div",{class:"tune-slot"}),I=T!==void 0;if(I||N.append(C("p",{class:"tune-slot-title"},`${S.label}: pieces in rows, top to bottom`)),A.length>1&&!I&&!S.grid){let Q=C("button",{type:"button",class:"tune-slot-free"},"Place pieces freely");Q.addEventListener("click",()=>e.change(bt=>{let xt=[];x.forEach((It,zt)=>{let F=Math.min(It.items.length,12);It.items.forEach((it,V)=>{let h=Math.max(1,Math.floor(12/F));xt.push(V<12?{c:V*h+1,w:h,r:zt+1,h:1}:{c:1,w:12,r:x.length+V-11,h:1})})}),fe(bt.parts[g],$,{list:x.flatMap(It=>It.items.map(zt=>zt.entry)),cells:xt,held:[]})},!0)),N.append(Q,C("p",{class:"tune-note"},"Places each piece on a grid you can drag pieces across and resize them on. Dragging a piece by its grip in the preview does this too."))}A.length&&T===void 0&&N.append(C("p",{class:"tune-note"},"The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones. In the preview you can also drag a piece by its grip: drop it on another piece to sit beside it, or on empty room in its box to line it up left, center or right."));let W=C("div",{class:"tune-slot-form"});if(W.hidden=!0,x.forEach((Q,bt)=>{if(I&&!Q.items.some((it,V)=>x.slice(0,bt).reduce((h,v)=>h+v.items.length,0)+V===T))return;let xt=C("div",{class:"tune-slot-row",role:"group","aria-label":`Row ${bt+1}`}),It=C("div",{class:"tune-slot-rowhead"});It.append(C("span",{},`Row ${bt+1}`));let zt=dt([{value:"",label:"The layout's own"},...Object.keys(nr).map(it=>({value:it,label:nr[it]}))],Q.align??"",it=>{let V=x.map((h,v)=>v===bt?{...h,align:it===""?void 0:it}:h);R(V)});zt.setAttribute("aria-label",`Line up row ${bt+1}`),It.append(zt),xt.append(It);let F=C("ol",{class:"tune-slot-list"});Q.items.forEach((it,V)=>{let h=it.entry,v=C("li");if(I&&x.slice(0,bt).reduce((U,ct)=>U+ct.items.length,0)+V!==T)return;v.append(C("span",{class:"tune-slot-name"},O(h)));let z=C("div",{class:"tune-piece-tools"}),j={"\u2191":"arrow-up","\u2193":"arrow-down","\u2190":"arrow-left","\u2192":"arrow-right",Remove:"trash",Edit:"pencil"},X=(U,ct,rt,pt)=>z.append(qe(j[U]??"ellipsis",`${ct} ${O(h)}`,rt,pt)),tt=Q.items.length===1;if(X("\u2191","Move up",bt===0&&tt,()=>R(Go(x,bt,V,"up"))),X("\u2193","Move down",bt===x.length-1&&tt,()=>R(Go(x,bt,V,"down"))),X("\u2190","Move left",V===0,()=>R(Go(x,bt,V,"left"))),X("\u2192","Move right",V===Q.items.length-1,()=>R(Go(x,bt,V,"right"))),X("Remove","Remove",!1,()=>R(x.map((U,ct)=>ct===bt?{...U,items:U.items.filter((rt,pt)=>pt!==V)}:U))),typeof h!="string"&&X("Edit","Edit",!1,()=>Kt(W,h.kind,U=>R(x.map((ct,rt)=>rt===bt?{...ct,items:ct.items.map((pt,Mt)=>Mt===V?{...pt,entry:U}:pt)}:ct)),()=>{},h)),v.append(z),k){let U=Object.entries(k).filter(([ct,rt])=>ct!==$&&rt.kinds.includes(typeof h=="string"?h:h.kind));if(U.length){let ct=x.slice(0,bt).reduce((pt,Mt)=>pt+Mt.items.length,0)+V,rt=dt([{value:"",label:"Move to\u2026"},...U.map(([pt,Mt])=>({value:pt,label:Mt.label}))],"",pt=>pt&&e.change(Mt=>Z(Mt.parts[g],$,ct,pt,k),!0));rt.setAttribute("aria-label",`Move ${O(h)} to another zone`),v.append(rt)}}let nt=typeof h=="string"?S.facts?.[h]:void 0;nt&&typeof h=="string"&&v.append(jt(g,$,h,nt)),I||v.append(ne(it,x,R,O(h))),F.append(v)}),xt.append(F),N.append(xt)}),I){N.append(W),w.append(N);return}A.length||N.append(C("p",{class:"tune-note"},"This spot is empty. Add a piece below."));let q=wo.filter(Q=>S.kinds.includes(Q)),K=k?Object.entries(k).flatMap(([Q,bt])=>Q===$?[]:e.spec().parts[g].slots?.[Q]??bt.default):[],lt=S.kinds.filter(Q=>!q.includes(Q)&&!A.includes(Q)&&!K.includes(Q)),_t=A.length>=12,at=Q=>R([...x,{items:[{entry:Q}]}]);if(!_t&&(lt.length||q.length)){let Q=[{value:"",label:"Add a piece\u2026"},...lt.map(xt=>({value:xt,label:O(xt)}))];q.includes("fact")&&Q.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),q.includes("link")&&Q.push({value:"link",label:"Your own link\u2026"}),q.includes("text")&&Q.push({value:"text",label:"Your own words\u2026"});let bt=dt(Q,"",xt=>{xt==="fact"||xt==="link"||xt==="text"?Kt(W,xt,at,()=>bt.value=""):xt&&at(xt)});D(N,"Add",bt)}if(_t&&N.append(C("p",{class:"tune-note"},"This spot holds 12 pieces, the most it can take.")),N.append(W),P.slots?.[$]||P.layout?.[$]){let Q=C("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");Q.addEventListener("click",()=>R(ye(S.default,void 0))),N.append(Q)}w.append(N)}function et(w,g,$,S,k,T){let _=e.spec().parts[g],P=_.slots?.[$]??S.default,A=_.grid?.[$],x=oo(k,P,A),R=kn(k,P,A),O=(F,it,V=!0)=>e.change(h=>fe(h.parts[g],$,F,it),V),N=F=>typeof F=="string"?he[F]??Ln(F):F.kind==="text"?`Your words: ${F.text.length>28?F.text.slice(0,28).trimEnd()+"\u2026":F.text}`:F.kind==="fact"?`Fact: ${F.label} (field ${F.field})`:`Link: ${F.label}`,I=C("div",{class:"tune-slot tune-grid"}),W=T!==void 0;W||I.append(C("p",{class:"tune-slot-title"},`${S.label}: a grid of ${x.cols} columns`)),W||I.append(C("p",{class:"tune-note"},"Each piece fills a block of cells. In the preview, drag a piece by its grip to any cells, or drag its corner handle to make it bigger or smaller. A piece dropped on another sends that one to Waiting to be placed. Phones stack the pieces from top left to bottom right."));let q=xo("tune-grid-box","Grid settings",n.has(`grid:${g}.${$}`),F=>F?n.add(`grid:${g}.${$}`):n.delete(`grid:${g}.${$}`));D(q,"Columns",Ct(1,di,1,x.cols,F=>String(F),F=>O(Jd(R,x.cols,F),{cols:F},!1))),D(q,"Space between columns",Ct(0,vn,2,x.gapX,F=>`${F}px`,F=>O(R,{gapX:F},!1))),D(q,"Space between rows",Ct(0,vn,2,x.gapY,F=>`${F}px`,F=>O(R,{gapY:F},!1))),D(q,"Shortest row",Ct(0,ui,4,x.rowMin,F=>`${F}px`,F=>O(R,{rowMin:F},!1))),k.fill&&(q.append(C("p",{class:"tune-note"},"The rows share the height of the box, so a piece can sit in a corner.")),D(q,"Rows at least",Ct(1,8,1,Math.max(1,A?.rows??k.rows??1),F=>String(F),F=>O(R,{rows:F},!1)))),W||I.append(q);let K=(F,it,V,h,v)=>{let z=C("span",{class:"tune-step",role:"group","aria-label":F});return z.append(C("span",{class:"tune-step-label"},F)),z.append(qe("minus",`Less ${F.toLowerCase()}`,it<=V,()=>v(it-1))),z.append(C("output",{},String(it))),z.append(qe("plus",`More ${F.toLowerCase()}`,it>=h,()=>v(it+1))),z},lt=C("div",{class:"tune-slot-form"});lt.hidden=!0;let _t=C("ol",{class:"tune-slot-list"});if(x.items.forEach((F,it)=>{let V=F.cell;if(W&&F.index!==T)return;let h=C("li");W||h.append(C("span",{class:"tune-slot-name"},N(F.entry))),h.append(C("span",{class:"tune-grid-where"},`${V.w===1?`Column ${V.c}`:`Columns ${V.c} to ${V.c+V.w-1}`}, ${V.h===1?`row ${V.r}`:`rows ${V.r} to ${V.r+V.h-1}`}`));let v=C("div",{class:"tune-piece-tools"});if(v.append(qe("trash",`Remove ${N(F.entry)}`,!1,()=>O(dr(R,it)))),typeof F.entry!="string"){let U=F.entry;v.append(qe("pencil",`Edit ${N(U)}`,!1,()=>Kt(lt,U.kind,ct=>O({...R,list:R.list.map((rt,pt)=>pt===it?ct:rt)}),()=>{},U)))}h.append(v);let z=C("div",{class:"tune-grid-steps"});z.append(K("Column",V.c,1,x.cols-V.w+1,U=>O(Cn(R,it,{...V,c:U},x.cols)))),z.append(K("Width",V.w,1,x.cols-V.c+1,U=>O(ur(R,it,U,V.h,x.cols)))),z.append(K("Row",V.r,1,Te,U=>O(Cn(R,it,{...V,r:U},x.cols)))),z.append(K("Height",V.h,1,Te-V.r+1,U=>O(ur(R,it,V.w,U,x.cols)))),h.append(z);let j=dt([{value:"",label:"Fill the cells"},...Object.keys(As).map(U=>({value:U,label:As[U]}))],V.x??"",U=>O(Ns(R,it,U||void 0,V.y)));j.setAttribute("aria-label",`${N(F.entry)}: across its cells`);let X=dt([{value:"",label:"Fill the cells"},...Object.keys(Ms).map(U=>({value:U,label:Ms[U]}))],V.y??"",U=>O(Ns(R,it,V.x,U||void 0)));X.setAttribute("aria-label",`${N(F.entry)}: up and down in its cells`);let tt=C("div",{class:"tune-grid-align"});D(tt,"Across",j),D(tt,"Up and down",X),h.append(tt);let nt=typeof F.entry=="string"?S.facts?.[F.entry]:void 0;nt&&typeof F.entry=="string"&&h.append(jt(g,$,F.entry,nt)),_t.append(h)}),I.append(_t),W){I.append(lt),w.append(I);return}if(x.items.length||I.append(C("p",{class:"tune-note"},"This box is empty. Add a piece below.")),x.held.length){let F=C("div",{class:"tune-held",role:"group","aria-label":"Waiting to be placed"});F.append(C("p",{class:"tune-slot-title"},"Waiting to be placed")),F.append(C("p",{class:"tune-note"},"These pieces don't show in the skin until you place them. Drag them from Add pieces above the preview, or use a button here."));let it=x.items.reduce((V,h)=>Math.max(V,h.cell.r+h.cell.h-1),0)+1;x.held.forEach((V,h)=>{let v=C("div",{class:"tune-held-item"});if(v.append(C("span",{class:"tune-slot-name"},N(V.entry))),V.spot){let j=C("button",{type:"button",class:"pv-btn"},`Put it where ${(he[V.by]??"the other piece").toLowerCase()} was`);j.addEventListener("click",()=>O(Sn(R,h,V.spot,x.cols))),v.append(j)}let z=C("button",{type:"button",class:"pv-btn"},"Put it in a new row");z.addEventListener("click",()=>O(Sn(R,h,{c:1,w:x.cols,r:Math.min(Te,it),h:1},x.cols))),v.append(z),v.append(qe("trash",`Remove ${N(V.entry)}`,!1,()=>O(wi(R,h)))),F.append(v)}),I.append(F)}let at=wo.filter(F=>S.kinds.includes(F)),Q=new Set([...R.list,...R.held.map(F=>F.entry)].filter(F=>typeof F=="string")),bt=Object.entries(e.parts.find(F=>F.id===e.spec().parts[g].part)?.slots??{}).flatMap(([F,it])=>F===$?[]:e.spec().parts[g].slots?.[F]??it.default),xt=S.kinds.filter(F=>!at.includes(F)&&!Q.has(F)&&!bt.includes(F)),It=x.items.reduce((F,it)=>Math.max(F,it.cell.r+it.cell.h-1),0)+1,zt=F=>O(Uo(R,F,{c:1,w:x.cols,r:Math.min(Te,It),h:1},x.cols));if(R.list.length<12&&(xt.length||at.length)){let F=[{value:"",label:"Add a piece\u2026"},...xt.map(V=>({value:V,label:N(V)}))];at.includes("fact")&&F.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),at.includes("link")&&F.push({value:"link",label:"Your own link\u2026"}),at.includes("text")&&F.push({value:"text",label:"Your own words\u2026"});let it=dt(F,"",V=>{V==="fact"||V==="link"||V==="text"?Kt(lt,V,zt,()=>it.value=""):V&&zt(V)});D(I,"Add",it)}if(I.append(lt),!W&&!S.grid&&_.grid?.[$]){let F=C("button",{type:"button",class:"tune-slot-free"},"Back to rows");F.addEventListener("click",()=>e.change(it=>{let V=it.parts[g];delete V.grid?.[$],V.grid&&!Object.keys(V.grid).length&&delete V.grid},!0)),I.append(F)}if(_.slots?.[$]||_.grid?.[$]){let F=C("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");F.addEventListener("click",()=>e.change(it=>{let V=it.parts[g];delete V.slots?.[$],delete V.grid?.[$],V.slots&&!Object.keys(V.slots).length&&delete V.slots,V.grid&&!Object.keys(V.grid).length&&delete V.grid},!0)),I.append(F)}w.append(I)}function ne(w,g,$,S){let k=xo("tune-nudge",w.nudge?`Nudged ${w.nudge[0]}, ${w.nudge[1]}`:"Nudge",!1);k.setAttribute("aria-label",`Nudge ${S}`);let T=(A,x)=>{let R=[...w.nudge??[0,0]];R[A]=x,R[0]||R[1]?w.nudge=R:delete w.nudge,$(g,!1)},_=A=>A?`${A>0?"+":""}${A}px`:"0";D(k,"Left and right",Ct(-te,te,1,w.nudge?.[0]??0,_,A=>T(0,A))).classList.add("tune-sub"),D(k,"Up and down",Ct(-te,te,1,w.nudge?.[1]??0,_,A=>T(1,A))).classList.add("tune-sub");let P=C("button",{type:"button",class:"pv-btn tune-small"},"No nudge");return P.addEventListener("click",()=>{delete w.nudge,$(g)}),k.append(P,C("p",{class:"tune-note"},"Nudges show on wide screens. Turn on Move things to drag pieces in the preview.")),k}function Bt(){let w=e.spec().tokens.themes[e.theme()];return w?[...Iu,...Fu].flatMap(g=>w[g]?[{label:Oe[g],hex:w[g]}]:[]):[]}function ie(w){for(let[g,$]of Object.entries(w.pieces??{})){for(let[S,k]of Object.entries($))k.hide&&!k.hide.length&&delete k.hide,k.labels&&!Object.keys(k.labels).length&&delete k.labels,!k.hide&&!k.labels&&delete $[S];Object.keys($).length||delete w.pieces[g]}w.pieces&&!Object.keys(w.pieces).length&&delete w.pieces}function jt(w,g,$,S){let k=xo("tune-slot-piece","Which facts show, and their words",!1),T=C("p",{class:"tune-note tune-slot-error",role:"alert"}),_=()=>e.spec().parts[w].pieces?.[g]?.[$]??{},P=A=>e.change(x=>{let R=x.parts[w];A(((R.pieces??={})[g]??={})[$]??={}),ie(R)});for(let A of S){let x=C("div",{class:"tune-slot-fact"}),R=En(!_().hide?.includes(A.role),()=>{});R.setAttribute("aria-label",`Show ${A.label}`),R.addEventListener("change",()=>{let N=new Set(_().hide??[]);if(R.checked?N.delete(A.role):N.add(A.role),S.every(I=>N.has(I.role)))return R.checked=!0,void(T.textContent="Keep at least one fact. To show none, remove the piece.");T.textContent="",P(I=>I.hide=S.map(W=>W.role).filter(W=>N.has(W)))});let O=C("input",{type:"text",maxlength:"40",placeholder:A.label,"aria-label":`Words for ${A.label}`});O.value=_().labels?.[A.role]??"",O.addEventListener("change",()=>{let N=O.value.trim();if(N&&!wn(N))return void(T.textContent="Type 1 to 40 characters, with no < or >.");T.textContent="",P(I=>{let W={...I.labels??{}};N&&N!==A.label?W[A.role]=N:delete W[A.role],I.labels=W})}),x.append(R,O),k.append(x)}return k.append(T,C("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),k}function Kt(w,g,$,S,k){if(w.replaceChildren(),w.hidden=!1,g==="text")return Le(w,$,S,k?.kind==="text"?k:void 0);if(k?.kind==="text")return;let T=C("input",{type:"text",maxlength:"40",placeholder:g==="fact"?"Hometown":"Discord"});k&&(T.value=k.label);let _=g==="fact"?C("input",{type:"number",min:"1",max:String(bn),step:"1",inputmode:"numeric",placeholder:"7"}):C("input",{type:"url",maxlength:"300",spellcheck:"false",placeholder:"https://"});k&&(_.value=k.kind==="fact"?String(k.field):k.href),g==="fact"&&(D(w,"Field number",_),w.append(C("p",{class:"tune-note"},"The number Jcink gives the field in Admin CP, Custom Profile Fields."))),D(w,g==="fact"?"Show it as":"Link words",T),g==="link"&&(D(w,"Goes to",_),w.append(C("p",{class:"tune-note"},"A full https:// address, or a board page starting with / or index.php.")));let P=g==="fact"?er:or,A=k?.style??"";D(w,"Looks like",dt([{value:"",label:"The layout's own style"},...Object.entries(P).map(([W,q])=>({value:W,label:q}))],A,W=>A=W));let x=C("p",{class:"tune-note tune-slot-error",role:"alert"}),R=C("button",{type:"button"},k?"Save":g==="fact"?"Add fact":"Add link"),O=C("button",{type:"button"},"Cancel"),N=()=>{w.hidden=!0,w.replaceChildren(),S()};R.addEventListener("click",()=>{let W=T.value.trim();if(!wn(W))return void(x.textContent="Type 1 to 40 characters, with no < or >.");if(g==="fact"){let q=Number(_.value);if(!(Number.isInteger(q)&&q>=1&&q<=bn))return void(x.textContent=`Type a field number from 1 to ${bn}.`);$({kind:g,field:q,label:W,...A?{style:A}:{}})}else{let q=_.value.trim();if(!ai(q))return void(x.textContent="Start the address with https://, / or index.php, with no spaces or quotes.");$({kind:g,label:W,href:q,...A?{style:A}:{}})}}),O.addEventListener("click",N);let I=C("div",{class:"tune-slot-formbuttons"});I.append(R,O),w.append(x,I),T.focus()}function Le(w,g,$,S){let k=C("textarea",{rows:"4",maxlength:String(li),placeholder:"A line or two about your board"});S&&(k.value=S.text),D(w,"Your words",k);let T=C("p",{class:"tune-note tune-slot-error",role:"alert"}),_=C("button",{type:"button"},S?"Save":"Add words"),P=C("button",{type:"button"},"Cancel");_.addEventListener("click",()=>{let x=k.value.replace(/\r\n/g,`
`).trim();if(!ci(x))return void(T.textContent=`Type 1 to ${li} characters, with no < or >.`);g({kind:"text",text:x})}),P.addEventListener("click",()=>{w.hidden=!0,w.replaceChildren(),$()});let A=C("div",{class:"tune-slot-formbuttons"});A.append(_,P),w.append(T,A),k.focus()}function Ye(w){let g=e.spec().tokens.toggle??{spot:"corner",look:"icon"},$=(S,k=!1)=>e.change(T=>S(T.tokens.toggle??={spot:"corner",look:"icon"}),k);if(D(w,"Toggle sits",dt([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],g.spot,S=>$(k=>k.spot=S))).classList.add("tune-sub"),D(w,"Toggle shows",dt([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],g.look,S=>$(k=>k.look=S,!0))).classList.add("tune-sub"),g.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",k=C("p",{class:"tune-note"},S);for(let[T,_]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let P=C("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:T==="light"?"\u{1F319}":"\u2600\uFE0F"});P.value=g.custom?.[T]??"",P.addEventListener("change",()=>{let A=P.value.trim();if(A&&!ad(A)){k.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}k.textContent=S,$(x=>{x.custom??={},A?x.custom[T]=A:delete x.custom[T]})}),D(w,_,P).classList.add("tune-sub")}w.append(k)}w.append(C("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Zt(w,g){if(c.matches)return;let $=b(w,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of g)Lt($,S)}function se(w,g,$){let S=e.spec().tokens.typography,k=b(w,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",$);for(let T of g)D(k,Xc[T],M(S.spotFonts?.[T],"Keep the skin's font",_=>e.change(P=>{let A=P.tokens.typography,x={...A.spotFonts??{}};_?x[T]=_:delete x[T],Object.keys(x).length?A.spotFonts=x:delete A.spotFonts})))}function ao(w,g){let $=e.spec().tokens.shape,S=b(w,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let k of g){S.append(C("p",{class:"tune-sub-head"},Zc[k]));let T=$.corners?.[k]??{},_=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let P of ri){let A=D(S,Jc[P],Ct(0,Qc,1,T[P]??$.radiusPx,x=>`${x}px`,x=>e.change(R=>{let O=R.tokens.shape.corners??={};(O[k]??={})[P]=x})));A.classList.add("tune-corner"),T[P]===void 0&&A.classList.add("tune-unset"),A.querySelector(".tune-slider").addEventListener("input",()=>{A.classList.remove("tune-unset"),_.disabled=!1})}_.disabled=!$.corners?.[k],_.addEventListener("click",()=>e.change(P=>{let A=P.tokens.shape.corners;A&&(delete A[k],Object.keys(A).length||delete P.tokens.shape.corners)},!0)),S.append(_)}}function Lr(w,g,$){let S=e.spec(),k=b(w,g==="small"?"Small pictures":td[g],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,$),T=S.tokens.avatars?.[g]??{},_=(x,R)=>e.change(O=>{let N=O.tokens.avatars??={},I=N[g]??={};R?I[x]=R:delete I[x],Object.keys(I).length||delete N[g],Object.keys(N).length||delete O.tokens.avatars},!0),P=x=>[{value:"",label:"The layout's own"},...Object.entries(x).map(([R,O])=>({value:R,label:O}))];D(k,"Shape",dt(P(ed),T.shape??"",x=>_("shape",x))),D(k,"Frame",dt(P(od),T.frame??"",x=>_("frame",x))),D(k,"Frame color",dt(P(nd),T.frameColor??"",x=>_("frameColor",x))),D(k,"Keep in view",dt(P(rd),T.focus??"",x=>_("focus",x)));let A=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");A.disabled=!S.tokens.avatars?.[g],A.addEventListener("click",()=>e.change(x=>{x.tokens.avatars&&(delete x.tokens.avatars[g],Object.keys(x.tokens.avatars).length||delete x.tokens.avatars)},!0)),k.append(A)}function Ii(w,g){let $=e.spec(),S=md[g];if(!S.parts.includes($.parts[S.section].part))return;let k=b(w,pd[g],g==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),T=$.tokens.covers?.[g],_=$.tokens.themes[$.tokens.themes.light?"light":"dark"],P=g==="header"?fd:[...ud],A=(x,R=!1)=>e.change(O=>x(O.tokens.covers[g]),R);if(D(k,"Fill",dt([{value:"",label:"The layout's own"},...P.map(x=>({value:x,label:hd[x]}))],T?.fill??"",x=>e.change(R=>{let O=R.tokens.covers??={};if(!x)delete O[g];else{let N=O[g]??{fill:x};N.fill=x,x==="color"&&(N.color??=_.accent),x==="gradient"&&(N.gradient??={from:_.accent,to:_.background,angle:180,shape:"linear",stops:[{color:_.accent,at:0},{color:_.background,at:100}]}),O[g]=N}Object.keys(O).length||delete R.tokens.covers},!0))),!!T){if(T.fill==="image"){let x=C("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});x.value=T.image??"";let R="Upload it to your board's File Manager, then paste its address.",O=C("p",{class:"tune-note"},R);x.addEventListener("change",()=>{let N=x.value.trim();if(N&&!/^https:\/\/[^\s"'<>()]+$/.test(N))return void(O.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");O.textContent=R,A(I=>{N?I.image=N:delete I.image},!0)}),D(k,"Picture address",x),k.append(O)}if(T.fill==="field"&&k.append(C("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),T.fill==="group"&&k.append(C("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),T.fill==="color"&&D(k,"Color",Yo({label:"Cover color",value:T.color??_.accent,palette:Bt,onInput:x=>A(R=>R.color=x)})),T.fill==="gradient"&&T.gradient&&br(k,T.gradient,(x,R)=>A(O=>x(O.gradient),R),Bt),T.fill==="blur"||T.fill==="field"||T.fill==="image"){let x=T.blur??(T.fill==="image"?0:24);D(k,"Blur",Ct(0,40,1,x,R=>R?`${R}px`:"Sharp",R=>A(O=>O.blur=R)))}}}let bp={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Lo(w,g,$,S="Ornaments"){let k=e.spec().tokens.ornament,T=b(w,S,"");if(k.family==="none"){T.append(C("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let _=k.places??ar(k),P=x=>e.change(R=>{let O=structuredClone(R.tokens.ornament.places??ar(R.tokens.ornament));x(O),R.tokens.ornament.places=O}),A=(x,R,O)=>{let N=C("label",{class:"tune-check"});N.append(En(R,O),document.createTextNode(x)),T.append(N)};for(let x of g)A(bp[x],_[x],R=>P(O=>O[x]=R));for(let x of $)A(`Corners on ${Sf[x].toLowerCase()}`,_.corners.includes(x),R=>P(O=>{O.corners=R?[...new Set([...O.corners,x])]:O.corners.filter(N=>N!==x)}))}function wp(w){let g=e.spec(),$=e.theme(),S=b(w,"Board name","Your own words."),k=C("input",{type:"text",maxlength:"80"});k.value=g.board.name,k.addEventListener("input",()=>e.change(h=>h.board.name=k.value.trim()||"Your Board")),D(S,"Name",k);let T=C("input",{type:"text",maxlength:"160"});T.value=g.board.tagline,T.addEventListener("input",()=>e.change(h=>h.board.tagline=T.value.trim())),D(S,"Tagline",T);let _=b(w,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),P=g.tokens.themes,A=P.light&&P.dark?"both":P.light?"light":"dark";D(_,"This skin has",dt([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],A,h=>e.change(v=>{let z=v.tokens.themes;for(let j of["light","dark"]){let X=j==="light"?"dark":"light",tt=h==="both"||h===j;tt&&!z[j]&&(z[j]=o[j]??zu(z[X],j)),!tt&&z[j]&&(o[j]=z[j],delete z[j])}z[z.defaultTheme]||(z.defaultTheme=z.light?"light":"dark")},!0))),A==="both"&&(D(_,"First theme",dt([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],P.defaultTheme,h=>e.change(v=>v.tokens.themes.defaultTheme=h))),Ye(_)),_.append(C("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let x=b(w,`Colors (${$} theme)`,"Switch the view to Light or Dark to edit that theme."),R=g.tokens.themes[$],O=C("div",{class:"tune-colors"});for(let h of[...Iu,...Fu.filter(v=>R[v])]){let v=kf[h],z=Yo({label:Oe[h],value:R[h],onInput:j=>e.change(X=>X.tokens.themes[$][h]=j),onOpen:()=>e.showColor?.(e.spec().tokens.themes[$][h],Cf[h]??"fill"),palette:Bt,against:()=>{let j=v&&e.spec().tokens.themes[$]?.[v];return j?{label:Oe[v].toLowerCase(),hex:j}:void 0}});D(O,Oe[h],z)}x.append(O),d=C("div",{class:"tune-warnings","aria-live":"polite"}),x.append(d);let N={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},I={};try{let h=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let v of h.board?.groups??[])Number.isInteger(v.id)&&v.id>0&&v.id<1e3&&(I[String(v.id)]=typeof v.name=="string"?v.name.slice(0,40):"")}catch{}let W=b(w,`Member group colors (${$} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[h,v]of Object.entries(g.tokens.groupColors).sort((z,j)=>Number(z[0])-Number(j[0]))){let z=Yo({label:`Group ${h}`,value:typeof v=="string"?v:v[$],onInput:nt=>e.change(U=>{let ct=U.tokens.groupColors[h],rt=typeof ct=="string"?{light:ct,dark:ct}:{...ct};rt[$]=nt,U.tokens.groupColors[h]=rt}),onOpen:()=>{let nt=e.spec().tokens.groupColors[h];nt&&e.showColor?.(typeof nt=="string"?nt:nt[$],"text")},palette:Bt,against:()=>({label:"panels",hex:e.spec().tokens.themes[$].surface})}),j=I[h]||N[h],X=D(W,j?`Group ${h} (${j})`:`Group ${h}`,z),tt=C("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${h}`},"Remove");tt.addEventListener("click",()=>e.change(nt=>delete nt.tokens.groupColors[h],!0)),X.classList.add("tune-gc"),X.append(tt)}let q=C("div",{class:"tune-row tune-add"}),K=C("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),lt=C("button",{type:"button",class:"pv-btn"},"Add a group");lt.addEventListener("click",()=>{let h=String(Math.trunc(Number(K.value)));if(!/^[1-9]\d{0,2}$/.test(h)||h in g.tokens.groupColors)return;let v=g.tokens.themes[$].link;e.change(z=>z.tokens.groupColors[h]=v,!0)}),q.append(K,lt),W.append(q);let _t=Object.keys(I).filter(h=>!(h in g.tokens.groupColors));if(_t.length){let h=C("div",{class:"tune-row tune-add"});h.append(C("span",{class:"tune-note"},"From your brief:"));for(let v of _t){let z=C("button",{type:"button",class:"pv-btn"},I[v]?`Add ${I[v]} (${v})`:`Add group ${v}`);z.addEventListener("click",()=>e.change(j=>j.tokens.groupColors[v]=g.tokens.themes[$].link,!0)),h.append(z)}W.append(h)}let at=b(w,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${$} theme.`),Q=sr(g);if(D(at,"Behind the page",dt([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Q,h=>e.change(v=>{let z=v.tokens.backdrop??={kind:"plain"};if(z.kind=h,h==="gradient"&&!z.gradient){let j=X=>{let tt=v.tokens.themes[X]??v.tokens.themes[X==="light"?"dark":"light"];return{from:tt.background,to:tt.surfaceAlt,angle:180,shape:"linear"}};z.gradient={light:j("light"),dark:j("dark")}}},!0))),Q==="photo"||Q==="plain"&&g.tokens.backdrop?.kind!=="plain"){let h=C("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});h.value=g.images.background?.startsWith("blob:")?"":g.images.background??"";let v="Upload it to your board's File Manager, then paste its address.",z=C("p",{class:"tune-note"},v);h.addEventListener("change",()=>{let nt=h.value.trim();if(nt&&!/^https:\/\/[^\s"'<>()]+$/.test(nt)){z.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}z.textContent=v,e.change(U=>{nt?U.images.background=nt:delete U.images.background,U.tokens.backdrop&&(U.tokens.backdrop.kind="photo")},!0)}),D(at,"Background photo",h),at.append(z);let j=C("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});j.addEventListener("change",()=>{let nt=j.files?.[0];nt&&e.change(U=>{U.images.background?.startsWith("blob:")&&URL.revokeObjectURL(U.images.background),U.images.background=URL.createObjectURL(nt),U.tokens.backdrop&&(U.tokens.backdrop.kind="photo")},!0)});let X=C("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");X.append(j);let tt=C("div",{class:"tune-row"});if(tt.append(X),at.append(tt),g.images.background?.startsWith("blob:")&&at.append(C("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),g.images.background){let nt=g.tokens.backgroundDim[$];D(at,"Photo brightness",Ct(.1,1.5,.05,nt.brightness,rt=>`${Math.round(rt*100)}%`,rt=>e.change(pt=>pt.tokens.backgroundDim[$].brightness=rt))),D(at,"Photo color",Ct(0,2,.05,nt.saturation,rt=>rt===0?"Gray":`${Math.round(rt*100)}%`,rt=>e.change(pt=>pt.tokens.backgroundDim[$].saturation=rt)));let U=g.tokens.backdrop?.overlay?.[$],ct=g.tokens.themes[$];if(D(at,`Over the photo (${$} theme)`,dt([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],U?U.gradient?"gradient":"color":"none",rt=>e.change(pt=>{let Mt=pt.tokens.backdrop??={kind:"photo"},ae=Mt.overlay??={};if(rt==="none")delete ae[$];else{let Ht=ae[$]??{color:ct.background,strength:.4};rt==="gradient"?Ht.gradient??={from:ct.background,to:ct.text,angle:180,shape:"linear",stops:[{color:ct.background,at:0},{color:ct.text,at:100}]}:delete Ht.gradient,ae[$]=Ht}Object.keys(ae).length||delete Mt.overlay},!0))),U){let rt=(pt,Mt=!1)=>e.change(ae=>pt(ae.tokens.backdrop.overlay[$]),Mt);U.gradient?br(at,U.gradient,(pt,Mt)=>rt(ae=>pt(ae.gradient),Mt),Bt):D(at,"Overlay color",Yo({label:"Overlay color",value:U.color,palette:Bt,onInput:pt=>rt(Mt=>Mt.color=pt)})),D(at,"How strongly it covers the photo",Ct(0,1,.05,U.strength,pt=>`${Math.round(pt*100)}%`,pt=>rt(Mt=>Mt.strength=pt)))}}}Q==="gradient"&&br(at,g.tokens.backdrop.gradient[$],(h,v)=>e.change(z=>h(z.tokens.backdrop.gradient[$]),v),Bt);let bt=g.tokens.panelOpacity[$];D(at,"Cards",Ct(0,1,.05,bt.card,h=>`${Math.round(h*100)}% solid`,h=>e.change(v=>v.tokens.panelOpacity[$].card=h))),D(at,"Large panels",Ct(0,1,.05,bt.panel,h=>`${Math.round(h*100)}% solid`,h=>e.change(v=>v.tokens.panelOpacity[$].panel=h))),at.append(C("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let xt=g.tokens.typography,It=b(w,"Fonts and sizes","Each area can also give single spots a font of their own.");D(It,"Headings",M(xt.headingFont,!1,h=>e.change(v=>v.tokens.typography.headingFont=h))),D(It,"Body text",M(xt.bodyFont,!1,h=>e.change(v=>v.tokens.typography.bodyFont=h))),D(It,"Labels and buttons",M(xt.labelFont,!0,h=>e.change(v=>{h?v.tokens.typography.labelFont=h:delete v.tokens.typography.labelFont}))),D(It,"Text size",Ct(13,20,.5,xt.baseSizePx,h=>`${h}px`,h=>e.change(v=>v.tokens.typography.baseSizePx=h))),D(It,"Step between sizes",Ct(1.1,1.4,.01,xt.scaleRatio,h=>h.toFixed(2),h=>e.change(v=>v.tokens.typography.scaleRatio=h))),u=C("p",{class:"tune-warn-head",role:"status"}),It.append(u);let zt=g.tokens.shape,F=b(w,"Shape and spacing","Each area can also shape the corners of its own boxes.");D(F,"Corner roundness",Ct(0,32,1,zt.radiusPx,h=>`${h}px`,h=>e.change(v=>v.tokens.shape.radiusPx=h))),D(F,"Border width",Ct(0,4,.5,zt.borderWidthPx,h=>`${h}px`,h=>e.change(v=>v.tokens.shape.borderWidthPx=h))),D(F,"Shadows",dt(["none","soft","strong"].map(h=>({value:h,label:Ln(h)})),zt.shadow,h=>e.change(v=>v.tokens.shape.shadow=h))),D(F,"Spacing",dt([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],zt.density,h=>e.change(v=>v.tokens.shape.density=h)));let it=g.tokens.ornament,V=b(w,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(D(V,"Style",dt(Fs.map(h=>({value:h,label:h==="deco"?"Art Deco":Ln(h)})),it.family,h=>e.change(v=>{v.tokens.ornament.family=h,h!=="none"&&v.tokens.ornament.amount<=0&&!v.tokens.ornament.places&&(v.tokens.ornament.amount=.3)},!0))),it.family!=="none"){D(V,"Detail",Ct(0,1,.05,it.ornate??.5,z=>z<.34?"Plain":z<.67?"Medium":"Ornate",z=>e.change(j=>j.tokens.ornament.ornate=z)));let h=C("button",{type:"button",class:"pv-btn"},"Try another design");h.addEventListener("click",()=>e.change(z=>z.tokens.ornament.seed=(z.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let v=C("div",{class:"tune-row"});v.append(h),V.append(v)}Lo(w,["headings","marks"],[],"Ornaments on every heading"),vp(w),yp(w)}function vp(w){let g=Object.entries(e.fieldRoles?.()??{}).filter(([A])=>!A.startsWith("field_"));if(!g.length)return;let $=e.spec(),S=Eu(),k=b(w,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),T=(A,x)=>e.change(R=>{x?R.fields[A]=x:delete R.fields[A]},!0);if(S.length){let A=C("button",{type:"button",class:"pv-btn"},"Match my fields by name"),x=C("p",{class:"tune-note",role:"status"});A.addEventListener("click",()=>{let O=Lu(Object.fromEntries(g),S);e.change(N=>{for(let[I]of g)delete N.fields[I];Object.assign(N.fields,O)},!0),x.textContent=`Matched ${Object.keys(O).length} of ${g.length} spots. Check each one below.`});let R=C("div",{class:"tune-row"});R.append(A),k.append(R,x)}else{let A=C("p",{class:"tune-note"}),x=C("a",{href:"/skin-builder/brief/"},"your brief");A.append("List your board's fields in ",x," to pick them by name. Or type each field's number from your Admin CP."),k.append(A)}for(let[A,x]of g){let R=$.fields[A],O;if(S.length){let I=[{value:"",label:"Not on my board"},...S.map(W=>({value:String(W.id),label:W.name?`Field ${W.id}: ${W.name}`:`Field ${W.id}`}))];R&&!S.some(W=>W.id===R)&&I.push({value:String(R),label:`Field ${R}`}),O=dt(I,R?String(R):"",W=>T(A,W?Number(W):null))}else{let I=C("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});I.value=R?String(R):"",I.addEventListener("change",()=>{let W=Math.trunc(Number(I.value));T(A,I.value.trim()&&W>=1&&W<=999?W:null)}),O=I}let N=D(k,ki(x.label),O);x.label!==ki(x.label)&&(N.title=x.label)}let _=C("button",{type:"button",class:"pv-btn"},"Download field sheet");_.addEventListener("click",()=>{let A=e.spec(),x=Au(A.skinName,$u(e.fieldRoles?.()??{},A.fields)),R=C("a",{href:URL.createObjectURL(new Blob([x],{type:"text/html"})),download:`${A.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),1e3)});let P=C("div",{class:"tune-row"});P.append(_),k.append(P)}function yp(w){let g=e.spec().tokens.buttons??{},$=b(w,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(k,T,_=!1)=>e.change(P=>{let A=P.tokens.buttons??={},x=A[k]??{show:"words"};T(x),x.show==="words"&&!x.words&&!x.emoji?delete A[k]:A[k]=x,Object.keys(A).length||delete P.tokens.buttons},_);for(let[k,T]of[["large","Topic and forum buttons"],["small","Post buttons"]]){$.append(C("p",{class:"tune-subhead"},T));for(let _ of ii.filter(P=>Vo[P].size===k)){let P=g[_],A=Vo[_].label;D($,A,dt(Object.keys($s).map(R=>({value:R,label:$s[R]})),P?.show??"words",R=>S(_,O=>O.show=R,!0)));let x=P?.show??"words";if(x!=="emoji"){let R=C("input",{type:"text",maxlength:String(ld),placeholder:A});R.value=P?.words??"",R.addEventListener("change",()=>{let O=R.value.trim().replace(/[<>]/g,"");R.value=O,S(_,N=>{O&&O!==A?N.words=O:delete N.words})}),D($,"Words",R).classList.add("tune-sub")}if(x!=="words"){let R=C("p",{class:"tune-note"}),O=C("input",{type:"text",maxlength:"12",spellcheck:"false"});O.value=P?.emoji??"",O.addEventListener("change",()=>{let I=O.value.trim();if(I&&!si(I)){R.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}R.textContent=I?"":"Add an emoji. Until then the button shows its words.",S(_,W=>{I?W.emoji=I:delete W.emoji})}),P?.emoji||(R.textContent="Add an emoji. Until then the button shows its words.");let N=D($,"Emoji",O);N.classList.add("tune-sub"),R.id=`${O.id}-note`,O.setAttribute("aria-describedby",R.id),N.after(R)}}}}function xp(w){let g=e.spec().tokens.menuIcons,$=b(w,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(D($,"Menu links show",dt([{value:"",label:"Words only (the layout's own)"},...Object.entries(id).map(([k,T])=>({value:k,label:T}))],g?.show??"",k=>e.change(T=>{k?T.tokens.menuIcons={...T.tokens.menuIcons??{tile:"none"},show:k}:delete T.tokens.menuIcons},!0))),!g)return;D($,"Tile",dt(Object.entries(sd).map(([k,T])=>({value:k,label:T})),g.tile,k=>e.change(T=>T.tokens.menuIcons.tile=k)));let S=g.size??(g.show==="icons"?20:16);D($,"Icon size",Ct(Es[0],Es[1],1,S,k=>`${k} px`,k=>e.change(T=>T.tokens.menuIcons.size=k)))}function kp(w){Zt(w,["header","navigation"]),se(w,["board","nav"]),xp(w),ao(w,["header","navigation"]),Ii(w,"header"),Lo(w,["header"],[])}function Cp(w){let g=e.spec().tokens.forumImages;Zt(w,["index","boardStats"]),se(w,["category","forum"],"forum titles on the Topic list too");let $=b(w,"Forum images","Admins paste an image into each forum's description.");D($,"Style",dt([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],g.style,k=>e.change(T=>T.tokens.forumImages.style=k))),D($,"Shape",dt([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],g.shape,k=>e.change(T=>T.tokens.forumImages.shape=k))),!!e.parts.find(k=>k.id===e.spec().parts.index.part)?.slots?.row?.grid?$.append(C("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):D($,"Where it sits",dt([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],g.place??"auto",k=>e.change(T=>T.tokens.forumImages.place=k))),D($,"Keep in view",dt(["top","center","bottom"].map(k=>({value:k,label:Ln(k)})),g.focus,k=>e.change(T=>T.tokens.forumImages.focus=k))),ao(w,["category","forum","stats"]),Lr(w,"small","Header and menu, Topic list, Posts"),Lo(w,[],["forums","stats"])}function Sp(w){Zt(w,["topicList"]),se(w,["topic"]),ao(w,["topic"]),Lo(w,[],["topics"])}function Lp(w){Zt(w,["postRow"]),se(w,["postname","posttext"]),ao(w,["post","miniprofile"]),Lr(w,"post"),Ii(w,"post"),Lo(w,["posts"],["posts"])}function Ep(w){Zt(w,["profile"]),se(w,["profilename"]),ao(w,["profile"]),Lr(w,"profile"),Ii(w,"profile"),Lo(w,[],["profile"])}function $p(w){Zt(w,["memberList"]),se(w,["membername"]),ao(w,["member"]),Lr(w,"member"),Lo(w,[],["members"])}let Fi={skin:wp,header:kp,index:Cp,topics:Sp,posts:Lp,profile:Ep,members:$p};function tn(){let w=t.scrollTop,g=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let $=()=>{t.scrollTop=w,Math.abs(window.scrollY-g)>1&&window.scrollTo(window.scrollX,g)};requestAnimationFrame(()=>{$(),requestAnimationFrame(()=>{$(),t.style.minHeight=""})}),t.textContent="",d=null,u=null,p=null;let S=C("div",{class:"tune-head"});S.append(C("h2",{},"Fine-tune")),t.append(S),t.append(Mp());let k=e.picked?.();if(k&&k.address!==i){i=k.address;let T=(k.piece??k.address).split(/[.@/]/)[0],_=Pu[T];_&&_!==r&&(r=_,s.add(_))}if(k||(i=""),k&&Y(t,k),c.matches&&t.append(C("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let T=Pt("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),_=C("div");for(let[P,A]of Object.entries(Zo)){T.append(Pt("wa-tab",{slot:"nav",panel:P},A));let x=Pt("wa-tab-panel",{name:P});P===r&&(_=C("div",{class:"tune-area",id:"tune-area","data-area":P}),x.append(_)),T.append(x)}T.addEventListener("wa-tab-show",P=>{let A=P.detail?.name;!A||A===r||!(A in Zo)||(r=A,Bi(A),setTimeout(()=>{tn(),t.querySelector(`wa-tab[panel="${A}"]`)?.focus()}))}),t.append(T),Fi[r](_),a.add(r)}else for(let[T,_]of Object.entries(Zo)){let P=xo("tune-area-fold",_,s.has(T),R=>{R?(s.add(T),Bi(T)):s.delete(T)});P.setAttribute("appearance","outlined");let A=C("div",{class:"tune-area","data-area":T});P.append(A),t.append(P);let x=r;r=T,Fi[T](A),a.add(T),r=x}ot()}let Mn=[],lo="",Ap={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ua(w){for(let g=w.previousElementSibling;g;g=g.previousElementSibling)if(g.classList.contains("tune-sub-head"))return`${g.textContent}: ${w.dataset.find}`.trim();return(w.dataset.find??"").trim()}function pa(){let w={open:new Set(n),area:r,warnBox:d,floorBox:u},g=[];for(let $ of Object.keys(Zo)){let S=C("div");r=$;try{Fi[$](S)}catch{continue}for(let k of S.querySelectorAll("wa-details.tune-group")){let T=k.getAttribute("summary")??"";g.push({area:$,group:T,label:""});for(let _ of k.querySelectorAll(".tune-row[data-find]")){let P=ua(_);P&&!g.some(A=>A.area===$&&A.group===T&&A.label===P)&&g.push({area:$,group:T,label:P})}}}n.clear();for(let $ of w.open)n.add($);r=w.area,d=w.warnBox,u=w.floorBox,Mn=g}function ha(w){let g=w.toLowerCase().split(/\s+/).filter(Boolean).map(S=>Ap[S]??S);if(!g.length)return[];let $=Mn.map(S=>{let k=`${S.label} ${S.group} ${Zo[S.area]}`.toLowerCase();if(!g.every(_=>k.includes(_)))return null;let T=(S.label||S.group).toLowerCase();return{f:S,score:g.every(_=>T.includes(_))?S.label?1:0:2}}).filter(S=>!!S);return $.sort((S,k)=>S.score-k.score),$.slice(0,12).map(S=>S.f)}function ma(w){r=w.area,s.add(w.area),n.add(`${w.area}:${w.group}`),lo="",Bi(w.area),tn(),setTimeout(()=>{let g=[...t.querySelectorAll(`.tune-area[data-area="${w.area}"] wa-details.tune-group`)].find(S=>S.getAttribute("summary")===w.group);if(!g)return;g.open=!0;let $=w.label&&[...g.querySelectorAll(".tune-row[data-find]")].find(S=>ua(S)===w.label)||g;$.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),$.classList.add("tune-found"),setTimeout(()=>$.classList.remove("tune-found"),2400),$.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function Mp(){let w=C("div",{class:"tune-search",role:"search"}),g=C("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});g.value=lo;let $=C("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),S=()=>{if($.textContent="",!lo.trim())return;let k=ha(lo);if(!k.length){$.append(C("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let T of k){let _=C("button",{type:"button",class:"tune-search-hit"});_.append(C("span",{class:"tune-search-name"},T.label||T.group),C("span",{class:"tune-search-where"},T.label?`${Zo[T.area]} \u203A ${T.group}`:Zo[T.area])),_.addEventListener("click",()=>ma(T)),_.addEventListener("keydown",P=>{let A=[...$.querySelectorAll(".tune-search-hit")],x=A.indexOf(_);if(P.key==="ArrowDown")(A[x+1]??A[0])?.focus();else if(P.key==="ArrowUp")(x===0?g:A[x-1])?.focus();else if(P.key==="Escape")g.focus();else return;P.preventDefault()}),$.append(_)}};return g.addEventListener("focus",()=>{Mn=[],setTimeout(()=>{Mn.length||pa(),S()})}),g.addEventListener("input",()=>{lo=g.value,Mn.length||pa(),S()}),g.addEventListener("keydown",k=>{if(k.key==="Enter"){let T=ha(lo)[0];T&&ma(T),k.preventDefault()}else k.key==="ArrowDown"?($.querySelector(".tune-search-hit")?.focus(),k.preventDefault()):k.key==="Escape"&&lo&&(lo="",g.value="",S(),k.preventDefault())}),w.append(g,$),w}function Bi(w){let g=xf[w];g&&e.showPage?.(g)}return{refresh:ot,redraw:tn,customPiece:(w,g,$,S)=>Kt(w,g,$,S)}}var $f="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Af=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent($f)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,wr=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();parent.postMessage({mwKey:{key:e.key,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey}},"*")}},true);'+Of+Tf+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,Mf="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",Tf=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(Mf)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,Rf="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",Of=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(Rf)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,_f="<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>",zf='(function(){var drag=null;function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',Pf="<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>",If='(function(){var drag=null,over=null;function id(el){return el.getAttribute("data-mw-piece")}function spot(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function send(m){parent.postMessage({mwPiece:m},"*")}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)&&mwTakes(drag.el,t)?t:null}document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el),drag.el.getAttribute("data-mw-kind"));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(ts)send({id:id(d.el),toSlot:ts});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',Nu="<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}#mw-pv-tab{position:fixed;z-index:2147483646;display:none;padding:2px 10px;border-radius:999px;background:#2f6fd0;color:#fff;font:600 12px/20px system-ui,sans-serif;white-space:nowrap;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-trash{position:fixed;z-index:2147483646;display:none;width:24px;height:24px;border-radius:6px;background:#b3261e;color:#fff;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none;align-items:center;justify-content:center}#mw-pv-trash:hover{background:#8c1d18}#mw-pv-trash svg{width:16px;height:16px;display:block}#mw-pv-size{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:nwse-resize;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}</style>",Du=`(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="\u283F";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);var sz=document.createElement("div");sz.id="mw-pv-size";sz.textContent="\u21F2";sz.title="Drag to make this piece wider or taller";sz.setAttribute("aria-hidden","true");document.body.appendChild(sz);var tr=document.createElement("div");tr.id="mw-pv-trash";tr.setAttribute("role","button");tr.innerHTML='<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16ZM96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Zm48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0Z"/></svg>';document.body.appendChild(tr);tr.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault()},true);tr.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();var v=cur&&id(cur);show(null);if(v)parent.postMessage({mwRemove:{id:v}},"*")},true);var tb=document.createElement("div"),gcur=null;tb.id="mw-pv-tab";tb.setAttribute("aria-hidden","true");document.body.appendChild(tb);function id(el){return el.getAttribute("data-mw-piece")}function sec(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");if(gcur&&gcur!==el)gcur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";sz.style.display="none";tb.style.display="none";tr.style.display="none";gcur=null;return}el.classList.add("mw-pv-hover");var r=vis(el);g.style.left=r.left+2+"px";g.style.top=r.top+2+"px";g.style.display="block";tr.title="Take out "+nm(el)+" (it waits in Add pieces)";tr.setAttribute("aria-label",tr.title);tr.style.left=Math.max(r.left+28,r.right-26)+"px";tr.style.top=r.top+2+"px";tr.style.display="flex";gcur=null;for(var x=el;x;x=x.parentElement&&x.parentElement.closest("[data-mw-piece]")){if(mwInGrid(x)&&mwGridGeo(x.parentElement)){gcur=x;break}}if(gcur){var q=vis(gcur);sz.style.left=Math.max(q.left+28,q.right-24)+"px";sz.style.top=Math.max(q.top+2,q.bottom-24)+"px";sz.style.display="block";sz.title="Drag to make "+nm(gcur)+" bigger or smaller"}else sz.style.display="none";if(gcur&&gcur!==el){var q2=vis(gcur);tb.textContent="\u283F "+nm(gcur);tb.title="Drag to move "+nm(gcur);tb.style.display="block";tb.style.left=Math.min(q2.right-tb.offsetWidth-4,Math.max(q2.left+30,q2.left+(q2.right-q2.left-tb.offsetWidth)/2))+"px";tb.style.top=Math.max(2,q2.top-12)+"px";gcur.classList.add("mw-pv-hover")}else tb.style.display="none";}function nm(x){var k=x.getAttribute("data-mw-kind");return typeof KN!=="undefined"&&KN[k]?KN[k]:"this box"}function vis(el){var r=el.getBoundingClientRect(),L=r.left,T=r.top,R=r.right,B=r.bottom;for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var o=getComputedStyle(a).overflow;if(o!=="visible"){var q=a.getBoundingClientRect();L=Math.max(L,q.left);T=Math.max(T,q.top);R=Math.min(R,q.right);B=Math.min(B,q.bottom)}}L=Math.max(2,Math.min(L,innerWidth-50));T=Math.max(2,Math.min(T,innerHeight-50));R=Math.min(innerWidth-2,Math.max(R,L+48));B=Math.min(innerHeight-2,Math.max(B,T+48));return{left:L,top:T,right:R,bottom:B}}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))&&mwTakes(drag.el,t)?t:null}function area(el){var w=el.getBoundingClientRect().width;for(var a=el.parentElement;a&&a!==document.body;a=a.parentElement){var copies=a.querySelectorAll("[data-mw-piece]");for(var i=0;i<copies.length;i++)if(copies[i]!==el&&id(copies[i])===id(el))return null;if(a.getBoundingClientRect().width>w+24)return a}return null}var guide=null;function guideHide(){if(guide){guide.remove();guide=null}}function outer(el){var m=el&&el.closest&&el.closest("[data-mw-move]");return m&&m.offsetParent?{box:m,area:m.offsetParent}:null}function inside(r,x,y,pad){return x>=r.left&&x<=r.right&&y>=r.top-pad&&y<=r.bottom+pad}function third(r,x){var t=(x-r.left)/r.width;return t<1/3?"start":t>2/3?"end":"center"}function side(x,y){if(!drag)return null;if(drag.area){var r=drag.area.getBoundingClientRect();if(inside(r,x,y,drag.out?0:40))return{side:third(r,x),r:r,whole:false}}if(drag.out&&!mwSpots.some(function(d){var q=d.getBoundingClientRect();return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom})){var b=drag.out.box.getBoundingClientRect(),o=drag.out.area.getBoundingClientRect();if(inside(o,x,y,0)&&!inside(b,x,y,0))return{side:third(o,x),r:o,whole:true}}return null}function guideAt(x,y){var s=side(x,y);if(!s){guideHide();return null}var r=s.r,key=s.whole?"w":"p";if(guide&&guide.getAttribute("data-k")!==key)guideHide();if(!guide){guide=document.createElement("div");guide.id="mw-pv-guide";guide.setAttribute("data-k",key);guide.style.cssText="position:fixed;z-index:2147483645;display:flex;pointer-events:none;outline:2px dashed #2f6fd0;border-radius:6px;font:600 13px/1.2 system-ui,sans-serif;color:#fff";var words=s.whole?[["start","Move the whole box left"],["center","Whole box to the center"],["end","Move the whole box right"]]:[["start","Line up left"],["center","Center"],["end","Line up right"]];words.forEach(function(b){var d=document.createElement("div");d.setAttribute("data-side",b[0]);d.textContent=b[1];d.style.cssText="flex:1;display:flex;align-items:flex-start;justify-content:center;text-align:center;padding:4px 6px 0;background:rgba(47,111,208,.12)";guide.appendChild(d)});document.body.appendChild(guide)}guide.style.left=r.left+"px";guide.style.top=r.top+"px";guide.style.width=r.width+"px";guide.style.height=Math.max(28,r.height)+"px";[].forEach.call(guide.children,function(d){var on=d.getAttribute("data-side")===s.side;d.style.background=on?"rgba(47,111,208,.55)":"rgba(47,111,208,.12)";d.style.textShadow=on?"none":"0 0 3px #000"});return s}function boxY(o){var a=o.area.getBoundingClientRect(),r=o.box.getBoundingClientRect(),h=a.height-r.height-32;return h>0?Math.min(1,Math.max(0,Math.round((r.top-a.top-16)/h*100)/100)):0.5}document.addEventListener("pointermove",function(e){if(drag||rs)return;if(e.target===g||e.target===sz||e.target===tb||tr.contains(e.target))return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);document.addEventListener("scroll",function(){if(!drag&&!rs)show(null)},true);function gridFor(x,y){if(!drag)return null;x+=drag.ox;y+=drag.oy;if(drag.area&&inside(drag.area.getBoundingClientRect(),x,y,0))return null;var geo=mwGridAt(x,y,drag.el.getAttribute("data-mw-kind"),drag.el);if(!geo)return null;var mine=geo.g===drag.el.parentElement,c=mine?mwCellOf(drag.el):null,w=c?c.w:Math.max(1,Math.round(drag.w/((geo.xs[0][1]-geo.xs[0][0])||1))),h=c?c.h:1;var cell=mwSnap(geo,x,y,w,h,mine?drag.grab:null);if(mwFree(geo,x,y,drag.el))cell=mwFit(geo,x,y,cell,drag.el);return{geo:geo,cell:cell}}function down(e,el){if(!el)return;e.preventDefault();tr.style.display="none";var inG=mwInGrid(el),init=null,ox=0,oy=0;if(!inG&&innerWidth>600){var r0=el.getBoundingClientRect();init=mwMakeGrid(el);if(init){inG=true;var r1=el.getBoundingClientRect();ox=r1.left-r0.left;oy=r1.top-r0.top;e={clientX:e.clientX+ox,clientY:e.clientY+oy,pointerId:e.pointerId}}}var inits=mwMakeOthers(el,init);drag={el:el,sx:e.clientX,sy:e.clientY,ox:ox,oy:oy,w:el.getBoundingClientRect().width,area:inG?null:area(el),out:inG?null:outer(el),grab:null,init:init,inits:inits};if(drag.out&&drag.area&&!drag.out.box.contains(drag.area))drag.area=null;if(inG){var geo=mwGridGeo(el.parentElement),c=mwCellOf(el);if(geo)drag.grab=[Math.max(0,Math.min(c.w-1,mwNear(geo.xs,e.clientX)-(c.c-1))),Math.max(0,Math.min(c.h-1,mwNear(geo.ys,e.clientY)-(c.r-1)))]}g.setPointerCapture(e.pointerId);el.style.pointerEvents="none";el.style.zIndex="50";el.style.opacity=".75";g.style.display="none";sz.style.display="none";tb.style.display="none";mwTrayShow(id(el),el.getAttribute("data-mw-kind"));}g.addEventListener("pointerdown",function(e){down(e,cur)});tb.addEventListener("pointerdown",function(e){down(e,gcur)});g.addEventListener("pointermove",function(e){if(!drag)return;drag.el.style.translate=(e.clientX+drag.ox-drag.sx)+"px "+(e.clientY+drag.oy-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),ts=t||gr?(mwTrayAt(-1,-1),null):mwTrayAt(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;if(gr)mwGridShow(gr.geo,gr.cell,drag.el);else mwGridHide();var sd=null;if(t||ts||gr)guideHide();else sd=guideAt(e.clientX,e.clientY);if(!t&&!ts&&!gr&&!sd){var nb=mwNearPiece(e.clientX,e.clientY,drag.el);if(nb){if(over&&over!==nb.t)over.classList.remove("mw-pv-drop");nb.t.classList.add("mw-pv-drop");over=nb.t}}});g.addEventListener("pointerup",function(e){if(!drag)return;var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),d=drag,ts=t||gr?null:mwTrayAt(e.clientX,e.clientY),s=t||ts||gr?null:side(e.clientX,e.clientY),nb=t||ts||gr||s?null:mwNearPiece(e.clientX,e.clientY,drag.el);mwTrayHide();guideHide();mwGridHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";if(gr)parent.postMessage({mwGrid:{id:id(d.el),grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell,init:d.inits?d.inits[gr.geo.g.getAttribute("data-mw-grid")]:undefined}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(nb)parent.postMessage({mwPiece:{id:id(d.el),to:id(nb.t),where:nb.where}},"*");else if(s&&s.whole)parent.postMessage({mwMove:{id:d.out.box.getAttribute("data-mw-move"),x:s.side==="start"?0:s.side==="end"?1:0.5,y:boxY(d.out)}},"*");else if(s)parent.postMessage({mwPiece:{id:id(d.el),side:s.side}},"*");else{show(null);if(d.init)parent.postMessage({mwRedraw:1},"*")}});var rs=null;sz.addEventListener("pointerdown",function(e){if(!gcur)return;var geo=mwGridGeo(gcur.parentElement);if(!geo)return;e.preventDefault();e.stopPropagation();rs={el:gcur,geo:geo,c:mwCellOf(gcur),cell:null};sz.setPointerCapture(e.pointerId);g.style.display="none";tb.style.display="none";});sz.addEventListener("pointermove",function(e){if(!rs)return;var c=rs.c,w=Math.max(1,Math.min(rs.geo.cols-c.c+1,mwNear(rs.geo.xs,e.clientX)-c.c+2)),h=Math.max(1,mwNear(rs.geo.ys,e.clientY)-c.r+2);while(w>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:Math.min(h,c.h)},rs.el).length)w--;while(h>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:h},rs.el).length)h--;rs.cell={c:c.c,w:w,r:c.r,h:h};mwGridShow(rs.geo,rs.cell,rs.el,w+" by "+h);});sz.addEventListener("pointerup",function(){if(!rs)return;var r=rs;rs=null;mwGridHide();show(null);if(r.cell&&(r.cell.w!==r.c.w||r.cell.h!==r.c.h))parent.postMessage({mwGridSize:{id:id(r.el),w:r.cell.w,h:r.cell.h}},"*");});})();`,Ks=t=>`var mwSlots=${JSON.stringify(t).replace(/</g,"\\u003c")},mwSpots=[];function mwBox(el){for(var a=el;a&&a.nodeType===1;a=a.parentElement){var r=a.getBoundingClientRect();if(r.width>4&&r.height>4)return{a:a,r:r}}return null}function mwRect(id,m){var name=id.split(".")[1],vw=innerWidth,vh=innerHeight;if(name==="left"||name==="right"){var iw=document.getElementById("innerwrapper"),b=(iw||document.body).getBoundingClientRect(),w=Math.min(140,b.width/3),t=Math.max(b.top,8),bt=Math.min(b.bottom,vh-8);if(bt-t<60)return null;return{left:name==="left"?b.left:b.right-w,top:t,width:w,height:bt-t}}var p=mwBox(m.parentElement);if(!p)return null;var kids=[].filter.call(p.a.children,function(k){return k.tagName!=="MW-DROP"&&k.getClientRects().length});if((name==="sidestart"||name==="sideend")&&kids.length){var lo=Infinity,hi=-Infinity;kids.forEach(function(k){var q=k.getBoundingClientRect();lo=Math.min(lo,q.left);hi=Math.max(hi,q.right)});var L=name==="sidestart"?p.r.left+8:hi+8,R=name==="sidestart"?lo-8:p.r.right-8;if(R-L<40)return null;return{left:L,top:p.r.top+8,width:R-L,height:p.r.height-16}}if(!kids.length&&name!=="above"&&name!=="under"&&name!=="footer")return{left:p.r.left,top:p.r.top,width:p.r.width,height:Math.max(40,p.r.height)};var y=m.getBoundingClientRect().top;if(!y&&!m.getClientRects().length)return null;return{left:p.r.left,top:y-22,width:p.r.width,height:44}}function mwTrayShow(pid,kind){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),wrapper=sec==="header"||sec==="navigation";var list=mwSlots.filter(function(s){var ss=s.id.split(".")[0];return s.empty&&s.id!==own&&(ss===sec||(wrapper&&(ss==="header"||ss==="navigation")))&&(!kind||s.kinds.indexOf(kind)>=0)}),left=[];list.forEach(function(s){var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(!left.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}function mwTakes(from,to){var a=from.getAttribute("data-mw-piece"),b=to.getAttribute("data-mw-piece"),sa=a.split(".")[0],sb=b.split(".")[0];if(sa===sb)return true;var k=from.getAttribute("data-mw-kind"),s=null,id=b.split(".").slice(0,2).join(".");mwSlots.forEach(function(x){if(x.id===id)s=x});return !!s&&s.kinds.indexOf(k)>=0&&s.held.indexOf(k)<0}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();mwSpots.forEach(function(d){d.remove()});mwSpots=[];}function mwNearPiece(x,y,el){var own=el.getAttribute("data-mw-piece").split(".").slice(0,2).join("."),best=null,bd=161;[].forEach.call(document.querySelectorAll("[data-mw-piece]"),function(t){if(t===el||el.contains(t)||t.contains(el))return;var v=t.getAttribute("data-mw-piece");if(v.split(".").slice(0,2).join(".")===own||!mwTakes(el,t))return;var r=t.getBoundingClientRect();if(!r.width&&!r.height)return;var dx=x<r.left?r.left-x:x>r.right?x-r.right:0,dy=y<r.top?r.top-y:y>r.bottom?y-r.bottom:0,d=Math.max(dx,dy);if(d<bd){bd=d;best={t:t,where:dy>=dx?(y<r.top?"above":y>r.bottom?"below":x<r.left+r.width/2?"before":"after"):(x<r.left?"before":"after")}}});return best}function mwTrayAt(x,y){var hit=null,all=mwSpots.slice(),t=document.getElementById("mw-pv-tray");if(t)all=all.concat([].slice.call(t.querySelectorAll("[data-mw-to-slot]")));all.forEach(function(b){var r=b.getBoundingClientRect(),on=!hit&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"rgba(47,111,208,.6)":b.className==="mw-pv-spot"?"rgba(47,111,208,.14)":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`,Zs=`var mwGO=null;function mwGridGeo(g){var cs=getComputedStyle(g);if(cs.display!=="grid")return null;var r=g.getBoundingClientRect(),n=function(v){return parseFloat(v)||0};var cw=cs.gridTemplateColumns.split(" ").map(n),rh=cs.gridTemplateRows.split(" ").map(n),gx=n(cs.columnGap),gy=n(cs.rowGap);var xs=[],x=r.left+n(cs.borderLeftWidth)+n(cs.paddingLeft);cw.forEach(function(w){xs.push([x,x+w]);x+=w+gx});var ys=[],y=r.top+n(cs.borderTopWidth)+n(cs.paddingTop);rh.forEach(function(h){ys.push([y,y+h]);y+=h+gy});var real=ys.length;var spare=Math.max(40,n(cs.getPropertyValue("--mw-rmin"))),room=y+spare;for(var a=g.parentElement,k=0;a&&a!==document.body&&k<8;a=a.parentElement,k++){var ar=a.getBoundingClientRect(),ac=getComputedStyle(a),ab=ar.bottom-n(ac.paddingBottom)-n(ac.borderBottomWidth);if(ab>y+4){room=Math.max(y+spare,Math.min(ab,y+480));break}}do{ys.push([y,y+spare]);y+=spare+gy}while(y+spare<=room+1);return{g:g,r:r,xs:xs,ys:ys,real:real,cols:xs.length,bottom:ys[ys.length-1][1]}}function mwNear(a,v){for(var i=0;i<a.length-1;i++){if(v<(a[i][1]+a[i+1][0])/2)return i}return a.length-1}function mwCellOf(el){var s=el.style,n=function(k){return parseInt(s.getPropertyValue(k),10)||1};return{c:n("--mw-c"),w:n("--mw-w"),r:n("--mw-r"),h:n("--mw-h")}}function mwInGrid(el){return !!(el&&el.parentElement&&el.parentElement.hasAttribute("data-mw-grid")&&el.hasAttribute("data-mw-cell"))}function mwMakeGrid(el){var pid=el.getAttribute("data-mw-piece"),sid=pid.split(".").slice(0,2).join("."),s=null;mwSlots.forEach(function(q){if(q.id===sid)s=q});if(!s)return null;var st=null,a=el;for(;a&&!st;a=a.parentNode){var d=0;for(var p=a.previousSibling;p;p=p.previousSibling){if(p.nodeType!==8)continue;var t=p.data.trim();if(t==="/mw-slot")d++;else if(t.indexOf("mw-slot ")===0){if(d>0)d--;else if(t==="mw-slot "+sid){st=p;break}}}}if(!st)return null;var nodes=[],e=null,d2=0;for(var q=st.nextSibling;q;q=q.nextSibling){if(q.nodeType===8){var u=q.data.trim();if(u.indexOf("mw-slot ")===0)d2++;else if(u==="/mw-slot"){if(d2>0)d2--;else{e=q;break}}}nodes.push(q)}if(!e)return null;var P=st.parentNode,mine=[];nodes.forEach(function(n){if(n.nodeType!==1)return;var all=[n].concat([].slice.call(n.querySelectorAll("[data-mw-piece]")));all.forEach(function(k){var v=k.getAttribute("data-mw-piece");if(v&&v.split(".").slice(0,2).join(".")===sid&&!mine.some(function(m){return m.contains(k)}))mine.push(k)})});if(!mine.length)return null;var whole=[].every.call(P.children,function(k){return nodes.indexOf(k)>=0}),L,W;if(whole&&P.nodeType===1){var pr=P.getBoundingClientRect(),pc=getComputedStyle(P);L=pr.left+(parseFloat(pc.paddingLeft)||0)+(parseFloat(pc.borderLeftWidth)||0);W=pr.width-(parseFloat(pc.paddingLeft)||0)-(parseFloat(pc.paddingRight)||0)-(parseFloat(pc.borderLeftWidth)||0)-(parseFloat(pc.borderRightWidth)||0)}else{var lo=Infinity,hi=-Infinity;mine.forEach(function(m){var r=m.getBoundingClientRect();if(r.width){lo=Math.min(lo,r.left);hi=Math.max(hi,r.right)}});L=lo;W=hi-lo}if(!(W>20))return null;var n=0;mine.forEach(function(m){n=Math.max(n,(parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0)+1)});var init=[];for(var i=0;i<n;i++)init.push(null);var seen=mine.map(function(m){return{m:m,r:m.getBoundingClientRect(),i:parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0}}).filter(function(o){return o.r.width>0||o.r.height>0}).sort(function(x,y){return x.r.top-y.r.top||x.r.left-y.r.left});var bands=[];seen.forEach(function(o){var b=bands[bands.length-1];if(b&&o.r.top<b.bottom-2){b.items.push(o);b.bottom=Math.max(b.bottom,o.r.bottom)}else bands.push({items:[o],bottom:o.r.bottom})});var row=0;bands.forEach(function(b){row++;var end=0;b.items.sort(function(x,y){return x.r.left-y.r.left}).forEach(function(o){var c=Math.max(1,Math.min(12,Math.round((o.r.left-L)/W*12)+1)),w=Math.max(1,Math.round(o.r.width/W*12));if(c<=end)c=end+1;if(c>12){row++;c=1;end=0}w=Math.max(1,Math.min(w,13-c));end=c+w-1;init[o.i]=w>=12?{c:c,w:w,r:row,h:1,y:"center"}:{c:c,w:w,r:row,h:1,x:"start",y:"center"}})});var free=row;init.forEach(function(c,i){if(!c)init[i]={c:1,w:12,r:++free,h:1}});var g=document.createElement("div");g.setAttribute("data-mw-grid",sid);g.style.cssText="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:8px;row-gap:6px;min-width:0;box-sizing:border-box;"+(whole?"width:100%":"width:"+W+"px;flex:0 0 auto");P.insertBefore(g,st);mine.slice().sort(function(x,y){return(parseInt(x.getAttribute("data-mw-piece").split(".")[2],10)||0)-(parseInt(y.getAttribute("data-mw-piece").split(".")[2],10)||0)}).forEach(function(m){var c=init[parseInt(m.getAttribute("data-mw-piece").split(".")[2],10)||0];m.setAttribute("data-mw-cell","");if(c.x)m.setAttribute("data-mw-x",c.x);if(c.y)m.setAttribute("data-mw-y",c.y);["c","w","r","h"].forEach(function(k){m.style.setProperty("--mw-"+k,String(c[k]))});m.style.gridColumn=c.c+" / span "+c.w;m.style.gridRow=c.r+" / span "+c.h;m.style.justifySelf=c.x||"stretch";m.style.alignSelf=c.y||"stretch";m.style.margin="0";m.style.minWidth="0";g.appendChild(m)});nodes.forEach(function(k){if(k.parentNode===P)P.removeChild(k)});return init}function mwMakeOthers(el,own){var pid=el.getAttribute("data-mw-piece"),sid=pid.split(".").slice(0,2).join("."),sec=pid.split(".")[0],kind=el.getAttribute("data-mw-kind"),out={};if(own)out[sid]=own;if(innerWidth<=600)return out;mwSlots.forEach(function(q){if(q.id===sid||q.id.split(".")[0]!==sec||q.kinds.indexOf(kind)<0||document.querySelector('[data-mw-grid="'+q.id+'"]'))return;var first=null;[].some.call(document.querySelectorAll('[data-mw-piece^="'+q.id+'."]'),function(k){if(k.getAttribute("data-mw-piece").split(".").slice(0,2).join(".")===q.id&&!k.closest("[data-mw-grid]")){first=k;return true}});if(!first)return;var made=mwMakeGrid(first);if(made)out[q.id]=made});return out}function mwGridAt(x,y,kind,from){var best=null,area=Infinity;document.querySelectorAll("[data-mw-grid]").forEach(function(g){var geo=mwGridGeo(g);if(!geo||x<geo.r.left||x>geo.r.right||y<geo.r.top||y>geo.bottom)return;var gid=g.getAttribute("data-mw-grid"),s=null;mwSlots.forEach(function(q){if(q.id===gid)s=q});if(!s||(kind&&s.kinds.indexOf(kind)<0))return;if(from){var fid=from.getAttribute("data-mw-piece"),fs=fid.split(".")[0],gs=gid.split(".")[0],w=function(v){return v==="header"||v==="navigation"};if(fs!==gs&&!(w(fs)&&w(gs)))return;if(fid.split(".").slice(0,2).join(".")!==gid&&s.held.indexOf(kind)>=0)return}var a=geo.r.width*geo.r.height;if(a<area){area=a;best=geo}});return best}function mwSnap(geo,x,y,w,h,grab){w=Math.max(1,Math.min(geo.cols,w));h=Math.max(1,h);var gc=grab?grab[0]:Math.floor((w-1)/2),gr=grab?grab[1]:0;var c=mwNear(geo.xs,x)-gc,r=mwNear(geo.ys,y)-gr;c=Math.max(0,Math.min(geo.cols-w,c));r=Math.max(0,Math.min(geo.ys.length-1,r));return{c:c+1,w:w,r:r+1,h:h}}function mwClash(geo,cell,skip){var out=[];[].forEach.call(geo.g.children,function(k){if(k===skip||!k.hasAttribute("data-mw-cell"))return;var o=mwCellOf(k);if(o.c<cell.c+cell.w&&cell.c<o.c+o.w&&o.r<cell.r+cell.h&&cell.r<o.r+o.h)out.push(k)});return out}function mwFree(geo,x,y,skip){return !mwClash(geo,{c:mwNear(geo.xs,x)+1,w:1,r:mwNear(geo.ys,y)+1,h:1},skip).length}function mwFit(geo,x,y,cell,skip){var h=cell.h,w=cell.w;while(mwClash(geo,cell,skip).length&&(w>1||h>1)){if(h>1)h--;else w--;cell=mwSnap(geo,x,y,w,h,null)}return cell}function mwSpan(a,i,n){var last=a[Math.min(a.length-1,i+n-1)],extra=i+n-1>=a.length?(i+n-a.length)*44:0;return[a[Math.min(a.length-1,i)][0],last[1]+extra]}function mwGridHide(){if(mwGO){mwGO.box.remove();mwGO.hit.forEach(function(k){k.style.outline=""});mwGO=null}}function mwGridShow(geo,cell,skip,words){if(mwGO&&mwGO.g!==geo.g)mwGridHide();if(!mwGO){var b=document.createElement("div");b.id="mw-pv-grid";b.style.cssText="position:fixed;inset:0;z-index:2147483644;pointer-events:none";document.body.appendChild(b);mwGO={g:geo.g,box:b,hit:[]}}var b=mwGO.box;b.replaceChildren();geo.ys.forEach(function(ry,ri){geo.xs.forEach(function(cx){var d=document.createElement("div");d.style.cssText="position:fixed;box-sizing:border-box;border:1px dashed rgba(47,111,208,.55);background:rgba(47,111,208,"+(ri>=geo.real?".04":".08")+");left:"+cx[0]+"px;top:"+ry[0]+"px;width:"+(cx[1]-cx[0])+"px;height:"+(ry[1]-ry[0])+"px";b.appendChild(d)})});var hit=mwClash(geo,cell,skip);mwGO.hit.forEach(function(k){k.style.outline=""});hit.forEach(function(k){k.style.outline="3px solid #d35400"});mwGO.hit=hit;var X=mwSpan(geo.xs,cell.c-1,cell.w),Y=mwSpan(geo.ys,cell.r-1,cell.h),gh=document.createElement("div"),warn=hit.length>0,col=warn?"#d35400":"#2f6fd0";gh.textContent=warn?(hit.length===1?"1 piece goes to Waiting to be placed":hit.length+" pieces go to Waiting to be placed"):(words||"Drop here");gh.style.cssText="position:fixed;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:3px solid "+col+";border-radius:6px;background:"+(warn?"rgba(211,84,0,.28)":"rgba(47,111,208,.3)")+";color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;left:"+X[0]+"px;top:"+Y[0]+"px;width:"+(X[1]-X[0])+"px;height:"+(Y[1]-Y[0])+"px";b.appendChild(gh)}`,Js=`(function(){var pl=null,lit=null,marked=[];function sid(v){return v.split(".").slice(0,2).join(".")}function slotOf(v){var s=null;mwSlots.forEach(function(x){if(x.id===sid(v))s=x});return s}function heldIn(sec,k){return mwSlots.some(function(x){return x.id.split(".")[0]===sec&&x.held.indexOf(k)>=0})}function ok(s){return !!s&&s.kinds.indexOf(pl.kind)>=0&&!(pl.own&&heldIn(s.id.split(".")[0],pl.kind))}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function draw(){mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];var left=[];mwSlots.forEach(function(s){if(!ok(s))return;if(!s.empty){document.querySelectorAll("[data-mw-piece]").forEach(function(p){if(sid(p.getAttribute("data-mw-piece"))===s.id){p.style.outline="2px dashed #2f6fd0";marked.push(p)}});return}var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(left.length){var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px;cursor:pointer";t.appendChild(b)});document.body.appendChild(t)}}function piece(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&ok(slotOf(t.getAttribute("data-mw-piece")))?t:null}function gridAt(x,y){var geo=mwGridAt(x,y,pl.kind,null);if(!geo||!ok(slotOf(geo.g.getAttribute("data-mw-grid")+".0")))return null;var cell=mwSnap(geo,x,y,Math.max(1,Math.round(geo.cols/2)),1,null);if(mwFree(geo,x,y,null))cell=mwFit(geo,x,y,cell,null);return{geo:geo,cell:cell}}function at(x,y){if(lit){lit.style.outline="2px dashed #2f6fd0";lit=null}var t=piece(x,y);if(mwInGrid(t))t=null;if(t){mwGridHide();mwTrayAt(-1,-1);t.style.outline="3px solid #2f6fd0";lit=t;return{to:t.getAttribute("data-mw-piece"),where:zone(t,x,y)}}var gr=gridAt(x,y);if(gr){mwTrayAt(-1,-1);mwGridShow(gr.geo,gr.cell,null);return{grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell}}mwGridHide();var s=mwTrayAt(x,y);return s?{toSlot:s}:null}function end(){mwGridHide();mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];lit=null;pl=null;document.documentElement.style.cursor=""}function drop(x,y){var a=at(x,y);end();parent.postMessage({mwAdd:a},"*")}var st;addEventListener("scroll",function(){if(!pl)return;clearTimeout(st);st=setTimeout(draw,80)},true);addEventListener("message",function(e){if(e.source!==parent||!e.data)return;var d=e.data;if(d.mwPlace){pl={kind:String(d.mwPlace.kind),own:!!d.mwPlace.own};document.documentElement.style.cursor="copy";draw()}else if(d.mwPlaceEnd){end()}else if(pl&&d.mwPlaceAt){var y=d.mwPlaceAt.y;if(y<48)scrollBy(0,-24);else if(y>innerHeight-48)scrollBy(0,24);at(d.mwPlaceAt.x,y)}else if(pl&&d.mwPlaceDrop){drop(d.mwPlaceDrop.x,d.mwPlaceDrop.y)}});addEventListener("pointermove",function(e){if(pl&&e.pointerType==="mouse")at(e.clientX,e.clientY)},true);addEventListener("pointerdown",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("click",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation();drop(e.clientX,e.clientY)},true);addEventListener("keydown",function(e){if(pl&&e.key==="Escape"){end();parent.postMessage({mwAdd:null},"*")}},true);})();`,Ff=".mw-pv-pick{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}.mw-pv-picked{outline:3px solid #ff2e88!important;outline-offset:2px!important}",Hu=t=>`var cur=null;function alpha(c){if(c==="transparent")return 0;var i=c.indexOf("/");if(i>=0)return parseFloat(c.slice(i+1));if(c.indexOf("rgba(")===0)return parseFloat(c.slice(5,-1).split(",")[3]);return 1}function behind(x){var l=[];for(;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x).backgroundColor,a=alpha(c);if(a>0)l.push(c);if(a>=1)return l}l.push("rgb(255, 255, 255)");return l}function at(t){while(t&&t.nodeType===1&&!t.hasAttribute("data-mw-el"))t=t.parentElement;return t&&t.nodeType===1?t:null}function show(a){document.querySelectorAll(".mw-pv-picked").forEach(function(x){x.classList.remove("mw-pv-picked")});if(a)document.querySelectorAll("[data-mw-el]").forEach(function(x){if(x.getAttribute("data-mw-el")===a)x.classList.add("mw-pv-picked")})}addEventListener("load",function(){show(${JSON.stringify(t)})});var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#c2185b;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});var KN=${JSON.stringify(he).replace(/</g,"\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor,width:Math.round(el.getBoundingClientRect().width),pic:el.tagName==="IMG"||el.querySelector("img")||cs.backgroundImage.indexOf("url(")>=0?1:0};var up=at(el.parentElement);if(up){var pa=up.getAttribute("data-mw-el");var kids=[];for(var c=up.firstElementChild;c;c=c.nextElementSibling){var ca=c.getAttribute("data-mw-el");if(ca&&ca.indexOf(pa+".")===0&&ca.slice(pa.length+1).indexOf(".")<0)kids.push(Number(ca.slice(pa.length+1)))}var me=chain[0].a.indexOf(pa+".")===0?Number(chain[0].a.slice(pa.length+1)):NaN;if(me===me){chain[0].kids=kids;chain[0].me=me}}var pc=el.closest("[data-mw-piece]");show(chain[0].a);parent.postMessage({mwPick:{chain:chain,piece:pc?pc.getAttribute("data-mw-piece"):null}},"*")},true);addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("message",function(e){if(e.source===parent&&e.data&&"mwSelect" in e.data)show(e.data.mwSelect)});`;function Vu(t,e,o="",n=[],r=null){let i=o==="move",s=`<style>${Ff}</style>`,a=Af+(i?_f+Pf:o==="handles"?Nu:o==="edit"?Nu+s:o==="pick"?s:""),l=i?wr(e).replace("<\/script>",`${Ks(n)}${Zs}${Js}${If}${zf}<\/script>`):o==="handles"?wr(e).replace("<\/script>",`${Ks(n)}${Zs}${Js}${Du}<\/script>`):o==="edit"?wr(e).replace("<\/script>",`${Ks(n)}${Zs}${Js}${Hu(r)}${Du}<\/script>`):o==="pick"?wr(e).replace("<\/script>",`${Hu(r)}<\/script>`):wr(e);return t.replace("</head>",`${a}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${l}</body>`)}async function vr(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function ju(){try{return!!(await vr("/api/me")).user}catch{return!1}}var Wu=()=>vr("/api/skins"),qu=t=>vr(`/api/skins/${encodeURIComponent(t)}`),Uu=(t,e,o)=>vr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Yu(e)})}),Gu=t=>vr(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Qs(t){return!!t.images.background?.startsWith("blob:")}function Yu(t){if(!Qs(t))return t;let e=structuredClone(t);return delete e.images.background,e}var ta="musewith-preview-draft";function Xu(){try{let t=JSON.parse(localStorage.getItem(ta)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function yr(t){try{localStorage.setItem(ta,JSON.stringify({...t,spec:Yu(t.spec)}))}catch{}}function $i(){try{localStorage.removeItem(ta)}catch{}}var Jo=matchMedia(Xs),Bf="/skin-builder/preview/pack/",ea=new Map;function $n(t){return ea.has(t)||ea.set(t,fetch(Bf+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),ea.get(t)}var H={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,move:!1,picked:null},so=new Map,Ti=[];function Nf(t){let e={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return t=t.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),t.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>e[i]??i).join("")}${n}`)}var J=t=>document.getElementById(t),St=()=>(so.has(H.spec)||so.set(H.spec,structuredClone((Ti.find(t=>t.id===H.spec)??Ti[0]).spec)),so.get(H.spec));addEventListener("message",t=>{let e=J("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(H.scroll=t.data.mwScroll);let o=t.data?.mwMove;if(o&&typeof o.id=="string"&&typeof o.x=="number"&&typeof o.y=="number"){let c=St();(c.tokens.positions??={})[o.id]={x:Math.min(1,Math.max(0,o.x)),y:Math.min(1,Math.max(0,o.y))},ko?.(),Ft()}let n=t.data?.mwPiece;n&&typeof n.id=="string"&&(gp(n)&&ko?.(),Ft());let r=t.data?.mwGrid;r&&typeof r.id=="string"&&typeof r.grid=="string"&&(Wf(r.id,r.grid,r.cell,r.init)&&ko?.(),Ft()),t.data?.mwRedraw&&Ft();let i=t.data?.mwRemove;i&&typeof i.id=="string"&&(Uf(i.id)&&(H.picked=null,ko?.()),Ft());let s=t.data?.mwGridSize;if(s&&typeof s.id=="string"&&(qf(s.id,Number(s.w),Number(s.h))&&ko?.(),Ft()),Ge&&"mwAdd"in(t.data??{})){let c=t.data.mwAdd,{entry:d,held:p}=Ge;_e(!1),c&&hp(d,c,p)&&ko?.(),Ft()}t.data?.mwUnpick&&H.picked&&(H.picked=null,Pi?.());let a=t.data?.mwPick;if(!H.move&&Array.isArray(a?.chain)&&a.chain.length&&typeof a.chain[0].a=="string"&&(H.picked=Jf(a.chain,typeof a.piece=="string"&&/^\w+\.\w+\.\d+$/.test(a.piece)?a.piece:void 0),cp?.()),typeof t.data?.mwFound=="number"&&Co){let c=t.data.mwFound===0?Co.pages.shift():void 0;c?(H.page=c,H.scroll=null,Ft()):Co=null}let l=t.data?.mwGo;(l==="index"||l==="forum"||l==="topic"||l==="profile"||l==="members")&&(H.page=l,H.scroll=null,Ft())});var kt={id:"",spec:null,list:[],max:25,member:!1},Ue=t=>J("pv-save-status").textContent=t,Df=60,Ri=new Map;function ca(){let t=Ri.get(H.spec);return t||Ri.set(H.spec,t={undo:[],redo:[],last:JSON.stringify(St()),at:0}),t}function lp(){let t=ca(),e=JSON.stringify(St());if(e===t.last)return;let o=Date.now();(o-t.at>700||!t.undo.length)&&(t.undo.push(t.last),t.undo.length>Df&&t.undo.shift()),t.at=o,t.last=e,t.redo=[],Sr()}function Hf(){Ri.delete(H.spec),Sr()}function Ai(t){let e=ca(),o=t?e.undo:e.redo,n=t?e.redo:e.undo,r=o.pop();r!==void 0&&(n.push(JSON.stringify(St())),so.set(H.spec,JSON.parse(r)),e.last=r,e.at=0,H.picked=null,yr({base:H.spec,...kt.id?{savedId:kt.id}:{},name:J("pv-name").value,spec:St()}),Pi?.(),Sr(),Ft())}function Sr(){let t=Ri.get(H.spec);J("pv-undo").disabled=!t?.undo.length,J("pv-redo").disabled=!t?.redo.length}var Ku;function oe(){lp(),clearTimeout(Ku),Ku=setTimeout(()=>yr({base:H.spec,...kt.id?{savedId:kt.id}:{},name:J("pv-name").value,spec:St()}),400)}var oa=()=>{};function Oi(){if(J("pv-back").textContent=kt.id?"Back to saved":"Start over",J("pv-login").hidden=kt.member,J("pv-save-tools").hidden=!kt.member,!kt.member)return;J("pv-save").textContent=kt.id?"Save changes":"Save",J("pv-save-new").hidden=!kt.id,J("pv-delete").hidden=!kt.id;let t=J("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:kt.list.length?`Your saved skins (${kt.list.length} of ${kt.max})`:"No saved skins yet"}),...kt.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=kt.id,t.disabled=!kt.list.length}async function ra(){let t=await Wu();kt.list=t.skins,kt.max=t.max}function ia(t){for(let e of Vt){let o=t.parts[e],n=ze.find(i=>i.id===o.part),r=n?.slots??{};n&&Ws(n,o);for(let i of["slots","layout","pieces","grid"]){let s=o[i];if(s){for(let a of Object.keys(s))a in r||delete s[a];Object.keys(s).length||delete o[i]}}}return t}async function Zu(t,e){Ue("Opening\u2026");try{let o=await qu(t);kt.id=o.id,kt.spec=structuredClone(o.spec),so.set(H.spec,ia(o.spec)),Hf(),J("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),$i(),Ue(`Opened ${o.name}.`)}catch(o){Ue(o.message)}Oi(),e(),Ft()}async function Ju(t){let e=J("pv-name"),o=e.value.trim()||St().board.name;e.value=o;let n=St();Ue("Saving\u2026");try{let r=await Uu(o,n,t?void 0:kt.id||void 0);kt.id=r.id,kt.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await ra(),$i(),Ue(`Saved ${r.name}.${Qs(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){Ue(r.message)}Oi()}var Co=null;function Qu(){Co&&J("pv-frame").contentWindow?.postMessage({mwFind:{hex:Co.hex,kind:Co.kind}},"*")}var ko,cp,dp=new Map,Cr=12,xr={link:"Your own link",fact:"Your own fact",text:"Your own words"},Ge=null,io=!1,tp=0,_i=[],up,An=()=>J("pv-frame").contentWindow;function Vf(t){let e=St().parts[t],o=Object.entries(ze.find(a=>a.id===e.part)?.slots??{}),n=o.filter(([a,l])=>(e.slots?.[a]??l.default).length<Cr),r=new Set(o.flatMap(([a,l])=>[...e.slots?.[a]??l.default,...(e.grid?.[a]?.held??[]).map(c=>c.entry)].filter(c=>typeof c=="string"))),i=[...new Set(n.flatMap(([,a])=>a.kinds))],s=wo;return{own:i.filter(a=>!s.includes(a)&&!r.has(a)),custom:s.filter(a=>i.includes(a))}}function jf(t){if(typeof t=="string")return he[t]??t;let e=t;return e.label?`${xr[e.kind]}: ${e.label}`:e.text?`${xr[e.kind]}: ${e.text.slice(0,24)}`:xr[e.kind]}var So=(t,e)=>ze.find(o=>o.id===St().parts[t].part)?.slots?.[e];function sa(t,e){let o=St().parts[t];return Object.entries(ze.find(n=>n.id===o.part)?.slots??{}).some(([n,r])=>(o.slots?.[n]??r.default).includes(e)||(o.grid?.[n]?.held??[]).some(i=>i.entry===e))}var zi=t=>!!t&&typeof t=="object"&&["c","w","r","h"].every(e=>Number.isInteger(t[e]));function Qo(t,e){let o=St().parts[t],n=So(t,e),r=n&&je(n,o.grid?.[e]);if(!n||!r)return null;let i=o.slots?.[e]??n.default;return{st:kn(r,i,o.grid?.[e]),cols:oo(r,i,o.grid?.[e]).cols}}function Wf(t,e,o,n){if(!zi(o))return!1;let[r,i,s]=t.split("."),[a,l]=e.split(".");if(!r||!i||!a||!l||!Vt.includes(a))return!1;if(Array.isArray(n)){let B=St().parts[a],Y=So(a,l),G=Y?B.slots?.[l]??Y.default:[];Y&&!Y.grid&&!B.grid?.[l]&&n.length===G.length&&n.every(ot=>ot===null||zi(ot))&&(fe(B,l,{list:G.slice(),cells:[],held:[]}),B.grid[l].cells=n)}let c=Qo(a,l);if(!c)return!1;let d=St().parts[a];if(r===a&&i===l){let B=Number(s);return c.st.list[B]?(fe(d,l,Cn(c.st,B,o,c.cols)),oe(),!0):!1}let p=St().parts[r],u=So(r,i),m=u?(p.slots?.[i]??u.default)[Number(s)]:void 0;if(m===void 0)return!1;let b=structuredClone(St().parts);if(!gp({id:t,toSlot:e}))return!1;let M=Qo(a,l),y=JSON.stringify(m),L=M?M.st.list.map(B=>JSON.stringify(B)).lastIndexOf(y):-1;return!M||L<0?(St().parts=b,!1):(fe(d,l,Cn(M.st,L,o,M.cols)),oe(),!0)}function qf(t,e,o){let[n,r,i]=t.split(".");if(!n||!r||!Vt.includes(n))return!1;let s=Qo(n,r),a=Number(i);if(!s||!s.st.list[a])return!1;let l=ur(s.st,a,e,o,s.cols);return l===s.st?!1:(fe(St().parts[n],r,l),oe(),!0)}function Uf(t){let[e,o,n]=t.split(".");if(!e||!o||!Vt.includes(e))return!1;let r=Number(n),i=Qo(e,o),s=St().parts[e];if(i){if(!i.st.list[r])return!1;fe(s,o,dr(i.st,r))}else{let a=So(e,o);if(!a)return!1;let l=ye(s.slots?.[o]??a.default,s.layout?.[o]),c=no(l,r);if(!c)return!1;We(s,o,l.map((d,p)=>p===c[0]?{...d,items:d.items.filter((u,m)=>m!==c[1])}:d),a.default)}return oe(),!0}function pp(t){let[e,o,n]=t.split(".");if(!e||!o||!Vt.includes(e))return[];let r=So(e,o),i=St().parts[e],s=r?(i.slots?.[o]??r.default)[Number(n)]:void 0;return typeof s!="string"?[]:(cd[s]??[]).filter(a=>r.kinds.includes(a)&&!sa(e,a))}function Gf(t){let e=pp(t);if(!e.length)return!1;let[o,n,r]=t.split("."),i=Number(r),s=St().parts[o],a=So(o,n),l=Qo(o,n);if(l){let c=l.st.cells[i];if(!c||l.st.list.length-1+e.length>Cr)return!1;let d=dr(l.st,i),p=e.length,u=Math.max(0,...l.st.cells.map(m=>m.r+m.h-1));e.forEach((m,b)=>{let M=Math.floor(c.w/p),y=c.w>=p?{c:c.c+b*M,w:b===p-1?c.w-M*(p-1):M,r:c.r,h:c.h,x:"start",y:"center"}:{c:c.c,w:c.w,r:b===0?c.r:u+b,h:b===0?c.h:1,x:"start",y:"center"};d=Uo(d,m,y,l.cols)}),fe(s,n,d)}else{let c=s.slots?.[n]??a.default;if(c.length-1+e.length>Cr)return!1;let d=ye(c,s.layout?.[n]),p=no(d,i);if(!p)return!1;We(s,n,d.map((u,m)=>m===p[0]?{...u,items:[...u.items.slice(0,p[1]),...e.map(b=>({entry:b})),...u.items.slice(p[1]+1)]}:u),a.default)}return oe(),!0}function hp(t,e,o){if(o){let b=St().parts[o.section],M=So(o.section,o.slot),y=M&&je(M,b.grid?.[o.slot]);if(!M||!y)return!1;let L=kn(y,b.slots?.[o.slot]??M.default,b.grid?.[o.slot]);if(!L.held[o.h]||JSON.stringify(L.held[o.h].entry)!==JSON.stringify(t))return!1;if(typeof e.grid=="string"&&e.grid===`${o.section}.${o.slot}`&&zi(e.cell))return fe(b,o.slot,Sn(L,o.h,e.cell,oo(y,L.list,b.grid?.[o.slot]).cols)),oe(),!0;let B=structuredClone(b);return fe(b,o.slot,wi(L,o.h)),hp(t,e)?!0:(St().parts[o.section]=B,!1)}if(typeof e.grid=="string"&&zi(e.cell)){let[b,M]=e.grid.split(".");if(!b||!M||!Vt.includes(b))return!1;let y=St().parts[b],L=So(b,M),B=L&&je(L,y.grid?.[M]);if(!L||!B||!L.kinds.includes(ro(t))||typeof t=="string"&&sa(b,t))return!1;let Y=kn(B,y.slots?.[M]??L.default,y.grid?.[M]);if(Y.list.length>=Cr)return!1;let G={...e.cell,x:e.cell.x??"start",y:e.cell.y??"center"};return fe(y,M,Uo(Y,t,G,oo(B,Y.list,y.grid?.[M]).cols)),oe(),!0}let n=typeof e.to=="string"?e.to:typeof e.toSlot=="string"?e.toSlot:"",[r,i,s]=n.split(".");if(!r||!i||!Vt.includes(r))return!1;let a=St().parts[r],c=(ze.find(b=>b.id===a.part)?.slots??{})[i],d=ro(t);if(!c||!c.kinds.includes(d)||typeof t=="string"&&sa(r,t))return!1;let p=a.slots?.[i]??c.default;if(p.length>=Cr)return!1;let u=[...ye(p,a.layout?.[i]),{items:[{entry:t}]}],m=e.where;if(typeof e.to=="string"&&(m==="before"||m==="after"||m==="above"||m==="below")){let b=no(u,Number(s));b&&(u=Hs(u,u.length-1,0,b[0],b[1],m))}return We(a,i,u,c.default),oe(),!0}function na(t,e,o){_e(!0),Ge={entry:t,chip:e,...o?{held:o}:{}},e?.setAttribute("aria-pressed","true"),An()?.postMessage({mwPlace:{kind:ro(t),own:typeof t=="string"&&!o}},"*"),kr("Now click or tap where it goes in the preview. Spots that take it are outlined. Press Escape or tap the piece again to stop.")}function _e(t){Ge&&(Ge.chip?.setAttribute("aria-pressed","false"),Ge=null,t&&An()?.postMessage({mwPlaceEnd:!0},"*"),kr())}function kr(t){let e=document.querySelector("#pv-drawer .pv-drawer-note");e&&(e.textContent=t??"Drag a piece onto the page, or tap it and then tap where it goes. Spots that take it light up.")}function ep(t,e){let o=J("pv-frame"),n=J("pv-fit").getBoundingClientRect();if(t<n.left||t>n.right||e<n.top||e>n.bottom)return null;let r=o.getBoundingClientRect(),i=r.width/(o.offsetWidth||1);return{x:(t-r.left)/i,y:(e-r.top)/i}}function op(t,e,o,n){t.addEventListener("pointerdown",r=>{if(r.button!==0)return;let i=r.clientX,s=r.clientY,a=null,l=null;t.setPointerCapture(r.pointerId);let c=p=>{if(!a){if(Math.abs(p.clientX-i)<6&&Math.abs(p.clientY-s)<6||(l=e(),!l))return;_e(!0),a=document.createElement("div"),a.className="pv-ghost",a.textContent=t.textContent,document.body.append(a),An()?.postMessage({mwPlace:{kind:ro(l),own:typeof l=="string"&&!n}},"*"),Ge={entry:l,chip:null,...n?{held:n}:{}}}a.style.left=`${p.clientX}px`,a.style.top=`${p.clientY}px`;let u=ep(p.clientX,p.clientY);u&&An()?.postMessage({mwPlaceAt:u},"*")},d=p=>{if(t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",d),t.removeEventListener("pointercancel",d),!a){p.type==="pointerup"&&o();return}a.remove();let u=p.type==="pointerup"?ep(p.clientX,p.clientY):null;u?An()?.postMessage({mwPlaceDrop:u},"*"):_e(!0)};t.addEventListener("pointermove",c),t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)}),t.addEventListener("keydown",r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),o())})}function da(){let t=J("pv-drawer");t.hidden=!io;let e=J("pv-add");if(e.setAttribute("aria-pressed",String(io)),e.textContent=io?"Close pieces":"Add pieces",!io)return;t.replaceChildren();let o=document.createElement("button");o.type="button",o.className="pv-btn tune-small pv-drawer-close",o.textContent="Close",o.setAttribute("aria-label","Close the pieces drawer"),o.addEventListener("click",()=>{io=!1,_e(!0),da(),e.focus()}),t.append(o);let n=document.createElement("p");if(n.className="small pv-drawer-note",t.append(n),H.width==="phone"||Jo.matches){n.textContent="Switch to Desktop or Tablet to add pieces. Phones get the look settings.";return}kr();let r=document.createElement("div");r.className="pv-drawer-form",r.hidden=!0;let i=!1,s=c=>{let d=document.createElement("div");d.className="pv-drawer-group",d.setAttribute("role","group"),d.setAttribute("aria-label",c);let p=document.createElement("h3");return p.textContent=c,d.append(p),t.append(d),d},a=(c,d,p)=>{let u=document.createElement("button");return u.type="button",u.className=`pv-chip ${p}`,u.textContent=d,u.setAttribute("aria-pressed","false"),c.append(u),u};for(let c of _i){let d=St().parts[c];for(let[p,u]of Object.entries(ze.find(m=>m.id===d.part)?.slots??{})){let m=Qo(c,p);if(!m?.st.held.length)continue;i=!0;let b=s(`Waiting to be placed: ${Ei[c]}`);b.classList.add("pv-drawer-held"),m.st.held.forEach((M,y)=>{let L=jf(M.entry),B={section:c,slot:p,h:y},Y=a(b,L,"pv-chip-own");if(op(Y,()=>M.entry,()=>Ge?.chip===Y?_e(!0):na(M.entry,Y,B),B),M.spot){let G=document.createElement("button");G.type="button",G.className="pv-chip pv-chip-back",G.textContent=`Put it where ${M.by?he[M.by]??M.by:"the other piece"} was`,G.setAttribute("aria-label",`Put ${L} where ${G.textContent.slice(14)}`),G.addEventListener("click",()=>{let ot=Qo(c,p);ot?.st.held[y]&&(fe(St().parts[c],p,Sn(ot.st,y,M.spot,ot.cols)),oe(),ko?.(),Ft())}),b.append(G)}})}}let l=new Set;for(let c of _i){let{own:d,custom:p}=Vf(c);for(let m of p)l.add(m);if(!d.length)continue;if(i=!0,!t.querySelector(".pv-drawer-spares")){let m=document.createElement("p");m.className="small pv-drawer-spares",m.innerHTML="<strong>Template pieces.</strong> Pieces this layout comes with that aren't on the page now. Take one out and it shows here, ready to add back.",t.append(m)}let u=s(`Template pieces: ${Ei[c]}`);for(let m of d){let b=a(u,he[m]??m,"pv-chip-own");op(b,()=>m,()=>Ge?.chip===b?_e(!0):na(m,b))}}if(l.size){i=!0;let c=s("Your own pieces");for(let d of wo){if(!l.has(d))continue;let p=a(c,`${xr[d]}\u2026`,"pv-chip-mine");p.addEventListener("click",()=>{_e(!0),kr(`${xr[d]}: fill this in, then click or tap where it goes in the preview.`),queueMicrotask(()=>r.querySelector("input, textarea")?.focus()),up?.(r,d,u=>{r.hidden=!0,r.replaceChildren(),na(u,p)},()=>{r.hidden=!0,r.replaceChildren(),kr()})})}}t.append(r),i||(n.textContent="Every piece the components on this page can take is already in place. Try another page, or take a piece out in the panel.")}var Yf={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Xf={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function mp(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,r]=e.split("/");return r==="wrapper"?Kf[n.split(".")[0]]??"Page":Yf[r]??"Page"}let o=dp.get(e);return o?he[o]??"Piece":"Piece"}var Kf={header:"Header",navigation:"Menu"};function np(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${mp(t.a)}: ${Xf[t.tag]??"box"}${o?` "${o}"`:""}`}function fp(t){let e=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var aa=t=>{let e=fp(t);return e&&e.alpha>0?e.hex:""};function Zf(t){if(!Array.isArray(t))return"";let e=t.map(n=>fp(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=co(o,e[n].hex,Math.min(1,e[n].alpha));return o}function rp(t,e){let o=aa(String(t.fg??"")),n=Zf(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function Jf(t,e){let o=t[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:np(o),parents:t.slice(1).map(i=>({address:i.a,name:np(i),seen:rp(i,o.theme)})),seen:rp(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:aa(String(n.color??"")),background:aa(String(n.background??"")),width:r("width"),pic:n.pic===1},...Array.isArray(o.kids)&&typeof o.me=="number"?{kids:o.kids.filter(i=>Number.isInteger(i)),me:o.me}:{},phone:H.width==="phone",...e?{piece:e}:{}}}var ze=[];function gp(t){let[e,o,n]=t.id.split("."),r=St();if(!e||!o||!Vt.includes(e))return!1;let i=r.parts[e],s=ze.find(u=>u.id===i.part)?.slots?.[o]?.default;if(!s)return!1;let a=i.slots?.[o]??s,l=ye(a,i.layout?.[o]),c=no(l,Number(n));if(!c)return!1;let d=u=>{let m=ze.find(L=>L.id===i.part)?.slots?.[u],b=l[c[0]].items[c[1]].entry,M=typeof b=="string"?b:b.kind;if(!m||!m.kinds.includes(M))return null;let y=i.slots?.[u]??m.default;return typeof b=="string"&&y.some(L=>L===M)?null:m},p=(u,m,b)=>{let M=["header","navigation"];if(!M.includes(e)||!M.includes(u)||u===e)return!1;let y=r.parts[u],L=ze.find(ot=>ot.id===y.part)?.slots?.[m],B=l[c[0]].items[c[1]].entry,Y=typeof B=="string"?B:B.kind;if(!L||!L.kinds.includes(Y))return!1;let G=y.slots?.[m]??L.default;return typeof B=="string"&&G.some(ot=>ot===Y)?!1:(Vs(i,o,s,Number(n),y,m,L.default,b),oe(),!0)};if(typeof t.toSlot=="string"){let[u,m]=t.toSlot.split(".");if(u&&m&&u!==e)return p(u,m);let b=u===e&&m&&m!==o?d(m):null;return b?(pr(i,o,s,Number(n),m,b.default),oe(),!0):!1}if(typeof t.to=="string"&&["before","after","above","below"].includes(t.where)){let[u,m,b]=t.to.split(".");if(u&&m&&u!==e)return p(u,m,{index:Number(b),where:t.where});if(u===e&&m&&m!==o){let y=d(m);return y?(pr(i,o,s,Number(n),m,y.default,{index:Number(b),where:t.where}),oe(),!0):!1}let M=u===e&&m===o?no(l,Number(b)):null;if(!M)return!1;l=Hs(l,c[0],c[1],M[0],M[1],t.where)}else if(t.side==="start"||t.side==="center"||t.side==="end"){l=l.map(b=>({...b,items:b.items.slice()}));let u=l[c[0]],[m]=u.items.splice(c[1],1);delete m.nudge,u.items.length?l.splice(c[0]+(c[1]===0?0:1),0,{align:t.side,items:[m]}):l[c[0]]={align:t.side,items:[m]}}else if(t.move==="up"||t.move==="down"||t.move==="left"||t.move==="right")l=Go(l,c[0],c[1],t.move);else if(typeof t.dx=="number"&&typeof t.dy=="number"){let u=l[c[0]].items[c[1]],m=u.nudge??[0,0];u.nudge=[Math.max(-te,Math.min(te,Math.round(m[0]+t.dx))),Math.max(-te,Math.min(te,Math.round(m[1]+t.dy)))]}else return!1;return We(i,o,l,s),oe(),!0}var ip=0,la={},Pi=null;async function Ft(){let t=++ip,e=J("pv-status");e.textContent="Loading\u2026";try{let o=St();ca(),Sr();let[n,r]=await Promise.all([$n("base.json"),$n(`pages/${H.page}.json`)]),i=Object.values(o.parts).map(G=>G.part),s={};await Promise.all(i.map(async G=>s[G]=await $n(`parts/${G}.json`)));for(let G of Object.values(s))for(let ot of Object.values(G.manifest.slots??{}))for(let[gt,Lt]of Object.entries(ot.blocks))Lt&&dp.set(Lt,gt);if(t!==ip)return;let a={};for(let G of Vt){let ot=s[o.parts[G].part];Object.assign(a,pu(ot.manifest,o.parts[G],gt=>ot.blocks[gt]?.fields))}hu(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(la)&&(la=a,Pi?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;H.theme==="dark"&&!d&&(H.theme="light"),H.theme==="light"&&!c&&(H.theme="dark");for(let G of document.querySelectorAll("[data-theme-pick]")){let ot=G.dataset.themePick;G.hidden=ot==="dark"?!d:!c}let p=H.move&&H.width!=="phone",u=!p,m=!p&&H.width!=="phone"&&!Jo.matches,b=yu(o,{base:n,page:r,parts:s},H.page,{theme:H.theme,markPieces:p||m||u,inspect:u}).html,M=H.viewer==="member"?Nf(b):b,y=J("pv-frame"),L=[];if(p||m)for(let G of Vt){let ot=o.parts[G];for(let[gt,Lt]of Object.entries(ze.find(Z=>Z.id===ot.part)?.slots??{})){let Z=ot.slots?.[gt]??Lt.default,ut=(ot.grid?.[gt]?.held??[]).map(et=>et.entry);L.push({id:`${G}.${gt}`,label:Lt.label,kinds:Lt.kinds,empty:!Z.length,held:[...Z,...ut].filter(et=>typeof et=="string")})}}_i=Vt.filter(G=>M.includes(`data-mw-piece="${G}.`)||M.includes(`data-mw-slot="${G}.`)),_e(!1);let B=_i.reduce((G,ot)=>G+Object.values(o.parts[ot].grid??{}).reduce((gt,Lt)=>gt+(Lt.held?.length??0),0),0);B>tp&&(p||m)&&(io=!0),tp=B,da(),y.srcdoc=Vu(Su(Cu(M).html),H.scroll,p?"move":m?"edit":"pick",L,H.picked?.address??null),J("pv-style-note").hidden=p;let Y=J("pv-move-note");Y.hidden=!H.move,Y.textContent=H.width==="phone"?"Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place.":M.includes("data-mw-move")||M.includes("data-mw-piece")?"Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too.":"Nothing on this page can move yet. Try the Hero image header on the Index.",Mi(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===H.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===H.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===H.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===H.width));J("pv-move").setAttribute("aria-pressed",String(H.move))}var sp={desktop:1280,tablet:768,phone:375};function Mi(){let t=J("pv-fit"),e=J("pv-frame"),o=J("pv-zoom"),n=t.parentElement,r=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),i=Math.max(200,n.clientWidth-r),s=H.width==="desktop"?Math.max(i,sp.desktop):sp[H.width],a=i<s,l=a&&!H.zoom?i/s:1,c=Math.round(innerHeight*(Jo.matches?.42:.8));e.style.width=`${s}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(i,s*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&H.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(H.zoom)),o.textContent=H.zoom?"Fit to screen":"Zoom in"}var ap,Qf=()=>{clearTimeout(ap),ap=setTimeout(()=>{Ft()},180)};async function t0(){let[t,e,o]=await Promise.all([$n("specs.json"),$n("parts.json"),$n("fonts.json")]);ze=e,Ti=t,J("pv-frame").addEventListener("load",Qu);let n=J("pv-spec");for(let y of t)n.append(Object.assign(document.createElement("option"),{value:y.id,textContent:y.name}));t.length===1&&(n.hidden=!0,n.previousElementSibling?.removeAttribute("for"),Object.assign(J("pv-base"),{hidden:!1,textContent:t[0].name})),H.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(H.theme="dark");let r=Bu(J("pv-tune"),{parts:e,fonts:o.groups,spec:St,theme:()=>{let y=St().tokens.themes;return y[H.theme]||(H.theme=y.light?"light":"dark"),H.theme},change(y,L){Co=null,y(St()),L?r.redraw():r.refresh(),Qf(),oe()},fieldRoles:()=>la,picked:()=>H.picked,splitParts:y=>pp(y).map(L=>he[L]),splitPiece:y=>{Gf(y)&&(H.picked=null,J("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),Ft(),r.redraw())},pick(y){if(!y){H.picked=null,J("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),r.redraw();return}let L=H.picked;if(L?.address===y){r.redraw();return}let B=L?L.parents.findIndex(Y=>Y.address===y):-1;if(L&&B>=0)H.picked={address:y,name:L.parents[B].name,parents:L.parents.slice(B+1),now:{...L.now,padX:0,padY:0,radius:0,color:"",background:""},seen:L.parents[B].seen,phone:L.phone};else if(H.picked={address:y,name:mp(y),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:H.width==="phone"},H.move){H.move=!1,r.redraw(),Ft();return}J("pv-frame").contentWindow?.postMessage({mwSelect:y},"*"),r.redraw()},showColor(y,L){Co={hex:y,kind:L,pages:["index","topic","profile","forum","members"].filter(B=>B!==H.page)},Qu()},showPage(y){H.page!==y&&(H.page=y,H.scroll=null,Ft())},reset(){oa()}});Pi=()=>r.redraw(),oa=()=>{kt.spec?so.set(H.spec,structuredClone(kt.spec)):so.delete(H.spec),lp(),$i(),r.redraw(),Ft()},J("pv-back").addEventListener("click",()=>oa()),ko=()=>{r.redraw(),oe()},up=r.customPiece,J("pv-add").addEventListener("click",()=>{io=!io,io&&H.move&&(H.move=!1,Ft()),_e(!0),da()}),addEventListener("keydown",y=>{y.key==="Escape"&&(Ge?_e(!0):H.picked&&!y.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(H.picked=null,An()?.postMessage({mwSelect:null},"*"),r.redraw()))});let i=()=>r.redraw();kt.member=await ju();let s=new URLSearchParams(location.search).get("skin"),a=Xu();if(kt.member){await ra().catch(()=>{});let y=s??a?.savedId;y&&kt.list.some(L=>L.id===y)&&(await Zu(y,i),a&&a.savedId===y&&(so.set(H.spec,ia(a.spec)),J("pv-name").value=a.name,yr(a),Ue("Your unsaved changes are back. Press Save changes to keep them.")))}!kt.id&&a&&!a.savedId&&Ti.some(y=>y.id===a.base)&&(H.spec=a.base,n.value=a.base,so.set(H.spec,ia(a.spec)),J("pv-name").value=a.name,yr(a),Ue(kt.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Oi(),J("pv-name").addEventListener("input",oe),J("pv-save").addEventListener("click",()=>{Ju(!1)}),J("pv-save-new").addEventListener("click",()=>{Ju(!0)}),J("pv-saved").addEventListener("change",y=>{let L=y.target.value;L&&Zu(L,i)}),J("pv-delete").addEventListener("click",async()=>{let y=J("pv-name").value||"this skin";if(!(!kt.id||!confirm(`Delete ${y}? This can't be undone.`))){try{await Gu(kt.id),kt.id="",kt.spec=null,history.replaceState(null,"",location.pathname),await ra(),oe(),Ue(`Deleted ${y}. What's on screen stays until you leave or press Undo all changes.`)}catch(L){Ue(L.message)}Oi()}}),J("pv-zoom").addEventListener("click",()=>{H.zoom=!H.zoom,Mi()}),new ResizeObserver(()=>Mi()).observe(J("pv-fit").parentElement);let l=()=>{J("pv-move").hidden=Jo.matches,J("pv-add").hidden=Jo.matches,Jo.matches&&H.move&&(H.move=!1,Ft()),Mi()};Jo.addEventListener("change",l),l();let c="musewith-preview-a11y",d={};try{d=JSON.parse(localStorage.getItem(c)??"{}")??{}}catch{d={}}d.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(d.calm=!0);let p=J("pv-a11y-btn"),u=J("pv-a11y-menu");for(let y of u.querySelectorAll("input[data-a11y]")){let L=y.dataset.a11y;y.checked=!!d[L],document.body.classList.toggle(`pv-${L}`,y.checked),y.addEventListener("change",()=>{d[L]=y.checked,document.body.classList.toggle(`pv-${L}`,y.checked);try{localStorage.setItem(c,JSON.stringify(d))}catch{}})}let m=y=>{u.hidden=!y,p.setAttribute("aria-expanded",String(y))};p.addEventListener("click",()=>{m(u.hasAttribute("hidden")),u.hidden||u.querySelector("input")?.focus()}),u.addEventListener("keydown",y=>{y.key==="Escape"&&(m(!1),p.focus())}),addEventListener("pointerdown",y=>{!u.hidden&&!y.target.closest?.(".pv-a11y")&&m(!1)});let b="musewith-preview-tips";try{J("pv-tips").hidden=localStorage.getItem(b)==="seen"}catch{J("pv-tips").hidden=!1}J("pv-tips-ok").addEventListener("click",()=>{J("pv-tips").hidden=!0;try{localStorage.setItem(b,"seen")}catch{}}),J("pv-undo").addEventListener("click",()=>Ai(!0)),J("pv-redo").addEventListener("click",()=>Ai(!1));let M=y=>{if(!(y.ctrlKey||y.metaKey))return!1;let L=y.key.toLowerCase();if(L==="z")Ai(!y.shiftKey);else if(L==="y")Ai(!1);else return!1;return!0};addEventListener("keydown",y=>{let L=y.target;L&&(L.closest("input, textarea, [contenteditable]")||L.tagName==="WA-INPUT")||M(y)&&y.preventDefault()}),addEventListener("message",y=>{y.source===J("pv-frame").contentWindow&&y.data?.mwKey&&M(y.data.mwKey)}),Sr(),J("pv-move").addEventListener("click",()=>{H.move=!H.move,H.move&&(H.picked=null,r.redraw()),Ft()}),cp=()=>{if(r.redraw(),J("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let y=document.querySelector(".tune-inspect h3");y&&(y.tabIndex=-1,y.focus())}},n.addEventListener("change",()=>{H.spec=n.value,H.scroll=null,r.redraw(),Ft()}),document.addEventListener("click",y=>{let L=y.target.closest(".pv-tools button, .pv-framebar button");if(L){if(L.dataset.page)H.page=L.dataset.page,H.scroll=null;else if(L.dataset.themePick)H.theme=L.dataset.themePick;else if(L.dataset.viewer)H.viewer=L.dataset.viewer;else if(L.dataset.width)H.width=L.dataset.width,H.zoom=!1;else return;r.redraw(),Ft()}}),await Ft(),r.redraw()}t0();})();
