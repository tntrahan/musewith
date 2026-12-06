"use strict";(()=>{/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Br=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ln=globalThis,Sn=Ln.ShadowRoot&&(Ln.ShadyCSS===void 0||Ln.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ai=Symbol(),Dr=new WeakMap,Bo=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Ai)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(Sn&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=Dr.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Dr.set(o,e))}return e}toString(){return this.cssText}},Nr=t=>new Bo(typeof t=="string"?t:t+"",void 0,Ai),G=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,i,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new Bo(o,t,Ai)},Vr=(t,e)=>{if(Sn)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),i=Ln.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=o.cssText,t.appendChild(n)}},Ti=Sn?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return Nr(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Dc,defineProperty:Nc,getOwnPropertyDescriptor:Vc,getOwnPropertyNames:Hc,getOwnPropertySymbols:Uc,getPrototypeOf:jc}=Object,$n=globalThis,Hr=$n.trustedTypes,qc=Hr?Hr.emptyScript:"",Wc=$n.reactiveElementPolyfillSupport,Do=(t,e)=>t,No={toAttribute(t,e){switch(e){case Boolean:t=t?qc:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},En=(t,e)=>!Dc(t,e),Ur={attribute:!0,type:String,converter:No,reflect:!1,useDefault:!1,hasChanged:En};Symbol.metadata??=Symbol("metadata"),$n.litPropertyMetadata??=new WeakMap;var $e=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=Ur){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,o);i!==void 0&&Nc(this.prototype,e,i)}}static getPropertyDescriptor(e,o,n){let{get:i,set:r}=Vc(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ur}static _$Ei(){if(this.hasOwnProperty(Do("elementProperties")))return;let e=jc(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Do("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Do("properties"))){let o=this.properties,n=[...Hc(o),...Uc(o)];for(let i of n)this.createProperty(i,o[i])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,i]of o)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let i=this._$Eu(o,n);i!==void 0&&this._$Eh.set(i,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)o.unshift(Ti(i))}else e!==void 0&&o.push(Ti(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Vr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:No).toAttribute(o,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,o){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:No;this._$Em=i;let a=s.fromAttribute(o,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,o,n,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??En)(r,o)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:i,wrapped:r},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};$e.elementStyles=[],$e.shadowRootOptions={mode:"open"},$e[Do("elementProperties")]=new Map,$e[Do("finalized")]=new Map,Wc?.({ReactiveElement:$e}),($n.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zi=globalThis,jr=t=>t,An=zi.trustedTypes,qr=An?An.createPolicy("lit-html",{createHTML:t=>t}):void 0,Ri="$lit$",Ee=`lit$${Math.random().toFixed(9).slice(2)}$`,_i="?"+Ee,Yc=`<${_i}>`,Xe=document,Ho=()=>Xe.createComment(""),Uo=t=>t===null||typeof t!="object"&&typeof t!="function",Oi=Array.isArray,Zr=t=>Oi(t)||typeof t?.[Symbol.iterator]=="function",Mi=`[ 	
\f\r]`,Vo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Wr=/-->/g,Yr=/>/g,Ye=RegExp(`>|${Mi}(?:([^\\s"'>=/]+)(${Mi}*=${Mi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Kr=/'/g,Xr=/"/g,Jr=/^(?:script|style|textarea|title)$/i,Fi=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),j=Fi(1),Qr=Fi(2),ts=Fi(3),Bt=Symbol.for("lit-noChange"),ht=Symbol.for("lit-nothing"),Gr=new WeakMap,Ke=Xe.createTreeWalker(Xe,129);function es(t,e){if(!Oi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return qr!==void 0?qr.createHTML(e):e}var os=(t,e)=>{let o=t.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=Vo;for(let a=0;a<o;a++){let l=t[a],c,d,h=-1,p=0;for(;p<l.length&&(s.lastIndex=p,d=s.exec(l),d!==null);)p=s.lastIndex,s===Vo?d[1]==="!--"?s=Wr:d[1]!==void 0?s=Yr:d[2]!==void 0?(Jr.test(d[2])&&(i=RegExp("</"+d[2],"g")),s=Ye):d[3]!==void 0&&(s=Ye):s===Ye?d[0]===">"?(s=i??Vo,h=-1):d[1]===void 0?h=-2:(h=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Ye:d[3]==='"'?Xr:Kr):s===Xr||s===Kr?s=Ye:s===Wr||s===Yr?s=Vo:(s=Ye,i=void 0);let m=s===Ye&&t[a+1].startsWith("/>")?" ":"";r+=s===Vo?l+Yc:h>=0?(n.push(c),l.slice(0,h)+Ri+l.slice(h)+Ee+m):l+Ee+(h===-2?a:m)}return[es(t,r+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},jo=class t{constructor({strings:e,_$litType$:o},n){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[c,d]=os(e,o);if(this.el=t.createElement(c,n),Ke.currentNode=this.el.content,o===2||o===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(i=Ke.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let h of i.getAttributeNames())if(h.endsWith(Ri)){let p=d[s++],m=i.getAttribute(h).split(Ee),x=/([.?@])?(.*)/.exec(p);l.push({type:1,index:r,name:x[2],strings:m,ctor:x[1]==="."?Mn:x[1]==="?"?zn:x[1]==="@"?Rn:Ze}),i.removeAttribute(h)}else h.startsWith(Ee)&&(l.push({type:6,index:r}),i.removeAttribute(h));if(Jr.test(i.tagName)){let h=i.textContent.split(Ee),p=h.length-1;if(p>0){i.textContent=An?An.emptyScript:"";for(let m=0;m<p;m++)i.append(h[m],Ho()),Ke.nextNode(),l.push({type:2,index:++r});i.append(h[p],Ho())}}}else if(i.nodeType===8)if(i.data===_i)l.push({type:2,index:r});else{let h=-1;for(;(h=i.data.indexOf(Ee,h+1))!==-1;)l.push({type:7,index:r}),h+=Ee.length-1}r++}}static createElement(e,o){let n=Xe.createElement("template");return n.innerHTML=e,n}};function Ge(t,e,o=t,n){if(e===Bt)return e;let i=n!==void 0?o._$Co?.[n]:o._$Cl,r=Uo(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(t),i._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=i:o._$Cl=i),i!==void 0&&(e=Ge(t,i._$AS(t,e.values),i,n)),e}var Tn=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,i=(e?.creationScope??Xe).importNode(o,!0);Ke.currentNode=i;let r=Ke.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new go(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new _n(r,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(r=Ke.nextNode(),s++)}return Ke.currentNode=Xe,i}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},go=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,i){this.type=2,this._$AH=ht,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=Ge(this,e,o),Uo(e)?e===ht||e==null||e===""?(this._$AH!==ht&&this._$AR(),this._$AH=ht):e!==this._$AH&&e!==Bt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Zr(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==ht&&Uo(this._$AH)?this._$AA.nextSibling.data=e:this.T(Xe.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=jo.createElement(es(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(o);else{let r=new Tn(i,this),s=r.u(this.options);r.p(o),this.T(s),this._$AH=r}}_$AC(e){let o=Gr.get(e.strings);return o===void 0&&Gr.set(e.strings,o=new jo(e)),o}k(e){Oi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,i=0;for(let r of e)i===o.length?o.push(n=new t(this.O(Ho()),this.O(Ho()),this,this.options)):n=o[i],n._$AI(r),i++;i<o.length&&(this._$AR(n&&n._$AB.nextSibling,i),o.length=i)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=jr(e).nextSibling;jr(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Ze=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,i,r){this.type=1,this._$AH=ht,this._$AN=void 0,this.element=e,this.name=o,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=ht}_$AI(e,o=this,n,i){let r=this.strings,s=!1;if(r===void 0)e=Ge(this,e,o,0),s=!Uo(e)||e!==this._$AH&&e!==Bt,s&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=Ge(this,a[n+l],o,l),c===Bt&&(c=this._$AH[l]),s||=!Uo(c)||c!==this._$AH[l],c===ht?e=ht:e!==ht&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!i&&this.j(e)}j(e){e===ht?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Mn=class extends Ze{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===ht?void 0:e}},zn=class extends Ze{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==ht)}},Rn=class extends Ze{constructor(e,o,n,i,r){super(e,o,n,i,r),this.type=5}_$AI(e,o=this){if((e=Ge(this,e,o,0)??ht)===Bt)return;let n=this._$AH,i=e===ht&&n!==ht||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==ht&&(n===ht||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_n=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ge(this,e)}},ns={M:Ri,P:Ee,A:_i,C:1,L:os,R:Tn,D:Zr,V:Ge,I:go,H:Ze,N:zn,U:Rn,B:Mn,F:_n},Kc=zi.litHtmlPolyfillSupport;Kc?.(jo,go),(zi.litHtmlVersions??=[]).push("3.3.3");var is=(t,e,o)=>{let n=o?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=o?.renderBefore??null;n._$litPart$=i=new go(e.insertBefore(Ho(),r),r,void 0,o??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Pi=globalThis,Pe=class extends $e{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=is(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Bt}};Pe._$litElement$=!0,Pe.finalized=!0,Pi.litElementHydrateSupport?.({LitElement:Pe});var Xc=Pi.litElementPolyfillSupport;Xc?.({LitElement:Pe});(Pi.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rs=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gc(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Je(t,e,o="vertical",n="smooth"){let i=Gc(t,e),r=i.top+e.scrollTop,s=i.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(r<c?e.scrollTo({top:r,behavior:n}):r+t.clientHeight>d&&e.scrollTo({top:r-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Z(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,i)=>{let{update:r}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),h=this[c];d!==h&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[i](d,h)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zc=Object.defineProperty,Jc=Object.getOwnPropertyDescriptor,ss=t=>{throw TypeError(t)},u=(t,e,o,n)=>{for(var i=n>1?void 0:n?Jc(e,o):e,r=t.length-1,s;r>=0;r--)(s=t[r])&&(i=(n?s(e,o,i):s(i))||i);return n&&i&&Zc(e,o,i),i},as=(t,e,o)=>e.has(t)||ss("Cannot "+o),ls=(t,e,o)=>(as(t,e,"read from private field"),o?o.call(t):e.get(t)),cs=(t,e,o)=>e.has(t)?ss("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),ds=(t,e,o,n)=>(as(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var lt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Qc={attribute:!0,type:String,converter:No,reflect:!1,hasChanged:En},td=(t=Qc,e,o)=>{let{kind:n,metadata:i}=o,r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function f(t){return(e,o)=>typeof o=="object"?td(t,e,o):((n,i,r)=>{let s=i.hasOwnProperty(r);return i.constructor.createProperty(r,n),s?Object.getOwnPropertyDescriptor(i,r):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function St(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Qe=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function K(t,e){return(o,n,i)=>{let r=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:i??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Qe(o,n,{get(){let l=s.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Qe(o,n,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ed=G`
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
`,od=/;\s+$/;function nd(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function us(t){let{property:e,value:o,element:n}=t;if(o){let i=n.getAttribute("style")||"";i&&(i.match(od)||(i+=";"),i+=" ");let r=`${e}: ${o}`;return i.includes(r)?void 0:`${i}${r};`}return null}var On,mt=class extends Pe{constructor(){super(),cs(this,On,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[ed,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){ls(this,On)||(this.constructor.elementProperties.forEach((n,i)=>{n.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),ds(this,On,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=us({property:nd(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=us({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};On=new WeakMap;u([f()],mt.prototype,"dir",2);u([f()],mt.prototype,"lang",2);u([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],mt.prototype,"didSSR",2);var Ii=new Set,bo=new Map,Ae,Bi="ltr",Di="en",ps=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(ps){let t=new MutationObserver(hs);Bi=document.documentElement.dir||"ltr",Di=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function qo(...t){t.map(e=>{let o=e.$code.toLowerCase();bo.has(o)?bo.set(o,Object.assign(Object.assign({},bo.get(o)),e)):bo.set(o,e),Ae||(Ae=e)}),hs()}function hs(){ps&&(Bi=document.documentElement.dir||"ltr",Di=document.documentElement.lang||navigator.language),[...Ii.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Fn=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ii.add(this.host)}hostDisconnected(){Ii.delete(this.host)}dir(){return`${this.host.dir||Bi}`.toLowerCase()}lang(){let e=`${this.host.lang||Di}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ae?Ae.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=i.language.toLowerCase(),s=(n=(o=i.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=bo.get(`${r}-${s}`),l=bo.get(r);return{locale:i,language:r,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:i,secondary:r}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(i&&i[e]||r&&r[e]||o.includeFallback&&Ae&&Ae[e])}term(e,...o){let{primary:n,secondary:i}=this.getTranslationData(this.lang()),r;if(n&&n[e])r=n[e];else if(i&&i[e])r=i[e];else if(Ae&&Ae[e])r=Ae[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...o):r}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ms={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};qo(ms);var fs=ms;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tt=class extends Fn{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};qo(fs);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ee={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ie=t=>(...e)=>({_$litDirective$:t,values:e}),fe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ft=Ie(class extends fe{constructor(t){if(super(t),t.type!==ee.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let i=!!e[n];i===this.st.has(n)||this.nt?.has(n)||(i?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Bt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yt=class extends mt{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Tt(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(i=>i.attributeName==="active"&&i.target.tagName.toLowerCase()==="wa-tab").map(i=>i.target).find(i=>i.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Je(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",s=null;if(i?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Je(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,i=t+n;for(;t<this.tabs.length;){if(o=this.tabs[i]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;i+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Je(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new Ir({name:o.panel})),this.dispatchEvent(new Br({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return j`
      <div
        part="base tab-group"
        class=${ft({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?j`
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

          ${this.hasScrollControls?j`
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
    `}};Yt.css=rs;u([K(".tab-group")],Yt.prototype,"tabGroup",2);u([K(".body slot")],Yt.prototype,"defaultSlot",2);u([K(".nav")],Yt.prototype,"nav",2);u([St()],Yt.prototype,"hasScrollControls",2);u([f({reflect:!0})],Yt.prototype,"active",2);u([f()],Yt.prototype,"placement",2);u([f()],Yt.prototype,"activation",2);u([f({attribute:"without-scroll-controls",type:Boolean})],Yt.prototype,"withoutScrollControls",2);u([Z("active")],Yt.prototype,"updateActiveTab",1);u([Z("withoutScrollControls",{waitUntilFirstUpdate:!0})],Yt.prototype,"updateScrollControls",1);Yt=u([lt("wa-tab-group")],Yt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gs=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var id=0,Be=class extends mt{constructor(){super(...arguments),this.attrId=++id,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return j`
      <div
        part="base tab-panel"
        class=${ft({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Be.css=gs;u([f({reflect:!0})],Be.prototype,"name",2);u([f({type:Boolean,reflect:!0})],Be.prototype,"active",2);u([f({reflect:!0})],Be.prototype,"role",2);u([Z("active")],Be.prototype,"handleActiveChange",1);Be=u([lt("wa-tab-panel")],Be);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bs=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var rd=0,oe=class extends mt{constructor(){super(...arguments),this.attrId=++rd,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,j`
      <div
        part="base tab"
        class=${ft({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};oe.css=bs;u([K(".tab")],oe.prototype,"tab",2);u([f({reflect:!0})],oe.prototype,"panel",2);u([f({type:Boolean,reflect:!0})],oe.prototype,"active",2);u([f({type:Boolean,reflect:!0})],oe.prototype,"disabled",2);u([f({type:Number,reflect:!0})],oe.prototype,"tabIndex",2);u([f({reflect:!0})],oe.prototype,"slot",2);u([f({reflect:!0})],oe.prototype,"role",2);u([Z("active")],oe.prototype,"handleActiveChange",1);u([Z("disabled")],oe.prototype,"handleDisabledChange",1);oe=u([lt("wa-tab")],oe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pn=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let i in e.validity){if(i==="valid")continue;let r=i;e.validity[r]&&o.invalidKeys.push(r)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var In=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sd=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Ot=class extends mt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new In))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[sd()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let i of t){let{isValid:r,message:s,invalidKeys:a}=i.checkValidity(this);r||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Ot.formAssociated=!0;u([f({reflect:!0})],Ot.prototype,"name",2);u([f({type:Boolean})],Ot.prototype,"disabled",2);u([f({state:!0,attribute:!1})],Ot.prototype,"valueHasChanged",2);u([f({state:!0,attribute:!1})],Ot.prototype,"hasInteracted",2);u([f({attribute:"custom-error",reflect:!0})],Ot.prototype,"customError",2);u([f({attribute:!1,state:!0,type:Object})],Ot.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vs={small:"s",medium:"m",large:"l"},ws=new Set;function ge(t,e){e in vs&&!ws.has(`${t}:${e}`)&&(ws.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${vs[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var De=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var be=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ys=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bn=G`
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
 */var Ut=t=>t??ht;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Cs=Symbol.for(""),ad=t=>{if(t?.r===Cs)return t?._$litStatic$};var Ni=(t,...e)=>({_$litStatic$:e.reduce((o,n,i)=>o+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[i+1],t[0]),r:Cs}),xs=new Map,Vi=t=>(e,...o)=>{let n=o.length,i,r,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(r=o[c],(i=ad(r))!==void 0);)l+=i+e[++c],d=!0;c!==n&&a.push(r),s.push(l),c++}if(c===n&&s.push(e[n]),d){let h=s.join("$$lit$$");(e=xs.get(h))===void 0&&(s.raw=s,xs.set(h,e=s)),o=a}return t(e,...o)},Dn=Vi(j),Km=Vi(Qr),Xm=Vi(ts);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q=class extends Ot{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new De(this,"[default]","start","end"),this.localize=new Tt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Pn()]}handleSizeChange(){ge(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",i),t.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},i=r=>{r===t&&n()};window.addEventListener("click",i),setTimeout(n)}handleInvalid(){this.dispatchEvent(new In)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,i=!1;[...t].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let s=r;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):i=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Ni`a`:Ni`button`;return Dn`
      <${e}
        part="base button"
        class=${ft({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Ut(t?void 0:this.disabled)}
        type=${Ut(t?void 0:this.type)}
        title=${this.title}
        name=${Ut(t?void 0:this.name)}
        value=${Ut(t?void 0:this.value)}
        href=${Ut(t?this.href:void 0)}
        target=${Ut(t?this.target:void 0)}
        download=${Ut(t?this.download:void 0)}
        rel=${Ut(t&&this.rel?this.rel:void 0)}
        role=${Ut(t?void 0:"button")}
        aria-disabled=${Ut(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Dn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Dn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};Q.shadowRootOptions={...Ot.shadowRootOptions,delegatesFocus:!0};Q.css=[ys,Bn,be];u([K(".button")],Q.prototype,"button",2);u([K("slot:not([name])")],Q.prototype,"labelSlot",2);u([St()],Q.prototype,"invalid",2);u([St()],Q.prototype,"isIconButton",2);u([f()],Q.prototype,"title",2);u([f({reflect:!0})],Q.prototype,"variant",2);u([f({reflect:!0})],Q.prototype,"appearance",2);u([f({reflect:!0})],Q.prototype,"size",2);u([Z("size")],Q.prototype,"handleSizeChange",1);u([f({attribute:"with-caret",type:Boolean,reflect:!0})],Q.prototype,"withCaret",2);u([f({attribute:"with-start",type:Boolean})],Q.prototype,"withStart",2);u([f({attribute:"with-end",type:Boolean})],Q.prototype,"withEnd",2);u([f({type:Boolean})],Q.prototype,"disabled",2);u([f({type:Boolean,reflect:!0})],Q.prototype,"loading",2);u([f({type:Boolean,reflect:!0})],Q.prototype,"pill",2);u([f()],Q.prototype,"type",2);u([f({reflect:!0})],Q.prototype,"name",2);u([f({reflect:!0})],Q.prototype,"value",2);u([f({reflect:!0})],Q.prototype,"href",2);u([f()],Q.prototype,"target",2);u([f()],Q.prototype,"rel",2);u([f()],Q.prototype,"download",2);u([f({attribute:"formaction"})],Q.prototype,"formAction",2);u([f({attribute:"formenctype"})],Q.prototype,"formEnctype",2);u([f({attribute:"formmethod"})],Q.prototype,"formMethod",2);u([f({attribute:"formnovalidate",type:Boolean})],Q.prototype,"formNoValidate",2);u([f({attribute:"formtarget"})],Q.prototype,"formTarget",2);u([Z("disabled",{waitUntilFirstUpdate:!0})],Q.prototype,"handleDisabledChange",1);u([Z("href")],Q.prototype,"handleHrefChange",1);u([Z("loading",{waitUntilFirstUpdate:!0})],Q.prototype,"handleLoadingChange",1);Q=u([lt("wa-button")],Q);Q.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ks=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hi=class extends mt{constructor(){super(...arguments),this.localize=new Tt(this)}render(){return j`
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
    `}};Hi.css=ks;Hi=u([lt("wa-spinner")],Hi);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ls=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ss=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $s=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ui="",ji="";function Ne(){return Ui||(Ui=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Ui}function Wo(){return ji||(ji=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),ji}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ld="",qi="";function Es(){return ld.replace(/\/$/,"")}function cd(t){qi=t}function As(){if(!qi){let t=document.querySelector("[data-fa-kit-code]");t&&cd(t.getAttribute("data-fa-kit-code")||"")}return qi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ts="7.3.0";function Wi(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function dd(t,e,o){let n=Wi(t,e,o),i=Es();if(i)return`${i}/${n}/${t}.svg`;let r=As();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Ts}/svgs/${n}/${t}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Ts}/svgs/${n}/${t}.svg`}var ud={name:"default",resolver:(t,e,o)=>dd(t,e||Ne(),o||Wo()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||Ne(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let i=[...t.querySelectorAll("path")],r=i.find(a=>!a.hasAttribute("opacity")),s=i.find(a=>a.hasAttribute("opacity"));if(!r||!s)return;if(r.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&r&&s){let a=s.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Ms=ud;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zs={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pd(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Yo={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Rs=new Map,hd={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Yo[o]??Yo.solid)[t]??Yo.regular[t]??Yo.regular["circle-question"];return l?pd(l):""},i=Wi(t,Ne(),Wo()),r=zs[i];if(!r)return n();let s=Rs.get(i);return s||(s=r().then(a=>a.default,()=>{}),Rs.set(i,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Ko=hd;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nn=[Ms,Ko],Yi=new Set;function Ki(t){Yi.add(t)}function Xi(t){Yi.delete(t)}function Xo(t){return Nn.find(e=>e.name===t)}function Vn(t,e){_s(t),Nn.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),Yi.forEach(o=>{o.library===t&&o.setIcon()})}function _s(t){Nn=Nn.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Xf}=ns;var Os=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Fs=t=>t.strings===void 0;var md={},Ps=(t,e=md)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Go=Symbol(),Hn=Symbol(),Gi,Zi=new Map,Ft=class extends mt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=j`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Go:Hn}catch{return Hn}try{let n=document.createElement("div");n.innerHTML=await o.text();let i=n.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return Go;Gi||(Gi=new DOMParser);let s=Gi.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Go}catch{return Go}}}connectedCallback(){super.connectedCallback(),Ki(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Xi(this)}async getIconSource(){let t=Xo(this.library),e=this.family||Ne();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?Xo(this.library):void 0;if(!t){this.svg=null;return}let n=Zi.get(t);n||(n=this.resolveIcon(t,o),Zi.set(t,n));let i=await n;i===Hn&&Zi.delete(t);let r=await this.getIconSource();if(t===r.url){if(Os(i)){this.svg=i;return}switch(i){case Hn:case Go:this.svg=null,this.dispatchEvent(new Ls);break;default:this.svg=i.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ss)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=Xo(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:j`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ft.css=$s;u([St()],Ft.prototype,"svg",2);u([f({reflect:!0})],Ft.prototype,"name",2);u([f({reflect:!0})],Ft.prototype,"family",2);u([f({reflect:!0})],Ft.prototype,"variant",2);u([f({reflect:!0})],Ft.prototype,"canvas",2);u([f({attribute:"auto-width",type:Boolean,reflect:!0})],Ft.prototype,"autoWidth",2);u([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ft.prototype,"swapOpacity",2);u([f()],Ft.prototype,"src",2);u([f()],Ft.prototype,"label",2);u([f({reflect:!0})],Ft.prototype,"library",2);u([f({type:Number,reflect:!0})],Ft.prototype,"rotate",2);u([f({type:String,reflect:!0})],Ft.prototype,"flip",2);u([f({type:String,reflect:!0})],Ft.prototype,"animation",2);u([Z("label")],Ft.prototype,"handleLabelChange",1);u([Z(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ft.prototype,"setIcon",1);Ft=u([lt("wa-icon")],Ft);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Is=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bs=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ds=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){let r={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[o]&&(r.message=typeof n.message=="function"?n.message(i):n.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vo=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var wo=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yo=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xo=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Co=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var to=[];function Un(t){ko(t),to.push(t)}function ko(t){for(let e=to.length-1;e>=0;e--)if(to[e]===t){to.splice(e,1);break}}function jn(t){return to.length>0&&to[to.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Te(t,e){return new Promise(o=>{function n(i){i.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ji(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function Lo(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function Qi(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Zo=class extends fe{constructor(e){if(super(e),this.it=ht,e.type!==ee.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===ht||e==null)return this._t=void 0,this.it=e;if(e===Bt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Zo.directiveName="unsafeHTML",Zo.resultType=1;var Ns=Ie(Zo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tt=class extends Ot{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new De(this,"hint","label"),this.localize=new Tt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>j`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&jn(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.getAllOptions(),r=i.indexOf(this.currentOption),s=Math.max(0,r);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=r+1,s>i.length-1&&(s=0)):t.key==="ArrowUp"?(s=r-1,s<0&&(s=i.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=i.length-1),this.setCurrentOption(i[s])}if(t.key?.length===1||t.key==="Backspace"){let i=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let r of i)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[Ds({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){ge(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Un(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),ko(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Bs),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let i=n.dataset.value;o=this.selectedOptions.find(r=>r.value===i)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Je(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let i=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,i++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(s=>s.value));if(r.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?Ns(o):o:null}else if(e===this.maxOptionsVisible)return j`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new wo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Lo(this.popup.popup,"show"),this.currentOption&&Je(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Co)}else{let t=new yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Lo(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new xo)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Te(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Te(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return j`
      <div
        part="form-control"
        class=${ft({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${ft({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${ft({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?j`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${i?j`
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
          class=${ft({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};tt.css=[Is,vo,be];u([K(".select")],tt.prototype,"popup",2);u([K(".combobox")],tt.prototype,"combobox",2);u([K(".display-input")],tt.prototype,"displayInput",2);u([K(".value-input")],tt.prototype,"valueInput",2);u([K(".listbox")],tt.prototype,"listbox",2);u([St()],tt.prototype,"displayLabel",2);u([St()],tt.prototype,"currentOption",2);u([St()],tt.prototype,"selectedOptions",2);u([f({reflect:!0})],tt.prototype,"name",2);u([f({attribute:!1})],tt.prototype,"defaultValue",1);u([f({attribute:"value",reflect:!1})],tt.prototype,"value",1);u([f({reflect:!0})],tt.prototype,"size",2);u([Z("size")],tt.prototype,"handleSizeChange",1);u([f()],tt.prototype,"placeholder",2);u([f({type:Boolean,reflect:!0})],tt.prototype,"multiple",2);u([f({attribute:"max-options-visible",type:Number})],tt.prototype,"maxOptionsVisible",2);u([f({type:Boolean})],tt.prototype,"disabled",2);u([f({attribute:"with-clear",type:Boolean})],tt.prototype,"withClear",2);u([f({type:Boolean,reflect:!0})],tt.prototype,"open",2);u([f({reflect:!0})],tt.prototype,"appearance",2);u([f({type:Boolean,reflect:!0})],tt.prototype,"pill",2);u([f()],tt.prototype,"label",2);u([f({reflect:!0})],tt.prototype,"placement",2);u([f({attribute:"hint"})],tt.prototype,"hint",2);u([f({attribute:"with-label",type:Boolean})],tt.prototype,"withLabel",2);u([f({attribute:"with-hint",type:Boolean})],tt.prototype,"withHint",2);u([f({type:Boolean,reflect:!0})],tt.prototype,"required",2);u([f({attribute:!1})],tt.prototype,"getTag",2);u([Z("disabled",{waitUntilFirstUpdate:!0})],tt.prototype,"handleDisabledChange",1);u([Z("value",{waitUntilFirstUpdate:!0})],tt.prototype,"handleValueChange",1);u([Z("open",{waitUntilFirstUpdate:!0})],tt.prototype,"handleOpenChange",1);tt=u([lt("wa-select")],tt);tt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vs=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hs=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Me=class extends mt{constructor(){super(...arguments),this.localize=new Tt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){ge(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Vs)}render(){return j`
      <slot part="content" class="content"></slot>

      ${this.withRemove?j`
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
    `}};Me.css=[Hs,Bn,be];u([f({reflect:!0})],Me.prototype,"variant",2);u([f({reflect:!0})],Me.prototype,"appearance",2);u([f({reflect:!0})],Me.prototype,"size",2);u([Z("size")],Me.prototype,"handleSizeChange",1);u([f({type:Boolean,reflect:!0})],Me.prototype,"pill",2);u([f({attribute:"with-remove",type:Boolean})],Me.prototype,"withRemove",2);Me=u([lt("wa-tag")],Me);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Us=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Jo(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(i=>Jo(i,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let i=n.assignedNodes({flatten:!0});if(i.length>0)return Jo(i,--e)}return e>-1?Jo(n,--e):n.textContent??""}return o.hasChildNodes()?Jo(o.childNodes,--e):""}var ce=class extends mt{constructor(){super(...arguments),this.localize=new Tt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Jo(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),ht):j`
      ${t?j`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:j`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ce.css=Us;u([K(".label")],ce.prototype,"defaultSlot",2);u([St()],ce.prototype,"current",2);u([f({reflect:!0})],ce.prototype,"value",2);u([f({type:Boolean})],ce.prototype,"disabled",2);u([f({type:Boolean,attribute:!1})],ce.prototype,"selected",2);u([f({type:Boolean,attribute:"selected"})],ce.prototype,"defaultSelected",2);u([f()],ce.prototype,"label",1);ce=u([lt("wa-option")],ce);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var js=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qs=G`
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
`;var ve=Math.min,de=Math.max,tn=Math.round,en=Math.floor,we=t=>({x:t,y:t}),fd={left:"right",right:"left",bottom:"top",top:"bottom"};function tr(t,e,o){return de(t,ve(e,o))}function eo(t,e){return typeof t=="function"?t(e):t}function Ve(t){return t.split("-")[0]}function oo(t){return t.split("-")[1]}function er(t){return t==="x"?"y":"x"}function Wn(t){return t==="y"?"height":"width"}function ye(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Yn(t){return er(ye(t))}function Ks(t,e,o){o===void 0&&(o=!1);let n=oo(t),i=Yn(t),r=Wn(i),s=i==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[r]>e.floating[r]&&(s=Qo(s)),[s,Qo(s)]}function Xs(t){let e=Qo(t);return[qn(t),e,qn(e)]}function qn(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Ws=["left","right"],Ys=["right","left"],gd=["top","bottom"],bd=["bottom","top"];function vd(t,e,o){switch(t){case"top":case"bottom":return o?e?Ys:Ws:e?Ws:Ys;case"left":case"right":return e?gd:bd;default:return[]}}function Gs(t,e,o,n){let i=oo(t),r=vd(Ve(t),o==="start",n);return i&&(r=r.map(s=>s+"-"+i),e&&(r=r.concat(r.map(qn)))),r}function Qo(t){let e=Ve(t);return fd[e]+t.slice(e.length)}function wd(t){var e,o,n,i;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(i=t.left)!=null?i:0}}function or(t){return typeof t!="number"?wd(t):{top:t,right:t,bottom:t,left:t}}function no(t){let{x:e,y:o,width:n,height:i}=t;return{width:n,height:i,top:o,left:e,right:e+n,bottom:o+i,x:e,y:o}}function Zs(t,e,o){let{reference:n,floating:i}=t,r=ye(e),s=Yn(e),a=Wn(s),l=Ve(e),c=r==="y",d=n.x+n.width/2-i.width/2,h=n.y+n.height/2-i.height/2,p=n[a]/2-i[a]/2,m;switch(l){case"top":m={x:d,y:n.y-i.height};break;case"bottom":m={x:d,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:h};break;case"left":m={x:n.x-i.width,y:h};break;default:m={x:n.x,y:n.y}}let x=oo(e);return x&&(m[s]+=p*(x==="end"?1:-1)*(o&&c?-1:1)),m}async function Js(t,e){var o;e===void 0&&(e={});let{x:n,y:i,platform:r,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:h="floating",altBoundary:p=!1,padding:m=0}=eo(e,t),x=or(m),M=a[p?h==="floating"?"reference":"floating":h],z=no(await r.getClippingRect({element:(o=await(r.isElement==null?void 0:r.isElement(M)))==null||o?M:M.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),D=h==="floating"?{x:n,y:i,width:s.floating.width,height:s.floating.height}:s.reference,q=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),W=await(r.isElement==null?void 0:r.isElement(q))&&await(r.getScale==null?void 0:r.getScale(q))||{x:1,y:1},bt=no(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:D,offsetParent:q,strategy:l}):D);return{top:(z.top-bt.top+x.top)/W.y,bottom:(bt.bottom-z.bottom+x.bottom)/W.y,left:(z.left-bt.left+x.left)/W.x,right:(bt.right-z.right+x.right)/W.x}}var yd=50,Qs=async(t,e,o)=>{let{placement:n="bottom",strategy:i="absolute",middleware:r=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Js},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:i}),{x:d,y:h}=Zs(c,n,l),p=n,m=0,x={};for(let b=0;b<r.length;b++){let M=r[b];if(!M)continue;let{name:z,fn:D}=M,{x:q,y:W,data:bt,reset:vt}=await D({x:d,y:h,initialPlacement:n,placement:p,strategy:i,middlewareData:x,rects:c,platform:a,elements:{reference:t,floating:e}});d=q??d,h=W??h,x[z]={...x[z],...bt},vt&&m<yd&&(m++,typeof vt=="object"&&(vt.placement&&(p=vt.placement),vt.rects&&(c=vt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:i}):vt.rects),{x:d,y:h}=Zs(c,p,l)),b=-1)}return{x:d,y:h,placement:p,strategy:i,middlewareData:x}},ta=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:i,rects:r,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=eo(t,e)||{};if(c==null)return{};let h=or(d),p={x:o,y:n},m=Yn(i),x=Wn(m),b=await s.getDimensions(c),M=m==="y",z=M?"top":"left",D=M?"bottom":"right",q=M?"clientHeight":"clientWidth",W=r.reference[x]+r.reference[m]-p[m]-r.floating[x],bt=p[m]-r.reference[m],vt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),Ct=vt?vt[q]:0;(!Ct||!await(s.isElement==null?void 0:s.isElement(vt)))&&(Ct=a.floating[q]||r.floating[x]);let V=W/2-bt/2,X=Ct/2-b[x]/2-1,U=ve(h[z],X),Et=ve(h[D],X),Jt=Ct-b[x]-Et,At=Ct/2-b[x]/2+V,wt=tr(U,At,Jt),Dt=!l.arrow&&oo(i)!=null&&At!==wt&&r.reference[x]/2-(At<U?U:Et)-b[x]/2<0,Qt=Dt?At<U?At-U:At-Jt:0;return{[m]:p[m]+Qt,data:{[m]:wt,centerOffset:At-wt-Qt,...Dt&&{alignmentOffset:Qt}},reset:Dt}}});var ea=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:i,middlewareData:r,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:h=!0,fallbackPlacements:p,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:x="none",flipAlignment:b=!0,...M}=eo(t,e);if((o=r.arrow)!=null&&o.alignmentOffset)return{};let z=Ve(i),D=ye(a),q=Ve(a)===a,W=await(l.isRTL==null?void 0:l.isRTL(c.floating)),bt=p||(q||!b?[Qo(a)]:Xs(a)),vt=x!=="none";!p&&vt&&bt.push(...Gs(a,b,x,W));let Ct=[a,...bt],V=await l.detectOverflow(e,M),X=[],U=((n=r.flip)==null?void 0:n.overflows)||[];if(d&&X.push(V[z]),h){let wt=Ks(i,s,W);X.push(V[wt[0]],V[wt[1]])}if(U=[...U,{placement:i,overflows:X}],!X.every(wt=>wt<=0)){var Et,Jt;let wt=(((Et=r.flip)==null?void 0:Et.index)||0)+1,Dt=Ct[wt];if(Dt&&(!(h==="alignment"?D!==ye(Dt):!1)||U.every(Rt=>ye(Rt.placement)===D?Rt.overflows[0]>0:!0)))return{data:{index:wt,overflows:U},reset:{placement:Dt}};let Qt=(Jt=U.filter(Se=>Se.overflows[0]<=0).sort((Se,Rt)=>Se.overflows[1]-Rt.overflows[1])[0])==null?void 0:Jt.placement;if(!Qt)switch(m){case"bestFit":{var At;let Se=(At=U.filter(Rt=>{if(vt){let me=ye(Rt.placement);return me===D||me==="y"}return!0}).map(Rt=>[Rt.placement,Rt.overflows.filter(me=>me>0).reduce((me,$i)=>me+$i,0)]).sort((Rt,me)=>Rt[1]-me[1])[0])==null?void 0:At[0];Se&&(Qt=Se);break}case"initialPlacement":Qt=a;break}if(i!==Qt)return{reset:{placement:Qt}}}return{}}}};var xd=new Set(["left","top"]);async function Cd(t,e){let{placement:o,platform:n,elements:i}=t,r=await(n.isRTL==null?void 0:n.isRTL(i.floating)),s=Ve(o),a=oo(o),l=ye(o)==="y",c=xd.has(s)?-1:1,d=r&&l?-1:1,h=eo(e,t),{mainAxis:p,crossAxis:m,alignmentAxis:x}=typeof h=="number"?{mainAxis:h,crossAxis:0,alignmentAxis:null}:{mainAxis:h.mainAxis||0,crossAxis:h.crossAxis||0,alignmentAxis:h.alignmentAxis};return a&&typeof x=="number"&&(m=a==="end"?x*-1:x),l?{x:m*d,y:p*c}:{x:p*c,y:m*d}}var oa=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:i,y:r,placement:s,middlewareData:a}=e,l=await Cd(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:i+l.x,y:r+l.y,data:{...l,placement:s}}}}},na=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:i,platform:r}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:D=>{let{x:q,y:W}=D;return{x:q,y:W}}},...c}=eo(t,e),d={x:o,y:n},h=await r.detectOverflow(e,c),p=ye(i),m=er(p),x=d[m],b=d[p],M=(D,q)=>tr(q+h[D==="y"?"top":"left"],q,q-h[D==="y"?"bottom":"right"]);s&&(x=M(m,x)),a&&(b=M(p,b));let z=l.fn({...e,[m]:x,[p]:b});return{...z,data:{x:z.x-o,y:z.y-n,enabled:{[m]:s,[p]:a}}}}}};var ia=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:i,elements:r}=e,{apply:s=()=>{},...a}=eo(t,e),l=await i.detectOverflow(e,a),c=Ve(o),d=oo(o),h=ye(o)==="y",{width:p,height:m}=n.floating,x,b;c==="top"||c==="bottom"?(x=c,b=d===(await(i.isRTL==null?void 0:i.isRTL(r.floating))?"start":"end")?"left":"right"):(b=c,x=d==="end"?"top":"bottom");let M=m-l.top-l.bottom,z=p-l.left-l.right,D=ve(m-l[x],M),q=ve(p-l[b],z),W=e.middlewareData.shift,bt=!W,vt=D,Ct=q;W!=null&&W.enabled.x&&(Ct=z),W!=null&&W.enabled.y&&(vt=M),bt&&!d&&(h?Ct=p-2*de(l.left,l.right):vt=m-2*de(l.top,l.bottom)),await s({...e,availableWidth:Ct,availableHeight:vt});let V=await i.getDimensions(r.floating);return p!==V.width||m!==V.height?{reset:{rects:!0}}:{}}}};function Kn(){return typeof window<"u"}function ro(t){return sa(t)?(t.nodeName||"").toLowerCase():"#document"}function jt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function xe(t){var e;return(e=(sa(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function sa(t){return Kn()?t instanceof Node||t instanceof jt(t).Node:!1}function ue(t){return Kn()?t instanceof Element||t instanceof jt(t).Element:!1}function Re(t){return Kn()?t instanceof HTMLElement||t instanceof jt(t).HTMLElement:!1}function ra(t){return!Kn()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof jt(t).ShadowRoot}function on(t){let{overflow:e,overflowX:o,overflowY:n,display:i}=pe(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&i!=="inline"&&i!=="contents"}function aa(t){return/^(table|td|th)$/.test(ro(t))}function nn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var kd=/transform|translate|scale|rotate|perspective|filter/,Ld=/paint|layout|strict|content/,io=t=>!!t&&t!=="none",nr;function So(t){let e=ue(t)?pe(t):t;return io(e.transform)||io(e.translate)||io(e.scale)||io(e.rotate)||io(e.perspective)||!Xn()&&(io(e.backdropFilter)||io(e.filter))||kd.test(e.willChange||"")||Ld.test(e.contain||"")}function la(t){let e=He(t);for(;Re(e)&&!$o(e);){if(So(e))return e;if(nn(e))return null;e=He(e)}return null}function Xn(){return nr==null&&(nr=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),nr}function $o(t){return/^(html|body|#document)$/.test(ro(t))}function pe(t){return jt(t).getComputedStyle(t)}function rn(t){return ue(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function He(t){if(ro(t)==="html")return t;let e=t.assignedSlot||t.parentNode||ra(t)&&t.host||xe(t);return ra(e)?e.host:e}function ca(t){let e=He(t);return $o(e)?(t.ownerDocument||t).body:Re(e)&&on(e)?e:ca(e)}function ze(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let i=ca(t),r=i===((n=t.ownerDocument)==null?void 0:n.body),s=jt(i);if(r){let a=Gn(s);return e.concat(s,s.visualViewport||[],on(i)?i:[],a&&o?ze(a):[])}else return e.concat(i,ze(i,[],o))}function Gn(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function pa(t){let e=pe(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,i=Re(t),r=i?t.offsetWidth:o,s=i?t.offsetHeight:n,a=tn(o)!==r||tn(n)!==s;return a&&(o=r,n=s),{width:o,height:n,$:a}}function rr(t){return ue(t)?t:t.contextElement}function Eo(t){let e=rr(t);if(!Re(e))return we(1);let o=e.getBoundingClientRect(),{width:n,height:i,$:r}=pa(e),s=(r?tn(o.width):o.width)/n,a=(r?tn(o.height):o.height)/i;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var Sd=we(0);function ha(t){let e=jt(t);return!Xn()||!e.visualViewport?Sd:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function $d(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===jt(t)}function so(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let i=t.getBoundingClientRect(),r=rr(t),s=we(1);e&&(n?ue(n)&&(s=Eo(n)):s=Eo(t));let a=$d(r,o,n)?ha(r):we(0),l=(i.left+a.x)/s.x,c=(i.top+a.y)/s.y,d=i.width/s.x,h=i.height/s.y;if(r&&n){let p=jt(r),m=ue(n)?jt(n):n,x=p,b=Gn(x);for(;b&&m!==x;){let M=Eo(b),z=b.getBoundingClientRect(),D=pe(b),q=z.left+(b.clientLeft+parseFloat(D.paddingLeft))*M.x,W=z.top+(b.clientTop+parseFloat(D.paddingTop))*M.y;l*=M.x,c*=M.y,d*=M.x,h*=M.y,l+=q,c+=W,x=jt(b),b=Gn(x)}}return no({width:d,height:h,x:l,y:c})}function Zn(t,e){let o=rn(t).scrollLeft;return e?e.left+o:so(xe(t)).left+o}function ma(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-Zn(t,o),i=o.top+e.scrollTop;return{x:n,y:i}}function Ed(t){let{elements:e,rect:o,offsetParent:n,strategy:i}=t,r=i==="fixed",s=xe(n),a=e?nn(e.floating):!1;if(n===s||a&&r)return o;let l={scrollLeft:0,scrollTop:0},c=we(1),d=we(0),h=Re(n);if((h||!r)&&((ro(n)!=="body"||on(s))&&(l=rn(n)),h)){let m=so(n);c=Eo(n),d.x=m.x+n.clientLeft,d.y=m.y+n.clientTop}let p=s&&!h&&!r?ma(s,l):we(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+p.x,y:o.y*c.y-l.scrollTop*c.y+d.y+p.y}}function Ad(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Td(t){let e=rn(t),o=t.ownerDocument.body,n=de(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),i=de(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),r=-e.scrollLeft+Zn(t),s=-e.scrollTop;return pe(o).direction==="rtl"&&(r+=de(t.clientWidth,o.clientWidth)-n),{width:n,height:i,x:r,y:s}}var Md=25;function zd(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",i=jt(t),r=xe(t),s=i.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,d=0;if(s){let p=!Xn()||e==="fixed";n?p||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,p&&(c=s.offsetLeft,d=s.offsetTop))}if(Zn(r)<=0){let p=r.ownerDocument,m=p.body,x=getComputedStyle(m),b=p.compatMode==="CSS1Compat"&&parseFloat(x.marginLeft)+parseFloat(x.marginRight)||0,M=Math.abs(r.clientWidth-m.clientWidth-b),z=getComputedStyle(r).scrollbarGutter==="stable both-edges"?M/2:M;z<=Md&&(a-=z)}return{width:a,height:l,x:c,y:d}}function Rd(t,e){let o=so(t,!0,e==="fixed"),n=o.top+t.clientTop,i=o.left+t.clientLeft,r=Eo(t),s=t.clientWidth*r.x,a=t.clientHeight*r.y,l=i*r.x,c=n*r.y;return{width:s,height:a,x:l,y:c}}function da(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=zd(t,o,e);else if(e==="document")n=Td(xe(t));else if(ue(e))n=Rd(e,o);else{let i=ha(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return no(n)}function _d(t,e){let o=e.get(t);if(o)return o;let n=ze(t,[],!1).filter(a=>ue(a)&&ro(a)!=="body"),i=null,r=pe(t).position==="fixed",s=r?He(t):t;for(;ue(s)&&!$o(s);){let a=pe(s),l=So(s),c=i?i.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(h=>h!==s):i=a,s=He(s)}return e.set(t,n),n}function Od(t){let{element:e,boundary:o,rootBoundary:n,strategy:i}=t,s=[...o==="clippingAncestors"?nn(e)?[]:_d(e,this._c):[].concat(o),n],a=da(e,s[0],i),l=a.top,c=a.right,d=a.bottom,h=a.left;for(let p=1;p<s.length;p++){let m=da(e,s[p],i);l=de(m.top,l),c=ve(m.right,c),d=ve(m.bottom,d),h=de(m.left,h)}return{width:c-h,height:d-l,x:h,y:l}}function Fd(t){let{width:e,height:o}=pa(t);return{width:e,height:o}}function Pd(t,e,o){let n=Re(e),i=xe(e),r=o==="fixed",s=so(t,!0,r,e),a={scrollLeft:0,scrollTop:0},l=we(0);if((n||!r)&&((ro(e)!=="body"||on(i))&&(a=rn(e)),n)){let p=so(e,!0,r,e);l.x=p.x+e.clientLeft,l.y=p.y+e.clientTop}!n&&i&&(l.x=Zn(i));let c=i&&!n&&!r?ma(i,a):we(0),d=s.left+a.scrollLeft-l.x-c.x,h=s.top+a.scrollTop-l.y-c.y;return{x:d,y:h,width:s.width,height:s.height}}function ir(t){return pe(t).position==="static"}function ua(t,e){if(!Re(t)||pe(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return xe(t)===o&&(o=o.ownerDocument.body),o}function fa(t,e){let o=jt(t);if(nn(t))return o;if(!Re(t)){let i=He(t);for(;i&&!$o(i);){if(ue(i)&&!ir(i))return i;i=He(i)}return o}let n=ua(t,e);for(;n&&aa(n)&&ir(n);)n=ua(n,e);return n&&$o(n)&&ir(n)&&!So(n)?o:n||la(t)||o}var Id=async function(t){let e=this.getOffsetParent||fa,o=this.getDimensions,n=await o(t.floating);return{reference:Pd(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Bd(t){return pe(t).direction==="rtl"}var sn={convertOffsetParentRelativeRectToViewportRelativeRect:Ed,getDocumentElement:xe,getClippingRect:Od,getOffsetParent:fa,getElementRects:Id,getClientRects:Ad,getDimensions:Fd,getScale:Eo,isElement:ue,isRTL:Bd};function ga(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Dd(t,e,o){let n=null,i,r=xe(t);function s(){var d;clearTimeout(i),(d=n)==null||d.disconnect(),n=null}function a(d,h){d===void 0&&(d=!1),h===void 0&&(h=1),s();let p=t.getBoundingClientRect(),{left:m,top:x,width:b,height:M}=p;if(d||e(),!b||!M)return;let z=en(x),D=en(r.clientWidth-(m+b)),q=en(r.clientHeight-(x+M)),W=en(m),vt={rootMargin:-z+"px "+-D+"px "+-q+"px "+-W+"px",threshold:de(0,ve(1,h))||1},Ct=!0;function V(X){let U=X[0].intersectionRatio;if(!ga(p,t.getBoundingClientRect()))return a();if(U!==h){if(!Ct)return a();U?a(!1,U):i=setTimeout(()=>{a(!1,1e-7)},1e3)}Ct=!1}try{n=new IntersectionObserver(V,{...vt,root:r.ownerDocument})}catch{n=new IntersectionObserver(V,vt)}n.observe(t)}let l=jt(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function ba(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:i=!0,ancestorResize:r=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=rr(t),d=i||r?[...c?ze(c):[],...e?ze(e):[]]:[];d.forEach(z=>{i&&z.addEventListener("scroll",o),r&&z.addEventListener("resize",o)});let h=c&&a?Dd(c,o,r):null,p=-1,m=null;s&&(m=new ResizeObserver(z=>{let[D]=z;D&&D.target===c&&m&&e&&(m.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var q;(q=m)==null||q.observe(e)})),o()}),c&&!l&&m.observe(c),e&&m.observe(e));let x,b=l?so(t):null;l&&M();function M(){let z=so(t);b&&!ga(b,z)&&o(),b=z,x=requestAnimationFrame(M)}return o(),()=>{var z;d.forEach(D=>{i&&D.removeEventListener("scroll",o),r&&D.removeEventListener("resize",o)}),h?.(),(z=m)==null||z.disconnect(),m=null,l&&cancelAnimationFrame(x)}}var va=oa;var wa=na,ya=ea,sr=ia;var xa=ta;var Ca=(t,e,o)=>{let n=new Map,i=o??{},r={...sn,...i.platform,_c:n};return Qs(t,e,{...i,platform:r})};function ka(t){return Nd(t)}function ar(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Nd(t){for(let e=t;e;e=ar(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=ar(t);e;e=ar(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||So(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function La(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Vd=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ct=class extends mt{constructor(){super(...arguments),this.localize=new Tt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,i=0,r=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,i=t.bottom,r=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,i=e.bottom,r=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,i=t.top,r=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,i=e.top,r=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Vd,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||La(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=ba(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[va({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(sr({apply:({rects:n})=>{let i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${n.reference.width}px`:"",this.popup.style.height=r?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!La(this.anchor)&&this.boundary==="scroll"&&(e=ze(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(ya({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(wa({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(sr({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(xa({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>sn.getOffsetParent(n,ka):sn.getOffsetParent;Ca(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...sn,getOffsetParent:o}}).then(({x:n,y:i,middlewareData:r,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${i}px`}),this.arrow){let c=r.arrow.x,d=r.arrow.y,h="",p="",m="",x="";if(this.arrowPlacement==="start"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?b:"",x=a?"":b}else if(this.arrowPlacement==="end"){let b=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":b,x=a?b:"",m=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(x=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",h=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(x=typeof c=="number"?`${c}px`:"",h=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:h,right:p,bottom:m,left:x,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new js)}render(){return j`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${ft({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${ft({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?j`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};ct.css=qs;u([K(".popup")],ct.prototype,"popup",2);u([K(".arrow")],ct.prototype,"arrowEl",2);u([f({attribute:!1,type:Boolean})],ct.prototype,"SUPPORTS_POPOVER",2);u([f()],ct.prototype,"anchor",2);u([f({type:Boolean,reflect:!0})],ct.prototype,"active",2);u([f({reflect:!0})],ct.prototype,"placement",2);u([f()],ct.prototype,"boundary",2);u([f({type:Number})],ct.prototype,"distance",2);u([f({type:Number})],ct.prototype,"skidding",2);u([f({type:Boolean})],ct.prototype,"arrow",2);u([f({attribute:"arrow-placement"})],ct.prototype,"arrowPlacement",2);u([f({attribute:"arrow-padding",type:Number})],ct.prototype,"arrowPadding",2);u([f({type:Boolean})],ct.prototype,"flip",2);u([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],ct.prototype,"flipFallbackPlacements",2);u([f({attribute:"flip-fallback-strategy"})],ct.prototype,"flipFallbackStrategy",2);u([f({type:Object})],ct.prototype,"flipBoundary",2);u([f({attribute:"flip-padding",type:Number})],ct.prototype,"flipPadding",2);u([f({type:Boolean})],ct.prototype,"shift",2);u([f({type:Object})],ct.prototype,"shiftBoundary",2);u([f({attribute:"shift-padding",type:Number})],ct.prototype,"shiftPadding",2);u([f({attribute:"auto-size"})],ct.prototype,"autoSize",2);u([f()],ct.prototype,"sync",2);u([f({type:Object})],ct.prototype,"autoSizeBoundary",2);u([f({attribute:"auto-size-padding",type:Number})],ct.prototype,"autoSizePadding",2);u([f({attribute:"hover-bridge",type:Boolean})],ct.prototype,"hoverBridge",2);ct=u([lt("wa-popup")],ct);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sa=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ce=class extends mt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Jn(t.target)?.classList.add("button-focus")}handleBlur(t){Jn(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Jn(t.target)?.classList.add("button-hover")}handleMouseOut(t){Jn(t.target)?.classList.remove("button-hover")}render(){return j`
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
    `}};Ce.css=[Sa];u([K("slot")],Ce.prototype,"defaultSlot",2);u([St()],Ce.prototype,"disableRole",2);u([St()],Ce.prototype,"hasOutlined",2);u([f()],Ce.prototype,"label",2);u([f({reflect:!0})],Ce.prototype,"orientation",2);u([Z(["label","disableRole"])],Ce.prototype,"handleLabelChange",1);Ce=u([lt("wa-button-group")],Ce);function Jn(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $a=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ht=class extends mt{constructor(){super(...arguments),this.localize=new Tt(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let i=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(i)?!0:n instanceof Ot?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new wo;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Qi(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ji(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Co)}else{let e=new yo;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Qi(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ji(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new xo)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Te(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Te(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return j`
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
          class=${ft({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Ht.css=$a;u([K("details")],Ht.prototype,"details",2);u([K("summary")],Ht.prototype,"header",2);u([K(".body")],Ht.prototype,"body",2);u([K(".expand-icon-slot")],Ht.prototype,"expandIconSlot",2);u([St()],Ht.prototype,"isAnimating",2);u([f({type:Boolean,reflect:!0})],Ht.prototype,"open",2);u([f()],Ht.prototype,"summary",2);u([f({reflect:!0})],Ht.prototype,"name",2);u([f({type:Boolean,reflect:!0})],Ht.prototype,"disabled",2);u([f({reflect:!0})],Ht.prototype,"appearance",2);u([f({attribute:"icon-placement",reflect:!0})],Ht.prototype,"iconPlacement",2);u([Z("open",{waitUntilFirstUpdate:!0})],Ht.prototype,"handleOpenChange",1);Ht=u([lt("wa-details")],Ht);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ea=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*lr(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*lr(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Aa(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&qd(e)})}var Hd=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Ud=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),jd=t=>{let e=t?.localName;if(!e||!!!Hd.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!Ud.get(n)};function qd(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(i=>i.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(jd).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wd(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var cr=typeof window<"u"&&"ontouchstart"in window,an=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!cr&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Wd(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,i))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,i="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,i)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),cr&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),cr&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var Ta="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Ma=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Ta[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ne(t,e,o){let n=i=>Object.is(i,-0)?0:i;return t<e?n(e):t>o?n(o):n(t)}function za(t=""){return`${t}${Ma()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ra="important",Yd=" !"+Ra,ao=Ie(class extends fe{constructor(t){if(super(t),t.type!==ee.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let i=e[n];if(i!=null){this.ft.add(n);let r=typeof i=="string"&&i.endsWith(Yd);n.includes("-")||r?o.setProperty(n,r?i.slice(0,-11):i,r?Ra:""):o[n]=i}}return Bt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dr(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var Kd=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,i,r,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(r),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,i=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let r=dr(n,t.min,t.step),s=dr(i,t.min,t.step);if(r||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=r?n:i;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&dr(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),J=class extends Ot{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new De(this,"hint","label"),this.localize=new Tt(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Kd()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return ne(e,this.min,this.max)}let t=this._value??this.defaultValue;return ne(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){ge(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new an(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new an(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new an(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),i=Math.abs(n-this.minValue),r=Math.abs(n-this.maxValue);if(i===r)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=i<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new an(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=ne(this.minValue,this.min,this.maxValue),this.maxValue=ne(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=ne(t,o,n);let i=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:i,right:r,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,h=n?{start:i,end:s,size:l}:{start:a,end:r,size:c},m=(n||o?h.end-d:d-h.start)/h.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,i=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let r=Math.max(n+(this.max-this.min)/10,n+this.step);i=this.clampAndRoundToStep(r);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);i=this.clampAndRoundToStep(s);break;case"Enter":Aa(t,this);return}i!==n&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=ne(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),i=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),i!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of lr())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ne(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ne(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),r=ft({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)s.push(this.getPercentageFromValue(p));let a=j`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${ft({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=j`
      <div
        id="hint"
        part="hint"
        class=${ft({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?j`
          <div id="markers" part="markers">
            ${s.map(p=>j`<span part="marker" class="marker" style=${ao({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",d=i?j`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",h=(p,m)=>this.withTooltip?j`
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
          `:"";if(this.isRange){let p=ne(this.getPercentageFromValue(this.minValue),0,100),m=ne(this.getPercentageFromValue(this.maxValue),0,100);return j`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${ao({"--start":`${Math.min(p,m)}%`,"--end":`${Math.max(p,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${ao({"--position":`${p}%`})}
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
              style=${ao({"--position":`${m}%`})}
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

        ${h("thumb-min",this.minValue)} ${h("thumb-max",this.maxValue)}
      `}else{let p=ne(this.getPercentageFromValue(this.value),0,100),m=ne(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return j`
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
              style=${ao({"--start":`${m}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${ao({"--position":`${p}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${h("thumb",this.value)}
      `}}};J.formAssociated=!0;J.observeSlots=!0;J.css=[be,vo,Ea];u([K("#slider")],J.prototype,"slider",2);u([K("#thumb")],J.prototype,"thumb",2);u([K("#thumb-min")],J.prototype,"thumbMin",2);u([K("#thumb-max")],J.prototype,"thumbMax",2);u([K("#track")],J.prototype,"track",2);u([K("#tooltip")],J.prototype,"tooltip",2);u([f()],J.prototype,"label",2);u([f({attribute:"hint"})],J.prototype,"hint",2);u([f({reflect:!0})],J.prototype,"name",2);u([f({type:Number,attribute:"min-value"})],J.prototype,"minValue",2);u([f({type:Number,attribute:"max-value"})],J.prototype,"maxValue",2);u([f({attribute:"value",reflect:!0,type:Number})],J.prototype,"defaultValue",2);u([St()],J.prototype,"value",1);u([f({type:Boolean,reflect:!0})],J.prototype,"range",2);u([f({type:Boolean})],J.prototype,"disabled",2);u([f({type:Boolean,reflect:!0})],J.prototype,"readonly",2);u([f({reflect:!0})],J.prototype,"orientation",2);u([f({reflect:!0})],J.prototype,"size",2);u([Z("size")],J.prototype,"handleSizeChange",1);u([f({attribute:"indicator-offset",type:Number})],J.prototype,"indicatorOffset",2);u([f({type:Number})],J.prototype,"min",2);u([f({type:Number})],J.prototype,"max",2);u([f({type:Number})],J.prototype,"step",2);u([f({type:Boolean})],J.prototype,"autofocus",2);u([f({attribute:"tooltip-distance",type:Number})],J.prototype,"tooltipDistance",2);u([f({attribute:"tooltip-placement",reflect:!0})],J.prototype,"tooltipPlacement",2);u([f({attribute:"with-markers",type:Boolean})],J.prototype,"withMarkers",2);u([f({attribute:"with-tooltip",type:Boolean})],J.prototype,"withTooltip",2);u([f({attribute:"with-label",type:Boolean})],J.prototype,"withLabel",2);u([f({attribute:"with-hint",type:Boolean})],J.prototype,"withHint",2);u([f({attribute:!1})],J.prototype,"valueFormatter",2);J=u([lt("wa-slider")],J);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _a=G`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Oa(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var $t=class extends mt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&jn(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&Oa(this.anchor,e)),n=!!(e&&Oa(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=za("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),ko(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new wo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Un(this)),this.body.hidden=!1,this.popup.active=!0,await Lo(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Co)}else{let t=new yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),ko(this),await Lo(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new xo)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Te(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Te(this,"wa-after-hide")}render(){return j`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${ft({tooltip:!0,"tooltip-open":this.open})}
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
    `}};$t.css=_a;$t.dependencies={"wa-popup":ct};u([K("slot:not([name])")],$t.prototype,"defaultSlot",2);u([K(".body")],$t.prototype,"body",2);u([K("wa-popup")],$t.prototype,"popup",2);u([f()],$t.prototype,"placement",2);u([f({type:Boolean,reflect:!0})],$t.prototype,"disabled",2);u([f({type:Number})],$t.prototype,"distance",2);u([f({type:Boolean,reflect:!0})],$t.prototype,"open",2);u([f({type:Number})],$t.prototype,"skidding",2);u([f({attribute:"show-delay",type:Number})],$t.prototype,"showDelay",2);u([f({attribute:"hide-delay",type:Number})],$t.prototype,"hideDelay",2);u([f()],$t.prototype,"trigger",2);u([f({attribute:"without-arrow",type:Boolean,reflect:!0})],$t.prototype,"withoutArrow",2);u([f()],$t.prototype,"for",2);u([St()],$t.prototype,"anchor",2);u([Z("open",{waitUntilFirstUpdate:!0})],$t.prototype,"handleOpenChange",1);u([Z("for")],$t.prototype,"handleForChange",1);u([Z(["distance","placement","skidding"])],$t.prototype,"handleOptionsChange",1);u([Z("disabled")],$t.prototype,"handleDisabledChange",1);$t=u([lt("wa-tooltip")],$t);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fa=G`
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
 */var Pa=Ie(class extends fe{constructor(t){if(super(t),t.type!==ee.PROPERTY&&t.type!==ee.ATTRIBUTE&&t.type!==ee.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Fs(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Bt||e===ht)return e;let o=t.element,n=t.name;if(t.type===ee.PROPERTY){if(e===o[n])return Bt}else if(t.type===ee.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Bt}else if(t.type===ee.ATTRIBUTE&&o.getAttribute(n)===e+"")return Bt;return Ps(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mt=class extends Ot{constructor(){super(...arguments),this.hasSlotController=new De(this,"hint"),this.localize=new Tt(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Pn()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){ge(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Pa(this.checked);return j`
      <label
        part="base switch"
        class=${ft({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Ut(this.name)}
          value=${Ut(this.value)}
          .checked=${Ut(n)}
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
        class=${ft({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};Mt.shadowRootOptions={...Ot.shadowRootOptions,delegatesFocus:!0};Mt.css=[vo,be,Fa];u([K('input[type="checkbox"]')],Mt.prototype,"input",2);u([f()],Mt.prototype,"title",2);u([f({reflect:!0})],Mt.prototype,"name",2);u([f({reflect:!0})],Mt.prototype,"value",1);u([f({reflect:!0})],Mt.prototype,"size",2);u([Z("size")],Mt.prototype,"handleSizeChange",1);u([f({type:Boolean})],Mt.prototype,"disabled",2);u([f({type:Boolean,attribute:!1})],Mt.prototype,"checked",1);u([f({type:Boolean,attribute:"checked",reflect:!0})],Mt.prototype,"defaultChecked",2);u([f({type:Boolean,reflect:!0})],Mt.prototype,"required",2);u([f({attribute:"hint"})],Mt.prototype,"hint",2);u([f({attribute:"with-hint",type:Boolean})],Mt.prototype,"withHint",2);u([Z(["checked","defaultChecked"])],Mt.prototype,"handleStateChange",1);u([Z("disabled",{waitUntilFirstUpdate:!0})],Mt.prototype,"handleDisabledChange",1);Mt=u([lt("wa-switch")],Mt);Mt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ia='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ba='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Da='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var Na='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Va='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ha='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Ua='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var ja='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var qa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Wa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Ya='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Ka='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Xa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var Ga='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Za='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Ja='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Qa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var tl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var el='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var ol='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Qn={"chevron-down":Ia,"chevron-up":Ba,"chevron-left":Da,"chevron-right":Na,check:Va,xmark:Ha,"circle-xmark":Ua,minus:ja,plus:qa,eye:Wa,"eye-slash":Ya,"grip-vertical":Ka,ellipsis:Xa,"arrow-up":Ga,"arrow-down":Za,"arrow-left":Ja,"arrow-right":Qa,trash:tl,pencil:el,undo:ol},nl=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Vn("system",{resolver:(t,e,o,n)=>Qn[t]?nl(Qn[t]):Ko.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Vn("default",{resolver:t=>nl(Qn[t]??Qn.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var il=matchMedia("(prefers-color-scheme: dark)"),rl=()=>document.documentElement.classList.toggle("wa-dark",il.matches);rl();il.addEventListener("change",rl);var Kt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],sl={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},al={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},ll={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},ti=["topLeft","topRight","bottomRight","bottomLeft"],cl={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},dl=120,ul={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},pl={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},hl={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},ml={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},fl={top:"Top",center:"Center",bottom:"Bottom"};function gl(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var lo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},ei=Object.keys(lo),ur={words:"Words",emoji:"Emoji",both:"Emoji and words"},bl=30;function oi(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var ni={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link"},ii=["fact","link","text"],ln={pill:"Pill",box:"Box",line:"Plain line"},cn={pill:"Pill",button:"Button",text:"Plain text link"},fu=40,Ao=999;function ri(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var si=400;function ai(t){return t.trim().length>0&&t.length<=si&&!/[<>]/.test(t)}function To(t){return t.trim().length>0&&t.length<=fu&&!/[<>]/.test(t)}var pr=24,vl=5;var wl=["blur","field","image","color","gradient","group"],yl={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},xl={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Cl={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},kl=["image","color","gradient"],dn={start:"Left",center:"Center",end:"Right",between:"Spread out"},ie=80;function Ue(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function hr(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function Ll(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function Sl(t,e,o){if(o.includes("|"))return o.split("|").some(n=>Sl(t,e,n));if(o.startsWith("raw:"))return Ll(e,o).trim()!=="";if(o.startsWith("field:"))return hr(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function co(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,i=t;for(let r="";r!==i;)r=i,i=i.replace(n,(s,a,l,c)=>Sl(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(i=i.replace(/\{\{([\w:.-]+)\}\}/g,(r,s)=>{if(s.startsWith("raw:"))return Ll(o,s);if(s==="board.name")return Ue(e.board.name);if(s==="board.tagline")return Ue(e.board.tagline);if(s.startsWith("field:")){let a=hr(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=hr(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(i))throw new Error("Unclosed or malformed placeholder left in template");return i}function li(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function Mo(t){return`${Math.round(t*1e3)/10}%`}function un(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function ke(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function pn(t,e=1){let o=r=>e>=1?r:`color-mix(in srgb, ${r} ${Mo(e)}, transparent)`,n=ke(t).map(r=>`${o(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),i=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${i}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${i}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function gu(t){let e=[];for(let[o,n]of Object.entries(t)){let i=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),r=i?`blur(${Xt(i)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${pn(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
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
}`))}return e}function bu(t){if(t.gradient)return pn(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${Mo(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function mr(t,e,o,n,i){return[...n?[`--bg-image: ${pn(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...i&&!n?[`--bg-image: ${bu(i.layer)}, url("${i.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${Mo(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${Mo(o.panel)}, transparent);`]}var vu={compact:.75,cozy:1,spacious:1.3},wu={none:0,soft:.08,strong:.25};function Xt(t){return`${Math.round(t*100)/100}px`}function $l(t){let e=t.tokens,o=e.typography,n=vu[e.shape.density],i=wu[e.shape.shadow],r=[`--font-decorative: ${li(o.headingFont)}, serif;`,`--font-display: ${li(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${li(o.bodyFont)}, sans-serif;`,`--font-size-base: ${Xt(o.baseSizePx)};`,`--font-size-small: ${Xt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${Xt(o.baseSizePx)};`,`--font-size-large: ${Xt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${Xt(4*n)};`,`--spacing-sm: ${Xt(8*n)};`,`--spacing-md: ${Xt(16*n)};`,`--spacing-lg: ${Xt(24*n)};`,`--spacing-xl: ${Xt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${Xt(e.shape.radiusPx)};`,`--radius-md: ${Xt(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${Xt(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${i});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${i});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${i*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${i*2});`,`--bg-image: ${t.images.background&&un(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=e.backgroundDim,d=b=>un(t)==="gradient"?e.backdrop.gradient[b]:void 0,h=b=>{let M=e.backdrop?.overlay?.[b];return M&&t.images.background&&un(t)==="photo"&&M.strength>0?{photo:t.images.background,layer:M}:void 0};l.push(`:root {
  ${[...r,...mr(a,c[s.defaultTheme],e.panelOpacity[s.defaultTheme],d(s.defaultTheme),h(s.defaultTheme))].join(`
  `)}
}`);for(let b of["light","dark"]){let M=s[b];M&&l.push(`:root[data-theme="${b}"] {
  ${mr(M,c[b],e.panelOpacity[b],d(b),h(b)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let b of["light","dark"]){let M=s[b];l.push(`@media (prefers-color-scheme: ${b}) {
  :root:has(#redirect-screen) {
    ${mr(M,c[b],e.panelOpacity[b],d(b),h(b)).join(`
    `)}
  }
}`)}let p=b=>Object.entries(e.groupColors).map(([M,z])=>`--group-${M}: ${typeof z=="string"?z:z[b]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${p(s.defaultTheme).join(`
  `)}
}`);for(let b of["light","dark"])s[b]&&l.push(`:root[data-theme="${b}"] {
  ${p(b).join(`
  `)}
}`)}for(let b of Object.keys(e.groupColors)){let M=`.group-${b}`;l.push(`${M},
${M} a:link,
${M} a:visited,
${M} a:hover,
${M} a:focus,
${M} a:active {
  color: var(--group-${b});
}`)}l.push(...gu(e.covers??{}));let m={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[b,M]of Object.entries(e.shape.corners??{})){let z=ti.filter(W=>M[W]!==void 0);if(!z.length)continue;let D=z.map(W=>`  border-${m[W]}-radius: ${Xt(M[W])} !important;`).join(`
`),q=b==="header"||b==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${b} {
${D}${q}
}`)}let x=Object.entries(e.positions??{});if(x.length){let b=x.map(([M,{x:z,y:D}])=>{let q=Mo(z),W=Mo(D);return`  [data-mw-move="${M}"] {
    position: absolute;
    left: calc(16px + (100% - 32px) * ${z});
    top: calc(16px + (100% - 32px) * ${D});
    transform: translate(-${q}, -${W});
    margin: 0;
  }`});l.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${b.join(`
`)}
}`)}for(let[b,M]of Object.entries(e.avatars??{})){let z=xu(M);z.length&&l.push(`.mw-av-${b} img:not([aria-hidden="true"] img) {
${z.map(D=>`  ${D} !important;`).join(`
`)}
}`)}for(let[b,M]of Object.entries(e.typography.spotFonts??{})){let z=al[b];z&&l.push(`${z} {
  font-family: ${li(M)}, var(--font-body) !important;
}`)}return l.join(`

`)+`
`}function El(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{})].filter(i=>!!i))].map(i=>`family=${encodeURIComponent(i).replace(/%20/g,"+")}`).join("&")}&display=swap`}var yu={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function xu(t){let e=[],o=`var(${yu[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var gr=["none","botanical","celestial","deco","minimal"];function Cu(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var at=t=>Number(t.toFixed(2));function le(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Nt(t,e,o,n,i){let r=o*Math.PI/180,s=t+Math.cos(r)*n,a=e+Math.sin(r)*n,l=n*.38,c=-Math.sin(r)*l,d=Math.cos(r)*l,h=(t+s)/2,p=(e+a)/2;if(!i)return`<path fill="#000" stroke="none" d="M${at(t)} ${at(e)} Q${at(h+c)} ${at(p+d)} ${at(s)} ${at(a)} Q${at(h-c)} ${at(p-d)} ${at(t)} ${at(e)}Z"/>`;let m=-Math.sin(r)*.45,x=Math.cos(r)*.45,b=(M,z,D)=>`M${at(t+M)} ${at(e+z)} Q${at(h+c*D+M)} ${at(p+d*D+z)} ${at(s)} ${at(a)} L${at(t+M)} ${at(e+z)}Z`;return`<path fill="#000" stroke="none" d="${b(m,x,1)} ${b(-m,-x,-1)}"/>`}function fr(t,e,o){return`M${at(t-o)} ${at(e)} a${o} ${o} 0 1 0 ${at(o*2)} 0 a${o} ${o} 0 1 0 ${at(-o*2)} 0Z`}function zo(t,e,o,n,i,r=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:i,h=(s+c*180/o)*Math.PI/180;a.push(`${at(t+Math.cos(h)*d)} ${at(e+Math.sin(h)*d)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${fr(t,e,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function ku(t,e){let o=e>.6,n=1+Math.round(e*3),i=t()<.5,r=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?s+=Nt(12,16,-60,9,o)+Nt(12,12,-120,9,o):s+=Nt(12,18,-35,8,o)+Nt(12,14,-145,8,o)+Nt(12,10,-90,7,o),i&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let h=d*(70/(n+1));a+=Nt(100-h-10,10,-150-t()*20,8,o),a+=Nt(100+h+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=Nt(100,12,-90,10,o)+Nt(100,12,-45,9,o)+Nt(100,12,-135,9,o),i&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Nt(100,16,-60,12,o)+Nt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Nt(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${fr(100,12,3)} ${fr(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Nt(6,30,-20,9,o)+Nt(18,8,70,9,o),e>.4&&(c+=Nt(9,18,-45,8,o)+Nt(30,6,30,8,o)),{divider:le(200,24,a),mark:le(24,24,s),corner:le(48,48,c)}}function Lu(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,i=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+zo(19,6,4,2.6,.9):zo(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),r=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let d=14+c*(62/r);s+=zo(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=zo(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':zo(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,h=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,p=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=zo(h,p,4,c%2?2:3.2,.9)}return{divider:le(200,24,s),mark:le(24,24,i),corner:le(48,48,a)}}function Su(t,e){let o=3+Math.round(e*4),n=t()<.6,i=(d,h,p)=>{let x="";for(let b=0;b<o;b++){let M=Math.PI-b*Math.PI/o-(b===0?0:.035),z=Math.PI-(b+1)*Math.PI/o+(b===o-1?0:.07/2);x+=`M${at(d)} ${at(h)} L${at(d+Math.cos(M)*p)} ${at(h-Math.sin(M)*p)} A${p} ${p} 0 0 1 ${at(d+Math.cos(z)*p)} ${at(h-Math.sin(z)*p)}Z `}return`<path fill="#000" stroke="none" d="${x.trim()}"/>`},r=(d,h,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${h-p} L${d+p} ${h} L${d} ${h+p} L${d-p} ${h}Z M${d} ${h-p/2} L${d+p/2} ${h} L${d} ${h+p/2} L${d-p/2} ${h}Z M${d} ${h-p/5} L${d+p/5} ${h} L${d} ${h+p/5} L${d-p/5} ${h}Z"/>`,s=n?i(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?i(100,18,10):r(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let h=4+d*6;c+=`<path stroke-width="1.2" d="M${h} 44 V${h} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:le(200,24,a),mark:le(24,24,s),corner:le(48,48,c)}}function $u(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,i=n(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(r+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(r+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:le(200,24,r),mark:le(24,24,i),corner:le(48,48,s)}}function Al(t){let e=t.family;if(!gr.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=Cu(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),i=e==="botanical"?ku(o,n):e==="celestial"?Lu(o,n):e==="deco"?Su(o,n):$u(o,n);return{...i,corner:Eu(i.corner)}}function Eu(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${at(Number(o)*1.9)}"`)}var Au=["forums","posts","profile","topics","members","stats"];function hn(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=Tu(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Au]:[]}}function Tl(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function Tu(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var Mu=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Ml(t,e){return Mu.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function ci(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function zu(t,e,o){let n=e.modifiers??{};for(let r of Object.keys(o))if(!(r in n))throw new Error(`${e.id} has no option "${r}"`);let i=e.bodyClass?[e.bodyClass]:[];for(let[r,s]of Object.entries(n)){let a=o[r]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${r}" must be one of ${s.values.join(", ")}, not ${String(a)}`);i.push(`mw-${t.toLowerCase()}-${r}-${String(a)}`)}return i}function zl(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var Ru=["above","under","left","right","footer"];function Rl(t){let e=Object.fromEntries(Ru.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,i,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(e[`zone-${i}`]+=r),"")),...e}}function _u(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function _l(t,e,o){let n=[],i=Kt.flatMap(z=>zu(z,e[z].manifest,t.parts[z].modifiers));for(let z of Kt)i.push(`mw-part-${z}-${t.parts[z].part.split(".").pop()}`);let r=t.tokens.forumImages,s=r.style==="auto"?e.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?e.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",d=r.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:r.shape;i.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let h=t.tokens.ornament,p=Al(h);p&&i.push(`mw-ornament-${h.family}`,...Tl(hn(h)));for(let[z,D]of Object.entries(p??{})){let q=Ml(z,D);q&&n.push({check:"ornament",message:q})}let m=p?`:root {
  --orn-divider: ${ci(p.divider)};
  --orn-mark: ${ci(p.mark)};
  --orn-corner: ${ci(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,x=t.tokens.themes,b={"theme-init":o.themeInit.trim(),"fonts-href":El(t),"body-class":i.join(" "),"theme-toggle":x.light&&x.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":co(o.baseJs,t,{"default-theme":x.defaultTheme,"toggle-config":_u(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[$l(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Kt.map(z=>e[z].css)].join(`
`),bodyClasses:i,raw:b,issues:n}}var Ou=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`);function _e(t,e){let o=[],n=0;return t.forEach((i,r)=>{let s=e?.row?.[r];for(r>0&&(s===void 0||s>n)&&(n+=1);o.length<=n;)o.push({items:[]});let a=e?.nudge?.[String(r)];o[n].items.push({entry:i,...a&&(a[0]||a[1])?{nudge:[di(a[0]),di(a[1])]}:{}})}),o.forEach((i,r)=>{let s=e?.align?.[String(r)];s&&Object.hasOwn(dn,s)&&(i.align=s)}),o.filter(i=>i.items.length)}var di=t=>Math.max(-ie,Math.min(ie,Math.round(Number(t)||0)));function Fu(t){let e=[],o=[],n={},i={};t.filter(a=>a.items.length).forEach((a,l)=>{a.align&&(n[String(l)]=a.align);for(let c of a.items)c.nudge&&(c.nudge[0]||c.nudge[1])&&(i[String(e.length)]=[di(c.nudge[0]),di(c.nudge[1])]),e.push(c.entry),o.push(l)});let s={...o.every((a,l)=>a===l)?{}:{row:o},...Object.keys(n).length?{align:n}:{},...Object.keys(i).length?{nudge:i}:{}};return Object.keys(s).length?{list:e,layout:s}:{list:e}}function uo(t,e,o,n){let i=t.map(a=>({...a,items:a.items.slice()})),r=i[e];if(!r||!r.items[o])return i;if(n==="left"||n==="right"){let a=n==="left"?o-1:o+1;return a<0||a>=r.items.length||([r.items[o],r.items[a]]=[r.items[a],r.items[o]]),i}let[s]=r.items.splice(o,1);if(r.items.length)i.splice(n==="up"?e:e+1,0,{items:[s]});else{let a=n==="up"?e-1:e+1;if(a<0||a>=i.length)return r.items.push(s),i;n==="up"?i[a].items.push(s):i[a].items.unshift(s),i.splice(e,1)}return i.filter(a=>a.items.length)}function Fl(t,e,o,n,i,r){if(e===n&&o===i)return t;let s=t.map(d=>({...d,items:d.items.slice()})),a=s[n]?.items[i],[l]=s[e]?.items.splice(o,1)??[];if(!l||!a)return t;let c=s.findIndex(d=>d.items.includes(a));if(r==="above"||r==="below")s.splice(r==="above"?c:c+1,0,{items:[l]});else{let d=s[c].items.indexOf(a);s[c].items.splice(r==="before"?d:d+1,0,l)}return s.filter(d=>d.items.length)}function Ro(t,e,o,n){let{list:i,layout:r}=Fu(o);i.length===n.length&&i.every((l,c)=>l===n[c])?delete t.slots?.[e]:(t.slots??={})[e]=i,t.slots&&!Object.keys(t.slots).length&&delete t.slots,r?(t.layout??={})[e]=r:delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let a=t.pieces?.[e];if(a)for(let l of Object.keys(a))i.includes(l)||delete a[l];a&&!Object.keys(a).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function fn(t,e,o,n,i,r,s){if(e===i)return;let a=_e(t.slots?.[e]??o,t.layout?.[e]),l=mn(a,n);if(!l)return;let c=_e(t.slots?.[i]??r,t.layout?.[i]),d=s?mn(c,s.index):null;if(s&&!d)return;let[h]=a[l[0]].items.splice(l[1],1),p={entry:h.entry};d?s.where==="above"||s.where==="below"?c.splice(s.where==="above"?d[0]:d[0]+1,0,{items:[p]}):c[d[0]].items.splice(s.where==="before"?d[1]:d[1]+1,0,p):c.push({items:[p]}),Ro(t,e,a.filter(m=>m.items.length),o),Ro(t,i,c,r)}function mn(t,e){let o=0;for(let n=0;n<t.length;n++)for(let i=0;i<t[n].items.length;i++)if(o++===e)return[n,i];return null}function Ol(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Pl(t,e,o,n){let i=0,r=e.map(s=>{let a=s.items.map(l=>{let c=o(l.entry);return l.nudge&&(c=Ol(c,`data-mw-nudge style="--mw-nx:${l.nudge[0]}px;--mw-ny:${l.nudge[1]}px"`)),n&&(c=Ol(c,`data-mw-piece="${n}.${i}"`)),i++,c});return a.length>1||s.align?`<div class="mw-row mw-row-${s.align??"start"}">${a.join(`
`)}</div>`:a[0]});return Ou(t,r)}var Il=/\{\{label:(\w+)\|([^}]*)\}\}/g,Pu=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Iu(t){return[...t.matchAll(Il)].map(e=>({role:e[1],label:e[2]}))}function Bl(t,e,o){let n=new Set(e.map(i=>i.role));for(let i of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(i))throw new Error(`${t} has no fact "${i}"`);for(let i of Object.values(o.labels??{}))if(!To(i))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(i=>o.hide?.includes(i.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function Bu(t,e){let o=new Set(e?.hide??[]);return t.replace(Pu,(n,i)=>o.has(i)&&n.includes(`{{label:${i}|`)?"":n).replace(Il,(n,i,r)=>e?.labels?.[i]!==void 0?Ue(e.labels[i]):r)}function Du(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,i,r)=>o.has(i)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,i,r)=>e?.labels?.[i]!==void 0?Ue(e.labels[i]):r)}function Dl(t,e,o){for(let[n,i]of Object.entries(e.pieces??{}))for(let r of Object.keys(i))if(!o[n]?.includes(r))throw new Error(`${t.id} slot "${n}" has no "${r}" piece to set`);return(n,i)=>e.pieces?.[n]?.[i]}var ui=t=>typeof t=="string"?t:t.kind,Nu=t=>ii.includes(t),Vu={fact:"fact",link:"link"},Nl=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function br(t,e){let o=ui(e);return Nl(e)?Vu[o]:t.blocks[o]}var Hu=t=>Nl(t)?`${ui(t)}-styled`:ui(t);function Uu(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!ai(t.text))throw new Error("Bad words for a text piece");return}if(!To(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=Ao))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!ri(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?ln:cn;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function Vl(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,i,r)=>{let s=i??r;if(e.kind==="text"){if(s==="text")return Ue(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return Ue(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return Ue(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var ju=/\{\{slot:([\w-]+)\}\}/g;function pi(t,e){let o=t.slots??{},n=e.slots??{};for(let r of[...Object.keys(n),...Object.keys(e.layout??{})])if(!(r in o))throw new Error(`${t.id} has no slot "${r}"`);let i={};for(let[r,s]of Object.entries(o)){let a=n[r]??s.default;if(a.length>pr)throw new Error(`${t.id} slot "${r}" holds more than ${pr} pieces`);let l=new Set;for(let c of a){let d=ui(c);if(!(d in ni))throw new Error(`Unknown piece "${d}"`);if(!s.blocks[d])throw new Error(`${t.id} slot "${r}" cannot hold "${d}"`);if(Nu(d)){Uu(c);continue}if(typeof c!="string")throw new Error(`"${d}" takes no settings`);if(l.has(d))throw new Error(`${t.id} slot "${r}" holds "${d}" twice`);l.add(d)}i[r]=a}return i}function qu(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function Hl(t,e,o,n,i,r=!1){let s=pi(o,n),a=Dl(o,n,s),l=t,c=new Set;for(;/\{\{slot:/.test(l);)if(l=l.replace(ju,(h,p)=>{if(c.has(p)&&e!=="wrapper")throw new Error(`${o.id} slot "${p}" shows twice`);return c.add(p),d(p)}),c.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l;function d(h){let p=qu(o,h,e);return Pl(p,_e(s[h],n.layout?.[h]),m=>{let x=i(br(p,m));if(typeof m!="string")return Vl(x,m,M=>`<!-- |field_${M}| -->`);let b=a(h,m);return b&&Bl(`${o.id} slot "${h}" ${m}`,Iu(x),b),Bu(x,b)},r?`${o.section}.${h}`:void 0)}}function Ul(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let i=pi(e,o),r=Dl(e,o,i);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let m of l.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))c.set(m[1],m[2]);let d=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],h=d?JSON.parse(d):{},p=i[a];if(!p)throw new Error(`${e.id} has no slot "${a}"`);return Pl(e.slots[a],_e(p,o.layout?.[a]),m=>{let x=c.get(Hu(m))??"";if(typeof m!="string")return Vl(x,m,M=>h[M]??"");let b=r(a,m);return b&&Bl(`${e.id} slot "${a}" ${m}`,[...x.matchAll(/<mw-f k="(\w+)">/g)].map(M=>({role:M[1],label:""})),b),Du(x,b)},n?`${e.section}.${a}`:void 0)})}function jl(t,e,o,n){if(!t.slots)return e;let i=pi(t,o),r=new Set;for(let[a,l]of Object.entries(i))for(let c of l)r.add(br(t.slots[a],c));let s=[...r].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function ql(t,e,o){let n={...t.fields};if(!t.slots)return n;let i=pi(t,e);for(let[r,s]of Object.entries(i))for(let a of s){let l=typeof a=="string"?e.pieces?.[r]?.[a]:void 0;for(let[c,d]of Object.entries(o(br(t.slots[r],a))??{}))l?.hide?.includes(c)||(n[c]=l?.labels?.[c]?{...d,label:l.labels[c]}:d);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}function Wl(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var Yl=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function Kl(t){let e=lo[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function Wu(t,e){let o=lo[t],n=Yl(e?.words?.trim()||o.label),i=e?.emoji?.trim(),r=e&&i&&oi(i)?e.show:"words";if(r==="words"&&n===o.label)return Kl(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${Yl(i)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:r==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function Xl(t,e){if(!e)return t;for(let o of ei){let n=Wu(o,e[o]),i=Kl(o);n!==i&&(t=Yu(t,i,n))}return t}function Yu(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}function Gl(t,e,o,n={}){let i={};for(let m of Kt){let x=t.parts[m].part,b=e.parts[x];if(!b)throw new Error(`Preview data for ${x} is not loaded`);if(b.manifest.section!==m)throw new Error(`${x} is a ${b.manifest.section} part, not ${m}`);i[m]=b}let r=Object.fromEntries(Kt.map(m=>{let x=i[m];return[m,{manifest:x.manifest,css:jl(x.manifest,x.css,t.parts[m],b=>x.blocks[b]?.css??"")}]})),s=_l(t,r,{...e.base,wrapper:""}),a=m=>i[m].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=m=>{let x=Kt.find(D=>i[D].manifest.slot===m),b=x?a(x):void 0,M=b?.wrapper;if(!x||!M)return"";let z=i[x];return co(Hl(M,"wrapper",z.manifest,t.parts[x],D=>b.blocks?.[D]??z.blocks[D]?.html??"",n.markPieces),t,l)},d=Kt.map(m=>{let x=a(m)?.crumbs;return x?co(x,t,l):""}).join(""),h=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(m,x,b)=>{let M=a(x),z=M?.regions[Number(b)];if(z===void 0)throw new Error(`${i[x].manifest.id} has no region ${b} on the ${o} page`);let D=x;return co(Ul(z,i[D].manifest,t.parts[D],n.markPieces),t,M.values)}),p=co(e.page.shell,t,{...s.raw,...l,"core-BOARD":h,...Rl(c("header")),...zl(t,i.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return p=Xl(p,t.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:s.issues}}var Zl="A-Za-z0-9_-",vr=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,hi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Jl(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function Ql(t,e=Math.random){let o=new Set;for(let p of t.matchAll(vr))for(let m of p[3].split(/\s+/))m&&o.add(m);let n=new Set,i=[];for(let p of t.matchAll(hi)){Jl(p[2],m=>(n.add(m),m));for(let m of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))i.push(m[1])}let r=t.replace(hi,"").replace(vr," "),s=p=>new RegExp(`(^|[^${Zl}])${p.replace(/[-]/g,"\\-")}($|[^${Zl}])`).test(r),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||i.some(x=>p.includes(x))||s(p))continue;let m;do m="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(p,m),a[m]=p}let d=p=>l.get(p)??p;return{html:t.replace(vr,(p,m,x,b)=>`${m}${x}${b.split(/(\s+)/).map(d).join("")}${x}`).replace(hi,(p,m,x,b)=>m+Jl(x,d)+b),map:a}}function tc(t){return t.replace(hi,(e,o,n,i)=>{let r=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+r.replace(/\n\s*\n+/g,`
`).trim()+i})}function mi(t){return t.split(/[:(]/)[0].trim()}var wr=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function Ku(t,e,o){let n=wr(o);if(!n.length)return 0;let i=[wr(mi(e)),wr(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let s of i){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;r=Math.max(r,a/Math.max(s.length,n.length))}return r}function ec(t,e,o={}){let n={},i=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,i.add(a));let r=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=Ku(s,a.label,l.name);c>=.5&&r.push({role:s,id:l.id,s:c})}r.sort((s,a)=>a.s-s.s);for(let s of r)s.role in n||i.has(s.id)||(n[s.role]=s.id,i.add(s.id));return n}function oc(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Xu={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function nc(t,e){return Object.entries(t).map(([o,n])=>{let i=o.match(/^field_(\d+)$/),r=i?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=i||s<0?"":n.label.slice(s+1).trim();return{role:o,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Xu[n.kind],field:i?Number(i[1]):e[o]??null}})}var gn=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function ic(t,e){let o=e.filter(r=>r.field!==null),n=e.filter(r=>r.field===null),i=r=>`<li><h3>${gn(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${gn(r.about)}</p>`:""}<p class="kind">${gn(r.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${gn(t)}: field sheet</title>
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
<h1>${gn(t)}: field sheet</h1>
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
`}function fi(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function _o(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function yr(t){let{r:e,g:o,b:n}=fi(t);return .2126*_o(e)+.7152*_o(o)+.0722*_o(n)}function Gt(t,e){let o=yr(t),n=yr(e),[i,r]=o>=n?[o,n]:[n,o];return(i+.05)/(r+.05)}function Oo(t){let{r:e,g:o,b:n}=fi(t),i=_o(e),r=_o(o),s=_o(n),a=(i*.4124+r*.3576+s*.1805)/.95047,l=i*.2126+r*.7152+s*.0722,c=(i*.0193+r*.1192+s*.9505)/1.08883,d=x=>x>.008856?Math.cbrt(x):7.787*x+16/116,h=d(a),p=d(l),m=d(c);return{l:116*p-16,a:500*(h-p),b:200*(p-m)}}function rc({r:t,g:e,b:o}){let n=i=>Math.round(Math.max(0,Math.min(255,i))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function bn(t,e,o){let n=fi(t),i=fi(e);return rc({r:n.r+(i.r-n.r)*o,g:n.g+(i.g-n.g)*o,b:n.b+(i.b-n.b)*o})}function Fo(t,e,o=4.5){let i=e.every(r=>yr(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let s=bn(t,i,r/100);if(e.every(a=>Gt(s,a)>=o))return s}return i}function vn(t,e,o,n=4.5){for(let i=0;i<=100;i++){let r=bn(t,o,i/100);if(e.every(s=>Gt(r,s)>=n))return r}return null}function gi(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,i=p=>p**3>.008856?p**3:(p-16/116)/7.787,r=i(o)*.95047,s=i(e),a=i(n)*1.08883,l=[r*3.2406+s*-1.5372+a*-.4986,r*-.9689+s*1.8758+a*.0415,r*.0557+s*-.204+a*1.057],[c,d,h]=l.map(p=>{let m=Math.max(0,Math.min(1,p));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return rc({r:c,g:d,b:h})}var je=4.5,sc=12,xr=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Cr(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:bn(o.background,o.panel??o.surface,n.panel),card:bn(o.background,o.card??o.surfaceAlt,n.card)}}function ac(t){let e=[];for(let o of["light","dark"]){let n=Cr(t,o);if(!n)continue;for(let[r,s]of xr){let a=Gt(n[r],n[s]);a<je&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${r} on ${s} is ${a.toFixed(2)}:1, needs ${je}:1`})}let i=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(i){let r=ke(i);r.forEach((s,a)=>{let l=a===0?"start":a===r.length-1?"end":`color ${a+1}`,c=Gt(n.text,s.color);c<je&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${je}:1`.replace("  "," ")})})}for(let[r,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Gt(a,n[l]);c<je&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${r} color on ${l} is ${c.toFixed(2)}:1, needs ${je}:1`})}}for(let r of t.tokens.prefixes){let s=Gt(r.color,n.surface);s<je&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${r.label}" on surface is ${s.toFixed(2)}:1, needs ${je}:1`})}}return e}function Gu(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function lc(t){let e=Gu(t);return e+1e-9<sc?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${sc}px`}]:[]}var dc=/^#[0-9a-f]{6}$/,Zu=t=>dc.test(t);function bi(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),dc.test(e)?e:null}function cc(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,i=(e&255)/255,r=Math.max(o,n,i),s=r-Math.min(o,n,i),a=0;return s&&(r===o?a=(n-i)/s%6:r===n?a=(i-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:r?s/r:0,v:r}}function vi(t,e,o){let n=i=>{let r=(i+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[n(5),n(3),n(1)].map(i=>i.toString(16).padStart(2,"0")).join("")}`}function Ju(t,e=7){let o=Oo(t);return Array.from({length:e},(n,i)=>gi({...o,l:92-77*i/(e-1)}))}function Qu(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&Zu(o)).slice(0,12):[]}catch{return[]}}var Pt=(t,e={},o)=>{let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n},wi=null;function Po(t){let e=bi(t.value)??"#000000",o=cc(e),n=Pt("div",{class:"cp"}),i=Pt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),r=Pt("span",{class:"cp-chip","aria-hidden":"true"}),s=Pt("span",{class:"cp-code"});i.append(r,s);let a=Pt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(i,a);let l=Pt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Pt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Pt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),h=Pt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=Pt("div",{class:"cp-tools"});p.append(h);let m=window.EyeDropper;if(m){let V=Pt("button",{type:"button",class:"cp-small"},"Pick from screen");V.addEventListener("click",()=>{new m().open().then(X=>{let U=bi(X.sRGBHex);U&&W(U)}).catch(()=>{})}),p.append(V)}let x=Pt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),b=Pt("div",{class:"cp-reuse"}),M=Pt("p",{class:"cp-contrast","aria-live":"polite"}),z=Pt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,p,Pt("p",{class:"cp-head"},"Lighter and darker"),x,b,M,z);let D=(V,X)=>{let U=Pt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${X} ${V}`,"aria-label":`${X} ${V}`});return U.style.background=V,V===e&&U.setAttribute("aria-current","true"),U.addEventListener("click",()=>W(V)),U};function q(V=!1){r.style.background=e,s.textContent=e,i.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${vi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),V||(d.value=String(Math.round(o.h))),document.activeElement!==h&&(h.value=e),x.replaceChildren(...Ju(e).map((U,Et)=>D(U,Et<3?"Lighter":Et>3?"Darker":"Middle")));let X=t.against?.();if(X){let U=Gt(e,X.hex);M.textContent=`Against ${X.label}: ${U.toFixed(1)} to 1. ${U>=4.5?"Easy to read.":U>=3?"Fine for big text only.":"Hard to read."}`,M.className=`cp-contrast ${U>=4.5?"cp-ok":"cp-low"}`}else M.textContent=""}function W(V,X){e=V,o=X??cc(V),q(!!X),t.onInput(e)}function bt(){b.replaceChildren();let V=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",Qu().map(X=>({label:"Mood color",hex:X}))]];for(let[X,U]of V){let Et=new Set,Jt=U.flatMap(wt=>{let Dt=bi(wt.hex);return!Dt||Et.has(Dt)?[]:(Et.add(Dt),[{label:wt.label,hex:Dt}])});if(!Jt.length)continue;let At=Pt("div",{class:"cp-swatches",role:"list","aria-label":X});At.append(...Jt.map(wt=>D(wt.hex,wt.label))),b.append(Pt("p",{class:"cp-head"},X),At)}}let vt=V=>{let X=l.getBoundingClientRect(),U=Math.min(1,Math.max(0,(V.clientX-X.left)/X.width)),Et=1-Math.min(1,Math.max(0,(V.clientY-X.top)/X.height)),Jt={h:o.h,s:U,v:Et};W(vi(Jt.h,U,Et),Jt)};l.addEventListener("pointerdown",V=>{l.setPointerCapture(V.pointerId),vt(V)}),l.addEventListener("pointermove",V=>{l.hasPointerCapture(V.pointerId)&&vt(V)}),l.addEventListener("keydown",V=>{let X=V.shiftKey?.1:.02,U={...o};if(V.key==="ArrowLeft")U.s=Math.max(0,U.s-X);else if(V.key==="ArrowRight")U.s=Math.min(1,U.s+X);else if(V.key==="ArrowUp")U.v=Math.min(1,U.v+X);else if(V.key==="ArrowDown")U.v=Math.max(0,U.v-X);else return;V.preventDefault(),W(vi(U.h,U.s,U.v),U)}),d.addEventListener("input",()=>{let V={...o,h:Number(d.value)};W(vi(V.h,V.s,V.v),V)}),h.addEventListener("input",()=>{let V=bi(h.value);h.setAttribute("aria-invalid",V?"false":"true"),V&&V!==e&&W(V)}),h.addEventListener("blur",()=>{h.value=e,h.setAttribute("aria-invalid","false")});let Ct=()=>{a.hidden=!0,i.setAttribute("aria-expanded","false"),wi===Ct&&(wi=null)};return i.addEventListener("click",()=>{if(!a.hidden)return Ct();wi?.(),wi=Ct,bt(),q(),a.hidden=!1,i.setAttribute("aria-expanded","true"),t.onOpen?.()}),z.addEventListener("click",()=>{Ct(),i.focus()}),a.addEventListener("keydown",V=>{V.key==="Escape"&&(Ct(),i.focus())}),q(),n}var po=(t,e,o)=>Math.max(e,Math.min(o,t));function ho(t,e,o){let n=Oo(t);return gi({l:e(n.l),a:n.a*o,b:n.b*o})}function uc(t,e){let o=e==="dark",n=o?.8:.6,i=Oo(t.background).l,r=o?po(100-i,6,16):po(100-i,92,97),s=d=>Math.abs(Oo(d).l-i),a={...t};a.background=ho(t.background,()=>r,n);for(let d of["surface","panel"]){let h=t[d];h&&(a[d]=ho(h,()=>o?po(r+s(h)*1.2,r,26):po(r+s(h)*1.2,r,100),n))}for(let d of["surfaceAlt","card"]){let h=t[d];h&&(a[d]=ho(h,()=>o?po(r+s(h)*1.2,r+3,30):po(r-s(h)*.4,82,r-3),n))}let l=(d,h)=>p=>po(100-p,d,h);a.border=ho(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=ho(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=ho(t.text,o?l(82,94):l(8,22),n),a.textMuted=ho(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=Fo(a.text,c,7),a.textMuted=Fo(a.textMuted,c,4.5),a.link=Fo(t.link,c,4.5),a.accent=Fo(t.accent,[a.background,a.surface],3),a.onAccent=Fo(t.onAccent,[a.accent],4.5),a}var tp={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},kr={skin:"Whole skin",header:"Header and menu",index:"Index",topics:"Topic list",posts:"Posts",profile:"Profile",members:"Member list"},ep={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},he={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},pc=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],hc=["panel","card","borderStrong"],op={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},np={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},ip={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},rp={above:"Above the header",below:"Under the header",tworows:"Two rows"},wn=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function L(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}function Zt(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}var sp=0;function I(t,e,o){let n=L("div",{class:"tune-row"}),i=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(i?.tagName==="WA-SWITCH")i.textContent=e;else if(i)i.setAttribute("label",e);else{let r=`tune-${++sp}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=r,n.append(L("label",{for:r},e))}return n.append(o),t.append(n),n}var $r="(max-width: 699px)",mo="__none";function gt(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",i=Zt("wa-select",{size:"small"});n&&i.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)i.append(Zt("wa-option",{value:s.value||mo},s.label));return(s=>{let a=s||(n?"":mo);i.setAttribute("value",a),i.value=a})(e),i.addEventListener("change",()=>o(i.value===mo?"":i.value)),i}function zt(t,e,o,n,i,r){let s=L("span",{class:"tune-slider"}),a=Zt("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=L("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=L("output",{}),d=(String(o).split(".")[1]??"").length,h=p=>{let m=i(p),x=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=x?x[1]:m};return l.value=String(n),h(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),h(p),r(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(e,Math.max(t,p))-t)/o)*o+t).toFixed(d));l.value=String(m),a.value=m,h(m),r(m)}),s.append(a,l,c),s}function Lr(t,e){let o=Zt("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function ap(t,e,o,n){let i=Zt("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return i.append(Zt("wa-icon",{name:t,label:e})),i.disabled=o,i.addEventListener("click",n),i}function yi(t,e,o,n){let i=Zt("wa-details",{class:t,summary:e,appearance:"plain"});return o&&i.setAttribute("open",""),n&&(i.addEventListener("wa-show",r=>r.target===i&&n(!0)),i.addEventListener("wa-hide",r=>r.target===i&&n(!1))),i}function Sr(t,e,o,n){let i=L("div",{class:"tune-grad"}),r=L("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=pn({...e,shape:"linear",angle:90}),i.append(r);let s=(l,c)=>{l.stops=c.map(h=>({color:h.color,at:Math.round(h.at)}));let d=ke(l);l.from=d[0].color,l.to=d[d.length-1].color},a=ke(e);if(a.forEach((l,c)=>{let d=L("div",{class:"tune-grad-stop"}),h=`Color ${c+1}`;d.append(L("span",{class:"tune-grad-name"},h),Po({label:h,value:l.color,palette:n,onInput:m=>o(x=>{let b=ke(x);b[c].color=m,s(x,b)})}));let p=zt(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(x=>{let b=ke(x);b[c].at=m,s(x,b)}));if(p.classList.add("tune-grad-at"),d.append(p),a.length>2){let m=L("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${h.toLowerCase()}`),m.addEventListener("click",()=>o(x=>{let b=ke(x);b.splice(c,1),s(x,b)},!0)),d.append(m)}i.append(d)}),a.length<vl){let l=L("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=ke(c),h=0;for(let b=1;b<d.length;b++)d[b].at-d[b-1].at>d[h+1].at-d[h].at&&(h=b-1);let p=d[h],m=d[h+1],x=[1,3,5].map(b=>Math.round((parseInt(p.color.slice(b,b+2),16)+parseInt(m.color.slice(b,b+2),16))/2).toString(16).padStart(2,"0"));d.splice(h+1,0,{color:`#${x.join("")}`,at:(p.at+m.at)/2}),s(c,d)},!0)),i.append(l)}I(i,"Shape",gt([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&I(i,e.shape==="conic"?"Starting angle":"Direction",zt(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(I(i,"Center, left to right",zt(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),I(i,"Center, top to bottom",zt(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(i)}function mc(t,e){let o={},n=new Set,i="skin",r=new Set,s=new Set,a=matchMedia("(min-width: 1100px)");a.addEventListener("change",()=>kn());let l=matchMedia($r);l.addEventListener("change",()=>kn());let c=null,d=null,h=null;function p(v,y,E,S){let k=`${i}:${y}`,$=n.has(k)||!s.has(i)&&!v.querySelector("wa-details.tune-group");$&&n.add(k);let R=yi("tune-group",y,$,T=>T?n.add(k):n.delete(k));return S&&R.append(L("p",{class:"tune-also"},`Also changes: ${S}.`)),E&&R.append(L("p",{class:"tune-note"},E)),v.append(R),R}function m(v,y,E){let S=Zt("wa-select",{size:"small",value:v||mo});y&&S.append(Zt("wa-option",{value:mo},typeof y=="string"?y:"Same as body text"));let k=e.fonts.some($=>$.fonts.includes(v??""));v&&!k&&S.append(Zt("wa-option",{value:v},v));for(let $ of e.fonts){S.append(L("small",{},$.label));for(let R of $.fonts)S.append(Zt("wa-option",{value:R},R))}return S.value=v||mo,S.addEventListener("change",()=>E(S.value===mo?"":S.value)),S}function x(v,y,E,S){let k=[],$=xr.filter(([P])=>P===v).map(([,P])=>P),R=$.map(P=>y[P]),T=y[S[0]??$[0]],g=(P,yt,ut,B,rt)=>{!ut||k.some(st=>st.role===yt&&st.color===ut)||k.push({label:P,role:yt,color:ut,fg:B,bg:rt})},w=he[v].toLowerCase(),C=vn(y[v],R,"#000000"),_=vn(y[v],R,"#ffffff");g(`Darker ${w}`,v,C,C??"",T),g(`Lighter ${w}`,v,_,_??"",T);let F=R.every(P=>Gt(P,"#000000")<Gt(P,"#ffffff")),H=vn(y[v],R,F?"#ffffff":"#000000",7);g(`Extra clear ${w}`,v,H,H??"",T);for(let P of S){if(P==="panel"||P==="card"||!E[P])continue;let yt=Gt(y[v],"#000000")<Gt(y[v],"#ffffff"),ut=vn(E[P],[y[v]],yt?"#ffffff":"#000000");g(`${yt?"Lighter":"Darker"} ${he[P].toLowerCase()}`,P,ut,y[v],ut??"")}return k}function b(){let v=e.spec(),y=e.theme();if(c){c.textContent="";let E=ac(v).filter(S=>S.message.startsWith(`${y} theme`));if(!E.length)h=null,c.append(L("p",{class:"tune-ok"},"All text is easy to read on its background."));else{c.append(L("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=L("ul",{class:"tune-warn"}),k=Cr(v,y),$=v.tokens.themes[y],R=new Map;for(let T of E){let g=T.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(g&&g[1]in he){let w=g[1];R.set(w,[...R.get(w)??[],g[2]]),S.append(L("li",{},`${he[w]} on ${he[g[2]].toLowerCase()}: ${g[3]} to 1. Easy reading starts at 4.5 to 1.`))}else S.append(L("li",{},T.message.replace(/^\w+ theme: /,"")))}c.append(S),h&&!R.has(h)&&(h=null);for(let[T,g]of R){let w=L("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===T)},`Fix ${he[T].toLowerCase()}`);w.addEventListener("click",()=>{h=h===T?null:T,b()}),c.append(w)}if(h){let T=h,g=L("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${he[T].toLowerCase()}`});g.append(L("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let C of x(T,k,$,R.get(T))){let _=L("button",{type:"button",class:"tune-choice"}),F=L("span",{class:"tune-sample","aria-hidden":"true"},"Aa");F.style.color=C.fg,F.style.background=C.bg,_.append(F,L("span",{},C.label)),_.addEventListener("click",()=>{h=null,e.change(H=>{H.tokens.themes[y][C.role]=C.color},!0)}),g.append(_)}let w=L("button",{type:"button",class:"pv-btn"},"Keep my colors");w.addEventListener("click",()=>{h=null,b()}),g.append(w),c.append(g)}}}if(d){let E=lc(v);d.textContent=E.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",d.hidden=!E.length}}let M;function z(v,y){let S=e.spec().parts[y],k="navigation.none",$=L("div",{class:"tune-part"});if(y==="navigation"&&e.parts.some(g=>g.id===k)){let g=S.part===k,w=L("label",{class:"tune-check"});w.append(Lr(g,C=>e.change(_=>{if(C){M=_.parts.navigation;let F=_.parts.navigation.modifiers.phonebar;_.parts.navigation={part:k,modifiers:F===void 0?{}:{phonebar:F}}}else _.parts.navigation=M??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),$.append(w)}let R=e.parts.filter(g=>g.section===y&&g.id!==k);S.part!==k&&I($,tp[y],gt(R.map(g=>({value:g.id,label:g.name})),S.part,g=>e.change(w=>{let C=e.parts.find(B=>B.id===g)?.modifiers??{},_=Object.fromEntries(Object.entries(w.parts[y].modifiers).filter(([B,rt])=>C[B]?.values.includes(rt))),F=e.parts.find(B=>B.id===g)?.slots??{},H=Object.fromEntries(Object.entries(w.parts[y].slots??{}).filter(([B,rt])=>F[B]&&rt.every(st=>F[B].kinds.includes(typeof st=="string"?st:st.kind)))),P={};for(let[B,rt]of Object.entries(w.parts[y].pieces??{}))for(let[st,te]of Object.entries(rt)){let se=F[B]?.facts?.[st]?.map(xt=>xt.role)??[],ae=te.hide?.filter(xt=>se.includes(xt))??[],Vt=Object.fromEntries(Object.entries(te.labels??{}).filter(([xt])=>se.includes(xt)));!se.length||se.every(xt=>ae.includes(xt))||!ae.length&&!Object.keys(Vt).length||((P[B]??={})[st]={...ae.length?{hide:ae}:{},...Object.keys(Vt).length?{labels:Vt}:{}})}let yt=new Set(Object.keys(F)),ut=Object.fromEntries(Object.entries(w.parts[y].layout??{}).filter(([B])=>yt.has(B)&&B in H));w.parts[y]={part:g,modifiers:_,...Object.keys(H).length?{slots:H}:{},...Object.keys(P).length?{pieces:P}:{},...Object.keys(ut).length?{layout:ut}:{}}},!0)));let T=e.parts.find(g=>g.id===S.part);for(let[g,w]of Object.entries(T?.modifiers??{})){let C=S.modifiers[g]??w.default;I($,w.label,gt(w.values.map(_=>({value:String(_),label:rp[String(_)]??wn(_)})),String(C),_=>e.change(F=>{let H=w.values.find(P=>String(P)===_);F.parts[y].modifiers[g]=H}))).classList.add("tune-sub")}for(let[g,w]of Object.entries(T?.slots??{}))q($,y,g,w,T?.zones?T.slots:void 0);v.append($)}function D(v,y,E,S,k){fn(v,y,k[y].default,E,S,k[S].default)}function q(v,y,E,S,k){let $=e.spec().parts[y],R=$.slots?.[E]??S.default,T=_e(R,$.layout?.[E]),g=(B,rt=!0)=>e.change(st=>Ro(st.parts[y],E,B,S.default),rt),w=B=>typeof B=="string"?ni[B]??wn(B):B.kind==="text"?`Your words: ${B.text.length>28?B.text.slice(0,28).trimEnd()+"\u2026":B.text}`:(B.kind==="fact"?`Fact: ${B.label} (field ${B.field})`:`Link: ${B.label}`)+(B.style?`, ${(B.kind==="fact"?ln:cn)[B.style]}`:""),C=L("div",{class:"tune-slot"});C.append(L("p",{class:"tune-slot-title"},`${S.label}: pieces in rows, top to bottom`)),R.length&&C.append(L("p",{class:"tune-note"},"The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones."));let _=L("div",{class:"tune-slot-form"});_.hidden=!0,T.forEach((B,rt)=>{let st=L("div",{class:"tune-slot-row",role:"group","aria-label":`Row ${rt+1}`}),te=L("div",{class:"tune-slot-rowhead"});te.append(L("span",{},`Row ${rt+1}`));let se=gt(Object.keys(dn).map(Vt=>({value:Vt,label:dn[Vt]})),B.align??"start",Vt=>{let xt=T.map((A,O)=>O===rt?{...A,align:Vt==="start"?void 0:Vt}:A);g(xt)});se.setAttribute("aria-label",`Line up row ${rt+1}`),te.append(se),st.append(te);let ae=L("ol",{class:"tune-slot-list"});B.items.forEach((Vt,xt)=>{let A=Vt.entry,O=L("li");O.append(L("span",{class:"tune-slot-name"},w(A)));let Y=L("div",{class:"tune-piece-tools"}),ot={"\u2191":"arrow-up","\u2193":"arrow-down","\u2190":"arrow-left","\u2192":"arrow-right",Remove:"trash",Edit:"pencil"},_t=(nt,Lt,pt,dt)=>Y.append(ap(ot[nt]??"ellipsis",`${Lt} ${w(A)}`,pt,dt)),qt=B.items.length===1;if(_t("\u2191","Move up",rt===0&&qt,()=>g(uo(T,rt,xt,"up"))),_t("\u2193","Move down",rt===T.length-1&&qt,()=>g(uo(T,rt,xt,"down"))),_t("\u2190","Move left",xt===0,()=>g(uo(T,rt,xt,"left"))),_t("\u2192","Move right",xt===B.items.length-1,()=>g(uo(T,rt,xt,"right"))),_t("Remove","Remove",!1,()=>g(T.map((nt,Lt)=>Lt===rt?{...nt,items:nt.items.filter((pt,dt)=>dt!==xt)}:nt))),typeof A!="string"&&_t("Edit","Edit",!1,()=>V(_,A.kind,nt=>g(T.map((Lt,pt)=>pt===rt?{...Lt,items:Lt.items.map((dt,It)=>It===xt?{...dt,entry:nt}:dt)}:Lt)),()=>{},A)),O.append(Y),k){let nt=Object.entries(k).filter(([Lt,pt])=>Lt!==E&&pt.kinds.includes(typeof A=="string"?A:A.kind));if(nt.length){let Lt=T.slice(0,rt).reduce((dt,It)=>dt+It.items.length,0)+xt,pt=gt([{value:"",label:"Move to\u2026"},...nt.map(([dt,It])=>({value:dt,label:It.label}))],"",dt=>dt&&e.change(It=>D(It.parts[y],E,Lt,dt,k),!0));pt.setAttribute("aria-label",`Move ${w(A)} to another zone`),O.append(pt)}}let kt=typeof A=="string"?S.facts?.[A]:void 0;kt&&typeof A=="string"&&O.append(Ct(y,E,A,kt)),O.append(W(Vt,T,g,w(A))),ae.append(O)}),st.append(ae),C.append(st)}),R.length||C.append(L("p",{class:"tune-note"},"This spot is empty. Add a piece below."));let F=ii.filter(B=>S.kinds.includes(B)),H=k?Object.entries(k).flatMap(([B,rt])=>B===E?[]:e.spec().parts[y].slots?.[B]??rt.default):[],P=S.kinds.filter(B=>!F.includes(B)&&!R.includes(B)&&!H.includes(B)),yt=R.length>=12,ut=B=>g([...T,{items:[{entry:B}]}]);if(!yt&&(P.length||F.length)){let B=[{value:"",label:"Add a piece\u2026"},...P.map(st=>({value:st,label:w(st)}))];F.includes("fact")&&B.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),F.includes("link")&&B.push({value:"link",label:"Your own link\u2026"}),F.includes("text")&&B.push({value:"text",label:"Your own words\u2026"});let rt=gt(B,"",st=>{st==="fact"||st==="link"||st==="text"?V(_,st,ut,()=>rt.value=""):st&&ut(st)});I(C,"Add",rt)}if(yt&&C.append(L("p",{class:"tune-note"},"This spot holds 12 pieces, the most it can take.")),C.append(_),$.slots?.[E]||$.layout?.[E]){let B=L("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");B.addEventListener("click",()=>g(_e(S.default,void 0))),C.append(B)}v.append(C)}function W(v,y,E,S){let k=yi("tune-nudge",v.nudge?`Nudged ${v.nudge[0]}, ${v.nudge[1]}`:"Nudge",!1);k.setAttribute("aria-label",`Nudge ${S}`);let $=(g,w)=>{let C=[...v.nudge??[0,0]];C[g]=w,C[0]||C[1]?v.nudge=C:delete v.nudge,E(y,!1)},R=g=>g?`${g>0?"+":""}${g}px`:"0";I(k,"Left and right",zt(-ie,ie,1,v.nudge?.[0]??0,R,g=>$(0,g))).classList.add("tune-sub"),I(k,"Up and down",zt(-ie,ie,1,v.nudge?.[1]??0,R,g=>$(1,g))).classList.add("tune-sub");let T=L("button",{type:"button",class:"pv-btn tune-small"},"No nudge");return T.addEventListener("click",()=>{delete v.nudge,E(y)}),k.append(T,L("p",{class:"tune-note"},"Nudges show on wide screens. Turn on Move things to drag pieces in the preview.")),k}function bt(){let v=e.spec().tokens.themes[e.theme()];return v?[...pc,...hc].flatMap(y=>v[y]?[{label:he[y],hex:v[y]}]:[]):[]}function vt(v){for(let[y,E]of Object.entries(v.pieces??{})){for(let[S,k]of Object.entries(E))k.hide&&!k.hide.length&&delete k.hide,k.labels&&!Object.keys(k.labels).length&&delete k.labels,!k.hide&&!k.labels&&delete E[S];Object.keys(E).length||delete v.pieces[y]}v.pieces&&!Object.keys(v.pieces).length&&delete v.pieces}function Ct(v,y,E,S){let k=yi("tune-slot-piece","Which facts show, and their words",!1),$=L("p",{class:"tune-note tune-slot-error",role:"alert"}),R=()=>e.spec().parts[v].pieces?.[y]?.[E]??{},T=g=>e.change(w=>{let C=w.parts[v];g(((C.pieces??={})[y]??={})[E]??={}),vt(C)});for(let g of S){let w=L("div",{class:"tune-slot-fact"}),C=Lr(!R().hide?.includes(g.role),()=>{});C.setAttribute("aria-label",`Show ${g.label}`),C.addEventListener("change",()=>{let F=new Set(R().hide??[]);if(C.checked?F.delete(g.role):F.add(g.role),S.every(H=>F.has(H.role)))return C.checked=!0,void($.textContent="Keep at least one fact. To show none, remove the piece.");$.textContent="",T(H=>H.hide=S.map(P=>P.role).filter(P=>F.has(P)))});let _=L("input",{type:"text",maxlength:"40",placeholder:g.label,"aria-label":`Words for ${g.label}`});_.value=R().labels?.[g.role]??"",_.addEventListener("change",()=>{let F=_.value.trim();if(F&&!To(F))return void($.textContent="Type 1 to 40 characters, with no < or >.");$.textContent="",T(H=>{let P={...H.labels??{}};F&&F!==g.label?P[g.role]=F:delete P[g.role],H.labels=P})}),w.append(C,_),k.append(w)}return k.append($,L("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),k}function V(v,y,E,S,k){if(v.replaceChildren(),v.hidden=!1,y==="text")return X(v,E,S,k?.kind==="text"?k:void 0);if(k?.kind==="text")return;let $=L("input",{type:"text",maxlength:"40",placeholder:y==="fact"?"Hometown":"Discord"});k&&($.value=k.label);let R=y==="fact"?L("input",{type:"number",min:"1",max:String(Ao),step:"1",inputmode:"numeric",placeholder:"7"}):L("input",{type:"url",maxlength:"300",spellcheck:"false",placeholder:"https://"});k&&(R.value=k.kind==="fact"?String(k.field):k.href),y==="fact"&&(I(v,"Field number",R),v.append(L("p",{class:"tune-note"},"The number Jcink gives the field in Admin CP, Custom Profile Fields."))),I(v,y==="fact"?"Show it as":"Link words",$),y==="link"&&(I(v,"Goes to",R),v.append(L("p",{class:"tune-note"},"A full https:// address, or a board page starting with / or index.php.")));let T=y==="fact"?ln:cn,g=k?.style??"";I(v,"Looks like",gt([{value:"",label:"The layout's own style"},...Object.entries(T).map(([P,yt])=>({value:P,label:yt}))],g,P=>g=P));let w=L("p",{class:"tune-note tune-slot-error",role:"alert"}),C=L("button",{type:"button"},k?"Save":y==="fact"?"Add fact":"Add link"),_=L("button",{type:"button"},"Cancel"),F=()=>{v.hidden=!0,v.replaceChildren(),S()};C.addEventListener("click",()=>{let P=$.value.trim();if(!To(P))return void(w.textContent="Type 1 to 40 characters, with no < or >.");if(y==="fact"){let yt=Number(R.value);if(!(Number.isInteger(yt)&&yt>=1&&yt<=Ao))return void(w.textContent=`Type a field number from 1 to ${Ao}.`);E({kind:y,field:yt,label:P,...g?{style:g}:{}})}else{let yt=R.value.trim();if(!ri(yt))return void(w.textContent="Start the address with https://, / or index.php, with no spaces or quotes.");E({kind:y,label:P,href:yt,...g?{style:g}:{}})}}),_.addEventListener("click",F);let H=L("div",{class:"tune-slot-formbuttons"});H.append(C,_),v.append(w,H),$.focus()}function X(v,y,E,S){let k=L("textarea",{rows:"4",maxlength:String(si),placeholder:"A line or two about your board"});S&&(k.value=S.text),I(v,"Your words",k);let $=L("p",{class:"tune-note tune-slot-error",role:"alert"}),R=L("button",{type:"button"},S?"Save":"Add words"),T=L("button",{type:"button"},"Cancel");R.addEventListener("click",()=>{let w=k.value.replace(/\r\n/g,`
`).trim();if(!ai(w))return void($.textContent=`Type 1 to ${si} characters, with no < or >.`);y({kind:"text",text:w})}),T.addEventListener("click",()=>{v.hidden=!0,v.replaceChildren(),E()});let g=L("div",{class:"tune-slot-formbuttons"});g.append(R,T),v.append($,g),k.focus()}function U(v){let y=e.spec().tokens.toggle??{spot:"corner",look:"icon"},E=(S,k=!1)=>e.change($=>S($.tokens.toggle??={spot:"corner",look:"icon"}),k);if(I(v,"Toggle sits",gt([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],y.spot,S=>E(k=>k.spot=S))).classList.add("tune-sub"),I(v,"Toggle shows",gt([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],y.look,S=>E(k=>k.look=S,!0))).classList.add("tune-sub"),y.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",k=L("p",{class:"tune-note"},S);for(let[$,R]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let T=L("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:$==="light"?"\u{1F319}":"\u2600\uFE0F"});T.value=y.custom?.[$]??"",T.addEventListener("change",()=>{let g=T.value.trim();if(g&&!gl(g)){k.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}k.textContent=S,E(w=>{w.custom??={},g?w.custom[$]=g:delete w.custom[$]})}),I(v,R,T).classList.add("tune-sub")}v.append(k)}v.append(L("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Et(v,y){if(l.matches)return;let E=p(v,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of y)z(E,S)}function Jt(v,y){if(l.matches)return;let E=e.spec(),S=y.flatMap($=>{let R=e.parts.find(T=>T.id===E.parts[$].part);return Object.entries(R?.movable??{}).map(([T,g])=>({id:`${R.id}:${T}`,label:g}))});if(!S.length)return;let k=p(v,"Positions","Drag these boxes on the preview with Move things, or use the sliders. Positions show on desktop and tablet. On phones, boxes stack in their usual place.");for(let $ of S){let R=E.tokens.positions?.[$.id];k.append(L("p",{class:"tune-sub-head"},$.label));let T=C=>_=>e.change(F=>{let H=F.tokens.positions??={},P=H[$.id]??{x:.5,y:.5};H[$.id]={...P,[C]:_/100}}),g=[];g.push(I(k,"Across",zt(0,100,1,Math.round((R?.x??.5)*100),C=>C===0?"Left":C===100?"Right":`${C}%`,T("x")))),g.push(I(k,"Down",zt(0,100,1,Math.round((R?.y??.5)*100),C=>C===0?"Top":C===100?"Bottom":`${C}%`,T("y"))));let w=L("button",{type:"button",class:"pv-btn tune-fix"},"Put it back");w.disabled=!R;for(let C of g)C.querySelector(".tune-slider").addEventListener("input",()=>w.disabled=!1);w.addEventListener("click",()=>e.change(C=>{delete C.tokens.positions?.[$.id],C.tokens.positions&&!Object.keys(C.tokens.positions).length&&delete C.tokens.positions},!0)),k.append(w)}}function At(v,y,E){let S=e.spec().tokens.typography,k=p(v,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",E);for(let $ of y)I(k,sl[$],m(S.spotFonts?.[$],"Keep the skin's font",R=>e.change(T=>{let g=T.tokens.typography,w={...g.spotFonts??{}};R?w[$]=R:delete w[$],Object.keys(w).length?g.spotFonts=w:delete g.spotFonts})))}function wt(v,y){let E=e.spec().tokens.shape,S=p(v,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let k of y){S.append(L("p",{class:"tune-sub-head"},ll[k]));let $=E.corners?.[k]??{},R=L("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let T of ti){let g=I(S,cl[T],zt(0,dl,1,$[T]??E.radiusPx,w=>`${w}px`,w=>e.change(C=>{let _=C.tokens.shape.corners??={};(_[k]??={})[T]=w})));g.classList.add("tune-corner"),$[T]===void 0&&g.classList.add("tune-unset"),g.querySelector(".tune-slider").addEventListener("input",()=>{g.classList.remove("tune-unset"),R.disabled=!1})}R.disabled=!E.corners?.[k],R.addEventListener("click",()=>e.change(T=>{let g=T.tokens.shape.corners;g&&(delete g[k],Object.keys(g).length||delete T.tokens.shape.corners)},!0)),S.append(R)}}function Dt(v,y,E){let S=e.spec(),k=p(v,y==="small"?"Small pictures":ul[y],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,E),$=S.tokens.avatars?.[y]??{},R=(w,C)=>e.change(_=>{let F=_.tokens.avatars??={},H=F[y]??={};C?H[w]=C:delete H[w],Object.keys(H).length||delete F[y],Object.keys(F).length||delete _.tokens.avatars},!0),T=w=>[{value:"",label:"The layout's own"},...Object.entries(w).map(([C,_])=>({value:C,label:_}))];I(k,"Shape",gt(T(pl),$.shape??"",w=>R("shape",w))),I(k,"Frame",gt(T(hl),$.frame??"",w=>R("frame",w))),I(k,"Frame color",gt(T(ml),$.frameColor??"",w=>R("frameColor",w))),I(k,"Keep in view",gt(T(fl),$.focus??"",w=>R("focus",w)));let g=L("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");g.disabled=!S.tokens.avatars?.[y],g.addEventListener("click",()=>e.change(w=>{w.tokens.avatars&&(delete w.tokens.avatars[y],Object.keys(w.tokens.avatars).length||delete w.tokens.avatars)},!0)),k.append(g)}function Qt(v,y){let E=e.spec(),S=Cl[y];if(!S.parts.includes(E.parts[S.section].part))return;let k=p(v,yl[y],y==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),$=E.tokens.covers?.[y],R=E.tokens.themes[E.tokens.themes.light?"light":"dark"],T=y==="header"?kl:[...wl],g=(w,C=!1)=>e.change(_=>w(_.tokens.covers[y]),C);if(I(k,"Fill",gt([{value:"",label:"The layout's own"},...T.map(w=>({value:w,label:xl[w]}))],$?.fill??"",w=>e.change(C=>{let _=C.tokens.covers??={};if(!w)delete _[y];else{let F=_[y]??{fill:w};F.fill=w,w==="color"&&(F.color??=R.accent),w==="gradient"&&(F.gradient??={from:R.accent,to:R.background,angle:180,shape:"linear",stops:[{color:R.accent,at:0},{color:R.background,at:100}]}),_[y]=F}Object.keys(_).length||delete C.tokens.covers},!0))),!!$){if($.fill==="image"){let w=L("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});w.value=$.image??"";let C="Upload it to your board's File Manager, then paste its address.",_=L("p",{class:"tune-note"},C);w.addEventListener("change",()=>{let F=w.value.trim();if(F&&!/^https:\/\/[^\s"'<>()]+$/.test(F))return void(_.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");_.textContent=C,g(H=>{F?H.image=F:delete H.image},!0)}),I(k,"Picture address",w),k.append(_)}if($.fill==="field"&&k.append(L("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),$.fill==="group"&&k.append(L("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),$.fill==="color"&&I(k,"Color",Po({label:"Cover color",value:$.color??R.accent,palette:bt,onInput:w=>g(C=>C.color=w)})),$.fill==="gradient"&&$.gradient&&Sr(k,$.gradient,(w,C)=>g(_=>w(_.gradient),C),bt),$.fill==="blur"||$.fill==="field"||$.fill==="image"){let w=$.blur??($.fill==="image"?0:24);I(k,"Blur",zt(0,40,1,w,C=>C?`${C}px`:"Sharp",C=>g(_=>_.blur=C)))}}}let Se={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Rt(v,y,E,S="Ornaments"){let k=e.spec().tokens.ornament,$=p(v,S,"");if(k.family==="none"){$.append(L("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let R=k.places??hn(k),T=w=>e.change(C=>{let _=structuredClone(C.tokens.ornament.places??hn(C.tokens.ornament));w(_),C.tokens.ornament.places=_}),g=(w,C,_)=>{let F=L("label",{class:"tune-check"});F.append(Lr(C,_),document.createTextNode(w)),$.append(F)};for(let w of y)g(Se[w],R[w],C=>T(_=>_[w]=C));for(let w of E)g(`Corners on ${ip[w].toLowerCase()}`,R.corners.includes(w),C=>T(_=>{_.corners=C?[...new Set([..._.corners,w])]:_.corners.filter(F=>F!==w)}))}function me(v){let y=e.spec(),E=e.theme(),S=p(v,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),k=y.tokens.themes,$=k.light&&k.dark?"both":k.light?"light":"dark";I(S,"This skin has",gt([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],$,A=>e.change(O=>{let Y=O.tokens.themes;for(let ot of["light","dark"]){let _t=ot==="light"?"dark":"light",qt=A==="both"||A===ot;qt&&!Y[ot]&&(Y[ot]=o[ot]??uc(Y[_t],ot)),!qt&&Y[ot]&&(o[ot]=Y[ot],delete Y[ot])}Y[Y.defaultTheme]||(Y.defaultTheme=Y.light?"light":"dark")},!0))),$==="both"&&(I(S,"First theme",gt([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],k.defaultTheme,A=>e.change(O=>O.tokens.themes.defaultTheme=A))),U(S)),S.append(L("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let R=p(v,`Colors (${E} theme)`,"Switch the view to Light or Dark to edit that theme."),T=y.tokens.themes[E],g=L("div",{class:"tune-colors"});for(let A of[...pc,...hc.filter(O=>T[O])]){let O=op[A],Y=Po({label:he[A],value:T[A],onInput:ot=>e.change(_t=>_t.tokens.themes[E][A]=ot),onOpen:()=>e.showColor?.(e.spec().tokens.themes[E][A],np[A]??"fill"),palette:bt,against:()=>{let ot=O&&e.spec().tokens.themes[E]?.[O];return ot?{label:he[O].toLowerCase(),hex:ot}:void 0}});I(g,he[A],Y)}R.append(g),c=L("div",{class:"tune-warnings","aria-live":"polite"}),R.append(c);let w={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},C={};try{let A=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let O of A.board?.groups??[])Number.isInteger(O.id)&&O.id>0&&O.id<1e3&&(C[String(O.id)]=typeof O.name=="string"?O.name.slice(0,40):"")}catch{}let _=p(v,`Member group colors (${E} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[A,O]of Object.entries(y.tokens.groupColors).sort((Y,ot)=>Number(Y[0])-Number(ot[0]))){let Y=Po({label:`Group ${A}`,value:typeof O=="string"?O:O[E],onInput:kt=>e.change(nt=>{let Lt=nt.tokens.groupColors[A],pt=typeof Lt=="string"?{light:Lt,dark:Lt}:{...Lt};pt[E]=kt,nt.tokens.groupColors[A]=pt}),onOpen:()=>{let kt=e.spec().tokens.groupColors[A];kt&&e.showColor?.(typeof kt=="string"?kt:kt[E],"text")},palette:bt,against:()=>({label:"panels",hex:e.spec().tokens.themes[E].surface})}),ot=C[A]||w[A],_t=I(_,ot?`Group ${A} (${ot})`:`Group ${A}`,Y),qt=L("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${A}`},"Remove");qt.addEventListener("click",()=>e.change(kt=>delete kt.tokens.groupColors[A],!0)),_t.classList.add("tune-gc"),_t.append(qt)}let F=L("div",{class:"tune-row tune-add"}),H=L("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),P=L("button",{type:"button",class:"pv-btn"},"Add a group");P.addEventListener("click",()=>{let A=String(Math.trunc(Number(H.value)));if(!/^[1-9]\d{0,2}$/.test(A)||A in y.tokens.groupColors)return;let O=y.tokens.themes[E].link;e.change(Y=>Y.tokens.groupColors[A]=O,!0)}),F.append(H,P),_.append(F);let yt=Object.keys(C).filter(A=>!(A in y.tokens.groupColors));if(yt.length){let A=L("div",{class:"tune-row tune-add"});A.append(L("span",{class:"tune-note"},"From your brief:"));for(let O of yt){let Y=L("button",{type:"button",class:"pv-btn"},C[O]?`Add ${C[O]} (${O})`:`Add group ${O}`);Y.addEventListener("click",()=>e.change(ot=>ot.tokens.groupColors[O]=y.tokens.themes[E].link,!0)),A.append(Y)}_.append(A)}let ut=p(v,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${E} theme.`),B=un(y);if(I(ut,"Behind the page",gt([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],B,A=>e.change(O=>{let Y=O.tokens.backdrop??={kind:"plain"};if(Y.kind=A,A==="gradient"&&!Y.gradient){let ot=_t=>{let qt=O.tokens.themes[_t]??O.tokens.themes[_t==="light"?"dark":"light"];return{from:qt.background,to:qt.surfaceAlt,angle:180,shape:"linear"}};Y.gradient={light:ot("light"),dark:ot("dark")}}},!0))),B==="photo"||B==="plain"&&y.tokens.backdrop?.kind!=="plain"){let A=L("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});A.value=y.images.background?.startsWith("blob:")?"":y.images.background??"";let O="Upload it to your board's File Manager, then paste its address.",Y=L("p",{class:"tune-note"},O);A.addEventListener("change",()=>{let kt=A.value.trim();if(kt&&!/^https:\/\/[^\s"'<>()]+$/.test(kt)){Y.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}Y.textContent=O,e.change(nt=>{kt?nt.images.background=kt:delete nt.images.background,nt.tokens.backdrop&&(nt.tokens.backdrop.kind="photo")},!0)}),I(ut,"Background photo",A),ut.append(Y);let ot=L("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});ot.addEventListener("change",()=>{let kt=ot.files?.[0];kt&&e.change(nt=>{nt.images.background?.startsWith("blob:")&&URL.revokeObjectURL(nt.images.background),nt.images.background=URL.createObjectURL(kt),nt.tokens.backdrop&&(nt.tokens.backdrop.kind="photo")},!0)});let _t=L("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");_t.append(ot);let qt=L("div",{class:"tune-row"});if(qt.append(_t),ut.append(qt),y.images.background?.startsWith("blob:")&&ut.append(L("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),y.images.background){let kt=y.tokens.backgroundDim[E];I(ut,"Photo brightness",zt(.1,1.5,.05,kt.brightness,pt=>`${Math.round(pt*100)}%`,pt=>e.change(dt=>dt.tokens.backgroundDim[E].brightness=pt))),I(ut,"Photo color",zt(0,2,.05,kt.saturation,pt=>pt===0?"Gray":`${Math.round(pt*100)}%`,pt=>e.change(dt=>dt.tokens.backgroundDim[E].saturation=pt)));let nt=y.tokens.backdrop?.overlay?.[E],Lt=y.tokens.themes[E];if(I(ut,`Over the photo (${E} theme)`,gt([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],nt?nt.gradient?"gradient":"color":"none",pt=>e.change(dt=>{let It=dt.tokens.backdrop??={kind:"photo"},Fe=It.overlay??={};if(pt==="none")delete Fe[E];else{let Ei=Fe[E]??{color:Lt.background,strength:.4};pt==="gradient"?Ei.gradient??={from:Lt.background,to:Lt.text,angle:180,shape:"linear",stops:[{color:Lt.background,at:0},{color:Lt.text,at:100}]}:delete Ei.gradient,Fe[E]=Ei}Object.keys(Fe).length||delete It.overlay},!0))),nt){let pt=(dt,It=!1)=>e.change(Fe=>dt(Fe.tokens.backdrop.overlay[E]),It);nt.gradient?Sr(ut,nt.gradient,(dt,It)=>pt(Fe=>dt(Fe.gradient),It),bt):I(ut,"Overlay color",Po({label:"Overlay color",value:nt.color,palette:bt,onInput:dt=>pt(It=>It.color=dt)})),I(ut,"How strongly it covers the photo",zt(0,1,.05,nt.strength,dt=>`${Math.round(dt*100)}%`,dt=>pt(It=>It.strength=dt)))}}}B==="gradient"&&Sr(ut,y.tokens.backdrop.gradient[E],(A,O)=>e.change(Y=>A(Y.tokens.backdrop.gradient[E]),O),bt);let rt=y.tokens.panelOpacity[E];I(ut,"Cards",zt(0,1,.05,rt.card,A=>`${Math.round(A*100)}% solid`,A=>e.change(O=>O.tokens.panelOpacity[E].card=A))),I(ut,"Large panels",zt(0,1,.05,rt.panel,A=>`${Math.round(A*100)}% solid`,A=>e.change(O=>O.tokens.panelOpacity[E].panel=A))),ut.append(L("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let st=y.tokens.typography,te=p(v,"Fonts and sizes","Each area can also give single spots a font of their own.");I(te,"Headings",m(st.headingFont,!1,A=>e.change(O=>O.tokens.typography.headingFont=A))),I(te,"Body text",m(st.bodyFont,!1,A=>e.change(O=>O.tokens.typography.bodyFont=A))),I(te,"Labels and buttons",m(st.labelFont,!0,A=>e.change(O=>{A?O.tokens.typography.labelFont=A:delete O.tokens.typography.labelFont}))),I(te,"Text size",zt(13,20,.5,st.baseSizePx,A=>`${A}px`,A=>e.change(O=>O.tokens.typography.baseSizePx=A))),I(te,"Step between sizes",zt(1.1,1.4,.01,st.scaleRatio,A=>A.toFixed(2),A=>e.change(O=>O.tokens.typography.scaleRatio=A))),d=L("p",{class:"tune-warn-head",role:"status"}),te.append(d);let se=y.tokens.shape,ae=p(v,"Shape and spacing","Each area can also shape the corners of its own boxes.");I(ae,"Corner roundness",zt(0,32,1,se.radiusPx,A=>`${A}px`,A=>e.change(O=>O.tokens.shape.radiusPx=A))),I(ae,"Border width",zt(0,4,.5,se.borderWidthPx,A=>`${A}px`,A=>e.change(O=>O.tokens.shape.borderWidthPx=A))),I(ae,"Shadows",gt(["none","soft","strong"].map(A=>({value:A,label:wn(A)})),se.shadow,A=>e.change(O=>O.tokens.shape.shadow=A))),I(ae,"Spacing",gt([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],se.density,A=>e.change(O=>O.tokens.shape.density=A)));let Vt=y.tokens.ornament,xt=p(v,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(I(xt,"Style",gt(gr.map(A=>({value:A,label:A==="deco"?"Art Deco":wn(A)})),Vt.family,A=>e.change(O=>{O.tokens.ornament.family=A,A!=="none"&&O.tokens.ornament.amount<=0&&!O.tokens.ornament.places&&(O.tokens.ornament.amount=.3)},!0))),Vt.family!=="none"){I(xt,"Detail",zt(0,1,.05,Vt.ornate??.5,Y=>Y<.34?"Plain":Y<.67?"Medium":"Ornate",Y=>e.change(ot=>ot.tokens.ornament.ornate=Y)));let A=L("button",{type:"button",class:"pv-btn"},"Try another design");A.addEventListener("click",()=>e.change(Y=>Y.tokens.ornament.seed=(Y.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let O=L("div",{class:"tune-row"});O.append(A),xt.append(O)}Rt(v,["headings","marks"],[],"Ornaments on every heading"),$i(v),Rc(v)}function $i(v){let y=Object.entries(e.fieldRoles?.()??{}).filter(([g])=>!g.startsWith("field_"));if(!y.length)return;let E=e.spec(),S=oc(),k=p(v,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),$=(g,w)=>e.change(C=>{w?C.fields[g]=w:delete C.fields[g]},!0);if(S.length){let g=L("button",{type:"button",class:"pv-btn"},"Match my fields by name"),w=L("p",{class:"tune-note",role:"status"});g.addEventListener("click",()=>{let _=ec(Object.fromEntries(y),S);e.change(F=>{for(let[H]of y)delete F.fields[H];Object.assign(F.fields,_)},!0),w.textContent=`Matched ${Object.keys(_).length} of ${y.length} spots. Check each one below.`});let C=L("div",{class:"tune-row"});C.append(g),k.append(C,w)}else{let g=L("p",{class:"tune-note"}),w=L("a",{href:"/skin-builder/brief/"},"your brief");g.append("List your board's fields in ",w," to pick them by name. Or type each field's number from your Admin CP."),k.append(g)}for(let[g,w]of y){let C=E.fields[g],_;if(S.length){let H=[{value:"",label:"Not on my board"},...S.map(P=>({value:String(P.id),label:P.name?`Field ${P.id}: ${P.name}`:`Field ${P.id}`}))];C&&!S.some(P=>P.id===C)&&H.push({value:String(C),label:`Field ${C}`}),_=gt(H,C?String(C):"",P=>$(g,P?Number(P):null))}else{let H=L("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});H.value=C?String(C):"",H.addEventListener("change",()=>{let P=Math.trunc(Number(H.value));$(g,H.value.trim()&&P>=1&&P<=999?P:null)}),_=H}let F=I(k,mi(w.label),_);w.label!==mi(w.label)&&(F.title=w.label)}let R=L("button",{type:"button",class:"pv-btn"},"Download field sheet");R.addEventListener("click",()=>{let g=e.spec(),w=ic(g.skinName,nc(e.fieldRoles?.()??{},g.fields)),C=L("a",{href:URL.createObjectURL(new Blob([w],{type:"text/html"})),download:`${g.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),1e3)});let T=L("div",{class:"tune-row"});T.append(R),k.append(T)}function Rc(v){let y=e.spec().tokens.buttons??{},E=p(v,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(k,$,R=!1)=>e.change(T=>{let g=T.tokens.buttons??={},w=g[k]??{show:"words"};$(w),w.show==="words"&&!w.words&&!w.emoji?delete g[k]:g[k]=w,Object.keys(g).length||delete T.tokens.buttons},R);for(let[k,$]of[["large","Topic and forum buttons"],["small","Post buttons"]]){E.append(L("p",{class:"tune-subhead"},$));for(let R of ei.filter(T=>lo[T].size===k)){let T=y[R],g=lo[R].label;I(E,g,gt(Object.keys(ur).map(C=>({value:C,label:ur[C]})),T?.show??"words",C=>S(R,_=>_.show=C,!0)));let w=T?.show??"words";if(w!=="emoji"){let C=L("input",{type:"text",maxlength:String(bl),placeholder:g});C.value=T?.words??"",C.addEventListener("change",()=>{let _=C.value.trim().replace(/[<>]/g,"");C.value=_,S(R,F=>{_&&_!==g?F.words=_:delete F.words})}),I(E,"Words",C).classList.add("tune-sub")}if(w!=="words"){let C=L("p",{class:"tune-note"}),_=L("input",{type:"text",maxlength:"12",spellcheck:"false"});_.value=T?.emoji??"",_.addEventListener("change",()=>{let H=_.value.trim();if(H&&!oi(H)){C.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}C.textContent=H?"":"Add an emoji. Until then the button shows its words.",S(R,P=>{H?P.emoji=H:delete P.emoji})}),T?.emoji||(C.textContent="Add an emoji. Until then the button shows its words.");let F=I(E,"Emoji",_);F.classList.add("tune-sub"),C.id=`${_.id}-note`,_.setAttribute("aria-describedby",C.id),F.after(C)}}}}function _c(v){let y=e.spec(),E=p(v,"Board name","Your own words."),S=L("input",{type:"text",maxlength:"80"});S.value=y.board.name,S.addEventListener("input",()=>e.change($=>$.board.name=S.value.trim()||"Your Board")),I(E,"Name",S);let k=L("input",{type:"text",maxlength:"160"});k.value=y.board.tagline,k.addEventListener("input",()=>e.change($=>$.board.tagline=k.value.trim())),I(E,"Tagline",k),Et(v,["header","navigation"]),Jt(v,["header","navigation"]),At(v,["board","nav"]),wt(v,["header","navigation"]),Qt(v,"header"),Rt(v,["header"],[])}function Oc(v){let y=e.spec().tokens.forumImages;Et(v,["index","boardStats"]),At(v,["category","forum"],"forum titles on the Topic list too");let E=p(v,"Forum images","Admins paste an image into each forum's description.");I(E,"Style",gt([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],y.style,S=>e.change(k=>k.tokens.forumImages.style=S))),I(E,"Shape",gt([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],y.shape,S=>e.change(k=>k.tokens.forumImages.shape=S))),I(E,"Where it sits",gt([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],y.place??"auto",S=>e.change(k=>k.tokens.forumImages.place=S))),I(E,"Keep in view",gt(["top","center","bottom"].map(S=>({value:S,label:wn(S)})),y.focus,S=>e.change(k=>k.tokens.forumImages.focus=S))),wt(v,["category","forum","stats"]),Dt(v,"small","Header and menu, Topic list, Posts"),Rt(v,[],["forums","stats"])}function Fc(v){Et(v,["topicList"]),At(v,["topic"]),wt(v,["topic"]),Rt(v,[],["topics"])}function Pc(v){Et(v,["postRow"]),At(v,["postname","posttext"]),wt(v,["post","miniprofile"]),Dt(v,"post"),Qt(v,"post"),Rt(v,["posts"],["posts"])}function Ic(v){Et(v,["profile"]),At(v,["profilename"]),wt(v,["profile"]),Dt(v,"profile"),Qt(v,"profile"),Rt(v,[],["profile"])}function Bc(v){Et(v,["memberList"]),At(v,["membername"]),wt(v,["member"]),Dt(v,"member"),Rt(v,[],["members"])}let Fr={skin:me,header:_c,index:Oc,topics:Fc,posts:Pc,profile:Ic,members:Bc};function kn(){let v=t.scrollTop,y=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let E=()=>{t.scrollTop=v,Math.abs(window.scrollY-y)>1&&window.scrollTo(window.scrollX,y)};requestAnimationFrame(()=>{E(),requestAnimationFrame(()=>{E(),t.style.minHeight=""})}),t.textContent="",c=null,d=null;let S=L("div",{class:"tune-head"});S.append(L("h2",{},"Fine-tune"));let k=L("button",{type:"button",class:"pv-btn"},"Undo all changes");if(k.addEventListener("click",()=>e.reset()),S.append(k),t.append(S),l.matches&&t.append(L("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),a.matches){let $=Zt("wa-tab-group",{class:"tune-tabs",active:i,"aria-label":"Areas of the skin"}),R=L("div");for(let[T,g]of Object.entries(kr)){$.append(Zt("wa-tab",{slot:"nav",panel:T},g));let w=Zt("wa-tab-panel",{name:T});T===i&&(R=L("div",{class:"tune-area",id:"tune-area"}),w.append(R)),$.append(w)}$.addEventListener("wa-tab-show",T=>{let g=T.detail?.name;!g||g===i||!(g in kr)||(i=g,Pr(g),setTimeout(()=>{kn(),t.querySelector(`wa-tab[panel="${g}"]`)?.focus()}))}),t.append($),Fr[i](R),s.add(i)}else for(let[$,R]of Object.entries(kr)){let T=yi("tune-area-fold",R,r.has($),C=>{C?(r.add($),Pr($)):r.delete($)});T.setAttribute("appearance","outlined");let g=L("div",{class:"tune-area"});T.append(g),t.append(T);let w=i;i=$,Fr[$](g),s.add($),i=w}b()}function Pr(v){let y=ep[v];y&&e.showPage?.(y)}return{refresh:b,redraw:kn}}var lp="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",cp=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(lp)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,Er=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});'+hp+up+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,dp="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",up=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(dp)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,pp="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",hp=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(pp)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,mp="<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>",fp='(function(){var drag=null;function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',gp="<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>",bp='(function(){var drag=null,over=null;function id(el){return el.getAttribute("data-mw-piece")}function spot(v){return v.slice(0,v.indexOf("."))}function send(m){parent.postMessage({mwPiece:m},"*")}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)?t:null}document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";if(ts)send({id:id(d.el),toSlot:ts});else if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',vp="<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}</style>",wp='(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="\u283F";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);function id(el){return el.getAttribute("data-mw-piece")}function sec(v){return v.slice(0,v.indexOf("."))}function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";return}el.classList.add("mw-pv-hover");var r=el.getBoundingClientRect();g.style.left=Math.max(2,r.left+2)+"px";g.style.top=Math.max(2,r.top+2)+"px";g.style.display="block";}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))?t:null}document.addEventListener("pointermove",function(e){if(drag){drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;return}if(e.target===g)return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);document.addEventListener("scroll",function(){if(!drag)show(null)},true);g.addEventListener("pointerdown",function(e){if(!cur)return;e.preventDefault();drag={el:cur,sx:e.clientX,sy:e.clientY};g.setPointerCapture(e.pointerId);cur.style.pointerEvents="none";cur.style.zIndex="50";cur.style.opacity=".75";g.style.display="none";mwTrayShow(id(cur));});g.addEventListener("pointermove",function(e){if(!drag)return;mwTrayAt(e.clientX,e.clientY);drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;});g.addEventListener("pointerup",function(e){if(!drag)return;var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else show(null);});})();',fc=t=>`var mwSlots=${JSON.stringify(t).replace(/</g,"\\u003c")};function mwTrayShow(pid){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),list=mwSlots.filter(function(s){return s.id.split(".")[0]===sec&&s.id!==own});if(!list.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("Drop into an empty spot:"));list.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();}function mwTrayAt(x,y){var t=document.getElementById("mw-pv-tray");if(!t)return null;var hit=null;t.querySelectorAll("[data-mw-to-slot]").forEach(function(b){var r=b.getBoundingClientRect(),on=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"#2f6fd0":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`;function gc(t,e,o="",n=[]){let i=o==="move",r=cp+(i?mp+gp:o==="handles"?vp:""),s=i?Er(e).replace("<\/script>",`${fc(n)}${bp}${fp}<\/script>`):o==="handles"?Er(e).replace("<\/script>",`${fc(n)}${wp}<\/script>`):Er(e);return t.replace("</head>",`${r}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${s}</body>`)}async function yn(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function bc(){try{return!!(await yn("/api/me")).user}catch{return!1}}var vc=()=>yn("/api/skins"),wc=t=>yn(`/api/skins/${encodeURIComponent(t)}`),yc=(t,e,o)=>yn("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Cc(e)})}),xc=t=>yn(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Ar(t){return!!t.images.background?.startsWith("blob:")}function Cc(t){if(!Ar(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Tr="musewith-preview-draft";function kc(){try{let t=JSON.parse(localStorage.getItem(Tr)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function xi(t){try{localStorage.setItem(Tr,JSON.stringify({...t,spec:Cc(t.spec)}))}catch{}}function Ci(){try{localStorage.removeItem(Tr)}catch{}}var xn=matchMedia($r),yp="/skin-builder/preview/pack/",Mr=new Map;function Io(t){return Mr.has(t)||Mr.set(t,fetch(yp+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Mr.get(t)}var N={spec:"",page:"index",theme:"light",width:"desktop",zoom:!1,scroll:null,move:!1},qe=new Map,Li=[],et=t=>document.getElementById(t),Oe=()=>(qe.has(N.spec)||qe.set(N.spec,structuredClone((Li.find(t=>t.id===N.spec)??Li[0]).spec)),qe.get(N.spec));addEventListener("message",t=>{let e=et("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(N.scroll=t.data.mwScroll);let o=t.data?.mwMove;if(o&&typeof o.id=="string"&&typeof o.x=="number"&&typeof o.y=="number"){let r=Oe();(r.tokens.positions??={})[o.id]={x:Math.min(1,Math.max(0,o.x)),y:Math.min(1,Math.max(0,o.y))},_r?.(),re()}let n=t.data?.mwPiece;if(n&&typeof n.id=="string"&&(xp(n)&&_r?.(),re()),typeof t.data?.mwFound=="number"&&We){let r=t.data.mwFound===0?We.pages.shift():void 0;r?(N.page=r,N.scroll=null,re()):We=null}let i=t.data?.mwGo;(i==="index"||i==="forum"||i==="topic"||i==="profile"||i==="members")&&(N.page=i,N.scroll=null,re())});var it={id:"",spec:null,list:[],max:25,member:!1},Le=t=>et("pv-save-status").textContent=t,Lc;function fo(){clearTimeout(Lc),Lc=setTimeout(()=>xi({base:N.spec,...it.id?{savedId:it.id}:{},name:et("pv-name").value,spec:Oe()}),400)}function Si(){if(et("pv-login").hidden=it.member,et("pv-save-tools").hidden=!it.member,!it.member)return;et("pv-save").textContent=it.id?"Save changes":"Save",et("pv-save-new").hidden=!it.id,et("pv-delete").hidden=!it.id;let t=et("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:it.list.length?`Your saved skins (${it.list.length} of ${it.max})`:"No saved skins yet"}),...it.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=it.id,t.disabled=!it.list.length}async function zr(){let t=await vc();it.list=t.skins,it.max=t.max}function Rr(t){for(let e of Kt){let o=t.parts[e],n=Cn.find(i=>i.id===o.part)?.slots??{};for(let i of["slots","layout","pieces"]){let r=o[i];if(r){for(let s of Object.keys(r))s in n||delete r[s];Object.keys(r).length||delete o[i]}}}return t}async function Sc(t,e){Le("Opening\u2026");try{let o=await wc(t);it.id=o.id,it.spec=structuredClone(o.spec),qe.set(N.spec,Rr(o.spec)),et("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Ci(),Le(`Opened ${o.name}.`)}catch(o){Le(o.message)}Si(),e(),re()}async function $c(t){let e=et("pv-name"),o=e.value.trim()||Oe().board.name;e.value=o;let n=Oe();Le("Saving\u2026");try{let i=await yc(o,n,t?void 0:it.id||void 0);it.id=i.id,it.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(i.id)}`),await zr(),Ci(),Le(`Saved ${i.name}.${Ar(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(i){Le(i.message)}Si()}var We=null;function Ec(){We&&et("pv-frame").contentWindow?.postMessage({mwFind:{hex:We.hex,kind:We.kind}},"*")}var _r,Cn=[];function xp(t){let[e,o,n]=t.id.split("."),i=Oe();if(!e||!o||!Kt.includes(e))return!1;let r=i.parts[e],s=Cn.find(h=>h.id===r.part)?.slots?.[o]?.default;if(!s)return!1;let a=r.slots?.[o]??s,l=_e(a,r.layout?.[o]),c=mn(l,Number(n));if(!c)return!1;let d=h=>{let p=Cn.find(M=>M.id===r.part)?.slots?.[h],m=l[c[0]].items[c[1]].entry,x=typeof m=="string"?m:m.kind;if(!p||!p.kinds.includes(x))return null;let b=r.slots?.[h]??p.default;return typeof m=="string"&&b.some(M=>M===x)?null:p};if(typeof t.toSlot=="string"){let[h,p]=t.toSlot.split("."),m=h===e&&p&&p!==o?d(p):null;return m?(fn(r,o,s,Number(n),p,m.default),fo(),!0):!1}if(typeof t.to=="string"&&["before","after","above","below"].includes(t.where)){let[h,p,m]=t.to.split(".");if(h===e&&p&&p!==o){let b=d(p);return b?(fn(r,o,s,Number(n),p,b.default,{index:Number(m),where:t.where}),fo(),!0):!1}let x=h===e&&p===o?mn(l,Number(m)):null;if(!x)return!1;l=Fl(l,c[0],c[1],x[0],x[1],t.where)}else if(t.move==="up"||t.move==="down"||t.move==="left"||t.move==="right")l=uo(l,c[0],c[1],t.move);else if(typeof t.dx=="number"&&typeof t.dy=="number"){let h=l[c[0]].items[c[1]],p=h.nudge??[0,0];h.nudge=[Math.max(-ie,Math.min(ie,Math.round(p[0]+t.dx))),Math.max(-ie,Math.min(ie,Math.round(p[1]+t.dy)))]}else return!1;return Ro(r,o,l,s),fo(),!0}var Ac=0,Or={},zc=null;async function re(){let t=++Ac,e=et("pv-status");e.textContent="Loading\u2026";try{let o=Oe(),[n,i]=await Promise.all([Io("base.json"),Io(`pages/${N.page}.json`)]),r=Object.values(o.parts).map(z=>z.part),s={};if(await Promise.all(r.map(async z=>s[z]=await Io(`parts/${z}.json`))),t!==Ac)return;let a={};for(let z of Kt){let D=s[o.parts[z].part];Object.assign(a,ql(D.manifest,o.parts[z],q=>D.blocks[q]?.fields))}Wl(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(Or)&&(Or=a,zc?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;N.theme==="dark"&&!d&&(N.theme="light"),N.theme==="light"&&!c&&(N.theme="dark");for(let z of document.querySelectorAll("[data-theme-pick]")){let D=z.dataset.themePick;z.hidden=D==="dark"?!d:!c}let h=N.move&&N.width!=="phone",p=!h&&N.width!=="phone"&&!xn.matches,{html:m}=Gl(o,{base:n,page:i,parts:s},N.page,{theme:N.theme,markPieces:h||p}),x=et("pv-frame"),b=[];if(h||p)for(let z of Kt){let D=o.parts[z];for(let[q,W]of Object.entries(Cn.find(bt=>bt.id===D.part)?.slots??{}))(D.slots?.[q]??W.default).length||b.push({id:`${z}.${q}`,label:W.label})}x.srcdoc=gc(tc(Ql(m).html),N.scroll,h?"move":p?"handles":"",b);let M=et("pv-move-note");M.hidden=!N.move,M.textContent=N.width==="phone"?"Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place.":m.includes("data-mw-move")||m.includes("data-mw-piece")?"Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too.":"Nothing on this page can move yet. Try the Hero image header on the Index.",ki(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===N.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===N.theme));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===N.width));et("pv-move").setAttribute("aria-pressed",String(N.move))}var Tc={desktop:1280,tablet:768,phone:375};function ki(){let t=et("pv-fit"),e=et("pv-frame"),o=et("pv-zoom"),n=t.parentElement,i=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),r=Math.max(200,n.clientWidth-i),s=N.width==="desktop"?Math.max(r,Tc.desktop):Tc[N.width],a=r<s,l=a&&!N.zoom?r/s:1,c=Math.round(innerHeight*(xn.matches?.42:.8));e.style.width=`${s}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(r,s*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&N.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(N.zoom)),o.textContent=N.zoom?"Fit to screen":"Zoom in"}var Mc,Cp=()=>{clearTimeout(Mc),Mc=setTimeout(()=>{re()},180)};async function kp(){let[t,e,o]=await Promise.all([Io("specs.json"),Io("parts.json"),Io("fonts.json")]);Cn=e,Li=t,et("pv-frame").addEventListener("load",Ec);let n=et("pv-spec");for(let c of t)n.append(Object.assign(document.createElement("option"),{value:c.id,textContent:c.name}));t.length===1&&(n.hidden=!0,n.previousElementSibling?.removeAttribute("for"),Object.assign(et("pv-base"),{hidden:!1,textContent:t[0].name})),N.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(N.theme="dark");let i=mc(et("pv-tune"),{parts:e,fonts:o.groups,spec:Oe,theme:()=>{let c=Oe().tokens.themes;return c[N.theme]||(N.theme=c.light?"light":"dark"),N.theme},change(c,d){We=null,c(Oe()),d?i.redraw():i.refresh(),Cp(),fo()},fieldRoles:()=>Or,showColor(c,d){We={hex:c,kind:d,pages:["index","topic","profile","forum","members"].filter(h=>h!==N.page)},Ec()},showPage(c){N.page!==c&&(N.page=c,N.scroll=null,re())},reset(){it.spec?qe.set(N.spec,structuredClone(it.spec)):qe.delete(N.spec),Ci(),i.redraw(),re()}});zc=()=>i.redraw(),_r=()=>{i.redraw(),fo()};let r=()=>i.redraw();it.member=await bc();let s=new URLSearchParams(location.search).get("skin"),a=kc();if(it.member){await zr().catch(()=>{});let c=s??a?.savedId;c&&it.list.some(d=>d.id===c)&&(await Sc(c,r),a&&a.savedId===c&&(qe.set(N.spec,Rr(a.spec)),et("pv-name").value=a.name,xi(a),Le("Your unsaved changes are back. Press Save changes to keep them.")))}!it.id&&a&&!a.savedId&&Li.some(c=>c.id===a.base)&&(N.spec=a.base,n.value=a.base,qe.set(N.spec,Rr(a.spec)),et("pv-name").value=a.name,xi(a),Le(it.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Si(),et("pv-name").addEventListener("input",fo),et("pv-save").addEventListener("click",()=>{$c(!1)}),et("pv-save-new").addEventListener("click",()=>{$c(!0)}),et("pv-saved").addEventListener("change",c=>{let d=c.target.value;d&&Sc(d,r)}),et("pv-delete").addEventListener("click",async()=>{let c=et("pv-name").value||"this skin";if(!(!it.id||!confirm(`Delete ${c}? This can't be undone.`))){try{await xc(it.id),it.id="",it.spec=null,history.replaceState(null,"",location.pathname),await zr(),fo(),Le(`Deleted ${c}. What's on screen stays until you leave or press Undo all changes.`)}catch(d){Le(d.message)}Si()}}),et("pv-zoom").addEventListener("click",()=>{N.zoom=!N.zoom,ki()}),new ResizeObserver(()=>ki()).observe(et("pv-fit").parentElement);let l=()=>{et("pv-move").closest(".pv-row").hidden=xn.matches,xn.matches&&N.move&&(N.move=!1,re()),ki()};xn.addEventListener("change",l),l(),et("pv-move").addEventListener("click",()=>{N.move=!N.move,re()}),n.addEventListener("change",()=>{N.spec=n.value,N.scroll=null,i.redraw(),re()}),document.addEventListener("click",c=>{let d=c.target.closest(".pv-tools button");if(d){if(d.dataset.page)N.page=d.dataset.page,N.scroll=null;else if(d.dataset.themePick)N.theme=d.dataset.themePick;else if(d.dataset.width)N.width=d.dataset.width,N.zoom=!1;else return;i.redraw(),re()}}),await re(),i.redraw()}kp();})();
