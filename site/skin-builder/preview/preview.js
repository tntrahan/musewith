"use strict";(()=>{function yr(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)throw new Error(`Not a 6-digit hex color: ${e}`);return{r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)}}function sn(e){let t=e/255;return t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function Hi(e){let{r:t,g:o,b:n}=yr(e);return .2126*sn(t)+.7152*sn(o)+.0722*sn(n)}function Be(e,t){let o=Hi(e),n=Hi(t),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function an(e){let{r:t,g:o,b:n}=yr(e),r=sn(t),i=sn(o),s=sn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=b=>b>.008856?Math.cbrt(b):7.787*b+16/116,u=d(a),p=d(l),h=d(c);return{l:116*p-16,a:500*(u-p),b:200*(p-h)}}function wa({r:e,g:t,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(e)}${n(t)}${n(o)}`}function ho(e,t,o){let n=yr(e),r=yr(t);return wa({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function ln(e,t,o=4.5){let r=t.every(i=>Hi(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=ho(e,r,i/100);if(t.every(a=>Be(s,a)>=o))return s}return r}function Eo(e,t,o,n=4.5){for(let r=0;r<=100;r++){let i=ho(e,o,r/100);if(t.every(s=>Be(i,s)>=n))return i}return null}function xr(e){let t=(e.l+16)/116,o=t+e.a/500,n=t-e.b/200,r=p=>p**3>.008856?p**3:(p-16/116)/7.787,i=r(o)*.95047,s=r(t),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,u]=l.map(p=>{let h=Math.max(0,Math.min(1,p));return 255*(h<=.0031308?12.92*h:1.055*h**(1/2.4)-.055)});return wa({r:c,g:d,b:u})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var va=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var kr=globalThis,Sr=kr.ShadowRoot&&(kr.ShadyCSS===void 0||kr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Vi=Symbol(),xa=new WeakMap,On=class{constructor(t,o,n){if(this._$cssResult$=!0,n!==Vi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(Sr&&t===void 0){let n=o!==void 0&&o.length===1;n&&(t=xa.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&xa.set(o,t))}return t}toString(){return this.cssText}},ka=e=>new On(typeof e=="string"?e:e+"",void 0,Vi),oe=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+e[i+1],e[0]);return new On(o,e,Vi)},Sa=(e,t)=>{if(Sr)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let n=document.createElement("style"),r=kr.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,e.appendChild(n)}},ji=Sr?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let n of t.cssRules)o+=n.cssText;return ka(o)})(e):e;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:Ou,defineProperty:Pu,getOwnPropertyDescriptor:zu,getOwnPropertyNames:Iu,getOwnPropertySymbols:Fu,getPrototypeOf:Bu}=Object,Cr=globalThis,Ca=Cr.trustedTypes,Du=Ca?Ca.emptyScript:"",Nu=Cr.reactiveElementPolyfillSupport,Pn=(e,t)=>e,zn={toAttribute(e,t){switch(t){case Boolean:e=e?Du:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Lr=(e,t)=>!Ou(e,t),La={attribute:!0,type:String,converter:zn,reflect:!1,useDefault:!1,hasChanged:Lr};Symbol.metadata??=Symbol("metadata"),Cr.litPropertyMetadata??=new WeakMap;var Jt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=La){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(t,n,o);r!==void 0&&Pu(this.prototype,t,r)}}static getPropertyDescriptor(t,o,n){let{get:r,set:i}=zu(this.prototype,t)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??La}static _$Ei(){if(this.hasOwnProperty(Pn("elementProperties")))return;let t=Bu(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Pn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Pn("properties"))){let o=this.properties,n=[...Iu(o),...Fu(o)];for(let r of n)this.createProperty(r,o[r])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let n=new Set(t.flat(1/0).reverse());for(let r of n)o.unshift(ji(r))}else t!==void 0&&o.push(ji(t));return o}static _$Eu(t,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Sa(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,n){this._$AK(t,n)}_$ET(t,o){let n=this.constructor.elementProperties.get(t),r=this.constructor._$Eu(t,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:zn).toAttribute(o,n.type);this._$Em=t,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(t,o){let n=this.constructor,r=n._$Eh.get(t);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:zn;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(t,o,n,r=!1,i){if(t!==void 0){let s=this.constructor;if(r===!1&&(i=this[t]),n??=s.getPropertyOptions(t),!((n.hasChanged??Lr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(s._$Eu(t,n))))return;this.C(t,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,s??o??this[t]),i!==!0||s!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(o=void 0),this._$AL.set(t,o)),r===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw t=!1,this._$EM(),n}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};Jt.elementStyles=[],Jt.shadowRootOptions={mode:"open"},Jt[Pn("elementProperties")]=new Map,Jt[Pn("finalized")]=new Map,Nu?.({ReactiveElement:Jt}),(Cr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ui=globalThis,Ea=e=>e,Er=Ui.trustedTypes,$a=Er?Er.createPolicy("lit-html",{createHTML:e=>e}):void 0,qi="$lit$",Qt=`lit$${Math.random().toFixed(9).slice(2)}$`,Gi="?"+Qt,Hu=`<${Gi}>`,Mo=document,Fn=()=>Mo.createComment(""),Bn=e=>e===null||typeof e!="object"&&typeof e!="function",Ki=Array.isArray,Oa=e=>Ki(e)||typeof e?.[Symbol.iterator]=="function",Wi=`[ 	
\f\r]`,In=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Aa=/-->/g,Ma=/>/g,$o=RegExp(`>|${Wi}(?:([^\\s"'>=/]+)(${Wi}*=${Wi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ta=/'/g,Ra=/"/g,Pa=/^(?:script|style|textarea|title)$/i,Zi=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),J=Zi(1),za=Zi(2),Ia=Zi(3),Ue=Symbol.for("lit-noChange"),Le=Symbol.for("lit-nothing"),_a=new WeakMap,Ao=Mo.createTreeWalker(Mo,129);function Fa(e,t){if(!Ki(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return $a!==void 0?$a.createHTML(t):t}var Ba=(e,t)=>{let o=e.length-1,n=[],r,i=t===2?"<svg>":t===3?"<math>":"",s=In;for(let a=0;a<o;a++){let l=e[a],c,d,u=-1,p=0;for(;p<l.length&&(s.lastIndex=p,d=s.exec(l),d!==null);)p=s.lastIndex,s===In?d[1]==="!--"?s=Aa:d[1]!==void 0?s=Ma:d[2]!==void 0?(Pa.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=$o):d[3]!==void 0&&(s=$o):s===$o?d[0]===">"?(s=r??In,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?$o:d[3]==='"'?Ra:Ta):s===Ra||s===Ta?s=$o:s===Aa||s===Ma?s=In:(s=$o,r=void 0);let h=s===$o&&e[a+1].startsWith("/>")?" ":"";i+=s===In?l+Hu:u>=0?(n.push(c),l.slice(0,u)+qi+l.slice(u)+Qt+h):l+Qt+(u===-2?a:h)}return[Fa(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Dn=class e{constructor({strings:t,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=t.length-1,l=this.parts,[c,d]=Ba(t,o);if(this.el=e.createElement(c,n),Ao.currentNode=this.el.content,o===2||o===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=Ao.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(qi)){let p=d[s++],h=r.getAttribute(u).split(Qt),b=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:b[2],strings:h,ctor:b[1]==="."?Ar:b[1]==="?"?Mr:b[1]==="@"?Tr:Ro}),r.removeAttribute(u)}else u.startsWith(Qt)&&(l.push({type:6,index:i}),r.removeAttribute(u));if(Pa.test(r.tagName)){let u=r.textContent.split(Qt),p=u.length-1;if(p>0){r.textContent=Er?Er.emptyScript:"";for(let h=0;h<p;h++)r.append(u[h],Fn()),Ao.nextNode(),l.push({type:2,index:++i});r.append(u[p],Fn())}}}else if(r.nodeType===8)if(r.data===Gi)l.push({type:2,index:i});else{let u=-1;for(;(u=r.data.indexOf(Qt,u+1))!==-1;)l.push({type:7,index:i}),u+=Qt.length-1}i++}}static createElement(t,o){let n=Mo.createElement("template");return n.innerHTML=t,n}};function To(e,t,o=e,n){if(t===Ue)return t;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=Bn(t)?void 0:t._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(e),r._$AT(e,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(t=To(e,r._$AS(e,t.values),r,n)),t}var $r=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:n}=this._$AD,r=(t?.creationScope??Mo).importNode(o,!0);Ao.currentNode=r;let i=Ao.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new cn(i,i.nextSibling,this,t):l.type===1?c=new l.ctor(i,l.name,l.strings,this,t):l.type===6&&(c=new Rr(i,this,t)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=Ao.nextNode(),s++)}return Ao.currentNode=Mo,r}p(t){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,o),o+=n.strings.length-2):n._$AI(t[o])),o++}},cn=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,n,r){this.type=2,this._$AH=Le,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=To(this,t,o),Bn(t)?t===Le||t==null||t===""?(this._$AH!==Le&&this._$AR(),this._$AH=Le):t!==this._$AH&&t!==Ue&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Oa(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Le&&Bn(this._$AH)?this._$AA.nextSibling.data=t:this.T(Mo.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:n}=t,r=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Dn.createElement(Fa(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new $r(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(t){let o=_a.get(t.strings);return o===void 0&&_a.set(t.strings,o=new Dn(t)),o}k(t){Ki(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of t)r===o.length?o.push(n=new e(this.O(Fn()),this.O(Fn()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let n=Ea(t).nextSibling;Ea(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ro=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,n,r,i){this.type=1,this._$AH=Le,this._$AN=void 0,this.element=t,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Le}_$AI(t,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)t=To(this,t,o,0),s=!Bn(t)||t!==this._$AH&&t!==Ue,s&&(this._$AH=t);else{let a=t,l,c;for(t=i[0],l=0;l<i.length-1;l++)c=To(this,a[n+l],o,l),c===Ue&&(c=this._$AH[l]),s||=!Bn(c)||c!==this._$AH[l],c===Le?t=Le:t!==Le&&(t+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(t)}j(t){t===Le?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},Ar=class extends Ro{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Le?void 0:t}},Mr=class extends Ro{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Le)}},Tr=class extends Ro{constructor(t,o,n,r,i){super(t,o,n,r,i),this.type=5}_$AI(t,o=this){if((t=To(this,t,o,0)??Le)===Ue)return;let n=this._$AH,r=t===Le&&n!==Le||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,i=t!==Le&&(n===Le||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Rr=class{constructor(t,o,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){To(this,t)}},Da={M:qi,P:Qt,A:Gi,C:1,L:Ba,R:$r,D:Oa,V:To,I:cn,H:Ro,N:Mr,U:Tr,B:Ar,F:Rr},Vu=Ui.litHtmlPolyfillSupport;Vu?.(Dn,cn),(Ui.litHtmlVersions??=[]).push("3.3.3");var Na=(e,t,o)=>{let n=o?.renderBefore??t,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new cn(t.insertBefore(Fn(),i),i,void 0,o??{})}return r._$AI(e),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Xi=globalThis,mo=class extends Jt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Na(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ue}};mo._$litElement$=!0,mo.finalized=!0,Xi.litElementHydrateSupport?.({LitElement:mo});var ju=Xi.litElementPolyfillSupport;ju?.({LitElement:mo});(Xi.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ha=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wu(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function _o(e,t,o="vertical",n="smooth"){let r=Wu(e,t),i=r.top+t.scrollTop,s=r.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,c=t.scrollTop,d=t.scrollTop+t.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?t.scrollTo({left:s,behavior:n}):s+e.clientWidth>l&&t.scrollTo({left:s-t.offsetWidth+e.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?t.scrollTo({top:i,behavior:n}):i+e.clientHeight>d&&t.scrollTo({top:i-t.offsetHeight+e.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ne(e,t){let o={waitUntilFirstUpdate:!1,...t};return(n,r)=>{let{update:i}=n,s=Array.isArray(e)?e:[e];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),u=this[c];d!==u&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,u)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu=Object.defineProperty,qu=Object.getOwnPropertyDescriptor,Va=e=>{throw TypeError(e)},m=(e,t,o,n)=>{for(var r=n>1?void 0:n?qu(t,o):t,i=e.length-1,s;i>=0;i--)(s=e[i])&&(r=(n?s(t,o,r):s(r))||r);return n&&r&&Uu(t,o,r),r},ja=(e,t,o)=>t.has(e)||Va("Cannot "+o),Wa=(e,t,o)=>(ja(e,t,"read from private field"),o?o.call(e):t.get(e)),Ua=(e,t,o)=>t.has(e)?Va("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),qa=(e,t,o,n)=>(ja(e,t,"write to private field"),n?n.call(e,o):t.set(e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ve=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Gu={attribute:!0,type:String,converter:zn,reflect:!1,hasChanged:Lr},Ku=(e=Gu,t,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),n==="accessor"){let{name:s}=o;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,l,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];t.call(this,a),this.requestUpdate(s,l,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function y(e){return(t,o)=>typeof o=="object"?Ku(e,t,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(e,t,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function _e(e){return y({...e,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Oo=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function te(e,t){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return Oo(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Oo(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zu=oe`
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
`,Xu=/;\s+$/;function Yu(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function Ga(e){let{property:t,value:o,element:n}=e;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Xu)||(r+=";"),r+=" ");let i=`${t}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var _r,Ee=class extends mo{constructor(){super(),Ua(this,_r,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Zu,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Wa(this,_r)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),qa(this,_r,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=Ga({property:Yu(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=Ga({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};_r=new WeakMap;m([y()],Ee.prototype,"dir",2);m([y()],Ee.prototype,"lang",2);m([y({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ee.prototype,"didSSR",2);var Yi=new Set,dn=new Map,eo,Ji="ltr",Qi="en",Ka=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Ka){let e=new MutationObserver(Za);Ji=document.documentElement.dir||"ltr",Qi=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Nn(...e){e.map(t=>{let o=t.$code.toLowerCase();dn.has(o)?dn.set(o,Object.assign(Object.assign({},dn.get(o)),t)):dn.set(o,t),eo||(eo=t)}),Za()}function Za(){Ka&&(Ji=document.documentElement.dir||"ltr",Qi=document.documentElement.lang||navigator.language),[...Yi.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Or=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Yi.add(this.host)}hostDisconnected(){Yi.delete(this.host)}dir(){return`${this.host.dir||Ji}`.toLowerCase()}lang(){let t=`${this.host.lang||Qi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return eo?eo.$code.toLowerCase():"en"}}getTranslationData(t){var o,n;let r;try{r=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=dn.get(`${i}-${s}`),l=dn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(t,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[t]||i&&i[t]||o.includeFallback&&eo&&eo[t])}term(t,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[t])i=n[t];else if(r&&r[t])i=r[t];else if(eo&&eo[t])i=eo[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(t,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Nn(Xa);var Ya=Xa;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var De=class extends Or{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Nn(Ya);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var pt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},fo=e=>(...t)=>({_$litDirective$:e,values:t}),Ft=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,n){this._$Ct=t,this._$AM=o,this._$Ci=n}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var $e=fo(class extends Ft{constructor(e){if(super(e),e.type!==pt.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in t)t[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(t)}let o=e.element.classList;for(let n of this.st)n in t||(o.remove(n),this.st.delete(n));for(let n in t){let r=!!t[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Ue}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var st=class extends Ee{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new De(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(o=>o.target.closest("wa-tab-group")===this);if(t.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(o=>o.attributeName==="active")){let n=t.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(o=>o.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&_o(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let o=e.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(e){let o=e.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")s=this.focusableTabs[0];else if(e.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&_o(s,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let o=null,n=t==="forward"?1:-1,r=e+n;for(;e<this.tabs.length;){if(o=this.tabs[r]||null,o===null){t==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let o=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&_o(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(o&&this.dispatchEvent(new va({name:o.panel})),this.dispatchEvent(new ya({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(o=>o.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return J`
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
    `}};st.css=Ha;m([te(".tab-group")],st.prototype,"tabGroup",2);m([te(".body slot")],st.prototype,"defaultSlot",2);m([te(".nav")],st.prototype,"nav",2);m([_e()],st.prototype,"hasScrollControls",2);m([y({reflect:!0})],st.prototype,"active",2);m([y()],st.prototype,"placement",2);m([y()],st.prototype,"activation",2);m([y({attribute:"without-scroll-controls",type:Boolean})],st.prototype,"withoutScrollControls",2);m([ne("active")],st.prototype,"updateActiveTab",1);m([ne("withoutScrollControls",{waitUntilFirstUpdate:!0})],st.prototype,"updateScrollControls",1);st=m([ve("wa-tab-group")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ja=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=0,go=class extends Ee{constructor(){super(...arguments),this.attrId=++Ju,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return J`
      <div
        part="base tab-panel"
        class=${$e({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};go.css=Ja;m([y({reflect:!0})],go.prototype,"name",2);m([y({type:Boolean,reflect:!0})],go.prototype,"active",2);m([y({reflect:!0})],go.prototype,"role",2);m([ne("active")],go.prototype,"handleActiveChange",1);go=m([ve("wa-tab-panel")],go);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qa=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=0,ut=class extends Ee{constructor(){super(...arguments),this.attrId=++Qu,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,J`
      <div
        part="base tab"
        class=${$e({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};ut.css=Qa;m([te(".tab")],ut.prototype,"tab",2);m([y({reflect:!0})],ut.prototype,"panel",2);m([y({type:Boolean,reflect:!0})],ut.prototype,"active",2);m([y({type:Boolean,reflect:!0})],ut.prototype,"disabled",2);m([y({type:Number,reflect:!0})],ut.prototype,"tabIndex",2);m([y({reflect:!0})],ut.prototype,"slot",2);m([y({reflect:!0})],ut.prototype,"role",2);m([ne("active")],ut.prototype,"handleActiveChange",1);m([ne("disabled")],ut.prototype,"handleDisabledChange",1);ut=m([ve("wa-tab")],ut);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pr=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let n=!0;if("checkValidity"in t&&(n=t.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let r in t.validity){if(r==="valid")continue;let i=r;t.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eh=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),Ve=class extends Ee{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new zr))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[eh()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],n=e[2];n||(n=this.validationTarget),this.internals.setValidity(t,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of e){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>t[l]=!0))}n||(n=this.validationMessage),this.setValidity(t,n,o)}};Ve.formAssociated=!0;m([y({reflect:!0})],Ve.prototype,"name",2);m([y({type:Boolean})],Ve.prototype,"disabled",2);m([y({state:!0,attribute:!1})],Ve.prototype,"valueHasChanged",2);m([y({state:!0,attribute:!1})],Ve.prototype,"hasInteracted",2);m([y({attribute:"custom-error",reflect:!0})],Ve.prototype,"customError",2);m([y({attribute:!1,state:!0,type:Object})],Ve.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var el={small:"s",medium:"m",large:"l"},tl=new Set;function Bt(e,t){t in el&&!tl.has(`${e}:${t}`)&&(tl.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${el[t]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bo=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dt=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ol=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ir=oe`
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
 */var et=e=>e??Le;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rl=Symbol.for(""),th=e=>{if(e?.r===rl)return e?._$litStatic$};var es=(e,...t)=>({_$litStatic$:t.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:rl}),nl=new Map,ts=e=>(t,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=t[c];c<n&&(i=o[c],(r=th(i))!==void 0);)l+=r+t[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(t[n]),d){let u=s.join("$$lit$$");(t=nl.get(u))===void 0&&(s.raw=s,nl.set(u,t=s)),o=a}return e(t,...o)},Fr=ts(J),N1=ts(za),H1=ts(Ia);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var le=class extends Ve{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new bo(this,"[default]","start","end"),this.localize=new De(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Pr()]}handleSizeChange(){Bt(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===e&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new zr)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,n=!1,r=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,t||(t=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?es`a`:es`button`;return Fr`
      <${t}
        part="base button"
        class=${$e({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${et(e?void 0:this.disabled)}
        type=${et(e?void 0:this.type)}
        title=${this.title}
        name=${et(e?void 0:this.name)}
        value=${et(e?void 0:this.value)}
        href=${et(e?this.href:void 0)}
        target=${et(e?this.target:void 0)}
        download=${et(e?this.download:void 0)}
        rel=${et(e&&this.rel?this.rel:void 0)}
        role=${et(e?void 0:"button")}
        aria-disabled=${et(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Fr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Fr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};le.shadowRootOptions={...Ve.shadowRootOptions,delegatesFocus:!0};le.css=[ol,Ir,Dt];m([te(".button")],le.prototype,"button",2);m([te("slot:not([name])")],le.prototype,"labelSlot",2);m([_e()],le.prototype,"invalid",2);m([_e()],le.prototype,"isIconButton",2);m([y()],le.prototype,"title",2);m([y({reflect:!0})],le.prototype,"variant",2);m([y({reflect:!0})],le.prototype,"appearance",2);m([y({reflect:!0})],le.prototype,"size",2);m([ne("size")],le.prototype,"handleSizeChange",1);m([y({attribute:"with-caret",type:Boolean,reflect:!0})],le.prototype,"withCaret",2);m([y({attribute:"with-start",type:Boolean})],le.prototype,"withStart",2);m([y({attribute:"with-end",type:Boolean})],le.prototype,"withEnd",2);m([y({type:Boolean})],le.prototype,"disabled",2);m([y({type:Boolean,reflect:!0})],le.prototype,"loading",2);m([y({type:Boolean,reflect:!0})],le.prototype,"pill",2);m([y()],le.prototype,"type",2);m([y({reflect:!0})],le.prototype,"name",2);m([y({reflect:!0})],le.prototype,"value",2);m([y({reflect:!0})],le.prototype,"href",2);m([y()],le.prototype,"target",2);m([y()],le.prototype,"rel",2);m([y()],le.prototype,"download",2);m([y({attribute:"formaction"})],le.prototype,"formAction",2);m([y({attribute:"formenctype"})],le.prototype,"formEnctype",2);m([y({attribute:"formmethod"})],le.prototype,"formMethod",2);m([y({attribute:"formnovalidate",type:Boolean})],le.prototype,"formNoValidate",2);m([y({attribute:"formtarget"})],le.prototype,"formTarget",2);m([ne("disabled",{waitUntilFirstUpdate:!0})],le.prototype,"handleDisabledChange",1);m([ne("href")],le.prototype,"handleHrefChange",1);m([ne("loading",{waitUntilFirstUpdate:!0})],le.prototype,"handleLoadingChange",1);le=m([ve("wa-button")],le);le.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var il=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var os=class extends Ee{constructor(){super(...arguments),this.localize=new De(this)}render(){return J`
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
    `}};os.css=il;os=m([ve("wa-spinner")],os);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var sl=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var al=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ll=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ns="",rs="";function wo(){return ns||(ns=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),ns}function Hn(){return rs||(rs=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),rs}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oh="",is="";function cl(){return oh.replace(/\/$/,"")}function nh(e){is=e}function dl(){if(!is){let e=document.querySelector("[data-fa-kit-code]");e&&nh(e.getAttribute("data-fa-kit-code")||"")}return is}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl="7.3.0";function ss(e,t,o){let n="solid";return t==="chisel"&&(n="chisel-regular"),t==="etch"&&(n="etch-solid"),t==="graphite"&&(n="graphite-thin"),t==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),t==="jelly-duo"&&(n="jelly-duo-regular"),t==="jelly-fill"&&(n="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),t==="notdog-duo"&&(n="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),t==="slab-press"&&(n="slab-press-regular"),t==="slab-duo"&&(n="slab-duo-regular"),t==="slab-press-duo"&&(n="slab-press-duo-regular"),t==="thumbprint"&&(n="thumbprint-light"),t==="utility"&&(n="utility-semibold"),t==="utility-duo"&&(n="utility-duo-semibold"),t==="utility-fill"&&(n="utility-fill-semibold"),t==="whiteboard"&&(n="whiteboard-semibold"),t==="mosaic"&&(n="mosaic-solid"),t==="pixel"&&(n="pixel-regular"),t==="vellum"&&(n="vellum-solid"),t==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),t==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),t==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),t==="brands"&&(n="brands"),n}function rh(e,t,o){let n=ss(e,t,o),r=cl();if(r)return`${r}/${n}/${e}.svg`;let i=dl();return i.length>0?`https://ka-p.fontawesome.com/releases/v${pl}/svgs/${n}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${pl}/svgs/${n}/${e}.svg`}var ih={name:"default",resolver:(e,t,o)=>rh(e,t||wo(),o||Hn()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||wo(),{variant:n}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...e.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},ul=ih;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hl={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function sh(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Vn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},ml=new Map,ah={name:"system",resolver:(e,t="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[e]??(Vn[o]??Vn.solid)[e]??Vn.regular[e]??Vn.regular["circle-question"];return l?sh(l):""},r=ss(e,wo(),Hn()),i=hl[r];if(!i)return n();let s=ml.get(r);return s||(s=i().then(a=>a.default,()=>{}),ml.set(r,s)),s.then(n)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},jn=ah;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Br=[ul,jn],as=new Set;function ls(e){as.add(e)}function cs(e){as.delete(e)}function Wn(e){return Br.find(t=>t.name===e)}function Dr(e,t){fl(e),Br.push({name:e,resolver:t.resolver,mutator:t.mutator,spriteSheet:t.spriteSheet}),as.forEach(o=>{o.library===e&&o.setIcon()})}function fl(e){Br=Br.filter(t=>t.name!==e)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Ng}=Da;var gl=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var bl=e=>e.strings===void 0;var lh={},wl=(e,t=lh)=>e._$AH=t;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Un=Symbol(),Nr=Symbol(),ds,ps=new Map,je=class extends Ee{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=J`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(n,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Un:Nr}catch{return Nr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Un;ds||(ds=new DOMParser);let s=ds.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Un}catch{return Un}}}connectedCallback(){super.connectedCallback(),ls(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),cs(this)}async getIconSource(){let e=Wn(this.library),t=this.family||wo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await e.resolver(this.name,t,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?Wn(this.library):void 0;if(!e){this.svg=null;return}let n=ps.get(e);n||(n=this.resolveIcon(e,o),ps.set(e,n));let r=await n;r===Nr&&ps.delete(e);let i=await this.getIconSource();if(e===i.url){if(gl(r)){this.svg=r;return}switch(r){case Nr:case Un:this.svg=null,this.dispatchEvent(new sl);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new al)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=Wn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:J`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};je.css=ll;m([_e()],je.prototype,"svg",2);m([y({reflect:!0})],je.prototype,"name",2);m([y({reflect:!0})],je.prototype,"family",2);m([y({reflect:!0})],je.prototype,"variant",2);m([y({reflect:!0})],je.prototype,"canvas",2);m([y({attribute:"auto-width",type:Boolean,reflect:!0})],je.prototype,"autoWidth",2);m([y({attribute:"swap-opacity",type:Boolean,reflect:!0})],je.prototype,"swapOpacity",2);m([y()],je.prototype,"src",2);m([y()],je.prototype,"label",2);m([y({reflect:!0})],je.prototype,"library",2);m([y({type:Number,reflect:!0})],je.prototype,"rotate",2);m([y({type:String,reflect:!0})],je.prototype,"flip",2);m([y({type:String,reflect:!0})],je.prototype,"animation",2);m([ne("label")],je.prototype,"handleLabelChange",1);m([ne(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],je.prototype,"setIcon",1);je=m([ve("wa-icon")],je);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vl=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yl=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xl=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:t?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pn=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var un=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hn=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Po=[];function Hr(e){gn(e),Po.push(e)}function gn(e){for(let t=Po.length-1;t>=0;t--)if(Po[t]===e){Po.splice(t,1);break}}function Vr(e){return Po.length>0&&Po[Po.length-1]===e}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function to(e,t){return new Promise(o=>{function n(r){r.target===e&&(e.removeEventListener(t,n),o())}e.addEventListener(t,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function us(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function bn(e,t){e.getAnimations(),e.classList.add(t),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of e.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),e.classList.remove(t)}function hs(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var qn=class extends Ft{constructor(t){if(super(t),this.it=Le,t.type!==pt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===Le||t==null)return this._t=void 0,this.it=t;if(t===Ue)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let o=[t];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};qn.directiveName="unsafeHTML",qn.resultType=1;var kl=fo(qn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ce=class extends Ve{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new bo(this,"hint","label"),this.localize=new De(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=e=>J`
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
      `,this.handleDocumentFocusIn=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=e=>{let t=e.target,o=t.closest('[part~="clear-button"]')!==null,n=t.closest("wa-button")!==null;if(!(o||n)){if(e.key==="Escape"&&this.open&&Vr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),e.key==="Enter"||e.key===" "&&this.typeToSelectString===""){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(e.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):e.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):e.key==="Home"?s=0:e.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(e.key?.length===1||e.key==="Backspace"){let r=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key==="Backspace")return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),e.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let e=[xl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...e]}get validationTarget(){return this.valueInput}set defaultValue(e){this._defaultValue=this.convertDefaultValue(e)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(e,t){return e==null&&t==null?!0:e==null||t==null||e.length!==t.length?!1:e.every((o,n)=>o===t[n])}convertDefaultValue(e){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(e)&&(e=e[0]),e}set value(e){let t=this.value;e instanceof FormData&&(e=e.getAll(this.name)),e!=null&&!Array.isArray(e)&&(e=[e]);let o=this._value;this._value=e??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let e=this._value??this.defaultValue??null;e!=null&&(e=Array.isArray(e)?e:[e]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let t=e;return e!=null&&(t=e.filter(o=>this.optionValues.has(o)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Bt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(t.length>0){let o=t.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Hr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),gn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(e){e.preventDefault()}handleComboboxMouseDown(e){let o=e.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.stopPropagation(),this.handleDocumentKeyDown(e)}handleClearClick(e){e.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new yl),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let o=e.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let e=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(e,t){if(e.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=t;if(!o){let n=e.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(e){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,e.tabIndex=0,e.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&_o(e,this.listbox,"vertical","auto"))}setSelectedOptions(e){let t=this.getAllOptions(),o=Array.isArray(e)?e:[e];t.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(e,t){t===!0||t===!1?e.selected=t:e.selected=!e.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(t.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of t)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=t.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(e,t);return o?typeof o=="string"?kl(o):o:null}else if(t===this.maxOptionsVisible)return J`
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
        `;return null})}updated(e){super.updated(e),(e.has("value")||e.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let e=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],o=e.filter(n=>t.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let e=new un;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await bn(this.popup.popup,"show"),this.currentOption&&_o(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new fn)}else{let e=new hn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await bn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new mn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,to(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,to(this,"wa-after-hide")}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return J`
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
    `}};ce.css=[vl,pn,Dt];m([te(".select")],ce.prototype,"popup",2);m([te(".combobox")],ce.prototype,"combobox",2);m([te(".display-input")],ce.prototype,"displayInput",2);m([te(".value-input")],ce.prototype,"valueInput",2);m([te(".listbox")],ce.prototype,"listbox",2);m([_e()],ce.prototype,"displayLabel",2);m([_e()],ce.prototype,"currentOption",2);m([_e()],ce.prototype,"selectedOptions",2);m([y({reflect:!0})],ce.prototype,"name",2);m([y({attribute:!1})],ce.prototype,"defaultValue",1);m([y({attribute:"value",reflect:!1})],ce.prototype,"value",1);m([y({reflect:!0})],ce.prototype,"size",2);m([ne("size")],ce.prototype,"handleSizeChange",1);m([y()],ce.prototype,"placeholder",2);m([y({type:Boolean,reflect:!0})],ce.prototype,"multiple",2);m([y({attribute:"max-options-visible",type:Number})],ce.prototype,"maxOptionsVisible",2);m([y({type:Boolean})],ce.prototype,"disabled",2);m([y({attribute:"with-clear",type:Boolean})],ce.prototype,"withClear",2);m([y({type:Boolean,reflect:!0})],ce.prototype,"open",2);m([y({reflect:!0})],ce.prototype,"appearance",2);m([y({type:Boolean,reflect:!0})],ce.prototype,"pill",2);m([y()],ce.prototype,"label",2);m([y({reflect:!0})],ce.prototype,"placement",2);m([y({attribute:"hint"})],ce.prototype,"hint",2);m([y({attribute:"with-label",type:Boolean})],ce.prototype,"withLabel",2);m([y({attribute:"with-hint",type:Boolean})],ce.prototype,"withHint",2);m([y({type:Boolean,reflect:!0})],ce.prototype,"required",2);m([y({attribute:!1})],ce.prototype,"getTag",2);m([ne("disabled",{waitUntilFirstUpdate:!0})],ce.prototype,"handleDisabledChange",1);m([ne("value",{waitUntilFirstUpdate:!0})],ce.prototype,"handleValueChange",1);m([ne("open",{waitUntilFirstUpdate:!0})],ce.prototype,"handleOpenChange",1);ce=m([ve("wa-select")],ce);ce.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cl=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var oo=class extends Ee{constructor(){super(...arguments),this.localize=new De(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Bt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Sl)}render(){return J`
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
    `}};oo.css=[Cl,Ir,Dt];m([y({reflect:!0})],oo.prototype,"variant",2);m([y({reflect:!0})],oo.prototype,"appearance",2);m([y({reflect:!0})],oo.prototype,"size",2);m([ne("size")],oo.prototype,"handleSizeChange",1);m([y({type:Boolean,reflect:!0})],oo.prototype,"pill",2);m([y({attribute:"with-remove",type:Boolean})],oo.prototype,"withRemove",2);oo=m([ve("wa-tag")],oo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ll=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gn(e,t=0){if(!e||!globalThis.Node)return"";if(typeof e[Symbol.iterator]=="function")return(Array.isArray(e)?e:[...e]).map(r=>Gn(r,--t)).join("");let o=e;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Gn(r,--t)}return t>-1?Gn(n,--t):n.textContent??""}return o.hasChildNodes()?Gn(o.childNodes,--t):""}var Lt=class extends Ee{constructor(){super(...arguments),this.localize=new De(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=e=>{e.type==="mouseenter"?this.customStates.set("hover",!0):e.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(e){let t=this._label;this._label=e||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let e=this.closest("wa-select, wa-combobox");e&&customElements.whenDefined(e.localName).then(()=>e.handleDefaultSlotChange?.())}willUpdate(e){e.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(e)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let e=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",e)}}updated(e){e.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),e.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),e.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),e.has("current")&&this.customStates.set("current",this.current),super.updated(e)}async firstUpdated(e){if(super.firstUpdated(e),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let e=this.cachedDefaultLabel;this.cachedDefaultLabel=Gn(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==e;return!this._label&&t&&this.requestUpdate("label",e),t}render(){let e=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Le):J`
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
    `}};Lt.css=Ll;m([te(".label")],Lt.prototype,"defaultSlot",2);m([_e()],Lt.prototype,"current",2);m([y({reflect:!0})],Lt.prototype,"value",2);m([y({type:Boolean})],Lt.prototype,"disabled",2);m([y({type:Boolean,attribute:!1})],Lt.prototype,"selected",2);m([y({type:Boolean,attribute:"selected"})],Lt.prototype,"defaultSelected",2);m([y()],Lt.prototype,"label",1);Lt=m([ve("wa-option")],Lt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var El=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $l=oe`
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
`;var Nt=Math.min,Et=Math.max,Zn=Math.round,Xn=Math.floor,Ht=e=>({x:e,y:e}),ch={left:"right",right:"left",bottom:"top",top:"bottom"};function ms(e,t,o){return Et(e,Nt(t,o))}function zo(e,t){return typeof e=="function"?e(t):e}function vo(e){return e.split("-")[0]}function Io(e){return e.split("-")[1]}function fs(e){return e==="x"?"y":"x"}function Wr(e){return e==="y"?"height":"width"}function Vt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ur(e){return fs(Vt(e))}function Tl(e,t,o){o===void 0&&(o=!1);let n=Io(e),r=Ur(e),i=Wr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Kn(s)),[s,Kn(s)]}function Rl(e){let t=Kn(e);return[jr(e),t,jr(t)]}function jr(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Al=["left","right"],Ml=["right","left"],dh=["top","bottom"],ph=["bottom","top"];function uh(e,t,o){switch(e){case"top":case"bottom":return o?t?Ml:Al:t?Al:Ml;case"left":case"right":return t?dh:ph;default:return[]}}function _l(e,t,o,n){let r=Io(e),i=uh(vo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(jr)))),i}function Kn(e){let t=vo(e);return ch[t]+e.slice(t.length)}function hh(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function gs(e){return typeof e!="number"?hh(e):{top:e,right:e,bottom:e,left:e}}function Fo(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}function Ol(e,t,o){let{reference:n,floating:r}=e,i=Vt(t),s=Ur(t),a=Wr(s),l=vo(t),c=i==="y",d=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,p=n[a]/2-r[a]/2,h;switch(l){case"top":h={x:d,y:n.y-r.height};break;case"bottom":h={x:d,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:u};break;case"left":h={x:n.x-r.width,y:u};break;default:h={x:n.x,y:n.y}}let b=Io(t);return b&&(h[s]+=p*(b==="end"?1:-1)*(o&&c?-1:1)),h}async function Pl(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=e,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:p=!1,padding:h=0}=zo(t,e),b=gs(h),$=a[p?u==="floating"?"reference":"floating":u],k=Fo(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement($)))==null||o?$:$.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),O=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,A=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),E=await(i.isElement==null?void 0:i.isElement(A))&&await(i.getScale==null?void 0:i.getScale(A))||{x:1,y:1},K=Fo(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:O,offsetParent:A,strategy:l}):O);return{top:(k.top-K.top+b.top)/E.y,bottom:(K.bottom-k.bottom+b.bottom)/E.y,left:(k.left-K.left+b.left)/E.x,right:(K.right-k.right+b.right)/E.x}}var mh=50,zl=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Pl},l=await(s.isRTL==null?void 0:s.isRTL(t)),c=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:d,y:u}=Ol(c,n,l),p=n,h=0,b={};for(let f=0;f<i.length;f++){let $=i[f];if(!$)continue;let{name:k,fn:O}=$,{x:A,y:E,data:K,reset:X}=await O({x:d,y:u,initialPlacement:n,placement:p,strategy:r,middlewareData:b,rects:c,platform:a,elements:{reference:e,floating:t}});d=A??d,u=E??u,b[k]={...b[k],...K},X&&h<mh&&(h++,typeof X=="object"&&(X.placement&&(p=X.placement),X.rects&&(c=X.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):X.rects),{x:d,y:u}=Ol(c,p,l)),f=-1)}return{x:d,y:u,placement:p,strategy:r,middlewareData:b}},Il=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=t,{element:c,padding:d=0}=zo(e,t)||{};if(c==null)return{};let u=gs(d),p={x:o,y:n},h=Ur(r),b=Wr(h),f=await s.getDimensions(c),$=h==="y",k=$?"top":"left",O=$?"bottom":"right",A=$?"clientHeight":"clientWidth",E=i.reference[b]+i.reference[h]-p[h]-i.floating[b],K=p[h]-i.reference[h],X=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),re=X?X[A]:0;(!re||!await(s.isElement==null?void 0:s.isElement(X)))&&(re=a.floating[A]||i.floating[b]);let D=E/2-K/2,W=re/2-f[b]/2-1,q=Nt(u[k],W),Ce=Nt(u[O],W),he=re-f[b]-Ce,pe=re/2-f[b]/2+D,Se=ms(q,pe,he),qe=!l.arrow&&Io(r)!=null&&pe!==Se&&i.reference[b]/2-(pe<q?q:Ce)-f[b]/2<0,rt=qe?pe<q?pe-q:pe-he:0;return{[h]:p[h]+rt,data:{[h]:Se,centerOffset:pe-Se-rt,...qe&&{alignmentOffset:rt}},reset:qe}}});var Fl=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=t,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:p,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:f=!0,...$}=zo(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let k=vo(r),O=Vt(a),A=vo(a)===a,E=await(l.isRTL==null?void 0:l.isRTL(c.floating)),K=p||(A||!f?[Kn(a)]:Rl(a)),X=b!=="none";!p&&X&&K.push(..._l(a,f,b,E));let re=[a,...K],D=await l.detectOverflow(t,$),W=[],q=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&W.push(D[k]),u){let Se=Tl(r,s,E);W.push(D[Se[0]],D[Se[1]])}if(q=[...q,{placement:r,overflows:W}],!W.every(Se=>Se<=0)){var Ce,he;let Se=(((Ce=i.flip)==null?void 0:Ce.index)||0)+1,qe=re[Se];if(qe&&(!(u==="alignment"?O!==Vt(qe):!1)||q.every(ct=>Vt(ct.placement)===O?ct.overflows[0]>0:!0)))return{data:{index:Se,overflows:q},reset:{placement:qe}};let rt=(he=q.filter(Je=>Je.overflows[0]<=0).sort((Je,ct)=>Je.overflows[1]-ct.overflows[1])[0])==null?void 0:he.placement;if(!rt)switch(h){case"bestFit":{var pe;let Je=(pe=q.filter(ct=>{if(X){let Pt=Vt(ct.placement);return Pt===O||Pt==="y"}return!0}).map(ct=>[ct.placement,ct.overflows.filter(Pt=>Pt>0).reduce((Pt,Fi)=>Pt+Fi,0)]).sort((ct,Pt)=>ct[1]-Pt[1])[0])==null?void 0:pe[0];Je&&(rt=Je);break}case"initialPlacement":rt=a;break}if(r!==rt)return{reset:{placement:rt}}}return{}}}};var fh=new Set(["left","top"]);async function gh(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=vo(o),a=Io(o),l=Vt(o)==="y",c=fh.has(s)?-1:1,d=i&&l?-1:1,u=zo(t,e),{mainAxis:p,crossAxis:h,alignmentAxis:b}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof b=="number"&&(h=a==="end"?b*-1:b),l?{x:h*d,y:p*c}:{x:p*c,y:h*d}}var Bl=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=t,l=await gh(t,e);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Dl=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:O=>{let{x:A,y:E}=O;return{x:A,y:E}}},...c}=zo(e,t),d={x:o,y:n},u=await i.detectOverflow(t,c),p=Vt(r),h=fs(p),b=d[h],f=d[p],$=(O,A)=>ms(A+u[O==="y"?"top":"left"],A,A-u[O==="y"?"bottom":"right"]);s&&(b=$(h,b)),a&&(f=$(p,f));let k=l.fn({...t,[h]:b,[p]:f});return{...k,data:{x:k.x-o,y:k.y-n,enabled:{[h]:s,[p]:a}}}}}};var Nl=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...a}=zo(e,t),l=await r.detectOverflow(t,a),c=vo(o),d=Io(o),u=Vt(o)==="y",{width:p,height:h}=n.floating,b,f;c==="top"||c==="bottom"?(b=c,f=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(f=c,b=d==="end"?"top":"bottom");let $=h-l.top-l.bottom,k=p-l.left-l.right,O=Nt(h-l[b],$),A=Nt(p-l[f],k),E=t.middlewareData.shift,K=!E,X=O,re=A;E!=null&&E.enabled.x&&(re=k),E!=null&&E.enabled.y&&(X=$),K&&!d&&(u?re=p-2*Et(l.left,l.right):X=h-2*Et(l.top,l.bottom)),await s({...t,availableWidth:re,availableHeight:X});let D=await r.getDimensions(i.floating);return p!==D.width||h!==D.height?{reset:{rects:!0}}:{}}}};function qr(){return typeof window<"u"}function Do(e){return Vl(e)?(e.nodeName||"").toLowerCase():"#document"}function tt(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function jt(e){var t;return(t=(Vl(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Vl(e){return qr()?e instanceof Node||e instanceof tt(e).Node:!1}function $t(e){return qr()?e instanceof Element||e instanceof tt(e).Element:!1}function ro(e){return qr()?e instanceof HTMLElement||e instanceof tt(e).HTMLElement:!1}function Hl(e){return!qr()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof tt(e).ShadowRoot}function Yn(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=At(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function jl(e){return/^(table|td|th)$/.test(Do(e))}function Jn(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var bh=/transform|translate|scale|rotate|perspective|filter/,wh=/paint|layout|strict|content/,Bo=e=>!!e&&e!=="none",bs;function wn(e){let t=$t(e)?At(e):e;return Bo(t.transform)||Bo(t.translate)||Bo(t.scale)||Bo(t.rotate)||Bo(t.perspective)||!Gr()&&(Bo(t.backdropFilter)||Bo(t.filter))||bh.test(t.willChange||"")||wh.test(t.contain||"")}function Wl(e){let t=yo(e);for(;ro(t)&&!vn(t);){if(wn(t))return t;if(Jn(t))return null;t=yo(t)}return null}function Gr(){return bs==null&&(bs=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),bs}function vn(e){return/^(html|body|#document)$/.test(Do(e))}function At(e){return tt(e).getComputedStyle(e)}function Qn(e){return $t(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function yo(e){if(Do(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Hl(e)&&e.host||jt(e);return Hl(t)?t.host:t}function Ul(e){let t=yo(e);return vn(t)?(e.ownerDocument||e).body:ro(t)&&Yn(t)?t:Ul(t)}function no(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=Ul(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=tt(r);if(i){let a=Kr(s);return t.concat(s,s.visualViewport||[],Yn(r)?r:[],a&&o?no(a):[])}else return t.concat(r,no(r,[],o))}function Kr(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Kl(e){let t=At(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=ro(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,a=Zn(o)!==i||Zn(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function vs(e){return $t(e)?e:e.contextElement}function yn(e){let t=vs(e);if(!ro(t))return Ht(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=Kl(t),s=(i?Zn(o.width):o.width)/n,a=(i?Zn(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var vh=Ht(0);function Zl(e){let t=tt(e);return!Gr()||!t.visualViewport?vh:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function yh(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===tt(e)}function No(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=vs(e),s=Ht(1);t&&(n?$t(n)&&(s=yn(n)):s=yn(e));let a=yh(i,o,n)?Zl(i):Ht(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,u=r.height/s.y;if(i&&n){let p=tt(i),h=$t(n)?tt(n):n,b=p,f=Kr(b);for(;f&&h!==b;){let $=yn(f),k=f.getBoundingClientRect(),O=At(f),A=k.left+(f.clientLeft+parseFloat(O.paddingLeft))*$.x,E=k.top+(f.clientTop+parseFloat(O.paddingTop))*$.y;l*=$.x,c*=$.y,d*=$.x,u*=$.y,l+=A,c+=E,b=tt(f),f=Kr(b)}}return Fo({width:d,height:u,x:l,y:c})}function Zr(e,t){let o=Qn(e).scrollLeft;return t?t.left+o:No(jt(e)).left+o}function Xl(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-Zr(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function xh(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=jt(n),a=t?Jn(t.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=Ht(1),d=Ht(0),u=ro(n);if((u||!i)&&((Do(n)!=="body"||Yn(s))&&(l=Qn(n)),u)){let h=No(n);c=yn(n),d.x=h.x+n.clientLeft,d.y=h.y+n.clientTop}let p=s&&!u&&!i?Xl(s,l):Ht(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+p.x,y:o.y*c.y-l.scrollTop*c.y+d.y+p.y}}function kh(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Sh(e){let t=Qn(e),o=e.ownerDocument.body,n=Et(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Et(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Zr(e),s=-t.scrollTop;return At(o).direction==="rtl"&&(i+=Et(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var Ch=25;function Lh(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=tt(e),i=jt(e),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let p=!Gr()||t==="fixed";n?p||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,p&&(c=s.offsetLeft,d=s.offsetTop))}if(Zr(i)<=0){let p=i.ownerDocument,h=p.body,b=getComputedStyle(h),f=p.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,$=Math.abs(i.clientWidth-h.clientWidth-f),k=getComputedStyle(i).scrollbarGutter==="stable both-edges"?$/2:$;k<=Ch&&(a-=k)}return{width:a,height:l,x:c,y:d}}function Eh(e,t){let o=No(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=yn(e),s=e.clientWidth*i.x,a=e.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function ql(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=Lh(e,o,t);else if(t==="document")n=Sh(jt(e));else if($t(t))n=Eh(t,o);else{let r=Zl(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Fo(n)}function $h(e,t){let o=t.get(e);if(o)return o;let n=no(e,[],!1).filter(a=>$t(a)&&Do(a)!=="body"),r=null,i=At(e).position==="fixed",s=i?yo(e):e;for(;$t(s)&&!vn(s);){let a=At(s),l=wn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(u=>u!==s):r=a,s=yo(s)}return t.set(e,n),n}function Ah(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Jn(t)?[]:$h(t,this._c):[].concat(o),n],a=ql(t,s[0],r),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let p=1;p<s.length;p++){let h=ql(t,s[p],r);l=Et(h.top,l),c=Nt(h.right,c),d=Nt(h.bottom,d),u=Et(h.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function Mh(e){let{width:t,height:o}=Kl(e);return{width:t,height:o}}function Th(e,t,o){let n=ro(t),r=jt(t),i=o==="fixed",s=No(e,!0,i,t),a={scrollLeft:0,scrollTop:0},l=Ht(0);if((n||!i)&&((Do(t)!=="body"||Yn(r))&&(a=Qn(t)),n)){let p=No(t,!0,i,t);l.x=p.x+t.clientLeft,l.y=p.y+t.clientTop}!n&&r&&(l.x=Zr(r));let c=r&&!n&&!i?Xl(r,a):Ht(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function ws(e){return At(e).position==="static"}function Gl(e,t){if(!ro(e)||At(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return jt(e)===o&&(o=o.ownerDocument.body),o}function Yl(e,t){let o=tt(e);if(Jn(e))return o;if(!ro(e)){let r=yo(e);for(;r&&!vn(r);){if($t(r)&&!ws(r))return r;r=yo(r)}return o}let n=Gl(e,t);for(;n&&jl(n)&&ws(n);)n=Gl(n,t);return n&&vn(n)&&ws(n)&&!wn(n)?o:n||Wl(e)||o}var Rh=async function(e){let t=this.getOffsetParent||Yl,o=this.getDimensions,n=await o(e.floating);return{reference:Th(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function _h(e){return At(e).direction==="rtl"}var er={convertOffsetParentRelativeRectToViewportRelativeRect:xh,getDocumentElement:jt,getClippingRect:Ah,getOffsetParent:Yl,getElementRects:Rh,getClientRects:kh,getDimensions:Mh,getScale:yn,isElement:$t,isRTL:_h};function Jl(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Oh(e,t,o){let n=null,r,i=jt(e);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let p=e.getBoundingClientRect(),{left:h,top:b,width:f,height:$}=p;if(d||t(),!f||!$)return;let k=Xn(b),O=Xn(i.clientWidth-(h+f)),A=Xn(i.clientHeight-(b+$)),E=Xn(h),X={rootMargin:-k+"px "+-O+"px "+-A+"px "+-E+"px",threshold:Et(0,Nt(1,u))||1},re=!0;function D(W){let q=W[0].intersectionRatio;if(!Jl(p,e.getBoundingClientRect()))return a();if(q!==u){if(!re)return a();q?a(!1,q):r=setTimeout(()=>{a(!1,1e-7)},1e3)}re=!1}try{n=new IntersectionObserver(D,{...X,root:i.ownerDocument})}catch{n=new IntersectionObserver(D,X)}n.observe(e)}let l=tt(e),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Ql(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=vs(e),d=r||i?[...c?no(c):[],...t?no(t):[]]:[];d.forEach(k=>{r&&k.addEventListener("scroll",o),i&&k.addEventListener("resize",o)});let u=c&&a?Oh(c,o,i):null,p=-1,h=null;s&&(h=new ResizeObserver(k=>{let[O]=k;O&&O.target===c&&h&&t&&(h.unobserve(t),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var A;(A=h)==null||A.observe(t)})),o()}),c&&!l&&h.observe(c),t&&h.observe(t));let b,f=l?No(e):null;l&&$();function $(){let k=No(e);f&&!Jl(f,k)&&o(),f=k,b=requestAnimationFrame($)}return o(),()=>{var k;d.forEach(O=>{r&&O.removeEventListener("scroll",o),i&&O.removeEventListener("resize",o)}),u?.(),(k=h)==null||k.disconnect(),h=null,l&&cancelAnimationFrame(b)}}var ec=Bl;var tc=Dl,oc=Fl,ys=Nl;var nc=Il;var rc=(e,t,o)=>{let n=new Map,r=o??{},i={...er,...r.platform,_c:n};return zl(e,t,{...r,platform:i})};function ic(e){return Ph(e)}function xs(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Ph(e){for(let t=e;t;t=xs(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=xs(e);t;t=xs(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||wn(o)||t.tagName==="BODY"))return t}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function sc(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var zh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),ye=class extends Ee{constructor(){super(...arguments),this.localize=new De(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?e.top<t.top?(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):e.left<t.left?(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom):(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=zh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||sc(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=Ql(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[ec({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(ys({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!sc(this.anchor)&&this.boundary==="scroll"&&(t=no(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&e.push(oc({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(tc({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(ys({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(nc({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>er.getOffsetParent(n,ic):er.getOffsetParent;rc(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...er,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,u="",p="",h="",b="";if(this.arrowPlacement==="start"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?f:"",b=a?"":f}else if(this.arrowPlacement==="end"){let f=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":f,b=a?f:"",h=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(b=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(b=typeof c=="number"?`${c}px`:"",u=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:u,right:p,bottom:h,left:b,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new El)}render(){return J`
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
    `}};ye.css=$l;m([te(".popup")],ye.prototype,"popup",2);m([te(".arrow")],ye.prototype,"arrowEl",2);m([y({attribute:!1,type:Boolean})],ye.prototype,"SUPPORTS_POPOVER",2);m([y()],ye.prototype,"anchor",2);m([y({type:Boolean,reflect:!0})],ye.prototype,"active",2);m([y({reflect:!0})],ye.prototype,"placement",2);m([y()],ye.prototype,"boundary",2);m([y({type:Number})],ye.prototype,"distance",2);m([y({type:Number})],ye.prototype,"skidding",2);m([y({type:Boolean})],ye.prototype,"arrow",2);m([y({attribute:"arrow-placement"})],ye.prototype,"arrowPlacement",2);m([y({attribute:"arrow-padding",type:Number})],ye.prototype,"arrowPadding",2);m([y({type:Boolean})],ye.prototype,"flip",2);m([y({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],ye.prototype,"flipFallbackPlacements",2);m([y({attribute:"flip-fallback-strategy"})],ye.prototype,"flipFallbackStrategy",2);m([y({type:Object})],ye.prototype,"flipBoundary",2);m([y({attribute:"flip-padding",type:Number})],ye.prototype,"flipPadding",2);m([y({type:Boolean})],ye.prototype,"shift",2);m([y({type:Object})],ye.prototype,"shiftBoundary",2);m([y({attribute:"shift-padding",type:Number})],ye.prototype,"shiftPadding",2);m([y({attribute:"auto-size"})],ye.prototype,"autoSize",2);m([y()],ye.prototype,"sync",2);m([y({type:Object})],ye.prototype,"autoSizeBoundary",2);m([y({attribute:"auto-size-padding",type:Number})],ye.prototype,"autoSizePadding",2);m([y({attribute:"hover-bridge",type:Boolean})],ye.prototype,"hoverBridge",2);ye=m([ve("wa-popup")],ye);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ac=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wt=class extends Ee{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Xr(e.target)?.classList.add("button-focus")}handleBlur(e){Xr(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Xr(e.target)?.classList.add("button-hover")}handleMouseOut(e){Xr(e.target)?.classList.remove("button-hover")}render(){return J`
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
    `}};Wt.css=[ac];m([te("slot")],Wt.prototype,"defaultSlot",2);m([_e()],Wt.prototype,"disableRole",2);m([_e()],Wt.prototype,"hasOutlined",2);m([y()],Wt.prototype,"label",2);m([y({reflect:!0})],Wt.prototype,"orientation",2);m([ne(["label","disableRole"])],Wt.prototype,"handleLabelChange",1);Wt=m([ve("wa-button-group")],Wt);function Xr(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lc=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ze=class extends Ee{constructor(){super(...arguments),this.localize=new De(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof Ve?!("disabled"in n)||!n.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new un;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=hs(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await us(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new fn)}else{let t=new hn;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=hs(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await us(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new mn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,to(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,to(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return J`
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
    `}};Ze.css=lc;m([te("details")],Ze.prototype,"details",2);m([te("summary")],Ze.prototype,"header",2);m([te(".body")],Ze.prototype,"body",2);m([te(".expand-icon-slot")],Ze.prototype,"expandIconSlot",2);m([_e()],Ze.prototype,"isAnimating",2);m([y({type:Boolean,reflect:!0})],Ze.prototype,"open",2);m([y()],Ze.prototype,"summary",2);m([y({reflect:!0})],Ze.prototype,"name",2);m([y({type:Boolean,reflect:!0})],Ze.prototype,"disabled",2);m([y({reflect:!0})],Ze.prototype,"appearance",2);m([y({attribute:"icon-placement",reflect:!0})],Ze.prototype,"iconPlacement",2);m([ne("open",{waitUntilFirstUpdate:!0})],Ze.prototype,"handleOpenChange",1);Ze=m([ve("wa-details")],Ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cc=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*ks(e=document.activeElement){e!=null&&(yield e,"shadowRoot"in e&&e.shadowRoot&&e.shadowRoot.mode!=="closed"&&(yield*ks(e.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function dc(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&Dh(t)})}var Ih=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Fh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Bh=e=>{let t=e?.localName;if(!t||!!!Ih.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let n=e.type;return!!Fh.get(n)};function Dh(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?t.requestSubmit(n):n.click();return}o.filter(Bh).length===1&&t.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Nh(e,t){try{e.setPointerCapture(t.pointerId)}catch{}}var Ss=typeof window<"u"&&"ontouchstart"in window,tr=class{constructor(e,t){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Ss&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Nh(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=e,this.options={start:()=>{},stop:()=>{},move:()=>{},...t},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Ss&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Ss&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(e){(e!==void 0?e:!this.isActive)?this.start():this.stop()}};var pc="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var uc=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=pc[o[e]&63];return t};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ht(e,t,o){let n=r=>Object.is(r,-0)?0:r;return e<t?n(t):e>o?n(o):n(e)}function hc(e=""){return`${e}${uc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var mc="important",Hh=" !"+mc,Ho=fo(class extends Ft{constructor(e){if(super(e),e.type!==pt.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let n=e[o];return n==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in t){let r=t[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(Hh);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?mc:""):o[n]=r}}return Ue}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cs(e,t,o){let n=(e-t)/o;return Math.abs(n-Math.round(n))>1e-9}var Vh=()=>({observedAttributes:["min","max","step"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(e.isRange){let n=e.minValue,r=e.maxValue;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(r>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(r,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1){let i=Cs(n,e.min,e.step),s=Cs(r,e.min,e.step);if(i||s){t.isValid=!1,t.invalidKeys.push("stepMismatch");let a=i?n:r;return t.message=o(a,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}}}else{let n=e.value;if(n<e.min)return t.isValid=!1,t.invalidKeys.push("rangeUnderflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be greater than or equal to ${e.min}.`,t;if(n>e.max)return t.isValid=!1,t.invalidKeys.push("rangeOverflow"),t.message=o(n,e.min,e.max,e.step)||`Value must be less than or equal to ${e.max}.`,t;if(e.step&&e.step!==1&&Cs(n,e.min,e.step))return t.isValid=!1,t.invalidKeys.push("stepMismatch"),t.message=o(n,e.min,e.max,e.step)||`Value must be a multiple of ${e.step}.`,t}return t}}),se=class extends Ve{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new bo(this,"hint","label"),this.localize=new De(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Vh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let t=this._value??this.minValue??0;return ht(t,this.min,this.max)}let e=this._value??this.defaultValue;return ht(e,this.min,this.max)}set value(e){e=Number(e)??this.minValue,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get isRange(){return this.range}handleSizeChange(){Bt(this.localName,this.size)}firstUpdated(e){super.firstUpdated(e),this.isRange?(this.draggableThumbMin=new tr(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new tr(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(t,o)=>{this.setThumbValueFromCoordinates(t,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new tr(this.track,{start:(t,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(t,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:t,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(t,o,this.activeThumb),this.showRangeTooltips()},move:(t,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(t,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new tr(this.slider,{start:(t,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(t,o),this.showTooltip()},move:(t,o)=>{this.setValueFromCoordinates(t,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(e){this.isRange&&(e.has("minValue")||e.has("maxValue")||e.has("min")||e.has("max"))&&(this.minValue=ht(this.minValue,this.min,this.maxValue),this.maxValue=ht(this.maxValue,this.minValue,this.max)),super.willUpdate(e)}updated(e){if(this.isRange&&(e.has("minValue")||e.has("maxValue"))&&this.updateFormValue(),e.has("disabled")||e.has("readonly")){let t=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(t),this.draggableThumbMax&&this.draggableThumbMax.toggle(t)),this.draggableTrack&&this.draggableTrack.toggle(t)}super.updated(e)}formDisabledCallback(e){this.disabled=e}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(e){let t=Number(this.step),o=Number(this.min),n=Number(this.max);e=Math.round((e-o)/t)*t+o,e=ht(e,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(e.toFixed(Math.max(r(t),r(o))))}getPercentageFromValue(e){return(e-this.min)/(this.max-this.min)*100}getValueFromCoordinates(e,t){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?t:e,u=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},h=(n||o?u.end-d:d-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*h)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let e=this.shadowRoot?.activeElement;e===this.thumbMin||e===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(e){let t=e.target;this.isRange?(t===this.thumbMin?this.activeThumb="min":t===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(e){let t=this.localize.dir()==="rtl",o=e.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(e.key){case"ArrowUp":case(t?"ArrowLeft":"ArrowRight"):e.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(t?"ArrowRight":"ArrowLeft"):e.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":e.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":e.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":e.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":e.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":dc(e,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=ht(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(e){e.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(e,t){let o=this.value;this.value=this.getValueFromCoordinates(e,t),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(e,t,o){let n=this.getValueFromCoordinates(e,t),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(e&&(e.open=!0),t&&(t.open=!1)):this.activeThumb==="max"&&(t&&(t.open=!0),e&&(e.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let e=this.shadowRoot?.getElementById("tooltip-thumb-min"),t=this.shadowRoot?.getElementById("tooltip-thumb-max");e&&(e.open=!1),t&&(t.open=!1)}updateFormValue(e){if(this.isRange){let t=new FormData;t.append(this.name||"",String(this.minValue)),t.append(this.name||"",String(this.maxValue)),this.setValue(t,t);return}super.updateFormValue(e)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let e of ks())if(e===this.thumbMin){this.thumbMin.blur();break}else if(e===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let e=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ht(e,this.min,this.maxValue),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value-this.step);this.value=e}}stepUp(){if(this.isRange){let e=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ht(e,this.minValue,this.max),this.updateFormValue()}else{let e=this.clampAndRoundToStep(this.value+this.step);this.value=e}}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,n=this.hint?!0:!!t,r=this.hasSlotController.test("reference"),i=$e({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)s.push(this.getPercentageFromValue(p));let a=J`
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
            ${s.map(p=>J`<span part="marker" class="marker" style=${Ho({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",d=r?J`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(p,h)=>this.withTooltip?J`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(h):this.localize.number(h)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let p=ht(this.getPercentageFromValue(this.minValue),0,100),h=ht(this.getPercentageFromValue(this.maxValue),0,100);return J`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Ho({"--start":`${Math.min(p,h)}%`,"--end":`${Math.max(p,h)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Ho({"--position":`${p}%`})}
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
              style=${Ho({"--position":`${h}%`})}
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
      `}else{let p=ht(this.getPercentageFromValue(this.value),0,100),h=ht(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return J`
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
              style=${Ho({"--start":`${h}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Ho({"--position":`${p}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};se.formAssociated=!0;se.observeSlots=!0;se.css=[Dt,pn,cc];m([te("#slider")],se.prototype,"slider",2);m([te("#thumb")],se.prototype,"thumb",2);m([te("#thumb-min")],se.prototype,"thumbMin",2);m([te("#thumb-max")],se.prototype,"thumbMax",2);m([te("#track")],se.prototype,"track",2);m([te("#tooltip")],se.prototype,"tooltip",2);m([y()],se.prototype,"label",2);m([y({attribute:"hint"})],se.prototype,"hint",2);m([y({reflect:!0})],se.prototype,"name",2);m([y({type:Number,attribute:"min-value"})],se.prototype,"minValue",2);m([y({type:Number,attribute:"max-value"})],se.prototype,"maxValue",2);m([y({attribute:"value",reflect:!0,type:Number})],se.prototype,"defaultValue",2);m([_e()],se.prototype,"value",1);m([y({type:Boolean,reflect:!0})],se.prototype,"range",2);m([y({type:Boolean})],se.prototype,"disabled",2);m([y({type:Boolean,reflect:!0})],se.prototype,"readonly",2);m([y({reflect:!0})],se.prototype,"orientation",2);m([y({reflect:!0})],se.prototype,"size",2);m([ne("size")],se.prototype,"handleSizeChange",1);m([y({attribute:"indicator-offset",type:Number})],se.prototype,"indicatorOffset",2);m([y({type:Number})],se.prototype,"min",2);m([y({type:Number})],se.prototype,"max",2);m([y({type:Number})],se.prototype,"step",2);m([y({type:Boolean})],se.prototype,"autofocus",2);m([y({attribute:"tooltip-distance",type:Number})],se.prototype,"tooltipDistance",2);m([y({attribute:"tooltip-placement",reflect:!0})],se.prototype,"tooltipPlacement",2);m([y({attribute:"with-markers",type:Boolean})],se.prototype,"withMarkers",2);m([y({attribute:"with-tooltip",type:Boolean})],se.prototype,"withTooltip",2);m([y({attribute:"with-label",type:Boolean})],se.prototype,"withLabel",2);m([y({attribute:"with-hint",type:Boolean})],se.prototype,"withHint",2);m([y({attribute:!1})],se.prototype,"valueFormatter",2);se=m([ve("wa-slider")],se);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fc=oe`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gc(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var Oe=class extends Ee{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&Vr(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&gc(this.anchor,t)),n=!!(t&&gc(this,t));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=hc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),gn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(t)||(n.push(t),e.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(e,t){let r=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);r.length>0?e.setAttribute("aria-labelledby",r.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new un;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Hr(this)),this.body.hidden=!1,this.popup.active=!0,await bn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new fn)}else{let e=new hn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),gn(this),await bn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new mn)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),t.addEventListener("click",this.handleClick,{signal:n}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),t.addEventListener("mouseover",this.handleMouseOver,{signal:n}),t.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,to(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,to(this,"wa-after-hide")}render(){return J`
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
    `}};Oe.css=fc;Oe.dependencies={"wa-popup":ye};m([te("slot:not([name])")],Oe.prototype,"defaultSlot",2);m([te(".body")],Oe.prototype,"body",2);m([te("wa-popup")],Oe.prototype,"popup",2);m([y()],Oe.prototype,"placement",2);m([y({type:Boolean,reflect:!0})],Oe.prototype,"disabled",2);m([y({type:Number})],Oe.prototype,"distance",2);m([y({type:Boolean,reflect:!0})],Oe.prototype,"open",2);m([y({type:Number})],Oe.prototype,"skidding",2);m([y({attribute:"show-delay",type:Number})],Oe.prototype,"showDelay",2);m([y({attribute:"hide-delay",type:Number})],Oe.prototype,"hideDelay",2);m([y()],Oe.prototype,"trigger",2);m([y({attribute:"without-arrow",type:Boolean,reflect:!0})],Oe.prototype,"withoutArrow",2);m([y()],Oe.prototype,"for",2);m([_e()],Oe.prototype,"anchor",2);m([ne("open",{waitUntilFirstUpdate:!0})],Oe.prototype,"handleOpenChange",1);m([ne("for")],Oe.prototype,"handleForChange",1);m([ne(["distance","placement","skidding"])],Oe.prototype,"handleOptionsChange",1);m([ne("disabled")],Oe.prototype,"handleDisabledChange",1);Oe=m([ve("wa-tooltip")],Oe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bc=oe`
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
 */var wc=fo(class extends Ft{constructor(e){if(super(e),e.type!==pt.PROPERTY&&e.type!==pt.ATTRIBUTE&&e.type!==pt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!bl(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ue||t===Le)return t;let o=e.element,n=e.name;if(e.type===pt.PROPERTY){if(t===o[n])return Ue}else if(e.type===pt.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(n))return Ue}else if(e.type===pt.ATTRIBUTE&&o.getAttribute(n)===t+"")return Ue;return wl(e),t}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ne=class extends Ve{constructor(){super(...arguments),this.hasSlotController=new bo(this,"hint"),this.localize=new De(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Pr()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){Bt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:wc(this.checked);return J`
      <label
        part="base switch"
        class=${$e({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${et(this.name)}
          value=${et(this.value)}
          .checked=${et(n)}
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
    `}};Ne.shadowRootOptions={...Ve.shadowRootOptions,delegatesFocus:!0};Ne.css=[pn,Dt,bc];m([te('input[type="checkbox"]')],Ne.prototype,"input",2);m([y()],Ne.prototype,"title",2);m([y({reflect:!0})],Ne.prototype,"name",2);m([y({reflect:!0})],Ne.prototype,"value",1);m([y({reflect:!0})],Ne.prototype,"size",2);m([ne("size")],Ne.prototype,"handleSizeChange",1);m([y({type:Boolean})],Ne.prototype,"disabled",2);m([y({type:Boolean,attribute:!1})],Ne.prototype,"checked",1);m([y({type:Boolean,attribute:"checked",reflect:!0})],Ne.prototype,"defaultChecked",2);m([y({type:Boolean,reflect:!0})],Ne.prototype,"required",2);m([y({attribute:"hint"})],Ne.prototype,"hint",2);m([y({attribute:"with-hint",type:Boolean})],Ne.prototype,"withHint",2);m([ne(["checked","defaultChecked"])],Ne.prototype,"handleStateChange",1);m([ne("disabled",{waitUntilFirstUpdate:!0})],Ne.prototype,"handleDisabledChange",1);Ne=m([ve("wa-switch")],Ne);Ne.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var Fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var Vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var jc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var Wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var qc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Yr={"chevron-down":vc,"chevron-up":yc,"chevron-left":xc,"chevron-right":kc,check:Sc,xmark:Cc,"circle-xmark":Lc,minus:Ec,plus:$c,eye:Ac,"eye-slash":Mc,"grip-vertical":Tc,ellipsis:Rc,"arrow-up":_c,"arrow-down":Oc,"arrow-left":Pc,"arrow-right":zc,trash:Ic,pencil:Fc,undo:Bc,"text-b":Dc,"text-italic":Nc,"text-underline":Hc,"text-aa":Vc,"text-align-left":jc,"text-align-center":Wc,"text-align-right":Uc,"text-align-justify":qc},Gc=e=>`data:image/svg+xml,${encodeURIComponent(e)}`;Dr("system",{resolver:(e,t,o,n)=>Yr[e]?Gc(Yr[e]):jn.resolver(e,t,o,n),mutator:e=>e.setAttribute("fill","currentColor")});Dr("default",{resolver:e=>Gc(Yr[e]??Yr.ellipsis),mutator:e=>e.setAttribute("fill","currentColor")});var Kc=matchMedia("(prefers-color-scheme: dark)"),Zc=()=>document.documentElement.classList.toggle("wa-dark",Kc.matches);Zc();Kc.addEventListener("change",Zc);var Pe=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],Xc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Yc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Jc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Jr=["topLeft","topRight","bottomRight","bottomLeft"],Qc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},ed=120,td={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},od={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},nd={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},rd={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},id={top:"Top",center:"Center",bottom:"Bottom"};var sd={both:"Icons and words",icons:"Icons only"},ad={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},Ls=[14,32];function ld(e){return/^https:\/\/[^\s"'<>()\\]+$/.test(e)||e.length<=12&&!/[<>"'&\\`]/.test(e)}var Vo={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Qr=Object.keys(Vo),Es={words:"Words",emoji:"Emoji",both:"Emoji and words"},cd=30;function ei(e){return e.length>=1&&e.length<=12&&!/[<>"'&\\`\s]/.test(e)}var Ut={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},ti={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},io=["fact","link","text"],dd={pill:"Pill",box:"Box",line:"Plain line"},pd={pill:"Pill",button:"Button",text:"Plain text link"},bm=40,ud=999;function xn(e){return e.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(e)&&!/["'<>\s\\`]/.test(e)}var oi=400;function kn(e){return e.trim().length>0&&e.length<=oi&&!/[<>]/.test(e)}function qt(e){return e.trim().length>0&&e.length<=bm&&!/[<>]/.test(e)}var at=24,hd=5;var md=["blur","field","image","color","gradient","group"],fd={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},gd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},bd={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},wd=["image","color","gradient"];var so=12,He=24,Sn=64,ni=400,Mt=["start","center","end"];var $s=/^[\w.-]+(~\d{1,2})?(\/[\w-]+)?@\d+(\.\d+)*$/;var ri={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},vd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},yd={left:"Left",center:"Center",right:"Right",justify:"Both edges"},xd={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},kd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},Sd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},Cd=4,Ld={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},Ed={bottom:"Bottom",top:"Top",both:"Top and bottom"},As=[4,48],$d={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},Ad=["all","top","right","bottom","left"],or=[12,120],Md={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},nr=[24,1200],Td={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},Ms=80,Rd=12,_d=200;var jo={cols:12,gapX:8,gapY:6,place:{}},ii=(e,t,o,n)=>{let r=Math.round(Number(e));return Number.isFinite(r)?Math.max(t,Math.min(o,r)):n},Od=e=>Mt.includes(e)?e:void 0;function si(e,t){if(!e)return null;let o=ii(e.c,1,t,0);if(!o)return null;let n={c:o,w:ii(e.w,1,t-o+1,1),r:ii(e.r,1,He,1),h:ii(e.h,1,He,1)},r=Od(e.x),i=Od(e.y);return r&&(n.x=r),i&&(n.y=i),n}var Cn=(e,t)=>e.c<t.c+t.w&&t.c<e.c+e.w&&e.r<t.r+t.h&&t.r<e.r+e.h,Ts=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Pd(e,t,o=!1){let n=`--mw-cols:${e.cols};--mw-rows:${e.rows};--mw-gx:${e.gapX}px;--mw-gy:${e.gapY}px;--mw-rmin:${e.rowMin}px${vm(e)}`;return`<div class="mw-grid${e.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${t?` data-mw-grid="${t}"`:""} style="${n}">`}var wm=40;function vm(e){if(e.fill)return"";let t=Ts(e.cells),o=new Set;for(let i of e.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=t;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(wm,e.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function zd(e){return{attrs:`data-mw-cell${e.x?` data-mw-x="${e.x}"`:""}${e.y?` data-mw-y="${e.y}"`:""}`,style:`--mw-c:${e.c};--mw-w:${e.w};--mw-r:${e.r};--mw-h:${e.h}`}}var Rs=/^[a-z][a-z0-9-]{0,31}$/,_s=/^c\d+$/,Gt=(e,t)=>`slot:${e}/${t}`;var ai=e=>e.pieces.filter(t=>!t.hidden),rr=e=>e.pieces.filter(t=>t.hidden),ym=e=>e.pieces.some(t=>t.hidden)?{...e,pieces:ai(e)}:e,ot=e=>typeof e=="string"?e:e.kind,Te=e=>typeof e=="string",xm=e=>io.includes(e);function ir(e,t){return t==="wrapper"&&(e==="header"||e==="navigation")?"wrapper":`${e}:${t}`}var li=(e,t)=>e.r-t.r||e.c-t.c,km=e=>e.reduce((t,o)=>Math.max(t,o.r+o.h-1),0);function Wo(e){let t={cols:e.cols,gapX:e.gapX??12,gapY:e.gapY??8,rowMin:e.rowMin??0};return e.rows&&(t.rows=e.rows),t}function Ln(e,t,o,n=r=>r.cell){let r=[],i=[];e.forEach((s,a)=>{let l=n(s,a),c=si(l!==void 0?l:o[ot(s.entry)],t);c&&!r.some(d=>Cn(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=km(r.map(l=>l.cell))+1;a>He||r.push({...s,cell:{c:1,w:t,r:a,h:1}})}return r.sort((s,a)=>li(s.cell,a.cell))}function Kt(e){let t=e.default.map(o=>({id:o,entry:o}));return e.grid?{pieces:Ln(t,e.grid.cols,e.grid.place,()=>{}),grid:Wo(e.grid)}:{pieces:t}}function Uo(e,t,o,n){let r=e.parts[t];return(r&&e.layout?.boxes[Gt(r.part,n)])??Kt(o)}function Sm(e,t){let o=e.parts[t],n={};if(!o)return n;let r=`slot:${o.part}/`;for(let[i,s]of Object.entries(e.layout?.boxes??{}))i.startsWith(r)&&(n[i.slice(r.length)]=s);return n}function En(e,t){let o=e.parts[t],n=Object.fromEntries(Object.entries(Sm(e,t)).map(([r,i])=>[r,ym(i)]));return Object.keys(n).length?{...o,slots:n}:o}function Os(e,t,o){if(o){e.layout??={boxes:{}},e.layout.boxes[t]=o;return}e.layout&&(delete e.layout.boxes[t],Object.keys(e.layout.boxes).length||delete e.layout)}function ci(e){let t=new Set(Object.values(e.parts).map(o=>o?.part));for(let o of Object.keys(e.layout?.boxes??{})){let n=/^slot:([^/]+)\//.exec(o);n&&!t.has(n[1])&&Os(e,o,null)}}function Zt(e,t){let o=new Map;for(let n of Pe){let r=e.parts[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=ir(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:Uo(e,n,a,s)}),o.set(l,c)}}return o}function Cm(e){let t=new Map;for(let o of e)for(let n of o.def.default)t.set(n,(t.get(n)??0)+1);return t}function Id(e){let t=0;for(let o of e){let n=/^c(\d+)$/.exec(o.id);n&&(t=Math.max(t,Number(n[1])))}return`c${t+1}`}var xo=e=>e.flatMap(t=>t.arrangement.pieces);function di(e,t,o){let n=[],r=new Map;for(let i of Pe){let s=e.parts[i];if(!s)continue;let a=t.parts[s.part];if(!a){n.push(`${i}: unknown part ${s.part}`);continue}a.section!==i&&n.push(`${i}: ${s.part} is a ${a.section} part`),r.set(s.part,i)}for(let i of Object.keys(e.layout?.boxes??{})){let s=/^slot:([^/]+)\/([\w-]+)$/.exec(i);s?r.has(s[1])?t.parts[s[1]]?.slots[s[2]]||n.push(`${s[1]} has no slot "${s[2]}"`):n.push(`box "${i}": ${s[1]} is not picked`):n.push(`unknown box "${i}"`)}for(let[i,s]of Zt(e,t))o&&!o.has(i)||n.push(...Lm(i,s));return n}function Lm(e,t){let o=[],n=Cm(t),r=new Map,i=new Set;for(let{section:s,slot:a,def:l,arrangement:c}of t){let d=`${s}/${a}`,u=c.pieces;u.length>at&&o.push(`${d}: more than ${at} pieces`);let p=new Set;for(let h of u){let b=ot(h.entry);l.kinds.includes(b)||o.push(`${d}: does not take "${b}"`),Te(h.entry)?(xm(b)&&o.push(`${d}: "${b}" needs its settings`),(h.id!==b||!Rs.test(h.id))&&o.push(`${d}: piece "${b}" has id "${h.id}"`),r.set(b,(r.get(b)??0)+1)):(_s.test(h.id)||o.push(`${d}: buyer-made piece has id "${h.id}"`),i.has(h.id)&&o.push(`${e}: id "${h.id}" is used twice`),i.add(h.id),h.settings&&o.push(`${d}: "${h.id}" takes no settings`)),p.has(h.id)&&o.push(`${d}: id "${h.id}" is used twice`),p.add(h.id)}if(c.grid){let h=c.grid;h.cols>=1&&h.cols<=so||o.push(`${d}: ${h.cols} columns`),h.rows!==void 0&&!(h.rows>=1&&h.rows<=He)&&o.push(`${d}: ${h.rows} rows`),h.gapX>=0&&h.gapX<=Sn&&h.gapY>=0&&h.gapY<=Sn||o.push(`${d}: gaps out of range`),h.rowMin>=0&&h.rowMin<=ni||o.push(`${d}: row height out of range`);let b=ai(c);b.forEach(($,k)=>{let O=$.cell;if(!O)return o.push(`${d}: "${$.id}" has no cell`);(O.c<1||O.w<1||O.c+O.w-1>h.cols||O.r<1||O.h<1||O.r+O.h-1>He)&&o.push(`${d}: "${$.id}" sits outside the grid`),b.slice(0,k).forEach(E=>{E.cell&&Cn(E.cell,O)&&o.push(`${d}: "${E.id}" and "${$.id}" overlap`)});let A=b[k-1]?.cell;A&&li(A,O)>0&&o.push(`${d}: pieces are not in reading order`)});for(let $ of rr(c)){let k=$.cell;k&&(k.c<1||k.w<1||k.c+k.w-1>h.cols||k.r<1||k.h<1||k.r+k.h-1>He)&&o.push(`${d}: "${$.id}" sits outside the grid`)}let f=c.pieces.findIndex($=>$.hidden);f>=0&&c.pieces.slice(f).some($=>!$.hidden)&&o.push(`${d}: hidden pieces come last`)}else for(let h of c.pieces)h.cell&&o.push(`${d}: "${h.id}" has a cell in a flow spot`)}for(let[s,a]of r)a>Math.max(1,n.get(s)??0)&&o.push(`${e}: "${s}" shows ${a} times`);return o}var Ps={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Fd(e,t){return!Ps[t]||!/^\s*<a[\s>]/.test(e)?e:e.replace(/<a\b/,`<a data-mw-icon="${t}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Bd(e){return e.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var Em=e=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${e.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,$m={round:"999px",soft:"8px",square:"0"};function Dd(e){if(!e)return[];let t=e.show==="icons",o=e.size?`${e.size}px`:t?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(Ps))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${Em(i)};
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
  border-radius: ${$m[e.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}function ko(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function zs(e,t){let o=e.fields[t];return o?`<!-- |field_${o}| -->`:null}function Nd(e,t){let o=t.slice(4);if(!(o in e))throw new Error(`Missing renderer value {{${t}}}`);return e[o]}function Hd(e,t,o){if(o.includes("|"))return o.split("|").some(n=>Hd(e,t,n));if(o.startsWith("raw:"))return Nd(t,o).trim()!=="";if(o.startsWith("field:"))return zs(e,o.slice(6))!==null;if(o==="board.tagline")return e.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!e.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function qo(e,t,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=e;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Hd(t,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return Nd(o,s);if(s==="board.name")return ko(t.board.name);if(s==="board.tagline")return ko(t.board.tagline);if(s.startsWith("field:")){let a=zs(t,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=zs(t,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function jd(e){return new Set(Object.keys(e.tokens.elements??{}))}var Is=e=>`[data-mw-el="${e}"]`;function pi(e,t){return typeof e=="string"?ri[e].css:e[t]}var Am={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},Mm={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},Tm={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},Rm={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},vt=e=>`${Math.round(e*100)/100}px`,_m=e=>/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`;function Om(e){let t=[];if(e.hide&&t.push("display: none"),e.font&&t.push(`font-family: ${_m(e.font)}, var(--font-body)`),e.size!==void 0&&t.push(`font-size: ${vt(e.size)}`),e.weight!==void 0&&t.push(`font-weight: ${e.weight}`),e.italic!==void 0&&t.push(`font-style: ${e.italic?"italic":"normal"}`),e.underline!==void 0&&t.push(`text-decoration-line: ${e.underline?"underline":"none"}`),e.case){let[o,n]=Rm[e.case];t.push(`${o}: ${n}`),e.case==="small"&&t.push("text-transform: none")}return e.spacing!==void 0&&t.push(`letter-spacing: ${vt(e.spacing)}`),e.lineHeight!==void 0&&t.push(`line-height: ${e.lineHeight}`),e.align&&t.push(`text-align: ${e.align}`),e.padX!==void 0&&t.push(`padding-left: ${vt(e.padX)}`,`padding-right: ${vt(e.padX)}`),e.padY!==void 0&&t.push(`padding-top: ${vt(e.padY)}`,`padding-bottom: ${vt(e.padY)}`),e.radius!==void 0&&t.push(`border-radius: ${vt(e.radius)}`),e.shadow&&t.push(`box-shadow: ${Am[e.shadow]}`),e.opacity!==void 0&&t.push(`opacity: ${e.opacity}`),e.textShadow&&t.push(e.textGradient?`filter: ${Tm[e.textShadow]}`:`text-shadow: ${Mm[e.textShadow]}`),e.width!==void 0&&t.push(`width: ${vt(e.width)}`,"max-width: 100%"),e.ratio&&e.ratio!=="free"&&t.push(`aspect-ratio: ${Pm[e.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),e.ratio==="free"&&t.push("aspect-ratio: auto","height: auto"),e.ratio==="circle"?t.push("border-radius: 50%"):e.ratio&&e.radius===void 0&&t.push("border-radius: 0"),e.focus&&t.push(`object-position: ${e.focus}`,`background-position: ${e.focus}`),t.push(...Bm(e)),t}var Pm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function zm(e){let t=[];return e.ratio&&e.ratio!=="free"?t.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(e.ratio==="free"||e.width!==void 0)&&t.push("width: 100%","height: auto","max-width: none"),e.ratio&&t.push("border-radius: inherit"),e.focus&&t.push(`object-position: ${e.focus}`),t}function Fs(e,t,o){let n=[];e.color&&n.push(`color: ${pi(e.color,t)}`);let r=o??Go,i=!e.gradient&&e.background?pi(e.background,t):void 0,s=[];if(e.textGradient&&s.push({image:r(e.textGradient),size:"auto",clip:"text"}),e.texture)for(let[a,l]of Im(e.texture,t))s.push({image:a,size:l,clip:"padding-box"});if(e.gradient&&s.push({image:r(e.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),e.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(e.stroke&&n.push(`-webkit-text-stroke: ${vt(e.stroke.width*2)} ${pi(e.stroke.color,t)}`,"paint-order: stroke fill"),e.border){let a=e.border,l=`${vt(a.width)} ${a.style} ${pi(a.color,t)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function Im(e,t){let o=`color-mix(in srgb, var(--color-text) ${Math.round(e.strength*100)}%, transparent)`;switch(e.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=t==="dark"?1:0,r=Math.round(e.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Wd(i),"160px 160px"]]}}}var Wd=e=>`url("data:image/svg+xml,${e.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,Fm={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Vd(e,t){let o=`<path d='${Fm[e]}'/>`;return Wd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${t?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function Bm(e){let t=e.edge;if(!t)return[];let o=t.size,n=`${o*2}px ${o}px`,r=`${Vd(t.shape,!0)} top center / ${n} repeat-x`,i=`${Vd(t.shape,!1)} bottom center / ${n} repeat-x`,s=(d,u)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${u}px) no-repeat`,a=t.side==="bottom"?[i,s("top",o-1)]:t.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(e.padY??6)+o;return t.side!=="top"&&l.push(`padding-bottom: ${vt(c)}`),t.side!=="bottom"&&l.push(`padding-top: ${vt(c)}`),l}var Bs=(e,t)=>t.length?`${e} {
${t.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function Ud(e){let t=[],o=e.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(e.tokens.elements??{}))if(t.push(Bs(Is(i),[...Om(s),...Fs(s,n)])),t.push(Bs(`${Is(i)} img`,zm(s))),o[r]){let a=Fs(s,n).join(),l=Fs(s,r);l.join()!==a&&t.push(Bs(`:root[data-theme="${r}"] ${Is(i)}`,l))}return t.filter(Boolean)}function ui(e){return/^[\w-]+$/.test(e)?e:`'${e.replace(/'/g,"")}'`}function hi(e){return`${Math.round(e*1e3)/10}%`}function sr(e){let t=e.tokens.backdrop?.kind;return t==="gradient"&&e.tokens.backdrop?.gradient?"gradient":t==="plain"?"plain":e.images.background?"photo":"plain"}function yt(e){return(e.stops?.length?[...e.stops]:[{color:e.from,at:0},{color:e.to,at:100}]).sort((o,n)=>o.at-n.at)}function Go(e,t=1){let o=i=>t>=1?i:`color-mix(in srgb, ${i} ${hi(t)}, transparent)`,n=yt(e).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${e.x??50}% ${e.y??50}%`;return e.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:e.shape==="conic"?`conic-gradient(from ${e.angle}deg ${r}, ${n})`:`linear-gradient(${e.angle}deg, ${n})`}function Dm(e){let t=[];for(let[o,n]of Object.entries(e)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${lt(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${Go(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&t.push(`#logo .mw-box-header {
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
}`))}return t}function Nm(e){if(e.gradient)return Go(e.gradient,e.strength);let t=`color-mix(in srgb, ${e.color} ${hi(e.strength)}, transparent)`;return`linear-gradient(${t}, ${t})`}function Ds(e,t,o,n,r){return[...n?[`--bg-image: ${Go(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${t.brightness}) saturate(${t.saturation});`],...r&&!n?[`--bg-image: ${Nm(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${e.background};`,`--color-white: ${e.surface};`,`--color-accent: ${e.surfaceAlt};`,`--color-primary: ${e.accent};`,`--color-on-primary: ${e.onAccent};`,`--color-secondary: ${e.link};`,`--color-text: ${e.text};`,`--color-text-light: ${e.textMuted};`,`--color-link: ${e.link};`,`--color-link-hover: ${e.accent};`,`--color-border: ${e.border};`,`--color-border-dark: ${e.borderStrong??`color-mix(in srgb, ${e.border} 70%, ${e.text})`};`,`--color-card-bg: color-mix(in srgb, ${e.card??e.surfaceAlt} ${hi(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${e.panel??e.surface} ${hi(o.panel)}, transparent);`]}var Hm={compact:.75,cozy:1,spacious:1.3},Vm={none:0,soft:.08,strong:.25};function lt(e){return`${Math.round(e*100)/100}px`}function qd(e){let t=e.tokens,o=t.typography,n=Hm[t.shape.density],r=Vm[t.shape.shadow],i=[`--font-decorative: ${ui(o.headingFont)}, serif;`,`--font-display: ${ui(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ui(o.bodyFont)}, sans-serif;`,`--font-size-base: ${lt(o.baseSizePx)};`,`--font-size-small: ${lt(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${lt(o.baseSizePx)};`,`--font-size-large: ${lt(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${lt(4*n)};`,`--spacing-sm: ${lt(8*n)};`,`--spacing-md: ${lt(16*n)};`,`--spacing-lg: ${lt(24*n)};`,`--spacing-xl: ${lt(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${lt(t.shape.radiusPx)};`,`--radius-md: ${lt(t.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${lt(t.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${e.images.background&&sr(e)==="photo"?`url("${e.images.background}")`:"none"};`,`--header-image: ${e.images.header?`url("${e.images.header}")`:"none"};`],s=t.themes,a=s[s.defaultTheme],l=[],c=[],d=t.backgroundDim,u=f=>sr(e)==="gradient"?t.backdrop.gradient[f]:void 0,p=f=>{let $=t.backdrop?.overlay?.[f];return $&&e.images.background&&sr(e)==="photo"&&$.strength>0?{photo:e.images.background,layer:$}:void 0};l.push(`:root {
  ${[...i,...Ds(a,d[s.defaultTheme],t.panelOpacity[s.defaultTheme],u(s.defaultTheme),p(s.defaultTheme))].join(`
  `)}
}`);for(let f of["light","dark"]){let $=s[f];$&&l.push(`:root[data-theme="${f}"] {
  ${Ds($,d[f],t.panelOpacity[f],u(f),p(f)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let f of["light","dark"]){let $=s[f];l.push(`@media (prefers-color-scheme: ${f}) {
  :root:has(#redirect-screen) {
    ${Ds($,d[f],t.panelOpacity[f],u(f),p(f)).join(`
    `)}
  }
}`)}let h=f=>Object.entries(t.groupColors).map(([$,k])=>`--group-${$}: ${typeof k=="string"?k:k[f]};`);if(Object.keys(t.groupColors).length){l.push(`:root {
  ${h(s.defaultTheme).join(`
  `)}
}`);for(let f of["light","dark"])s[f]&&l.push(`:root[data-theme="${f}"] {
  ${h(f).join(`
  `)}
}`)}for(let f of Object.keys(t.groupColors)){let $=`.group-${f}`;l.push(`${$},
${$} a:link,
${$} a:visited,
${$} a:hover,
${$} a:focus,
${$} a:active {
  color: var(--group-${f});
}`)}l.push(...Dm(t.covers??{})),l.push(...Dd(t.menuIcons)),c.push(...Ud(e));let b={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[f,$]of Object.entries(t.shape.corners??{})){let k=Jr.filter(E=>$[E]!==void 0);if(!k.length)continue;let O=k.map(E=>`  border-${b[E]}-radius: ${lt($[E])} !important;`).join(`
`),A=f==="header"||f==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${f} {
${O}${A}
}`)}for(let[f,$]of Object.entries(t.avatars??{})){let k=Wm($);k.length&&l.push(`.mw-av-${f} img:not([aria-hidden="true"] img) {
${k.map(O=>`  ${O} !important;`).join(`
`)}
}`)}for(let[f,$]of Object.entries(t.typography.spotFonts??{})){let k=Yc[f];k&&l.push(`${k} {
  font-family: ${ui($)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Gd(e){let t=e.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([t.headingFont,t.bodyFont,t.labelFont,...Object.values(t.spotFonts??{}),...Object.values(e.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var jm={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Wm(e){let t=[],o=`var(${jm[e.frameColor??"border"]})`;return e.shape==="square"&&t.push("border-radius: 0"),e.shape==="rounded"&&t.push("border-radius: 14px"),e.shape==="arch"&&t.push("border-radius: 999px 999px 0 0"),e.shape==="circle"&&t.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(e.shape==="arch"||e.focus)&&t.push("object-fit: cover"),e.focus&&t.push(`object-position: center ${e.focus}`),e.frame==="none"&&t.push("border: 0","outline: 0"),e.frame==="thin"&&t.push(`border: 2px solid ${o}`,"outline: 0"),e.frame==="thick"&&t.push(`border: 5px solid ${o}`,"outline: 0"),e.frame==="double"&&t.push(`border: 6px double ${o}`,"outline: 0"),e.frame==="floating"&&t.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),e.frameColor&&!e.frame&&t.push(`border-color: ${o}`,`outline-color: ${o}`),e.frame&&e.frame!=="none"&&t.push("box-sizing: border-box"),[...new Set(t)]}var Hs=["none","botanical","celestial","deco","minimal"];function Um(e){let t=e+1831565813>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var we=e=>Number(e.toFixed(2));function xt(e,t,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${e} ${t}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Ke(e,t,o,n,r){let i=o*Math.PI/180,s=e+Math.cos(i)*n,a=t+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,u=(e+s)/2,p=(t+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${we(e)} ${we(t)} Q${we(u+c)} ${we(p+d)} ${we(s)} ${we(a)} Q${we(u-c)} ${we(p-d)} ${we(e)} ${we(t)}Z"/>`;let h=-Math.sin(i)*.45,b=Math.cos(i)*.45,f=($,k,O)=>`M${we(e+$)} ${we(t+k)} Q${we(u+c*O+$)} ${we(p+d*O+k)} ${we(s)} ${we(a)} L${we(e+$)} ${we(t+k)}Z`;return`<path fill="#000" stroke="none" d="${f(h,b,1)} ${f(-h,-b,-1)}"/>`}function Ns(e,t,o){return`M${we(e-o)} ${we(t)} a${o} ${o} 0 1 0 ${we(o*2)} 0 a${o} ${o} 0 1 0 ${we(-o*2)} 0Z`}function $n(e,t,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,u=(s+c*180/o)*Math.PI/180;a.push(`${we(e+Math.cos(u)*d)} ${we(t+Math.sin(u)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${Ns(e,t,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function qm(e,t){let o=t>.6,n=1+Math.round(t*3),r=e()<.5,i=e()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=Ke(12,16,-60,9,o)+Ke(12,12,-120,9,o):s+=Ke(12,18,-35,8,o)+Ke(12,14,-145,8,o)+Ke(12,10,-90,7,o),r&&t>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let u=d*(70/(n+1));a+=Ke(100-u-10,10,-150-e()*20,8,o),a+=Ke(100+u+10,10,-30+e()*20,8,o)}let l=Math.floor(e()*3);if(l===0)a+=Ke(100,12,-90,10,o)+Ke(100,12,-45,9,o)+Ke(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ke(100,16,-60,12,o)+Ke(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Ke(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${Ns(100,12,3)} ${Ns(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ke(6,30,-20,9,o)+Ke(18,8,70,9,o),t>.4&&(c+=Ke(9,18,-45,8,o)+Ke(30,6,30,8,o)),{divider:xt(200,24,a),mark:xt(24,24,s),corner:xt(48,48,c)}}function Gm(e,t){let o=[4,5,6,8][Math.floor(e()*4)],n=e()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+$n(19,6,4,2.6,.9):$n(12,12,o,10,o>5?4.5:4,t>.6?1.6:0),i=2+Math.round(t*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=$n(d,12+(e()-.5)*6,4,1.8+e()*1.4,.7),s+=$n(200-d,12+(e()-.5)*6,4,1.8+e()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':$n(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(t*3);for(let c=0;c<=l;c++){let d=c/l,u=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,p=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=$n(u,p,4,c%2?2:3.2,.9)}return{divider:xt(200,24,s),mark:xt(24,24,r),corner:xt(48,48,a)}}function Km(e,t){let o=3+Math.round(t*4),n=e()<.6,r=(d,u,p)=>{let b="";for(let f=0;f<o;f++){let $=Math.PI-f*Math.PI/o-(f===0?0:.035),k=Math.PI-(f+1)*Math.PI/o+(f===o-1?0:.07/2);b+=`M${we(d)} ${we(u)} L${we(d+Math.cos($)*p)} ${we(u-Math.sin($)*p)} A${p} ${p} 0 0 1 ${we(d+Math.cos(k)*p)} ${we(u-Math.sin(k)*p)}Z `}return`<path fill="#000" stroke="none" d="${b.trim()}"/>`},i=(d,u,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${u-p} L${d+p} ${u} L${d} ${u+p} L${d-p} ${u}Z M${d} ${u-p/2} L${d+p/2} ${u} L${d} ${u+p/2} L${d-p/2} ${u}Z M${d} ${u-p/5} L${d+p/5} ${u} L${d} ${u+p/5} L${d-p/5} ${u}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),t>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(t*2),c="";for(let d=0;d<l;d++){let u=4+d*6;c+=`<path stroke-width="1.2" d="M${u} 44 V${u} H44"/>`}return t>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:xt(200,24,a),mark:xt(24,24,s),corner:xt(48,48,c)}}function Zm(e,t){let o=["dot","diamond","bracket"][Math.floor(e()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);t>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),t>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return t>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:xt(200,24,i),mark:xt(24,24,r),corner:xt(48,48,s)}}function Kd(e){let t=e.family;if(!Hs.includes(t))throw new Error(`Unknown ornament family "${e.family}"`);if(t==="none"||e.amount<=0&&!e.places)return null;let o=Um(e.seed),n=Math.min(1,Math.max(0,e.ornate??.5)),r=t==="botanical"?qm(o,n):t==="celestial"?Gm(o,n):t==="deco"?Km(o,n):Zm(o,n);return{...r,corner:Xm(r.corner)}}function Xm(e){return e.replace(/stroke-width="([\d.]+)"/g,(t,o)=>`stroke-width="${we(Number(o)*1.9)}"`)}var Ym=["forums","posts","profile","topics","members","stats"];function ar(e){let t={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(e.family==="none")return t;if(e.places)return e.places;if(e.amount<=0)return t;let o=Jm(e.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Ym]:[]}}function Zd(e){let t=[];for(let o of["header","headings","posts","marks"])e[o]&&t.push(`mw-orn-${o}`);return e.corners.length&&t.push("mw-orn-corners",...e.corners.map(o=>`mw-orn-corners-${o}`)),t}function Jm(e){return e<=0?"none":e<.4?"light":e<.75?"medium":"heavy"}var Qm=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Xd(e,t){return Qm.test(t)?t.length>6e3?`${e} ornament is too large`:null:`${e} ornament uses elements outside the shape grammar`}function mi(e){return`url("data:image/svg+xml,${encodeURIComponent(e).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function ef(e,t,o){let n=t.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${t.id} has no option "${i}"`);let r=t.bodyClass?[t.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${t.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${e.toLowerCase()}-${i}-${String(a)}`)}return r}function Yd(e,t,o){return(e.parts.navigation.modifiers.place??t.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var tf=["above","under","left","right","footer"];function Jd(e){let t=Object.fromEntries(tf.map(n=>[`zone-${n}`,""]));return{header:e.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(t[`zone-${r}`]+=i),"")),...t}}function of(e){let t=e.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:t.spot,look:t.look,light:t.custom?.light??"",dark:t.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Qd(e,t,o){let n=[],r=Pe.flatMap(k=>ef(k,t[k].manifest,e.parts[k].modifiers));for(let k of Pe)r.push(`mw-part-${k}-${e.parts[k].part.split(".").pop()}`);let i=e.tokens.forumImages,s=i.style==="auto"?t.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?t.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let u=e.tokens.ornament,p=Kd(u);p&&r.push(`mw-ornament-${u.family}`,...Zd(ar(u)));for(let[k,O]of Object.entries(p??{})){let A=Xd(k,O);A&&n.push({check:"ornament",message:A})}let h=p?`:root {
  --orn-divider: ${mi(p.divider)};
  --orn-mark: ${mi(p.mark)};
  --orn-corner: ${mi(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,b=e.tokens.themes,f={"theme-init":o.themeInit.trim(),"fonts-href":Gd(e),"body-class":r.join(" "),"theme-toggle":b.light&&b.dark?"yes":"",phonebar:(e.parts.navigation.modifiers.phonebar??t.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":qo(o.baseJs,e,{"default-theme":b.defaultTheme,"toggle-config":of(e)}).trim(),"native-script":o.nativeJs.trim()};return{css:[qd(e),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,h+o.css.ornament,...Pe.map(k=>t[k].css)].join(`
`),bodyClasses:r,raw:f,issues:n}}function ep(e){let t=Object.fromEntries(Object.entries(e.blocks).filter(o=>typeof o[1]=="string"));return{label:e.label,template:e.template,kinds:Object.keys(t),blocks:t,default:[...e.default],axis:e.axis??"column",...e.grid?{grid:e.grid}:{}}}var tp=(e,t)=>t.length&&e.wrap?`${e.wrap[0]}${t.join(`
`)}${e.wrap[1]}`:t.join(`
`),op=e=>typeof e=="string"?e:e.kind;function nf(e,t){return e.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${t}`)}function np(e,t,o,n){let r=(s,a)=>{let l=o(s);return e.template==="wrapper"&&(l=Fd(l,op(s.entry))),a&&(l=a(l)),n&&(l=nf(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${op(s.entry)}"`)),l};if(t.grid){if(!t.pieces.length&&!n)return"";let s=t.grid,a=e.grid??jo,l=t.pieces.map(u=>u.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Ts(l)),fill:!!a.fill&&!!e.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=t.pieces.map(u=>r(u,p=>{let{attrs:h,style:b}=zd(u.cell);return rf(p,h,b)}));return tp(e,[`${Pd(c,n,!e.grid)}
${d.join(`
`)}
</div>`])}if(n&&!t.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=t.pieces.map(s=>r(s));return tp(e,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function rf(e,t,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(e);if(!n)return e;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return e.slice(0,n.index)+`<${n[1]} ${t} style="${s}"${i}${n[3]}>`+e.slice(n.index+n[0].length)}var rp=/\{\{label:(\w+)\|([^}]*)\}\}/g,sf=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function af(e){return[...e.matchAll(rp)].map(t=>({role:t[1],label:t[2]}))}function ip(e,t,o){let n=new Set(t.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${e} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!qt(r))throw new Error(`${e}: bad words for a fact`);if(t.length&&t.every(r=>o.hide?.includes(r.role)))throw new Error(`${e} hides every fact. Take the piece out instead.`)}function lf(e,t){let o=new Set(t?.hide??[]);return e.replace(sf,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(rp,(n,r,i)=>t?.labels?.[r]!==void 0?ko(t.labels[r]):i)}function cf(e,t){let o=new Set(t?.hide??[]);return e.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>t?.labels?.[r]!==void 0?ko(t.labels[r]):i)}var fi=e=>typeof e=="string"?e:e.kind,df=e=>io.includes(e),pf={fact:"fact",link:"link"},sp=e=>typeof e=="string"||e.kind==="text"?void 0:e.style;function Vs(e,t){let o=fi(t);return sp(t)?pf[o]:e.blocks[o]}var uf=e=>sp(e)?`${fi(e)}-styled`:fi(e);function hf(e){if(typeof e=="string")throw new Error(`"${e}" needs its settings`);if(e.kind==="text"){if(!kn(e.text))throw new Error("Bad words for a text piece");return}if(!qt(e.label))throw new Error(`Bad label for a ${e.kind}`);if(e.kind==="fact"&&!(Number.isInteger(e.field)&&e.field>=1&&e.field<=ud))throw new Error(`Bad field number ${String(e.field)}`);if(e.kind==="link"&&!xn(e.href))throw new Error("Bad link address");let t=e.kind==="fact"?dd:pd;if(e.style!==void 0&&!Object.hasOwn(t,e.style))throw new Error(`Bad style for a ${e.kind}`)}function ap(e,t,o){return typeof t=="string"?e:e.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(t.kind==="text"){if(s==="text")return ko(t.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return ko(t.label);if(s==="style")return t.style?` mwb-s-${t.style}`:"";if(s==="href"&&t.kind==="link")return ko(t.href);if(s==="value"&&t.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(t.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${t.kind}`)})}var mf=/\{\{slot:([\w-]+)\}\}/g;function gi(e,t){let o=e.slots??{};for(let r of Object.keys(t.slots??{}))if(!(r in o))throw new Error(`${e.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=t.slots?.[r]??Kt(ep(i));if(s.pieces.length>at)throw new Error(`${e.id} slot "${r}" holds more than ${at} pieces`);let a=new Set;for(let l of s.pieces){let c=fi(l.entry);if(!(c in Ut))throw new Error(`Unknown piece "${c}"`);if(!i.blocks[c])throw new Error(`${e.id} slot "${r}" cannot hold "${c}"`);if(df(c)){hf(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(c))throw new Error(`${e.id} slot "${r}" holds "${c}" twice`);a.add(c)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${e.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function ff(e,t,o){let n=e.slots?.[t];if(!n)throw new Error(`${e.id} uses {{slot:${t}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${e.id} slot "${t}" sits in ${o}, not ${n.template}`);return n}function lp(e,t,o,n,r,i=!1){let s=gi(o,n),a=e,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(mf,(d,u)=>{if(l.has(u)&&t!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return l.add(u),c(u)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let u=ff(o,d,t);return np(u,s[d],p=>{let h=r(Vs(u,p.entry));return typeof p.entry!="string"?ap(h,p.entry,b=>`<!-- |field_${b}| -->`):(p.settings&&ip(`${o.id} slot "${d}" ${p.entry}`,af(h),p.settings),lf(h,p.settings))},i?`${o.section}/${d}`:void 0)}}function cp(e,t,o,n=!1){if(!e.includes("<mw-slotset"))return e;let r=gi(t,o);return e.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,s,a)=>{let l=new Map;for(let h of a.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))l.set(h[1],h[2]);let c=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(a)?.[1],d=c?JSON.parse(c):{},u=r[s];if(!u)throw new Error(`${t.id} has no slot "${s}"`);let p=t.slots[s];return np(p,u,h=>{let b=l.get(uf(h.entry))??"";return typeof h.entry!="string"?ap(b,h.entry,f=>d[f]??""):(h.settings&&ip(`${t.id} slot "${s}" ${h.entry}`,[...b.matchAll(/<mw-f k="(\w+)">/g)].map(f=>({role:f[1],label:""})),h.settings),cf(b,h.settings))},n?`${t.section}/${s}`:void 0)})}function dp(e,t,o,n){if(!e.slots)return t;let r=gi(e,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)i.add(Vs(e.slots[a],c.entry));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[t,...s].join(`
`):t}function pp(e,t,o){let n={...e.fields};if(!e.slots)return n;let r=gi(e,t);for(let[i,s]of Object.entries(r))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,u]of Object.entries(o(Vs(e.slots[i],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...u,label:c.labels[d]}:u);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function up(e){return Object.values(e.covers??{}).some(t=>t?.fill==="field")}var hp=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function mp(e){let t=Vo[e];return t.size==="large"?`<div class='button-large${e==="closed"?" closed":""}'>${t.label}</div>`:`<span class='button-small'>${t.label}</span>`}function gf(e,t){let o=Vo[e],n=hp(t?.words?.trim()||o.label),r=t?.emoji?.trim(),i=t&&r&&ei(r)?t.show:"words";if(i==="words"&&n===o.label)return mp(e);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",e==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${hp(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${e}'>${l}${c}</${s}>`}function fp(e,t){if(!t)return e;for(let o of Qr){let n=gf(o,t[o]),r=mp(o);n!==r&&(e=bf(e,r,n))}return e}function bf(e,t,o){return e.split(t).join(o).split(t.replace(/'/g,'"')).join(o)}var wf=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function gp(e,t){return t==="all"?e:e.replace(wf,(o,n)=>t.has(n)?o:"")}function bp(e,t,o,n={}){let r={};for(let h of Pe){let b=e.parts[h].part,f=t.parts[b];if(!f)throw new Error(`Preview data for ${b} is not loaded`);if(f.manifest.section!==h)throw new Error(`${b} is a ${f.manifest.section} part, not ${h}`);r[h]=f}let i=Object.fromEntries(Pe.map(h=>{let b=r[h];return[h,{manifest:b.manifest,css:dp(b.manifest,b.css,En(e,h),f=>b.blocks[f]?.css??"")}]})),s=Qd(e,i,{...t.base,wrapper:""}),a=h=>r[h].pages[o],l={...t.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=h=>{let b=Pe.find(O=>r[O].manifest.slot===h),f=b?a(b):void 0,$=f?.wrapper;if(!b||!$)return"";let k=r[b];return qo(lp($,"wrapper",k.manifest,En(e,b),O=>f.blocks?.[O]??k.blocks[O]?.html??"",n.markPieces),e,l)},d=Pe.map(h=>{let b=a(h)?.crumbs;return b?qo(b,e,l):""}).join(""),u=t.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(h,b,f)=>{let $=a(b),k=$?.regions[Number(f)];if(k===void 0)throw new Error(`${r[b].manifest.id} has no region ${f} on the ${o} page`);let O=b;return qo(cp(k,r[O].manifest,En(e,O),n.markPieces),e,$.values)}),p=qo(t.page.shell,e,{...s.raw,...l,"core-BOARD":u,...Jd(c("header")),...Yd(e,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return p=gp(p,n.inspect?"all":jd(e)),e.tokens.menuIcons||(p=Bd(p)),p=fp(p,e.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:s.issues}}var wp="A-Za-z0-9_-",js=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,bi=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function vp(e,t){return e.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${t(n)}`:o)}function yp(e,t=Math.random){let o=new Set;for(let p of e.matchAll(js))for(let h of p[3].split(/\s+/))h&&o.add(h);let n=new Set,r=[];for(let p of e.matchAll(bi)){vp(p[2],h=>(n.add(h),h));for(let h of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(h[1])}let i=e.replace(bi,"").replace(js," "),s=p=>new RegExp(`(^|[^${wp}])${p.replace(/[-]/g,"\\-")}($|[^${wp}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||r.some(b=>p.includes(b))||s(p))continue;let h;do h="x"+Math.floor(t()*36**5).toString(36).padStart(5,"0");while(c.has(h));c.add(h),l.set(p,h),a[h]=p}let d=p=>l.get(p)??p;return{html:e.replace(js,(p,h,b,f)=>`${h}${b}${f.split(/(\s+)/).map(d).join("")}${b}`).replace(bi,(p,h,b,f)=>h+vp(b,d)+f),map:a}}function xp(e){return e.replace(bi,(t,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var wi=class extends Error{},ke=e=>{throw new wi(e)};function gt(e){let t=e.entry;return typeof t=="string"?Ut[t]??t:t.kind==="link"?`Link "${t.label}"`:t.kind==="fact"?`Fact "${t.label}"`:"Your words"}function Cp(e,t,o){let n=structuredClone(e),r=[],i=new Set;try{yf(n,t,o,r,i)}catch(a){if(a instanceof wi)return{ok:!1,reason:a.message};throw a}let s=di(n,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function mt(e,t,o,n){let r=e.parts[t.section],i=r&&o.parts[r.part]?.slots[t.slot];if(!r||!i)return ke(`There is no spot "${t.slot}" here`);let s=ir(t.section,i.template);return n.add(s),{spec:e,ref:t,pick:r,def:i,a:structuredClone(Uo(e,t.section,i,t.slot)),component:s}}function ft(e){let t=e.a,o=t.pieces.filter(r=>!r.hidden),n=t.pieces.filter(r=>r.hidden).map(({cell:r,...i})=>i);if(t.grid){o.sort((i,s)=>li(i.cell,s.cell));let r=o.reduce((i,s)=>Math.max(i,s.cell.r+s.cell.h-1),0);for(let i of n)r<He&&(i.cell={c:1,w:t.grid.cols,r:++r,h:1})}t.pieces=[...o,...n],Os(e.spec,Gt(e.pick.part,e.ref.slot),JSON.stringify(t)===JSON.stringify(Kt(e.def))?null:t)}var Lp=e=>{let{cell:t,...o}=e;return{...o,hidden:!0}},kp=(e,t)=>e.section===t.section&&e.slot===t.slot;function Ko(e,t){let o=e.a.pieces.findIndex(r=>r.id===t);if(o<0)return ke("That piece is not in this spot");let n=e.a.pieces[o];return{list:n.hidden?"held":"pieces",i:o,piece:n}}function Ws(e,t){let o=Ko(e,t);e.a.pieces.splice(o.i,1);let{cell:n,hidden:r,...i}=o.piece;return i}function Us(e,t,o,n){if(e.a.pieces.some(s=>s.id===t.id)&&ke(`${gt(t)} is already in this spot`),e.def.kinds.includes(ot(t.entry))||ke(`This spot does not take ${gt(t)}`),o.kind==="insert"){e.a.grid&&ke("This spot places pieces freely. Drop it on the cells.");let s=Math.max(0,Math.min(e.a.pieces.filter(a=>!a.hidden).length,Math.round(o.index)));e.a.pieces.splice(s,0,t);return}e.a.grid||ke("This spot keeps its pieces in order. Turn on Place freely first.");let r=si(o.cell,e.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>He)return ke("That place is outside the grid");vf(e,r,n),e.a.pieces.push({...t,cell:r})}function vf(e,t,o){let n=e.a.pieces.filter(r=>!r.hidden&&r.cell&&Cn(r.cell,t));if(n.length){e.a.pieces=e.a.pieces.map(r=>n.includes(r)?Lp(r):r);for(let r of n)o.push(`${gt(r)} went to Waiting`)}}function Sp(e,t,o,n,r){let i=Math.floor(t/e),s=1;return Array.from({length:e},(a,l)=>{let c=l===e-1?t-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function yf(e,t,o,n,r){switch(t.t){case"drop":{let i=mt(e,t.piece,o,r),s=kp(t.piece,t.target.slot),a=s?i:mt(e,t.target.slot,o,r);a.component!==i.component&&ke("Pieces stay in their own part of the skin");let l=Ws(i,t.piece.id);Us(a,l,t.target,n),ft(i),s||ft(a);return}case"add":{let i=mt(e,t.target.slot,o,r),s=structuredClone(t.entry);Te(s)||(s.kind==="link"?qt(s.label)&&xn(s.href):s.kind==="fact"?qt(s.label)&&Number.isInteger(s.field)&&s.field>0:kn(s.text))||ke("That piece needs its words checked");let a=Zt(e,o).get(i.component)??[],l=Te(s)?s:Id(xo(a));Us(i,{id:l,entry:s},t.target,n),ft(i);return}case"resize":{let i=mt(e,t.piece,o,r);if(!i.a.grid)return ke("Only pieces placed freely change size");let s=Ko(i,t.piece.id);s.list!=="pieces"&&ke("Place it first");let a=s.piece.cell,l={...a,c:Math.round(t.c??a.c),r:Math.round(t.r??a.r),w:Math.round(t.w),h:Math.round(t.h)};(l.c<1||l.r<1)&&ke("It does not fit there"),(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>He)&&ke("It does not fit there"),i.a.pieces.some(c=>!c.hidden&&c.id!==s.piece.id&&Cn(c.cell,l))&&ke("Not enough free room"),s.piece.cell=l,ft(i);return}case"align":{let i=mt(e,t.piece,o,r);if(!i.a.grid)return ke("Only pieces placed freely line up in their cells");let s=Ko(i,t.piece.id);s.list!=="pieces"&&ke("Place it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in t))continue;let c=t[l];c===void 0?delete a[l]:Mt.includes(c)?a[l]=c:ke("Unknown line-up")}s.piece.cell=a,ft(i);return}case"remove":{let i=mt(e,t.piece,o,r),s=Ko(i,t.piece.id);i.a.grid&&s.list==="pieces"?(i.a.pieces[s.i]=Lp(s.piece),n.push(`${gt(s.piece)} went to Waiting`)):Ws(i,t.piece.id),ft(i);return}case"unhold":{let i=mt(e,t.piece,o,r);Ko(i,t.piece.id).list!=="held"&&ke("That piece is not waiting");let s=Ws(i,t.piece.id);Us(i,s,{kind:"cell",slot:t.piece,cell:t.cell},n),ft(i);return}case"freeOn":{let i=mt(e,t.slot,o,r);if(i.a.grid)return ke("This spot already places pieces freely");let s=i.a.pieces;if(i.def.grid)i.a={pieces:Ln(s,i.def.grid.cols,i.def.grid.place,()=>{}),grid:Wo(i.def.grid)};else{let a=Wo(jo),l=[];if(i.def.axis==="column")s.forEach((c,d)=>l.push({...c,cell:{c:1,w:a.cols,r:d+1,h:1}}));else for(let c=0,d=1;c<s.length;c+=a.cols,d++){let u=s.slice(c,c+a.cols);Sp(u.length,a.cols,d,"start","center").forEach((p,h)=>l.push({...u[h],cell:p}))}i.a={pieces:l,grid:a}}ft(i);return}case"freeOff":{let i=mt(e,t.slot,o,r);if(!i.a.grid)return ke("This spot already keeps its pieces in order");let s=i.a.pieces.filter(a=>!a.hidden).map(({cell:a,...l})=>l);for(let{cell:a,hidden:l,...c}of i.a.pieces.filter(d=>d.hidden))Te(c.entry)?n.push(`${gt(c)} went back to Add pieces`):s.push(c);i.a={pieces:s},ft(i);return}case"split":{let i=mt(e,t.piece,o,r),s=Ko(i,t.piece.id);s.list!=="pieces"&&ke("Place it first");let a=ot(s.piece.entry),l=ti[a];if(!l)return ke(`${gt(s.piece)} does not split`);let c=Zt(e,o).get(i.component)??[],d=new Set(xo(c).map(p=>p.id)),u=l.filter(p=>i.def.kinds.includes(p)&&!d.has(p));if(u.length||ke("Nothing to split into here"),i.a.grid){let p=s.piece.cell;p.w<u.length&&ke(`Make it at least ${u.length} columns wide first`);let h=Sp(u.length,p.w,p.r,"start").map(b=>({...b,c:b.c+p.c-1,h:p.h}));i.a.pieces.splice(s.i,1,...u.map((b,f)=>({id:b,entry:b,cell:h[f]})))}else i.a.pieces.splice(s.i,1,...u.map(p=>({id:p,entry:p})));ft(i);return}case"settings":{let i=mt(e,t.piece,o,r),s=Ko(i,t.piece.id);Te(s.piece.entry)||ke("Edit this piece's words instead");let a=t.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&ke("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&qt(d))&&ke("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}ft(i);return}case"box":{let i=mt(e,t.slot,o,r);if(!i.a.grid)return ke("Turn on Place freely first");let s={...i.a.grid},a=t.box,l=(c,d,u)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=u;if((!l(a.cols,1,so)||!l(a.rows,1,He)||!l(a.gapX,0,Sn)||!l(a.gapY,0,Sn)||!l(a.rowMin,0,ni))&&ke("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,u=p=>{let h=Math.min(d,Math.floor((p.c-1)*d/c)+1),b=Math.max(1,Math.min(d-h+1,Math.round(p.w*d/c)));return{...p,c:h,w:b}};s.cols=d,i.a.pieces=[...Ln(i.a.pieces.filter(p=>!p.hidden),d,{},p=>u(p.cell)),...i.a.pieces.filter(p=>p.hidden)]}i.a.grid=s,ft(i);return}case"reset":{let i=mt(e,t.slot,o,r),s=(Zt(e,o).get(i.component)??[]).filter(p=>!kp(p,t.slot)),a=new Map;for(let p of Zt(e,o).get(i.component)??[])for(let h of p.def.default)a.set(h,(a.get(h)??0)+1);let l=new Map;for(let p of xo(s))Te(p.entry)&&l.set(p.id,(l.get(p.id)??0)+1);let c=Kt(i.def),d=p=>(l.get(p.id)??0)<Math.max(1,a.get(p.id)??0),u=c.pieces.filter(p=>!d(p));for(let p of u)n.push(`${gt(p)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},ft(i);return}}}var xf={start:"Start",center:"Middle",end:"End"},lr=null,de=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n};function Zo(e,t,o=!1){let n=de("button",{type:"button",class:"pv-btn tune-small","aria-label":t},e);return n.disabled=o,n}var kf=e=>e.reduce((t,o)=>Math.max(t,o.cell?o.cell.r+o.cell.h-1:0),0);function Ep(e,t,o,n,r={}){let i=de("div",{class:"tune-slot"});e.append(i);let s="id"in t?t.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[t.section],c=l&&n.parts[l.part]?.slots[t.slot];if(!l||!c)return;let d={section:t.section,slot:t.slot},u=Uo(o.spec(),t.section,c,t.slot),p=`${d.section}/${d.slot}`,h=r.label??c.label;i.classList.toggle("tune-grid",!!u.grid);let b=(E,K,X)=>{let re=o.dispatch(E);if(!re.ok){let D=K.querySelector(":scope > .tune-slot-error");D||K.append(D=de("p",{class:"tune-note tune-slot-error",role:"alert"})),D.textContent=re.reason;return}X&&(lr=`${p}/${X}`),i.isConnected&&a()};i.append(de("p",{class:"tune-slot-title"},`${h}: ${u.grid?"pieces placed freely":"pieces in order"}`));let f=de("div",{class:"tune-row tune-slot-free"}),$=de("input",{type:"checkbox",id:`free-${p.replace("/","-")}`});$.checked=!!u.grid,$.addEventListener("change",()=>b($.checked?{t:"freeOn",slot:d}:{t:"freeOff",slot:d},f)),f.append($,de("label",{for:$.id},"Place freely")),i.append(f);let k=de("ol",{class:"tune-slot-list"}),O=ai(u),A=rr(u);if((!s||!O.some(E=>E.id===s))&&(s=O[0]?.id??null),O.forEach((E,K)=>{let X={...d,id:E.id},re=gt(E),D=de("li",{tabindex:"0","data-piece":E.id,"aria-label":re});"id"in t&&E.id===t.id&&D.classList.add("tune-slot-focus"),D.append(de("span",{class:"tune-slot-name"},re));let W=de("div",{class:"tune-piece-tools"});if(u.grid){if(E.id!==s){let he=Zo("Place",`Place ${re}`);he.addEventListener("click",()=>{s=E.id,lr=`${p}/${E.id}`,a()}),W.append(he)}}else{let he=Zo("\u2191",`Move ${re} up`,K===0),pe=Zo("\u2193",`Move ${re} down`,K===O.length-1);he.addEventListener("click",()=>b({t:"drop",piece:X,target:{kind:"insert",slot:d,index:K-1}},D)),pe.addEventListener("click",()=>b({t:"drop",piece:X,target:{kind:"insert",slot:d,index:K+1}},D)),W.append(he,pe)}let q=Zo("Take out",`Take out ${re}`);q.addEventListener("click",()=>b({t:"remove",piece:X},D)),W.append(q),D.append(W),D.addEventListener("keydown",he=>{if(he.target!==D)return;let pe=E.cell,Se=null;if(!u.grid)he.key==="ArrowUp"&&K>0&&(Se={t:"drop",piece:X,target:{kind:"insert",slot:d,index:K-1}}),he.key==="ArrowDown"&&K<O.length-1&&(Se={t:"drop",piece:X,target:{kind:"insert",slot:d,index:K+1}});else if(pe){let rt={ArrowLeft:{c:pe.c-1},ArrowRight:{c:pe.c+1},ArrowUp:{r:pe.r-1},ArrowDown:{r:pe.r+1}}[he.key];rt&&(Se={t:"drop",piece:X,target:{kind:"cell",slot:d,cell:{...pe,...rt}}})}Se&&(he.preventDefault(),b(Se,D,E.id))}),u.grid&&E.cell&&E.id===s&&D.append(Sf(X,E.cell,u.grid.cols,b));let Ce=typeof E.entry=="string"?r.facts?.[ot(E.entry)]:void 0;Ce&&D.append(Cf(X,E.settings??{},Ce,b)),k.append(D)}),i.append(k),O.length||i.append(de("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),A.length&&u.grid){let E=de("div",{class:"tune-slot-held"},de("p",{class:"tune-slot-title"},"Waiting to be placed")),K=de("ul",{class:"tune-slot-list"});for(let X of A){let re={...d,id:X.id},D=gt(X),W=de("li",{tabindex:"0","data-piece":X.id,"aria-label":`${D}, waiting. Press Enter to place it.`}),q={c:1,w:u.grid.cols,r:kf(O)+1,h:1},Ce=()=>b({t:"unhold",piece:re,cell:q},W,X.id),he=Zo("Place",`Place ${D} in the first free row`);he.addEventListener("click",Ce),W.addEventListener("keydown",pe=>{pe.key==="Enter"&&pe.target===W&&(pe.preventDefault(),Ce())}),W.append(de("span",{class:"tune-slot-name"},D),de("div",{class:"tune-piece-tools"},he)),K.append(W)}E.append(K),i.append(E)}if(o.spec().layout?.boxes[Gt(l.part,t.slot)]){let E=de("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),K=de("div",{},E);E.addEventListener("click",()=>b({t:"reset",slot:d},K)),i.append(K)}if(lr?.startsWith(`${p}/`)){let E=lr.slice(p.length+1);lr=null,[...i.querySelectorAll("li[data-piece]")].find(K=>K.dataset.piece===E)?.focus()}};a()}function Sf(e,t,o,n){let r=de("div",{class:"tune-cell"}),i={section:e.section,slot:e.slot},s=l=>({t:"drop",piece:e,target:{kind:"cell",slot:i,cell:{...t,...l}}}),a=[["Column",t.c,1,o-t.w+1,l=>s({c:l})],["Width",t.w,1,o-t.c+1,l=>({t:"resize",piece:e,w:l,h:t.h})],["Row",t.r,1,1/0,l=>s({r:l})],["Height",t.h,1,1/0,l=>({t:"resize",piece:e,w:t.w,h:l})]];for(let[l,c,d,u,p]of a){let h=de("div",{class:"tune-row tune-stepper"},de("span",{},l)),b=Zo("\u2212",`${l} down`,c<=d),f=Zo("+",`${l} up`,c>=u);b.addEventListener("click",()=>n(p(c-1),h,e.id)),f.addEventListener("click",()=>n(p(c+1),h,e.id)),h.append(b,de("output",{"aria-label":l},String(c)),f),r.append(h)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=de("div",{class:"tune-row"}),u=de("select",{"aria-label":c});u.append(de("option",{value:""},"Fill its cells"),...Mt.map(p=>de("option",{value:p},xf[p]))),u.value=t[l]??"",u.addEventListener("change",()=>n({t:"align",piece:e,[l]:u.value||void 0},d,e.id)),d.append(de("label",{},c),u),r.append(d)}return r}function Cf(e,t,o,n){let r=de("details",{class:"tune-slot-piece"},de("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(t);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:e,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=de("div",{class:"tune-slot-fact"}),l=de("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!t.hide?.includes(s.role),l.addEventListener("change",()=>{let d=new Set(t.hide??[]);if(l.checked?d.delete(s.role):d.add(s.role),o.every(u=>d.has(u.role))){l.checked=!0;let u=r.querySelector(":scope > .tune-slot-error");u||r.append(u=de("p",{class:"tune-note tune-slot-error",role:"alert"})),u.textContent="Keep at least one fact. To show none, take the piece out.";return}i(u=>u.hide=o.map(p=>p.role).filter(p=>d.has(p)))});let c=de("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=t.labels?.[s.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();i(u=>{let p={...u.labels??{}};d&&d!==s.label?p[s.role]=d:delete p[s.role],u.labels=p})}),a.append(l,c),r.append(a)}return r.append(de("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}function vi(e){return e.split(/[:(]/)[0].trim()}var qs=e=>e.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(t=>t&&!["the","a","an","of","link","full","web","address","text","long"].includes(t));function Lf(e,t,o){let n=qs(o);if(!n.length)return 0;let r=[qs(vi(t)),qs(e.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function $p(e,t,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in e&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(e))if(!(s in n||s.startsWith("field_")))for(let l of t){let c=Lf(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function Ap(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(t=>Number.isInteger(t.id)&&t.id>0&&t.id<1e3?[{id:t.id,name:typeof t.name=="string"?t.name.slice(0,60):""}]:[])}catch{return[]}}var Ef={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function Mp(e,t){return Object.entries(e).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Ef[n.kind],field:r?Number(r[1]):t[o]??null}})}var cr=e=>e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Tp(e,t){let o=t.filter(i=>i.field!==null),n=t.filter(i=>i.field===null),r=i=>`<li><h3>${cr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${cr(i.about)}</p>`:""}<p class="kind">${cr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${cr(e)}: field sheet</title>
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
<h1>${cr(e)}: field sheet</h1>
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
`}var kt=4.5,Rp=12,Gs=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function pr(e,t){let o=e.tokens.themes[t];if(!o)return null;let n=e.tokens.panelOpacity[t];return{...o,panel:ho(o.background,o.panel??o.surface,n.panel),card:ho(o.background,o.card??o.surfaceAlt,n.card)}}function _p(e){let t=[];for(let o of["light","dark"]){let n=pr(e,o);if(!n)continue;for(let[i,s]of Gs){let a=Be(n[i],n[s]);a<kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${kt}:1`})}let r=e.tokens.backdrop?.kind==="gradient"?e.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=yt(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=Be(n.text,s.color);c<kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${kt}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(e.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Be(a,n[l]);c<kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${kt}:1`})}}for(let i of e.tokens.prefixes){let s=Be(i.color,n.surface);s<kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${kt}:1`})}}return t.push(...$f(e)),t}function dr(e,t,o){if(!t)return null;if(typeof t!="string")return t[o];let n=pr(e,o);return!n||t==="transparent"?null:t==="borderStrong"?n.borderStrong??ho(n.border,n.text,.5):n[t]??null}function Ks(e,t,o,n){let r=e.tokens.elements?.[t];if(!r||r.hide||!e.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?yt(r.gradient).map(l=>l.color):r.background?[dr(e,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=yt(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>Be(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?dr(e,r.color,o):n?.color||pr(e,o).text;return a?{ratio:Math.min(...s.map(l=>Be(a,l))),fg:a,bgs:s}:null}function $f(e){let t=[];for(let o of["light","dark"])for(let n of Object.keys(e.tokens.elements??{})){let r=Ks(e,n,o);r&&r.ratio<kt&&t.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${kt}:1`})}return t}function Af(e){let t=e.tokens.typography;return t.baseSizePx/t.scaleRatio}function Op(e){let t=Af(e);return t+1e-9<Rp?[{check:"font-floor",message:`Smallest text is ${t.toFixed(2)}px, the floor is ${Rp}px`}]:[]}var zp=/^#[0-9a-f]{6}$/,Mf=e=>zp.test(e);function yi(e){let t=e.trim().toLowerCase();return t.startsWith("#")||(t=`#${t}`),/^#[0-9a-f]{3}$/.test(t)&&(t=`#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`),zp.test(t)?t:null}function Pp(e){let t=parseInt(e.slice(1),16),o=(t>>16&255)/255,n=(t>>8&255)/255,r=(t&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function xi(e,t,o){let n=r=>{let i=(r+e/60)%6;return Math.round((o-o*t*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function Tf(e,t=7){let o=an(e);return Array.from({length:t},(n,r)=>xr({...o,l:92-77*r/(t-1)}))}function Rf(){try{let e=localStorage.getItem("musewith-brief"),t=e?JSON.parse(e).palette:[];return Array.isArray(t)?t.filter(o=>typeof o=="string"&&Mf(o)).slice(0,12):[]}catch{return[]}}var We=(e,t={},o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},ki=null;function Xo(e){let t=yi(e.value)??"#000000",o=Pp(t),n=We("div",{class:"cp"}),r=We("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${e.label}: ${t}. Change color`}),i=We("span",{class:"cp-chip","aria-hidden":"true"}),s=We("span",{class:"cp-code"});r.append(i,s);let a=We("div",{class:"cp-panel",role:"group","aria-label":`${e.label} color`});a.hidden=!0,n.append(r,a);let l=We("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=We("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=We("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),u=We("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=We("div",{class:"cp-tools"});p.append(u);let h=window.EyeDropper;if(h){let D=We("button",{type:"button",class:"cp-small"},"Pick from screen");D.addEventListener("click",()=>{new h().open().then(W=>{let q=yi(W.sRGBHex);q&&E(q)}).catch(()=>{})}),p.append(D)}let b=We("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),f=We("div",{class:"cp-reuse"}),$=We("p",{class:"cp-contrast","aria-live":"polite"}),k=We("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,p,We("p",{class:"cp-head"},"Lighter and darker"),b,f,$,k);let O=(D,W)=>{let q=We("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${W} ${D}`,"aria-label":`${W} ${D}`});return q.style.background=D,D===t&&q.setAttribute("aria-current","true"),q.addEventListener("click",()=>E(D)),q};function A(D=!1){i.style.background=t,s.textContent=t,r.setAttribute("aria-label",`${e.label}: ${t}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${xi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=t,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),D||(d.value=String(Math.round(o.h))),document.activeElement!==u&&(u.value=t),b.replaceChildren(...Tf(t).map((q,Ce)=>O(q,Ce<3?"Lighter":Ce>3?"Darker":"Middle")));let W=e.against?.();if(W){let q=Be(t,W.hex);$.textContent=`Against ${W.label}: ${q.toFixed(1)} to 1. ${q>=4.5?"Easy to read.":q>=3?"Fine for big text only.":"Hard to read."}`,$.className=`cp-contrast ${q>=4.5?"cp-ok":"cp-low"}`}else $.textContent=""}function E(D,W){t=D,o=W??Pp(D),A(!!W),e.onInput(t)}function K(){f.replaceChildren();let D=[["Your skin's colors",e.palette?.()??[]],["Your mood colors",Rf().map(W=>({label:"Mood color",hex:W}))]];for(let[W,q]of D){let Ce=new Set,he=q.flatMap(Se=>{let qe=yi(Se.hex);return!qe||Ce.has(qe)?[]:(Ce.add(qe),[{label:Se.label,hex:qe}])});if(!he.length)continue;let pe=We("div",{class:"cp-swatches",role:"list","aria-label":W});pe.append(...he.map(Se=>O(Se.hex,Se.label))),f.append(We("p",{class:"cp-head"},W),pe)}}let X=D=>{let W=l.getBoundingClientRect(),q=Math.min(1,Math.max(0,(D.clientX-W.left)/W.width)),Ce=1-Math.min(1,Math.max(0,(D.clientY-W.top)/W.height)),he={h:o.h,s:q,v:Ce};E(xi(he.h,q,Ce),he)};l.addEventListener("pointerdown",D=>{l.setPointerCapture(D.pointerId),X(D)}),l.addEventListener("pointermove",D=>{l.hasPointerCapture(D.pointerId)&&X(D)}),l.addEventListener("keydown",D=>{let W=D.shiftKey?.1:.02,q={...o};if(D.key==="ArrowLeft")q.s=Math.max(0,q.s-W);else if(D.key==="ArrowRight")q.s=Math.min(1,q.s+W);else if(D.key==="ArrowUp")q.v=Math.min(1,q.v+W);else if(D.key==="ArrowDown")q.v=Math.max(0,q.v-W);else return;D.preventDefault(),E(xi(q.h,q.s,q.v),q)}),d.addEventListener("input",()=>{let D={...o,h:Number(d.value)};E(xi(D.h,D.s,D.v),D)}),u.addEventListener("input",()=>{let D=yi(u.value);u.setAttribute("aria-invalid",D?"false":"true"),D&&D!==t&&E(D)}),u.addEventListener("blur",()=>{u.value=t,u.setAttribute("aria-invalid","false")});let re=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),ki===re&&(ki=null)};return r.addEventListener("click",()=>{if(!a.hidden)return re();ki?.(),ki=re,K(),A(),a.hidden=!1,r.setAttribute("aria-expanded","true"),e.onOpen?.()}),k.addEventListener("click",()=>{re(),r.focus()}),a.addEventListener("keydown",D=>{D.key==="Escape"&&(re(),r.focus())}),A(),n}var Yo=(e,t,o)=>Math.max(t,Math.min(o,e));function Jo(e,t,o){let n=an(e);return xr({l:t(n.l),a:n.a*o,b:n.b*o})}function Ip(e,t){let o=t==="dark",n=o?.8:.6,r=an(e.background).l,i=o?Yo(100-r,6,16):Yo(100-r,92,97),s=d=>Math.abs(an(d).l-r),a={...e};a.background=Jo(e.background,()=>i,n);for(let d of["surface","panel"]){let u=e[d];u&&(a[d]=Jo(u,()=>o?Yo(i+s(u)*1.2,i,26):Yo(i+s(u)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let u=e[d];u&&(a[d]=Jo(u,()=>o?Yo(i+s(u)*1.2,i+3,30):Yo(i-s(u)*.4,82,i-3),n))}let l=(d,u)=>p=>Yo(100-p,d,u);a.border=Jo(e.border,o?l(22,40):l(72,88),n),e.borderStrong&&(a.borderStrong=Jo(e.borderStrong,o?l(32,58):l(55,78),n)),a.text=Jo(e.text,o?l(82,94):l(8,22),n),a.textMuted=Jo(e.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=ln(a.text,c,7),a.textMuted=ln(a.textMuted,c,4.5),a.link=ln(e.link,c,4.5),a.accent=ln(e.accent,[a.background,a.surface],3),a.onAccent=ln(e.onAccent,[a.accent],4.5),a}var _f={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Zs={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Qo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},Of={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},Fp={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Tt={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Bp=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Dp=["panel","card","borderStrong"],Pf={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},zf={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},If={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},Ff={above:"Above the header",below:"Under the header",tworows:"Two rows"},Si=e=>e===!0?"On":e===!1?"Off":String(e).replace(/[-_]/g," ").replace(/^./,t=>t.toUpperCase());function R(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Ae(e,t={},o){let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var Bf=0;function H(e,t,o){let n=R("div",{class:"tune-row"});n.dataset.find=t;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=t;else if(r)r.setAttribute("label",t);else{let i=`tune-${++Bf}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(R("label",{for:i},t))}return n.append(o),e.append(n),n}var Xs="(max-width: 699px)",nt="__none";function ae(e,t,o){let n=e[0]?.value===""&&e[0].label.endsWith("\u2026")?e[0].label:"",r=Ae("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?e.slice(1):e)r.append(Ae("wa-option",{value:s.value||nt},s.label));return(s=>{let a=s||(n?"":nt);r.setAttribute("value",a),r.value=a})(t),r.addEventListener("change",()=>o(r.value===nt?"":r.value)),r}function Me(e,t,o,n,r,i){let s=R("span",{class:"tune-slider"}),a=Ae("wa-slider",{min:String(e),max:String(t),step:String(o),value:String(n),size:"small"}),l=R("input",{type:"number",min:String(e),max:String(t),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),d=(String(o).split(".")[1]??"").length,u=p=>{let h=r(p),b=h.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=b?b[1]:h};return l.value=String(n),u(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),u(p),i(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let h=Number((Math.round((Math.min(t,Math.max(e,p))-e)/o)*o+e).toFixed(d));l.value=String(h),a.value=h,u(h),i(h)}),s.append(a,l,c),s}function ur(e,t){let o=Ae("wa-switch",{size:"small"});return e&&o.setAttribute("checked",""),o.checked=e,o.addEventListener("change",()=>t(o.checked)),o}function Np(e,t,o,n){let r=Ae("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:t});return r.append(Ae("wa-icon",{name:e,label:t})),r.disabled=o,r.addEventListener("click",n),r}function hr(e,t,o,n){let r=Ae("wa-details",{class:e,summary:t,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function mr(e,t,o,n){let r=R("div",{class:"tune-grad"}),i=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=Go({...t,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(u=>({color:u.color,at:Math.round(u.at)}));let d=yt(l);l.from=d[0].color,l.to=d[d.length-1].color},a=yt(t);if(a.forEach((l,c)=>{let d=R("div",{class:"tune-grad-stop"}),u=`Color ${c+1}`;d.append(R("span",{class:"tune-grad-name"},u),Xo({label:u,value:l.color,palette:n,onInput:h=>o(b=>{let f=yt(b);f[c].color=h,s(b,f)})}));let p=Me(0,100,1,l.at,h=>`${Math.round(h)}%`,h=>o(b=>{let f=yt(b);f[c].at=h,s(b,f)}));if(p.classList.add("tune-grad-at"),d.append(p),a.length>2){let h=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");h.setAttribute("aria-label",`Remove ${u.toLowerCase()}`),h.addEventListener("click",()=>o(b=>{let f=yt(b);f.splice(c,1),s(b,f)},!0)),d.append(h)}r.append(d)}),a.length<hd){let l=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=yt(c),u=0;for(let f=1;f<d.length;f++)d[f].at-d[f-1].at>d[u+1].at-d[u].at&&(u=f-1);let p=d[u],h=d[u+1],b=[1,3,5].map(f=>Math.round((parseInt(p.color.slice(f,f+2),16)+parseInt(h.color.slice(f,f+2),16))/2).toString(16).padStart(2,"0"));d.splice(u+1,0,{color:`#${b.join("")}`,at:(p.at+h.at)/2}),s(c,d)},!0)),r.append(l)}H(r,"Shape",ae([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],t.shape,l=>o(c=>c.shape=l,!0))),t.shape!=="radial"&&H(r,t.shape==="conic"?"Starting angle":"Direction",Me(0,360,1,t.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),t.shape!=="linear"&&(H(r,"Center, left to right",Me(0,100,1,t.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),H(r,"Center, top to bottom",Me(0,100,1,t.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),e.append(r)}function Hp(e,t){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>nn());let c=matchMedia(Xs);c.addEventListener("change",()=>nn());let d=null,u=null,p=null,h=null;function b(x,v,_,S){let C=`${r}:${v}`,M=n.has(C)||!a.has(r)&&!x.querySelector("wa-details.tune-group");M&&n.add(C);let z=hr("tune-group",v,M,F=>F?n.add(C):n.delete(C));return S&&z.append(R("p",{class:"tune-also"},`Also changes: ${S}.`)),_&&z.append(R("p",{class:"tune-note"},_)),x.append(z),z}function f(x,v,_){let S=Ae("wa-select",{size:"small",value:x||nt});v&&S.append(Ae("wa-option",{value:nt},typeof v=="string"?v:"Same as body text"));let C=t.fonts.some(M=>M.fonts.includes(x??""));x&&!C&&S.append(Ae("wa-option",{value:x},x));for(let M of t.fonts){S.append(R("small",{},M.label));for(let z of M.fonts)S.append(Ae("wa-option",{value:z},z))}return S.value=x||nt,S.addEventListener("change",()=>_(S.value===nt?"":S.value)),S}let $=!1;function k(){if($)return;$=!0;let x=t.fonts.flatMap(S=>S.fonts),v=[...new Set(x.join(""))].join(""),_=document.createElement("link");_.rel="stylesheet",_.href=`https://fonts.googleapis.com/css2?${x.map(S=>`family=${encodeURIComponent(S).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(v)}&display=swap`,document.head.append(_)}function O(x,v,_){let S=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),C=Ae("wa-select",{size:"small",value:x.font||nt,class:"tune-words-font","aria-label":"Font"});C.append(Ae("wa-option",{value:nt},"The layout's font"));for(let Y of t.fonts){C.append(R("small",{},Y.label));for(let U of Y.fonts){let fe=Ae("wa-option",{value:U},U);fe.style.fontFamily=`"${U}", system-ui, sans-serif`,C.append(fe)}}x.font&&!t.fonts.some(Y=>Y.fonts.includes(x.font))&&C.append(Ae("wa-option",{value:x.font},x.font)),C.value=x.font||nt,x.font&&(C.style.fontFamily=`"${x.font}", system-ui, sans-serif`),C.addEventListener("wa-show",k),C.addEventListener("pointerenter",k,{once:!0}),C.addEventListener("focusin",k,{once:!0}),C.addEventListener("change",()=>_(Y=>Y.font=C.value===nt?void 0:C.value,!0)),S.append(C);let M=R("div",{class:"tune-words-strip"}),z=(Y,U,fe,Fe)=>{let be=Ae("wa-button",{size:"small",appearance:fe?"accent":"outlined",variant:fe?"brand":"neutral",class:"tune-icon-btn",title:U});return be.setAttribute("aria-pressed",String(fe)),be.append(Ae("wa-icon",{name:Y,label:U})),be.addEventListener("click",Fe),be},F=Ae("wa-button-group",{label:"Bold, italic, underline"}),T=(x.weight??v.weight)>=600;F.append(z("text-b","Bold",T,()=>_(Y=>Y.weight=T?400:700,!0)),z("text-italic","Italic",x.italic===!0,()=>_(Y=>Y.italic=x.italic?void 0:!0,!0)),z("text-underline","Underline",x.underline===!0,()=>_(Y=>Y.underline=x.underline?void 0:!0,!0))),M.append(F);let L=Ae("wa-select",{size:"small",value:x.case??nt,class:"tune-words-case","aria-label":"Letters",title:"Letters"});L.append(Ae("wa-option",{value:nt},"Aa"));for(let[Y,U]of Object.entries(vd))L.append(Ae("wa-option",{value:Y},U));L.value=x.case??nt,L.addEventListener("change",()=>_(Y=>Y.case=L.value===nt?void 0:L.value,!0)),M.append(L);let P=Ae("wa-button-group",{label:"Line up"});for(let[Y,U]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let fe=x.align===Y;P.append(z(U,`Line up: ${yd[Y]}`,fe,()=>_(Fe=>Fe.align=fe?void 0:Y,!0)))}M.append(P);let B=x.size??(Math.round(v.size)||16),G=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),N=R("output",{"aria-live":"polite"},`${B} px`);x.size===void 0&&N.classList.add("tune-unset-out");let Z=Y=>_(U=>U.size=Math.min(or[1],Math.max(or[0],B+Y)),!0);if(G.append(Np("minus","Smaller text",B<=or[0],()=>Z(-1)),N,Np("plus","Bigger text",B>=or[1],()=>Z(1))),M.append(G),S.append(M),x.size!==void 0||x.font||x.weight!==void 0||x.italic!==void 0||x.underline!==void 0||x.case||x.align){let Y=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");Y.addEventListener("click",()=>_(U=>{for(let fe of["size","font","weight","italic","underline","case","align"])delete U[fe]},!0)),S.append(Y)}return S}function A(x,v){let _=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),S=_,C={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},M=n.has("insp-tab:style")||v.phone&&!n.has("insp-tab:layout")?"style":"layout",z=(g,w,I=C.style)=>{let j=`insp:${g}`,Q=hr("tune-inspect-group",g,n.has(j)||w&&!n.has(`!${j}`),ie=>{n.delete(ie?`!${j}`:j),n.add(ie?j:`!${j}`)});I.append(Q),S=Q},F=R("div",{class:"tune-inspect-head"}),T=v.name.indexOf(": "),L=R("div");L.append(R("h3",{},T>0?v.name.slice(0,T):v.name)),T>0&&L.append(R("p",{class:"tune-note tune-inspect-what"},v.name.slice(T+2))),F.append(L);let P=R("button",{type:"button",class:"pv-btn"},"Done");P.addEventListener("click",()=>t.pick?.(null)),F.append(P),S.append(F);let B=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[g,w]of[["layout","Layout"],["style","Style"]]){let I=R("button",{type:"button",role:"tab",id:`tune-tab-${g}`,"aria-controls":`tune-pane-${g}`,"aria-selected":String(g===M)},w);I.tabIndex=g===M?0:-1,I.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${g}`);for(let[j,Q]of Object.entries(C))Q.hidden=j!==g;for(let j of B.querySelectorAll("[role=tab]")){let Q=j===I;j.setAttribute("aria-selected",String(Q)),j.tabIndex=Q?0:-1}}),I.addEventListener("keydown",j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;let Q=B.querySelector(`[role=tab]:not(#${I.id})`);Q.click(),Q.focus()}),B.append(I)}_.append(B);for(let[g,w]of Object.entries(C))w.setAttribute("aria-labelledby",`tune-tab-${g}`),w.hidden=g!==M,_.append(w);if(S=C.layout,!v.phone&&v.piece){let[g,w,I]=v.piece.split("/"),Q=t.parts.find(ie=>ie.id===t.spec().parts[g]?.part)?.slots?.[w];if(Q){let ie=R("div",{class:"tune-inspect-place"});ie.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${Q.label.replace(/^The /,"the ")}`)),D(ie,g,w,Q,I);let ue=R("button",{type:"button",class:"tune-link"},`Every piece in ${Q.label.replace(/^The /,"the ")}`);ue.addEventListener("click",()=>{let Re=Fp[g];Re&&(r=Re),n.add(`${r}:Layout`),nn(),e.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),ie.append(ue);let me=t.splitParts?.(v.piece)??[];if(me.length){let Re=v.piece,xe=R("button",{type:"button",class:"pv-btn"},"Split into pieces");xe.addEventListener("click",()=>t.splitPiece?.(Re)),ie.append(R("p",{class:"tune-note"},`Split it into ${me.join(", ")}, so each moves on its own.`),xe)}C.layout.append(ie)}}let G=v.address,N=t.spec().tokens.elements?.[G]??{},Z=t.theme(),Y=t.spec().tokens.themes[Z],U=(g,w=!1)=>t.change(I=>{let j=I.tokens.elements??={},Q=j[G]??={};g(Q);for(let ie of Object.keys(Q))Q[ie]===void 0&&delete Q[ie];Object.keys(Q).length||delete j[G],Object.keys(j).length||delete I.tokens.elements},w),fe=g=>g===""?void 0:g;H(C.layout,"Hide it",ur(!!N.hide,g=>U(w=>w.hide=g||void 0))),v.phone&&C.layout.append(R("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let Fe=(g,w,I,j)=>{let Q=w===void 0?"":typeof w=="string"?w:"own";H(S,g,ae([{value:"",label:"The layout's own"},...Object.entries(ri).map(([ie,ue])=>({value:ie,label:ue.label})),{value:"own",label:"A color of my own"}],Q,ie=>U(ue=>{if(ie==="own"){let me=/^#[0-9a-f]{6}$/i.test(I)?I.toLowerCase():Y.accent;j(ue,{light:me,dark:me})}else j(ue,fe(ie))},!0))),w&&typeof w!="string"&&H(S,`${g}, ${Z} theme`,Xo({label:g,value:w[Z],palette:W,onInput:ie=>U(ue=>j(ue,{...w,[Z]:ie}))}))};z("Colors",!1),Fe("Text color",N.color,v.now.color,(g,w)=>g.color=w),Fe("Fill",N.gradient?void 0:N.background,v.now.background,(g,w)=>{g.background=w,delete g.gradient}),H(S,"Gradient fill",ur(!!N.gradient,g=>U(w=>{g?w.gradient={from:Y.accent,to:Y.surface,angle:135,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.surface,at:100}]}:delete w.gradient},!0))),N.gradient&&mr(S,N.gradient,(g,w)=>U(I=>g(I.gradient),w),W);let be=R("div",{class:"tune-warnings","aria-live":"polite"});S.append(be),u=()=>{be.textContent="";let g=t.spec(),w=t.theme(),I=Ks(g,G,w,v.seen?.theme===w?v.seen:void 0);if(!I)return;let j=I.ratio.toFixed(2);if(I.ratio>=kt){be.append(R("p",{class:"tune-ok"},`Easy to read: ${j} to 1.`));return}be.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${j} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let Q=g.tokens.elements?.[G]??{},ie=w==="light"?"dark":"light",ue=(Ge,Qe)=>{let It=g.tokens.themes[ie]?dr(g,Ge,ie):null;return w==="light"?{light:Qe,dark:It??Qe}:{light:It??Qe,dark:Qe}},me=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Re=new Set,xe=(Ge,Qe,It,Rn)=>{if(!Qe||Re.has(Ge+Qe+It))return;Re.add(Ge+Qe+It);let _n=R("button",{type:"button",class:"tune-choice"}),Ni=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Ni.style.color=Qe,Ni.style.background=It,_n.append(Ni,R("span",{},Ge)),_n.addEventListener("click",()=>U(Rn,!0)),me.append(_n)},Ie=I.bgs[0],wt=I.bgs.every(Ge=>Be(Ge,"#000000")<Be(Ge,"#ffffff"));if(I.letters){be.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+I.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Ge,Qe,It]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",wt?"#ffffff":"#000000",7]]){let Rn=Eo(I.fg,I.bgs,Qe,It);Rn&&xe(Ge,Rn,Ie,_n=>_n.color=ue(Q.color,Rn))}let Ct=!Q.gradient&&Q.background?dr(g,Q.background,w):null;if(Ct){let Ge=Be(I.fg,"#000000")<Be(I.fg,"#ffffff"),Qe=Eo(Ct,[I.fg],Ge?"#ffffff":"#000000");Qe&&xe(Ge?"Lighter fill":"Darker fill",I.fg,Qe,It=>It.background=ue(Q.background,Qe))}me.childElementCount&&(be.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),be.append(me))},u(),z("Words",!v.now.pic),C.style.prepend(S),S.append(O(N,v.now,U));let zt=(g,w,I,j,Q,ie,ue)=>{let me=N[w]??Math.min(j,Math.max(I,Math.round(ie/Q)*Q)),Re=H(S,g,Me(I,j,Q,me,ue,xe=>{Re.classList.remove("tune-unset"),U(Ie=>Ie[w]=xe)}));if(N[w]===void 0)Re.classList.add("tune-unset");else{let xe=R("button",{type:"button",class:"tune-link"},"Use the layout's own");xe.addEventListener("click",()=>U(Ie=>delete Ie[w],!0)),Re.append(xe)}},Tn=hr("tune-inspect-group tune-more","More word settings",n.has("insp:more"),g=>g?n.add("insp:more"):n.delete("insp:more"));S.append(Tn);let uo=S;S=Tn,H(S,"Weight",ae([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(g=>({value:String(g),label:_f[g]??String(g)}))],N.weight?String(N.weight):"",g=>U(w=>w.weight=g?Number(g):void 0))),zt("Letter spacing","spacing",-2,20,.5,v.now.spacing,g=>`${g} px`),zt("Line height","lineHeight",.8,3,.05,v.now.lineHeight||1.4,g=>`${g}\xD7`),S=uo;let Yt=hr("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(N.textGradient||N.stroke||N.textShadow),g=>g?n.add("insp:fx"):n.delete("insp:fx"));S.append(Yt),S=Yt,H(S,"Gradient letters",ur(!!N.textGradient,g=>U(w=>{g?w.textGradient={from:Y.accent,to:Y.text,angle:90,shape:"linear",stops:[{color:Y.accent,at:0},{color:Y.text,at:100}]}:delete w.textGradient},!0))),N.textGradient&&(S.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),mr(S,N.textGradient,(g,w)=>U(I=>g(I.textGradient),w),W));let Co=N.stroke?.width??0;if(H(S,"Outline",Me(0,Cd,.5,Co,g=>g?`${g} px`:"None",g=>U(w=>{g?w.stroke={width:g,color:w.stroke?.color??"text"}:delete w.stroke},!!g!=!!Co))),N.stroke&&Fe("Outline color",N.stroke.color,Y.text,(g,w)=>g.stroke={width:g.stroke?.width??1,color:w??"text"}),H(S,"Text shadow",ae([{value:"",label:"None"},...Object.entries(Sd).map(([g,w])=>({value:g,label:w}))],N.textShadow??"",g=>U(w=>w.textShadow=fe(g)))),S=uo,v.now.pic){z("Picture",!0),H(S,"Shape",ae([{value:"",label:"The layout's own"},...Object.entries(Md).map(([g,w])=>({value:g,label:w}))],N.ratio??"",g=>U(w=>w.ratio=fe(g),!0)));{let g=Math.round(Math.min(nr[1],Math.max(nr[0],v.now.width||200))),w=H(S,"Width",Me(nr[0],nr[1],1,N.width??g,I=>`${I} px`,I=>{w.classList.remove("tune-unset"),U(j=>j.width=I)}));if(N.width===void 0)w.classList.add("tune-unset");else{let I=R("button",{type:"button",class:"tune-link"},"Use the layout's own");I.addEventListener("click",()=>U(j=>delete j.width,!0)),w.append(I)}}H(S,"What stays in view",ae([{value:"",label:"The layout's own"},...Object.entries(Td).map(([g,w])=>({value:g,label:w}))],N.focus??"",g=>U(w=>w.focus=fe(g),!0))),S.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),C.style.prepend(S)}z("Shape and box",!1),zt("Room at the sides","padX",0,Ms,1,v.now.padX,g=>`${g} px`),zt("Room above and below","padY",0,Ms,1,v.now.padY,g=>`${g} px`);let dt=N.border;if(H(S,"Border",ae([{value:"",label:"The layout's own"},...Object.entries(xd).map(([g,w])=>({value:g,label:w})),{value:"none",label:"No border"}],dt?dt.width===0?"none":dt.style:"",g=>U(w=>{g?g==="none"?w.border={width:0,style:"solid",color:"border",sides:"all"}:w.border={width:w.border?.width||2,style:g,color:w.border?.color??"border",sides:w.border?.sides??"all"}:delete w.border},!0))),dt&&dt.width>0&&(H(S,"Border width",Me(1,Rd,1,dt.width,g=>`${g} px`,g=>U(w=>w.border.width=g))),H(S,"Border on",ae(Ad.map(g=>({value:g,label:g==="all"?"Every side":`The ${g} only`})),dt.sides,g=>U(w=>w.border.sides=g))),Fe("Border color",dt.color,Y.border,(g,w)=>g.border.color=w??"border")),zt("Corners","radius",0,_d,1,v.now.radius,g=>`${g} px`),H(S,"Edge shape",ae([{value:"",label:"Straight (the layout's own)"},...Object.entries(Ld).map(([g,w])=>({value:g,label:w}))],N.edge?.shape??"",g=>U(w=>{g?w.edge={shape:g,side:w.edge?.side??"bottom",size:w.edge?.size??12}:delete w.edge},!0))),N.edge){let g=N.edge;H(S,"Shaped side",ae(Object.entries(Ed).map(([w,I])=>({value:w,label:I})),g.side,w=>U(I=>I.edge={...g,side:w}))),H(S,"Edge size",Me(As[0],As[1],1,g.size,w=>`${w} px`,w=>U(I=>I.edge={...I.edge,size:w}))),S.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}H(S,"Texture",ae([{value:"",label:"None"},...Object.entries($d).map(([g,w])=>({value:g,label:w}))],N.texture?.kind??"",g=>U(w=>{g?w.texture={kind:g,strength:w.texture?.strength??.12}:delete w.texture},!0))),N.texture&&H(S,"Texture strength",Me(3,50,1,Math.round(N.texture.strength*100),g=>`${g} %`,g=>U(w=>w.texture={...w.texture,strength:g/100}))),H(S,"Shadow",ae([{value:"",label:"The layout's own"},...Object.entries(kd).map(([g,w])=>({value:g,label:w}))],N.shadow??"",g=>U(w=>w.shadow=fe(g))));{let g=H(S,"How solid",Me(10,100,5,Math.round((N.opacity??(v.now.opacity||1))*100),w=>`${w} %`,w=>{g.classList.remove("tune-unset"),U(I=>I.opacity=w/100)}));N.opacity===void 0&&g.classList.add("tune-unset")}let rn=R("div",{class:"tune-inspect-foot"});v.parents.length&&H(rn,"Pick the box around it",ae([{value:"",label:"Choose a bigger box\u2026"},...v.parents.map(g=>({value:g.address,label:g.name}))],"",g=>g&&t.pick?.(g))),C.layout.append(rn),_.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let Lo=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");Lo.disabled=!t.spec().tokens.elements?.[G],Lo.addEventListener("click",()=>t.change(g=>{delete g.tokens.elements?.[G],g.tokens.elements&&!Object.keys(g.tokens.elements).length&&delete g.tokens.elements},!0)),_.append(Lo),x.append(_)}function E(x,v,_,S){let C=[],M=Gs.filter(([Z])=>Z===x).map(([,Z])=>Z),z=M.map(Z=>v[Z]),F=v[S[0]??M[0]],T=(Z,Y,U,fe,Fe)=>{!U||C.some(be=>be.role===Y&&be.color===U)||C.push({label:Z,role:Y,color:U,fg:fe,bg:Fe})},L=Tt[x].toLowerCase(),P=Eo(v[x],z,"#000000"),B=Eo(v[x],z,"#ffffff");T(`Darker ${L}`,x,P,P??"",F),T(`Lighter ${L}`,x,B,B??"",F);let G=z.every(Z=>Be(Z,"#000000")<Be(Z,"#ffffff")),N=Eo(v[x],z,G?"#ffffff":"#000000",7);T(`Extra clear ${L}`,x,N,N??"",F);for(let Z of S){if(Z==="panel"||Z==="card"||!_[Z])continue;let Y=Be(v[x],"#000000")<Be(v[x],"#ffffff"),U=Eo(_[Z],[v[x]],Y?"#ffffff":"#000000");T(`${Y?"Lighter":"Darker"} ${Tt[Z].toLowerCase()}`,Z,U,v[x],U??"")}return C}function K(){let x=t.spec(),v=t.theme();if(u?.(),d){d.textContent="";let _=_p(x).filter(S=>S.message.startsWith(`${v} theme`));if(!_.length)h=null,d.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=R("ul",{class:"tune-warn"}),C=pr(x,v),M=x.tokens.themes[v],z=new Map;for(let F of _){let T=F.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(T&&T[1]in Tt){let L=T[1];z.set(L,[...z.get(L)??[],T[2]]),S.append(R("li",{},`${Tt[L]} on ${Tt[T[2]].toLowerCase()}: ${T[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(T=F.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let L=T[1],P=R("li",{},`Text you styled yourself, on its fill: ${T[2]} to 1. `);if(t.pick){let B=R("button",{type:"button",class:"tune-link"},"Show it");B.addEventListener("click",()=>t.pick?.(L)),P.append(B)}S.append(P)}else S.append(R("li",{},F.message.replace(/^\w+ theme: /,"")))}d.append(S),h&&!z.has(h)&&(h=null);for(let[F,T]of z){let L=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(h===F)},`Fix ${Tt[F].toLowerCase()}`);L.addEventListener("click",()=>{h=h===F?null:F,K()}),d.append(L)}if(h){let F=h,T=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Tt[F].toLowerCase()}`});T.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let P of E(F,C,M,z.get(F))){let B=R("button",{type:"button",class:"tune-choice"}),G=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");G.style.color=P.fg,G.style.background=P.bg,B.append(G,R("span",{},P.label)),B.addEventListener("click",()=>{h=null,t.change(N=>{N.tokens.themes[v][P.role]=P.color},!0)}),T.append(B)}let L=R("button",{type:"button",class:"pv-btn"},"Keep my colors");L.addEventListener("click",()=>{h=null,K()}),T.append(L),d.append(T)}}}if(p){let _=Op(x);p.textContent=_.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",p.hidden=!_.length}}let X;function re(x,v){let S=t.spec().parts[v],C="navigation.none",M=R("div",{class:"tune-part"});if(v==="navigation"&&t.parts.some(T=>T.id===C)){let T=S.part===C,L=R("label",{class:"tune-check"});L.append(ur(T,P=>t.change(B=>{if(P){X=B.parts.navigation;let G=B.parts.navigation.modifiers.phonebar;B.parts.navigation={part:C,modifiers:G===void 0?{}:{phonebar:G}}}else B.parts.navigation=X??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),M.append(L)}let z=t.parts.filter(T=>T.section===v&&T.id!==C);S.part!==C&&H(M,Zs[v],ae(z.map(T=>({value:T.id,label:T.name})),S.part,T=>t.change(L=>{let P=t.parts.find(fe=>fe.id===T)?.modifiers??{},B=Object.fromEntries(Object.entries(L.parts[v].modifiers).filter(([fe,Fe])=>P[fe]?.values.includes(Fe))),G=L.parts[v].part;L.parts[v]={part:T,modifiers:B};let N=L.layout?.boxes??{},Z=`slot:${G}/`,Y=t.lib.parts[T]?.slots??{},U=[];for(let fe of Object.keys(N)){let Fe=fe.startsWith(Z)?fe.slice(Z.length):null;Fe===null||!(Fe in Y)||(N[Gt(T,Fe)]=N[fe],U.push(Gt(T,Fe)))}if(ci(L),U.length&&di(L,t.lib).length)for(let fe of U)delete L.layout?.boxes[fe];L.layout&&!Object.keys(L.layout.boxes).length&&delete L.layout},!0)));let F=t.parts.find(T=>T.id===S.part);for(let[T,L]of Object.entries(F?.modifiers??{})){let P=S.modifiers[T]??L.default;H(M,L.label,ae(L.values.map(B=>({value:String(B),label:Ff[String(B)]??Si(B)})),String(P),B=>t.change(G=>{let N=L.values.find(Z=>String(Z)===B);G.parts[v].modifiers[T]=N}))).classList.add("tune-sub")}for(let[T,L]of Object.entries(F?.slots??{}))D(M,v,T,L);x.append(M)}function D(x,v,_,S,C){Ep(x,C!==void 0?{section:v,slot:_,id:C}:{section:v,slot:_},{spec:t.spec,dispatch:z=>t.dispatch(z)},t.lib,{label:S.label,...S.facts?{facts:S.facts}:{}})}function W(){let x=t.spec().tokens.themes[t.theme()];return x?[...Bp,...Dp].flatMap(v=>x[v]?[{label:Tt[v],hex:x[v]}]:[]):[]}function q(x){let v=t.spec().tokens.toggle??{spot:"corner",look:"icon"},_=(S,C=!1)=>t.change(M=>S(M.tokens.toggle??={spot:"corner",look:"icon"}),C);if(H(x,"Toggle sits",ae([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],v.spot,S=>_(C=>C.spot=S))).classList.add("tune-sub"),H(x,"Toggle shows",ae([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],v.look,S=>_(C=>C.look=S,!0))).classList.add("tune-sub"),v.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",C=R("p",{class:"tune-note"},S);for(let[M,z]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let F=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:M==="light"?"\u{1F319}":"\u2600\uFE0F"});F.value=v.custom?.[M]??"",F.addEventListener("change",()=>{let T=F.value.trim();if(T&&!ld(T)){C.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}C.textContent=S,_(L=>{L.custom??={},T?L.custom[M]=T:delete L.custom[M]})}),H(x,z,F).classList.add("tune-sub")}x.append(C)}x.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Ce(x,v){if(c.matches)return;let _=b(x,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of v)re(_,S)}function he(x,v,_){let S=t.spec().tokens.typography,C=b(x,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",_);for(let M of v)H(C,Xc[M],f(S.spotFonts?.[M],"Keep the skin's font",z=>t.change(F=>{let T=F.tokens.typography,L={...T.spotFonts??{}};z?L[M]=z:delete L[M],Object.keys(L).length?T.spotFonts=L:delete T.spotFonts})))}function pe(x,v){let _=t.spec().tokens.shape,S=b(x,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let C of v){S.append(R("p",{class:"tune-sub-head"},Jc[C]));let M=_.corners?.[C]??{},z=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let F of Jr){let T=H(S,Qc[F],Me(0,ed,1,M[F]??_.radiusPx,L=>`${L}px`,L=>t.change(P=>{let B=P.tokens.shape.corners??={};(B[C]??={})[F]=L})));T.classList.add("tune-corner"),M[F]===void 0&&T.classList.add("tune-unset"),T.querySelector(".tune-slider").addEventListener("input",()=>{T.classList.remove("tune-unset"),z.disabled=!1})}z.disabled=!_.corners?.[C],z.addEventListener("click",()=>t.change(F=>{let T=F.tokens.shape.corners;T&&(delete T[C],Object.keys(T).length||delete F.tokens.shape.corners)},!0)),S.append(z)}}function Se(x,v,_){let S=t.spec(),C=b(x,v==="small"?"Small pictures":td[v],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,_),M=S.tokens.avatars?.[v]??{},z=(L,P)=>t.change(B=>{let G=B.tokens.avatars??={},N=G[v]??={};P?N[L]=P:delete N[L],Object.keys(N).length||delete G[v],Object.keys(G).length||delete B.tokens.avatars},!0),F=L=>[{value:"",label:"The layout's own"},...Object.entries(L).map(([P,B])=>({value:P,label:B}))];H(C,"Shape",ae(F(od),M.shape??"",L=>z("shape",L))),H(C,"Frame",ae(F(nd),M.frame??"",L=>z("frame",L))),H(C,"Frame color",ae(F(rd),M.frameColor??"",L=>z("frameColor",L))),H(C,"Keep in view",ae(F(id),M.focus??"",L=>z("focus",L)));let T=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");T.disabled=!S.tokens.avatars?.[v],T.addEventListener("click",()=>t.change(L=>{L.tokens.avatars&&(delete L.tokens.avatars[v],Object.keys(L.tokens.avatars).length||delete L.tokens.avatars)},!0)),C.append(T)}function qe(x,v){let _=t.spec(),S=bd[v];if(!S.parts.includes(_.parts[S.section].part))return;let C=b(x,fd[v],v==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),M=_.tokens.covers?.[v],z=_.tokens.themes[_.tokens.themes.light?"light":"dark"],F=v==="header"?wd:[...md],T=(L,P=!1)=>t.change(B=>L(B.tokens.covers[v]),P);if(H(C,"Fill",ae([{value:"",label:"The layout's own"},...F.map(L=>({value:L,label:gd[L]}))],M?.fill??"",L=>t.change(P=>{let B=P.tokens.covers??={};if(!L)delete B[v];else{let G=B[v]??{fill:L};G.fill=L,L==="color"&&(G.color??=z.accent),L==="gradient"&&(G.gradient??={from:z.accent,to:z.background,angle:180,shape:"linear",stops:[{color:z.accent,at:0},{color:z.background,at:100}]}),B[v]=G}Object.keys(B).length||delete P.tokens.covers},!0))),!!M){if(M.fill==="image"){let L=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});L.value=M.image??"";let P="Upload it to your board's File Manager, then paste its address.",B=R("p",{class:"tune-note"},P);L.addEventListener("change",()=>{let G=L.value.trim();if(G&&!/^https:\/\/[^\s"'<>()]+$/.test(G))return void(B.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");B.textContent=P,T(N=>{G?N.image=G:delete N.image},!0)}),H(C,"Picture address",L),C.append(B)}if(M.fill==="field"&&C.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),M.fill==="group"&&C.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),M.fill==="color"&&H(C,"Color",Xo({label:"Cover color",value:M.color??z.accent,palette:W,onInput:L=>T(P=>P.color=L)})),M.fill==="gradient"&&M.gradient&&mr(C,M.gradient,(L,P)=>T(B=>L(B.gradient),P),W),M.fill==="blur"||M.fill==="field"||M.fill==="image"){let L=M.blur??(M.fill==="image"?0:24);H(C,"Blur",Me(0,40,1,L,P=>P?`${P}px`:"Sharp",P=>T(B=>B.blur=P)))}}}let rt={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Je(x,v,_,S="Ornaments"){let C=t.spec().tokens.ornament,M=b(x,S,"");if(C.family==="none"){M.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let z=C.places??ar(C),F=L=>t.change(P=>{let B=structuredClone(P.tokens.ornament.places??ar(P.tokens.ornament));L(B),P.tokens.ornament.places=B}),T=(L,P,B)=>{let G=R("label",{class:"tune-check"});G.append(ur(P,B),document.createTextNode(L)),M.append(G)};for(let L of v)T(rt[L],z[L],P=>F(B=>B[L]=P));for(let L of _)T(`Corners on ${If[L].toLowerCase()}`,z.corners.includes(L),P=>F(B=>{B.corners=P?[...new Set([...B.corners,L])]:B.corners.filter(G=>G!==L)}))}function ct(x){let v=t.spec(),_=t.theme(),S=b(x,"Board name","Your own words."),C=R("input",{type:"text",maxlength:"80"});C.value=v.board.name,C.addEventListener("input",()=>t.change(g=>g.board.name=C.value.trim()||"Your Board")),H(S,"Name",C);let M=R("input",{type:"text",maxlength:"160"});M.value=v.board.tagline,M.addEventListener("input",()=>t.change(g=>g.board.tagline=M.value.trim())),H(S,"Tagline",M);let z=b(x,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),F=v.tokens.themes,T=F.light&&F.dark?"both":F.light?"light":"dark";H(z,"This skin has",ae([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],T,g=>t.change(w=>{let I=w.tokens.themes;for(let j of["light","dark"]){let Q=j==="light"?"dark":"light",ie=g==="both"||g===j;ie&&!I[j]&&(I[j]=o[j]??Ip(I[Q],j)),!ie&&I[j]&&(o[j]=I[j],delete I[j])}I[I.defaultTheme]||(I.defaultTheme=I.light?"light":"dark")},!0))),T==="both"&&(H(z,"First theme",ae([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],F.defaultTheme,g=>t.change(w=>w.tokens.themes.defaultTheme=g))),q(z)),z.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let L=b(x,`Colors (${_} theme)`,"Switch the view to Light or Dark to edit that theme."),P=v.tokens.themes[_],B=R("div",{class:"tune-colors"});for(let g of[...Bp,...Dp.filter(w=>P[w])]){let w=Pf[g],I=Xo({label:Tt[g],value:P[g],onInput:j=>t.change(Q=>Q.tokens.themes[_][g]=j),onOpen:()=>t.showColor?.(t.spec().tokens.themes[_][g],zf[g]??"fill"),palette:W,against:()=>{let j=w&&t.spec().tokens.themes[_]?.[w];return j?{label:Tt[w].toLowerCase(),hex:j}:void 0}});H(B,Tt[g],I)}L.append(B),d=R("div",{class:"tune-warnings","aria-live":"polite"}),L.append(d);let G={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},N={};try{let g=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let w of g.board?.groups??[])Number.isInteger(w.id)&&w.id>0&&w.id<1e3&&(N[String(w.id)]=typeof w.name=="string"?w.name.slice(0,40):"")}catch{}let Z=b(x,`Member group colors (${_} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[g,w]of Object.entries(v.tokens.groupColors).sort((I,j)=>Number(I[0])-Number(j[0]))){let I=Xo({label:`Group ${g}`,value:typeof w=="string"?w:w[_],onInput:ue=>t.change(me=>{let Re=me.tokens.groupColors[g],xe=typeof Re=="string"?{light:Re,dark:Re}:{...Re};xe[_]=ue,me.tokens.groupColors[g]=xe}),onOpen:()=>{let ue=t.spec().tokens.groupColors[g];ue&&t.showColor?.(typeof ue=="string"?ue:ue[_],"text")},palette:W,against:()=>({label:"panels",hex:t.spec().tokens.themes[_].surface})}),j=N[g]||G[g],Q=H(Z,j?`Group ${g} (${j})`:`Group ${g}`,I),ie=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${g}`},"Remove");ie.addEventListener("click",()=>t.change(ue=>delete ue.tokens.groupColors[g],!0)),Q.classList.add("tune-gc"),Q.append(ie)}let Y=R("div",{class:"tune-row tune-add"}),U=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),fe=R("button",{type:"button",class:"pv-btn"},"Add a group");fe.addEventListener("click",()=>{let g=String(Math.trunc(Number(U.value)));if(!/^[1-9]\d{0,2}$/.test(g)||g in v.tokens.groupColors)return;let w=v.tokens.themes[_].link;t.change(I=>I.tokens.groupColors[g]=w,!0)}),Y.append(U,fe),Z.append(Y);let Fe=Object.keys(N).filter(g=>!(g in v.tokens.groupColors));if(Fe.length){let g=R("div",{class:"tune-row tune-add"});g.append(R("span",{class:"tune-note"},"From your brief:"));for(let w of Fe){let I=R("button",{type:"button",class:"pv-btn"},N[w]?`Add ${N[w]} (${w})`:`Add group ${w}`);I.addEventListener("click",()=>t.change(j=>j.tokens.groupColors[w]=v.tokens.themes[_].link,!0)),g.append(I)}Z.append(g)}let be=b(x,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${_} theme.`),zt=sr(v);if(H(be,"Behind the page",ae([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],zt,g=>t.change(w=>{let I=w.tokens.backdrop??={kind:"plain"};if(I.kind=g,g==="gradient"&&!I.gradient){let j=Q=>{let ie=w.tokens.themes[Q]??w.tokens.themes[Q==="light"?"dark":"light"];return{from:ie.background,to:ie.surfaceAlt,angle:180,shape:"linear"}};I.gradient={light:j("light"),dark:j("dark")}}},!0))),zt==="photo"||zt==="plain"&&v.tokens.backdrop?.kind!=="plain"){let g=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});g.value=v.images.background?.startsWith("blob:")?"":v.images.background??"";let w="Upload it to your board's File Manager, then paste its address.",I=R("p",{class:"tune-note"},w);g.addEventListener("change",()=>{let ue=g.value.trim();if(ue&&!/^https:\/\/[^\s"'<>()]+$/.test(ue)){I.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}I.textContent=w,t.change(me=>{ue?me.images.background=ue:delete me.images.background,me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)}),H(be,"Background photo",g),be.append(I);let j=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});j.addEventListener("change",()=>{let ue=j.files?.[0];ue&&t.change(me=>{me.images.background?.startsWith("blob:")&&URL.revokeObjectURL(me.images.background),me.images.background=URL.createObjectURL(ue),me.tokens.backdrop&&(me.tokens.backdrop.kind="photo")},!0)});let Q=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Q.append(j);let ie=R("div",{class:"tune-row"});if(ie.append(Q),be.append(ie),v.images.background?.startsWith("blob:")&&be.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),v.images.background){let ue=v.tokens.backgroundDim[_];H(be,"Photo brightness",Me(.1,1.5,.05,ue.brightness,xe=>`${Math.round(xe*100)}%`,xe=>t.change(Ie=>Ie.tokens.backgroundDim[_].brightness=xe))),H(be,"Photo color",Me(0,2,.05,ue.saturation,xe=>xe===0?"Gray":`${Math.round(xe*100)}%`,xe=>t.change(Ie=>Ie.tokens.backgroundDim[_].saturation=xe)));let me=v.tokens.backdrop?.overlay?.[_],Re=v.tokens.themes[_];if(H(be,`Over the photo (${_} theme)`,ae([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],me?me.gradient?"gradient":"color":"none",xe=>t.change(Ie=>{let wt=Ie.tokens.backdrop??={kind:"photo"},Ct=wt.overlay??={};if(xe==="none")delete Ct[_];else{let Ge=Ct[_]??{color:Re.background,strength:.4};xe==="gradient"?Ge.gradient??={from:Re.background,to:Re.text,angle:180,shape:"linear",stops:[{color:Re.background,at:0},{color:Re.text,at:100}]}:delete Ge.gradient,Ct[_]=Ge}Object.keys(Ct).length||delete wt.overlay},!0))),me){let xe=(Ie,wt=!1)=>t.change(Ct=>Ie(Ct.tokens.backdrop.overlay[_]),wt);me.gradient?mr(be,me.gradient,(Ie,wt)=>xe(Ct=>Ie(Ct.gradient),wt),W):H(be,"Overlay color",Xo({label:"Overlay color",value:me.color,palette:W,onInput:Ie=>xe(wt=>wt.color=Ie)})),H(be,"How strongly it covers the photo",Me(0,1,.05,me.strength,Ie=>`${Math.round(Ie*100)}%`,Ie=>xe(wt=>wt.strength=Ie)))}}}zt==="gradient"&&mr(be,v.tokens.backdrop.gradient[_],(g,w)=>t.change(I=>g(I.tokens.backdrop.gradient[_]),w),W);let Tn=v.tokens.panelOpacity[_];H(be,"Cards",Me(0,1,.05,Tn.card,g=>`${Math.round(g*100)}% solid`,g=>t.change(w=>w.tokens.panelOpacity[_].card=g))),H(be,"Large panels",Me(0,1,.05,Tn.panel,g=>`${Math.round(g*100)}% solid`,g=>t.change(w=>w.tokens.panelOpacity[_].panel=g))),be.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let uo=v.tokens.typography,Yt=b(x,"Fonts and sizes","Each area can also give single spots a font of their own.");H(Yt,"Headings",f(uo.headingFont,!1,g=>t.change(w=>w.tokens.typography.headingFont=g))),H(Yt,"Body text",f(uo.bodyFont,!1,g=>t.change(w=>w.tokens.typography.bodyFont=g))),H(Yt,"Labels and buttons",f(uo.labelFont,!0,g=>t.change(w=>{g?w.tokens.typography.labelFont=g:delete w.tokens.typography.labelFont}))),H(Yt,"Text size",Me(13,20,.5,uo.baseSizePx,g=>`${g}px`,g=>t.change(w=>w.tokens.typography.baseSizePx=g))),H(Yt,"Step between sizes",Me(1.1,1.4,.01,uo.scaleRatio,g=>g.toFixed(2),g=>t.change(w=>w.tokens.typography.scaleRatio=g))),p=R("p",{class:"tune-warn-head",role:"status"}),Yt.append(p);let Co=v.tokens.shape,dt=b(x,"Shape and spacing","Each area can also shape the corners of its own boxes.");H(dt,"Corner roundness",Me(0,32,1,Co.radiusPx,g=>`${g}px`,g=>t.change(w=>w.tokens.shape.radiusPx=g))),H(dt,"Border width",Me(0,4,.5,Co.borderWidthPx,g=>`${g}px`,g=>t.change(w=>w.tokens.shape.borderWidthPx=g))),H(dt,"Shadows",ae(["none","soft","strong"].map(g=>({value:g,label:Si(g)})),Co.shadow,g=>t.change(w=>w.tokens.shape.shadow=g))),H(dt,"Spacing",ae([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Co.density,g=>t.change(w=>w.tokens.shape.density=g)));let rn=v.tokens.ornament,Lo=b(x,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(H(Lo,"Style",ae(Hs.map(g=>({value:g,label:g==="deco"?"Art Deco":Si(g)})),rn.family,g=>t.change(w=>{w.tokens.ornament.family=g,g!=="none"&&w.tokens.ornament.amount<=0&&!w.tokens.ornament.places&&(w.tokens.ornament.amount=.3)},!0))),rn.family!=="none"){H(Lo,"Detail",Me(0,1,.05,rn.ornate??.5,I=>I<.34?"Plain":I<.67?"Medium":"Ornate",I=>t.change(j=>j.tokens.ornament.ornate=I)));let g=R("button",{type:"button",class:"pv-btn"},"Try another design");g.addEventListener("click",()=>t.change(I=>I.tokens.ornament.seed=(I.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let w=R("div",{class:"tune-row"});w.append(g),Lo.append(w)}Je(x,["headings","marks"],[],"Ornaments on every heading"),Pt(x),Fi(x)}function Pt(x){let v=Object.entries(t.fieldRoles?.()??{}).filter(([T])=>!T.startsWith("field_"));if(!v.length)return;let _=t.spec(),S=Ap(),C=b(x,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),M=(T,L)=>t.change(P=>{L?P.fields[T]=L:delete P.fields[T]},!0);if(S.length){let T=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),L=R("p",{class:"tune-note",role:"status"});T.addEventListener("click",()=>{let B=$p(Object.fromEntries(v),S);t.change(G=>{for(let[N]of v)delete G.fields[N];Object.assign(G.fields,B)},!0),L.textContent=`Matched ${Object.keys(B).length} of ${v.length} spots. Check each one below.`});let P=R("div",{class:"tune-row"});P.append(T),C.append(P,L)}else{let T=R("p",{class:"tune-note"}),L=R("a",{href:"/skin-builder/brief/"},"your brief");T.append("List your board's fields in ",L," to pick them by name. Or type each field's number from your Admin CP."),C.append(T)}for(let[T,L]of v){let P=_.fields[T],B;if(S.length){let N=[{value:"",label:"Not on my board"},...S.map(Z=>({value:String(Z.id),label:Z.name?`Field ${Z.id}: ${Z.name}`:`Field ${Z.id}`}))];P&&!S.some(Z=>Z.id===P)&&N.push({value:String(P),label:`Field ${P}`}),B=ae(N,P?String(P):"",Z=>M(T,Z?Number(Z):null))}else{let N=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});N.value=P?String(P):"",N.addEventListener("change",()=>{let Z=Math.trunc(Number(N.value));M(T,N.value.trim()&&Z>=1&&Z<=999?Z:null)}),B=N}let G=H(C,vi(L.label),B);L.label!==vi(L.label)&&(G.title=L.label)}let z=R("button",{type:"button",class:"pv-btn"},"Download field sheet");z.addEventListener("click",()=>{let T=t.spec(),L=Tp(T.skinName,Mp(t.fieldRoles?.()??{},T.fields)),P=R("a",{href:URL.createObjectURL(new Blob([L],{type:"text/html"})),download:`${T.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(P),P.click(),P.remove(),setTimeout(()=>URL.revokeObjectURL(P.href),1e3)});let F=R("div",{class:"tune-row"});F.append(z),C.append(F)}function Fi(x){let v=t.spec().tokens.buttons??{},_=b(x,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(C,M,z=!1)=>t.change(F=>{let T=F.tokens.buttons??={},L=T[C]??{show:"words"};M(L),L.show==="words"&&!L.words&&!L.emoji?delete T[C]:T[C]=L,Object.keys(T).length||delete F.tokens.buttons},z);for(let[C,M]of[["large","Topic and forum buttons"],["small","Post buttons"]]){_.append(R("p",{class:"tune-subhead"},M));for(let z of Qr.filter(F=>Vo[F].size===C)){let F=v[z],T=Vo[z].label;H(_,T,ae(Object.keys(Es).map(P=>({value:P,label:Es[P]})),F?.show??"words",P=>S(z,B=>B.show=P,!0)));let L=F?.show??"words";if(L!=="emoji"){let P=R("input",{type:"text",maxlength:String(cd),placeholder:T});P.value=F?.words??"",P.addEventListener("change",()=>{let B=P.value.trim().replace(/[<>]/g,"");P.value=B,S(z,G=>{B&&B!==T?G.words=B:delete G.words})}),H(_,"Words",P).classList.add("tune-sub")}if(L!=="words"){let P=R("p",{class:"tune-note"}),B=R("input",{type:"text",maxlength:"12",spellcheck:"false"});B.value=F?.emoji??"",B.addEventListener("change",()=>{let N=B.value.trim();if(N&&!ei(N)){P.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}P.textContent=N?"":"Add an emoji. Until then the button shows its words.",S(z,Z=>{N?Z.emoji=N:delete Z.emoji})}),F?.emoji||(P.textContent="Add an emoji. Until then the button shows its words.");let G=H(_,"Emoji",B);G.classList.add("tune-sub"),P.id=`${B.id}-note`,B.setAttribute("aria-describedby",P.id),G.after(P)}}}}function Cu(x){let v=t.spec().tokens.menuIcons,_=b(x,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(H(_,"Menu links show",ae([{value:"",label:"Words only (the layout's own)"},...Object.entries(sd).map(([C,M])=>({value:C,label:M}))],v?.show??"",C=>t.change(M=>{C?M.tokens.menuIcons={...M.tokens.menuIcons??{tile:"none"},show:C}:delete M.tokens.menuIcons},!0))),!v)return;H(_,"Tile",ae(Object.entries(ad).map(([C,M])=>({value:C,label:M})),v.tile,C=>t.change(M=>M.tokens.menuIcons.tile=C)));let S=v.size??(v.show==="icons"?20:16);H(_,"Icon size",Me(Ls[0],Ls[1],1,S,C=>`${C} px`,C=>t.change(M=>M.tokens.menuIcons.size=C)))}function Lu(x){Ce(x,["header","navigation"]),he(x,["board","nav"]),Cu(x),pe(x,["header","navigation"]),qe(x,"header"),Je(x,["header"],[])}function Eu(x){let v=t.spec().tokens.forumImages;Ce(x,["index","boardStats"]),he(x,["category","forum"],"forum titles on the Topic list too");let _=b(x,"Forum images","Admins paste an image into each forum's description.");H(_,"Style",ae([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],v.style,C=>t.change(M=>M.tokens.forumImages.style=C))),H(_,"Shape",ae([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],v.shape,C=>t.change(M=>M.tokens.forumImages.shape=C))),!!t.parts.find(C=>C.id===t.spec().parts.index.part)?.slots?.row?.grid?_.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):H(_,"Where it sits",ae([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],v.place??"auto",C=>t.change(M=>M.tokens.forumImages.place=C))),H(_,"Keep in view",ae(["top","center","bottom"].map(C=>({value:C,label:Si(C)})),v.focus,C=>t.change(M=>M.tokens.forumImages.focus=C))),pe(x,["category","forum","stats"]),Se(x,"small","Header and menu, Topic list, Posts"),Je(x,[],["forums","stats"])}function $u(x){Ce(x,["topicList"]),he(x,["topic"]),pe(x,["topic"]),Je(x,[],["topics"])}function Au(x){Ce(x,["postRow"]),he(x,["postname","posttext"]),pe(x,["post","miniprofile"]),Se(x,"post"),qe(x,"post"),Je(x,["posts"],["posts"])}function Mu(x){Ce(x,["profile"]),he(x,["profilename"]),pe(x,["profile"]),Se(x,"profile"),qe(x,"profile"),Je(x,[],["profile"])}function Tu(x){Ce(x,["memberList"]),he(x,["membername"]),pe(x,["member"]),Se(x,"member"),Je(x,[],["members"])}let Bi={skin:ct,header:Lu,index:Eu,topics:$u,posts:Au,profile:Mu,members:Tu};function nn(){let x=e.scrollTop,v=window.scrollY;e.style.minHeight=`${e.offsetHeight}px`;let _=()=>{e.scrollTop=x,Math.abs(window.scrollY-v)>1&&window.scrollTo(window.scrollX,v)};requestAnimationFrame(()=>{_(),requestAnimationFrame(()=>{_(),e.style.minHeight=""})}),e.textContent="",d=null,p=null,u=null;let S=R("div",{class:"tune-head"});S.append(R("h2",{},"Fine-tune")),e.append(S),e.append(_u());let C=t.picked?.();if(C&&C.address!==i){i=C.address;let M=(C.piece??C.address).split(/[.@/]/)[0],z=Fp[M];z&&z!==r&&(r=z,s.add(z))}if(C||(i=""),C&&A(e,C),c.matches&&e.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let M=Ae("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),z=R("div");for(let[F,T]of Object.entries(Qo)){M.append(Ae("wa-tab",{slot:"nav",panel:F},T));let L=Ae("wa-tab-panel",{name:F});F===r&&(z=R("div",{class:"tune-area",id:"tune-area","data-area":F}),L.append(z)),M.append(L)}M.addEventListener("wa-tab-show",F=>{let T=F.detail?.name;!T||T===r||!(T in Qo)||(r=T,Di(T),setTimeout(()=>{nn(),e.querySelector(`wa-tab[panel="${T}"]`)?.focus()}))}),e.append(M),Bi[r](z),a.add(r)}else for(let[M,z]of Object.entries(Qo)){let F=hr("tune-area-fold",z,s.has(M),P=>{P?(s.add(M),Di(M)):s.delete(M)});F.setAttribute("appearance","outlined");let T=R("div",{class:"tune-area","data-area":M});F.append(T),e.append(F);let L=r;r=M,Bi[M](T),a.add(M),r=L}K()}let Mn=[],po="",Ru={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ma(x){for(let v=x.previousElementSibling;v;v=v.previousElementSibling)if(v.classList.contains("tune-sub-head"))return`${v.textContent}: ${x.dataset.find}`.trim();return(x.dataset.find??"").trim()}function fa(){let x={open:new Set(n),area:r,warnBox:d,floorBox:p},v=[];for(let _ of Object.keys(Qo)){let S=R("div");r=_;try{Bi[_](S)}catch{continue}for(let C of S.querySelectorAll("wa-details.tune-group")){let M=C.getAttribute("summary")??"";v.push({area:_,group:M,label:""});for(let z of C.querySelectorAll(".tune-row[data-find]")){let F=ma(z);F&&!v.some(T=>T.area===_&&T.group===M&&T.label===F)&&v.push({area:_,group:M,label:F})}}}n.clear();for(let _ of x.open)n.add(_);r=x.area,d=x.warnBox,p=x.floorBox,Mn=v}function ga(x){let v=x.toLowerCase().split(/\s+/).filter(Boolean).map(S=>Ru[S]??S);if(!v.length)return[];let _=Mn.map(S=>{let C=`${S.label} ${S.group} ${Qo[S.area]}`.toLowerCase();if(!v.every(z=>C.includes(z)))return null;let M=(S.label||S.group).toLowerCase();return{f:S,score:v.every(z=>M.includes(z))?S.label?1:0:2}}).filter(S=>!!S);return _.sort((S,C)=>S.score-C.score),_.slice(0,12).map(S=>S.f)}function ba(x){r=x.area,s.add(x.area),n.add(`${x.area}:${x.group}`),po="",Di(x.area),nn(),setTimeout(()=>{let v=[...e.querySelectorAll(`.tune-area[data-area="${x.area}"] wa-details.tune-group`)].find(S=>S.getAttribute("summary")===x.group);if(!v)return;v.open=!0;let _=x.label&&[...v.querySelectorAll(".tune-row[data-find]")].find(S=>ma(S)===x.label)||v;_.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),_.classList.add("tune-found"),setTimeout(()=>_.classList.remove("tune-found"),2400),_.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function _u(){let x=R("div",{class:"tune-search",role:"search"}),v=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});v.value=po;let _=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),S=()=>{if(_.textContent="",!po.trim())return;let C=ga(po);if(!C.length){_.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let M of C){let z=R("button",{type:"button",class:"tune-search-hit"});z.append(R("span",{class:"tune-search-name"},M.label||M.group),R("span",{class:"tune-search-where"},M.label?`${Qo[M.area]} \u203A ${M.group}`:Qo[M.area])),z.addEventListener("click",()=>ba(M)),z.addEventListener("keydown",F=>{let T=[..._.querySelectorAll(".tune-search-hit")],L=T.indexOf(z);if(F.key==="ArrowDown")(T[L+1]??T[0])?.focus();else if(F.key==="ArrowUp")(L===0?v:T[L-1])?.focus();else if(F.key==="Escape")v.focus();else return;F.preventDefault()}),_.append(z)}};return v.addEventListener("focus",()=>{Mn=[],setTimeout(()=>{Mn.length||fa(),S()})}),v.addEventListener("input",()=>{po=v.value,Mn.length||fa(),S()}),v.addEventListener("keydown",C=>{if(C.key==="Enter"){let M=ga(po)[0];M&&ba(M),C.preventDefault()}else C.key==="ArrowDown"?(_.querySelector(".tune-search-hit")?.focus(),C.preventDefault()):C.key==="Escape"&&po&&(po="",v.value="",S(),C.preventDefault())}),x.append(v,_),x}function Di(x){let v=Of[x];v&&t.showPage?.(v)}return{refresh:K,redraw:nn}}var Df="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Nf=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Df)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Hf=e=>e.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function Vp(e,t,o){let n=`<script>window.__MW=${JSON.stringify(t).replace(/</g,"\\u003c")}<\/script><script>${Hf(o)}<\/script>`;return e.replace("</head>",()=>`${Nf}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var fr=2,Kp=3,bt={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},en=class extends Error{},ze=e=>!!e&&typeof e=="object"&&!Array.isArray(e),Vf=(e,t)=>JSON.stringify(e)===JSON.stringify(t),jp=e=>io.includes(e),Zp=e=>Mt.includes(e)?e:void 0;function Xp(e,t){if(!ze(e))throw new en("This is not a saved skin.");let o=e.specVersion??1;if(o!==1&&o!==2&&o!==3)throw typeof o=="number"&&o>Kp?new en(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new en(`Unknown skin version: ${String(o)}`);let n=structuredClone(e),r=new Set;if(o===3)return Wf(n,t)&&(jf(n),Gp(n,t,r),Ys(n)),ci(n),{spec:n,notes:[...r]};if(o===2)return Gp(n,t,r),Ys(n),{spec:Up(n),notes:[...r]};let i=ze(n.parts)?n.parts:{},s={},a=t.migrations.filter(d=>d.version<=fr);for(let d of Pe){let u=i[d];if(!ze(u))continue;let p=t.parts[u.part];for(let h of a)Uf(u,h.slotRenames[u.part]??{},h.oldDefaults[u.part]??{},p,r);s[d]=qf(u,p,r)}for(let d of Wp(s,t).values()){let u=0;for(let p of d){let h=s[p.section]?.slots?.[p.slot];if(h)for(let b of[...h.pieces,...h.held??[]])Te(b.entry)||(b.id=`c${++u}`)}}for(let d of a){for(let u of Pe){let p=s[u];if(p){for(let[h,b]of Object.entries(d.retired[p.part]??{}))if(h in p.modifiers){if(p.modifiers[h]===!1){let f=t.parts[p.part];for(let[$,k]of Object.entries(f?.slots??{})){let O=p.slots?.[$]??Kt(k);if(!O.pieces.some(E=>E.id===b)&&!O.held?.some(E=>E.id===b))continue;let A={...O,pieces:O.pieces.filter(E=>E.id!==b)};O.held&&(A.held=O.held.filter(E=>E.id!==b)),Js(p,$,k,A)}r.add(bt.retired)}delete p.modifiers[h]}}}Yp(n,d.addressRenames)}for(let d of Wp(s,t).values()){let u=new Map;for(let h of d)for(let b of h.def.default)u.set(b,(u.get(b)??0)+1);let p=new Map;for(let h of d){let b=s[h.section],f=A=>{if(!Te(A.entry))return!0;let E=(p.get(A.id)??0)+1;return p.set(A.id,E),E<=Math.max(1,u.get(A.id)??0)?!0:(r.add(bt.dropped),!1)},$=h.arrangement,k=$.pieces.filter(f),O=$.held?.filter(f);(k.length!==$.pieces.length||O?.length!==$.held?.length)&&Js(b,h.slot,h.def,{...$,pieces:k,...O?{held:O}:{}})}}for(let d of Pe)s[d]&&(i[d]=s[d]);let l=n.moves;if(ze(l))for(let d of Object.values(l))ze(d)&&Array.isArray(d.order)&&r.add(bt.order),ze(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(bt.elementNudges);delete n.moves;let c=n.tokens;if(ze(c)&&"positions"in c){let d=c.positions;ze(d)&&Object.keys(d).length&&r.add(bt.positions),delete c.positions}return n.specVersion=fr,n.libraryVersion=t.version,Ys(n),{spec:Up(n),notes:[...r]}}function Wp(e,t){let o=new Map;for(let n of Pe){let r=e[n],i=r&&t.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=a.template==="wrapper"&&(n==="header"||n==="navigation")?"wrapper":`${n}:${a.template}`,c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:r.slots?.[s]??Kt(a)}),o.set(l,c)}}return o}function Ys(e){let t=ze(e.parts)?e.parts:{},o=ze(e.layout)&&ze(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t))if(ze(n)){for(let[r,i]of Object.entries(n.slots??{})){let s=i.held??[],a=i.grid?i.pieces.reduce((u,p)=>Math.max(u,p.cell?p.cell.r+p.cell.h-1:0),0):0,l=s.map(({cell:u,...p})=>{let h={...p,hidden:!0};return i.grid&&a<He&&(h.cell={c:1,w:i.grid.cols,r:++a,h:1}),h}),{held:c,...d}=i;o[Gt(n.part,r)]={...d,pieces:[...i.pieces,...l]}}delete n.slots}Object.keys(o).length?e.layout={boxes:o}:delete e.layout,e.specVersion=Kp}function jf(e){let t=ze(e.parts)?e.parts:{},o=ze(e.layout)&&ze(e.layout.boxes)?e.layout.boxes:{};for(let n of Object.values(t)){if(!ze(n))continue;let r=`slot:${n.part}/`;for(let[i,s]of Object.entries(o)){if(!i.startsWith(r))continue;let a=s.pieces.filter(l=>l.hidden).map(({cell:l,hidden:c,...d})=>d);(n.slots??={})[i.slice(r.length)]={...s,pieces:s.pieces.filter(l=>!l.hidden),...a.length?{held:a}:{}}}}delete e.layout,e.specVersion=fr}function Wf(e,t){let o=typeof e.libraryVersion=="number"?e.libraryVersion:fr;return t.migrations.some(n=>n.version>o)}function Up(e){let{specVersion:t,libraryVersion:o,...n}=e;return{specVersion:t,libraryVersion:o,...n}}function Uf(e,t,o,n,r){let i=new Map;for(let[s,a]of Object.entries(t))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>e.slots?.[c]||e.layout?.[c]||e.grid?.[c]||e.pieces?.[c]).length){if(a.some(c=>e.slots?.[c])){let c=[...e.slots?.[s]??[]],d=u=>{if(Te(u)&&c.includes(u))return r.add(bt.dropped);c.push(u)};for(let u of a)for(let p of e.slots?.[u]??o[u]??[])d(p);if(!e.slots?.[s]){let u=new Set(a.flatMap(p=>o[p]??[]));(n?.slots[s]?.default??[]).forEach((p,h)=>{!u.has(p)&&!c.includes(p)&&c.splice(Math.min(h,c.length),0,p)})}(e.slots??={})[s]=c.slice(0,at)}for(let c of a)e.pieces?.[c]&&(e.pieces[s]={...e.pieces[c],...e.pieces[s]??{}}),e.layout?.[c]?.nudge&&Object.keys(e.layout[c].nudge).length&&r.add(bt.nudges),delete e.slots?.[c],delete e.layout?.[c],delete e.grid?.[c],delete e.pieces?.[c]}}function qf(e,t,o){let n={part:e.part,modifiers:{...ze(e.modifiers)?e.modifiers:{}}},r=new Set([...Object.keys(e.slots??{}),...Object.keys(e.layout??{}),...Object.keys(e.grid??{}),...Object.keys(e.pieces??{})]);for(let i of r){let s=t?.slots[i];if(!s){(e.slots?.[i]?.length||e.grid?.[i]?.held?.length)&&o.add(bt.dropped);continue}Js(n,i,s,Gf(s,e.slots?.[i],e.layout?.[i],e.grid?.[i],e.pieces?.[i],o))}return n}function Js(e,t,o,n){if(Vf(n,Kt(o))){delete e.slots?.[t],e.slots&&!Object.keys(e.slots).length&&delete e.slots;return}(e.slots??={})[t]=n}function Gf(e,t,o,n,r,i){let s=[],a=new Set;(t??e.default).forEach((f,$)=>{let k=ot(f);if(!(e.kinds.includes(k)&&(Te(f)?!jp(k)&&!a.has(k):jp(k))))return i.add(bt.dropped);Te(f)&&a.add(k),s.push({piece:qp({id:Te(f)?k:"c0",entry:structuredClone(f)},r),index:$})}),o?.nudge&&Object.values(o.nudge).some(f=>Array.isArray(f)&&(f[0]||f[1]))&&i.add(bt.nudges);let c=s.slice(0,at),d=(n?.held??[]).map(f=>f.entry).filter(f=>{let $=f!==void 0&&e.kinds.includes(ot(f))&&(!Te(f)||!a.has(f));return $?Te(f)&&a.add(f):i.add(bt.dropped),$}).map(f=>qp({id:Te(f)?f:"c0",entry:structuredClone(f)},r)).slice(0,Math.max(0,at-c.length)),u=e.grid??(n?jo:void 0);if(u){let f={...Wo(u)};return n&&(n.cols&&(f.cols=n.cols),n.rows&&(f.rows=n.rows),n.gapX!==void 0&&(f.gapX=n.gapX),n.gapY!==void 0&&(f.gapY=n.gapY),n.rowMin!==void 0&&(f.rowMin=n.rowMin)),{pieces:Ln(c.map(k=>k.piece),f.cols,u.place,(k,O)=>n?.cells?.[c[O].index]),grid:f,...d.length?{held:d}:{}}}d.length&&i.add(bt.dropped);let p=Kf(c,o);if(p.every(f=>f.items.length===1&&!f.align))return{pieces:c.map(f=>f.piece)};let h=[],b=0;for(let f of p)for(let $=0;$<f.items.length;$+=12){let k=f.items.slice($,$+12);b+=1;let O=k.length,A=Math.floor(12/O),E=1;k.forEach((K,X)=>{let re=X===O-1?13-E:A,D={c:E,w:re,r:b,h:1},W=f.align==="between"?X===0?"start":X===O-1?"end":"center":Zp(f.align);W&&(D.x=W),h.push({...K,cell:D}),E+=re})}return{pieces:h,grid:Wo(jo)}}function qp(e,t){let o=Te(e.entry)?t?.[e.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(e.settings=structuredClone(o)),e}function Kf(e,t){let o=[],n=0;return e.forEach(({piece:r,index:i},s)=>{let a=t?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=t?.align?.[String(i)];(s==="between"||Zp(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Yp(e,t){let o=e.tokens;if(!ze(o)||!ze(o.elements)||!Object.keys(t).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[t[r]??r,i]))}function Gp(e,t,o){let n=typeof e.libraryVersion=="number"?e.libraryVersion:fr,r=t.migrations.filter(s=>s.version>n);if(!r.length)return;let i=ze(e.parts)?e.parts:{};for(let s of r){for(let a of Object.values(i))if(ze(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let u=a.slots[c],p=new Set([...u.pieces,...u.held??[]].map(b=>b.id)),h=[...d.pieces,...d.held??[]].filter(b=>!p.has(b.id)).map(({cell:b,...f})=>f);h.length<d.pieces.length+(d.held?.length??0)&&o.add(bt.dropped),u.grid?u.held=[...u.held??[],...h].slice(0,at):u.pieces=[...u.pieces,...h].slice(0,at)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!ze(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(u=>u.id!==c),d.held&&(d.held=d.held.filter(u=>u.id!==c));delete a.modifiers[l]}}Yp(e,s.addressRenames)}e.libraryVersion=t.version}var Ci=class{past=[];future=[];lastKey=null;lastAt=0;record(t,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(t)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(t){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}redo(t){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(t)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var Li=class{constructor(t,o,n=()=>{}){this.lib=t;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new Ci;spec(){return this.current}dispatch(t){let o=Cp(this.current,t,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(t,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),t),this.onChange(this.current,"look"))}load(t,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(t),this.onChange(this.current,"load")}undo(){let t=this.history.undo(this.current);t&&(this.current=t,this.onChange(this.current,"undo"))}redo(){let t=this.history.redo(this.current);t&&(this.current=t,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var Zf=["index","forum","topic","profile","members"],Ei=class extends Error{},_t=()=>{throw new Ei},ao=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:_t(),Rt=(e,t,o)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=o?e:_t(),ea=e=>typeof e=="number"&&Number.isFinite(e)?e:_t(),Qs=e=>typeof e=="boolean"?e:_t(),St=(e,t,o)=>typeof e=="string"&&e.length<=t&&(!o||o.test(e))?e:_t(),br=(e,t)=>t.includes(e)?e:_t();function ta(e){let t=ao(e);return{section:br(t.section,Pe),slot:St(t.slot,40,/^[\w-]+$/)}}function gr(e){let t=ao(e),o=St(t.id,40);return!Rs.test(o)&&!_s.test(o)&&_t(),{...ta(t),id:o}}function Xf(e){let t=ao(e);return t.piece!==void 0?{piece:gr(t.piece)}:{address:St(t.address,200,$s)}}function Yf(e){let t=ao(e),o={c:Rt(t.c,1,so),w:Rt(t.w,1,so),r:Rt(t.r,1,He),h:Rt(t.h,1,He)};return t.x!==void 0&&(o.x=br(t.x,Mt)),t.y!==void 0&&(o.y=br(t.y,Mt)),o}function Jp(e){let t=ao(e);return t.kind==="insert"?{kind:"insert",slot:ta(t.slot),index:Rt(t.index,0,at)}:t.kind==="cell"?{kind:"cell",slot:ta(t.slot),cell:Yf(t.cell)}:_t()}function Jf(e){let t=ao(e),o={a:St(t.a,200,$s),tag:St(t.tag,20,/^[a-z][a-z0-9-]*$/)};if(t.text!==void 0&&(o.text=St(t.text,200)),t.fg!==void 0&&(o.fg=St(t.fg,80)),t.bg!==void 0&&((!Array.isArray(t.bg)||t.bg.length>40)&&_t(),o.bg=t.bg.map(n=>St(n,200))),t.theme!==void 0&&(o.theme=br(t.theme,["light","dark"])),t.now!==void 0){let n=ao(t.now);Object.keys(n).length>30&&_t(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[St(r,30,/^\w+$/),typeof i=="number"?ea(i):St(i,80)]))}return o}function Qp(e){try{let t=ao(e),o=Rt(t.gen,0,Number.MAX_SAFE_INTEGER);switch(t.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:gr(t.piece),target:Jp(t.target)};case"add":return{t:"add",gen:o,target:t.target===null?null:Jp(t.target)};case"resize":return{t:"resize",gen:o,piece:gr(t.piece),c:Rt(t.c,1,so),r:Rt(t.r,1,He),w:Rt(t.w,1,so),h:Rt(t.h,1,He)};case"remove":return{t:"remove",gen:o,piece:gr(t.piece)};case"select":{let n=t.ref===null?null:Xf(t.ref);if(!Array.isArray(t.chain)||t.chain.length>13||n&&!t.chain.length||!n&&t.chain.length)return _t();let r={t:"select",gen:o,ref:n,chain:t.chain.map(Jf)};return t.piece!==void 0&&t.piece!==null&&(r.piece=gr(t.piece)),t.open===!0&&(r.open=!0),r}case"scroll":{let n=ao(t.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:St(n.value,200),offset:ea(n.offset),top:ea(n.top)}}}case"key":return{t:"key",gen:o,key:St(t.key,20),ctrl:Qs(t.ctrl),meta:Qs(t.meta),shift:Qs(t.shift)};case"found":return{t:"found",gen:o,count:Rt(t.count,0,1e6)};case"go":return{t:"go",gen:o,page:br(t.page,Zf)};default:return null}}catch(t){if(t instanceof Ei)return null;throw t}}var Qf=4e3,$i=class{constructor(t,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],t.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(t,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=t,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Qf)}toFrame(t,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(t-r.left)/i,y:(o-r.top)/i}}post(t){this.shown<0||this.shownFrame().contentWindow?.postMessage({...t,gen:this.shown},"*")}hide(t){t.style.visibility="hidden",t.style.pointerEvents="none",t.setAttribute("aria-hidden","true"),t.tabIndex=-1}swap(t){if(t!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=t,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(t){let o=this.frames.findIndex(r=>r.contentWindow===t.source);if(o<0)return;let n=Qp(t.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var e0={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},t0={link:"Your own link",fact:"Your own fact",text:"Your own words"},Xe=(e,t={},...o)=>{let n=document.createElement(e);for(let[r,i]of Object.entries(t))n.setAttribute(r,i);return n.append(...o),n},Ai=class{constructor(t,o,n){this.button=t;this.box=o;this.host=n;t.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(t){this.open=t,this.draw()}draw(){let{button:t,box:o}=this;if(o.hidden=!this.open,t.setAttribute("aria-pressed",String(this.open)),t.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=Xe("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),t.focus()}),o.append(n),this.host.phone()){o.append(Xe("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(Xe("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(e0[this.host.page()]),a=[];for(let[l,c]of Zt(r,i)){let d=c.filter(f=>s.has(f.section));if(!d.length)continue;let u=d[0].section,p=Xe("div",{class:"pv-drawer-group"},Xe("h3",{},this.host.componentName(l,u)));for(let f of d)for(let $ of rr(f.arrangement)){let k=this.chip(`\u21A9 ${gt($)}`,"pv-chip pv-chip-back"),O={section:f.section,slot:f.slot,id:$.id};this.drag(k,()=>({entry:null,kind:ot($.entry),own:Te($.entry),piece:O})),p.append(k)}let h=new Set(xo(c).filter(f=>Te(f.entry)).map(f=>ot(f.entry))),b=[...new Set(d.flatMap(f=>f.def.kinds))];for(let f of b){if(io.includes(f)||h.has(f))continue;let $=this.chip(Ut[f]??f,"pv-chip");this.drag($,()=>({entry:f,kind:f,own:!0})),p.append($)}for(let f of io){if(!b.includes(f))continue;let $=this.made.get(`${l}:${f}`);if($){let O=this.chip(`${gt({entry:$})}`,"pv-chip pv-chip-own");this.drag(O,()=>({entry:$,kind:f,own:!1})),p.append(O)}let k=Xe("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===f)},`${t0[f]}\u2026`);k.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===f?null:{key:l,kind:f},this.draw()}),p.append(k),this.form?.key===l&&this.form.kind===f&&p.append(this.ownForm(l,f))}p.children.length>1&&a.push(p)}a.length||o.append(Xe("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(t,o){return Xe("button",{type:"button",class:o},t)}ownForm(t,o){let n=Xe("form",{class:"pv-drawer-form"}),r=Xe("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=Xe("input",l);return n.append(Xe("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>qt(a.value.trim())?xn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>qt(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Xe("textarea",{name:"text",maxlength:String(oi),rows:"3",required:""});n.append(Xe("label",{class:"tune-row"},"Your words",a)),s=()=>kn(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${oi} characters, with no < or >.`}return n.append(Xe("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${t}:${o}`,l),this.form=null,this.draw()}),n}drag(t,o){t.style.touchAction="none",t.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{t.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(k,O)=>{let A=c.getBoundingClientRect();return k<A.left||k>A.right||O<A.top||O>A.bottom?{x:-1e5,y:-1e5}:l.toFrame(k,O)},u=k=>{if(k.pointerId===r){if(!a){if(Math.hypot(k.clientX-i,k.clientY-s)<4)return;let O=o();this.host.arm(O.entry),l.post({t:"armAdd",kind:O.kind,own:O.own,...O.piece?{piece:O.piece}:{}}),a=Xe("div",{class:"pv-ghost"},t.textContent??""),document.body.append(a)}a.style.left=`${k.clientX}px`,a.style.top=`${k.clientY}px`,l.post({t:"pointer",phase:"move",...d(k.clientX,k.clientY)})}},p=k=>{t.removeEventListener("pointermove",u),t.removeEventListener("pointerup",h),t.removeEventListener("pointercancel",b),removeEventListener("keydown",f,!0),removeEventListener("blur",$),a&&(a.remove(),k?l.post({t:"pointer",phase:"up",...d(k.clientX,k.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},h=k=>k.pointerId===r&&p(k),b=k=>k.pointerId===r&&p(null),f=k=>{k.key==="Escape"&&a&&(k.preventDefault(),k.stopImmediatePropagation(),p(null))},$=()=>p(null);t.addEventListener("pointermove",u),t.addEventListener("pointerup",h),t.addEventListener("pointercancel",b),addEventListener("keydown",f,!0),addEventListener("blur",$)})}};async function wr(e,t={}){let o=await fetch(e,{credentials:"same-origin",...t,headers:{"content-type":"application/json",...t.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function eu(){try{return!!(await wr("/api/me")).user}catch{return!1}}var tu=()=>wr("/api/skins"),ou=e=>wr(`/api/skins/${encodeURIComponent(e)}`),nu=(e,t,o)=>wr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:e,spec:iu(t)})}),ru=e=>wr(`/api/skins/${encodeURIComponent(e)}`,{method:"DELETE"});function oa(e){return!!e.images.background?.startsWith("blob:")}function iu(e){if(!oa(e))return e;let t=structuredClone(e);return delete t.images.background,t}var na="musewith-preview-draft";function su(){try{let e=JSON.parse(localStorage.getItem(na)??"null");return e&&typeof e.base=="string"&&e.spec&&typeof e.spec=="object"?e:null}catch{return null}}function au(e){try{localStorage.setItem(na,JSON.stringify({...e,spec:iu(e.spec)}))}catch{}}function Mi(){try{localStorage.removeItem(na)}catch{}}var Pi=matchMedia(Xs),o0="/skin-builder/preview/pack/",ra=new Map;function tn(e){return ra.has(e)||ra.set(e,fetch(o0+e).then(t=>{if(!t.ok)throw new Error(`Could not load ${e}`);return t.json()})),ra.get(e)}var V={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,selected:null,selectedRef:null},sa=new Map,on,An=[];function n0(e){let t={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return e=e.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),e.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>t[i]??i).join("")}${n}`)}var ee=e=>document.getElementById(e);function Ot(){let e=sa.get(V.spec);if(!e){let t=(An.find(o=>o.id===V.spec)??An[0]).spec;sa.set(V.spec,e=new Li(on,t,r0))}return e}var co=()=>Ot().spec();function r0(e,t){t!=="load"&&la(),ha(),t!=="look"&&(t!=="edit"&&vr(),Ii?.(),lo())}function aa(e,t=[]){try{let o=Xp(e,on),n=[...new Set([...t,...o.notes])];return n.length&&Ye(n.join(" ")),o.spec}catch(o){return Ye(o instanceof en?o.message:"This skin couldn't be opened."),null}}var So,_i=null,ua=null,bu=()=>!1,Ti=e=>`${e.section}/${e.slot}/${e.id}`;function i0(e){switch(e.t){case"scroll":V.scroll=e.anchor;return;case"select":if(!e.ref){if(!V.selected)return;vr(),Ii?.();return}V.selected=d0(e.chain,e.piece?Ti(e.piece):void 0),V.selectedRef=e.ref,wu?.();return;case"drop":{let t=V.selectedRef;t&&"piece"in t&&Ti(t.piece)===Ti(e.piece)&&(V.selectedRef={piece:{...e.target.slot,id:e.piece.id}}),Ri({t:"drop",piece:e.piece,target:e.target});return}case"add":_i&&e.target&&Ri({t:"add",entry:_i,target:e.target}),_i=null;return;case"resize":Ri({t:"resize",piece:e.piece,c:e.c,r:e.r,w:e.w,h:e.h});return;case"remove":V.selected?.piece?.startsWith(Ti(e.piece))&&vr(),Ri({t:"remove",piece:e.piece});return;case"key":bu({key:e.key,ctrlKey:e.ctrl,metaKey:e.meta,shiftKey:e.shift});return;case"found":{if(!Xt)return;let t=e.count===0?Xt.pages.shift():void 0;t?(V.page=t,V.scroll=null,lo()):Xt=null;return}case"go":V.page=e.page,V.scroll=null,lo();return}}function Ri(e){Xt=null;let t=Ot().dispatch(e);t.ok?t.notes.length&&(Ye(t.notes.join(". ")+"."),t.notes.some(o=>o.endsWith("went to Waiting"))&&ua?.toggle(!0)):Ye(t.reason)}var ge={id:"",spec:null,list:[],max:25,member:!1},Ye=e=>ee("pv-save-status").textContent=e;function ha(){let e=sa.get(V.spec);ee("pv-undo").disabled=!e?.canUndo(),ee("pv-redo").disabled=!e?.canRedo()}var lu;function la(){clearTimeout(lu),lu=setTimeout(()=>au({base:V.spec,...ge.id?{savedId:ge.id}:{},name:ee("pv-name").value,spec:co()}),400)}var ia=()=>{};function zi(){if(ee("pv-back").textContent=ge.id?"Back to saved":"Start over",ee("pv-login").hidden=ge.member,ee("pv-save-tools").hidden=!ge.member,!ge.member)return;ee("pv-save").textContent=ge.id?"Save changes":"Save",ee("pv-save-new").hidden=!ge.id,ee("pv-delete").hidden=!ge.id;let e=ee("pv-saved");e.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ge.list.length?`Your saved skins (${ge.list.length} of ${ge.max})`:"No saved skins yet"}),...ge.list.map(t=>Object.assign(document.createElement("option"),{value:t.id,textContent:t.name}))),e.value=ge.id,e.disabled=!ge.list.length}async function ca(){let e=await tu();ge.list=e.skins,ge.max=e.max}async function cu(e,t){Ye("Opening\u2026");try{let o=await ou(e);Ye(`Opened ${o.name}.`);let n=aa(o.spec,o.notes);if(!n)return;ge.id=o.id,ge.spec=structuredClone(n),ee("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Mi(),Ot().load(n,!0)}catch(o){Ye(o.message)}zi(),t(),lo()}async function du(e){let t=ee("pv-name"),o=t.value.trim()||co().board.name;t.value=o;let n=co();Ye("Saving\u2026");try{let r=await nu(o,n,e?void 0:ge.id||void 0);ge.id=r.id,ge.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await ca(),Mi(),Ye(`Saved ${r.name}.${oa(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){Ye(r.message)}zi()}var Xt=null;function pu(){Xt&&So.post({t:"find",hex:Xt.hex,kind:Xt.kind})}var wu;function vr(){V.selected=null,V.selectedRef=null}var vu=new Map;function yu(e){let[t,o,n]=e.split("/");return!t||!o||!n||!Pe.includes(t)?null:{section:t,slot:o,id:n}}function s0(e){let t=yu(e);if(!t)return[];let o=co().parts[t.section],n=on.parts[o.part]?.slots[t.slot];if(!n)return[];let r=Uo(co(),t.section,n,t.slot).pieces.find(i=>i.id===t.id);return!r||typeof r.entry!="string"?[]:(ti[r.entry]??[]).filter(i=>n.kinds.includes(i))}var xu={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},a0={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function ku(e){let t=e.split("@")[0];if(t==="zones/wrapper")return"Page zone";if(t.includes("/")){let[n,r]=t.split("/");return r==="wrapper"?l0[n.split(".")[0]]??"Page":xu[r]??"Page"}let o=vu.get(t);return o?Ut[o]??"Piece":"Piece"}var l0={header:"Header",navigation:"Menu"};function uu(e){let t=(e.text??"").replace(/\s+/g," ").trim(),o=t.length>28?`${t.slice(0,26)}\u2026`:t;return`${ku(e.a)}: ${a0[e.tag]??"box"}${o?` "${o}"`:""}`}function Su(e){let t=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(e??"");if(o)return{hex:t([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(e??"");return n?{hex:t([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var da=e=>{let t=Su(e);return t&&t.alpha>0?t.hex:""};function c0(e){if(!Array.isArray(e))return"";let t=e.map(n=>Su(String(n))).filter(n=>!!n&&n.alpha>0);if(!t.length)return"";let o=t[t.length-1].hex;for(let n=t.length-2;n>=0;n--)o=ho(o,t[n].hex,Math.min(1,t[n].alpha));return o}function hu(e,t){let o=da(String(e.fg??"")),n=c0(e.bg);return o&&n&&(t==="light"||t==="dark")?{theme:t,color:o,behind:n}:void 0}function d0(e,t){let o=e[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:uu(o),parents:e.slice(1).map(i=>({address:i.a,name:uu(i),seen:hu(i,o.theme)})),seen:hu(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:da(String(n.color??"")),background:da(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:V.width==="phone",...t?{piece:t}:{}}}var mu=0,p0=0;function u0(e,t){let o={},n={};for(let[r,i]of Zt(e,on)){n[r]=[...new Set(xo(i).filter(s=>Te(s.entry)).map(s=>ot(s.entry)))];for(let{section:s,slot:a,def:l,arrangement:c}of i){let d={component:ir(s,l.template),takes:l.kinds,mode:c.grid?"grid":"flow",axis:l.axis};if(c.grid){d.cols=c.grid.cols,d.cells=c.pieces.filter(p=>!p.hidden).map(p=>({id:p.id,cell:p.cell}));let u=l.grid?.place??{};d.sizes=Object.fromEntries(Object.entries(u).map(([p,h])=>[p,{w:h.w,h:h.h}]))}o[`${s}/${a}`]=d}}return{gen:t,mode:V.width==="phone"||Pi.matches?"pick":"edit",slots:o,own:n,names:Ut,selected:V.selectedRef??(V.selected?{address:V.selected.address}:null),scroll:V.scroll}}var pa={},Ii=null;async function lo(){let e=++mu,t=ee("pv-status");t.textContent="Loading\u2026";try{let o=co();ha();let[n,r]=await Promise.all([tn("base.json"),tn(`pages/${V.page}.json`)]),i=Object.values(o.parts).map(b=>b.part),s={};await Promise.all(i.map(async b=>s[b]=await tn(`parts/${b}.json`)));for(let b of Object.values(s))for(let f of Object.values(b.manifest.slots??{}))for(let[$,k]of Object.entries(f.blocks))k&&vu.set(k,$);if(e!==mu)return;let a={};for(let b of Pe){let f=s[o.parts[b].part];Object.assign(a,pp(f.manifest,En(o,b),$=>f.blocks[$]?.fields))}up(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(pa)&&(pa=a,Ii?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;V.theme==="dark"&&!d&&(V.theme="light"),V.theme==="light"&&!c&&(V.theme="dark");for(let b of document.querySelectorAll("[data-theme-pick]")){let f=b.dataset.themePick;b.hidden=f==="dark"?!d:!c}let u=bp(o,{base:n,page:r,parts:s},V.page,{theme:V.theme,markPieces:!0,inspect:!0}).html,p=V.viewer==="member"?n0(u):u,h=++p0;So.show(Vp(xp(yp(p).html),u0(o,h),'"use strict";(()=>{var rt=Object.defineProperty;var it=(n,e,t)=>e in n?rt(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var k=(n,e,t)=>it(n,typeof e!="symbol"?e+"":e,t);var ue=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var st={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Xt=Object.keys(st);var ke=/^[\\w.-]+(~\\d{1,2})?(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var Te=/^[a-z][a-z0-9-]{0,31}$/,K=/^c\\d+$/;var j=class extends Error{},D=()=>{throw new j},q=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:D();var Le=n=>typeof n=="number"&&Number.isFinite(n)?n:D(),pt=n=>typeof n=="boolean"?n:D(),W=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:D(),U=(n,e)=>e.includes(n)?n:D();function ut(n){let e=q(n);return{section:U(e.section,ue),slot:W(e.slot,40,/^[\\w-]+$/)}}function ve(n){let e=q(n),t=W(e.id,40);return!Te.test(t)&&!K.test(t)&&D(),{...ut(e),id:t}}function dt(n){let e=q(n);return e.piece!==void 0?{piece:ve(e.piece)}:{address:W(e.address,200,ke)}}function Ae(n,e){try{let t=q(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:W(t.kind,40,/^[\\w-]+$/),own:pt(t.own)};return t.piece!==void 0&&(o.piece=ve(t.piece)),o}case"pointer":return{t:"pointer",gen:e,phase:U(t.phase,["move","up","cancel"]),x:Le(t.x),y:Le(t.y)};case"find":return{t:"find",gen:e,hex:W(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:U(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,ref:t.ref===null?null:dt(t.ref)};case"step":return{t:"step",gen:e,key:U(t.key,["Escape"])};default:return null}}catch(t){if(t instanceof j)return null;throw t}}var mt={w:4,h:1},de=(n,e)=>n.section===e.section&&n.slot===e.slot,Me=n=>(n.right-n.left)*(n.bottom-n.top),ft=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function ht(n){let e={left:n.left-12,top:n.top-12,right:n.right+12,bottom:n.bottom+12};if(e.bottom-e.top<32){let o=(e.top+e.bottom)/2;e.top=o-32/2,e.bottom=o+32/2}return e}function gt(n,e,t){let o=ht(n.rect);if(e.x<o.left||e.x>o.right||e.y<o.top||e.y>o.bottom||!n.takes.includes(t.kind)||t.component!==void 0&&t.component!==n.component)return!1;let r=!!t.piece&&t.component===n.component;return!(t.own&&((n.pieces.some(s=>s.id===t.kind)||n.cells?.some(s=>s.id===t.kind))&&!(t.piece&&de(t.piece,n.slot))||n.ownInComponent.includes(t.kind)&&!r)||t.self?.some(i=>ft(n.rect,i)))}function Pe(n,e,t){let o=n.filter(i=>gt(i,e,t));if(!o.length)return null;o.sort((i,s)=>s.depth-i.depth||Me(i.rect)-Me(s.rect));let r=o[0];return{target:r.mode==="grid"?wt(r,e,t):xt(r,e,t),at:r}}function bt(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function xt(n,e,t){let o=t.piece&&de(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&bt(i.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function Ce(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let c=e<r?r-e:e>i?e-i:0;c<o&&(o=c,t=s)}),t+1}var yt=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function H(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&yt(o.cell,e)).map(o=>o.id)}function wt(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,c=!!t.piece&&de(t.piece,n.slot),u=c?t.piece.id:void 0,f=c&&t.size?t.size:n.sizes?.[t.kind]??mt,b=c&&t.grab?t.grab:[0,0],h=Math.max(1,Math.min(i,f.w)),a=Math.max(1,Math.min(s,f.h)),x=Ce(o,e.x),L=Ce(r,e.y),S=(w,R)=>({c:Math.max(1,Math.min(i-w+1,x-Math.min(b[0],w-1))),w,r:Math.max(1,Math.min(s-R+1,L-Math.min(b[1],R-1))),h:R}),T=S(h,a);if(!c&&!H(n,{c:x,w:1,r:L,h:1}).length){for(;h>1&&H(n,T=S(h,a)).length;)h--;for(;a>1&&H(n,T=S(h,a)).length;)a--;T=S(h,a)}return{kind:"cell",slot:n.slot,cell:T}}var St=4;function z(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let c=e<r?r-e:e>i?e-i:0;c<o&&(o=c,t=s)}),t+1}function Oe(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],i=e[Math.min(e.length,t.r)-1],s=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var _e=(n,e)=>n.section===e.section&&n.slot===e.slot;function Et(n,e,t,o){let r=n.filter(a=>!a.pieces.length&&a.mode==="flow"&&a.takes.includes(o.kind)).map(a=>a.rect);if(!t||!e)return{target:null,spots:r};if(t.kind==="cell"){let a=o.piece&&_e(o.piece,e.slot)?o.piece.id:void 0;return{target:t,spots:r,box:Oe(e.xs??[[e.rect.left,e.rect.right]],e.ys??[[e.rect.top,e.rect.bottom]],t.cell),warn:H(e,t.cell,a).length}}let i=o.piece&&_e(o.piece,e.slot)?o.piece.id:void 0,s=e.pieces.filter(a=>a.id!==i);if(!s.length)return{target:t,spots:r,box:e.rect};let c=3,u=s[t.index],f=s[t.index-1];if(e.axis==="column"){let a=u?u.rect.top-c:f.rect.bottom+c,x=(u??f).rect;return{target:t,spots:r,bar:{left:x.left,right:x.right,top:a-2,bottom:a+2}}}let b=(u??f).rect,h=u?b.left-c:b.right+c;return{target:t,spots:r,bar:{left:h-2,right:h+2,top:b.top,bottom:b.bottom}}}function kt(n,e,t,o,r,i){let{c:s,r:c}=n,u=n.c+n.w-1,f=n.r+n.h-1;return e.includes("e")&&(u=Math.max(s,Math.min(r,t))),e.includes("w")&&(s=Math.min(u,Math.max(1,t))),e.includes("s")&&(f=Math.max(c,Math.min(i,o))),e.includes("n")&&(c=Math.min(f,Math.max(1,o))),{...n,c:s,r:c,w:u-s+1,h:f-c+1}}var Q=class{constructor(e){k(this,"host",e);k(this,"state","idle");k(this,"pointer",-1);k(this,"from",{x:0,y:0});k(this,"grab",null);k(this,"scene",[]);k(this,"now",null)}press(e,t,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",i&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<St)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let i=this.now,s=this.grab;if(this.end(),!(!r||!i)){if(s.kind==="resize"){let c=i.size;c&&(c.c!==s.cell.c||c.r!==s.cell.r||c.w!==s.cell.w||c.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,c:c.c,r:c.r,w:c.w,h:c.h});return}i.target&&(s.kind==="move"?this.host.send({t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="resize"){let r=kt(o.cell,o.edge,z(o.xs,e),z(o.ys,t),o.xs.length,o.ys.length);this.now={target:null,spots:[],box:Oe(o.xs,o.ys,r),size:r}}else{let r=Pe(this.scene,{x:e,y:t},o.info);this.now=Et(this.scene,r?.at??null,r?.target??null,o.info)}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.scene=[],this.host.draw(null)}};var Rt="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function Ie(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let u=n.createElement("style");u.setAttribute("data-mw-find",""),u.textContent=Rt,n.head.appendChild(u)}for(let u of n.querySelectorAll("[data-mw-found]"))u.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],c=n.body.getElementsByTagName("*");for(let u=0;u<c.length&&s.length<60;u++){let f=c[u],b=o.getComputedStyle(f);if(b.display==="none"||b.visibility==="hidden")continue;let h=f.getBoundingClientRect();if(h.width<2||h.height<2)continue;let a=!1;t==="text"?a=b.color===i&&[...f.childNodes].some(x=>x.nodeType===3&&!!x.textContent?.trim()):t==="line"?a=["Top","Right","Bottom","Left"].some(x=>parseFloat(b.getPropertyValue(`border-${x.toLowerCase()}-width`))>0&&b.getPropertyValue(`border-${x.toLowerCase()}-color`)===i):a=b.backgroundColor===i&&!s.some(x=>x.contains(f)),a&&s.push(f)}for(let u of s)u.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(u=>u.removeAttribute("data-mw-found")),3e3),s.length}var $e="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function Tt(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function De(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let c=Tt(i);c?e(c):t($e,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t($e,o.target.getBoundingClientRect().bottom)},!0)}var N="#c2185b",Ne="#e65100",Lt=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${N};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#sel{position:fixed;display:none;border:2px solid ${N};border-radius:2px}\n#ghosts>div{position:fixed;border:1px dashed rgba(194,24,91,.55);border-radius:2px}\n#tb{position:fixed;display:none;gap:3px;align-items:center;pointer-events:auto;padding:2px;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#tb button{position:static;display:flex;min-width:28px;height:28px}\n#tb button[hidden]{display:none}\n#tb button:disabled{opacity:.45;cursor:default}\n#trash{background:#b71c1c;cursor:pointer}\n#move{cursor:grab}\n#name,#parent,#settings{cursor:pointer}\n#tbnote{display:none;padding:0 6px;color:#333;font:12px/1 system-ui,sans-serif;white-space:nowrap}\n#menu{position:fixed;display:none;flex-direction:column;gap:2px;padding:4px;border-radius:8px;background:#fff;pointer-events:auto;box-shadow:0 2px 8px rgba(0,0,0,.35)}\n#menu button{position:static;display:flex;justify-content:flex-start;height:28px;cursor:pointer}\n.h{min-width:0;width:24px;height:24px;padding:0;background:transparent;box-shadow:none;border-radius:0}\n.h::after{content:"";width:10px;height:10px;background:#fff;border:2px solid ${N};border-radius:2px}\n@media (pointer:coarse){#tb button,#menu button{min-width:44px;height:44px}.h{width:44px;height:44px}}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${N};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${N};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${N};background:rgba(194,24,91,.14);border-radius:4px}\n#box[data-warn]{border-color:${Ne};background:rgba(230,81,0,.16)}\n#warn{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${Ne};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n`,Z=["n","ne","e","se","s","sw","w","nw"];function X(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var J=class{constructor(e){k(this,"host");k(this,"root");k(this,"tools");k(this,"tag");k(this,"sel");k(this,"ghosts");k(this,"tbnote");k(this,"view",null);k(this,"bar");k(this,"box");k(this,"warn");k(this,"spots");k(this,"noteEl");k(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=Lt;let o=(u,f,b,h="")=>{let a=e.createElement(u);return a.id=f,h&&(a.textContent=h),b.appendChild(a),a};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.box=o("div","box",r),this.bar=o("div","bar",r),this.warn=o("div","warn",r);let i=o("div","tools",this.root);this.ghosts=o("div","ghosts",i),this.sel=o("div","sel",i);let s={};for(let u of Z){let f=o("button",`h-${u}`,i);f.className="h",f.dataset.edge=u,f.title="Drag to resize",f.style.cursor=`${u}-resize`,s[u]=f}let c=o("div","tb",i);c.setAttribute("role","toolbar"),this.tools={bar:c,move:o("button","move",c,"\\u283F"),name:o("button","name",c),parent:o("button","parent",c,"\\u2934"),settings:o("button","settings",c,"\\u2699"),trash:o("button","trash",c,"\\u{1F5D1}"),menu:o("div","menu",i),handles:s},this.tbnote=o("span","tbnote",c),this.tools.move.title="Drag to move",this.tools.name.title="The boxes around it",this.tools.parent.title="Select the box around it",this.tools.settings.title="Its settings",this.tools.trash.title="Take it out",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showSelection(e,t=this.view){let{bar:o,menu:r,handles:i,move:s,trash:c}=this.tools;this.view=e?t:null,this.ghosts.replaceChildren();for(let w of Object.values(i))w.style.display="none";if(!e||!t){this.sel.style.display="none",delete this.sel.dataset.ref,o.style.display="none",r.style.display="none";return}let u=this.host.ownerDocument,f=u.defaultView;this.sel.dataset.ref=t.ref,X(this.sel,{left:e.left-2,top:e.top-2,right:e.right+2,bottom:e.bottom+2});for(let w of t.others){let R=u.createElement("div");X(R,w),this.ghosts.appendChild(R)}this.tools.name.textContent=t.name,this.tools.parent.disabled=!t.chain.length,s.hidden=!t.move,c.hidden=!t.remove,this.tbnote.textContent=t.note??"",this.tbnote.style.display=t.note?"block":"none",o.style.display="flex";let b=o.offsetWidth,h=o.offsetHeight,a=e.top-h-6;if(a<2&&(a=e.top<2&&e.bottom>h+12?4:e.bottom+6),o.style.left=`${Math.max(2,Math.min(f.innerWidth-b-2,e.left))}px`,o.style.top=`${Math.max(2,Math.min(f.innerHeight-h-2,a))}px`,r.style.display!=="none"&&this.placeMenu(),!t.handles)return;let x=i.n.offsetWidth||24,L=e.right-e.left<40||e.bottom-e.top<40?x/2:0,S={w:e.left-L,c:(e.left+e.right)/2,e:e.right+L},T={n:e.top-L,c:(e.top+e.bottom)/2,s:e.bottom+L};for(let w of Z){let R=w.includes("w")?S.w:w.includes("e")?S.e:S.c,A=w.includes("n")?T.n:w.includes("s")?T.s:T.c,M=i[w];M.style.display="flex",M.style.left=`${R-x/2}px`,M.style.top=`${A-x/2}px`}}toggleMenu(e=this.tools.menu.style.display==="none"){let{menu:t}=this.tools;if(!e||!this.view?.chain.length){t.style.display="none";return}let o=this.host.ownerDocument;t.replaceChildren(...this.view.chain.map((r,i)=>{let s=o.createElement("button");return s.textContent=r,s.dataset.level=String(i+1),s})),t.style.display="flex",this.placeMenu()}placeMenu(){let{menu:e,name:t}=this.tools,o=this.host.ownerDocument.defaultView,r=t.getBoundingClientRect();e.style.left=`${Math.max(2,Math.min(o.innerWidth-e.offsetWidth-2,r.left))}px`;let i=r.bottom+4;e.style.top=`${i+e.offsetHeight<o.innerHeight?i:Math.max(2,r.top-e.offsetHeight-4)}px`}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.warn.style.display="none",this.box.removeAttribute("data-warn"),this.spots.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");X(r,o),this.spots.appendChild(r)}e.bar&&X(this.bar,e.bar),e.box&&(X(this.box,e.box),e.warn&&(this.box.setAttribute("data-warn",""),this.warn.textContent=e.warn===1?"1 piece goes to Waiting":`${e.warn} pieces go to Waiting`,this.warn.style.display="block",this.warn.style.left=`${e.box.left}px`,this.warn.style.top=`${Math.max(2,e.box.top-24)}px`))}};var vt="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}";function At(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function Mt(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=At(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var ee=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function Ct(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function me(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:Ct(n)+(o?` in ${o}`:"")}function Ge(n,e){let t=n.document,o=[];for(let c=ee(e);c&&(o.push({a:c.getAttribute("data-mw-el"),tag:c.tagName.toLowerCase(),text:(c.textContent??"").trim().slice(0,60),fg:n.getComputedStyle(c).color,bg:Mt(n,c)}),!(o.length>12));c=ee(c.parentElement));if(!o.length)return o;let r=ee(e),i=n.getComputedStyle(r),s=c=>parseFloat(c)||0;return o[0].theme=t.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",o[0].now={size:s(i.fontSize),weight:s(i.fontWeight),spacing:s(i.letterSpacing),lineHeight:i.lineHeight==="normal"?1.3:s(i.lineHeight)/(s(i.fontSize)||16),padX:s(i.paddingLeft),padY:s(i.paddingTop),radius:s(i.borderTopLeftRadius),opacity:s(i.opacity),color:i.color,background:i.backgroundColor,width:Math.round(r.getBoundingClientRect().width),pic:r.tagName==="IMG"||r.querySelector("img")||i.backgroundImage.includes("url(")?1:0},o}function Be(n,e,t,o){let r=n.defaultView,i=n.createElement("style");i.setAttribute("data-mw-frame",""),i.textContent=vt,n.head.append(i);let s=null,c=(u,f,b)=>{if(u===t.host){t.showTag(null);return}let h=o()?null:ee(u);h!==s&&(s?.removeAttribute("data-mw-hover"),s=h,s?.setAttribute("data-mw-hover","")),t.showTag(h?me(h,e.names):null,f,b)};return n.addEventListener("mouseleave",()=>c(null,0,0)),r.addEventListener("submit",u=>{u.preventDefault(),u.stopImmediatePropagation()},!0),{hover:c}}function Fe(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")&&(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey}))},!0)}var We={w:64,h:28},Pt=40,ze="data-mw-piece";function te(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var _t=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function fe(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(ze)&&e++;return e}function Ot(n){let[e,t]=n.split("/");return{section:e,slot:t}}function Xe(n,e){let t=[];for(let o of n){let r=o.getAttribute(ze);if(!r||!r.startsWith(e+"/"))continue;let i=te(o);i&&t.push({id:r.slice(e.length+1),rect:i,el:o})}return t}function he(n,e,t,o,r){return{slot:Ot(n),component:e.component,rect:o,depth:r,takes:e.takes,ownInComponent:t.own[e.component]??[],mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function He(n,e,t,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(u=>parseFloat(u)).filter(u=>Number.isFinite(u)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),c=e;return s.map(u=>{let f=[c,c+u];return c+=u+o,f})}function ne(n,e,t,o){let r=te(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=w=>parseFloat(w)||0,c=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),u=r.top+s(i.paddingTop)+s(i.borderTopWidth),f=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),b=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),h=s(i.columnGap),a=s(i.rowGap),x=(t.cells??[]).reduce((w,R)=>Math.max(w,R.cell.r+R.cell.h-1),1),L=He(i.gridTemplateColumns,c,f,h,t.cols??12),S=He(i.gridTemplateRows,u,b,a,x);for(let w=0;w<2;w++){let R=S[S.length-1][1];S.push([R+a,R+a+Pt])}let T=he(e,t,o,{...r,bottom:Math.max(r.bottom,S[S.length-1][1])},fe(n));return T.pieces=Xe([...n.children],e).map(({id:w,rect:R})=>({id:w,rect:R})),T.xs=L,T.ys=S,T.cells=t.cells??[],T}function Ye(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let c=i[1],u=[];for(let a=r.nextSibling;a&&!(a.nodeType===8&&a.data.trim()==="/mw-slot");a=a.nextSibling)a.nodeType===1&&u.push(a);let f=Xe(u,c),b=_t(f.map(a=>a.rect));if(!b)continue;let h=he(c,s,e,b,fe(r));h.pieces=f.map(({id:a,rect:x})=>({id:a,rect:x})),t.push(h)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],c=s&&ne(r,i,s,e);c&&t.push(c)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let c=r.getBoundingClientRect();!c.left&&!c.top&&!c.width&&!c.height&&!r.offsetParent||t.push(he(i,s,e,{left:c.left,top:c.top,right:c.left+We.w,bottom:c.top+We.h},fe(r)))}return t}var Ve=["data-mw-piece","data-mw-el"];function It(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function $t(n,e,t,o){let r=0;for(let i of n.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===t&&r++}return 0}function Dt(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!Ve.some(c=>r.hasAttribute(c));)r=r.parentElement;if(!r||It(e,r))continue;let i=Ve.find(c=>r.hasAttribute(c)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${$t(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function Nt(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function Ke(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,c=Nt(t,i);c?c.scrollTop+=s:t.scrollBy(0,s);return}}t.scrollTo(0,e.top)}function Ue(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(Dt(n)),100)},!0)}var oe=n=>n?"address"in n?`a:${n.address}`:`p:${n.piece.section}/${n.piece.slot}/${n.piece.id}`:"",re=(n,e)=>oe(n)===oe(e);function je(n,e){let t=e;for(let o=0;t&&o<64;o++){if(n.exists(t)&&!n.locked(t))return t;t=n.parent(t)}return null}function qe(n,e,t){let o=n.children(e?n.parent(e):null).filter(i=>!n.locked(i));if(!o.length)return e;if(!e)return t===1?o[0]:o[o.length-1];let r=o.findIndex(i=>re(i,e));return r<0?o[0]:o[(r+t+o.length)%o.length]}function ge(n,e,t){let o=n.selected&&t.exists(n.selected)?n.selected:null;switch(e.t){case"click":return{selected:je(t,e.target)};case"background":return{selected:null};case"escape":return{selected:o?je(t,t.parent(o)):null};case"tab":return{selected:qe(t,o,1)};case"shiftTab":return{selected:qe(t,o,-1)};case"enter":return o?{selected:t.children(o).find(i=>!t.locked(i))??o}:{selected:null};case"redraw":return{selected:o}}}var be="[data-mw-el],[data-mw-piece]";function $(n){let e=n&&/^(\\w+)\\/([\\w-]+)\\/([\\w-]+)$/.exec(n);return e?{section:e[1],slot:e[2],id:e[3]}:null}var Gt=n=>`${n.section}/${n.slot}/${n.id}`;function xe(n){return(n&&n.nodeType===1?n:n?.parentElement??null)?.closest?.(be)??null}function O(n){let e=$(n.getAttribute("data-mw-piece"));return e?{piece:e}:{address:n.getAttribute("data-mw-el")}}function G(n,e){let[t,o]="piece"in e?["data-mw-piece",Gt(e.piece)]:["data-mw-el",e.address];return[...n.querySelectorAll(`[${t}]`)].filter(r=>r.getAttribute(t)===o&&!("address"in e&&r.hasAttribute("data-mw-piece")))}function C(n){let e=n.getBoundingClientRect();if(e.width>0||e.height>0)return{left:e.left,top:e.top,right:e.right,bottom:e.bottom};let t=null;for(let o of n.children){let r=C(o);r&&(t=t?{left:Math.min(t.left,r.left),top:Math.min(t.top,r.top),right:Math.max(t.right,r.right),bottom:Math.max(t.bottom,r.bottom)}:r)}return t}function Y(n,e){return e.find(t=>{let o=C(t);return o&&o.bottom>0&&o.top<n.innerHeight})??e[0]??null}function I(n){return n.parentElement?.closest(be)??null}var ie=n=>n.hasAttribute("data-mw-lock");function Qe(n,e){let t=n.defaultView,o=i=>{let s=G(n,i),c=e();if(c){let u=s.find(f=>f===c||f.contains(c)||c.contains(f));if(u)return u}return Y(t,s)},r=i=>{let s=i??n.body;return s?[...s.querySelectorAll(be)].filter(c=>I(c)===i&&C(c)).map(O):[]};return{parent:i=>{let s=o(i),c=s&&I(s);return c?O(c):null},children:i=>r(i?o(i):null),exists:i=>{let s=o(i);return!!s&&!!C(s)},locked:i=>{let s=o(i);return!s||ie(s)}}}var ye=-2,Bt=1500,Ft=4;function Wt(n){let e=n.__MW;if(!e)return;let t=e,o=n.document,r=l=>n.parent.postMessage({...l,gen:t.gen},"*"),i=t.mode==="edit",s=new J(o),c=!1,u=new Q({scene:()=>Ye(o,t),send:l=>r(l),draw:l=>{s.draw(l),l?(o.documentElement.setAttribute("data-mw-dragging",""),c=!0,x&&(A(x,!1),x=null),s.showSelection(null)):(o.documentElement.removeAttribute("data-mw-dragging"),se())}}),f=()=>u.state==="dragging";u.listen(n),Fe(o,l=>r({t:"key",...l})),De(o,l=>r({t:"go",page:l}),(l,p)=>s.note(l,p));let b=Be(o,t,s,f),h=null,a=null,x=null,L=Qe(o,()=>a),S=l=>l?.closest("[data-mw-piece]")??null,T=l=>l.parentElement?.hasAttribute("data-mw-grid")?l.parentElement:null,w=l=>me(l,t.names),R=(l=!1)=>{if(!h||!a){r({t:"select",ref:null,chain:[]});return}let p=Ge(n,a);if(!p.length)return;let m=$(S(a)?.getAttribute("data-mw-piece")??null);r({t:"select",ref:h,chain:p,...m?{piece:m}:{},...l?{open:!0}:{}})};function A(l,p=!0){let m=l?O(l):null,d=!re(m,h)||l!==a;h=m,a=l,s.toggleMenu(!1),se(),p&&d&&R()}function M(l){let p=ge({selected:h},l,L).selected;if(!p)return A(null);let m=G(o,p),d=a?m.find(g=>g.contains(a)||a.contains(g)):void 0;A(d??Y(n,m))}function se(){if(f())return;let l=a&&a.isConnected?C(a):null;if(!a||!l){s.showSelection(null);return}let p=S(a),m=p===a,d=G(o,O(a)).filter(E=>E!==a).map(C).filter(E=>!!E),g=[];for(let E=I(a);E&&g.length<12;E=I(E))!ie(E)&&C(E)&&g.push(w(E));let y=[];p&&!m&&y.push(`Moves the ${w(p)}`),d.length&&y.push(`Changes every one (${d.length+1})`),s.showSelection(l,{name:w(a),chain:g,move:i&&!!p&&!!le(p,l.left,l.top),remove:i&&!!p,handles:i&&m&&!!we(p,"se"),...y.length?{note:y.join(" \\xB7 ")}:{},others:d,ref:oe(h)})}let le=(l,p,m)=>{let d=$(l.getAttribute("data-mw-piece")),g=d&&t.slots[`${d.section}/${d.slot}`];if(!d||!g)return null;let y=l.getAttribute("data-mw-kind")??d.id,E=te(l),_={kind:"move",piece:d,info:{piece:d,component:g.component,kind:y,own:!K.test(d.id),...E?{self:[E]}:{}}},v=g.cells?.find(V=>V.id===d.id)?.cell,F=T(l),P=v&&F&&ne(F,`${d.section}/${d.slot}`,g,t);return v&&P&&(_.info.size={w:v.w,h:v.h},_.info.grab=[Math.max(0,Math.min(v.w-1,z(P.xs,p)-v.c)),Math.max(0,Math.min(v.h-1,z(P.ys,m)-v.r))]),_},we=(l,p)=>{let m=$(l.getAttribute("data-mw-piece")),d=m&&t.slots[`${m.section}/${m.slot}`],g=d?.cells?.find(_=>_.id===m.id)?.cell,y=T(l),E=m&&d&&g&&y&&ne(y,`${m.section}/${m.slot}`,d,t);return E?{kind:"resize",piece:m,cell:g,edge:p,xs:E.xs,ys:E.ys.slice(0,-1)}:null},ce=(l,p,m)=>{if(!p||!u.press(l.pointerId,l.clientX,l.clientY,p))return!1;l.preventDefault(),n.focus();try{m?.setPointerCapture(l.pointerId)}catch{}return!0},Se=()=>{let l=$(S(a)?.getAttribute("data-mw-piece")??null);!i||!l||(r({t:"remove",piece:l}),A(null,!1))};if(i){let{move:l,trash:p,handles:m}=s.tools;l.addEventListener("pointerdown",d=>{let g=S(a);d.button===0&&g&&ce(d,le(g,d.clientX,d.clientY),l)});for(let d of Z)m[d].addEventListener("pointerdown",g=>{let y=S(a);g.button===0&&y&&y===a&&ce(g,we(y,d),m[d])});for(let d of[l,...Object.values(m)])d.addEventListener("lostpointercapture",g=>u.lost(g.pointerId));p.addEventListener("click",()=>Se()),o.addEventListener("pointerdown",d=>{if(d.button!==0||d.target===s.host||u.state!=="idle")return;let g=xe(d.target);if(!g)return;let y=a&&(a===g||a.contains(g))?S(a):null,E=y??S(g);E&&(x=y?null:E,ce(d,le(E,d.clientX,d.clientY),null)||(x=null))},!0)}let ae={x:0,y:0};o.addEventListener("pointerdown",l=>ae={x:l.clientX,y:l.clientY},!0),n.addEventListener("click",l=>{if(l.target===s.host)return;if(l.preventDefault(),l.stopImmediatePropagation(),x=null,c){c=!1;return}if(Math.hypot(l.clientX-ae.x,l.clientY-ae.y)>Ft)return;let p=xe(l.target);if(!p)return M({t:"background"});let m=ge({selected:h},{t:"click",target:O(p)},L).selected,d=p;for(;d&&m&&!re(O(d),m);)d=I(d);A(m?d:null)},!0);let{name:Ze,parent:Je,settings:et,menu:tt}=s.tools;Ze.addEventListener("click",()=>s.toggleMenu()),Je.addEventListener("click",()=>M({t:"escape"})),et.addEventListener("click",()=>R(!0)),tt.addEventListener("click",l=>{let p=Number(l.composedPath()[0]?.dataset?.level??0),m=a;for(let d=0;m&&d<p;)m=I(m),m&&!ie(m)&&C(m)&&d++;m&&A(m)}),n.addEventListener("keydown",l=>{if(u.state!=="idle")return;let p=l.key;if(p==="Escape"&&h)M({t:"escape"});else if(p==="Tab"&&h)M({t:l.shiftKey?"shiftTab":"tab"});else if(p==="Enter"&&h)M({t:"enter"});else if((p==="Delete"||p==="Backspace")&&h&&i)Se();else if(p.startsWith("Arrow")&&h&&i)nt(p,l.shiftKey);else return;l.preventDefault(),l.stopImmediatePropagation()},!0);function nt(l,p){let m=S(a),d=$(m?.getAttribute("data-mw-piece")??null),g=d&&t.slots[`${d.section}/${d.slot}`],y=g?.cells?.find(P=>P.id===d.id)?.cell;if(!d||!g||!y||!g.cols)return;let E=l==="ArrowLeft"?-1:l==="ArrowRight"?1:0,_=l==="ArrowUp"?-1:l==="ArrowDown"?1:0;if(p){let P=y.w+E,V=y.h+_;P>=1&&V>=1&&y.c+P-1<=g.cols&&r({t:"resize",piece:d,c:y.c,r:y.r,w:P,h:V});return}let v=y.c+E,F=y.r+_;v<1||F<1||v+y.w-1>g.cols||r({t:"drop",piece:d,target:{kind:"cell",slot:{section:d.section,slot:d.slot},cell:{...y,c:v,r:F}}})}let pe=0,Ee=()=>{pe||(pe=n.requestAnimationFrame(()=>{pe=0,u.state==="idle"&&se()}))};n.addEventListener("scroll",Ee,!0),n.addEventListener("resize",Ee),o.addEventListener("pointermove",l=>b.hover(l.target,l.clientX,l.clientY),!0);let B=null,ot=l=>{if(!l.piece)return{kind:"add",info:{kind:l.kind,own:l.own}};let p=t.slots[`${l.piece.section}/${l.piece.slot}`];return p?{kind:"move",piece:l.piece,info:{piece:l.piece,component:p.component,kind:l.kind,own:l.own}}:null};n.addEventListener("message",l=>{if(l.source!==n.parent)return;let p=Ae(l.data,t.gen);if(p){if(p.t==="select")A(p.ref?Y(n,G(o,p.ref)):null,!1);else if(p.t==="step")M({t:"escape"});else if(p.t==="find")r({t:"found",count:Ie(o,p.hex,p.kind)});else if(p.t==="armAdd")B=i?{kind:p.kind,own:p.own,...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")B=null,u.cancel();else if(u.state==="idle"&&B&&p.phase==="move"){let m=ot(B);m&&u.press(ye,p.x,p.y,m,!0)}else p.phase==="move"?u.move(ye,p.x,p.y):(B=null,u.release(ye,p.x,p.y))}}),Ue(o,l=>r({t:"scroll",anchor:l})),new Promise(l=>o.readyState==="complete"?l():n.addEventListener("load",()=>l())).then(()=>Promise.race([o.fonts?.ready??Promise.resolve(),new Promise(l=>setTimeout(l,Bt))])).then(()=>{if(Ke(o,t.scroll),t.selected){let l=Y(n,G(o,t.selected));l&&C(l)?A(l,!1):r({t:"select",ref:null,chain:[]})}r({t:"ready"})})}Wt(window);})();\n'),h),Oi(),t.textContent=""}catch(o){console.error(o),t.textContent="The preview didn't load. Please refresh the page and try again."}ua?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===V.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===V.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===V.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===V.width))}var fu={desktop:1280,tablet:768,phone:375};function Oi(){let e=ee("pv-fit"),t=ee("pv-zoom"),o=e.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=V.width==="desktop"?Math.max(r,fu.desktop):fu[V.width],s=r<i,a=s&&!V.zoom?r/i:1,l=Math.round(innerHeight*(Pi.matches?.42:.8));for(let c of So.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";e.style.width=`${Math.min(r,i*a)}px`,e.style.height=`${l}px`,e.classList.toggle("pv-zoomed",s&&V.zoom),t.hidden=!s,t.setAttribute("aria-pressed",String(V.zoom)),t.textContent=V.zoom?"Fit to screen":"Zoom in"}var gu,h0=()=>{clearTimeout(gu),gu=setTimeout(()=>{lo()},180)};async function m0(){let[e,t,o,n]=await Promise.all([tn("specs.json"),tn("parts.json"),tn("fonts.json"),tn("library.json")]);on=n,An=e,So=new $i(ee("pv-fit"),ee("pv-frame"),i0,pu);let r=ee("pv-spec");for(let A of e)r.append(Object.assign(document.createElement("option"),{value:A.id,textContent:A.name}));e.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(ee("pv-base"),{hidden:!1,textContent:e[0].name})),V.spec=e[0].id,e[0].spec.tokens.themes.defaultTheme==="dark"&&(V.theme="dark");let i=Hp(ee("pv-tune"),{parts:t,lib:on,dispatch(A){Xt=null;let E=Ot().dispatch(A);return E.ok&&E.notes.length&&Ye(E.notes.join(". ")+"."),E},fonts:o.groups,spec:co,theme:()=>{let A=co().tokens.themes;return A[V.theme]||(V.theme=A.light?"light":"dark"),V.theme},change(A,E){Xt=null,Ot().look("panel",A),E?i.redraw():i.refresh(),h0()},fieldRoles:()=>pa,picked:()=>V.selected,splitParts:A=>s0(A).map(E=>Ut[E]),splitPiece:A=>{let E=yu(A);if(!E)return;vr();let K=Ot().dispatch({t:"split",piece:E});K.ok||(Ye(K.reason),i.redraw())},pick(A){if(!A){vr(),So.post({t:"select",ref:null}),i.redraw();return}let E=V.selected;if(E?.address===A){i.redraw();return}let K=E?E.parents.findIndex(X=>X.address===A):-1;E&&K>=0?V.selected={address:A,name:E.parents[K].name,parents:E.parents.slice(K+1),now:{...E.now,padX:0,padY:0,radius:0,color:"",background:""},seen:E.parents[K].seen,phone:E.phone}:V.selected={address:A,name:ku(A),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:V.width==="phone"},V.selectedRef={address:A},So.post({t:"select",ref:{address:A}}),i.redraw()},showColor(A,E){Xt={hex:A,kind:E,pages:["index","topic","profile","forum","members"].filter(K=>K!==V.page)},pu()},showPage(A){V.page!==A&&(V.page=A,V.scroll=null,lo())},reset(){ia()}});Ii=()=>i.redraw(),ua=new Ai(ee("pv-add"),ee("pv-drawer"),{spec:co,lib:()=>on,page:()=>V.page,phone:()=>V.width==="phone"||Pi.matches,stage:()=>So,componentName:(A,E)=>A==="wrapper"?"Header and menu":xu[A.split(":")[1]??""]??Zs[E],arm:A=>_i=A}),ia=()=>{let A=ge.spec??(An.find(E=>E.id===V.spec)??An[0]).spec;Ot().load(A),Mi()},ee("pv-back").addEventListener("click",()=>ia()),addEventListener("keydown",A=>{A.key==="Escape"&&V.selected&&!A.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&So.post({t:"step",key:"Escape"})});let s=()=>i.redraw();ge.member=await eu();let a=new URLSearchParams(location.search).get("skin"),l=su();if(ge.member){await ca().catch(()=>{});let A=a??l?.savedId;if(A&&ge.list.some(E=>E.id===A)){await cu(A,s);let E=l&&l.savedId===A?aa(l.spec):null;l&&E&&(Ot().load(E),ee("pv-name").value=l.name,Ye("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ge.id&&l&&!l.savedId&&An.some(A=>A.id===l.base)?aa(l.spec):null;l&&c&&(V.spec=l.base,r.value=l.base,Ot().load(c,!0),ee("pv-name").value=l.name,Ye(ge.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),zi(),ee("pv-name").addEventListener("input",la),ee("pv-save").addEventListener("click",()=>{du(!1)}),ee("pv-save-new").addEventListener("click",()=>{du(!0)}),ee("pv-saved").addEventListener("change",A=>{let E=A.target.value;E&&cu(E,s)}),ee("pv-delete").addEventListener("click",async()=>{let A=ee("pv-name").value||"this skin";if(!(!ge.id||!confirm(`Delete ${A}? This can't be undone.`))){try{await ru(ge.id),ge.id="",ge.spec=null,history.replaceState(null,"",location.pathname),await ca(),la(),Ye(`Deleted ${A}. What's on screen stays until you leave or press Undo all changes.`)}catch(E){Ye(E.message)}zi()}}),ee("pv-zoom").addEventListener("click",()=>{V.zoom=!V.zoom,Oi()}),new ResizeObserver(()=>Oi()).observe(ee("pv-fit").parentElement);let d=()=>Oi();Pi.addEventListener("change",d),d();let u="musewith-preview-a11y",p={};try{p=JSON.parse(localStorage.getItem(u)??"{}")??{}}catch{p={}}p.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(p.calm=!0);let h=ee("pv-a11y-btn"),b=ee("pv-a11y-menu");for(let A of b.querySelectorAll("input[data-a11y]")){let E=A.dataset.a11y;A.checked=!!p[E],document.body.classList.toggle(`pv-${E}`,A.checked),A.addEventListener("change",()=>{p[E]=A.checked,document.body.classList.toggle(`pv-${E}`,A.checked);try{localStorage.setItem(u,JSON.stringify(p))}catch{}})}let f=A=>{b.hidden=!A,h.setAttribute("aria-expanded",String(A))};h.addEventListener("click",()=>{f(b.hasAttribute("hidden")),b.hidden||b.querySelector("input")?.focus()}),b.addEventListener("keydown",A=>{A.key==="Escape"&&(f(!1),h.focus())}),addEventListener("pointerdown",A=>{!b.hidden&&!A.target.closest?.(".pv-a11y")&&f(!1)});let $="musewith-preview-tips";try{ee("pv-tips").hidden=localStorage.getItem($)==="seen"}catch{ee("pv-tips").hidden=!1}ee("pv-tips-ok").addEventListener("click",()=>{ee("pv-tips").hidden=!0;try{localStorage.setItem($,"seen")}catch{}});let k=A=>A?Ot().undo():Ot().redo();ee("pv-undo").addEventListener("click",()=>k(!0)),ee("pv-redo").addEventListener("click",()=>k(!1));let O=A=>{if(!(A.ctrlKey||A.metaKey))return!1;let E=A.key.toLowerCase();if(E==="z")k(!A.shiftKey);else if(E==="y")k(!1);else return!1;return!0};addEventListener("keydown",A=>{let E=A.target;E&&(E.closest("input, textarea, [contenteditable]")||E.tagName==="WA-INPUT")||O(A)&&A.preventDefault()}),bu=O,ha(),wu=()=>{if(i.redraw(),ee("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let A=document.querySelector(".tune-inspect h3");A&&(A.tabIndex=-1,A.focus())}},r.addEventListener("change",()=>{V.spec=r.value,V.scroll=null,i.redraw(),lo()}),document.addEventListener("click",A=>{let E=A.target.closest(".pv-tools button, .pv-framebar button");if(E){if(E.dataset.page)V.page=E.dataset.page,V.scroll=null;else if(E.dataset.themePick)V.theme=E.dataset.themePick;else if(E.dataset.viewer)V.viewer=E.dataset.viewer;else if(E.dataset.width)V.width=E.dataset.width,V.zoom=!1;else return;i.redraw(),lo()}}),await lo(),i.redraw()}m0();})();
