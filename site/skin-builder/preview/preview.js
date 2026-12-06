"use strict";(()=>{/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _s=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rs=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var vn=globalThis,wn=vn.ShadowRoot&&(vn.ShadyCSS===void 0||vn.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Li=Symbol(),Os=new WeakMap,Oo=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Li)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(wn&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=Os.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Os.set(o,e))}return e}toString(){return this.cssText}},Fs=t=>new Oo(typeof t=="string"?t:t+"",void 0,Li),G=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,i,s)=>n+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new Oo(o,t,Li)},Ps=(t,e)=>{if(wn)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),i=vn.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=o.cssText,t.appendChild(n)}},Si=wn?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return Fs(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:$c,defineProperty:Ec,getOwnPropertyDescriptor:Ac,getOwnPropertyNames:Tc,getOwnPropertySymbols:Mc,getPrototypeOf:zc}=Object,yn=globalThis,Is=yn.trustedTypes,_c=Is?Is.emptyScript:"",Rc=yn.reactiveElementPolyfillSupport,Fo=(t,e)=>t,Po={toAttribute(t,e){switch(e){case Boolean:t=t?_c:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},xn=(t,e)=>!$c(t,e),Bs={attribute:!0,type:String,converter:Po,reflect:!1,useDefault:!1,hasChanged:xn};Symbol.metadata??=Symbol("metadata"),yn.litPropertyMetadata??=new WeakMap;var Le=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=Bs){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,o);i!==void 0&&Ec(this.prototype,e,i)}}static getPropertyDescriptor(e,o,n){let{get:i,set:s}=Ac(this.prototype,e)??{get(){return this[o]},set(r){this[o]=r}};return{get:i,set(r){let a=i?.call(this);s?.call(this,r),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Bs}static _$Ei(){if(this.hasOwnProperty(Fo("elementProperties")))return;let e=zc(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Fo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Fo("properties"))){let o=this.properties,n=[...Tc(o),...Mc(o)];for(let i of n)this.createProperty(i,o[i])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,i]of o)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let i=this._$Eu(o,n);i!==void 0&&this._$Eh.set(i,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)o.unshift(Si(i))}else e!==void 0&&o.push(Si(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ps(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let s=(n.converter?.toAttribute!==void 0?n.converter:Po).toAttribute(o,n.type);this._$Em=e,s==null?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,o){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let s=n.getPropertyOptions(i),r=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Po;this._$Em=i;let a=r.fromAttribute(o,s.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,o,n,i=!1,s){if(e!==void 0){let r=this.constructor;if(i===!1&&(s=this[e]),n??=r.getPropertyOptions(e),!((n.hasChanged??xn)(s,o)||n.useDefault&&n.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:i,wrapped:s},r){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??o??this[e]),s!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,s]of this._$Ep)this[i]=s;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,s]of n){let{wrapped:r}=s,a=this[i];r!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,s,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Le.elementStyles=[],Le.shadowRootOptions={mode:"open"},Le[Fo("elementProperties")]=new Map,Le[Fo("finalized")]=new Map,Rc?.({ReactiveElement:Le}),(yn.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ei=globalThis,Ds=t=>t,Cn=Ei.trustedTypes,Ns=Cn?Cn.createPolicy("lit-html",{createHTML:t=>t}):void 0,Ai="$lit$",Se=`lit$${Math.random().toFixed(9).slice(2)}$`,Ti="?"+Se,Oc=`<${Ti}>`,Ye=document,Bo=()=>Ye.createComment(""),Do=t=>t===null||typeof t!="object"&&typeof t!="function",Mi=Array.isArray,Ws=t=>Mi(t)||typeof t?.[Symbol.iterator]=="function",$i=`[ 	
\f\r]`,Io=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Vs=/-->/g,Hs=/>/g,qe=RegExp(`>|${$i}(?:([^\\s"'>=/]+)(${$i}*=${$i}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Us=/'/g,js=/"/g,Ys=/^(?:script|style|textarea|title)$/i,zi=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),q=zi(1),Ks=zi(2),Xs=zi(3),Rt=Symbol.for("lit-noChange"),dt=Symbol.for("lit-nothing"),qs=new WeakMap,We=Ye.createTreeWalker(Ye,129);function Gs(t,e){if(!Mi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ns!==void 0?Ns.createHTML(e):e}var Zs=(t,e)=>{let o=t.length-1,n=[],i,s=e===2?"<svg>":e===3?"<math>":"",r=Io;for(let a=0;a<o;a++){let l=t[a],c,u,h=-1,p=0;for(;p<l.length&&(r.lastIndex=p,u=r.exec(l),u!==null);)p=r.lastIndex,r===Io?u[1]==="!--"?r=Vs:u[1]!==void 0?r=Hs:u[2]!==void 0?(Ys.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=qe):u[3]!==void 0&&(r=qe):r===qe?u[0]===">"?(r=i??Io,h=-1):u[1]===void 0?h=-2:(h=r.lastIndex-u[2].length,c=u[1],r=u[3]===void 0?qe:u[3]==='"'?js:Us):r===js||r===Us?r=qe:r===Vs||r===Hs?r=Io:(r=qe,i=void 0);let m=r===qe&&t[a+1].startsWith("/>")?" ":"";s+=r===Io?l+Oc:h>=0?(n.push(c),l.slice(0,h)+Ai+l.slice(h)+Se+m):l+Se+(h===-2?a:m)}return[Gs(t,s+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},No=class t{constructor({strings:e,_$litType$:o},n){let i;this.parts=[];let s=0,r=0,a=e.length-1,l=this.parts,[c,u]=Zs(e,o);if(this.el=t.createElement(c,n),We.currentNode=this.el.content,o===2||o===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=We.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ai)){let p=u[r++],m=i.getAttribute(h).split(Se),g=/([.?@])?(.*)/.exec(p);l.push({type:1,index:s,name:g[2],strings:m,ctor:g[1]==="."?Ln:g[1]==="?"?Sn:g[1]==="@"?$n:Xe}),i.removeAttribute(h)}else h.startsWith(Se)&&(l.push({type:6,index:s}),i.removeAttribute(h));if(Ys.test(i.tagName)){let h=i.textContent.split(Se),p=h.length-1;if(p>0){i.textContent=Cn?Cn.emptyScript:"";for(let m=0;m<p;m++)i.append(h[m],Bo()),We.nextNode(),l.push({type:2,index:++s});i.append(h[p],Bo())}}}else if(i.nodeType===8)if(i.data===Ti)l.push({type:2,index:s});else{let h=-1;for(;(h=i.data.indexOf(Se,h+1))!==-1;)l.push({type:7,index:s}),h+=Se.length-1}s++}}static createElement(e,o){let n=Ye.createElement("template");return n.innerHTML=e,n}};function Ke(t,e,o=t,n){if(e===Rt)return e;let i=n!==void 0?o._$Co?.[n]:o._$Cl,s=Do(e)?void 0:e._$litDirective$;return i?.constructor!==s&&(i?._$AO?.(!1),s===void 0?i=void 0:(i=new s(t),i._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=i:o._$Cl=i),i!==void 0&&(e=Ke(t,i._$AS(t,e.values),i,n)),e}var kn=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,i=(e?.creationScope??Ye).importNode(o,!0);We.currentNode=i;let s=We.nextNode(),r=0,a=0,l=n[0];for(;l!==void 0;){if(r===l.index){let c;l.type===2?c=new mo(s,s.nextSibling,this,e):l.type===1?c=new l.ctor(s,l.name,l.strings,this,e):l.type===6&&(c=new En(s,this,e)),this._$AV.push(c),l=n[++a]}r!==l?.index&&(s=We.nextNode(),r++)}return We.currentNode=Ye,i}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},mo=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,i){this.type=2,this._$AH=dt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=Ke(this,e,o),Do(e)?e===dt||e==null||e===""?(this._$AH!==dt&&this._$AR(),this._$AH=dt):e!==this._$AH&&e!==Rt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ws(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==dt&&Do(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ye.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=No.createElement(Gs(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(o);else{let s=new kn(i,this),r=s.u(this.options);s.p(o),this.T(r),this._$AH=s}}_$AC(e){let o=qs.get(e.strings);return o===void 0&&qs.set(e.strings,o=new No(e)),o}k(e){Mi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,i=0;for(let s of e)i===o.length?o.push(n=new t(this.O(Bo()),this.O(Bo()),this,this.options)):n=o[i],n._$AI(s),i++;i<o.length&&(this._$AR(n&&n._$AB.nextSibling,i),o.length=i)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=Ds(e).nextSibling;Ds(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Xe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,i,s){this.type=1,this._$AH=dt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=i,this.options=s,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=dt}_$AI(e,o=this,n,i){let s=this.strings,r=!1;if(s===void 0)e=Ke(this,e,o,0),r=!Do(e)||e!==this._$AH&&e!==Rt,r&&(this._$AH=e);else{let a=e,l,c;for(e=s[0],l=0;l<s.length-1;l++)c=Ke(this,a[n+l],o,l),c===Rt&&(c=this._$AH[l]),r||=!Do(c)||c!==this._$AH[l],c===dt?e=dt:e!==dt&&(e+=(c??"")+s[l+1]),this._$AH[l]=c}r&&!i&&this.j(e)}j(e){e===dt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ln=class extends Xe{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===dt?void 0:e}},Sn=class extends Xe{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==dt)}},$n=class extends Xe{constructor(e,o,n,i,s){super(e,o,n,i,s),this.type=5}_$AI(e,o=this){if((e=Ke(this,e,o,0)??dt)===Rt)return;let n=this._$AH,i=e===dt&&n!==dt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,s=e!==dt&&(n===dt||i);i&&this.element.removeEventListener(this.name,this,n),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},En=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ke(this,e)}},Js={M:Ai,P:Se,A:Ti,C:1,L:Zs,R:kn,D:Ws,V:Ke,I:mo,H:Xe,N:Sn,U:$n,B:Ln,F:En},Fc=Ei.litHtmlPolyfillSupport;Fc?.(No,mo),(Ei.litHtmlVersions??=[]).push("3.3.3");var Qs=(t,e,o)=>{let n=o?.renderBefore??e,i=n._$litPart$;if(i===void 0){let s=o?.renderBefore??null;n._$litPart$=i=new mo(e.insertBefore(Bo(),s),s,void 0,o??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var _i=globalThis,Re=class extends Le{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Qs(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Rt}};Re._$litElement$=!0,Re.finalized=!0,_i.litElementHydrateSupport?.({LitElement:Re});var Pc=_i.litElementPolyfillSupport;Pc?.({LitElement:Re});(_i.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tr=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ic(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Ge(t,e,o="vertical",n="smooth"){let i=Ic(t,e),s=i.top+e.scrollTop,r=i.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,u=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(r<a?e.scrollTo({left:r,behavior:n}):r+t.clientWidth>l&&e.scrollTo({left:r-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(s<c?e.scrollTo({top:s,behavior:n}):s+t.clientHeight>u&&e.scrollTo({top:s-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Z(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,i)=>{let{update:s}=n,r=Array.isArray(t)?t:[t];n.update=function(a){r.forEach(l=>{let c=l;if(a.has(c)){let u=a.get(c),h=this[c];u!==h&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[i](u,h)}}),s.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bc=Object.defineProperty,Dc=Object.getOwnPropertyDescriptor,er=t=>{throw TypeError(t)},d=(t,e,o,n)=>{for(var i=n>1?void 0:n?Dc(e,o):e,s=t.length-1,r;s>=0;s--)(r=t[s])&&(i=(n?r(e,o,i):r(i))||i);return n&&i&&Bc(e,o,i),i},or=(t,e,o)=>e.has(t)||er("Cannot "+o),nr=(t,e,o)=>(or(t,e,"read from private field"),o?o.call(t):e.get(t)),ir=(t,e,o)=>e.has(t)?er("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),sr=(t,e,o,n)=>(or(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var lt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Nc={attribute:!0,type:String,converter:Po,reflect:!1,hasChanged:xn},Vc=(t=Nc,e,o)=>{let{kind:n,metadata:i}=o,s=globalThis.litPropertyMetadata.get(i);if(s===void 0&&globalThis.litPropertyMetadata.set(i,s=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),s.set(o.name,t),n==="accessor"){let{name:r}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(r,l,t,!0,a)},init(a){return a!==void 0&&this.C(r,void 0,t,a),a}}}if(n==="setter"){let{name:r}=o;return function(a){let l=this[r];e.call(this,a),this.requestUpdate(r,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function f(t){return(e,o)=>typeof o=="object"?Vc(t,e,o):((n,i,s)=>{let r=i.hasOwnProperty(s);return i.constructor.createProperty(s,n),r?Object.getOwnPropertyDescriptor(i,s):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function kt(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ze=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function K(t,e){return(o,n,i)=>{let s=r=>r.renderRoot?.querySelector(t)??null;if(e){let{get:r,set:a}=typeof n=="object"?o:i??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Ze(o,n,{get(){let l=r.call(this);return l===void 0&&(l=s(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Ze(o,n,{get(){return s(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hc=G`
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
`,Uc=/;\s+$/;function jc(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function rr(t){let{property:e,value:o,element:n}=t;if(o){let i=n.getAttribute("style")||"";i&&(i.match(Uc)||(i+=";"),i+=" ");let s=`${e}: ${o}`;return i.includes(s)?void 0:`${i}${s};`}return null}var An,ut=class extends Re{constructor(){super(),ir(this,An,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Hc,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){nr(this,An)||(this.constructor.elementProperties.forEach((n,i)=>{n.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),sr(this,An,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=rr({property:jc(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=rr({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};An=new WeakMap;d([f()],ut.prototype,"dir",2);d([f()],ut.prototype,"lang",2);d([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],ut.prototype,"didSSR",2);var Ri=new Set,fo=new Map,$e,Oi="ltr",Fi="en",ar=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(ar){let t=new MutationObserver(lr);Oi=document.documentElement.dir||"ltr",Fi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Vo(...t){t.map(e=>{let o=e.$code.toLowerCase();fo.has(o)?fo.set(o,Object.assign(Object.assign({},fo.get(o)),e)):fo.set(o,e),$e||($e=e)}),lr()}function lr(){ar&&(Oi=document.documentElement.dir||"ltr",Fi=document.documentElement.lang||navigator.language),[...Ri.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Tn=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ri.add(this.host)}hostDisconnected(){Ri.delete(this.host)}dir(){return`${this.host.dir||Oi}`.toLowerCase()}lang(){let e=`${this.host.lang||Fi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return $e?$e.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let s=i.language.toLowerCase(),r=(n=(o=i.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=fo.get(`${s}-${r}`),l=fo.get(s);return{locale:i,language:s,region:r,primary:a,secondary:l}}exists(e,o){var n;let{primary:i,secondary:s}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(i&&i[e]||s&&s[e]||o.includeFallback&&$e&&$e[e])}term(e,...o){let{primary:n,secondary:i}=this.getTranslationData(this.lang()),s;if(n&&n[e])s=n[e];else if(i&&i[e])s=i[e];else if($e&&$e[e])s=$e[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof s=="function"?s(...o):s}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cr={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Vo(cr);var dr=cr;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var At=class extends Tn{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Vo(dr);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Jt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Oe=t=>(...e)=>({_$litDirective$:t,values:e}),fe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var pt=Oe(class extends fe{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let i=!!e[n];i===this.st.has(n)||this.nt?.has(n)||(i?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Rt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jt=class extends ut{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new At(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(i=>i.attributeName==="active"&&i.target.tagName.toLowerCase()==="wa-tab").map(i=>i.target).find(i=>i.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Ge(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.tabs.find(a=>a.matches(":focus")),s=this.localize.dir()==="rtl",r=null;if(i?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")r=this.focusableTabs[0];else if(t.key==="End")r=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(s?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===i);r=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(s?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===i);r=this.findNextFocusableTab(a,"forward")}if(!r)return;r.tabIndex=0,r.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(r,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===r?0:-1}),["top","bottom"].includes(this.placement)&&Ge(r,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,i=t+n;for(;t<this.tabs.length;){if(o=this.tabs[i]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;i+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Ge(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new _s({name:o.panel})),this.dispatchEvent(new Rs({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return q`
      <div
        part="base tab-group"
        class=${pt({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?q`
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

          ${this.hasScrollControls?q`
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
    `}};jt.css=tr;d([K(".tab-group")],jt.prototype,"tabGroup",2);d([K(".body slot")],jt.prototype,"defaultSlot",2);d([K(".nav")],jt.prototype,"nav",2);d([kt()],jt.prototype,"hasScrollControls",2);d([f({reflect:!0})],jt.prototype,"active",2);d([f()],jt.prototype,"placement",2);d([f()],jt.prototype,"activation",2);d([f({attribute:"without-scroll-controls",type:Boolean})],jt.prototype,"withoutScrollControls",2);d([Z("active")],jt.prototype,"updateActiveTab",1);d([Z("withoutScrollControls",{waitUntilFirstUpdate:!0})],jt.prototype,"updateScrollControls",1);jt=d([lt("wa-tab-group")],jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ur=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qc=0,Fe=class extends ut{constructor(){super(...arguments),this.attrId=++qc,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return q`
      <div
        part="base tab-panel"
        class=${pt({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Fe.css=ur;d([f({reflect:!0})],Fe.prototype,"name",2);d([f({type:Boolean,reflect:!0})],Fe.prototype,"active",2);d([f({reflect:!0})],Fe.prototype,"role",2);d([Z("active")],Fe.prototype,"handleActiveChange",1);Fe=d([lt("wa-tab-panel")],Fe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pr=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wc=0,Qt=class extends ut{constructor(){super(...arguments),this.attrId=++Wc,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,q`
      <div
        part="base tab"
        class=${pt({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Qt.css=pr;d([K(".tab")],Qt.prototype,"tab",2);d([f({reflect:!0})],Qt.prototype,"panel",2);d([f({type:Boolean,reflect:!0})],Qt.prototype,"active",2);d([f({type:Boolean,reflect:!0})],Qt.prototype,"disabled",2);d([f({type:Number,reflect:!0})],Qt.prototype,"tabIndex",2);d([f({reflect:!0})],Qt.prototype,"slot",2);d([f({reflect:!0})],Qt.prototype,"role",2);d([Z("active")],Qt.prototype,"handleActiveChange",1);d([Z("disabled")],Qt.prototype,"handleDisabledChange",1);Qt=d([lt("wa-tab")],Qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mn=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let i in e.validity){if(i==="valid")continue;let s=i;e.validity[s]&&o.invalidKeys.push(s)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zn=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yc=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Mt=class extends ut{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new zn))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Yc()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let i of t){let{isValid:s,message:r,invalidKeys:a}=i.checkValidity(this);s||(n||(n=r),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Mt.formAssociated=!0;d([f({reflect:!0})],Mt.prototype,"name",2);d([f({type:Boolean})],Mt.prototype,"disabled",2);d([f({state:!0,attribute:!1})],Mt.prototype,"valueHasChanged",2);d([f({state:!0,attribute:!1})],Mt.prototype,"hasInteracted",2);d([f({attribute:"custom-error",reflect:!0})],Mt.prototype,"customError",2);d([f({attribute:!1,state:!0,type:Object})],Mt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hr={small:"s",medium:"m",large:"l"},mr=new Set;function ge(t,e){e in hr&&!mr.has(`${t}:${e}`)&&(mr.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${hr[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pe=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var be=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fr=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _n=G`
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
 */var Nt=t=>t??dt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var br=Symbol.for(""),Kc=t=>{if(t?.r===br)return t?._$litStatic$};var Pi=(t,...e)=>({_$litStatic$:e.reduce((o,n,i)=>o+(s=>{if(s._$litStatic$!==void 0)return s._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[i+1],t[0]),r:br}),gr=new Map,Ii=t=>(e,...o)=>{let n=o.length,i,s,r=[],a=[],l,c=0,u=!1;for(;c<n;){for(l=e[c];c<n&&(s=o[c],(i=Kc(s))!==void 0);)l+=i+e[++c],u=!0;c!==n&&a.push(s),r.push(l),c++}if(c===n&&r.push(e[n]),u){let h=r.join("$$lit$$");(e=gr.get(h))===void 0&&(r.raw=r,gr.set(h,e=r)),o=a}return t(e,...o)},Rn=Ii(q),Om=Ii(Ks),Fm=Ii(Xs);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tt=class extends Mt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Pe(this,"[default]","start","end"),this.localize=new At(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Mn()]}handleSizeChange(){ge(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",i),t.defaultPrevented))return;let s=this.constructLightDOMButton();this.parentElement?.append(s),s.click(),s.remove()},i=s=>{s===t&&n()};window.addEventListener("click",i),setTimeout(n)}handleInvalid(){this.dispatchEvent(new zn)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,i=!1;[...t].forEach(s=>{if(s.nodeType===Node.ELEMENT_NODE){let r=s;r.localName==="wa-icon"?(o=!0,e||(e=r.label!==void 0)):i=!0}else s.nodeType===Node.TEXT_NODE&&(s.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Pi`a`:Pi`button`;return Rn`
      <${e}
        part="base button"
        class=${pt({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Nt(t?void 0:this.disabled)}
        type=${Nt(t?void 0:this.type)}
        title=${this.title}
        name=${Nt(t?void 0:this.name)}
        value=${Nt(t?void 0:this.value)}
        href=${Nt(t?this.href:void 0)}
        target=${Nt(t?this.target:void 0)}
        download=${Nt(t?this.download:void 0)}
        rel=${Nt(t&&this.rel?this.rel:void 0)}
        role=${Nt(t?void 0:"button")}
        aria-disabled=${Nt(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Rn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Rn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};tt.shadowRootOptions={...Mt.shadowRootOptions,delegatesFocus:!0};tt.css=[fr,_n,be];d([K(".button")],tt.prototype,"button",2);d([K("slot:not([name])")],tt.prototype,"labelSlot",2);d([kt()],tt.prototype,"invalid",2);d([kt()],tt.prototype,"isIconButton",2);d([f()],tt.prototype,"title",2);d([f({reflect:!0})],tt.prototype,"variant",2);d([f({reflect:!0})],tt.prototype,"appearance",2);d([f({reflect:!0})],tt.prototype,"size",2);d([Z("size")],tt.prototype,"handleSizeChange",1);d([f({attribute:"with-caret",type:Boolean,reflect:!0})],tt.prototype,"withCaret",2);d([f({attribute:"with-start",type:Boolean})],tt.prototype,"withStart",2);d([f({attribute:"with-end",type:Boolean})],tt.prototype,"withEnd",2);d([f({type:Boolean})],tt.prototype,"disabled",2);d([f({type:Boolean,reflect:!0})],tt.prototype,"loading",2);d([f({type:Boolean,reflect:!0})],tt.prototype,"pill",2);d([f()],tt.prototype,"type",2);d([f({reflect:!0})],tt.prototype,"name",2);d([f({reflect:!0})],tt.prototype,"value",2);d([f({reflect:!0})],tt.prototype,"href",2);d([f()],tt.prototype,"target",2);d([f()],tt.prototype,"rel",2);d([f()],tt.prototype,"download",2);d([f({attribute:"formaction"})],tt.prototype,"formAction",2);d([f({attribute:"formenctype"})],tt.prototype,"formEnctype",2);d([f({attribute:"formmethod"})],tt.prototype,"formMethod",2);d([f({attribute:"formnovalidate",type:Boolean})],tt.prototype,"formNoValidate",2);d([f({attribute:"formtarget"})],tt.prototype,"formTarget",2);d([Z("disabled",{waitUntilFirstUpdate:!0})],tt.prototype,"handleDisabledChange",1);d([Z("href")],tt.prototype,"handleHrefChange",1);d([Z("loading",{waitUntilFirstUpdate:!0})],tt.prototype,"handleLoadingChange",1);tt=d([lt("wa-button")],tt);tt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vr=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bi=class extends ut{constructor(){super(...arguments),this.localize=new At(this)}render(){return q`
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
    `}};Bi.css=vr;Bi=d([lt("wa-spinner")],Bi);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wr=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yr=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xr=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Di="",Ni="";function Ie(){return Di||(Di=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Di}function Ho(){return Ni||(Ni=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Ni}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xc="",Vi="";function Cr(){return Xc.replace(/\/$/,"")}function Gc(t){Vi=t}function kr(){if(!Vi){let t=document.querySelector("[data-fa-kit-code]");t&&Gc(t.getAttribute("data-fa-kit-code")||"")}return Vi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Lr="7.3.0";function Hi(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function Zc(t,e,o){let n=Hi(t,e,o),i=Cr();if(i)return`${i}/${n}/${t}.svg`;let s=kr();return s.length>0?`https://ka-p.fontawesome.com/releases/v${Lr}/svgs/${n}/${t}.svg?token=${encodeURIComponent(s)}`:`https://ka-f.fontawesome.com/releases/v${Lr}/svgs/${n}/${t}.svg`}var Jc={name:"default",resolver:(t,e,o)=>Zc(t,e||Ie(),o||Ho()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||Ie(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let i=[...t.querySelectorAll("path")],s=i.find(a=>!a.hasAttribute("opacity")),r=i.find(a=>a.hasAttribute("opacity"));if(!s||!r)return;if(s.setAttribute("data-duotone-primary",""),r.setAttribute("data-duotone-secondary",""),e.swapOpacity&&s&&r){let a=r.getAttribute("opacity")||"0.4";s.style.setProperty("--path-opacity",a),r.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Sr=Jc;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $r={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qc(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Uo={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Er=new Map,td={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Uo[o]??Uo.solid)[t]??Uo.regular[t]??Uo.regular["circle-question"];return l?Qc(l):""},i=Hi(t,Ie(),Ho()),s=$r[i];if(!s)return n();let r=Er.get(i);return r||(r=s().then(a=>a.default,()=>{}),Er.set(i,r)),r.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},jo=td;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var On=[Sr,jo],Ui=new Set;function ji(t){Ui.add(t)}function qi(t){Ui.delete(t)}function qo(t){return On.find(e=>e.name===t)}function Fn(t,e){Ar(t),On.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),Ui.forEach(o=>{o.library===t&&o.setIcon()})}function Ar(t){On=On.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Ff}=Js;var Tr=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Mr=t=>t.strings===void 0;var ed={},zr=(t,e=ed)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wo=Symbol(),Pn=Symbol(),Wi,Yi=new Map,zt=class extends ut{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=q`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Wo:Pn}catch{return Pn}try{let n=document.createElement("div");n.innerHTML=await o.text();let i=n.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return Wo;Wi||(Wi=new DOMParser);let r=Wi.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return r?(r.part.add("svg"),document.adoptNode(r)):Wo}catch{return Wo}}}connectedCallback(){super.connectedCallback(),ji(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),qi(this)}async getIconSource(){let t=qo(this.library),e=this.family||Ie();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?qo(this.library):void 0;if(!t){this.svg=null;return}let n=Yi.get(t);n||(n=this.resolveIcon(t,o),Yi.set(t,n));let i=await n;i===Pn&&Yi.delete(t);let s=await this.getIconSource();if(t===s.url){if(Tr(i)){this.svg=i;return}switch(i){case Pn:case Wo:this.svg=null,this.dispatchEvent(new wr);break;default:this.svg=i.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new yr)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=qo(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:q`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};zt.css=xr;d([kt()],zt.prototype,"svg",2);d([f({reflect:!0})],zt.prototype,"name",2);d([f({reflect:!0})],zt.prototype,"family",2);d([f({reflect:!0})],zt.prototype,"variant",2);d([f({reflect:!0})],zt.prototype,"canvas",2);d([f({attribute:"auto-width",type:Boolean,reflect:!0})],zt.prototype,"autoWidth",2);d([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],zt.prototype,"swapOpacity",2);d([f()],zt.prototype,"src",2);d([f()],zt.prototype,"label",2);d([f({reflect:!0})],zt.prototype,"library",2);d([f({type:Number,reflect:!0})],zt.prototype,"rotate",2);d([f({type:String,reflect:!0})],zt.prototype,"flip",2);d([f({type:String,reflect:!0})],zt.prototype,"animation",2);d([Z("label")],zt.prototype,"handleLabelChange",1);d([Z(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],zt.prototype,"setIcon",1);zt=d([lt("wa-icon")],zt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _r=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rr=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Or=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){let s={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[o]&&(s.message=typeof n.message=="function"?n.message(i):n.message||"",s.isValid=!1,s.invalidKeys.push("valueMissing")),s}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var go=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bo=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vo=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wo=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Je=[];function In(t){xo(t),Je.push(t)}function xo(t){for(let e=Je.length-1;e>=0;e--)if(Je[e]===t){Je.splice(e,1);break}}function Bn(t){return Je.length>0&&Je[Je.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ee(t,e){return new Promise(o=>{function n(i){i.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ki(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function Co(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function Xi(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Yo=class extends fe{constructor(e){if(super(e),this.it=dt,e.type!==Jt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===dt||e==null)return this._t=void 0,this.it=e;if(e===Rt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Yo.directiveName="unsafeHTML",Yo.resultType=1;var Fr=Oe(Yo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var et=class extends Mt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Pe(this,"hint","label"),this.localize=new At(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>q`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&Bn(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.getAllOptions(),s=i.indexOf(this.currentOption),r=Math.max(0,s);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(r=s+1,r>i.length-1&&(r=0)):t.key==="ArrowUp"?(r=s-1,r<0&&(r=i.length-1)):t.key==="Home"?r=0:t.key==="End"&&(r=i.length-1),this.setCurrentOption(i[r])}if(t.key?.length===1||t.key==="Backspace"){let i=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let s of i)if(s.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(s);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[Or({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){ge(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),In(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),xo(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Rr),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let i=n.dataset.value;o=this.selectedOptions.find(s=>s.value===i)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Ge(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(r=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return r.hasAttribute("selected")||r.defaultSelected||r.selected||l?.includes(r.value)}return r.selected}),o=new Set(e.map(r=>r.value));for(let r of this.selectionOrder.keys())o.has(r)||this.selectionOrder.delete(r);let i=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let r of e)this.selectionOrder.has(r.value)||this.selectionOrder.set(r.value,i++);this.selectedOptions=e.sort((r,a)=>{let l=this.selectionOrder.get(r.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let s=new Set(this.selectedOptions.map(r=>r.value));if(s.size>0||this._value){let r=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...s),this.requestUpdate("value",r)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let r=this.selectedOptions[0];this.displayLabel=r?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?Fr(o):o:null}else if(e===this.maxOptionsVisible)return q`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new bo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Co(this.popup.popup,"show"),this.currentOption&&Ge(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new yo)}else{let t=new vo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Co(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new wo)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Ee(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Ee(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return q`
      <div
        part="form-control"
        class=${pt({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${pt({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${pt({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?q`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${i?q`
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
          class=${pt({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};et.css=[_r,go,be];d([K(".select")],et.prototype,"popup",2);d([K(".combobox")],et.prototype,"combobox",2);d([K(".display-input")],et.prototype,"displayInput",2);d([K(".value-input")],et.prototype,"valueInput",2);d([K(".listbox")],et.prototype,"listbox",2);d([kt()],et.prototype,"displayLabel",2);d([kt()],et.prototype,"currentOption",2);d([kt()],et.prototype,"selectedOptions",2);d([f({reflect:!0})],et.prototype,"name",2);d([f({attribute:!1})],et.prototype,"defaultValue",1);d([f({attribute:"value",reflect:!1})],et.prototype,"value",1);d([f({reflect:!0})],et.prototype,"size",2);d([Z("size")],et.prototype,"handleSizeChange",1);d([f()],et.prototype,"placeholder",2);d([f({type:Boolean,reflect:!0})],et.prototype,"multiple",2);d([f({attribute:"max-options-visible",type:Number})],et.prototype,"maxOptionsVisible",2);d([f({type:Boolean})],et.prototype,"disabled",2);d([f({attribute:"with-clear",type:Boolean})],et.prototype,"withClear",2);d([f({type:Boolean,reflect:!0})],et.prototype,"open",2);d([f({reflect:!0})],et.prototype,"appearance",2);d([f({type:Boolean,reflect:!0})],et.prototype,"pill",2);d([f()],et.prototype,"label",2);d([f({reflect:!0})],et.prototype,"placement",2);d([f({attribute:"hint"})],et.prototype,"hint",2);d([f({attribute:"with-label",type:Boolean})],et.prototype,"withLabel",2);d([f({attribute:"with-hint",type:Boolean})],et.prototype,"withHint",2);d([f({type:Boolean,reflect:!0})],et.prototype,"required",2);d([f({attribute:!1})],et.prototype,"getTag",2);d([Z("disabled",{waitUntilFirstUpdate:!0})],et.prototype,"handleDisabledChange",1);d([Z("value",{waitUntilFirstUpdate:!0})],et.prototype,"handleValueChange",1);d([Z("open",{waitUntilFirstUpdate:!0})],et.prototype,"handleOpenChange",1);et=d([lt("wa-select")],et);et.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pr=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ae=class extends ut{constructor(){super(...arguments),this.localize=new At(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){ge(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Pr)}render(){return q`
      <slot part="content" class="content"></slot>

      ${this.withRemove?q`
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
    `}};Ae.css=[Ir,_n,be];d([f({reflect:!0})],Ae.prototype,"variant",2);d([f({reflect:!0})],Ae.prototype,"appearance",2);d([f({reflect:!0})],Ae.prototype,"size",2);d([Z("size")],Ae.prototype,"handleSizeChange",1);d([f({type:Boolean,reflect:!0})],Ae.prototype,"pill",2);d([f({attribute:"with-remove",type:Boolean})],Ae.prototype,"withRemove",2);Ae=d([lt("wa-tag")],Ae);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Br=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ko(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(i=>Ko(i,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let i=n.assignedNodes({flatten:!0});if(i.length>0)return Ko(i,--e)}return e>-1?Ko(n,--e):n.textContent??""}return o.hasChildNodes()?Ko(o.childNodes,--e):""}var ce=class extends ut{constructor(){super(...arguments),this.localize=new At(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Ko(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),dt):q`
      ${t?q`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:q`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ce.css=Br;d([K(".label")],ce.prototype,"defaultSlot",2);d([kt()],ce.prototype,"current",2);d([f({reflect:!0})],ce.prototype,"value",2);d([f({type:Boolean})],ce.prototype,"disabled",2);d([f({type:Boolean,attribute:!1})],ce.prototype,"selected",2);d([f({type:Boolean,attribute:"selected"})],ce.prototype,"defaultSelected",2);d([f()],ce.prototype,"label",1);ce=d([lt("wa-option")],ce);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dr=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nr=G`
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
`;var ve=Math.min,de=Math.max,Go=Math.round,Zo=Math.floor,we=t=>({x:t,y:t}),od={left:"right",right:"left",bottom:"top",top:"bottom"};function Gi(t,e,o){return de(t,ve(e,o))}function Qe(t,e){return typeof t=="function"?t(e):t}function Be(t){return t.split("-")[0]}function to(t){return t.split("-")[1]}function Zi(t){return t==="x"?"y":"x"}function Nn(t){return t==="y"?"height":"width"}function ye(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Vn(t){return Zi(ye(t))}function Ur(t,e,o){o===void 0&&(o=!1);let n=to(t),i=Vn(t),s=Nn(i),r=i==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[s]>e.floating[s]&&(r=Xo(r)),[r,Xo(r)]}function jr(t){let e=Xo(t);return[Dn(t),e,Dn(e)]}function Dn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Vr=["left","right"],Hr=["right","left"],nd=["top","bottom"],id=["bottom","top"];function sd(t,e,o){switch(t){case"top":case"bottom":return o?e?Hr:Vr:e?Vr:Hr;case"left":case"right":return e?nd:id;default:return[]}}function qr(t,e,o,n){let i=to(t),s=sd(Be(t),o==="start",n);return i&&(s=s.map(r=>r+"-"+i),e&&(s=s.concat(s.map(Dn)))),s}function Xo(t){let e=Be(t);return od[e]+t.slice(e.length)}function rd(t){var e,o,n,i;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(i=t.left)!=null?i:0}}function Ji(t){return typeof t!="number"?rd(t):{top:t,right:t,bottom:t,left:t}}function eo(t){let{x:e,y:o,width:n,height:i}=t;return{width:n,height:i,top:o,left:e,right:e+n,bottom:o+i,x:e,y:o}}function Wr(t,e,o){let{reference:n,floating:i}=t,s=ye(e),r=Vn(e),a=Nn(r),l=Be(e),c=s==="y",u=n.x+n.width/2-i.width/2,h=n.y+n.height/2-i.height/2,p=n[a]/2-i[a]/2,m;switch(l){case"top":m={x:u,y:n.y-i.height};break;case"bottom":m={x:u,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:h};break;case"left":m={x:n.x-i.width,y:h};break;default:m={x:n.x,y:n.y}}let g=to(e);return g&&(m[r]+=p*(g==="end"?1:-1)*(o&&c?-1:1)),m}async function Yr(t,e){var o;e===void 0&&(e={});let{x:n,y:i,platform:s,rects:r,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:u="viewport",elementContext:h="floating",altBoundary:p=!1,padding:m=0}=Qe(e,t),g=Ji(m),_=a[p?h==="floating"?"reference":"floating":h],M=eo(await s.getClippingRect({element:(o=await(s.isElement==null?void 0:s.isElement(_)))==null||o?_:_.contextElement||await(s.getDocumentElement==null?void 0:s.getDocumentElement(a.floating)),boundary:c,rootBoundary:u,strategy:l})),D=h==="floating"?{x:n,y:i,width:r.floating.width,height:r.floating.height}:r.reference,W=await(s.getOffsetParent==null?void 0:s.getOffsetParent(a.floating)),Q=await(s.isElement==null?void 0:s.isElement(W))&&await(s.getScale==null?void 0:s.getScale(W))||{x:1,y:1},yt=eo(s.convertOffsetParentRelativeRectToViewportRelativeRect?await s.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:D,offsetParent:W,strategy:l}):D);return{top:(M.top-yt.top+g.top)/Q.y,bottom:(yt.bottom-M.bottom+g.bottom)/Q.y,left:(M.left-yt.left+g.left)/Q.x,right:(yt.right-M.right+g.right)/Q.x}}var ad=50,Kr=async(t,e,o)=>{let{placement:n="bottom",strategy:i="absolute",middleware:s=[],platform:r}=o,a=r.detectOverflow?r:{...r,detectOverflow:Yr},l=await(r.isRTL==null?void 0:r.isRTL(e)),c=await r.getElementRects({reference:t,floating:e,strategy:i}),{x:u,y:h}=Wr(c,n,l),p=n,m=0,g={};for(let C=0;C<s.length;C++){let _=s[C];if(!_)continue;let{name:M,fn:D}=_,{x:W,y:Q,data:yt,reset:ht}=await D({x:u,y:h,initialPlacement:n,placement:p,strategy:i,middlewareData:g,rects:c,platform:a,elements:{reference:t,floating:e}});u=W??u,h=Q??h,g[M]={...g[M],...yt},ht&&m<ad&&(m++,typeof ht=="object"&&(ht.placement&&(p=ht.placement),ht.rects&&(c=ht.rects===!0?await r.getElementRects({reference:t,floating:e,strategy:i}):ht.rects),{x:u,y:h}=Wr(c,p,l)),C=-1)}return{x:u,y:h,placement:p,strategy:i,middlewareData:g}},Xr=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:i,rects:s,platform:r,elements:a,middlewareData:l}=e,{element:c,padding:u=0}=Qe(t,e)||{};if(c==null)return{};let h=Ji(u),p={x:o,y:n},m=Vn(i),g=Nn(m),C=await r.getDimensions(c),_=m==="y",M=_?"top":"left",D=_?"bottom":"right",W=_?"clientHeight":"clientWidth",Q=s.reference[g]+s.reference[m]-p[m]-s.floating[g],yt=p[m]-s.reference[m],ht=await(r.getOffsetParent==null?void 0:r.getOffsetParent(c)),xt=ht?ht[W]:0;(!xt||!await(r.isElement==null?void 0:r.isElement(ht)))&&(xt=a.floating[W]||s.floating[g]);let N=Q/2-yt/2,X=xt/2-C[g]/2-1,H=ve(h[M],X),St=ve(h[D],X),Kt=xt-C[g]-St,$t=xt/2-C[g]/2+N,gt=Gi(H,$t,Kt),Ot=!l.arrow&&to(i)!=null&&$t!==gt&&s.reference[g]/2-($t<H?H:St)-C[g]/2<0,le=Ot?$t<H?$t-H:$t-Kt:0;return{[m]:p[m]+le,data:{[m]:gt,centerOffset:$t-gt-le,...Ot&&{alignmentOffset:le}},reset:Ot}}});var Gr=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:i,middlewareData:s,rects:r,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:u=!0,crossAxis:h=!0,fallbackPlacements:p,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:C=!0,..._}=Qe(t,e);if((o=s.arrow)!=null&&o.alignmentOffset)return{};let M=Be(i),D=ye(a),W=Be(a)===a,Q=await(l.isRTL==null?void 0:l.isRTL(c.floating)),yt=p||(W||!C?[Xo(a)]:jr(a)),ht=g!=="none";!p&&ht&&yt.push(...qr(a,C,g,Q));let xt=[a,...yt],N=await l.detectOverflow(e,_),X=[],H=((n=s.flip)==null?void 0:n.overflows)||[];if(u&&X.push(N[M]),h){let gt=Ur(i,r,Q);X.push(N[gt[0]],N[gt[1]])}if(H=[...H,{placement:i,overflows:X}],!X.every(gt=>gt<=0)){var St,Kt;let gt=(((St=s.flip)==null?void 0:St.index)||0)+1,Ot=xt[gt];if(Ot&&(!(h==="alignment"?D!==ye(Ot):!1)||H.every(Xt=>ye(Xt.placement)===D?Xt.overflows[0]>0:!0)))return{data:{index:gt,overflows:H},reset:{placement:Ot}};let le=(Kt=H.filter(Dt=>Dt.overflows[0]<=0).sort((Dt,Xt)=>Dt.overflows[1]-Xt.overflows[1])[0])==null?void 0:Kt.placement;if(!le)switch(m){case"bestFit":{var $t;let Dt=($t=H.filter(Xt=>{if(ht){let me=ye(Xt.placement);return me===D||me==="y"}return!0}).map(Xt=>[Xt.placement,Xt.overflows.filter(me=>me>0).reduce((me,ki)=>me+ki,0)]).sort((Xt,me)=>Xt[1]-me[1])[0])==null?void 0:$t[0];Dt&&(le=Dt);break}case"initialPlacement":le=a;break}if(i!==le)return{reset:{placement:le}}}return{}}}};var ld=new Set(["left","top"]);async function cd(t,e){let{placement:o,platform:n,elements:i}=t,s=await(n.isRTL==null?void 0:n.isRTL(i.floating)),r=Be(o),a=to(o),l=ye(o)==="y",c=ld.has(r)?-1:1,u=s&&l?-1:1,h=Qe(e,t),{mainAxis:p,crossAxis:m,alignmentAxis:g}=typeof h=="number"?{mainAxis:h,crossAxis:0,alignmentAxis:null}:{mainAxis:h.mainAxis||0,crossAxis:h.crossAxis||0,alignmentAxis:h.alignmentAxis};return a&&typeof g=="number"&&(m=a==="end"?g*-1:g),l?{x:m*u,y:p*c}:{x:p*c,y:m*u}}var Zr=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:i,y:s,placement:r,middlewareData:a}=e,l=await cd(e,t);return r===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:i+l.x,y:s+l.y,data:{...l,placement:r}}}}},Jr=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:i,platform:s}=e,{mainAxis:r=!0,crossAxis:a=!1,limiter:l={fn:D=>{let{x:W,y:Q}=D;return{x:W,y:Q}}},...c}=Qe(t,e),u={x:o,y:n},h=await s.detectOverflow(e,c),p=ye(i),m=Zi(p),g=u[m],C=u[p],_=(D,W)=>Gi(W+h[D==="y"?"top":"left"],W,W-h[D==="y"?"bottom":"right"]);r&&(g=_(m,g)),a&&(C=_(p,C));let M=l.fn({...e,[m]:g,[p]:C});return{...M,data:{x:M.x-o,y:M.y-n,enabled:{[m]:r,[p]:a}}}}}};var Qr=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:i,elements:s}=e,{apply:r=()=>{},...a}=Qe(t,e),l=await i.detectOverflow(e,a),c=Be(o),u=to(o),h=ye(o)==="y",{width:p,height:m}=n.floating,g,C;c==="top"||c==="bottom"?(g=c,C=u===(await(i.isRTL==null?void 0:i.isRTL(s.floating))?"start":"end")?"left":"right"):(C=c,g=u==="end"?"top":"bottom");let _=m-l.top-l.bottom,M=p-l.left-l.right,D=ve(m-l[g],_),W=ve(p-l[C],M),Q=e.middlewareData.shift,yt=!Q,ht=D,xt=W;Q!=null&&Q.enabled.x&&(xt=M),Q!=null&&Q.enabled.y&&(ht=_),yt&&!u&&(h?xt=p-2*de(l.left,l.right):ht=m-2*de(l.top,l.bottom)),await r({...e,availableWidth:xt,availableHeight:ht});let N=await i.getDimensions(s.floating);return p!==N.width||m!==N.height?{reset:{rects:!0}}:{}}}};function Hn(){return typeof window<"u"}function no(t){return ea(t)?(t.nodeName||"").toLowerCase():"#document"}function Vt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function xe(t){var e;return(e=(ea(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function ea(t){return Hn()?t instanceof Node||t instanceof Vt(t).Node:!1}function ue(t){return Hn()?t instanceof Element||t instanceof Vt(t).Element:!1}function Me(t){return Hn()?t instanceof HTMLElement||t instanceof Vt(t).HTMLElement:!1}function ta(t){return!Hn()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Vt(t).ShadowRoot}function Jo(t){let{overflow:e,overflowX:o,overflowY:n,display:i}=pe(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&i!=="inline"&&i!=="contents"}function oa(t){return/^(table|td|th)$/.test(no(t))}function Qo(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var dd=/transform|translate|scale|rotate|perspective|filter/,ud=/paint|layout|strict|content/,oo=t=>!!t&&t!=="none",Qi;function ko(t){let e=ue(t)?pe(t):t;return oo(e.transform)||oo(e.translate)||oo(e.scale)||oo(e.rotate)||oo(e.perspective)||!Un()&&(oo(e.backdropFilter)||oo(e.filter))||dd.test(e.willChange||"")||ud.test(e.contain||"")}function na(t){let e=De(t);for(;Me(e)&&!Lo(e);){if(ko(e))return e;if(Qo(e))return null;e=De(e)}return null}function Un(){return Qi==null&&(Qi=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Qi}function Lo(t){return/^(html|body|#document)$/.test(no(t))}function pe(t){return Vt(t).getComputedStyle(t)}function tn(t){return ue(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function De(t){if(no(t)==="html")return t;let e=t.assignedSlot||t.parentNode||ta(t)&&t.host||xe(t);return ta(e)?e.host:e}function ia(t){let e=De(t);return Lo(e)?(t.ownerDocument||t).body:Me(e)&&Jo(e)?e:ia(e)}function Te(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let i=ia(t),s=i===((n=t.ownerDocument)==null?void 0:n.body),r=Vt(i);if(s){let a=jn(r);return e.concat(r,r.visualViewport||[],Jo(i)?i:[],a&&o?Te(a):[])}else return e.concat(i,Te(i,[],o))}function jn(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function aa(t){let e=pe(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,i=Me(t),s=i?t.offsetWidth:o,r=i?t.offsetHeight:n,a=Go(o)!==s||Go(n)!==r;return a&&(o=s,n=r),{width:o,height:n,$:a}}function es(t){return ue(t)?t:t.contextElement}function So(t){let e=es(t);if(!Me(e))return we(1);let o=e.getBoundingClientRect(),{width:n,height:i,$:s}=aa(e),r=(s?Go(o.width):o.width)/n,a=(s?Go(o.height):o.height)/i;return(!r||!Number.isFinite(r))&&(r=1),(!a||!Number.isFinite(a))&&(a=1),{x:r,y:a}}var pd=we(0);function la(t){let e=Vt(t);return!Un()||!e.visualViewport?pd:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function hd(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===Vt(t)}function io(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let i=t.getBoundingClientRect(),s=es(t),r=we(1);e&&(n?ue(n)&&(r=So(n)):r=So(t));let a=hd(s,o,n)?la(s):we(0),l=(i.left+a.x)/r.x,c=(i.top+a.y)/r.y,u=i.width/r.x,h=i.height/r.y;if(s&&n){let p=Vt(s),m=ue(n)?Vt(n):n,g=p,C=jn(g);for(;C&&m!==g;){let _=So(C),M=C.getBoundingClientRect(),D=pe(C),W=M.left+(C.clientLeft+parseFloat(D.paddingLeft))*_.x,Q=M.top+(C.clientTop+parseFloat(D.paddingTop))*_.y;l*=_.x,c*=_.y,u*=_.x,h*=_.y,l+=W,c+=Q,g=Vt(C),C=jn(g)}}return eo({width:u,height:h,x:l,y:c})}function qn(t,e){let o=tn(t).scrollLeft;return e?e.left+o:io(xe(t)).left+o}function ca(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-qn(t,o),i=o.top+e.scrollTop;return{x:n,y:i}}function md(t){let{elements:e,rect:o,offsetParent:n,strategy:i}=t,s=i==="fixed",r=xe(n),a=e?Qo(e.floating):!1;if(n===r||a&&s)return o;let l={scrollLeft:0,scrollTop:0},c=we(1),u=we(0),h=Me(n);if((h||!s)&&((no(n)!=="body"||Jo(r))&&(l=tn(n)),h)){let m=io(n);c=So(n),u.x=m.x+n.clientLeft,u.y=m.y+n.clientTop}let p=r&&!h&&!s?ca(r,l):we(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+u.x+p.x,y:o.y*c.y-l.scrollTop*c.y+u.y+p.y}}function fd(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function gd(t){let e=tn(t),o=t.ownerDocument.body,n=de(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),i=de(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),s=-e.scrollLeft+qn(t),r=-e.scrollTop;return pe(o).direction==="rtl"&&(s+=de(t.clientWidth,o.clientWidth)-n),{width:n,height:i,x:s,y:r}}var bd=25;function vd(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",i=Vt(t),s=xe(t),r=i.visualViewport,a=s.clientWidth,l=s.clientHeight,c=0,u=0;if(r){let p=!Un()||e==="fixed";n?p||(c=-r.offsetLeft,u=-r.offsetTop):(a=r.width,l=r.height,p&&(c=r.offsetLeft,u=r.offsetTop))}if(qn(s)<=0){let p=s.ownerDocument,m=p.body,g=getComputedStyle(m),C=p.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,_=Math.abs(s.clientWidth-m.clientWidth-C),M=getComputedStyle(s).scrollbarGutter==="stable both-edges"?_/2:_;M<=bd&&(a-=M)}return{width:a,height:l,x:c,y:u}}function wd(t,e){let o=io(t,!0,e==="fixed"),n=o.top+t.clientTop,i=o.left+t.clientLeft,s=So(t),r=t.clientWidth*s.x,a=t.clientHeight*s.y,l=i*s.x,c=n*s.y;return{width:r,height:a,x:l,y:c}}function sa(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=vd(t,o,e);else if(e==="document")n=gd(xe(t));else if(ue(e))n=wd(e,o);else{let i=la(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return eo(n)}function yd(t,e){let o=e.get(t);if(o)return o;let n=Te(t,[],!1).filter(a=>ue(a)&&no(a)!=="body"),i=null,s=pe(t).position==="fixed",r=s?De(t):t;for(;ue(r)&&!Lo(r);){let a=pe(r),l=ko(r),c=i?i.position:s?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(h=>h!==r):i=a,r=De(r)}return e.set(t,n),n}function xd(t){let{element:e,boundary:o,rootBoundary:n,strategy:i}=t,r=[...o==="clippingAncestors"?Qo(e)?[]:yd(e,this._c):[].concat(o),n],a=sa(e,r[0],i),l=a.top,c=a.right,u=a.bottom,h=a.left;for(let p=1;p<r.length;p++){let m=sa(e,r[p],i);l=de(m.top,l),c=ve(m.right,c),u=ve(m.bottom,u),h=de(m.left,h)}return{width:c-h,height:u-l,x:h,y:l}}function Cd(t){let{width:e,height:o}=aa(t);return{width:e,height:o}}function kd(t,e,o){let n=Me(e),i=xe(e),s=o==="fixed",r=io(t,!0,s,e),a={scrollLeft:0,scrollTop:0},l=we(0);if((n||!s)&&((no(e)!=="body"||Jo(i))&&(a=tn(e)),n)){let p=io(e,!0,s,e);l.x=p.x+e.clientLeft,l.y=p.y+e.clientTop}!n&&i&&(l.x=qn(i));let c=i&&!n&&!s?ca(i,a):we(0),u=r.left+a.scrollLeft-l.x-c.x,h=r.top+a.scrollTop-l.y-c.y;return{x:u,y:h,width:r.width,height:r.height}}function ts(t){return pe(t).position==="static"}function ra(t,e){if(!Me(t)||pe(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return xe(t)===o&&(o=o.ownerDocument.body),o}function da(t,e){let o=Vt(t);if(Qo(t))return o;if(!Me(t)){let i=De(t);for(;i&&!Lo(i);){if(ue(i)&&!ts(i))return i;i=De(i)}return o}let n=ra(t,e);for(;n&&oa(n)&&ts(n);)n=ra(n,e);return n&&Lo(n)&&ts(n)&&!ko(n)?o:n||na(t)||o}var Ld=async function(t){let e=this.getOffsetParent||da,o=this.getDimensions,n=await o(t.floating);return{reference:kd(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Sd(t){return pe(t).direction==="rtl"}var en={convertOffsetParentRelativeRectToViewportRelativeRect:md,getDocumentElement:xe,getClippingRect:xd,getOffsetParent:da,getElementRects:Ld,getClientRects:fd,getDimensions:Cd,getScale:So,isElement:ue,isRTL:Sd};function ua(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function $d(t,e,o){let n=null,i,s=xe(t);function r(){var u;clearTimeout(i),(u=n)==null||u.disconnect(),n=null}function a(u,h){u===void 0&&(u=!1),h===void 0&&(h=1),r();let p=t.getBoundingClientRect(),{left:m,top:g,width:C,height:_}=p;if(u||e(),!C||!_)return;let M=Zo(g),D=Zo(s.clientWidth-(m+C)),W=Zo(s.clientHeight-(g+_)),Q=Zo(m),ht={rootMargin:-M+"px "+-D+"px "+-W+"px "+-Q+"px",threshold:de(0,ve(1,h))||1},xt=!0;function N(X){let H=X[0].intersectionRatio;if(!ua(p,t.getBoundingClientRect()))return a();if(H!==h){if(!xt)return a();H?a(!1,H):i=setTimeout(()=>{a(!1,1e-7)},1e3)}xt=!1}try{n=new IntersectionObserver(N,{...ht,root:s.ownerDocument})}catch{n=new IntersectionObserver(N,ht)}n.observe(t)}let l=Vt(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),r()}}function pa(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:i=!0,ancestorResize:s=!0,elementResize:r=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=es(t),u=i||s?[...c?Te(c):[],...e?Te(e):[]]:[];u.forEach(M=>{i&&M.addEventListener("scroll",o),s&&M.addEventListener("resize",o)});let h=c&&a?$d(c,o,s):null,p=-1,m=null;r&&(m=new ResizeObserver(M=>{let[D]=M;D&&D.target===c&&m&&e&&(m.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var W;(W=m)==null||W.observe(e)})),o()}),c&&!l&&m.observe(c),e&&m.observe(e));let g,C=l?io(t):null;l&&_();function _(){let M=io(t);C&&!ua(C,M)&&o(),C=M,g=requestAnimationFrame(_)}return o(),()=>{var M;u.forEach(D=>{i&&D.removeEventListener("scroll",o),s&&D.removeEventListener("resize",o)}),h?.(),(M=m)==null||M.disconnect(),m=null,l&&cancelAnimationFrame(g)}}var ha=Zr;var ma=Jr,fa=Gr,os=Qr;var ga=Xr;var ba=(t,e,o)=>{let n=new Map,i=o??{},s={...en,...i.platform,_c:n};return Kr(t,e,{...i,platform:s})};function va(t){return Ed(t)}function ns(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Ed(t){for(let e=t;e;e=ns(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=ns(t);e;e=ns(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||ko(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wa(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Ad=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ct=class extends ut{constructor(){super(...arguments),this.localize=new At(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,i=0,s=0,r=0,a=0,l=0,c=0,u=0;o?t.top<e.top?(n=t.left,i=t.bottom,s=t.right,r=t.bottom,a=e.left,l=e.top,c=e.right,u=e.top):(n=e.left,i=e.bottom,s=e.right,r=e.bottom,a=t.left,l=t.top,c=t.right,u=t.top):t.left<e.left?(n=t.right,i=t.top,s=e.left,r=e.top,a=t.right,l=t.bottom,c=e.left,u=e.bottom):(n=e.right,i=e.top,s=t.left,r=t.top,a=e.right,l=e.bottom,c=t.left,u=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${s}px`),this.style.setProperty("--hover-bridge-top-right-y",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${u}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Ad,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||wa(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=pa(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[ha({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(os({apply:({rects:n})=>{let i=this.sync==="width"||this.sync==="both",s=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${n.reference.width}px`:"",this.popup.style.height=s?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!wa(this.anchor)&&this.boundary==="scroll"&&(e=Te(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(fa({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(ma({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(os({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(ga({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>en.getOffsetParent(n,va):en.getOffsetParent;ba(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...en,getOffsetParent:o}}).then(({x:n,y:i,middlewareData:s,placement:r})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[r.split("-")[0]];if(this.setAttribute("data-current-placement",r),Object.assign(this.popup.style,{left:`${n}px`,top:`${i}px`}),this.arrow){let c=s.arrow.x,u=s.arrow.y,h="",p="",m="",g="";if(this.arrowPlacement==="start"){let C=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";h=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?C:"",g=a?"":C}else if(this.arrowPlacement==="end"){let C=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":C,g=a?C:"",m=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",h=typeof u=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof c=="number"?`${c}px`:"",h=typeof u=="number"?`${u}px`:"");Object.assign(this.arrowEl.style,{top:h,right:p,bottom:m,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Dr)}render(){return q`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${pt({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${pt({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?q`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ct.css=Nr;d([K(".popup")],ct.prototype,"popup",2);d([K(".arrow")],ct.prototype,"arrowEl",2);d([f({attribute:!1,type:Boolean})],ct.prototype,"SUPPORTS_POPOVER",2);d([f()],ct.prototype,"anchor",2);d([f({type:Boolean,reflect:!0})],ct.prototype,"active",2);d([f({reflect:!0})],ct.prototype,"placement",2);d([f()],ct.prototype,"boundary",2);d([f({type:Number})],ct.prototype,"distance",2);d([f({type:Number})],ct.prototype,"skidding",2);d([f({type:Boolean})],ct.prototype,"arrow",2);d([f({attribute:"arrow-placement"})],ct.prototype,"arrowPlacement",2);d([f({attribute:"arrow-padding",type:Number})],ct.prototype,"arrowPadding",2);d([f({type:Boolean})],ct.prototype,"flip",2);d([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],ct.prototype,"flipFallbackPlacements",2);d([f({attribute:"flip-fallback-strategy"})],ct.prototype,"flipFallbackStrategy",2);d([f({type:Object})],ct.prototype,"flipBoundary",2);d([f({attribute:"flip-padding",type:Number})],ct.prototype,"flipPadding",2);d([f({type:Boolean})],ct.prototype,"shift",2);d([f({type:Object})],ct.prototype,"shiftBoundary",2);d([f({attribute:"shift-padding",type:Number})],ct.prototype,"shiftPadding",2);d([f({attribute:"auto-size"})],ct.prototype,"autoSize",2);d([f()],ct.prototype,"sync",2);d([f({type:Object})],ct.prototype,"autoSizeBoundary",2);d([f({attribute:"auto-size-padding",type:Number})],ct.prototype,"autoSizePadding",2);d([f({attribute:"hover-bridge",type:Boolean})],ct.prototype,"hoverBridge",2);ct=d([lt("wa-popup")],ct);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ce=class extends ut{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Wn(t.target)?.classList.add("button-focus")}handleBlur(t){Wn(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Wn(t.target)?.classList.add("button-hover")}handleMouseOut(t){Wn(t.target)?.classList.remove("button-hover")}render(){return q`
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
    `}};Ce.css=[ya];d([K("slot")],Ce.prototype,"defaultSlot",2);d([kt()],Ce.prototype,"disableRole",2);d([kt()],Ce.prototype,"hasOutlined",2);d([f()],Ce.prototype,"label",2);d([f({reflect:!0})],Ce.prototype,"orientation",2);d([Z(["label","disableRole"])],Ce.prototype,"handleLabelChange",1);Ce=d([lt("wa-button-group")],Ce);function Wn(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xa=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bt=class extends ut{constructor(){super(...arguments),this.localize=new At(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let i=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(i)?!0:n instanceof Mt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new bo;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Xi(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ki(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new yo)}else{let e=new vo;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Xi(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ki(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new wo)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Ee(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Ee(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return q`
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
          class=${pt({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Bt.css=xa;d([K("details")],Bt.prototype,"details",2);d([K("summary")],Bt.prototype,"header",2);d([K(".body")],Bt.prototype,"body",2);d([K(".expand-icon-slot")],Bt.prototype,"expandIconSlot",2);d([kt()],Bt.prototype,"isAnimating",2);d([f({type:Boolean,reflect:!0})],Bt.prototype,"open",2);d([f()],Bt.prototype,"summary",2);d([f({reflect:!0})],Bt.prototype,"name",2);d([f({type:Boolean,reflect:!0})],Bt.prototype,"disabled",2);d([f({reflect:!0})],Bt.prototype,"appearance",2);d([f({attribute:"icon-placement",reflect:!0})],Bt.prototype,"iconPlacement",2);d([Z("open",{waitUntilFirstUpdate:!0})],Bt.prototype,"handleOpenChange",1);Bt=d([lt("wa-details")],Bt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ca=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*is(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*is(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ka(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&_d(e)})}var Td=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Md=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),zd=t=>{let e=t?.localName;if(!e||!!!Td.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!Md.get(n)};function _d(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(i=>i.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(zd).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Rd(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var ss=typeof window<"u"&&"ontouchstart"in window,on=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!ss&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Rd(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,i))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,i="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,i)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),ss&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),ss&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var La="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Sa=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=La[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function te(t,e,o){let n=i=>Object.is(i,-0)?0:i;return t<e?n(e):t>o?n(o):n(t)}function $a(t=""){return`${t}${Sa()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ea="important",Od=" !"+Ea,so=Oe(class extends fe{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let i=e[n];if(i!=null){this.ft.add(n);let s=typeof i=="string"&&i.endsWith(Od);n.includes("-")||s?o.setProperty(n,s?i.slice(0,-11):i,s?Ea:""):o[n]=i}}return Rt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rs(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var Fd=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,i,s,r)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(s),a.step=String(r),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,i=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let s=rs(n,t.min,t.step),r=rs(i,t.min,t.step);if(s||r){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=s?n:i;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&rs(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),J=class extends Mt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Pe(this,"hint","label"),this.localize=new At(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Fd()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return te(e,this.min,this.max)}let t=this._value??this.defaultValue;return te(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){ge(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new on(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new on(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new on(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),i=Math.abs(n-this.minValue),s=Math.abs(n-this.maxValue);if(i===s)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let r=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let u=l>c!==r&&!a||l<c&&a;this.activeThumb=u?"max":"min"}else this.activeThumb=i<=s?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new on(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=te(this.minValue,this.min,this.maxValue),this.maxValue=te(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=te(t,o,n);let i=s=>(String(s).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:i,right:s,bottom:r,left:a,height:l,width:c}=this.trackBoundingClientRect,u=n?e:t,h=n?{start:i,end:r,size:l}:{start:a,end:s,size:c},m=(n||o?h.end-u:u-h.start)/h.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,i=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let s=Math.max(n+(this.max-this.min)/10,n+this.step);i=this.clampAndRoundToStep(s);break;case"PageDown":t.preventDefault();let r=Math.min(n-(this.max-this.min)/10,n-this.step);i=this.clampAndRoundToStep(r);break;case"Enter":ka(t,this);return}i!==n&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=te(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),i=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),i!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of is())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=te(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=te(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),s=pt({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),r=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)r.push(this.getPercentageFromValue(p));let a=q`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${pt({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=q`
      <div
        id="hint"
        part="hint"
        class=${pt({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?q`
          <div id="markers" part="markers">
            ${r.map(p=>q`<span part="marker" class="marker" style=${so({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",u=i?q`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",h=(p,m)=>this.withTooltip?q`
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
          `:"";if(this.isRange){let p=te(this.getPercentageFromValue(this.minValue),0,100),m=te(this.getPercentageFromValue(this.maxValue),0,100);return q`
        ${a}

        <div id="slider" part="slider" class=${s}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${so({"--start":`${Math.min(p,m)}%`,"--end":`${Math.max(p,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${so({"--position":`${p}%`})}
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
              style=${so({"--position":`${m}%`})}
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

          ${u} ${l}
        </div>

        ${h("thumb-min",this.minValue)} ${h("thumb-max",this.maxValue)}
      `}else{let p=te(this.getPercentageFromValue(this.value),0,100),m=te(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return q`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${s}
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
              style=${so({"--start":`${m}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${so({"--position":`${p}%`})}></span>
          </div>

          ${u} ${l}
        </div>

        ${h("thumb",this.value)}
      `}}};J.formAssociated=!0;J.observeSlots=!0;J.css=[be,go,Ca];d([K("#slider")],J.prototype,"slider",2);d([K("#thumb")],J.prototype,"thumb",2);d([K("#thumb-min")],J.prototype,"thumbMin",2);d([K("#thumb-max")],J.prototype,"thumbMax",2);d([K("#track")],J.prototype,"track",2);d([K("#tooltip")],J.prototype,"tooltip",2);d([f()],J.prototype,"label",2);d([f({attribute:"hint"})],J.prototype,"hint",2);d([f({reflect:!0})],J.prototype,"name",2);d([f({type:Number,attribute:"min-value"})],J.prototype,"minValue",2);d([f({type:Number,attribute:"max-value"})],J.prototype,"maxValue",2);d([f({attribute:"value",reflect:!0,type:Number})],J.prototype,"defaultValue",2);d([kt()],J.prototype,"value",1);d([f({type:Boolean,reflect:!0})],J.prototype,"range",2);d([f({type:Boolean})],J.prototype,"disabled",2);d([f({type:Boolean,reflect:!0})],J.prototype,"readonly",2);d([f({reflect:!0})],J.prototype,"orientation",2);d([f({reflect:!0})],J.prototype,"size",2);d([Z("size")],J.prototype,"handleSizeChange",1);d([f({attribute:"indicator-offset",type:Number})],J.prototype,"indicatorOffset",2);d([f({type:Number})],J.prototype,"min",2);d([f({type:Number})],J.prototype,"max",2);d([f({type:Number})],J.prototype,"step",2);d([f({type:Boolean})],J.prototype,"autofocus",2);d([f({attribute:"tooltip-distance",type:Number})],J.prototype,"tooltipDistance",2);d([f({attribute:"tooltip-placement",reflect:!0})],J.prototype,"tooltipPlacement",2);d([f({attribute:"with-markers",type:Boolean})],J.prototype,"withMarkers",2);d([f({attribute:"with-tooltip",type:Boolean})],J.prototype,"withTooltip",2);d([f({attribute:"with-label",type:Boolean})],J.prototype,"withLabel",2);d([f({attribute:"with-hint",type:Boolean})],J.prototype,"withHint",2);d([f({attribute:!1})],J.prototype,"valueFormatter",2);J=d([lt("wa-slider")],J);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Aa=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ta(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Lt=class extends ut{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Bn(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&Ta(this.anchor,e)),n=!!(e&&Ta(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=$a("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),xo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(s=>s!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new bo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),In(this)),this.body.hidden=!1,this.popup.active=!0,await Co(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new yo)}else{let t=new vo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),xo(this),await Co(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new wo)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Ee(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Ee(this,"wa-after-hide")}render(){return q`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${pt({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Lt.css=Aa;Lt.dependencies={"wa-popup":ct};d([K("slot:not([name])")],Lt.prototype,"defaultSlot",2);d([K(".body")],Lt.prototype,"body",2);d([K("wa-popup")],Lt.prototype,"popup",2);d([f()],Lt.prototype,"placement",2);d([f({type:Boolean,reflect:!0})],Lt.prototype,"disabled",2);d([f({type:Number})],Lt.prototype,"distance",2);d([f({type:Boolean,reflect:!0})],Lt.prototype,"open",2);d([f({type:Number})],Lt.prototype,"skidding",2);d([f({attribute:"show-delay",type:Number})],Lt.prototype,"showDelay",2);d([f({attribute:"hide-delay",type:Number})],Lt.prototype,"hideDelay",2);d([f()],Lt.prototype,"trigger",2);d([f({attribute:"without-arrow",type:Boolean,reflect:!0})],Lt.prototype,"withoutArrow",2);d([f()],Lt.prototype,"for",2);d([kt()],Lt.prototype,"anchor",2);d([Z("open",{waitUntilFirstUpdate:!0})],Lt.prototype,"handleOpenChange",1);d([Z("for")],Lt.prototype,"handleForChange",1);d([Z(["distance","placement","skidding"])],Lt.prototype,"handleOptionsChange",1);d([Z("disabled")],Lt.prototype,"handleDisabledChange",1);Lt=d([lt("wa-tooltip")],Lt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ma=G`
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
 */var za=Oe(class extends fe{constructor(t){if(super(t),t.type!==Jt.PROPERTY&&t.type!==Jt.ATTRIBUTE&&t.type!==Jt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Mr(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Rt||e===dt)return e;let o=t.element,n=t.name;if(t.type===Jt.PROPERTY){if(e===o[n])return Rt}else if(t.type===Jt.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Rt}else if(t.type===Jt.ATTRIBUTE&&o.getAttribute(n)===e+"")return Rt;return zr(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tt=class extends Mt{constructor(){super(...arguments),this.hasSlotController=new Pe(this,"hint"),this.localize=new At(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Mn()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){ge(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:za(this.checked);return q`
      <label
        part="base switch"
        class=${pt({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Nt(this.name)}
          value=${Nt(this.value)}
          .checked=${Nt(n)}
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
        class=${pt({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};Tt.shadowRootOptions={...Mt.shadowRootOptions,delegatesFocus:!0};Tt.css=[go,be,Ma];d([K('input[type="checkbox"]')],Tt.prototype,"input",2);d([f()],Tt.prototype,"title",2);d([f({reflect:!0})],Tt.prototype,"name",2);d([f({reflect:!0})],Tt.prototype,"value",1);d([f({reflect:!0})],Tt.prototype,"size",2);d([Z("size")],Tt.prototype,"handleSizeChange",1);d([f({type:Boolean})],Tt.prototype,"disabled",2);d([f({type:Boolean,attribute:!1})],Tt.prototype,"checked",1);d([f({type:Boolean,attribute:"checked",reflect:!0})],Tt.prototype,"defaultChecked",2);d([f({type:Boolean,reflect:!0})],Tt.prototype,"required",2);d([f({attribute:"hint"})],Tt.prototype,"hint",2);d([f({attribute:"with-hint",type:Boolean})],Tt.prototype,"withHint",2);d([Z(["checked","defaultChecked"])],Tt.prototype,"handleStateChange",1);d([Z("disabled",{waitUntilFirstUpdate:!0})],Tt.prototype,"handleDisabledChange",1);Tt=d([lt("wa-switch")],Tt);Tt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _a='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ra='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Oa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Fa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Pa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ia='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Ba='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Da='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Na='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Va='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Ha='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Ua='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var ja='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var qa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Wa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ya='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Ka='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Xa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Ga='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Za='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Yn={"chevron-down":_a,"chevron-up":Ra,"chevron-left":Oa,"chevron-right":Fa,check:Pa,xmark:Ia,"circle-xmark":Ba,minus:Da,plus:Na,eye:Va,"eye-slash":Ha,"grip-vertical":Ua,ellipsis:ja,"arrow-up":qa,"arrow-down":Wa,"arrow-left":Ya,"arrow-right":Ka,trash:Xa,pencil:Ga,undo:Za},Ja=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Fn("system",{resolver:(t,e,o,n)=>Yn[t]?Ja(Yn[t]):jo.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Fn("default",{resolver:t=>Ja(Yn[t]??Yn.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var Qa=matchMedia("(prefers-color-scheme: dark)"),tl=()=>document.documentElement.classList.toggle("wa-dark",Qa.matches);tl();Qa.addEventListener("change",tl);var qt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],el={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},ol={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},nl={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Kn=["topLeft","topRight","bottomRight","bottomLeft"],il={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},sl=120,rl={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},al={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},ll={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},cl={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},dl={top:"Top",center:"Center",bottom:"Bottom"};function ul(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var ro={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Xn=Object.keys(ro),as={words:"Words",emoji:"Emoji",both:"Emoji and words"},pl=30;function Gn(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var Zn={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link"},Jn=["fact","link","text"],nn={pill:"Pill",box:"Box",line:"Plain line"},sn={pill:"Pill",button:"Button",text:"Plain text link"},ou=40,$o=999;function Qn(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var ti=400;function ei(t){return t.trim().length>0&&t.length<=ti&&!/[<>]/.test(t)}function Eo(t){return t.trim().length>0&&t.length<=ou&&!/[<>]/.test(t)}var ls=24,rn={start:"Left",center:"Center",end:"Right",between:"Spread out"},ee=80;function Ne(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function cs(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function hl(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function ml(t,e,o){if(o.includes("|"))return o.split("|").some(n=>ml(t,e,n));if(o.startsWith("raw:"))return hl(e,o).trim()!=="";if(o.startsWith("field:"))return cs(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function ao(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,i=t;for(let s="";s!==i;)s=i,i=i.replace(n,(r,a,l,c)=>ml(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(u=>u.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(i=i.replace(/\{\{([\w:.-]+)\}\}/g,(s,r)=>{if(r.startsWith("raw:"))return hl(o,r);if(r==="board.name")return Ne(e.board.name);if(r==="board.tagline")return Ne(e.board.tagline);if(r.startsWith("field:")){let a=cs(e,r.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(r.startsWith("fieldlink:")){let a=cs(e,r.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${r}}}`)}),/\{\{[#/]?[\w:.-]/.test(i))throw new Error("Unclosed or malformed placeholder left in template");return i}function oi(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function ni(t){return`${Math.round(t*1e3)/10}%`}function ii(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function nu(t){return t.shape==="radial"?`radial-gradient(circle at center, ${t.from}, ${t.to})`:`linear-gradient(${t.angle}deg, ${t.from}, ${t.to})`}function ds(t,e,o,n){return[...n?[`--bg-image: ${nu(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${ni(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${ni(o.panel)}, transparent);`]}var iu={compact:.75,cozy:1,spacious:1.3},su={none:0,soft:.08,strong:.25};function oe(t){return`${Math.round(t*100)/100}px`}function fl(t){let e=t.tokens,o=e.typography,n=iu[e.shape.density],i=su[e.shape.shadow],s=[`--font-decorative: ${oi(o.headingFont)}, serif;`,`--font-display: ${oi(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${oi(o.bodyFont)}, sans-serif;`,`--font-size-base: ${oe(o.baseSizePx)};`,`--font-size-small: ${oe(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${oe(o.baseSizePx)};`,`--font-size-large: ${oe(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${oe(4*n)};`,`--spacing-sm: ${oe(8*n)};`,`--spacing-md: ${oe(16*n)};`,`--spacing-lg: ${oe(24*n)};`,`--spacing-xl: ${oe(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${oe(e.shape.radiusPx)};`,`--radius-md: ${oe(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${oe(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${i});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${i});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${i*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${i*2});`,`--bg-image: ${t.images.background&&ii(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],r=e.themes,a=r[r.defaultTheme],l=[],c=e.backgroundDim,u=g=>ii(t)==="gradient"?e.backdrop.gradient[g]:void 0;l.push(`:root {
  ${[...s,...ds(a,c[r.defaultTheme],e.panelOpacity[r.defaultTheme],u(r.defaultTheme))].join(`
  `)}
}`);for(let g of["light","dark"]){let C=r[g];C&&l.push(`:root[data-theme="${g}"] {
  ${ds(C,c[g],e.panelOpacity[g],u(g)).join(`
  `)}
}`)}if(r.light&&r.dark)for(let g of["light","dark"]){let C=r[g];l.push(`@media (prefers-color-scheme: ${g}) {
  :root:has(#redirect-screen) {
    ${ds(C,c[g],e.panelOpacity[g],u(g)).join(`
    `)}
  }
}`)}let h=g=>Object.entries(e.groupColors).map(([C,_])=>`--group-${C}: ${typeof _=="string"?_:_[g]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${h(r.defaultTheme).join(`
  `)}
}`);for(let g of["light","dark"])r[g]&&l.push(`:root[data-theme="${g}"] {
  ${h(g).join(`
  `)}
}`)}for(let g of Object.keys(e.groupColors)){let C=`.group-${g}`;l.push(`${C},
${C} a:link,
${C} a:visited,
${C} a:hover,
${C} a:focus,
${C} a:active {
  color: var(--group-${g});
}`)}let p={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[g,C]of Object.entries(e.shape.corners??{})){let _=Kn.filter(W=>C[W]!==void 0);if(!_.length)continue;let M=_.map(W=>`  border-${p[W]}-radius: ${oe(C[W])} !important;`).join(`
`),D=g==="header"||g==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${g} {
${M}${D}
}`)}let m=Object.entries(e.positions??{});if(m.length){let g=m.map(([C,{x:_,y:M}])=>{let D=ni(_),W=ni(M);return`  [data-mw-move="${C}"] {
    position: absolute;
    left: calc(16px + (100% - 32px) * ${_});
    top: calc(16px + (100% - 32px) * ${M});
    transform: translate(-${D}, -${W});
    margin: 0;
  }`});l.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${g.join(`
`)}
}`)}for(let[g,C]of Object.entries(e.avatars??{})){let _=au(C);_.length&&l.push(`.mw-av-${g} img:not([aria-hidden="true"] img) {
${_.map(M=>`  ${M} !important;`).join(`
`)}
}`)}for(let[g,C]of Object.entries(e.typography.spotFonts??{})){let _=ol[g];_&&l.push(`${_} {
  font-family: ${oi(C)}, var(--font-body) !important;
}`)}return l.join(`

`)+`
`}function gl(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{})].filter(i=>!!i))].map(i=>`family=${encodeURIComponent(i).replace(/%20/g,"+")}`).join("&")}&display=swap`}var ru={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function au(t){let e=[],o=`var(${ru[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var ps=["none","botanical","celestial","deco","minimal"];function lu(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var at=t=>Number(t.toFixed(2));function ae(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Ft(t,e,o,n,i){let s=o*Math.PI/180,r=t+Math.cos(s)*n,a=e+Math.sin(s)*n,l=n*.38,c=-Math.sin(s)*l,u=Math.cos(s)*l,h=(t+r)/2,p=(e+a)/2;if(!i)return`<path fill="#000" stroke="none" d="M${at(t)} ${at(e)} Q${at(h+c)} ${at(p+u)} ${at(r)} ${at(a)} Q${at(h-c)} ${at(p-u)} ${at(t)} ${at(e)}Z"/>`;let m=-Math.sin(s)*.45,g=Math.cos(s)*.45,C=(_,M,D)=>`M${at(t+_)} ${at(e+M)} Q${at(h+c*D+_)} ${at(p+u*D+M)} ${at(r)} ${at(a)} L${at(t+_)} ${at(e+M)}Z`;return`<path fill="#000" stroke="none" d="${C(m,g,1)} ${C(-m,-g,-1)}"/>`}function us(t,e,o){return`M${at(t-o)} ${at(e)} a${o} ${o} 0 1 0 ${at(o*2)} 0 a${o} ${o} 0 1 0 ${at(-o*2)} 0Z`}function Ao(t,e,o,n,i,s=0,r=-90){let a=[];for(let c=0;c<o*2;c++){let u=c%2===0?n:i,h=(r+c*180/o)*Math.PI/180;a.push(`${at(t+Math.cos(h)*u)} ${at(e+Math.sin(h)*u)}`)}let l=`M${a.join(" L")}Z`;return s>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${us(t,e,s)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function cu(t,e){let o=e>.6,n=1+Math.round(e*3),i=t()<.5,s=t()<.5?1:3,r='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';s===1?r+=Ft(12,16,-60,9,o)+Ft(12,12,-120,9,o):r+=Ft(12,18,-35,8,o)+Ft(12,14,-145,8,o)+Ft(12,10,-90,7,o),i&&e>.3&&(r+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let u=1;u<=n;u++){let h=u*(70/(n+1));a+=Ft(100-h-10,10,-150-t()*20,8,o),a+=Ft(100+h+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=Ft(100,12,-90,10,o)+Ft(100,12,-45,9,o)+Ft(100,12,-135,9,o),i&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ft(100,16,-60,12,o)+Ft(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let u=0;u<5;u++)a+=Ft(100,12,-90+u*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${us(100,12,3)} ${us(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ft(6,30,-20,9,o)+Ft(18,8,70,9,o),e>.4&&(c+=Ft(9,18,-45,8,o)+Ft(30,6,30,8,o)),{divider:ae(200,24,a),mark:ae(24,24,r),corner:ae(48,48,c)}}function du(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,i=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Ao(19,6,4,2.6,.9):Ao(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),s=2+Math.round(e*4),r='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<s;c++){let u=14+c*(62/s);r+=Ao(u,12+(t()-.5)*6,4,1.8+t()*1.4,.7),r+=Ao(200-u,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}r+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Ao(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let u=c/l,h=(1-u)*(1-u)*4+2*(1-u)*u*6+u*u*40,p=(1-u)*(1-u)*40+2*(1-u)*u*6+u*u*4;a+=Ao(h,p,4,c%2?2:3.2,.9)}return{divider:ae(200,24,r),mark:ae(24,24,i),corner:ae(48,48,a)}}function uu(t,e){let o=3+Math.round(e*4),n=t()<.6,i=(u,h,p)=>{let g="";for(let C=0;C<o;C++){let _=Math.PI-C*Math.PI/o-(C===0?0:.035),M=Math.PI-(C+1)*Math.PI/o+(C===o-1?0:.07/2);g+=`M${at(u)} ${at(h)} L${at(u+Math.cos(_)*p)} ${at(h-Math.sin(_)*p)} A${p} ${p} 0 0 1 ${at(u+Math.cos(M)*p)} ${at(h-Math.sin(M)*p)}Z `}return`<path fill="#000" stroke="none" d="${g.trim()}"/>`},s=(u,h,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${u} ${h-p} L${u+p} ${h} L${u} ${h+p} L${u-p} ${h}Z M${u} ${h-p/2} L${u+p/2} ${h} L${u} ${h+p/2} L${u-p/2} ${h}Z M${u} ${h-p/5} L${u+p/5} ${h} L${u} ${h+p/5} L${u-p/5} ${h}Z"/>`,r=n?i(12,20,10):s(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?i(100,18,10):s(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let u=0;u<l;u++){let h=4+u*6;c+=`<path stroke-width="1.2" d="M${h} 44 V${h} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:ae(200,24,a),mark:ae(24,24,r),corner:ae(48,48,c)}}function pu(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,i=n(12,12,4),s='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(s+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(s+=n(94,12,1)+n(106,12,1));let r='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(r+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:ae(200,24,s),mark:ae(24,24,i),corner:ae(48,48,r)}}function bl(t){let e=t.family;if(!ps.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=lu(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),i=e==="botanical"?cu(o,n):e==="celestial"?du(o,n):e==="deco"?uu(o,n):pu(o,n);return{...i,corner:hu(i.corner)}}function hu(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${at(Number(o)*1.9)}"`)}var mu=["forums","posts","profile","topics","members","stats"];function an(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=fu(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...mu]:[]}}function vl(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function fu(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var gu=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function wl(t,e){return gu.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function si(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function bu(t,e,o){let n=e.modifiers??{};for(let s of Object.keys(o))if(!(s in n))throw new Error(`${e.id} has no option "${s}"`);let i=e.bodyClass?[e.bodyClass]:[];for(let[s,r]of Object.entries(n)){let a=o[s]??r.default;if(!r.values.includes(a))throw new Error(`${e.id} option "${s}" must be one of ${r.values.join(", ")}, not ${String(a)}`);i.push(`mw-${t.toLowerCase()}-${s}-${String(a)}`)}return i}function yl(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var vu=["above","under","left","right","footer"];function xl(t){let e=Object.fromEntries(vu.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,i,s)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(s)||(e[`zone-${i}`]+=s),"")),...e}}function wu(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Cl(t,e,o){let n=[],i=qt.flatMap(M=>bu(M,e[M].manifest,t.parts[M].modifiers));for(let M of qt)i.push(`mw-part-${M}-${t.parts[M].part.split(".").pop()}`);let s=t.tokens.forumImages,r=s.style==="auto"?e.index.manifest.forumImageDefault??"banner":s.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=s.place==="auto"||!s.place?e.index.manifest.forumImagePlace??"auto":s.place,c=l==="left"||l==="right"||l==="alternate",u=s.shape==="auto"?c&&r!=="thumbnail"?"landscape":a[r]:s.shape;i.push(`mw-forumimg-${r}`,`mw-forumimg-shape-${u}`,`mw-forumimg-focus-${s.focus}`,`mw-forumimg-place-${l}`);let h=t.tokens.ornament,p=bl(h);p&&i.push(`mw-ornament-${h.family}`,...vl(an(h)));for(let[M,D]of Object.entries(p??{})){let W=wl(M,D);W&&n.push({check:"ornament",message:W})}let m=p?`:root {
  --orn-divider: ${si(p.divider)};
  --orn-mark: ${si(p.mark)};
  --orn-corner: ${si(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,g=t.tokens.themes,C={"theme-init":o.themeInit.trim(),"fonts-href":gl(t),"body-class":i.join(" "),"theme-toggle":g.light&&g.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":ao(o.baseJs,t,{"default-theme":g.defaultTheme,"toggle-config":wu(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[fl(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...qt.map(M=>e[M].css)].join(`
`),bodyClasses:i,raw:C,issues:n}}var yu=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`);function ze(t,e){let o=[],n=0;return t.forEach((i,s)=>{let r=e?.row?.[s];for(s>0&&(r===void 0||r>n)&&(n+=1);o.length<=n;)o.push({items:[]});let a=e?.nudge?.[String(s)];o[n].items.push({entry:i,...a&&(a[0]||a[1])?{nudge:[ri(a[0]),ri(a[1])]}:{}})}),o.forEach((i,s)=>{let r=e?.align?.[String(s)];r&&Object.hasOwn(rn,r)&&(i.align=r)}),o.filter(i=>i.items.length)}var ri=t=>Math.max(-ee,Math.min(ee,Math.round(Number(t)||0)));function xu(t){let e=[],o=[],n={},i={};t.filter(a=>a.items.length).forEach((a,l)=>{a.align&&(n[String(l)]=a.align);for(let c of a.items)c.nudge&&(c.nudge[0]||c.nudge[1])&&(i[String(e.length)]=[ri(c.nudge[0]),ri(c.nudge[1])]),e.push(c.entry),o.push(l)});let r={...o.every((a,l)=>a===l)?{}:{row:o},...Object.keys(n).length?{align:n}:{},...Object.keys(i).length?{nudge:i}:{}};return Object.keys(r).length?{list:e,layout:r}:{list:e}}function lo(t,e,o,n){let i=t.map(a=>({...a,items:a.items.slice()})),s=i[e];if(!s||!s.items[o])return i;if(n==="left"||n==="right"){let a=n==="left"?o-1:o+1;return a<0||a>=s.items.length||([s.items[o],s.items[a]]=[s.items[a],s.items[o]]),i}let[r]=s.items.splice(o,1);if(s.items.length)i.splice(n==="up"?e:e+1,0,{items:[r]});else{let a=n==="up"?e-1:e+1;if(a<0||a>=i.length)return s.items.push(r),i;n==="up"?i[a].items.push(r):i[a].items.unshift(r),i.splice(e,1)}return i.filter(a=>a.items.length)}function Ll(t,e,o,n,i,s){if(e===n&&o===i)return t;let r=t.map(u=>({...u,items:u.items.slice()})),a=r[n]?.items[i],[l]=r[e]?.items.splice(o,1)??[];if(!l||!a)return t;let c=r.findIndex(u=>u.items.includes(a));if(s==="above"||s==="below")r.splice(s==="above"?c:c+1,0,{items:[l]});else{let u=r[c].items.indexOf(a);r[c].items.splice(s==="before"?u:u+1,0,l)}return r.filter(u=>u.items.length)}function To(t,e,o,n){let{list:i,layout:s}=xu(o);i.length===n.length&&i.every((l,c)=>l===n[c])?delete t.slots?.[e]:(t.slots??={})[e]=i,t.slots&&!Object.keys(t.slots).length&&delete t.slots,s?(t.layout??={})[e]=s:delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let a=t.pieces?.[e];if(a)for(let l of Object.keys(a))i.includes(l)||delete a[l];a&&!Object.keys(a).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function cn(t,e,o,n,i,s,r){if(e===i)return;let a=ze(t.slots?.[e]??o,t.layout?.[e]),l=ln(a,n);if(!l)return;let c=ze(t.slots?.[i]??s,t.layout?.[i]),u=r?ln(c,r.index):null;if(r&&!u)return;let[h]=a[l[0]].items.splice(l[1],1),p={entry:h.entry};u?r.where==="above"||r.where==="below"?c.splice(r.where==="above"?u[0]:u[0]+1,0,{items:[p]}):c[u[0]].items.splice(r.where==="before"?u[1]:u[1]+1,0,p):c.push({items:[p]}),To(t,e,a.filter(m=>m.items.length),o),To(t,i,c,s)}function ln(t,e){let o=0;for(let n=0;n<t.length;n++)for(let i=0;i<t[n].items.length;i++)if(o++===e)return[n,i];return null}function kl(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Sl(t,e,o,n){let i=0,s=e.map(r=>{let a=r.items.map(l=>{let c=o(l.entry);return l.nudge&&(c=kl(c,`data-mw-nudge style="--mw-nx:${l.nudge[0]}px;--mw-ny:${l.nudge[1]}px"`)),n&&(c=kl(c,`data-mw-piece="${n}.${i}"`)),i++,c});return a.length>1||r.align?`<div class="mw-row mw-row-${r.align??"start"}">${a.join(`
`)}</div>`:a[0]});return yu(t,s)}var $l=/\{\{label:(\w+)\|([^}]*)\}\}/g,Cu=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function ku(t){return[...t.matchAll($l)].map(e=>({role:e[1],label:e[2]}))}function El(t,e,o){let n=new Set(e.map(i=>i.role));for(let i of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(i))throw new Error(`${t} has no fact "${i}"`);for(let i of Object.values(o.labels??{}))if(!Eo(i))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(i=>o.hide?.includes(i.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function Lu(t,e){let o=new Set(e?.hide??[]);return t.replace(Cu,(n,i)=>o.has(i)&&n.includes(`{{label:${i}|`)?"":n).replace($l,(n,i,s)=>e?.labels?.[i]!==void 0?Ne(e.labels[i]):s)}function Su(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,i,s)=>o.has(i)?"":s).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,i,s)=>e?.labels?.[i]!==void 0?Ne(e.labels[i]):s)}function Al(t,e,o){for(let[n,i]of Object.entries(e.pieces??{}))for(let s of Object.keys(i))if(!o[n]?.includes(s))throw new Error(`${t.id} slot "${n}" has no "${s}" piece to set`);return(n,i)=>e.pieces?.[n]?.[i]}var ai=t=>typeof t=="string"?t:t.kind,$u=t=>Jn.includes(t),Eu={fact:"fact",link:"link"},Tl=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function hs(t,e){let o=ai(e);return Tl(e)?Eu[o]:t.blocks[o]}var Au=t=>Tl(t)?`${ai(t)}-styled`:ai(t);function Tu(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!ei(t.text))throw new Error("Bad words for a text piece");return}if(!Eo(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=$o))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!Qn(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?nn:sn;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function Ml(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,i,s)=>{let r=i??s;if(e.kind==="text"){if(r==="text")return Ne(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${r}}} does not fit a text piece`)}if(r==="label")return Ne(e.label);if(r==="style")return e.style?` mwb-s-${e.style}`:"";if(r==="href"&&e.kind==="link")return Ne(e.href);if(r==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${r}}} does not fit a ${e.kind}`)})}var Mu=/\{\{slot:([\w-]+)\}\}/g;function li(t,e){let o=t.slots??{},n=e.slots??{};for(let s of[...Object.keys(n),...Object.keys(e.layout??{})])if(!(s in o))throw new Error(`${t.id} has no slot "${s}"`);let i={};for(let[s,r]of Object.entries(o)){let a=n[s]??r.default;if(a.length>ls)throw new Error(`${t.id} slot "${s}" holds more than ${ls} pieces`);let l=new Set;for(let c of a){let u=ai(c);if(!(u in Zn))throw new Error(`Unknown piece "${u}"`);if(!r.blocks[u])throw new Error(`${t.id} slot "${s}" cannot hold "${u}"`);if($u(u)){Tu(c);continue}if(typeof c!="string")throw new Error(`"${u}" takes no settings`);if(l.has(u))throw new Error(`${t.id} slot "${s}" holds "${u}" twice`);l.add(u)}i[s]=a}return i}function zu(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function zl(t,e,o,n,i,s=!1){let r=li(o,n),a=Al(o,n,r),l=t,c=new Set;for(;/\{\{slot:/.test(l);)if(l=l.replace(Mu,(h,p)=>{if(c.has(p)&&e!=="wrapper")throw new Error(`${o.id} slot "${p}" shows twice`);return c.add(p),u(p)}),c.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l;function u(h){let p=zu(o,h,e);return Sl(p,ze(r[h],n.layout?.[h]),m=>{let g=i(hs(p,m));if(typeof m!="string")return Ml(g,m,_=>`<!-- |field_${_}| -->`);let C=a(h,m);return C&&El(`${o.id} slot "${h}" ${m}`,ku(g),C),Lu(g,C)},s?`${o.section}.${h}`:void 0)}}function _l(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let i=li(e,o),s=Al(e,o,i);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(r,a,l)=>{let c=new Map;for(let m of l.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))c.set(m[1],m[2]);let u=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],h=u?JSON.parse(u):{},p=i[a];if(!p)throw new Error(`${e.id} has no slot "${a}"`);return Sl(e.slots[a],ze(p,o.layout?.[a]),m=>{let g=c.get(Au(m))??"";if(typeof m!="string")return Ml(g,m,_=>h[_]??"");let C=s(a,m);return C&&El(`${e.id} slot "${a}" ${m}`,[...g.matchAll(/<mw-f k="(\w+)">/g)].map(_=>({role:_[1],label:""})),C),Su(g,C)},n?`${e.section}.${a}`:void 0)})}function Rl(t,e,o,n){if(!t.slots)return e;let i=li(t,o),s=new Set;for(let[a,l]of Object.entries(i))for(let c of l)s.add(hs(t.slots[a],c));let r=[...s].sort().map(n).filter(a=>a.trim());return r.length?[e,...r].join(`
`):e}function Ol(t,e,o){let n={...t.fields};if(!t.slots)return n;let i=li(t,e);for(let[s,r]of Object.entries(i))for(let a of r){let l=typeof a=="string"?e.pieces?.[s]?.[a]:void 0;for(let[c,u]of Object.entries(o(hs(t.slots[s],a))??{}))l?.hide?.includes(c)||(n[c]=l?.labels?.[c]?{...u,label:l.labels[c]}:u);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}var Fl=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Pl(t){let e=ro[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function _u(t,e){let o=ro[t],n=Fl(e?.words?.trim()||o.label),i=e?.emoji?.trim(),s=e&&i&&Gn(i)?e.show:"words";if(s==="words"&&n===o.label)return Pl(t);let r=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",s==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=s==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Fl(i)}</span>`,c=s==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:s==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${r} class='${a}' data-mw-btn='${t}'>${l}${c}</${r}>`}function Il(t,e){if(!e)return t;for(let o of Xn){let n=_u(o,e[o]),i=Pl(o);n!==i&&(t=Ru(t,i,n))}return t}function Ru(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}function Bl(t,e,o,n={}){let i={};for(let m of qt){let g=t.parts[m].part,C=e.parts[g];if(!C)throw new Error(`Preview data for ${g} is not loaded`);if(C.manifest.section!==m)throw new Error(`${g} is a ${C.manifest.section} part, not ${m}`);i[m]=C}let s=Object.fromEntries(qt.map(m=>{let g=i[m];return[m,{manifest:g.manifest,css:Rl(g.manifest,g.css,t.parts[m],C=>g.blocks[C]?.css??"")}]})),r=Cl(t,s,{...e.base,wrapper:""}),a=m=>i[m].pages[o],l={...e.page.cores,"core-CSS":`<style>
${r.css}
</style>`},c=m=>{let g=qt.find(D=>i[D].manifest.slot===m),C=g?a(g):void 0,_=C?.wrapper;if(!g||!_)return"";let M=i[g];return ao(zl(_,"wrapper",M.manifest,t.parts[g],D=>C.blocks?.[D]??M.blocks[D]?.html??"",n.markPieces),t,l)},u=qt.map(m=>{let g=a(m)?.crumbs;return g?ao(g,t,l):""}).join(""),h=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(m,g,C)=>{let _=a(g),M=_?.regions[Number(C)];if(M===void 0)throw new Error(`${i[g].manifest.id} has no region ${C} on the ${o} page`);let D=g;return ao(_l(M,i[D].manifest,t.parts[D],n.markPieces),t,_.values)}),p=ao(e.page.shell,t,{...r.raw,...l,"core-BOARD":h,...xl(c("header")),...yl(t,i.navigation.manifest,c("navigation")),crumbs:u,"license-comment":""});return p=Il(p,t.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:r.issues}}var Dl="A-Za-z0-9_-",ms=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,ci=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Nl(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function Vl(t,e=Math.random){let o=new Set;for(let p of t.matchAll(ms))for(let m of p[3].split(/\s+/))m&&o.add(m);let n=new Set,i=[];for(let p of t.matchAll(ci)){Nl(p[2],m=>(n.add(m),m));for(let m of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))i.push(m[1])}let s=t.replace(ci,"").replace(ms," "),r=p=>new RegExp(`(^|[^${Dl}])${p.replace(/[-]/g,"\\-")}($|[^${Dl}])`).test(s),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||i.some(g=>p.includes(g))||r(p))continue;let m;do m="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(p,m),a[m]=p}let u=p=>l.get(p)??p;return{html:t.replace(ms,(p,m,g,C)=>`${m}${g}${C.split(/(\s+)/).map(u).join("")}${g}`).replace(ci,(p,m,g,C)=>m+Nl(g,u)+C),map:a}}function Hl(t){return t.replace(ci,(e,o,n,i)=>{let s=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,r=>r.startsWith("/*")?"":r);return o+s.replace(/\n\s*\n+/g,`
`).trim()+i})}function di(t){return t.split(/[:(]/)[0].trim()}var fs=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function Ou(t,e,o){let n=fs(o);if(!n.length)return 0;let i=[fs(di(e)),fs(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],s=0;for(let r of i){if(!r.length)continue;if(r.join(" ")===n.join(" "))return 1;let a=r.filter(l=>n.includes(l)).length;s=Math.max(s,a/Math.max(r.length,n.length))}return s}function Ul(t,e,o={}){let n={},i=new Set;for(let[r,a]of Object.entries(o))r in t&&(n[r]=a,i.add(a));let s=[];for(let[r,a]of Object.entries(t))if(!(r in n||r.startsWith("field_")))for(let l of e){let c=Ou(r,a.label,l.name);c>=.5&&s.push({role:r,id:l.id,s:c})}s.sort((r,a)=>a.s-r.s);for(let r of s)r.role in n||i.has(r.id)||(n[r.role]=r.id,i.add(r.id));return n}function jl(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Fu={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function ql(t,e){return Object.entries(t).map(([o,n])=>{let i=o.match(/^field_(\d+)$/),s=i?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),r=n.label.indexOf(":"),a=i||r<0?"":n.label.slice(r+1).trim();return{role:o,name:s,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Fu[n.kind],field:i?Number(i[1]):e[o]??null}})}var dn=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Wl(t,e){let o=e.filter(s=>s.field!==null),n=e.filter(s=>s.field===null),i=s=>`<li><h3>${dn(s.name)}${s.field!==null?` <span class="num">field ${s.field}</span>`:""}</h3>${s.about?`<p>${dn(s.about)}</p>`:""}<p class="kind">${dn(s.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${dn(t)}: field sheet</title>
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
<h1>${dn(t)}: field sheet</h1>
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
`}function ui(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function Mo(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function gs(t){let{r:e,g:o,b:n}=ui(t);return .2126*Mo(e)+.7152*Mo(o)+.0722*Mo(n)}function Wt(t,e){let o=gs(t),n=gs(e),[i,s]=o>=n?[o,n]:[n,o];return(i+.05)/(s+.05)}function zo(t){let{r:e,g:o,b:n}=ui(t),i=Mo(e),s=Mo(o),r=Mo(n),a=(i*.4124+s*.3576+r*.1805)/.95047,l=i*.2126+s*.7152+r*.0722,c=(i*.0193+s*.1192+r*.9505)/1.08883,u=g=>g>.008856?Math.cbrt(g):7.787*g+16/116,h=u(a),p=u(l),m=u(c);return{l:116*p-16,a:500*(h-p),b:200*(p-m)}}function Yl({r:t,g:e,b:o}){let n=i=>Math.round(Math.max(0,Math.min(255,i))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function un(t,e,o){let n=ui(t),i=ui(e);return Yl({r:n.r+(i.r-n.r)*o,g:n.g+(i.g-n.g)*o,b:n.b+(i.b-n.b)*o})}function _o(t,e,o=4.5){let i=e.every(s=>gs(s)<.18)?"#ffffff":"#000000";for(let s=0;s<=100;s++){let r=un(t,i,s/100);if(e.every(a=>Wt(r,a)>=o))return r}return i}function pn(t,e,o,n=4.5){for(let i=0;i<=100;i++){let s=un(t,o,i/100);if(e.every(r=>Wt(s,r)>=n))return s}return null}function pi(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,i=p=>p**3>.008856?p**3:(p-16/116)/7.787,s=i(o)*.95047,r=i(e),a=i(n)*1.08883,l=[s*3.2406+r*-1.5372+a*-.4986,s*-.9689+r*1.8758+a*.0415,s*.0557+r*-.204+a*1.057],[c,u,h]=l.map(p=>{let m=Math.max(0,Math.min(1,p));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return Yl({r:c,g:u,b:h})}var Ve=4.5,Kl=12,bs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function vs(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:un(o.background,o.panel??o.surface,n.panel),card:un(o.background,o.card??o.surfaceAlt,n.card)}}function Xl(t){let e=[];for(let o of["light","dark"]){let n=vs(t,o);if(!n)continue;for(let[s,r]of bs){let a=Wt(n[s],n[r]);a<Ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${s} on ${r} is ${a.toFixed(2)}:1, needs ${Ve}:1`})}let i=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(i)for(let[s,r]of[["start",i.from],["end",i.to]]){let a=Wt(n.text,r);a<Ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${s} color is ${a.toFixed(2)}:1, needs ${Ve}:1`})}for(let[s,r]of Object.entries(t.tokens.groupColors)){let a=typeof r=="string"?r:r[o];for(let l of["background","surface"]){let c=Wt(a,n[l]);c<Ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${s} color on ${l} is ${c.toFixed(2)}:1, needs ${Ve}:1`})}}for(let s of t.tokens.prefixes){let r=Wt(s.color,n.surface);r<Ve&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${s.label}" on surface is ${r.toFixed(2)}:1, needs ${Ve}:1`})}}return e}function Pu(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function Gl(t){let e=Pu(t);return e+1e-9<Kl?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${Kl}px`}]:[]}var Jl=/^#[0-9a-f]{6}$/,Iu=t=>Jl.test(t);function hi(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),Jl.test(e)?e:null}function Zl(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,i=(e&255)/255,s=Math.max(o,n,i),r=s-Math.min(o,n,i),a=0;return r&&(s===o?a=(n-i)/r%6:s===n?a=(i-o)/r+2:a=(o-n)/r+4,a*=60,a<0&&(a+=360)),{h:a,s:s?r/s:0,v:s}}function mi(t,e,o){let n=i=>{let s=(i+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(s,4-s,1)))*255)};return`#${[n(5),n(3),n(1)].map(i=>i.toString(16).padStart(2,"0")).join("")}`}function Bu(t,e=7){let o=zo(t);return Array.from({length:e},(n,i)=>pi({...o,l:92-77*i/(e-1)}))}function Du(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&Iu(o)).slice(0,12):[]}catch{return[]}}var _t=(t,e={},o)=>{let n=document.createElement(t);for(let[i,s]of Object.entries(e))n.setAttribute(i,s);return o!==void 0&&(n.textContent=o),n},fi=null;function gi(t){let e=hi(t.value)??"#000000",o=Zl(e),n=_t("div",{class:"cp"}),i=_t("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),s=_t("span",{class:"cp-chip","aria-hidden":"true"}),r=_t("span",{class:"cp-code"});i.append(s,r);let a=_t("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(i,a);let l=_t("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=_t("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let u=_t("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),h=_t("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=_t("div",{class:"cp-tools"});p.append(h);let m=window.EyeDropper;if(m){let N=_t("button",{type:"button",class:"cp-small"},"Pick from screen");N.addEventListener("click",()=>{new m().open().then(X=>{let H=hi(X.sRGBHex);H&&Q(H)}).catch(()=>{})}),p.append(N)}let g=_t("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),C=_t("div",{class:"cp-reuse"}),_=_t("p",{class:"cp-contrast","aria-live":"polite"}),M=_t("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,u,p,_t("p",{class:"cp-head"},"Lighter and darker"),g,C,_,M);let D=(N,X)=>{let H=_t("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${X} ${N}`,"aria-label":`${X} ${N}`});return H.style.background=N,N===e&&H.setAttribute("aria-current","true"),H.addEventListener("click",()=>Q(N)),H};function W(N=!1){s.style.background=e,r.textContent=e,i.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${mi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),N||(u.value=String(Math.round(o.h))),document.activeElement!==h&&(h.value=e),g.replaceChildren(...Bu(e).map((H,St)=>D(H,St<3?"Lighter":St>3?"Darker":"Middle")));let X=t.against?.();if(X){let H=Wt(e,X.hex);_.textContent=`Against ${X.label}: ${H.toFixed(1)} to 1. ${H>=4.5?"Easy to read.":H>=3?"Fine for big text only.":"Hard to read."}`,_.className=`cp-contrast ${H>=4.5?"cp-ok":"cp-low"}`}else _.textContent=""}function Q(N,X){e=N,o=X??Zl(N),W(!!X),t.onInput(e)}function yt(){C.replaceChildren();let N=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",Du().map(X=>({label:"Mood color",hex:X}))]];for(let[X,H]of N){let St=new Set,Kt=H.flatMap(gt=>{let Ot=hi(gt.hex);return!Ot||St.has(Ot)?[]:(St.add(Ot),[{label:gt.label,hex:Ot}])});if(!Kt.length)continue;let $t=_t("div",{class:"cp-swatches",role:"list","aria-label":X});$t.append(...Kt.map(gt=>D(gt.hex,gt.label))),C.append(_t("p",{class:"cp-head"},X),$t)}}let ht=N=>{let X=l.getBoundingClientRect(),H=Math.min(1,Math.max(0,(N.clientX-X.left)/X.width)),St=1-Math.min(1,Math.max(0,(N.clientY-X.top)/X.height)),Kt={h:o.h,s:H,v:St};Q(mi(Kt.h,H,St),Kt)};l.addEventListener("pointerdown",N=>{l.setPointerCapture(N.pointerId),ht(N)}),l.addEventListener("pointermove",N=>{l.hasPointerCapture(N.pointerId)&&ht(N)}),l.addEventListener("keydown",N=>{let X=N.shiftKey?.1:.02,H={...o};if(N.key==="ArrowLeft")H.s=Math.max(0,H.s-X);else if(N.key==="ArrowRight")H.s=Math.min(1,H.s+X);else if(N.key==="ArrowUp")H.v=Math.min(1,H.v+X);else if(N.key==="ArrowDown")H.v=Math.max(0,H.v-X);else return;N.preventDefault(),Q(mi(H.h,H.s,H.v),H)}),u.addEventListener("input",()=>{let N={...o,h:Number(u.value)};Q(mi(N.h,N.s,N.v),N)}),h.addEventListener("input",()=>{let N=hi(h.value);h.setAttribute("aria-invalid",N?"false":"true"),N&&N!==e&&Q(N)}),h.addEventListener("blur",()=>{h.value=e,h.setAttribute("aria-invalid","false")});let xt=()=>{a.hidden=!0,i.setAttribute("aria-expanded","false"),fi===xt&&(fi=null)};return i.addEventListener("click",()=>{if(!a.hidden)return xt();fi?.(),fi=xt,yt(),W(),a.hidden=!1,i.setAttribute("aria-expanded","true"),t.onOpen?.()}),M.addEventListener("click",()=>{xt(),i.focus()}),a.addEventListener("keydown",N=>{N.key==="Escape"&&(xt(),i.focus())}),W(),n}var co=(t,e,o)=>Math.max(e,Math.min(o,t));function uo(t,e,o){let n=zo(t);return pi({l:e(n.l),a:n.a*o,b:n.b*o})}function Ql(t,e){let o=e==="dark",n=o?.8:.6,i=zo(t.background).l,s=o?co(100-i,6,16):co(100-i,92,97),r=u=>Math.abs(zo(u).l-i),a={...t};a.background=uo(t.background,()=>s,n);for(let u of["surface","panel"]){let h=t[u];h&&(a[u]=uo(h,()=>o?co(s+r(h)*1.2,s,26):co(s+r(h)*1.2,s,100),n))}for(let u of["surfaceAlt","card"]){let h=t[u];h&&(a[u]=uo(h,()=>o?co(s+r(h)*1.2,s+3,30):co(s-r(h)*.4,82,s-3),n))}let l=(u,h)=>p=>co(100-p,u,h);a.border=uo(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=uo(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=uo(t.text,o?l(82,94):l(8,22),n),a.textMuted=uo(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(u=>!!u);return a.text=_o(a.text,c,7),a.textMuted=_o(a.textMuted,c,4.5),a.link=_o(t.link,c,4.5),a.accent=_o(t.accent,[a.background,a.surface],3),a.onAccent=_o(t.onAccent,[a.accent],4.5),a}var Nu={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},ws={skin:"Whole skin",header:"Header and menu",index:"Index",topics:"Topic list",posts:"Posts",profile:"Profile",members:"Member list"},Vu={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},he={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},tc=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],ec=["panel","card","borderStrong"],Hu={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},Uu={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},ju={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},qu={above:"Above the header",below:"Under the header",tworows:"Two rows"},hn=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function $(t,e={},o){let n=document.createElement(t);for(let[i,s]of Object.entries(e))n.setAttribute(i,s);return o!==void 0&&(n.textContent=o),n}function Yt(t,e={},o){let n=document.createElement(t);for(let[i,s]of Object.entries(e))n.setAttribute(i,s);return o!==void 0&&(n.textContent=o),n}var Wu=0;function V(t,e,o){let n=$("div",{class:"tune-row"}),i=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(i?.tagName==="WA-SWITCH")i.textContent=e;else if(i)i.setAttribute("label",e);else{let s=`tune-${++Wu}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=s,n.append($("label",{for:s},e))}return n.append(o),t.append(n),n}var xs="(max-width: 699px)",po="__none";function ft(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",i=Yt("wa-select",{size:"small"});n&&i.setAttribute("placeholder",n);for(let r of n?t.slice(1):t)i.append(Yt("wa-option",{value:r.value||po},r.label));return(r=>{let a=r||(n?"":po);i.setAttribute("value",a),i.value=a})(e),i.addEventListener("change",()=>o(i.value===po?"":i.value)),i}function Ht(t,e,o,n,i,s){let r=$("span",{class:"tune-slider"}),a=Yt("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=$("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=$("output",{}),u=(String(o).split(".")[1]??"").length,h=p=>{let m=i(p),g=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=g?g[1]:m};return l.value=String(n),h(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),h(p),s(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(e,Math.max(t,p))-t)/o)*o+t).toFixed(u));l.value=String(m),a.value=m,h(m),s(m)}),r.append(a,l,c),r}function ys(t,e){let o=Yt("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function Yu(t,e,o,n){let i=Yt("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return i.append(Yt("wa-icon",{name:t,label:e})),i.disabled=o,i.addEventListener("click",n),i}function bi(t,e,o,n){let i=Yt("wa-details",{class:t,summary:e,appearance:"plain"});return o&&i.setAttribute("open",""),n&&(i.addEventListener("wa-show",s=>s.target===i&&n(!0)),i.addEventListener("wa-hide",s=>s.target===i&&n(!1))),i}function oc(t,e){let o={},n=new Set,i="skin",s=new Set,r=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>bn());let l=matchMedia(xs);l.addEventListener("change",()=>bn());let c=null,u=null,h=null;function p(v,w,A,S){let x=`${i}:${w}`,T=n.has(x)||!r.has(i)&&!v.querySelector("wa-details.tune-group");T&&n.add(x);let z=bi("tune-group",w,T,E=>E?n.add(x):n.delete(x));return S&&z.append($("p",{class:"tune-also"},`Also changes: ${S}.`)),A&&z.append($("p",{class:"tune-note"},A)),v.append(z),z}function m(v,w,A){let S=Yt("wa-select",{size:"small",value:v||po});w&&S.append(Yt("wa-option",{value:po},typeof w=="string"?w:"Same as body text"));let x=e.fonts.some(T=>T.fonts.includes(v??""));v&&!x&&S.append(Yt("wa-option",{value:v},v));for(let T of e.fonts){S.append($("small",{},T.label));for(let z of T.fonts)S.append(Yt("wa-option",{value:z},z))}return S.value=v||po,S.addEventListener("change",()=>A(S.value===po?"":S.value)),S}function g(v,w,A,S){let x=[],T=bs.filter(([F])=>F===v).map(([,F])=>F),z=T.map(F=>w[F]),E=w[S[0]??T[0]],b=(F,bt,mt,P,st)=>{!mt||x.some(rt=>rt.role===bt&&rt.color===mt)||x.push({label:F,role:bt,color:mt,fg:P,bg:st})},y=he[v].toLowerCase(),k=pn(w[v],z,"#000000"),O=pn(w[v],z,"#ffffff");b(`Darker ${y}`,v,k,k??"",E),b(`Lighter ${y}`,v,O,O??"",E);let B=z.every(F=>Wt(F,"#000000")<Wt(F,"#ffffff")),j=pn(w[v],z,B?"#ffffff":"#000000",7);b(`Extra clear ${y}`,v,j,j??"",E);for(let F of S){if(F==="panel"||F==="card"||!A[F])continue;let bt=Wt(w[v],"#000000")<Wt(w[v],"#ffffff"),mt=pn(A[F],[w[v]],bt?"#ffffff":"#000000");b(`${bt?"Lighter":"Darker"} ${he[F].toLowerCase()}`,F,mt,w[v],mt??"")}return x}function C(){let v=e.spec(),w=e.theme();if(c){c.textContent="";let A=Xl(v).filter(S=>S.message.startsWith(`${w} theme`));if(!A.length)h=null,c.append($("p",{class:"tune-ok"},"All text is easy to read on its background."));else{c.append($("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=$("ul",{class:"tune-warn"}),x=vs(v,w),T=v.tokens.themes[w],z=new Map;for(let E of A){let b=E.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(b&&b[1]in he){let y=b[1];z.set(y,[...z.get(y)??[],b[2]]),S.append($("li",{},`${he[y]} on ${he[b[2]].toLowerCase()}: ${b[3]} to 1. Easy reading starts at 4.5 to 1.`))}else S.append($("li",{},E.message.replace(/^\w+ theme: /,"")))}c.append(S),h&&!z.has(h)&&(h=null);for(let[E,b]of z){let y=$("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===E)},`Fix ${he[E].toLowerCase()}`);y.addEventListener("click",()=>{h=h===E?null:E,C()}),c.append(y)}if(h){let E=h,b=$("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${he[E].toLowerCase()}`});b.append($("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let k of g(E,x,T,z.get(E))){let O=$("button",{type:"button",class:"tune-choice"}),B=$("span",{class:"tune-sample","aria-hidden":"true"},"Aa");B.style.color=k.fg,B.style.background=k.bg,O.append(B,$("span",{},k.label)),O.addEventListener("click",()=>{h=null,e.change(j=>{j.tokens.themes[w][k.role]=k.color},!0)}),b.append(O)}let y=$("button",{type:"button",class:"pv-btn"},"Keep my colors");y.addEventListener("click",()=>{h=null,C()}),b.append(y),c.append(b)}}}if(u){let A=Gl(v);u.textContent=A.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!A.length}}let _;function M(v,w){let S=e.spec().parts[w],x="navigation.none",T=$("div",{class:"tune-part"});if(w==="navigation"&&e.parts.some(b=>b.id===x)){let b=S.part===x,y=$("label",{class:"tune-check"});y.append(ys(b,k=>e.change(O=>{if(k){_=O.parts.navigation;let B=O.parts.navigation.modifiers.phonebar;O.parts.navigation={part:x,modifiers:B===void 0?{}:{phonebar:B}}}else O.parts.navigation=_??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),T.append(y)}let z=e.parts.filter(b=>b.section===w&&b.id!==x);S.part!==x&&V(T,Nu[w],ft(z.map(b=>({value:b.id,label:b.name})),S.part,b=>e.change(y=>{let k=e.parts.find(P=>P.id===b)?.modifiers??{},O=Object.fromEntries(Object.entries(y.parts[w].modifiers).filter(([P,st])=>k[P]?.values.includes(st))),B=e.parts.find(P=>P.id===b)?.slots??{},j=Object.fromEntries(Object.entries(y.parts[w].slots??{}).filter(([P,st])=>B[P]&&st.every(rt=>B[P].kinds.includes(typeof rt=="string"?rt:rt.kind)))),F={};for(let[P,st]of Object.entries(y.parts[w].pieces??{}))for(let[rt,Gt]of Object.entries(st)){let ie=B[P]?.facts?.[rt]?.map(vt=>vt.role)??[],se=Gt.hide?.filter(vt=>ie.includes(vt))??[],Pt=Object.fromEntries(Object.entries(Gt.labels??{}).filter(([vt])=>ie.includes(vt)));!ie.length||ie.every(vt=>se.includes(vt))||!se.length&&!Object.keys(Pt).length||((F[P]??={})[rt]={...se.length?{hide:se}:{},...Object.keys(Pt).length?{labels:Pt}:{}})}let bt=new Set(Object.keys(B)),mt=Object.fromEntries(Object.entries(y.parts[w].layout??{}).filter(([P])=>bt.has(P)&&P in j));y.parts[w]={part:b,modifiers:O,...Object.keys(j).length?{slots:j}:{},...Object.keys(F).length?{pieces:F}:{},...Object.keys(mt).length?{layout:mt}:{}}},!0)));let E=e.parts.find(b=>b.id===S.part);for(let[b,y]of Object.entries(E?.modifiers??{})){let k=S.modifiers[b]??y.default;V(T,y.label,ft(y.values.map(O=>({value:String(O),label:qu[String(O)]??hn(O)})),String(k),O=>e.change(B=>{let j=y.values.find(F=>String(F)===O);B.parts[w].modifiers[b]=j}))).classList.add("tune-sub")}for(let[b,y]of Object.entries(E?.slots??{}))W(T,w,b,y,E?.zones?E.slots:void 0);v.append(T)}function D(v,w,A,S,x){cn(v,w,x[w].default,A,S,x[S].default)}function W(v,w,A,S,x){let T=e.spec().parts[w],z=T.slots?.[A]??S.default,E=ze(z,T.layout?.[A]),b=(P,st=!0)=>e.change(rt=>To(rt.parts[w],A,P,S.default),st),y=P=>typeof P=="string"?Zn[P]??hn(P):P.kind==="text"?`Your words: ${P.text.length>28?P.text.slice(0,28).trimEnd()+"\u2026":P.text}`:(P.kind==="fact"?`Fact: ${P.label} (field ${P.field})`:`Link: ${P.label}`)+(P.style?`, ${(P.kind==="fact"?nn:sn)[P.style]}`:""),k=$("div",{class:"tune-slot"});k.append($("p",{class:"tune-slot-title"},`${S.label}: pieces in rows, top to bottom`)),z.length&&k.append($("p",{class:"tune-note"},"The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones."));let O=$("div",{class:"tune-slot-form"});O.hidden=!0,E.forEach((P,st)=>{let rt=$("div",{class:"tune-slot-row",role:"group","aria-label":`Row ${st+1}`}),Gt=$("div",{class:"tune-slot-rowhead"});Gt.append($("span",{},`Row ${st+1}`));let ie=ft(Object.keys(rn).map(Pt=>({value:Pt,label:rn[Pt]})),P.align??"start",Pt=>{let vt=E.map((L,R)=>R===st?{...L,align:Pt==="start"?void 0:Pt}:L);b(vt)});ie.setAttribute("aria-label",`Line up row ${st+1}`),Gt.append(ie),rt.append(Gt);let se=$("ol",{class:"tune-slot-list"});P.items.forEach((Pt,vt)=>{let L=Pt.entry,R=$("li");R.append($("span",{class:"tune-slot-name"},y(L)));let U=$("div",{class:"tune-piece-tools"}),Y={"\u2191":"arrow-up","\u2193":"arrow-down","\u2190":"arrow-left","\u2192":"arrow-right",Remove:"trash",Edit:"pencil"},wt=(nt,Et,re,Zt)=>U.append(Yu(Y[nt]??"ellipsis",`${Et} ${y(L)}`,re,Zt)),It=P.items.length===1;if(wt("\u2191","Move up",st===0&&It,()=>b(lo(E,st,vt,"up"))),wt("\u2193","Move down",st===E.length-1&&It,()=>b(lo(E,st,vt,"down"))),wt("\u2190","Move left",vt===0,()=>b(lo(E,st,vt,"left"))),wt("\u2192","Move right",vt===P.items.length-1,()=>b(lo(E,st,vt,"right"))),wt("Remove","Remove",!1,()=>b(E.map((nt,Et)=>Et===st?{...nt,items:nt.items.filter((re,Zt)=>Zt!==vt)}:nt))),typeof L!="string"&&wt("Edit","Edit",!1,()=>N(O,L.kind,nt=>b(E.map((Et,re)=>re===st?{...Et,items:Et.items.map((Zt,je)=>je===vt?{...Zt,entry:nt}:Zt)}:Et)),()=>{},L)),R.append(U),x){let nt=Object.entries(x).filter(([Et,re])=>Et!==A&&re.kinds.includes(typeof L=="string"?L:L.kind));if(nt.length){let Et=E.slice(0,st).reduce((Zt,je)=>Zt+je.items.length,0)+vt,re=ft([{value:"",label:"Move to\u2026"},...nt.map(([Zt,je])=>({value:Zt,label:je.label}))],"",Zt=>Zt&&e.change(je=>D(je.parts[w],A,Et,Zt,x),!0));re.setAttribute("aria-label",`Move ${y(L)} to another zone`),R.append(re)}}let Ct=typeof L=="string"?S.facts?.[L]:void 0;Ct&&typeof L=="string"&&R.append(xt(w,A,L,Ct)),R.append(Q(Pt,E,b,y(L))),se.append(R)}),rt.append(se),k.append(rt)}),z.length||k.append($("p",{class:"tune-note"},"This spot is empty. Add a piece below."));let B=Jn.filter(P=>S.kinds.includes(P)),j=x?Object.entries(x).flatMap(([P,st])=>P===A?[]:e.spec().parts[w].slots?.[P]??st.default):[],F=S.kinds.filter(P=>!B.includes(P)&&!z.includes(P)&&!j.includes(P)),bt=z.length>=12,mt=P=>b([...E,{items:[{entry:P}]}]);if(!bt&&(F.length||B.length)){let P=[{value:"",label:"Add a piece\u2026"},...F.map(rt=>({value:rt,label:y(rt)}))];B.includes("fact")&&P.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),B.includes("link")&&P.push({value:"link",label:"Your own link\u2026"}),B.includes("text")&&P.push({value:"text",label:"Your own words\u2026"});let st=ft(P,"",rt=>{rt==="fact"||rt==="link"||rt==="text"?N(O,rt,mt,()=>st.value=""):rt&&mt(rt)});V(k,"Add",st)}if(bt&&k.append($("p",{class:"tune-note"},"This spot holds 12 pieces, the most it can take.")),k.append(O),T.slots?.[A]||T.layout?.[A]){let P=$("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");P.addEventListener("click",()=>b(ze(S.default,void 0))),k.append(P)}v.append(k)}function Q(v,w,A,S){let x=bi("tune-nudge",v.nudge?`Nudged ${v.nudge[0]}, ${v.nudge[1]}`:"Nudge",!1);x.setAttribute("aria-label",`Nudge ${S}`);let T=(b,y)=>{let k=[...v.nudge??[0,0]];k[b]=y,k[0]||k[1]?v.nudge=k:delete v.nudge,A(w,!1)},z=b=>b?`${b>0?"+":""}${b}px`:"0";V(x,"Left and right",Ht(-ee,ee,1,v.nudge?.[0]??0,z,b=>T(0,b))).classList.add("tune-sub"),V(x,"Up and down",Ht(-ee,ee,1,v.nudge?.[1]??0,z,b=>T(1,b))).classList.add("tune-sub");let E=$("button",{type:"button",class:"pv-btn tune-small"},"No nudge");return E.addEventListener("click",()=>{delete v.nudge,A(w)}),x.append(E,$("p",{class:"tune-note"},"Nudges show on wide screens. Turn on Move things to drag pieces in the preview.")),x}function yt(){let v=e.spec().tokens.themes[e.theme()];return v?[...tc,...ec].flatMap(w=>v[w]?[{label:he[w],hex:v[w]}]:[]):[]}function ht(v){for(let[w,A]of Object.entries(v.pieces??{})){for(let[S,x]of Object.entries(A))x.hide&&!x.hide.length&&delete x.hide,x.labels&&!Object.keys(x.labels).length&&delete x.labels,!x.hide&&!x.labels&&delete A[S];Object.keys(A).length||delete v.pieces[w]}v.pieces&&!Object.keys(v.pieces).length&&delete v.pieces}function xt(v,w,A,S){let x=bi("tune-slot-piece","Which facts show, and their words",!1),T=$("p",{class:"tune-note tune-slot-error",role:"alert"}),z=()=>e.spec().parts[v].pieces?.[w]?.[A]??{},E=b=>e.change(y=>{let k=y.parts[v];b(((k.pieces??={})[w]??={})[A]??={}),ht(k)});for(let b of S){let y=$("div",{class:"tune-slot-fact"}),k=ys(!z().hide?.includes(b.role),()=>{});k.setAttribute("aria-label",`Show ${b.label}`),k.addEventListener("change",()=>{let B=new Set(z().hide??[]);if(k.checked?B.delete(b.role):B.add(b.role),S.every(j=>B.has(j.role)))return k.checked=!0,void(T.textContent="Keep at least one fact. To show none, remove the piece.");T.textContent="",E(j=>j.hide=S.map(F=>F.role).filter(F=>B.has(F)))});let O=$("input",{type:"text",maxlength:"40",placeholder:b.label,"aria-label":`Words for ${b.label}`});O.value=z().labels?.[b.role]??"",O.addEventListener("change",()=>{let B=O.value.trim();if(B&&!Eo(B))return void(T.textContent="Type 1 to 40 characters, with no < or >.");T.textContent="",E(j=>{let F={...j.labels??{}};B&&B!==b.label?F[b.role]=B:delete F[b.role],j.labels=F})}),y.append(k,O),x.append(y)}return x.append(T,$("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),x}function N(v,w,A,S,x){if(v.replaceChildren(),v.hidden=!1,w==="text")return X(v,A,S,x?.kind==="text"?x:void 0);if(x?.kind==="text")return;let T=$("input",{type:"text",maxlength:"40",placeholder:w==="fact"?"Hometown":"Discord"});x&&(T.value=x.label);let z=w==="fact"?$("input",{type:"number",min:"1",max:String($o),step:"1",inputmode:"numeric",placeholder:"7"}):$("input",{type:"url",maxlength:"300",spellcheck:"false",placeholder:"https://"});x&&(z.value=x.kind==="fact"?String(x.field):x.href),w==="fact"&&(V(v,"Field number",z),v.append($("p",{class:"tune-note"},"The number Jcink gives the field in Admin CP, Custom Profile Fields."))),V(v,w==="fact"?"Show it as":"Link words",T),w==="link"&&(V(v,"Goes to",z),v.append($("p",{class:"tune-note"},"A full https:// address, or a board page starting with / or index.php.")));let E=w==="fact"?nn:sn,b=x?.style??"";V(v,"Looks like",ft([{value:"",label:"The layout's own style"},...Object.entries(E).map(([F,bt])=>({value:F,label:bt}))],b,F=>b=F));let y=$("p",{class:"tune-note tune-slot-error",role:"alert"}),k=$("button",{type:"button"},x?"Save":w==="fact"?"Add fact":"Add link"),O=$("button",{type:"button"},"Cancel"),B=()=>{v.hidden=!0,v.replaceChildren(),S()};k.addEventListener("click",()=>{let F=T.value.trim();if(!Eo(F))return void(y.textContent="Type 1 to 40 characters, with no < or >.");if(w==="fact"){let bt=Number(z.value);if(!(Number.isInteger(bt)&&bt>=1&&bt<=$o))return void(y.textContent=`Type a field number from 1 to ${$o}.`);A({kind:w,field:bt,label:F,...b?{style:b}:{}})}else{let bt=z.value.trim();if(!Qn(bt))return void(y.textContent="Start the address with https://, / or index.php, with no spaces or quotes.");A({kind:w,label:F,href:bt,...b?{style:b}:{}})}}),O.addEventListener("click",B);let j=$("div",{class:"tune-slot-formbuttons"});j.append(k,O),v.append(y,j),T.focus()}function X(v,w,A,S){let x=$("textarea",{rows:"4",maxlength:String(ti),placeholder:"A line or two about your board"});S&&(x.value=S.text),V(v,"Your words",x);let T=$("p",{class:"tune-note tune-slot-error",role:"alert"}),z=$("button",{type:"button"},S?"Save":"Add words"),E=$("button",{type:"button"},"Cancel");z.addEventListener("click",()=>{let y=x.value.replace(/\r\n/g,`
`).trim();if(!ei(y))return void(T.textContent=`Type 1 to ${ti} characters, with no < or >.`);w({kind:"text",text:y})}),E.addEventListener("click",()=>{v.hidden=!0,v.replaceChildren(),A()});let b=$("div",{class:"tune-slot-formbuttons"});b.append(z,E),v.append(T,b),x.focus()}function H(v){let w=e.spec().tokens.toggle??{spot:"corner",look:"icon"},A=(S,x=!1)=>e.change(T=>S(T.tokens.toggle??={spot:"corner",look:"icon"}),x);if(V(v,"Toggle sits",ft([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],w.spot,S=>A(x=>x.spot=S))).classList.add("tune-sub"),V(v,"Toggle shows",ft([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],w.look,S=>A(x=>x.look=S,!0))).classList.add("tune-sub"),w.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",x=$("p",{class:"tune-note"},S);for(let[T,z]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let E=$("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:T==="light"?"\u{1F319}":"\u2600\uFE0F"});E.value=w.custom?.[T]??"",E.addEventListener("change",()=>{let b=E.value.trim();if(b&&!ul(b)){x.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}x.textContent=S,A(y=>{y.custom??={},b?y.custom[T]=b:delete y.custom[T]})}),V(v,z,E).classList.add("tune-sub")}v.append(x)}v.append($("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function St(v,w){if(l.matches)return;let A=p(v,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of w)M(A,S)}function Kt(v,w){if(l.matches)return;let A=e.spec(),S=w.flatMap(T=>{let z=e.parts.find(E=>E.id===A.parts[T].part);return Object.entries(z?.movable??{}).map(([E,b])=>({id:`${z.id}:${E}`,label:b}))});if(!S.length)return;let x=p(v,"Positions","Drag these boxes on the preview with Move things, or use the sliders. Positions show on desktop and tablet. On phones, boxes stack in their usual place.");for(let T of S){let z=A.tokens.positions?.[T.id];x.append($("p",{class:"tune-sub-head"},T.label));let E=k=>O=>e.change(B=>{let j=B.tokens.positions??={},F=j[T.id]??{x:.5,y:.5};j[T.id]={...F,[k]:O/100}}),b=[];b.push(V(x,"Across",Ht(0,100,1,Math.round((z?.x??.5)*100),k=>k===0?"Left":k===100?"Right":`${k}%`,E("x")))),b.push(V(x,"Down",Ht(0,100,1,Math.round((z?.y??.5)*100),k=>k===0?"Top":k===100?"Bottom":`${k}%`,E("y"))));let y=$("button",{type:"button",class:"pv-btn tune-fix"},"Put it back");y.disabled=!z;for(let k of b)k.querySelector(".tune-slider").addEventListener("input",()=>y.disabled=!1);y.addEventListener("click",()=>e.change(k=>{delete k.tokens.positions?.[T.id],k.tokens.positions&&!Object.keys(k.tokens.positions).length&&delete k.tokens.positions},!0)),x.append(y)}}function $t(v,w,A){let S=e.spec().tokens.typography,x=p(v,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",A);for(let T of w)V(x,el[T],m(S.spotFonts?.[T],"Keep the skin's font",z=>e.change(E=>{let b=E.tokens.typography,y={...b.spotFonts??{}};z?y[T]=z:delete y[T],Object.keys(y).length?b.spotFonts=y:delete b.spotFonts})))}function gt(v,w){let A=e.spec().tokens.shape,S=p(v,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let x of w){S.append($("p",{class:"tune-sub-head"},nl[x]));let T=A.corners?.[x]??{},z=$("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let E of Kn){let b=V(S,il[E],Ht(0,sl,1,T[E]??A.radiusPx,y=>`${y}px`,y=>e.change(k=>{let O=k.tokens.shape.corners??={};(O[x]??={})[E]=y})));b.classList.add("tune-corner"),T[E]===void 0&&b.classList.add("tune-unset"),b.querySelector(".tune-slider").addEventListener("input",()=>{b.classList.remove("tune-unset"),z.disabled=!1})}z.disabled=!A.corners?.[x],z.addEventListener("click",()=>e.change(E=>{let b=E.tokens.shape.corners;b&&(delete b[x],Object.keys(b).length||delete E.tokens.shape.corners)},!0)),S.append(z)}}function Ot(v,w,A){let S=e.spec(),x=p(v,w==="small"?"Small pictures":rl[w],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,A),T=S.tokens.avatars?.[w]??{},z=(y,k)=>e.change(O=>{let B=O.tokens.avatars??={},j=B[w]??={};k?j[y]=k:delete j[y],Object.keys(j).length||delete B[w],Object.keys(B).length||delete O.tokens.avatars},!0),E=y=>[{value:"",label:"The layout's own"},...Object.entries(y).map(([k,O])=>({value:k,label:O}))];V(x,"Shape",ft(E(al),T.shape??"",y=>z("shape",y))),V(x,"Frame",ft(E(ll),T.frame??"",y=>z("frame",y))),V(x,"Frame color",ft(E(cl),T.frameColor??"",y=>z("frameColor",y))),V(x,"Keep in view",ft(E(dl),T.focus??"",y=>z("focus",y)));let b=$("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");b.disabled=!S.tokens.avatars?.[w],b.addEventListener("click",()=>e.change(y=>{y.tokens.avatars&&(delete y.tokens.avatars[w],Object.keys(y.tokens.avatars).length||delete y.tokens.avatars)},!0)),x.append(b)}let le={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Dt(v,w,A,S="Ornaments"){let x=e.spec().tokens.ornament,T=p(v,S,"");if(x.family==="none"){T.append($("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let z=x.places??an(x),E=y=>e.change(k=>{let O=structuredClone(k.tokens.ornament.places??an(k.tokens.ornament));y(O),k.tokens.ornament.places=O}),b=(y,k,O)=>{let B=$("label",{class:"tune-check"});B.append(ys(k,O),document.createTextNode(y)),T.append(B)};for(let y of w)b(le[y],z[y],k=>E(O=>O[y]=k));for(let y of A)b(`Corners on ${ju[y].toLowerCase()}`,z.corners.includes(y),k=>E(O=>{O.corners=k?[...new Set([...O.corners,y])]:O.corners.filter(B=>B!==y)}))}function Xt(v){let w=e.spec(),A=e.theme(),S=p(v,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),x=w.tokens.themes,T=x.light&&x.dark?"both":x.light?"light":"dark";V(S,"This skin has",ft([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],T,L=>e.change(R=>{let U=R.tokens.themes;for(let Y of["light","dark"]){let wt=Y==="light"?"dark":"light",It=L==="both"||L===Y;It&&!U[Y]&&(U[Y]=o[Y]??Ql(U[wt],Y)),!It&&U[Y]&&(o[Y]=U[Y],delete U[Y])}U[U.defaultTheme]||(U.defaultTheme=U.light?"light":"dark")},!0))),T==="both"&&(V(S,"First theme",ft([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],x.defaultTheme,L=>e.change(R=>R.tokens.themes.defaultTheme=L))),H(S)),S.append($("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let z=p(v,`Colors (${A} theme)`,"Switch the view to Light or Dark to edit that theme."),E=w.tokens.themes[A],b=$("div",{class:"tune-colors"});for(let L of[...tc,...ec.filter(R=>E[R])]){let R=Hu[L],U=gi({label:he[L],value:E[L],onInput:Y=>e.change(wt=>wt.tokens.themes[A][L]=Y),onOpen:()=>e.showColor?.(e.spec().tokens.themes[A][L],Uu[L]??"fill"),palette:yt,against:()=>{let Y=R&&e.spec().tokens.themes[A]?.[R];return Y?{label:he[R].toLowerCase(),hex:Y}:void 0}});V(b,he[L],U)}z.append(b),c=$("div",{class:"tune-warnings","aria-live":"polite"}),z.append(c);let y={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},k={};try{let L=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let R of L.board?.groups??[])Number.isInteger(R.id)&&R.id>0&&R.id<1e3&&(k[String(R.id)]=typeof R.name=="string"?R.name.slice(0,40):"")}catch{}let O=p(v,`Member group colors (${A} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[L,R]of Object.entries(w.tokens.groupColors).sort((U,Y)=>Number(U[0])-Number(Y[0]))){let U=gi({label:`Group ${L}`,value:typeof R=="string"?R:R[A],onInput:Ct=>e.change(nt=>{let Et=nt.tokens.groupColors[L],re=typeof Et=="string"?{light:Et,dark:Et}:{...Et};re[A]=Ct,nt.tokens.groupColors[L]=re}),onOpen:()=>{let Ct=e.spec().tokens.groupColors[L];Ct&&e.showColor?.(typeof Ct=="string"?Ct:Ct[A],"text")},palette:yt,against:()=>({label:"panels",hex:e.spec().tokens.themes[A].surface})}),Y=k[L]||y[L],wt=V(O,Y?`Group ${L} (${Y})`:`Group ${L}`,U),It=$("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${L}`},"Remove");It.addEventListener("click",()=>e.change(Ct=>delete Ct.tokens.groupColors[L],!0)),wt.classList.add("tune-gc"),wt.append(It)}let B=$("div",{class:"tune-row tune-add"}),j=$("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),F=$("button",{type:"button",class:"pv-btn"},"Add a group");F.addEventListener("click",()=>{let L=String(Math.trunc(Number(j.value)));if(!/^[1-9]\d{0,2}$/.test(L)||L in w.tokens.groupColors)return;let R=w.tokens.themes[A].link;e.change(U=>U.tokens.groupColors[L]=R,!0)}),B.append(j,F),O.append(B);let bt=Object.keys(k).filter(L=>!(L in w.tokens.groupColors));if(bt.length){let L=$("div",{class:"tune-row tune-add"});L.append($("span",{class:"tune-note"},"From your brief:"));for(let R of bt){let U=$("button",{type:"button",class:"pv-btn"},k[R]?`Add ${k[R]} (${R})`:`Add group ${R}`);U.addEventListener("click",()=>e.change(Y=>Y.tokens.groupColors[R]=w.tokens.themes[A].link,!0)),L.append(U)}O.append(L)}let mt=p(v,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${A} theme.`),P=ii(w);if(V(mt,"Behind the page",ft([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],P,L=>e.change(R=>{let U=R.tokens.backdrop??={kind:"plain"};if(U.kind=L,L==="gradient"&&!U.gradient){let Y=wt=>{let It=R.tokens.themes[wt]??R.tokens.themes[wt==="light"?"dark":"light"];return{from:It.background,to:It.surfaceAlt,angle:180,shape:"linear"}};U.gradient={light:Y("light"),dark:Y("dark")}}},!0))),P==="photo"||P==="plain"&&w.tokens.backdrop?.kind!=="plain"){let L=$("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});L.value=w.images.background?.startsWith("blob:")?"":w.images.background??"";let R="Upload it to your board's File Manager, then paste its address.",U=$("p",{class:"tune-note"},R);L.addEventListener("change",()=>{let Ct=L.value.trim();if(Ct&&!/^https:\/\/[^\s"'<>()]+$/.test(Ct)){U.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}U.textContent=R,e.change(nt=>{Ct?nt.images.background=Ct:delete nt.images.background,nt.tokens.backdrop&&(nt.tokens.backdrop.kind="photo")},!0)}),V(mt,"Background photo",L),mt.append(U);let Y=$("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});Y.addEventListener("change",()=>{let Ct=Y.files?.[0];Ct&&e.change(nt=>{nt.images.background?.startsWith("blob:")&&URL.revokeObjectURL(nt.images.background),nt.images.background=URL.createObjectURL(Ct),nt.tokens.backdrop&&(nt.tokens.backdrop.kind="photo")},!0)});let wt=$("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");wt.append(Y);let It=$("div",{class:"tune-row"});if(It.append(wt),mt.append(It),w.images.background?.startsWith("blob:")&&mt.append($("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),w.images.background){let Ct=w.tokens.backgroundDim[A];V(mt,"Photo brightness",Ht(.1,1.5,.05,Ct.brightness,nt=>`${Math.round(nt*100)}%`,nt=>e.change(Et=>Et.tokens.backgroundDim[A].brightness=nt))),V(mt,"Photo color",Ht(0,2,.05,Ct.saturation,nt=>nt===0?"Gray":`${Math.round(nt*100)}%`,nt=>e.change(Et=>Et.tokens.backgroundDim[A].saturation=nt)))}}if(P==="gradient"){let L=w.tokens.backdrop.gradient[A],R=(U,Y=!1)=>e.change(wt=>U(wt.tokens.backdrop.gradient[A]),Y);for(let[U,Y]of[["from","Start color"],["to","End color"]])V(mt,Y,gi({label:Y,value:L[U],onInput:wt=>R(It=>It[U]=wt),palette:yt}));V(mt,"Gradient shape",ft([{value:"linear",label:"In a line"},{value:"radial",label:"From the center out"}],L.shape,U=>R(Y=>Y.shape=U,!0))),L.shape==="linear"&&V(mt,"Direction",Ht(0,360,15,L.angle,U=>`${U}\xB0`,U=>R(Y=>Y.angle=Math.round(U))))}let st=w.tokens.panelOpacity[A];V(mt,"Cards",Ht(0,1,.05,st.card,L=>`${Math.round(L*100)}% solid`,L=>e.change(R=>R.tokens.panelOpacity[A].card=L))),V(mt,"Large panels",Ht(0,1,.05,st.panel,L=>`${Math.round(L*100)}% solid`,L=>e.change(R=>R.tokens.panelOpacity[A].panel=L))),mt.append($("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let rt=w.tokens.typography,Gt=p(v,"Fonts and sizes","Each area can also give single spots a font of their own.");V(Gt,"Headings",m(rt.headingFont,!1,L=>e.change(R=>R.tokens.typography.headingFont=L))),V(Gt,"Body text",m(rt.bodyFont,!1,L=>e.change(R=>R.tokens.typography.bodyFont=L))),V(Gt,"Labels and buttons",m(rt.labelFont,!0,L=>e.change(R=>{L?R.tokens.typography.labelFont=L:delete R.tokens.typography.labelFont}))),V(Gt,"Text size",Ht(13,20,.5,rt.baseSizePx,L=>`${L}px`,L=>e.change(R=>R.tokens.typography.baseSizePx=L))),V(Gt,"Step between sizes",Ht(1.1,1.4,.01,rt.scaleRatio,L=>L.toFixed(2),L=>e.change(R=>R.tokens.typography.scaleRatio=L))),u=$("p",{class:"tune-warn-head",role:"status"}),Gt.append(u);let ie=w.tokens.shape,se=p(v,"Shape and spacing","Each area can also shape the corners of its own boxes.");V(se,"Corner roundness",Ht(0,32,1,ie.radiusPx,L=>`${L}px`,L=>e.change(R=>R.tokens.shape.radiusPx=L))),V(se,"Border width",Ht(0,4,.5,ie.borderWidthPx,L=>`${L}px`,L=>e.change(R=>R.tokens.shape.borderWidthPx=L))),V(se,"Shadows",ft(["none","soft","strong"].map(L=>({value:L,label:hn(L)})),ie.shadow,L=>e.change(R=>R.tokens.shape.shadow=L))),V(se,"Spacing",ft([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],ie.density,L=>e.change(R=>R.tokens.shape.density=L)));let Pt=w.tokens.ornament,vt=p(v,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(V(vt,"Style",ft(ps.map(L=>({value:L,label:L==="deco"?"Art Deco":hn(L)})),Pt.family,L=>e.change(R=>{R.tokens.ornament.family=L,L!=="none"&&R.tokens.ornament.amount<=0&&!R.tokens.ornament.places&&(R.tokens.ornament.amount=.3)},!0))),Pt.family!=="none"){V(vt,"Detail",Ht(0,1,.05,Pt.ornate??.5,U=>U<.34?"Plain":U<.67?"Medium":"Ornate",U=>e.change(Y=>Y.tokens.ornament.ornate=U)));let L=$("button",{type:"button",class:"pv-btn"},"Try another design");L.addEventListener("click",()=>e.change(U=>U.tokens.ornament.seed=(U.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let R=$("div",{class:"tune-row"});R.append(L),vt.append(R)}Dt(v,["headings","marks"],[],"Ornaments on every heading"),me(v),ki(v)}function me(v){let w=Object.entries(e.fieldRoles?.()??{}).filter(([b])=>!b.startsWith("field_"));if(!w.length)return;let A=e.spec(),S=jl(),x=p(v,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),T=(b,y)=>e.change(k=>{y?k.fields[b]=y:delete k.fields[b]},!0);if(S.length){let b=$("button",{type:"button",class:"pv-btn"},"Match my fields by name"),y=$("p",{class:"tune-note",role:"status"});b.addEventListener("click",()=>{let O=Ul(Object.fromEntries(w),S);e.change(B=>{for(let[j]of w)delete B.fields[j];Object.assign(B.fields,O)},!0),y.textContent=`Matched ${Object.keys(O).length} of ${w.length} spots. Check each one below.`});let k=$("div",{class:"tune-row"});k.append(b),x.append(k,y)}else{let b=$("p",{class:"tune-note"}),y=$("a",{href:"/skin-builder/brief/"},"your brief");b.append("List your board's fields in ",y," to pick them by name. Or type each field's number from your Admin CP."),x.append(b)}for(let[b,y]of w){let k=A.fields[b],O;if(S.length){let j=[{value:"",label:"Not on my board"},...S.map(F=>({value:String(F.id),label:F.name?`Field ${F.id}: ${F.name}`:`Field ${F.id}`}))];k&&!S.some(F=>F.id===k)&&j.push({value:String(k),label:`Field ${k}`}),O=ft(j,k?String(k):"",F=>T(b,F?Number(F):null))}else{let j=$("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});j.value=k?String(k):"",j.addEventListener("change",()=>{let F=Math.trunc(Number(j.value));T(b,j.value.trim()&&F>=1&&F<=999?F:null)}),O=j}let B=V(x,di(y.label),O);y.label!==di(y.label)&&(B.title=y.label)}let z=$("button",{type:"button",class:"pv-btn"},"Download field sheet");z.addEventListener("click",()=>{let b=e.spec(),y=Wl(b.skinName,ql(e.fieldRoles?.()??{},b.fields)),k=$("a",{href:URL.createObjectURL(new Blob([y],{type:"text/html"})),download:`${b.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(k),k.click(),k.remove(),setTimeout(()=>URL.revokeObjectURL(k.href),1e3)});let E=$("div",{class:"tune-row"});E.append(z),x.append(E)}function ki(v){let w=e.spec().tokens.buttons??{},A=p(v,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(x,T,z=!1)=>e.change(E=>{let b=E.tokens.buttons??={},y=b[x]??{show:"words"};T(y),y.show==="words"&&!y.words&&!y.emoji?delete b[x]:b[x]=y,Object.keys(b).length||delete E.tokens.buttons},z);for(let[x,T]of[["large","Topic and forum buttons"],["small","Post buttons"]]){A.append($("p",{class:"tune-subhead"},T));for(let z of Xn.filter(E=>ro[E].size===x)){let E=w[z],b=ro[z].label;V(A,b,ft(Object.keys(as).map(k=>({value:k,label:as[k]})),E?.show??"words",k=>S(z,O=>O.show=k,!0)));let y=E?.show??"words";if(y!=="emoji"){let k=$("input",{type:"text",maxlength:String(pl),placeholder:b});k.value=E?.words??"",k.addEventListener("change",()=>{let O=k.value.trim().replace(/[<>]/g,"");k.value=O,S(z,B=>{O&&O!==b?B.words=O:delete B.words})}),V(A,"Words",k).classList.add("tune-sub")}if(y!=="words"){let k=$("p",{class:"tune-note"}),O=$("input",{type:"text",maxlength:"12",spellcheck:"false"});O.value=E?.emoji??"",O.addEventListener("change",()=>{let j=O.value.trim();if(j&&!Gn(j)){k.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}k.textContent=j?"":"Add an emoji. Until then the button shows its words.",S(z,F=>{j?F.emoji=j:delete F.emoji})}),E?.emoji||(k.textContent="Add an emoji. Until then the button shows its words.");let B=V(A,"Emoji",O);B.classList.add("tune-sub"),k.id=`${O.id}-note`,O.setAttribute("aria-describedby",k.id),B.after(k)}}}}function yc(v){let w=e.spec(),A=p(v,"Board name","Your own words."),S=$("input",{type:"text",maxlength:"80"});S.value=w.board.name,S.addEventListener("input",()=>e.change(T=>T.board.name=S.value.trim()||"Your Board")),V(A,"Name",S);let x=$("input",{type:"text",maxlength:"160"});x.value=w.board.tagline,x.addEventListener("input",()=>e.change(T=>T.board.tagline=x.value.trim())),V(A,"Tagline",x),St(v,["header","navigation"]),Kt(v,["header","navigation"]),$t(v,["board","nav"]),gt(v,["header","navigation"]),Dt(v,["header"],[])}function xc(v){let w=e.spec().tokens.forumImages;St(v,["index","boardStats"]),$t(v,["category","forum"],"forum titles on the Topic list too");let A=p(v,"Forum images","Admins paste an image into each forum's description.");V(A,"Style",ft([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],w.style,S=>e.change(x=>x.tokens.forumImages.style=S))),V(A,"Shape",ft([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],w.shape,S=>e.change(x=>x.tokens.forumImages.shape=S))),V(A,"Where it sits",ft([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],w.place??"auto",S=>e.change(x=>x.tokens.forumImages.place=S))),V(A,"Keep in view",ft(["top","center","bottom"].map(S=>({value:S,label:hn(S)})),w.focus,S=>e.change(x=>x.tokens.forumImages.focus=S))),gt(v,["category","forum","stats"]),Ot(v,"small","Header and menu, Topic list, Posts"),Dt(v,[],["forums","stats"])}function Cc(v){St(v,["topicList"]),$t(v,["topic"]),gt(v,["topic"]),Dt(v,[],["topics"])}function kc(v){St(v,["postRow"]),$t(v,["postname","posttext"]),gt(v,["post","miniprofile"]),Ot(v,"post"),Dt(v,["posts"],["posts"])}function Lc(v){St(v,["profile"]),$t(v,["profilename"]),gt(v,["profile"]),Ot(v,"profile"),Dt(v,[],["profile"])}function Sc(v){St(v,["memberList"]),$t(v,["membername"]),gt(v,["member"]),Ot(v,"member"),Dt(v,[],["members"])}let Ms={skin:Xt,header:yc,index:xc,topics:Cc,posts:kc,profile:Lc,members:Sc};function bn(){let v=t.scrollTop,w=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let A=()=>{t.scrollTop=v,Math.abs(window.scrollY-w)>1&&window.scrollTo(window.scrollX,w)};requestAnimationFrame(()=>{A(),requestAnimationFrame(()=>{A(),t.style.minHeight=""})}),t.textContent="",c=null,u=null;let S=$("div",{class:"tune-head"});S.append($("h2",{},"Fine-tune"));let x=$("button",{type:"button",class:"pv-btn"},"Undo all changes");if(x.addEventListener("click",()=>e.reset()),S.append(x),t.append(S),l.matches&&t.append($("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),a.matches){let T=Yt("wa-tab-group",{class:"tune-tabs",active:i,"aria-label":"Areas of the skin"}),z=$("div");for(let[E,b]of Object.entries(ws)){T.append(Yt("wa-tab",{slot:"nav",panel:E},b));let y=Yt("wa-tab-panel",{name:E});E===i&&(z=$("div",{class:"tune-area",id:"tune-area"}),y.append(z)),T.append(y)}T.addEventListener("wa-tab-show",E=>{let b=E.detail?.name;!b||b===i||!(b in ws)||(i=b,zs(b),setTimeout(()=>{bn(),t.querySelector(`wa-tab[panel="${b}"]`)?.focus()}))}),t.append(T),Ms[i](z),r.add(i)}else for(let[T,z]of Object.entries(ws)){let E=bi("tune-area-fold",z,s.has(T),k=>{k?(s.add(T),zs(T)):s.delete(T)});E.setAttribute("appearance","outlined");let b=$("div",{class:"tune-area"});E.append(b),t.append(E);let y=i;i=T,Ms[T](b),r.add(T),i=y}C()}function zs(v){let w=Vu[v];w&&e.showPage?.(w)}return{refresh:C,redraw:bn}}var Ku="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Xu=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Ku)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,Cs=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});'+Qu+Zu+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,Gu="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",Zu=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(Gu)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,Ju="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",Qu=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(Ju)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,tp="<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>",ep='(function(){var drag=null;function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',op="<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>",np='(function(){var drag=null,over=null;function id(el){return el.getAttribute("data-mw-piece")}function spot(v){return v.slice(0,v.indexOf("."))}function send(m){parent.postMessage({mwPiece:m},"*")}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)?t:null}document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";if(ts)send({id:id(d.el),toSlot:ts});else if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',ip="<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}</style>",sp='(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="\u283F";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);function id(el){return el.getAttribute("data-mw-piece")}function sec(v){return v.slice(0,v.indexOf("."))}function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";return}el.classList.add("mw-pv-hover");var r=el.getBoundingClientRect();g.style.left=Math.max(2,r.left+2)+"px";g.style.top=Math.max(2,r.top+2)+"px";g.style.display="block";}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))?t:null}document.addEventListener("pointermove",function(e){if(drag){drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;return}if(e.target===g)return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);document.addEventListener("scroll",function(){if(!drag)show(null)},true);g.addEventListener("pointerdown",function(e){if(!cur)return;e.preventDefault();drag={el:cur,sx:e.clientX,sy:e.clientY};g.setPointerCapture(e.pointerId);cur.style.pointerEvents="none";cur.style.zIndex="50";cur.style.opacity=".75";g.style.display="none";mwTrayShow(id(cur));});g.addEventListener("pointermove",function(e){if(!drag)return;mwTrayAt(e.clientX,e.clientY);drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;});g.addEventListener("pointerup",function(e){if(!drag)return;var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else show(null);});})();',nc=t=>`var mwSlots=${JSON.stringify(t).replace(/</g,"\\u003c")};function mwTrayShow(pid){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),list=mwSlots.filter(function(s){return s.id.split(".")[0]===sec&&s.id!==own});if(!list.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("Drop into an empty spot:"));list.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();}function mwTrayAt(x,y){var t=document.getElementById("mw-pv-tray");if(!t)return null;var hit=null;t.querySelectorAll("[data-mw-to-slot]").forEach(function(b){var r=b.getBoundingClientRect(),on=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"#2f6fd0":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`;function ic(t,e,o="",n=[]){let i=o==="move",s=Xu+(i?tp+op:o==="handles"?ip:""),r=i?Cs(e).replace("<\/script>",`${nc(n)}${np}${ep}<\/script>`):o==="handles"?Cs(e).replace("<\/script>",`${nc(n)}${sp}<\/script>`):Cs(e);return t.replace("</head>",`${s}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${r}</body>`)}async function mn(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function sc(){try{return!!(await mn("/api/me")).user}catch{return!1}}var rc=()=>mn("/api/skins"),ac=t=>mn(`/api/skins/${encodeURIComponent(t)}`),lc=(t,e,o)=>mn("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:dc(e)})}),cc=t=>mn(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function ks(t){return!!t.images.background?.startsWith("blob:")}function dc(t){if(!ks(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Ls="musewith-preview-draft";function uc(){try{let t=JSON.parse(localStorage.getItem(Ls)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function vi(t){try{localStorage.setItem(Ls,JSON.stringify({...t,spec:dc(t.spec)}))}catch{}}function wi(){try{localStorage.removeItem(Ls)}catch{}}var fn=matchMedia(xs),rp="/skin-builder/preview/pack/",Ss=new Map;function Ro(t){return Ss.has(t)||Ss.set(t,fetch(rp+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Ss.get(t)}var I={spec:"",page:"index",theme:"light",width:"desktop",zoom:!1,scroll:null,move:!1},He=new Map,xi=[],ot=t=>document.getElementById(t),_e=()=>(He.has(I.spec)||He.set(I.spec,structuredClone((xi.find(t=>t.id===I.spec)??xi[0]).spec)),He.get(I.spec));addEventListener("message",t=>{let e=ot("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(I.scroll=t.data.mwScroll);let o=t.data?.mwMove;if(o&&typeof o.id=="string"&&typeof o.x=="number"&&typeof o.y=="number"){let s=_e();(s.tokens.positions??={})[o.id]={x:Math.min(1,Math.max(0,o.x)),y:Math.min(1,Math.max(0,o.y))},As?.(),ne()}let n=t.data?.mwPiece;if(n&&typeof n.id=="string"&&(ap(n)&&As?.(),ne()),typeof t.data?.mwFound=="number"&&Ue){let s=t.data.mwFound===0?Ue.pages.shift():void 0;s?(I.page=s,I.scroll=null,ne()):Ue=null}let i=t.data?.mwGo;(i==="index"||i==="forum"||i==="topic"||i==="profile"||i==="members")&&(I.page=i,I.scroll=null,ne())});var it={id:"",spec:null,list:[],max:25,member:!1},ke=t=>ot("pv-save-status").textContent=t,pc;function ho(){clearTimeout(pc),pc=setTimeout(()=>vi({base:I.spec,...it.id?{savedId:it.id}:{},name:ot("pv-name").value,spec:_e()}),400)}function Ci(){if(ot("pv-login").hidden=it.member,ot("pv-save-tools").hidden=!it.member,!it.member)return;ot("pv-save").textContent=it.id?"Save changes":"Save",ot("pv-save-new").hidden=!it.id,ot("pv-delete").hidden=!it.id;let t=ot("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:it.list.length?`Your saved skins (${it.list.length} of ${it.max})`:"No saved skins yet"}),...it.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=it.id,t.disabled=!it.list.length}async function $s(){let t=await rc();it.list=t.skins,it.max=t.max}function Es(t){for(let e of qt){let o=t.parts[e],n=gn.find(i=>i.id===o.part)?.slots??{};for(let i of["slots","layout","pieces"]){let s=o[i];if(s){for(let r of Object.keys(s))r in n||delete s[r];Object.keys(s).length||delete o[i]}}}return t}async function hc(t,e){ke("Opening\u2026");try{let o=await ac(t);it.id=o.id,it.spec=structuredClone(o.spec),He.set(I.spec,Es(o.spec)),ot("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),wi(),ke(`Opened ${o.name}.`)}catch(o){ke(o.message)}Ci(),e(),ne()}async function mc(t){let e=ot("pv-name"),o=e.value.trim()||_e().board.name;e.value=o;let n=_e();ke("Saving\u2026");try{let i=await lc(o,n,t?void 0:it.id||void 0);it.id=i.id,it.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(i.id)}`),await $s(),wi(),ke(`Saved ${i.name}.${ks(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(i){ke(i.message)}Ci()}var Ue=null;function fc(){Ue&&ot("pv-frame").contentWindow?.postMessage({mwFind:{hex:Ue.hex,kind:Ue.kind}},"*")}var As,gn=[];function ap(t){let[e,o,n]=t.id.split("."),i=_e();if(!e||!o||!qt.includes(e))return!1;let s=i.parts[e],r=gn.find(h=>h.id===s.part)?.slots?.[o]?.default;if(!r)return!1;let a=s.slots?.[o]??r,l=ze(a,s.layout?.[o]),c=ln(l,Number(n));if(!c)return!1;let u=h=>{let p=gn.find(_=>_.id===s.part)?.slots?.[h],m=l[c[0]].items[c[1]].entry,g=typeof m=="string"?m:m.kind;if(!p||!p.kinds.includes(g))return null;let C=s.slots?.[h]??p.default;return typeof m=="string"&&C.some(_=>_===g)?null:p};if(typeof t.toSlot=="string"){let[h,p]=t.toSlot.split("."),m=h===e&&p&&p!==o?u(p):null;return m?(cn(s,o,r,Number(n),p,m.default),ho(),!0):!1}if(typeof t.to=="string"&&["before","after","above","below"].includes(t.where)){let[h,p,m]=t.to.split(".");if(h===e&&p&&p!==o){let C=u(p);return C?(cn(s,o,r,Number(n),p,C.default,{index:Number(m),where:t.where}),ho(),!0):!1}let g=h===e&&p===o?ln(l,Number(m)):null;if(!g)return!1;l=Ll(l,c[0],c[1],g[0],g[1],t.where)}else if(t.move==="up"||t.move==="down"||t.move==="left"||t.move==="right")l=lo(l,c[0],c[1],t.move);else if(typeof t.dx=="number"&&typeof t.dy=="number"){let h=l[c[0]].items[c[1]],p=h.nudge??[0,0];h.nudge=[Math.max(-ee,Math.min(ee,Math.round(p[0]+t.dx))),Math.max(-ee,Math.min(ee,Math.round(p[1]+t.dy)))]}else return!1;return To(s,o,l,r),ho(),!0}var gc=0,Ts={},wc=null;async function ne(){let t=++gc,e=ot("pv-status");e.textContent="Loading\u2026";try{let o=_e(),[n,i]=await Promise.all([Ro("base.json"),Ro(`pages/${I.page}.json`)]),s=Object.values(o.parts).map(M=>M.part),r={};if(await Promise.all(s.map(async M=>r[M]=await Ro(`parts/${M}.json`))),t!==gc)return;let a={};for(let M of qt){let D=r[o.parts[M].part];Object.assign(a,Ol(D.manifest,o.parts[M],W=>D.blocks[W]?.fields))}JSON.stringify(a)!==JSON.stringify(Ts)&&(Ts=a,wc?.());let l=o.tokens.themes,c=!!l.light,u=!!l.dark;I.theme==="dark"&&!u&&(I.theme="light"),I.theme==="light"&&!c&&(I.theme="dark");for(let M of document.querySelectorAll("[data-theme-pick]")){let D=M.dataset.themePick;M.hidden=D==="dark"?!u:!c}let h=I.move&&I.width!=="phone",p=!h&&I.width!=="phone"&&!fn.matches,{html:m}=Bl(o,{base:n,page:i,parts:r},I.page,{theme:I.theme,markPieces:h||p}),g=ot("pv-frame"),C=[];if(h||p)for(let M of qt){let D=o.parts[M];for(let[W,Q]of Object.entries(gn.find(yt=>yt.id===D.part)?.slots??{}))(D.slots?.[W]??Q.default).length||C.push({id:`${M}.${W}`,label:Q.label})}g.srcdoc=ic(Hl(Vl(m).html),I.scroll,h?"move":p?"handles":"",C);let _=ot("pv-move-note");_.hidden=!I.move,_.textContent=I.width==="phone"?"Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place.":m.includes("data-mw-move")||m.includes("data-mw-piece")?"Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too.":"Nothing on this page can move yet. Try the Hero image header on the Index.",yi(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===I.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===I.theme));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===I.width));ot("pv-move").setAttribute("aria-pressed",String(I.move))}var bc={desktop:1280,tablet:768,phone:375};function yi(){let t=ot("pv-fit"),e=ot("pv-frame"),o=ot("pv-zoom"),n=t.parentElement,i=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),s=Math.max(200,n.clientWidth-i),r=I.width==="desktop"?Math.max(s,bc.desktop):bc[I.width],a=s<r,l=a&&!I.zoom?s/r:1,c=Math.round(innerHeight*(fn.matches?.42:.8));e.style.width=`${r}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(s,r*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&I.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(I.zoom)),o.textContent=I.zoom?"Fit to screen":"Zoom in"}var vc,lp=()=>{clearTimeout(vc),vc=setTimeout(()=>{ne()},180)};async function cp(){let[t,e,o]=await Promise.all([Ro("specs.json"),Ro("parts.json"),Ro("fonts.json")]);gn=e,xi=t,ot("pv-frame").addEventListener("load",fc);let n=ot("pv-spec");for(let c of t)n.append(Object.assign(document.createElement("option"),{value:c.id,textContent:c.name}));t.length===1&&(n.hidden=!0,n.previousElementSibling?.removeAttribute("for"),Object.assign(ot("pv-base"),{hidden:!1,textContent:t[0].name})),I.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(I.theme="dark");let i=oc(ot("pv-tune"),{parts:e,fonts:o.groups,spec:_e,theme:()=>{let c=_e().tokens.themes;return c[I.theme]||(I.theme=c.light?"light":"dark"),I.theme},change(c,u){Ue=null,c(_e()),u?i.redraw():i.refresh(),lp(),ho()},fieldRoles:()=>Ts,showColor(c,u){Ue={hex:c,kind:u,pages:["index","topic","profile","forum","members"].filter(h=>h!==I.page)},fc()},showPage(c){I.page!==c&&(I.page=c,I.scroll=null,ne())},reset(){it.spec?He.set(I.spec,structuredClone(it.spec)):He.delete(I.spec),wi(),i.redraw(),ne()}});wc=()=>i.redraw(),As=()=>{i.redraw(),ho()};let s=()=>i.redraw();it.member=await sc();let r=new URLSearchParams(location.search).get("skin"),a=uc();if(it.member){await $s().catch(()=>{});let c=r??a?.savedId;c&&it.list.some(u=>u.id===c)&&(await hc(c,s),a&&a.savedId===c&&(He.set(I.spec,Es(a.spec)),ot("pv-name").value=a.name,vi(a),ke("Your unsaved changes are back. Press Save changes to keep them.")))}!it.id&&a&&!a.savedId&&xi.some(c=>c.id===a.base)&&(I.spec=a.base,n.value=a.base,He.set(I.spec,Es(a.spec)),ot("pv-name").value=a.name,vi(a),ke(it.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ci(),ot("pv-name").addEventListener("input",ho),ot("pv-save").addEventListener("click",()=>{mc(!1)}),ot("pv-save-new").addEventListener("click",()=>{mc(!0)}),ot("pv-saved").addEventListener("change",c=>{let u=c.target.value;u&&hc(u,s)}),ot("pv-delete").addEventListener("click",async()=>{let c=ot("pv-name").value||"this skin";if(!(!it.id||!confirm(`Delete ${c}? This can't be undone.`))){try{await cc(it.id),it.id="",it.spec=null,history.replaceState(null,"",location.pathname),await $s(),ho(),ke(`Deleted ${c}. What's on screen stays until you leave or press Undo all changes.`)}catch(u){ke(u.message)}Ci()}}),ot("pv-zoom").addEventListener("click",()=>{I.zoom=!I.zoom,yi()}),new ResizeObserver(()=>yi()).observe(ot("pv-fit").parentElement);let l=()=>{ot("pv-move").closest(".pv-row").hidden=fn.matches,fn.matches&&I.move&&(I.move=!1,ne()),yi()};fn.addEventListener("change",l),l(),ot("pv-move").addEventListener("click",()=>{I.move=!I.move,ne()}),n.addEventListener("change",()=>{I.spec=n.value,I.scroll=null,i.redraw(),ne()}),document.addEventListener("click",c=>{let u=c.target.closest(".pv-tools button");if(u){if(u.dataset.page)I.page=u.dataset.page,I.scroll=null;else if(u.dataset.themePick)I.theme=u.dataset.themePick;else if(u.dataset.width)I.width=u.dataset.width,I.zoom=!1;else return;i.redraw(),ne()}}),await ne(),i.redraw()}cp();})();
