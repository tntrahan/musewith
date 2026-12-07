"use strict";(()=>{function ci(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function Ho(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function gr(t){let{r:e,g:o,b:n}=ci(t);return .2126*Ho(e)+.7152*Ho(o)+.0722*Ho(n)}function Ht(t,e){let o=gr(t),n=gr(e),[i,r]=o>=n?[o,n]:[n,o];return(i+.05)/(r+.05)}function Vo(t){let{r:e,g:o,b:n}=ci(t),i=Ho(e),r=Ho(o),s=Ho(n),a=(i*.4124+r*.3576+s*.1805)/.95047,l=i*.2126+r*.7152+s*.0722,c=(i*.0193+r*.1192+s*.9505)/1.08883,p=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,d=p(a),u=p(l),m=p(c);return{l:116*u-16,a:500*(d-u),b:200*(u-m)}}function Vs({r:t,g:e,b:o}){let n=i=>Math.round(Math.max(0,Math.min(255,i))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function Ye(t,e,o){let n=ci(t),i=ci(e);return Vs({r:n.r+(i.r-n.r)*o,g:n.g+(i.g-n.g)*o,b:n.b+(i.b-n.b)*o})}function jo(t,e,o=4.5){let i=e.every(r=>gr(r)<.18)?"#ffffff":"#000000";for(let r=0;r<=100;r++){let s=Ye(t,i,r/100);if(e.every(a=>Ht(s,a)>=o))return s}return i}function uo(t,e,o,n=4.5){for(let i=0;i<=100;i++){let r=Ye(t,o,i/100);if(e.every(s=>Ht(r,s)>=n))return r}return null}function di(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,i=u=>u**3>.008856?u**3:(u-16/116)/7.787,r=i(o)*.95047,s=i(e),a=i(n)*1.08883,l=[r*3.2406+s*-1.5372+a*-.4986,r*-.9689+s*1.8758+a*.0415,r*.0557+s*-.204+a*1.057],[c,p,d]=l.map(u=>{let m=Math.max(0,Math.min(1,u));return 255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)});return Vs({r:c,g:p,b:d})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var js=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ws=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ui=globalThis,pi=ui.ShadowRoot&&(ui.ShadyCSS===void 0||ui.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,br=Symbol(),Us=new WeakMap,bn=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==br)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(pi&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=Us.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Us.set(o,e))}return e}toString(){return this.cssText}},qs=t=>new bn(typeof t=="string"?t:t+"",void 0,br),dt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,i,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[r+1],t[0]);return new bn(o,t,br)},Gs=(t,e)=>{if(pi)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),i=ui.litNonce;i!==void 0&&n.setAttribute("nonce",i),n.textContent=o.cssText,t.appendChild(n)}},wr=pi?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return qs(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:_u,defineProperty:zu,getOwnPropertyDescriptor:Pu,getOwnPropertyNames:Fu,getOwnPropertySymbols:Iu,getPrototypeOf:Bu}=Object,hi=globalThis,Ys=hi.trustedTypes,Du=Ys?Ys.emptyScript:"",Nu=hi.reactiveElementPolyfillSupport,wn=(t,e)=>t,vn={toAttribute(t,e){switch(e){case Boolean:t=t?Du:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},mi=(t,e)=>!_u(t,e),Xs={attribute:!0,type:String,converter:vn,reflect:!1,useDefault:!1,hasChanged:mi};Symbol.metadata??=Symbol("metadata"),hi.litPropertyMetadata??=new WeakMap;var Be=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=Xs){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),i=this.getPropertyDescriptor(e,n,o);i!==void 0&&zu(this.prototype,e,i)}}static getPropertyDescriptor(e,o,n){let{get:i,set:r}=Pu(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:i,set(s){let a=i?.call(this);r?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Xs}static _$Ei(){if(this.hasOwnProperty(wn("elementProperties")))return;let e=Bu(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(wn("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(wn("properties"))){let o=this.properties,n=[...Fu(o),...Iu(o)];for(let i of n)this.createProperty(i,o[i])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,i]of o)this.elementProperties.set(n,i)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let i=this._$Eu(o,n);i!==void 0&&this._$Eh.set(i,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let i of n)o.unshift(wr(i))}else e!==void 0&&o.push(wr(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Gs(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,n);if(i!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:vn).toAttribute(o,n.type);this._$Em=e,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(e,o){let n=this.constructor,i=n._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let r=n.getPropertyOptions(i),s=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:vn;this._$Em=i;let a=s.fromAttribute(o,r.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,o,n,i=!1,r){if(e!==void 0){let s=this.constructor;if(i===!1&&(r=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??mi)(r,o)||n.useDefault&&n.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:i,wrapped:r},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),r!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[i,r]of n){let{wrapped:s}=r,a=this[i];s!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,r,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Be.elementStyles=[],Be.shadowRootOptions={mode:"open"},Be[wn("elementProperties")]=new Map,Be[wn("finalized")]=new Map,Nu?.({ReactiveElement:Be}),(hi.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var yr=globalThis,Ks=t=>t,fi=yr.trustedTypes,Zs=fi?fi.createPolicy("lit-html",{createHTML:t=>t}):void 0,xr="$lit$",De=`lit$${Math.random().toFixed(9).slice(2)}$`,kr="?"+De,Hu=`<${kr}>`,mo=document,xn=()=>mo.createComment(""),kn=t=>t===null||typeof t!="object"&&typeof t!="function",Cr=Array.isArray,na=t=>Cr(t)||typeof t?.[Symbol.iterator]=="function",vr=`[ 	
\f\r]`,yn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Js=/-->/g,Qs=/>/g,po=RegExp(`>|${vr}(?:([^\\s"'>=/]+)(${vr}*=${vr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ta=/'/g,ea=/"/g,ia=/^(?:script|style|textarea|title)$/i,Sr=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),et=Sr(1),ra=Sr(2),sa=Sr(3),Gt=Symbol.for("lit-noChange"),Tt=Symbol.for("lit-nothing"),oa=new WeakMap,ho=mo.createTreeWalker(mo,129);function aa(t,e){if(!Cr(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zs!==void 0?Zs.createHTML(e):e}var la=(t,e)=>{let o=t.length-1,n=[],i,r=e===2?"<svg>":e===3?"<math>":"",s=yn;for(let a=0;a<o;a++){let l=t[a],c,p,d=-1,u=0;for(;u<l.length&&(s.lastIndex=u,p=s.exec(l),p!==null);)u=s.lastIndex,s===yn?p[1]==="!--"?s=Js:p[1]!==void 0?s=Qs:p[2]!==void 0?(ia.test(p[2])&&(i=RegExp("</"+p[2],"g")),s=po):p[3]!==void 0&&(s=po):s===po?p[0]===">"?(s=i??yn,d=-1):p[1]===void 0?d=-2:(d=s.lastIndex-p[2].length,c=p[1],s=p[3]===void 0?po:p[3]==='"'?ea:ta):s===ea||s===ta?s=po:s===Js||s===Qs?s=yn:(s=po,i=void 0);let m=s===po&&t[a+1].startsWith("/>")?" ":"";r+=s===yn?l+Hu:d>=0?(n.push(c),l.slice(0,d)+xr+l.slice(d)+De+m):l+De+(d===-2?a:m)}return[aa(t,r+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Cn=class t{constructor({strings:e,_$litType$:o},n){let i;this.parts=[];let r=0,s=0,a=e.length-1,l=this.parts,[c,p]=la(e,o);if(this.el=t.createElement(c,n),ho.currentNode=this.el.content,o===2||o===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(i=ho.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let d of i.getAttributeNames())if(d.endsWith(xr)){let u=p[s++],m=i.getAttribute(d).split(De),f=/([.?@])?(.*)/.exec(u);l.push({type:1,index:r,name:f[2],strings:m,ctor:f[1]==="."?bi:f[1]==="?"?wi:f[1]==="@"?vi:go}),i.removeAttribute(d)}else d.startsWith(De)&&(l.push({type:6,index:r}),i.removeAttribute(d));if(ia.test(i.tagName)){let d=i.textContent.split(De),u=d.length-1;if(u>0){i.textContent=fi?fi.emptyScript:"";for(let m=0;m<u;m++)i.append(d[m],xn()),ho.nextNode(),l.push({type:2,index:++r});i.append(d[u],xn())}}}else if(i.nodeType===8)if(i.data===kr)l.push({type:2,index:r});else{let d=-1;for(;(d=i.data.indexOf(De,d+1))!==-1;)l.push({type:7,index:r}),d+=De.length-1}r++}}static createElement(e,o){let n=mo.createElement("template");return n.innerHTML=e,n}};function fo(t,e,o=t,n){if(e===Gt)return e;let i=n!==void 0?o._$Co?.[n]:o._$Cl,r=kn(e)?void 0:e._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(t),i._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=i:o._$Cl=i),i!==void 0&&(e=fo(t,i._$AS(t,e.values),i,n)),e}var gi=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,i=(e?.creationScope??mo).importNode(o,!0);ho.currentNode=i;let r=ho.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new Wo(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new yi(r,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(r=ho.nextNode(),s++)}return ho.currentNode=mo,i}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},Wo=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,i){this.type=2,this._$AH=Tt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=fo(this,e,o),kn(e)?e===Tt||e==null||e===""?(this._$AH!==Tt&&this._$AR(),this._$AH=Tt):e!==this._$AH&&e!==Gt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):na(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==Tt&&kn(this._$AH)?this._$AA.nextSibling.data=e:this.T(mo.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,i=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Cn.createElement(aa(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===i)this._$AH.p(o);else{let r=new gi(i,this),s=r.u(this.options);r.p(o),this.T(s),this._$AH=r}}_$AC(e){let o=oa.get(e.strings);return o===void 0&&oa.set(e.strings,o=new Cn(e)),o}k(e){Cr(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,i=0;for(let r of e)i===o.length?o.push(n=new t(this.O(xn()),this.O(xn()),this,this.options)):n=o[i],n._$AI(r),i++;i<o.length&&(this._$AR(n&&n._$AB.nextSibling,i),o.length=i)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=Ks(e).nextSibling;Ks(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},go=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,i,r){this.type=1,this._$AH=Tt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=i,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Tt}_$AI(e,o=this,n,i){let r=this.strings,s=!1;if(r===void 0)e=fo(this,e,o,0),s=!kn(e)||e!==this._$AH&&e!==Gt,s&&(this._$AH=e);else{let a=e,l,c;for(e=r[0],l=0;l<r.length-1;l++)c=fo(this,a[n+l],o,l),c===Gt&&(c=this._$AH[l]),s||=!kn(c)||c!==this._$AH[l],c===Tt?e=Tt:e!==Tt&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}s&&!i&&this.j(e)}j(e){e===Tt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},bi=class extends go{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Tt?void 0:e}},wi=class extends go{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Tt)}},vi=class extends go{constructor(e,o,n,i,r){super(e,o,n,i,r),this.type=5}_$AI(e,o=this){if((e=fo(this,e,o,0)??Tt)===Gt)return;let n=this._$AH,i=e===Tt&&n!==Tt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,r=e!==Tt&&(n===Tt||i);i&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},yi=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){fo(this,e)}},ca={M:xr,P:De,A:kr,C:1,L:la,R:gi,D:na,V:fo,I:Wo,H:go,N:wi,U:vi,B:bi,F:yi},Vu=yr.litHtmlPolyfillSupport;Vu?.(Cn,Wo),(yr.litHtmlVersions??=[]).push("3.3.3");var da=(t,e,o)=>{let n=o?.renderBefore??e,i=n._$litPart$;if(i===void 0){let r=o?.renderBefore??null;n._$litPart$=i=new Wo(e.insertBefore(xn(),r),r,void 0,o??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Lr=globalThis,Xe=class extends Be{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=da(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Gt}};Xe._$litElement$=!0,Xe.finalized=!0,Lr.litElementHydrateSupport?.({LitElement:Xe});var ju=Lr.litElementPolyfillSupport;ju?.({LitElement:Xe});(Lr.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ua=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Wu(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function bo(t,e,o="vertical",n="smooth"){let i=Wu(t,e),r=i.top+e.scrollTop,s=i.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,p=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(r<c?e.scrollTo({top:r,behavior:n}):r+t.clientHeight>p&&e.scrollTo({top:r-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function pt(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,i)=>{let{update:r}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let p=a.get(c),d=this[c];p!==d&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[i](p,d)}}),r.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uu=Object.defineProperty,qu=Object.getOwnPropertyDescriptor,pa=t=>{throw TypeError(t)},h=(t,e,o,n)=>{for(var i=n>1?void 0:n?qu(e,o):e,r=t.length-1,s;r>=0;r--)(s=t[r])&&(i=(n?s(e,o,i):s(i))||i);return n&&i&&Uu(e,o,i),i},ha=(t,e,o)=>e.has(t)||pa("Cannot "+o),ma=(t,e,o)=>(ha(t,e,"read from private field"),o?o.call(t):e.get(t)),fa=(t,e,o)=>e.has(t)?pa("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),ga=(t,e,o,n)=>(ha(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Lt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Gu={attribute:!0,type:String,converter:vn,reflect:!1,hasChanged:mi},Yu=(t=Gu,e,o)=>{let{kind:n,metadata:i}=o,r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function v(t){return(e,o)=>typeof o=="object"?Yu(t,e,o):((n,i,r)=>{let s=i.hasOwnProperty(r);return i.constructor.createProperty(r,n),s?Object.getOwnPropertyDescriptor(i,r):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function zt(t){return v({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var wo=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function lt(t,e){return(o,n,i)=>{let r=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:i??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return wo(o,n,{get(){let l=s.call(this);return l===void 0&&(l=r(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return wo(o,n,{get(){return r(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xu=dt`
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
`,Ku=/;\s+$/;function Zu(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function ba(t){let{property:e,value:o,element:n}=t;if(o){let i=n.getAttribute("style")||"";i&&(i.match(Ku)||(i+=";"),i+=" ");let r=`${e}: ${o}`;return i.includes(r)?void 0:`${i}${r};`}return null}var xi,Rt=class extends Xe{constructor(){super(),fa(this,xi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Xu,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){ma(this,xi)||(this.constructor.elementProperties.forEach((n,i)=>{n.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),ga(this,xi,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=ba({property:Zu(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=ba({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};xi=new WeakMap;h([v()],Rt.prototype,"dir",2);h([v()],Rt.prototype,"lang",2);h([v({type:Boolean,reflect:!0,attribute:"did-ssr"})],Rt.prototype,"didSSR",2);var Er=new Set,Uo=new Map,Ne,$r="ltr",Ar="en",wa=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(wa){let t=new MutationObserver(va);$r=document.documentElement.dir||"ltr",Ar=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Sn(...t){t.map(e=>{let o=e.$code.toLowerCase();Uo.has(o)?Uo.set(o,Object.assign(Object.assign({},Uo.get(o)),e)):Uo.set(o,e),Ne||(Ne=e)}),va()}function va(){wa&&($r=document.documentElement.dir||"ltr",Ar=document.documentElement.lang||navigator.language),[...Er.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var ki=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Er.add(this.host)}hostDisconnected(){Er.delete(this.host)}dir(){return`${this.host.dir||$r}`.toLowerCase()}lang(){let e=`${this.host.lang||Ar}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Ne?Ne.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=i.language.toLowerCase(),s=(n=(o=i.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=Uo.get(`${r}-${s}`),l=Uo.get(r);return{locale:i,language:r,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:i,secondary:r}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(i&&i[e]||r&&r[e]||o.includeFallback&&Ne&&Ne[e])}term(e,...o){let{primary:n,secondary:i}=this.getTranslationData(this.lang()),r;if(n&&n[e])r=n[e];else if(i&&i[e])r=i[e];else if(Ne&&Ne[e])r=Ne[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...o):r}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ya={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Sn(ya);var xa=ya;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ft=class extends ki{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Sn(xa);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ce={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ke=t=>(...e)=>({_$litDirective$:t,values:e}),Le=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ot=Ke(class extends Le{constructor(t){if(super(t),t.type!==ce.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let i=!!e[n];i===this.st.has(n)||this.nt?.has(n)||(i?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return Gt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var re=class extends Rt{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Ft(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(i=>i.attributeName==="active"&&i.target.tagName.toLowerCase()==="wa-tab").map(i=>i.target).find(i=>i.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&bo(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.tabs.find(a=>a.matches(":focus")),r=this.localize.dir()==="rtl",s=null;if(i?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===i);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&bo(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,i=t+n;for(;t<this.tabs.length;){if(o=this.tabs[i]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;i+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&bo(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new js({name:o.panel})),this.dispatchEvent(new Ws({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return et`
      <div
        part="base tab-group"
        class=${Ot({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?et`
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

          ${this.hasScrollControls?et`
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
    `}};re.css=ua;h([lt(".tab-group")],re.prototype,"tabGroup",2);h([lt(".body slot")],re.prototype,"defaultSlot",2);h([lt(".nav")],re.prototype,"nav",2);h([zt()],re.prototype,"hasScrollControls",2);h([v({reflect:!0})],re.prototype,"active",2);h([v()],re.prototype,"placement",2);h([v()],re.prototype,"activation",2);h([v({attribute:"without-scroll-controls",type:Boolean})],re.prototype,"withoutScrollControls",2);h([pt("active")],re.prototype,"updateActiveTab",1);h([pt("withoutScrollControls",{waitUntilFirstUpdate:!0})],re.prototype,"updateScrollControls",1);re=h([Lt("wa-tab-group")],re);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ka=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ju=0,Ze=class extends Rt{constructor(){super(...arguments),this.attrId=++Ju,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return et`
      <div
        part="base tab-panel"
        class=${Ot({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};Ze.css=ka;h([v({reflect:!0})],Ze.prototype,"name",2);h([v({type:Boolean,reflect:!0})],Ze.prototype,"active",2);h([v({reflect:!0})],Ze.prototype,"role",2);h([pt("active")],Ze.prototype,"handleActiveChange",1);Ze=h([Lt("wa-tab-panel")],Ze);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ca=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Qu=0,de=class extends Rt{constructor(){super(...arguments),this.attrId=++Qu,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,et`
      <div
        part="base tab"
        class=${Ot({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};de.css=Ca;h([lt(".tab")],de.prototype,"tab",2);h([v({reflect:!0})],de.prototype,"panel",2);h([v({type:Boolean,reflect:!0})],de.prototype,"active",2);h([v({type:Boolean,reflect:!0})],de.prototype,"disabled",2);h([v({type:Number,reflect:!0})],de.prototype,"tabIndex",2);h([v({reflect:!0})],de.prototype,"slot",2);h([v({reflect:!0})],de.prototype,"role",2);h([pt("active")],de.prototype,"handleActiveChange",1);h([pt("disabled")],de.prototype,"handleDisabledChange",1);de=h([Lt("wa-tab")],de);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ci=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let i in e.validity){if(i==="valid")continue;let r=i;e.validity[r]&&o.invalidKeys.push(r)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Si=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tp=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Vt=class extends Rt{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Si))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[tp()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let i of t){let{isValid:r,message:s,invalidKeys:a}=i.checkValidity(this);r||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Vt.formAssociated=!0;h([v({reflect:!0})],Vt.prototype,"name",2);h([v({type:Boolean})],Vt.prototype,"disabled",2);h([v({state:!0,attribute:!1})],Vt.prototype,"valueHasChanged",2);h([v({state:!0,attribute:!1})],Vt.prototype,"hasInteracted",2);h([v({attribute:"custom-error",reflect:!0})],Vt.prototype,"customError",2);h([v({attribute:!1,state:!0,type:Object})],Vt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Sa={small:"s",medium:"m",large:"l"},La=new Set;function Ee(t,e){e in Sa&&!La.has(`${t}:${e}`)&&(La.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Sa[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Je=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $e=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ea=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Li=dt`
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
 */var te=t=>t??Tt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Aa=Symbol.for(""),ep=t=>{if(t?.r===Aa)return t?._$litStatic$};var Mr=(t,...e)=>({_$litStatic$:e.reduce((o,n,i)=>o+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[i+1],t[0]),r:Aa}),$a=new Map,Tr=t=>(e,...o)=>{let n=o.length,i,r,s=[],a=[],l,c=0,p=!1;for(;c<n;){for(l=e[c];c<n&&(r=o[c],(i=ep(r))!==void 0);)l+=i+e[++c],p=!0;c!==n&&a.push(r),s.push(l),c++}if(c===n&&s.push(e[n]),p){let d=s.join("$$lit$$");(e=$a.get(d))===void 0&&(s.raw=s,$a.set(d,e=s)),o=a}return t(e,...o)},Ei=Tr(et),a0=Tr(ra),l0=Tr(sa);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ft=class extends Vt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Je(this,"[default]","start","end"),this.localize=new Ft(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ci()]}handleSizeChange(){Ee(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",i),t.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},i=r=>{r===t&&n()};window.addEventListener("click",i),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Si)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,i=!1;[...t].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let s=r;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):i=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Mr`a`:Mr`button`;return Ei`
      <${e}
        part="base button"
        class=${Ot({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${te(t?void 0:this.disabled)}
        type=${te(t?void 0:this.type)}
        title=${this.title}
        name=${te(t?void 0:this.name)}
        value=${te(t?void 0:this.value)}
        href=${te(t?this.href:void 0)}
        target=${te(t?this.target:void 0)}
        download=${te(t?this.download:void 0)}
        rel=${te(t&&this.rel?this.rel:void 0)}
        role=${te(t?void 0:"button")}
        aria-disabled=${te(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Ei`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Ei`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};ft.shadowRootOptions={...Vt.shadowRootOptions,delegatesFocus:!0};ft.css=[Ea,Li,$e];h([lt(".button")],ft.prototype,"button",2);h([lt("slot:not([name])")],ft.prototype,"labelSlot",2);h([zt()],ft.prototype,"invalid",2);h([zt()],ft.prototype,"isIconButton",2);h([v()],ft.prototype,"title",2);h([v({reflect:!0})],ft.prototype,"variant",2);h([v({reflect:!0})],ft.prototype,"appearance",2);h([v({reflect:!0})],ft.prototype,"size",2);h([pt("size")],ft.prototype,"handleSizeChange",1);h([v({attribute:"with-caret",type:Boolean,reflect:!0})],ft.prototype,"withCaret",2);h([v({attribute:"with-start",type:Boolean})],ft.prototype,"withStart",2);h([v({attribute:"with-end",type:Boolean})],ft.prototype,"withEnd",2);h([v({type:Boolean})],ft.prototype,"disabled",2);h([v({type:Boolean,reflect:!0})],ft.prototype,"loading",2);h([v({type:Boolean,reflect:!0})],ft.prototype,"pill",2);h([v()],ft.prototype,"type",2);h([v({reflect:!0})],ft.prototype,"name",2);h([v({reflect:!0})],ft.prototype,"value",2);h([v({reflect:!0})],ft.prototype,"href",2);h([v()],ft.prototype,"target",2);h([v()],ft.prototype,"rel",2);h([v()],ft.prototype,"download",2);h([v({attribute:"formaction"})],ft.prototype,"formAction",2);h([v({attribute:"formenctype"})],ft.prototype,"formEnctype",2);h([v({attribute:"formmethod"})],ft.prototype,"formMethod",2);h([v({attribute:"formnovalidate",type:Boolean})],ft.prototype,"formNoValidate",2);h([v({attribute:"formtarget"})],ft.prototype,"formTarget",2);h([pt("disabled",{waitUntilFirstUpdate:!0})],ft.prototype,"handleDisabledChange",1);h([pt("href")],ft.prototype,"handleHrefChange",1);h([pt("loading",{waitUntilFirstUpdate:!0})],ft.prototype,"handleLoadingChange",1);ft=h([Lt("wa-button")],ft);ft.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ma=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rr=class extends Rt{constructor(){super(...arguments),this.localize=new Ft(this)}render(){return et`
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
    `}};Rr.css=Ma;Rr=h([Lt("wa-spinner")],Rr);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ta=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ra=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oa=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Or="",_r="";function Qe(){return Or||(Or=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Or}function Ln(){return _r||(_r=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),_r}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var op="",zr="";function _a(){return op.replace(/\/$/,"")}function np(t){zr=t}function za(){if(!zr){let t=document.querySelector("[data-fa-kit-code]");t&&np(t.getAttribute("data-fa-kit-code")||"")}return zr}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pa="7.3.0";function Pr(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function ip(t,e,o){let n=Pr(t,e,o),i=_a();if(i)return`${i}/${n}/${t}.svg`;let r=za();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Pa}/svgs/${n}/${t}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Pa}/svgs/${n}/${t}.svg`}var rp={name:"default",resolver:(t,e,o)=>ip(t,e||Qe(),o||Ln()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||Qe(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let i=[...t.querySelectorAll("path")],r=i.find(a=>!a.hasAttribute("opacity")),s=i.find(a=>a.hasAttribute("opacity"));if(!r||!s)return;if(r.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&r&&s){let a=s.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},Fa=rp;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ia={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function sp(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var En={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Ba=new Map,ap={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(En[o]??En.solid)[t]??En.regular[t]??En.regular["circle-question"];return l?sp(l):""},i=Pr(t,Qe(),Ln()),r=Ia[i];if(!r)return n();let s=Ba.get(i);return s||(s=r().then(a=>a.default,()=>{}),Ba.set(i,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},$n=ap;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $i=[Fa,$n],Fr=new Set;function Ir(t){Fr.add(t)}function Br(t){Fr.delete(t)}function An(t){return $i.find(e=>e.name===t)}function Ai(t,e){Da(t),$i.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),Fr.forEach(o=>{o.library===t&&o.setIcon()})}function Da(t){$i=$i.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:a2}=ca;var Na=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Ha=t=>t.strings===void 0;var lp={},Va=(t,e=lp)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mn=Symbol(),Mi=Symbol(),Dr,Nr=new Map,jt=class extends Rt{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=et`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?Mn:Mi}catch{return Mi}try{let n=document.createElement("div");n.innerHTML=await o.text();let i=n.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return Mn;Dr||(Dr=new DOMParser);let s=Dr.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):Mn}catch{return Mn}}}connectedCallback(){super.connectedCallback(),Ir(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Br(this)}async getIconSource(){let t=An(this.library),e=this.family||Qe();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?An(this.library):void 0;if(!t){this.svg=null;return}let n=Nr.get(t);n||(n=this.resolveIcon(t,o),Nr.set(t,n));let i=await n;i===Mi&&Nr.delete(t);let r=await this.getIconSource();if(t===r.url){if(Na(i)){this.svg=i;return}switch(i){case Mi:case Mn:this.svg=null,this.dispatchEvent(new Ta);break;default:this.svg=i.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ra)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=An(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:et`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};jt.css=Oa;h([zt()],jt.prototype,"svg",2);h([v({reflect:!0})],jt.prototype,"name",2);h([v({reflect:!0})],jt.prototype,"family",2);h([v({reflect:!0})],jt.prototype,"variant",2);h([v({reflect:!0})],jt.prototype,"canvas",2);h([v({attribute:"auto-width",type:Boolean,reflect:!0})],jt.prototype,"autoWidth",2);h([v({attribute:"swap-opacity",type:Boolean,reflect:!0})],jt.prototype,"swapOpacity",2);h([v()],jt.prototype,"src",2);h([v()],jt.prototype,"label",2);h([v({reflect:!0})],jt.prototype,"library",2);h([v({type:Number,reflect:!0})],jt.prototype,"rotate",2);h([v({type:String,reflect:!0})],jt.prototype,"flip",2);h([v({type:String,reflect:!0})],jt.prototype,"animation",2);h([pt("label")],jt.prototype,"handleLabelChange",1);h([pt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],jt.prototype,"setIcon",1);jt=h([Lt("wa-icon")],jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ja=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ua=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){let r={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[o]&&(r.message=typeof n.message=="function"?n.message(i):n.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qo=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Go=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yo=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xo=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ko=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vo=[];function Ti(t){Zo(t),vo.push(t)}function Zo(t){for(let e=vo.length-1;e>=0;e--)if(vo[e]===t){vo.splice(e,1);break}}function Ri(t){return vo.length>0&&vo[vo.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function He(t,e){return new Promise(o=>{function n(i){i.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Hr(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function Jo(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function Vr(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Tn=class extends Le{constructor(e){if(super(e),this.it=Tt,e.type!==ce.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===Tt||e==null)return this._t=void 0,this.it=e;if(e===Gt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Tn.directiveName="unsafeHTML",Tn.resultType=1;var qa=Ke(Tn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gt=class extends Vt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new Je(this,"hint","label"),this.localize=new Ft(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>et`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&Ri(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let i=this.getAllOptions(),r=i.indexOf(this.currentOption),s=Math.max(0,r);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=r+1,s>i.length-1&&(s=0)):t.key==="ArrowUp"?(s=r-1,s<0&&(s=i.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=i.length-1),this.setCurrentOption(i[s])}if(t.key?.length===1||t.key==="Backspace"){let i=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let r of i)if(r.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(r);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[Ua({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){Ee(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Ti(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Zo(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Wa),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let i=n.dataset.value;o=this.selectedOptions.find(r=>r.value===i)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&bo(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let i=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,i++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let r=new Set(this.selectedOptions.map(s=>s.value));if(r.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...r),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?qa(o):o:null}else if(e===this.maxOptionsVisible)return et`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new Go;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Jo(this.popup.popup,"show"),this.currentOption&&bo(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Ko)}else{let t=new Yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Jo(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Xo)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,He(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,He(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return et`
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
              ${this.multiple&&this.hasUpdated?et`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${i?et`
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
    `}};gt.css=[ja,qo,$e];h([lt(".select")],gt.prototype,"popup",2);h([lt(".combobox")],gt.prototype,"combobox",2);h([lt(".display-input")],gt.prototype,"displayInput",2);h([lt(".value-input")],gt.prototype,"valueInput",2);h([lt(".listbox")],gt.prototype,"listbox",2);h([zt()],gt.prototype,"displayLabel",2);h([zt()],gt.prototype,"currentOption",2);h([zt()],gt.prototype,"selectedOptions",2);h([v({reflect:!0})],gt.prototype,"name",2);h([v({attribute:!1})],gt.prototype,"defaultValue",1);h([v({attribute:"value",reflect:!1})],gt.prototype,"value",1);h([v({reflect:!0})],gt.prototype,"size",2);h([pt("size")],gt.prototype,"handleSizeChange",1);h([v()],gt.prototype,"placeholder",2);h([v({type:Boolean,reflect:!0})],gt.prototype,"multiple",2);h([v({attribute:"max-options-visible",type:Number})],gt.prototype,"maxOptionsVisible",2);h([v({type:Boolean})],gt.prototype,"disabled",2);h([v({attribute:"with-clear",type:Boolean})],gt.prototype,"withClear",2);h([v({type:Boolean,reflect:!0})],gt.prototype,"open",2);h([v({reflect:!0})],gt.prototype,"appearance",2);h([v({type:Boolean,reflect:!0})],gt.prototype,"pill",2);h([v()],gt.prototype,"label",2);h([v({reflect:!0})],gt.prototype,"placement",2);h([v({attribute:"hint"})],gt.prototype,"hint",2);h([v({attribute:"with-label",type:Boolean})],gt.prototype,"withLabel",2);h([v({attribute:"with-hint",type:Boolean})],gt.prototype,"withHint",2);h([v({type:Boolean,reflect:!0})],gt.prototype,"required",2);h([v({attribute:!1})],gt.prototype,"getTag",2);h([pt("disabled",{waitUntilFirstUpdate:!0})],gt.prototype,"handleDisabledChange",1);h([pt("value",{waitUntilFirstUpdate:!0})],gt.prototype,"handleValueChange",1);h([pt("open",{waitUntilFirstUpdate:!0})],gt.prototype,"handleOpenChange",1);gt=h([Lt("wa-select")],gt);gt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ga=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ya=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ve=class extends Rt{constructor(){super(...arguments),this.localize=new Ft(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Ee(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Ga)}render(){return et`
      <slot part="content" class="content"></slot>

      ${this.withRemove?et`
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
    `}};Ve.css=[Ya,Li,$e];h([v({reflect:!0})],Ve.prototype,"variant",2);h([v({reflect:!0})],Ve.prototype,"appearance",2);h([v({reflect:!0})],Ve.prototype,"size",2);h([pt("size")],Ve.prototype,"handleSizeChange",1);h([v({type:Boolean,reflect:!0})],Ve.prototype,"pill",2);h([v({attribute:"with-remove",type:Boolean})],Ve.prototype,"withRemove",2);Ve=h([Lt("wa-tag")],Ve);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Rn(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(i=>Rn(i,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let i=n.assignedNodes({flatten:!0});if(i.length>0)return Rn(i,--e)}return e>-1?Rn(n,--e):n.textContent??""}return o.hasChildNodes()?Rn(o.childNodes,--e):""}var ge=class extends Rt{constructor(){super(...arguments),this.localize=new Ft(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Rn(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),Tt):et`
      ${t?et`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:et`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ge.css=Xa;h([lt(".label")],ge.prototype,"defaultSlot",2);h([zt()],ge.prototype,"current",2);h([v({reflect:!0})],ge.prototype,"value",2);h([v({type:Boolean})],ge.prototype,"disabled",2);h([v({type:Boolean,attribute:!1})],ge.prototype,"selected",2);h([v({type:Boolean,attribute:"selected"})],ge.prototype,"defaultSelected",2);h([v()],ge.prototype,"label",1);ge=h([Lt("wa-option")],ge);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Za=dt`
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
`;var Ae=Math.min,be=Math.max,_n=Math.round,zn=Math.floor,Me=t=>({x:t,y:t}),cp={left:"right",right:"left",bottom:"top",top:"bottom"};function jr(t,e,o){return be(t,Ae(e,o))}function yo(t,e){return typeof t=="function"?t(e):t}function to(t){return t.split("-")[0]}function xo(t){return t.split("-")[1]}function Wr(t){return t==="x"?"y":"x"}function _i(t){return t==="y"?"height":"width"}function Te(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function zi(t){return Wr(Te(t))}function tl(t,e,o){o===void 0&&(o=!1);let n=xo(t),i=zi(t),r=_i(i),s=i==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[r]>e.floating[r]&&(s=On(s)),[s,On(s)]}function el(t){let e=On(t);return[Oi(t),e,Oi(e)]}function Oi(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Ja=["left","right"],Qa=["right","left"],dp=["top","bottom"],up=["bottom","top"];function pp(t,e,o){switch(t){case"top":case"bottom":return o?e?Qa:Ja:e?Ja:Qa;case"left":case"right":return e?dp:up;default:return[]}}function ol(t,e,o,n){let i=xo(t),r=pp(to(t),o==="start",n);return i&&(r=r.map(s=>s+"-"+i),e&&(r=r.concat(r.map(Oi)))),r}function On(t){let e=to(t);return cp[e]+t.slice(e.length)}function hp(t){var e,o,n,i;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(i=t.left)!=null?i:0}}function Ur(t){return typeof t!="number"?hp(t):{top:t,right:t,bottom:t,left:t}}function ko(t){let{x:e,y:o,width:n,height:i}=t;return{width:n,height:i,top:o,left:e,right:e+n,bottom:o+i,x:e,y:o}}function nl(t,e,o){let{reference:n,floating:i}=t,r=Te(e),s=zi(e),a=_i(s),l=to(e),c=r==="y",p=n.x+n.width/2-i.width/2,d=n.y+n.height/2-i.height/2,u=n[a]/2-i[a]/2,m;switch(l){case"top":m={x:p,y:n.y-i.height};break;case"bottom":m={x:p,y:n.y+n.height};break;case"right":m={x:n.x+n.width,y:d};break;case"left":m={x:n.x-i.width,y:d};break;default:m={x:n.x,y:n.y}}let f=xo(e);return f&&(m[s]+=u*(f==="end"?1:-1)*(o&&c?-1:1)),m}async function il(t,e){var o;e===void 0&&(e={});let{x:n,y:i,platform:r,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:p="viewport",elementContext:d="floating",altBoundary:u=!1,padding:m=0}=yo(e,t),f=Ur(m),O=a[u?d==="floating"?"reference":"floating":d],M=ko(await r.getClippingRect({element:(o=await(r.isElement==null?void 0:r.isElement(O)))==null||o?O:O.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:c,rootBoundary:p,strategy:l})),I=d==="floating"?{x:n,y:i,width:s.floating.width,height:s.floating.height}:s.reference,U=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),Z=await(r.isElement==null?void 0:r.isElement(U))&&await(r.getScale==null?void 0:r.getScale(U))||{x:1,y:1},ct=ko(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:I,offsetParent:U,strategy:l}):I);return{top:(M.top-ct.top+f.top)/Z.y,bottom:(ct.bottom-M.bottom+f.bottom)/Z.y,left:(M.left-ct.left+f.left)/Z.x,right:(ct.right-M.right+f.right)/Z.x}}var mp=50,rl=async(t,e,o)=>{let{placement:n="bottom",strategy:i="absolute",middleware:r=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:il},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:i}),{x:p,y:d}=nl(c,n,l),u=n,m=0,f={};for(let E=0;E<r.length;E++){let O=r[E];if(!O)continue;let{name:M,fn:I}=O,{x:U,y:Z,data:ct,reset:mt}=await I({x:p,y:d,initialPlacement:n,placement:u,strategy:i,middlewareData:f,rects:c,platform:a,elements:{reference:t,floating:e}});p=U??p,d=Z??d,f[M]={...f[M],...ct},mt&&m<mp&&(m++,typeof mt=="object"&&(mt.placement&&(u=mt.placement),mt.rects&&(c=mt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:i}):mt.rects),{x:p,y:d}=nl(c,u,l)),E=-1)}return{x:p,y:d,placement:u,strategy:i,middlewareData:f}},sl=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:i,rects:r,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:p=0}=yo(t,e)||{};if(c==null)return{};let d=Ur(p),u={x:o,y:n},m=zi(i),f=_i(m),E=await s.getDimensions(c),O=m==="y",M=O?"top":"left",I=O?"bottom":"right",U=O?"clientHeight":"clientWidth",Z=r.reference[f]+r.reference[m]-u[m]-r.floating[f],ct=u[m]-r.reference[m],mt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),Mt=mt?mt[U]:0;(!Mt||!await(s.isElement==null?void 0:s.isElement(mt)))&&(Mt=a.floating[U]||r.floating[f]);let X=Z/2-ct/2,J=Mt/2-E[f]/2-1,Q=Ae(d[M],J),Yt=Ae(d[I],J),Xt=Mt-E[f]-Yt,Qt=Mt/2-E[f]/2+X,Dt=jr(Q,Qt,Xt),Nt=!l.arrow&&xo(i)!=null&&Qt!==Dt&&r.reference[f]/2-(Qt<Q?Q:Yt)-E[f]/2<0,fe=Nt?Qt<Q?Qt-Q:Qt-Xt:0;return{[m]:u[m]+fe,data:{[m]:Dt,centerOffset:Qt-Dt-fe,...Nt&&{alignmentOffset:fe}},reset:Nt}}});var al=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:i,middlewareData:r,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:p=!0,crossAxis:d=!0,fallbackPlacements:u,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:E=!0,...O}=yo(t,e);if((o=r.arrow)!=null&&o.alignmentOffset)return{};let M=to(i),I=Te(a),U=to(a)===a,Z=await(l.isRTL==null?void 0:l.isRTL(c.floating)),ct=u||(U||!E?[On(a)]:el(a)),mt=f!=="none";!u&&mt&&ct.push(...ol(a,E,f,Z));let Mt=[a,...ct],X=await l.detectOverflow(e,O),J=[],Q=((n=r.flip)==null?void 0:n.overflows)||[];if(p&&J.push(X[M]),d){let Dt=tl(i,s,Z);J.push(X[Dt[0]],X[Dt[1]])}if(Q=[...Q,{placement:i,overflows:J}],!J.every(Dt=>Dt<=0)){var Yt,Xt;let Dt=(((Yt=r.flip)==null?void 0:Yt.index)||0)+1,Nt=Mt[Dt];if(Nt&&(!(d==="alignment"?I!==Te(Nt):!1)||Q.every(qt=>Te(qt.placement)===I?qt.overflows[0]>0:!0)))return{data:{index:Dt,overflows:Q},reset:{placement:Nt}};let fe=(Xt=Q.filter(ne=>ne.overflows[0]<=0).sort((ne,qt)=>ne.overflows[1]-qt.overflows[1])[0])==null?void 0:Xt.placement;if(!fe)switch(m){case"bestFit":{var Qt;let ne=(Qt=Q.filter(qt=>{if(mt){let le=Te(qt.placement);return le===I||le==="y"}return!0}).map(qt=>[qt.placement,qt.overflows.filter(le=>le>0).reduce((le,gn)=>le+gn,0)]).sort((qt,le)=>qt[1]-le[1])[0])==null?void 0:Qt[0];ne&&(fe=ne);break}case"initialPlacement":fe=a;break}if(i!==fe)return{reset:{placement:fe}}}return{}}}};var fp=new Set(["left","top"]);async function gp(t,e){let{placement:o,platform:n,elements:i}=t,r=await(n.isRTL==null?void 0:n.isRTL(i.floating)),s=to(o),a=xo(o),l=Te(o)==="y",c=fp.has(s)?-1:1,p=r&&l?-1:1,d=yo(e,t),{mainAxis:u,crossAxis:m,alignmentAxis:f}=typeof d=="number"?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*p,y:u*c}:{x:u*c,y:m*p}}var ll=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:i,y:r,placement:s,middlewareData:a}=e,l=await gp(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:i+l.x,y:r+l.y,data:{...l,placement:s}}}}},cl=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:i,platform:r}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:I=>{let{x:U,y:Z}=I;return{x:U,y:Z}}},...c}=yo(t,e),p={x:o,y:n},d=await r.detectOverflow(e,c),u=Te(i),m=Wr(u),f=p[m],E=p[u],O=(I,U)=>jr(U+d[I==="y"?"top":"left"],U,U-d[I==="y"?"bottom":"right"]);s&&(f=O(m,f)),a&&(E=O(u,E));let M=l.fn({...e,[m]:f,[u]:E});return{...M,data:{x:M.x-o,y:M.y-n,enabled:{[m]:s,[u]:a}}}}}};var dl=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:i,elements:r}=e,{apply:s=()=>{},...a}=yo(t,e),l=await i.detectOverflow(e,a),c=to(o),p=xo(o),d=Te(o)==="y",{width:u,height:m}=n.floating,f,E;c==="top"||c==="bottom"?(f=c,E=p===(await(i.isRTL==null?void 0:i.isRTL(r.floating))?"start":"end")?"left":"right"):(E=c,f=p==="end"?"top":"bottom");let O=m-l.top-l.bottom,M=u-l.left-l.right,I=Ae(m-l[f],O),U=Ae(u-l[E],M),Z=e.middlewareData.shift,ct=!Z,mt=I,Mt=U;Z!=null&&Z.enabled.x&&(Mt=M),Z!=null&&Z.enabled.y&&(mt=O),ct&&!p&&(d?Mt=u-2*be(l.left,l.right):mt=m-2*be(l.top,l.bottom)),await s({...e,availableWidth:Mt,availableHeight:mt});let X=await i.getDimensions(r.floating);return u!==X.width||m!==X.height?{reset:{rects:!0}}:{}}}};function Pi(){return typeof window<"u"}function So(t){return pl(t)?(t.nodeName||"").toLowerCase():"#document"}function ee(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Re(t){var e;return(e=(pl(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function pl(t){return Pi()?t instanceof Node||t instanceof ee(t).Node:!1}function we(t){return Pi()?t instanceof Element||t instanceof ee(t).Element:!1}function We(t){return Pi()?t instanceof HTMLElement||t instanceof ee(t).HTMLElement:!1}function ul(t){return!Pi()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof ee(t).ShadowRoot}function Pn(t){let{overflow:e,overflowX:o,overflowY:n,display:i}=ve(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&i!=="inline"&&i!=="contents"}function hl(t){return/^(table|td|th)$/.test(So(t))}function Fn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var bp=/transform|translate|scale|rotate|perspective|filter/,wp=/paint|layout|strict|content/,Co=t=>!!t&&t!=="none",qr;function Qo(t){let e=we(t)?ve(t):t;return Co(e.transform)||Co(e.translate)||Co(e.scale)||Co(e.rotate)||Co(e.perspective)||!Fi()&&(Co(e.backdropFilter)||Co(e.filter))||bp.test(e.willChange||"")||wp.test(e.contain||"")}function ml(t){let e=eo(t);for(;We(e)&&!tn(e);){if(Qo(e))return e;if(Fn(e))return null;e=eo(e)}return null}function Fi(){return qr==null&&(qr=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),qr}function tn(t){return/^(html|body|#document)$/.test(So(t))}function ve(t){return ee(t).getComputedStyle(t)}function In(t){return we(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function eo(t){if(So(t)==="html")return t;let e=t.assignedSlot||t.parentNode||ul(t)&&t.host||Re(t);return ul(e)?e.host:e}function fl(t){let e=eo(t);return tn(e)?(t.ownerDocument||t).body:We(e)&&Pn(e)?e:fl(e)}function je(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let i=fl(t),r=i===((n=t.ownerDocument)==null?void 0:n.body),s=ee(i);if(r){let a=Ii(s);return e.concat(s,s.visualViewport||[],Pn(i)?i:[],a&&o?je(a):[])}else return e.concat(i,je(i,[],o))}function Ii(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function wl(t){let e=ve(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,i=We(t),r=i?t.offsetWidth:o,s=i?t.offsetHeight:n,a=_n(o)!==r||_n(n)!==s;return a&&(o=r,n=s),{width:o,height:n,$:a}}function Yr(t){return we(t)?t:t.contextElement}function en(t){let e=Yr(t);if(!We(e))return Me(1);let o=e.getBoundingClientRect(),{width:n,height:i,$:r}=wl(e),s=(r?_n(o.width):o.width)/n,a=(r?_n(o.height):o.height)/i;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var vp=Me(0);function vl(t){let e=ee(t);return!Fi()||!e.visualViewport?vp:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function yp(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===ee(t)}function Lo(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let i=t.getBoundingClientRect(),r=Yr(t),s=Me(1);e&&(n?we(n)&&(s=en(n)):s=en(t));let a=yp(r,o,n)?vl(r):Me(0),l=(i.left+a.x)/s.x,c=(i.top+a.y)/s.y,p=i.width/s.x,d=i.height/s.y;if(r&&n){let u=ee(r),m=we(n)?ee(n):n,f=u,E=Ii(f);for(;E&&m!==f;){let O=en(E),M=E.getBoundingClientRect(),I=ve(E),U=M.left+(E.clientLeft+parseFloat(I.paddingLeft))*O.x,Z=M.top+(E.clientTop+parseFloat(I.paddingTop))*O.y;l*=O.x,c*=O.y,p*=O.x,d*=O.y,l+=U,c+=Z,f=ee(E),E=Ii(f)}}return ko({width:p,height:d,x:l,y:c})}function Bi(t,e){let o=In(t).scrollLeft;return e?e.left+o:Lo(Re(t)).left+o}function yl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-Bi(t,o),i=o.top+e.scrollTop;return{x:n,y:i}}function xp(t){let{elements:e,rect:o,offsetParent:n,strategy:i}=t,r=i==="fixed",s=Re(n),a=e?Fn(e.floating):!1;if(n===s||a&&r)return o;let l={scrollLeft:0,scrollTop:0},c=Me(1),p=Me(0),d=We(n);if((d||!r)&&((So(n)!=="body"||Pn(s))&&(l=In(n)),d)){let m=Lo(n);c=en(n),p.x=m.x+n.clientLeft,p.y=m.y+n.clientTop}let u=s&&!d&&!r?yl(s,l):Me(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+p.x+u.x,y:o.y*c.y-l.scrollTop*c.y+p.y+u.y}}function kp(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Cp(t){let e=In(t),o=t.ownerDocument.body,n=be(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),i=be(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),r=-e.scrollLeft+Bi(t),s=-e.scrollTop;return ve(o).direction==="rtl"&&(r+=be(t.clientWidth,o.clientWidth)-n),{width:n,height:i,x:r,y:s}}var Sp=25;function Lp(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",i=ee(t),r=Re(t),s=i.visualViewport,a=r.clientWidth,l=r.clientHeight,c=0,p=0;if(s){let u=!Fi()||e==="fixed";n?u||(c=-s.offsetLeft,p=-s.offsetTop):(a=s.width,l=s.height,u&&(c=s.offsetLeft,p=s.offsetTop))}if(Bi(r)<=0){let u=r.ownerDocument,m=u.body,f=getComputedStyle(m),E=u.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,O=Math.abs(r.clientWidth-m.clientWidth-E),M=getComputedStyle(r).scrollbarGutter==="stable both-edges"?O/2:O;M<=Sp&&(a-=M)}return{width:a,height:l,x:c,y:p}}function Ep(t,e){let o=Lo(t,!0,e==="fixed"),n=o.top+t.clientTop,i=o.left+t.clientLeft,r=en(t),s=t.clientWidth*r.x,a=t.clientHeight*r.y,l=i*r.x,c=n*r.y;return{width:s,height:a,x:l,y:c}}function gl(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=Lp(t,o,e);else if(e==="document")n=Cp(Re(t));else if(we(e))n=Ep(e,o);else{let i=vl(t);n={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return ko(n)}function $p(t,e){let o=e.get(t);if(o)return o;let n=je(t,[],!1).filter(a=>we(a)&&So(a)!=="body"),i=null,r=ve(t).position==="fixed",s=r?eo(t):t;for(;we(s)&&!tn(s);){let a=ve(s),l=Qo(s),c=i?i.position:r?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(d=>d!==s):i=a,s=eo(s)}return e.set(t,n),n}function Ap(t){let{element:e,boundary:o,rootBoundary:n,strategy:i}=t,s=[...o==="clippingAncestors"?Fn(e)?[]:$p(e,this._c):[].concat(o),n],a=gl(e,s[0],i),l=a.top,c=a.right,p=a.bottom,d=a.left;for(let u=1;u<s.length;u++){let m=gl(e,s[u],i);l=be(m.top,l),c=Ae(m.right,c),p=Ae(m.bottom,p),d=be(m.left,d)}return{width:c-d,height:p-l,x:d,y:l}}function Mp(t){let{width:e,height:o}=wl(t);return{width:e,height:o}}function Tp(t,e,o){let n=We(e),i=Re(e),r=o==="fixed",s=Lo(t,!0,r,e),a={scrollLeft:0,scrollTop:0},l=Me(0);if((n||!r)&&((So(e)!=="body"||Pn(i))&&(a=In(e)),n)){let u=Lo(e,!0,r,e);l.x=u.x+e.clientLeft,l.y=u.y+e.clientTop}!n&&i&&(l.x=Bi(i));let c=i&&!n&&!r?yl(i,a):Me(0),p=s.left+a.scrollLeft-l.x-c.x,d=s.top+a.scrollTop-l.y-c.y;return{x:p,y:d,width:s.width,height:s.height}}function Gr(t){return ve(t).position==="static"}function bl(t,e){if(!We(t)||ve(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return Re(t)===o&&(o=o.ownerDocument.body),o}function xl(t,e){let o=ee(t);if(Fn(t))return o;if(!We(t)){let i=eo(t);for(;i&&!tn(i);){if(we(i)&&!Gr(i))return i;i=eo(i)}return o}let n=bl(t,e);for(;n&&hl(n)&&Gr(n);)n=bl(n,e);return n&&tn(n)&&Gr(n)&&!Qo(n)?o:n||ml(t)||o}var Rp=async function(t){let e=this.getOffsetParent||xl,o=this.getDimensions,n=await o(t.floating);return{reference:Tp(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Op(t){return ve(t).direction==="rtl"}var Bn={convertOffsetParentRelativeRectToViewportRelativeRect:xp,getDocumentElement:Re,getClippingRect:Ap,getOffsetParent:xl,getElementRects:Rp,getClientRects:kp,getDimensions:Mp,getScale:en,isElement:we,isRTL:Op};function kl(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function _p(t,e,o){let n=null,i,r=Re(t);function s(){var p;clearTimeout(i),(p=n)==null||p.disconnect(),n=null}function a(p,d){p===void 0&&(p=!1),d===void 0&&(d=1),s();let u=t.getBoundingClientRect(),{left:m,top:f,width:E,height:O}=u;if(p||e(),!E||!O)return;let M=zn(f),I=zn(r.clientWidth-(m+E)),U=zn(r.clientHeight-(f+O)),Z=zn(m),mt={rootMargin:-M+"px "+-I+"px "+-U+"px "+-Z+"px",threshold:be(0,Ae(1,d))||1},Mt=!0;function X(J){let Q=J[0].intersectionRatio;if(!kl(u,t.getBoundingClientRect()))return a();if(Q!==d){if(!Mt)return a();Q?a(!1,Q):i=setTimeout(()=>{a(!1,1e-7)},1e3)}Mt=!1}try{n=new IntersectionObserver(X,{...mt,root:r.ownerDocument})}catch{n=new IntersectionObserver(X,mt)}n.observe(t)}let l=ee(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function Cl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:i=!0,ancestorResize:r=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=Yr(t),p=i||r?[...c?je(c):[],...e?je(e):[]]:[];p.forEach(M=>{i&&M.addEventListener("scroll",o),r&&M.addEventListener("resize",o)});let d=c&&a?_p(c,o,r):null,u=-1,m=null;s&&(m=new ResizeObserver(M=>{let[I]=M;I&&I.target===c&&m&&e&&(m.unobserve(e),cancelAnimationFrame(u),u=requestAnimationFrame(()=>{var U;(U=m)==null||U.observe(e)})),o()}),c&&!l&&m.observe(c),e&&m.observe(e));let f,E=l?Lo(t):null;l&&O();function O(){let M=Lo(t);E&&!kl(E,M)&&o(),E=M,f=requestAnimationFrame(O)}return o(),()=>{var M;p.forEach(I=>{i&&I.removeEventListener("scroll",o),r&&I.removeEventListener("resize",o)}),d?.(),(M=m)==null||M.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var Sl=ll;var Ll=cl,El=al,Xr=dl;var $l=sl;var Al=(t,e,o)=>{let n=new Map,i=o??{},r={...Bn,...i.platform,_c:n};return rl(t,e,{...i,platform:r})};function Ml(t){return zp(t)}function Kr(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function zp(t){for(let e=t;e;e=Kr(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=Kr(t);e;e=Kr(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||Qo(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Tl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Pp=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Et=class extends Rt{constructor(){super(...arguments),this.localize=new Ft(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,i=0,r=0,s=0,a=0,l=0,c=0,p=0;o?t.top<e.top?(n=t.left,i=t.bottom,r=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,p=e.top):(n=e.left,i=e.bottom,r=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,p=t.top):t.left<e.left?(n=t.right,i=t.top,r=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,p=e.bottom):(n=e.right,i=e.top,r=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,p=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Pp,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Tl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=Cl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[Sl({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(Xr({apply:({rects:n})=>{let i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${n.reference.width}px`:"",this.popup.style.height=r?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Tl(this.anchor)&&this.boundary==="scroll"&&(e=je(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(El({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Ll({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(Xr({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push($l({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Bn.getOffsetParent(n,Ml):Bn.getOffsetParent;Al(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Bn,getOffsetParent:o}}).then(({x:n,y:i,middlewareData:r,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${i}px`}),this.arrow){let c=r.arrow.x,p=r.arrow.y,d="",u="",m="",f="";if(this.arrowPlacement==="start"){let E=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",u=a?E:"",f=a?"":E}else if(this.arrowPlacement==="end"){let E=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=a?"":E,f=a?E:"",m=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",d=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",d=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:d,right:u,bottom:m,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Ka)}render(){return et`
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
        ${this.arrow?et`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Et.css=Za;h([lt(".popup")],Et.prototype,"popup",2);h([lt(".arrow")],Et.prototype,"arrowEl",2);h([v({attribute:!1,type:Boolean})],Et.prototype,"SUPPORTS_POPOVER",2);h([v()],Et.prototype,"anchor",2);h([v({type:Boolean,reflect:!0})],Et.prototype,"active",2);h([v({reflect:!0})],Et.prototype,"placement",2);h([v()],Et.prototype,"boundary",2);h([v({type:Number})],Et.prototype,"distance",2);h([v({type:Number})],Et.prototype,"skidding",2);h([v({type:Boolean})],Et.prototype,"arrow",2);h([v({attribute:"arrow-placement"})],Et.prototype,"arrowPlacement",2);h([v({attribute:"arrow-padding",type:Number})],Et.prototype,"arrowPadding",2);h([v({type:Boolean})],Et.prototype,"flip",2);h([v({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],Et.prototype,"flipFallbackPlacements",2);h([v({attribute:"flip-fallback-strategy"})],Et.prototype,"flipFallbackStrategy",2);h([v({type:Object})],Et.prototype,"flipBoundary",2);h([v({attribute:"flip-padding",type:Number})],Et.prototype,"flipPadding",2);h([v({type:Boolean})],Et.prototype,"shift",2);h([v({type:Object})],Et.prototype,"shiftBoundary",2);h([v({attribute:"shift-padding",type:Number})],Et.prototype,"shiftPadding",2);h([v({attribute:"auto-size"})],Et.prototype,"autoSize",2);h([v()],Et.prototype,"sync",2);h([v({type:Object})],Et.prototype,"autoSizeBoundary",2);h([v({attribute:"auto-size-padding",type:Number})],Et.prototype,"autoSizePadding",2);h([v({attribute:"hover-bridge",type:Boolean})],Et.prototype,"hoverBridge",2);Et=h([Lt("wa-popup")],Et);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Rl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oe=class extends Rt{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Di(t.target)?.classList.add("button-focus")}handleBlur(t){Di(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Di(t.target)?.classList.add("button-hover")}handleMouseOut(t){Di(t.target)?.classList.remove("button-hover")}render(){return et`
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
    `}};Oe.css=[Rl];h([lt("slot")],Oe.prototype,"defaultSlot",2);h([zt()],Oe.prototype,"disableRole",2);h([zt()],Oe.prototype,"hasOutlined",2);h([v()],Oe.prototype,"label",2);h([v({reflect:!0})],Oe.prototype,"orientation",2);h([pt(["label","disableRole"])],Oe.prototype,"handleLabelChange",1);Oe=h([Lt("wa-button-group")],Oe);function Di(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ol=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jt=class extends Rt{constructor(){super(...arguments),this.localize=new Ft(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let i=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(i)?!0:n instanceof Vt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new Go;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Vr(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Hr(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Ko)}else{let e=new Yo;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Vr(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Hr(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Xo)}}async show(){if(!(this.open||this.disabled))return this.open=!0,He(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,He(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return et`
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
    `}};Jt.css=Ol;h([lt("details")],Jt.prototype,"details",2);h([lt("summary")],Jt.prototype,"header",2);h([lt(".body")],Jt.prototype,"body",2);h([lt(".expand-icon-slot")],Jt.prototype,"expandIconSlot",2);h([zt()],Jt.prototype,"isAnimating",2);h([v({type:Boolean,reflect:!0})],Jt.prototype,"open",2);h([v()],Jt.prototype,"summary",2);h([v({reflect:!0})],Jt.prototype,"name",2);h([v({type:Boolean,reflect:!0})],Jt.prototype,"disabled",2);h([v({reflect:!0})],Jt.prototype,"appearance",2);h([v({attribute:"icon-placement",reflect:!0})],Jt.prototype,"iconPlacement",2);h([pt("open",{waitUntilFirstUpdate:!0})],Jt.prototype,"handleOpenChange",1);Jt=h([Lt("wa-details")],Jt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _l=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Zr(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Zr(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function zl(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Dp(e)})}var Fp=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Ip=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Bp=t=>{let e=t?.localName;if(!e||!!!Fp.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!Ip.get(n)};function Dp(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(i=>i.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(Bp).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Np(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var Jr=typeof window<"u"&&"ontouchstart"in window,Dn=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!Jr&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&Np(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,i))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,i="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,i)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,i="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Jr&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Jr&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var Pl="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var Fl=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Pl[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ue(t,e,o){let n=i=>Object.is(i,-0)?0:i;return t<e?n(e):t>o?n(o):n(t)}function Il(t=""){return`${t}${Fl()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Bl="important",Hp=" !"+Bl,Eo=Ke(class extends Le{constructor(t){if(super(t),t.type!==ce.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let i=e[n];if(i!=null){this.ft.add(n);let r=typeof i=="string"&&i.endsWith(Hp);n.includes("-")||r?o.setProperty(n,r?i.slice(0,-11):i,r?Bl:""):o[n]=i}}return Gt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qr(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var Vp=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,i,r,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(r),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,i=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let r=Qr(n,t.min,t.step),s=Qr(i,t.min,t.step);if(r||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=r?n:i;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Qr(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),ht=class extends Vt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Je(this,"hint","label"),this.localize=new Ft(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Vp()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return ue(e,this.min,this.max)}let t=this._value??this.defaultValue;return ue(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Ee(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Dn(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Dn(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Dn(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),i=Math.abs(n-this.minValue),r=Math.abs(n-this.maxValue);if(i===r)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let p=l>c!==s&&!a||l<c&&a;this.activeThumb=p?"max":"min"}else this.activeThumb=i<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Dn(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=ue(this.minValue,this.min,this.maxValue),this.maxValue=ue(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=ue(t,o,n);let i=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:i,right:r,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,p=n?e:t,d=n?{start:i,end:s,size:l}:{start:a,end:r,size:c},m=(n||o?d.end-p:p-d.start)/d.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*m)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,i=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let r=Math.max(n+(this.max-this.min)/10,n+this.step);i=this.clampAndRoundToStep(r);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);i=this.clampAndRoundToStep(s);break;case"Enter":zl(t,this);return}i!==n&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=ue(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),i=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),i!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of Zr())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ue(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ue(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),r=Ot({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let u=this.min;u<=this.max;u+=this.step)s.push(this.getPercentageFromValue(u));let a=et`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${Ot({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=et`
      <div
        id="hint"
        part="hint"
        class=${Ot({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?et`
          <div id="markers" part="markers">
            ${s.map(u=>et`<span part="marker" class="marker" style=${Eo({"--position":`${u}%`})}></span>`)}
          </div>
        `:"",p=i?et`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",d=(u,m)=>this.withTooltip?et`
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
          `:"";if(this.isRange){let u=ue(this.getPercentageFromValue(this.minValue),0,100),m=ue(this.getPercentageFromValue(this.maxValue),0,100);return et`
        ${a}

        <div id="slider" part="slider" class=${r}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Eo({"--start":`${Math.min(u,m)}%`,"--end":`${Math.max(u,m)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Eo({"--position":`${u}%`})}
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
              style=${Eo({"--position":`${m}%`})}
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

          ${p} ${l}
        </div>

        ${d("thumb-min",this.minValue)} ${d("thumb-max",this.maxValue)}
      `}else{let u=ue(this.getPercentageFromValue(this.value),0,100),m=ue(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return et`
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
              style=${Eo({"--start":`${m}%`,"--end":`${u}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${Eo({"--position":`${u}%`})}></span>
          </div>

          ${p} ${l}
        </div>

        ${d("thumb",this.value)}
      `}}};ht.formAssociated=!0;ht.observeSlots=!0;ht.css=[$e,qo,_l];h([lt("#slider")],ht.prototype,"slider",2);h([lt("#thumb")],ht.prototype,"thumb",2);h([lt("#thumb-min")],ht.prototype,"thumbMin",2);h([lt("#thumb-max")],ht.prototype,"thumbMax",2);h([lt("#track")],ht.prototype,"track",2);h([lt("#tooltip")],ht.prototype,"tooltip",2);h([v()],ht.prototype,"label",2);h([v({attribute:"hint"})],ht.prototype,"hint",2);h([v({reflect:!0})],ht.prototype,"name",2);h([v({type:Number,attribute:"min-value"})],ht.prototype,"minValue",2);h([v({type:Number,attribute:"max-value"})],ht.prototype,"maxValue",2);h([v({attribute:"value",reflect:!0,type:Number})],ht.prototype,"defaultValue",2);h([zt()],ht.prototype,"value",1);h([v({type:Boolean,reflect:!0})],ht.prototype,"range",2);h([v({type:Boolean})],ht.prototype,"disabled",2);h([v({type:Boolean,reflect:!0})],ht.prototype,"readonly",2);h([v({reflect:!0})],ht.prototype,"orientation",2);h([v({reflect:!0})],ht.prototype,"size",2);h([pt("size")],ht.prototype,"handleSizeChange",1);h([v({attribute:"indicator-offset",type:Number})],ht.prototype,"indicatorOffset",2);h([v({type:Number})],ht.prototype,"min",2);h([v({type:Number})],ht.prototype,"max",2);h([v({type:Number})],ht.prototype,"step",2);h([v({type:Boolean})],ht.prototype,"autofocus",2);h([v({attribute:"tooltip-distance",type:Number})],ht.prototype,"tooltipDistance",2);h([v({attribute:"tooltip-placement",reflect:!0})],ht.prototype,"tooltipPlacement",2);h([v({attribute:"with-markers",type:Boolean})],ht.prototype,"withMarkers",2);h([v({attribute:"with-tooltip",type:Boolean})],ht.prototype,"withTooltip",2);h([v({attribute:"with-label",type:Boolean})],ht.prototype,"withLabel",2);h([v({attribute:"with-hint",type:Boolean})],ht.prototype,"withHint",2);h([v({attribute:!1})],ht.prototype,"valueFormatter",2);ht=h([Lt("wa-slider")],ht);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dl=dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Nl(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Pt=class extends Rt{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Ri(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&Nl(this.anchor,e)),n=!!(e&&Nl(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Il("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Zo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new Go;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Ti(this)),this.body.hidden=!1,this.popup.active=!0,await Jo(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Ko)}else{let t=new Yo;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Zo(this),await Jo(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Xo)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,He(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,He(this,"wa-after-hide")}render(){return et`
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
    `}};Pt.css=Dl;Pt.dependencies={"wa-popup":Et};h([lt("slot:not([name])")],Pt.prototype,"defaultSlot",2);h([lt(".body")],Pt.prototype,"body",2);h([lt("wa-popup")],Pt.prototype,"popup",2);h([v()],Pt.prototype,"placement",2);h([v({type:Boolean,reflect:!0})],Pt.prototype,"disabled",2);h([v({type:Number})],Pt.prototype,"distance",2);h([v({type:Boolean,reflect:!0})],Pt.prototype,"open",2);h([v({type:Number})],Pt.prototype,"skidding",2);h([v({attribute:"show-delay",type:Number})],Pt.prototype,"showDelay",2);h([v({attribute:"hide-delay",type:Number})],Pt.prototype,"hideDelay",2);h([v()],Pt.prototype,"trigger",2);h([v({attribute:"without-arrow",type:Boolean,reflect:!0})],Pt.prototype,"withoutArrow",2);h([v()],Pt.prototype,"for",2);h([zt()],Pt.prototype,"anchor",2);h([pt("open",{waitUntilFirstUpdate:!0})],Pt.prototype,"handleOpenChange",1);h([pt("for")],Pt.prototype,"handleForChange",1);h([pt(["distance","placement","skidding"])],Pt.prototype,"handleOptionsChange",1);h([pt("disabled")],Pt.prototype,"handleDisabledChange",1);Pt=h([Lt("wa-tooltip")],Pt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hl=dt`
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
 */var Vl=Ke(class extends Le{constructor(t){if(super(t),t.type!==ce.PROPERTY&&t.type!==ce.ATTRIBUTE&&t.type!==ce.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ha(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===Gt||e===Tt)return e;let o=t.element,n=t.name;if(t.type===ce.PROPERTY){if(e===o[n])return Gt}else if(t.type===ce.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return Gt}else if(t.type===ce.ATTRIBUTE&&o.getAttribute(n)===e+"")return Gt;return Va(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var It=class extends Vt{constructor(){super(...arguments),this.hasSlotController=new Je(this,"hint"),this.localize=new Ft(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Ci()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){Ee(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:Vl(this.checked);return et`
      <label
        part="base switch"
        class=${Ot({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${te(this.name)}
          value=${te(this.value)}
          .checked=${te(n)}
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
    `}};It.shadowRootOptions={...Vt.shadowRootOptions,delegatesFocus:!0};It.css=[qo,$e,Hl];h([lt('input[type="checkbox"]')],It.prototype,"input",2);h([v()],It.prototype,"title",2);h([v({reflect:!0})],It.prototype,"name",2);h([v({reflect:!0})],It.prototype,"value",1);h([v({reflect:!0})],It.prototype,"size",2);h([pt("size")],It.prototype,"handleSizeChange",1);h([v({type:Boolean})],It.prototype,"disabled",2);h([v({type:Boolean,attribute:!1})],It.prototype,"checked",1);h([v({type:Boolean,attribute:"checked",reflect:!0})],It.prototype,"defaultChecked",2);h([v({type:Boolean,reflect:!0})],It.prototype,"required",2);h([v({attribute:"hint"})],It.prototype,"hint",2);h([v({attribute:"with-hint",type:Boolean})],It.prototype,"withHint",2);h([pt(["checked","defaultChecked"])],It.prototype,"handleStateChange",1);h([pt("disabled",{waitUntilFirstUpdate:!0})],It.prototype,"handleDisabledChange",1);It=h([Lt("wa-switch")],It);It.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Wl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var Ul='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var ql='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var Gl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var Yl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var Xl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var Kl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var Zl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var Jl='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var Ql='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var nc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Ni={"chevron-down":jl,"chevron-up":Wl,"chevron-left":Ul,"chevron-right":ql,check:Gl,xmark:Yl,"circle-xmark":Xl,minus:Kl,plus:Zl,eye:Jl,"eye-slash":Ql,"grip-vertical":tc,ellipsis:ec,"arrow-up":oc,"arrow-down":nc,"arrow-left":ic,"arrow-right":rc,trash:sc,pencil:ac,undo:lc},cc=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Ai("system",{resolver:(t,e,o,n)=>Ni[t]?cc(Ni[t]):$n.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Ai("default",{resolver:t=>cc(Ni[t]??Ni.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var dc=matchMedia("(prefers-color-scheme: dark)"),uc=()=>document.documentElement.classList.toggle("wa-dark",dc.matches);uc();dc.addEventListener("change",uc);var Wt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],pc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},hc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},mc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},Hi=["topLeft","topRight","bottomRight","bottomLeft"],fc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},gc=120,bc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},wc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},vc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},yc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},xc={top:"Top",center:"Center",bottom:"Bottom"};function kc(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var $o={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Vi=Object.keys($o),ts={words:"Words",emoji:"Emoji",both:"Emoji and words"},Cc=30;function ji(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var pe={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts"},oo=["fact","link","text"],Nn={pill:"Pill",box:"Box",line:"Plain line"},Hn={pill:"Pill",button:"Button",text:"Plain text link"},ch=40,on=999;function Wi(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var Ui=400;function qi(t){return t.trim().length>0&&t.length<=Ui&&!/[<>]/.test(t)}function nn(t){return t.trim().length>0&&t.length<=ch&&!/[<>]/.test(t)}var Ao=24,Sc=5;var Lc=["blur","field","image","color","gradient","group"],Ec={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},$c={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},Ac={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},Mc=["image","color","gradient"],Vn={start:"Left",center:"Center",end:"Right",between:"Spread out"},Kt=80,Gi=12,ye=24,rn=64,Yi=400,Tc=["start","center","end"],es={start:"Left",center:"Center",end:"Right"},os={start:"Top",center:"Middle",end:"Bottom"};var Xi={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},Rc={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},Oc={left:"Left",center:"Center",right:"Right",justify:"Both edges"},_c={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},zc={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},Pc=["all","top","right","bottom","left"],ns=[12,120],is=80,Fc=12,Ic=200;function no(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function rs(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function Bc(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function Dc(t,e,o){if(o.includes("|"))return o.split("|").some(n=>Dc(t,e,n));if(o.startsWith("raw:"))return Bc(e,o).trim()!=="";if(o.startsWith("field:"))return rs(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Mo(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,i=t;for(let r="";r!==i;)r=i,i=i.replace(n,(s,a,l,c)=>Dc(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(p=>p.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(i=i.replace(/\{\{([\w:.-]+)\}\}/g,(r,s)=>{if(s.startsWith("raw:"))return Bc(o,s);if(s==="board.name")return no(e.board.name);if(s==="board.tagline")return no(e.board.tagline);if(s.startsWith("field:")){let a=rs(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=rs(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(i))throw new Error("Unclosed or malformed placeholder left in template");return i}function Hc(t){return new Set([...Object.keys(t.tokens.elements??{}),...Object.keys(t.moves??{})])}function Vc(t){return Object.fromEntries(Object.entries(t.moves??{}).flatMap(([e,o])=>o.order?.length?[[e,o.order]]:[]))}var ss=t=>`[data-mw-el="${t}"]`;function as(t,e){return typeof t=="string"?Xi[t].css:t[e]}var dh={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},uh={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},io=t=>`${Math.round(t*100)/100}px`,ph=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function hh(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${ph(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${io(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.case){let[o,n]=uh[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${io(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${io(t.padX)}`,`padding-right: ${io(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${io(t.padY)}`,`padding-bottom: ${io(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${io(t.radius)}`),t.shadow&&e.push(`box-shadow: ${dh[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),e}function ls(t,e,o){let n=[];if(t.color&&n.push(`color: ${as(t.color,e)}`),t.gradient?n.push(`background: ${(o??To)(t.gradient)}`):t.background&&n.push(`background: ${as(t.background,e)}`),t.border){let i=t.border,r=`${io(i.width)} ${i.style} ${as(i.color,e)}`;n.push(i.sides==="all"?`border: ${r}`:`border-${i.sides}: ${r}`)}return n}var Nc=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function jc(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,i=n==="light"?"dark":"light";for(let[s,a]of Object.entries(t.tokens.elements??{}))if(e.push(Nc(ss(s),[...hh(a),...ls(a,n)])),o[i]){let l=ls(a,n).join(),c=ls(a,i);c.join()!==l&&e.push(Nc(`:root[data-theme="${i}"] ${ss(s)}`,c))}let r=Object.entries(t.moves??{}).filter(s=>!!s[1].nudge&&(s[1].nudge[0]!==0||s[1].nudge[1]!==0));return r.length&&e.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${r.map(([s,a])=>`  ${ss(s)} {
    translate: ${a.nudge[0]}px ${a.nudge[1]}px !important;
  }`).join(`
`)}
}`),e.filter(Boolean)}function Ki(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function sn(t){return`${Math.round(t*1e3)/10}%`}function jn(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function xe(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function To(t,e=1){let o=r=>e>=1?r:`color-mix(in srgb, ${r} ${sn(e)}, transparent)`,n=xe(t).map(r=>`${o(r.color)} ${Math.round(r.at*10)/10}%`).join(", "),i=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${i}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${i}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function mh(t){let e=[];for(let[o,n]of Object.entries(t)){let i=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),r=i?`blur(${se(i)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${To(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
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
}`))}return e}function fh(t){if(t.gradient)return To(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${sn(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function cs(t,e,o,n,i){return[...n?[`--bg-image: ${To(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...i&&!n?[`--bg-image: ${fh(i.layer)}, url("${i.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${sn(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${sn(o.panel)}, transparent);`]}var gh={compact:.75,cozy:1,spacious:1.3},bh={none:0,soft:.08,strong:.25};function se(t){return`${Math.round(t*100)/100}px`}function Wc(t){let e=t.tokens,o=e.typography,n=gh[e.shape.density],i=bh[e.shape.shadow],r=[`--font-decorative: ${Ki(o.headingFont)}, serif;`,`--font-display: ${Ki(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${Ki(o.bodyFont)}, sans-serif;`,`--font-size-base: ${se(o.baseSizePx)};`,`--font-size-small: ${se(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${se(o.baseSizePx)};`,`--font-size-large: ${se(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${se(4*n)};`,`--spacing-sm: ${se(8*n)};`,`--spacing-md: ${se(16*n)};`,`--spacing-lg: ${se(24*n)};`,`--spacing-xl: ${se(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${se(e.shape.radiusPx)};`,`--radius-md: ${se(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${se(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${i});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${i});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${i*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${i*2});`,`--bg-image: ${t.images.background&&jn(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],p=e.backgroundDim,d=O=>jn(t)==="gradient"?e.backdrop.gradient[O]:void 0,u=O=>{let M=e.backdrop?.overlay?.[O];return M&&t.images.background&&jn(t)==="photo"&&M.strength>0?{photo:t.images.background,layer:M}:void 0};l.push(`:root {
  ${[...r,...cs(a,p[s.defaultTheme],e.panelOpacity[s.defaultTheme],d(s.defaultTheme),u(s.defaultTheme))].join(`
  `)}
}`);for(let O of["light","dark"]){let M=s[O];M&&l.push(`:root[data-theme="${O}"] {
  ${cs(M,p[O],e.panelOpacity[O],d(O),u(O)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let O of["light","dark"]){let M=s[O];l.push(`@media (prefers-color-scheme: ${O}) {
  :root:has(#redirect-screen) {
    ${cs(M,p[O],e.panelOpacity[O],d(O),u(O)).join(`
    `)}
  }
}`)}let m=O=>Object.entries(e.groupColors).map(([M,I])=>`--group-${M}: ${typeof I=="string"?I:I[O]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${m(s.defaultTheme).join(`
  `)}
}`);for(let O of["light","dark"])s[O]&&l.push(`:root[data-theme="${O}"] {
  ${m(O).join(`
  `)}
}`)}for(let O of Object.keys(e.groupColors)){let M=`.group-${O}`;l.push(`${M},
${M} a:link,
${M} a:visited,
${M} a:hover,
${M} a:focus,
${M} a:active {
  color: var(--group-${O});
}`)}l.push(...mh(e.covers??{})),c.push(...jc(t));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[O,M]of Object.entries(e.shape.corners??{})){let I=Hi.filter(ct=>M[ct]!==void 0);if(!I.length)continue;let U=I.map(ct=>`  border-${f[ct]}-radius: ${se(M[ct])} !important;`).join(`
`),Z=O==="header"||O==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${O} {
${U}${Z}
}`)}let E=Object.entries(e.positions??{});if(E.length){let O=E.map(([M,{x:I,y:U}])=>{let Z=sn(I),ct=sn(U);return`  [data-mw-move="${M}"] {
    position: absolute;
    left: calc(16px + (100% - 32px) * ${I});
    top: calc(16px + (100% - 32px) * ${U});
    transform: translate(-${Z}, -${ct});
    margin: 0;
  }`});l.push(`@media (min-width: 601px) and (min-device-width: 601px) {
${O.join(`
`)}
}`)}for(let[O,M]of Object.entries(e.avatars??{})){let I=vh(M);I.length&&l.push(`.mw-av-${O} img:not([aria-hidden="true"] img) {
${I.map(U=>`  ${U} !important;`).join(`
`)}
}`)}for(let[O,M]of Object.entries(e.typography.spotFonts??{})){let I=hc[O];I&&l.push(`${I} {
  font-family: ${Ki(M)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function Uc(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(i=>i.font)].filter(i=>!!i))].map(i=>`family=${encodeURIComponent(i).replace(/%20/g,"+")}`).join("&")}&display=swap`}var wh={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function vh(t){let e=[],o=`var(${wh[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var us=["none","botanical","celestial","deco","minimal"];function yh(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var St=t=>Number(t.toFixed(2));function he(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Zt(t,e,o,n,i){let r=o*Math.PI/180,s=t+Math.cos(r)*n,a=e+Math.sin(r)*n,l=n*.38,c=-Math.sin(r)*l,p=Math.cos(r)*l,d=(t+s)/2,u=(e+a)/2;if(!i)return`<path fill="#000" stroke="none" d="M${St(t)} ${St(e)} Q${St(d+c)} ${St(u+p)} ${St(s)} ${St(a)} Q${St(d-c)} ${St(u-p)} ${St(t)} ${St(e)}Z"/>`;let m=-Math.sin(r)*.45,f=Math.cos(r)*.45,E=(O,M,I)=>`M${St(t+O)} ${St(e+M)} Q${St(d+c*I+O)} ${St(u+p*I+M)} ${St(s)} ${St(a)} L${St(t+O)} ${St(e+M)}Z`;return`<path fill="#000" stroke="none" d="${E(m,f,1)} ${E(-m,-f,-1)}"/>`}function ds(t,e,o){return`M${St(t-o)} ${St(e)} a${o} ${o} 0 1 0 ${St(o*2)} 0 a${o} ${o} 0 1 0 ${St(-o*2)} 0Z`}function an(t,e,o,n,i,r=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let p=c%2===0?n:i,d=(s+c*180/o)*Math.PI/180;a.push(`${St(t+Math.cos(d)*p)} ${St(e+Math.sin(d)*p)}`)}let l=`M${a.join(" L")}Z`;return r>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${ds(t,e,r)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function xh(t,e){let o=e>.6,n=1+Math.round(e*3),i=t()<.5,r=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';r===1?s+=Zt(12,16,-60,9,o)+Zt(12,12,-120,9,o):s+=Zt(12,18,-35,8,o)+Zt(12,14,-145,8,o)+Zt(12,10,-90,7,o),i&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let p=1;p<=n;p++){let d=p*(70/(n+1));a+=Zt(100-d-10,10,-150-t()*20,8,o),a+=Zt(100+d+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=Zt(100,12,-90,10,o)+Zt(100,12,-45,9,o)+Zt(100,12,-135,9,o),i&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Zt(100,16,-60,12,o)+Zt(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let p=0;p<5;p++)a+=Zt(100,12,-90+p*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${ds(100,12,3)} ${ds(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Zt(6,30,-20,9,o)+Zt(18,8,70,9,o),e>.4&&(c+=Zt(9,18,-45,8,o)+Zt(30,6,30,8,o)),{divider:he(200,24,a),mark:he(24,24,s),corner:he(48,48,c)}}function kh(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,i=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+an(19,6,4,2.6,.9):an(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),r=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<r;c++){let p=14+c*(62/r);s+=an(p,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=an(200-p,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':an(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let p=c/l,d=(1-p)*(1-p)*4+2*(1-p)*p*6+p*p*40,u=(1-p)*(1-p)*40+2*(1-p)*p*6+p*p*4;a+=an(d,u,4,c%2?2:3.2,.9)}return{divider:he(200,24,s),mark:he(24,24,i),corner:he(48,48,a)}}function Ch(t,e){let o=3+Math.round(e*4),n=t()<.6,i=(p,d,u)=>{let f="";for(let E=0;E<o;E++){let O=Math.PI-E*Math.PI/o-(E===0?0:.035),M=Math.PI-(E+1)*Math.PI/o+(E===o-1?0:.07/2);f+=`M${St(p)} ${St(d)} L${St(p+Math.cos(O)*u)} ${St(d-Math.sin(O)*u)} A${u} ${u} 0 0 1 ${St(p+Math.cos(M)*u)} ${St(d-Math.sin(M)*u)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},r=(p,d,u)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${p} ${d-u} L${p+u} ${d} L${p} ${d+u} L${p-u} ${d}Z M${p} ${d-u/2} L${p+u/2} ${d} L${p} ${d+u/2} L${p-u/2} ${d}Z M${p} ${d-u/5} L${p+u/5} ${d} L${p} ${d+u/5} L${p-u/5} ${d}Z"/>`,s=n?i(12,20,10):r(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?i(100,18,10):r(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let p=0;p<l;p++){let d=4+p*6;c+=`<path stroke-width="1.2" d="M${d} 44 V${d} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:he(200,24,a),mark:he(24,24,s),corner:he(48,48,c)}}function Sh(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,i=n(12,12,4),r='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(r+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(r+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:he(200,24,r),mark:he(24,24,i),corner:he(48,48,s)}}function qc(t){let e=t.family;if(!us.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=yh(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),i=e==="botanical"?xh(o,n):e==="celestial"?kh(o,n):e==="deco"?Ch(o,n):Sh(o,n);return{...i,corner:Lh(i.corner)}}function Lh(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${St(Number(o)*1.9)}"`)}var Eh=["forums","posts","profile","topics","members","stats"];function Wn(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=$h(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Eh]:[]}}function Gc(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function $h(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var Ah=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Yc(t,e){return Ah.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function Zi(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function Mh(t,e,o){let n=e.modifiers??{};for(let r of Object.keys(o))if(!(r in n))throw new Error(`${e.id} has no option "${r}"`);let i=e.bodyClass?[e.bodyClass]:[];for(let[r,s]of Object.entries(n)){let a=o[r]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${r}" must be one of ${s.values.join(", ")}, not ${String(a)}`);i.push(`mw-${t.toLowerCase()}-${r}-${String(a)}`)}return i}function Xc(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var Th=["above","under","left","right","footer"];function Kc(t){let e=Object.fromEntries(Th.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,i,r)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(r)||(e[`zone-${i}`]+=r),"")),...e}}function Rh(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Zc(t,e,o){let n=[],i=Wt.flatMap(M=>Mh(M,e[M].manifest,t.parts[M].modifiers));for(let M of Wt)i.push(`mw-part-${M}-${t.parts[M].part.split(".").pop()}`);let r=t.tokens.forumImages,s=r.style==="auto"?e.index.manifest.forumImageDefault??"banner":r.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=r.place==="auto"||!r.place?e.index.manifest.forumImagePlace??"auto":r.place,c=l==="left"||l==="right"||l==="alternate",p=r.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:r.shape;i.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${p}`,`mw-forumimg-focus-${r.focus}`,`mw-forumimg-place-${l}`);let d=t.tokens.ornament,u=qc(d);u&&i.push(`mw-ornament-${d.family}`,...Gc(Wn(d)));for(let[M,I]of Object.entries(u??{})){let U=Yc(M,I);U&&n.push({check:"ornament",message:U})}let m=u?`:root {
  --orn-divider: ${Zi(u.divider)};
  --orn-mark: ${Zi(u.mark)};
  --orn-corner: ${Zi(u.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,f=t.tokens.themes,E={"theme-init":o.themeInit.trim(),"fonts-href":Uc(t),"body-class":i.join(" "),"theme-toggle":f.light&&f.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Mo(o.baseJs,t,{"default-theme":f.defaultTheme,"toggle-config":Rh(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Wc(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,m+o.css.ornament,...Wt.map(M=>e[M].css)].join(`
`),bodyClasses:i,raw:E,issues:n}}var Un=t=>typeof t=="string"?t:t.kind,ke=(t,e,o,n)=>{let i=Math.round(Number(t));return Number.isFinite(i)?Math.max(e,Math.min(o,i)):n},Jc=t=>Tc.includes(t)?t:void 0;function hs(t,e){if(!t)return null;let o=ke(t.c,1,e,0);if(!o)return null;let n={c:o,w:ke(t.w,1,e-o+1,1),r:ke(t.r,1,ye,1),h:ke(t.h,1,ye,1)},i=Jc(t.x),r=Jc(t.y);return i&&(n.x=i),r&&(n.y=r),n}var qn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h;var ps=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0),Qc=(t,e)=>t.r-e.r||t.c-e.c;function Oh(t,e){return{cols:ke(e?.cols??t.cols,1,Gi,t.cols),minRows:ke(e?.rows??t.rows??1,1,ye,1),fill:!!t.fill,gapX:ke(e?.gapX??t.gapX??12,0,rn,12),gapY:ke(e?.gapY??t.gapY??8,0,rn,8),rowMin:ke(e?.rowMin??t.rowMin??0,0,Yi,0)}}function Ue(t,e,o){let n=Oh(t,o),i=[],r=[];e.forEach((a,l)=>{let c=o?.cells?.[l],p=hs(c!==void 0?c:t.place[Un(a)],n.cols);p&&!i.some(d=>qn(d.cell,p))?i.push({entry:a,index:l,cell:p}):r.push({entry:a,index:l})});for(let a of r){let l=ps(i.map(c=>c.cell))+1;l>ye||i.push({...a,cell:{c:1,w:n.cols,r:l,h:1}})}i.sort((a,l)=>Qc(a.cell,l.cell));let s=(o?.held??[]).slice(0,Ao);return{cols:n.cols,rows:Math.max(n.minRows,ps(i.map(a=>a.cell))),fill:n.fill,gapX:n.gapX,gapY:n.gapY,rowMin:n.rowMin,items:i,held:s}}function td(t,e){let o=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}"${e?` data-mw-grid="${e}"`:""} style="${o}">`}function ed(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}function ln(t,e,o){let n=Ue(t,e,o);return{list:n.items.map(i=>i.entry),cells:n.items.map(i=>i.cell),held:n.held.slice()}}function od(t,e,o,n){for(let i=t.list.length-1;i>=0;i--){if(!qn(t.cells[i],e))continue;let[r]=t.list.splice(i,1);t.cells.splice(i,1),t.held.push({entry:r,...o&&!qn(o,e)?{spot:o,by:n}:{}})}}function nd(t,e,o){t.list.push(e),t.cells.push(o);let n=t.list.map((i,r)=>({e:i,c:t.cells[r]})).sort((i,r)=>Qc(i.c,r.c));t.list=n.map(i=>i.e),t.cells=n.map(i=>i.c)}function cn(t,e,o,n){let i={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},r=hs(o,n);if(!r||!i.list[e])return t;let[s]=i.list.splice(e,1),[a]=i.cells.splice(e,1);return od(i,r,a,Un(s)),nd(i,s,{...r,...a.x&&!o.x?{x:a.x}:{},...a.y&&!o.y?{y:a.y}:{}}),i}function dn(t,e,o,n){let i={list:t.list.slice(),cells:t.cells.slice(),held:t.held.slice()},r=hs(o,n);return!r||i.list.length>=Ao?t:(od(i,r,void 0,Un(e)),nd(i,e,r),i)}function un(t,e,o,n){let i=t.held[e];if(!i)return t;let r={...t,held:t.held.filter((s,a)=>a!==e)};return dn(r,i.entry,o,n)}function id(t,e){return{list:t.list.filter((o,n)=>n!==e),cells:t.cells.filter((o,n)=>n!==e),held:t.held.slice()}}function Ji(t,e){return{...t,held:t.held.filter((o,n)=>n!==e)}}function Gn(t,e,o,n,i){let r=t.cells[e];if(!r)return t;let s=t.cells.filter((d,u)=>u!==e),a=ke(o,1,i-r.c+1,r.w),l=ke(n,1,ye-r.r+1,r.h),c=(d,u)=>!s.some(m=>qn(m,{...r,w:d,h:u}));for(;a>1&&!c(a,Math.min(l,r.h));)a--;for(;l>1&&!c(a,l);)l--;if(!c(a,l))return t;let p=t.cells.slice();return p[e]={c:r.c,w:a,r:r.r,h:l},{...t,cells:p}}function ms(t,e,o,n){let i=t.cells[e];if(!i)return t;let r=t.cells.slice(),s={c:i.c,w:i.w,r:i.r,h:i.h};return o&&(s.x=o),n&&(s.y=n),r[e]=s,{...t,cells:r}}function rd(t,e,o){if(e===o)return t;let n=[],i=[],r=[];t.list.forEach((a,l)=>{let c=t.cells[l],p=Math.min(o,Math.max(1,Math.round((c.c-1)*o/e)+1)),d=Math.max(1,Math.min(o-p+1,Math.round(c.w*o/e))),u={...c,c:p,w:d};n.some(m=>qn(m,u))?r.push(a):(n.push(u),i.push(a))});let s={list:i,cells:n,held:t.held.slice()};for(let a of r)s=dn(s,a,{c:1,w:o,r:ps(s.cells)+1,h:1},o);return s}function _e(t,e,o,n){(t.slots??={})[e]=o.list.slice();let i=t.grid?.[e]??{},r={};for(let a of["cols","rows","gapX","gapY","rowMin"]){let l=n&&a in n?n[a]:i[a];l!==void 0&&(r[a]=l)}r.cells=o.cells.map(a=>({...a})),o.held.length&&(r.held=o.held.map(a=>({...a}))),(t.grid??={})[e]=r,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let s=t.pieces?.[e];if(s)for(let a of Object.keys(s))o.list.includes(a)||delete s[a];s&&!Object.keys(s).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function sd(t,e,o){let n=s=>JSON.stringify(s),i=t.map((s,a)=>({k:n(s),kind:Un(s),cell:e[a]??null,used:!1})),r=o.map(s=>{let a=i.find(l=>!l.used&&l.k===n(s));if(a)return a.used=!0,a.cell});return o.forEach((s,a)=>{if(r[a]!==void 0)return;let l=i[a];l&&!l.used&&l.kind===Un(s)?(l.used=!0,r[a]=l.cell):r[a]=null}),r}var ad=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`);function ze(t,e){let o=[],n=0;return t.forEach((i,r)=>{let s=e?.row?.[r];for(r>0&&(s===void 0||s>n)&&(n+=1);o.length<=n;)o.push({items:[]});let a=e?.nudge?.[String(r)];o[n].items.push({entry:i,...a&&(a[0]||a[1])?{nudge:[Qi(a[0]),Qi(a[1])]}:{}})}),o.forEach((i,r)=>{let s=e?.align?.[String(r)];s&&Object.hasOwn(Vn,s)&&(i.align=s)}),o.filter(i=>i.items.length)}var Qi=t=>Math.max(-Kt,Math.min(Kt,Math.round(Number(t)||0)));function _h(t){let e=[],o=[],n={},i={};t.filter(a=>a.items.length).forEach((a,l)=>{a.align&&(n[String(l)]=a.align);for(let c of a.items)c.nudge&&(c.nudge[0]||c.nudge[1])&&(i[String(e.length)]=[Qi(c.nudge[0]),Qi(c.nudge[1])]),e.push(c.entry),o.push(l)});let s={...o.every((a,l)=>a===l)?{}:{row:o},...Object.keys(n).length?{align:n}:{},...Object.keys(i).length?{nudge:i}:{}};return Object.keys(s).length?{list:e,layout:s}:{list:e}}function Oo(t,e,o,n){let i=t.map(a=>({...a,items:a.items.slice()})),r=i[e];if(!r||!r.items[o])return i;if(n==="left"||n==="right"){let a=n==="left"?o-1:o+1;return a<0||a>=r.items.length||([r.items[o],r.items[a]]=[r.items[a],r.items[o]]),i}let[s]=r.items.splice(o,1);if(r.items.length)i.splice(n==="up"?e:e+1,0,{items:[s]});else{let a=n==="up"?e-1:e+1;if(a<0||a>=i.length)return r.items.push(s),i;n==="up"?i[a].items.push(s):i[a].items.unshift(s),i.splice(e,1)}return i.filter(a=>a.items.length)}function gs(t,e,o,n,i,r){if(e===n&&o===i)return t;let s=t.map(p=>({...p,items:p.items.slice()})),a=s[n]?.items[i],[l]=s[e]?.items.splice(o,1)??[];if(!l||!a)return t;let c=s.findIndex(p=>p.items.includes(a));if(r==="above"||r==="below")s.splice(r==="above"?c:c+1,0,{items:[l]});else{let p=s[c].items.indexOf(a);s[c].items.splice(r==="before"?p:p+1,0,l)}return s.filter(p=>p.items.length)}function Ro(t,e,o,n){let{list:i,layout:r}=_h(o),s=t.grid?.[e];if(s){s.cells=sd(t.slots?.[e]??n.slice(),s.cells??[],i),(t.slots??={})[e]=i,delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;return}i.length===n.length&&i.every((c,p)=>c===n[p])?delete t.slots?.[e]:(t.slots??={})[e]=i,t.slots&&!Object.keys(t.slots).length&&delete t.slots,r?(t.layout??={})[e]=r:delete t.layout?.[e],t.layout&&!Object.keys(t.layout).length&&delete t.layout;let l=t.pieces?.[e];if(l)for(let c of Object.keys(l))i.includes(c)||delete l[c];l&&!Object.keys(l).length&&delete t.pieces[e],t.pieces&&!Object.keys(t.pieces).length&&delete t.pieces}function Yn(t,e,o,n,i,r,s){e!==i&&bs(t,e,o,n,t,i,r,s)}function bs(t,e,o,n,i,r,s,a){let l=ze(t.slots?.[e]??o,t.layout?.[e]),c=pn(l,n);if(!c)return;let p=ze(i.slots?.[r]??s,i.layout?.[r]),d=a?pn(p,a.index):null;if(a&&!d)return;let[u]=l[c[0]].items.splice(c[1],1),m={entry:u.entry};d?a.where==="above"||a.where==="below"?p.splice(a.where==="above"?d[0]:d[0]+1,0,{items:[m]}):p[d[0]].items.splice(a.where==="before"?d[1]:d[1]+1,0,m):p.push({items:[m]}),Ro(t,e,l.filter(f=>f.items.length),o),Ro(i,r,p,s)}function pn(t,e){let o=0;for(let n=0;n<t.length;n++)for(let i=0;i<t[n].items.length;i++)if(o++===e)return[n,i];return null}function fs(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function ld(t,e,o,n){if(n&&!e.some(s=>s.items.length))return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=0,r=e.map(s=>{let a=s.items.map(l=>{let c=o(l.entry);return l.nudge&&(c=fs(c,`data-mw-nudge style="--mw-nx:${l.nudge[0]}px;--mw-ny:${l.nudge[1]}px"`)),n&&(c=fs(c,`data-mw-piece="${n}.${i}" data-mw-kind="${typeof l.entry=="string"?l.entry:l.entry.kind}"`)),i++,c});return a.length>1||s.align?`<div class="mw-row mw-row-${s.align??"start"}">${a.join(`
`)}</div>`:a[0]});return ad(t,r)}function cd(t,e,o,n,i){let r=Ue(t.grid,e,o);if(!r.items.length&&!i)return"";let s=r.items.map(a=>{let{attrs:l,style:c}=ed(a.cell),p=zh(n(a.entry),l,c);return i&&(p=fs(p,`data-mw-piece="${i}.${a.index}" data-mw-kind="${typeof a.entry=="string"?a.entry:a.entry.kind}"`)),p});return ad(t,[`${td(r,i)}
${s.join(`
`)}
</div>`])}function zh(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let i=/\sstyle="([^"]*)"/.exec(n[2]),r=i?n[2].replace(i[0],""):n[2],s=i?`${o};${i[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${r}${n[3]}>`+t.slice(n.index+n[0].length)}var dd=/\{\{label:(\w+)\|([^}]*)\}\}/g,Ph=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Fh(t){return[...t.matchAll(dd)].map(e=>({role:e[1],label:e[2]}))}function ud(t,e,o){let n=new Set(e.map(i=>i.role));for(let i of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(i))throw new Error(`${t} has no fact "${i}"`);for(let i of Object.values(o.labels??{}))if(!nn(i))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(i=>o.hide?.includes(i.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function Ih(t,e){let o=new Set(e?.hide??[]);return t.replace(Ph,(n,i)=>o.has(i)&&n.includes(`{{label:${i}|`)?"":n).replace(dd,(n,i,r)=>e?.labels?.[i]!==void 0?no(e.labels[i]):r)}function Bh(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,i,r)=>o.has(i)?"":r).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,i,r)=>e?.labels?.[i]!==void 0?no(e.labels[i]):r)}function pd(t,e,o){for(let[n,i]of Object.entries(e.pieces??{}))for(let r of Object.keys(i))if(!o[n]?.includes(r))throw new Error(`${t.id} slot "${n}" has no "${r}" piece to set`);return(n,i)=>e.pieces?.[n]?.[i]}var qe=t=>typeof t=="string"?t:t.kind,Dh=t=>oo.includes(t),Nh={fact:"fact",link:"link"},hd=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function ws(t,e){let o=qe(e);return hd(e)?Nh[o]:t.blocks[o]}var Hh=t=>hd(t)?`${qe(t)}-styled`:qe(t);function Vh(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!qi(t.text))throw new Error("Bad words for a text piece");return}if(!nn(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=on))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!Wi(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?Nn:Hn;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function md(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,i,r)=>{let s=i??r;if(e.kind==="text"){if(s==="text")return no(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return no(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return no(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var jh=/\{\{slot:([\w-]+)\}\}/g;function tr(t,e){vs(t,e);let o=t.slots??{},n=e.slots??{};for(let r of[...Object.keys(n),...Object.keys(e.layout??{})])if(!(r in o))throw new Error(`${t.id} has no slot "${r}"`);let i={};for(let[r,s]of Object.entries(o)){let a=n[r]??s.default;if(a.length>Ao)throw new Error(`${t.id} slot "${r}" holds more than ${Ao} pieces`);let l=new Set;for(let c of a){let p=qe(c);if(!(p in pe))throw new Error(`Unknown piece "${p}"`);if(!s.blocks[p])throw new Error(`${t.id} slot "${r}" cannot hold "${p}"`);if(Dh(p)){Vh(c);continue}if(typeof c!="string")throw new Error(`"${p}" takes no settings`);if(l.has(p))throw new Error(`${t.id} slot "${r}" holds "${p}" twice`);l.add(p)}i[r]=a}return i}function vs(t,e){for(let[o,n]of Object.entries(t.slots??{})){let i=Object.keys(n.from??{});if(i.some(r=>e.slots?.[r]||e.layout?.[r]||e.grid?.[r]||e.pieces?.[r])){if(i.some(r=>e.slots?.[r])){let r=[];for(let a of i)for(let l of e.slots?.[a]??n.from[a])(typeof l!="string"||!r.includes(l))&&r.push(l);let s=new Set(i.flatMap(a=>n.from[a]));n.default.forEach((a,l)=>{!s.has(a)&&!r.includes(a)&&r.splice(Math.min(l,r.length),0,a)}),(e.slots??={})[o]=r.slice(0,Ao)}for(let r of i)e.pieces?.[r]&&(e.pieces[o]={...e.pieces[r],...e.pieces[o]??{}}),delete e.slots?.[r],delete e.layout?.[r],delete e.grid?.[r],delete e.pieces?.[r];for(let r of["slots","layout","grid","pieces"])e[r]&&!Object.keys(e[r]).length&&delete e[r]}}}function Wh(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function fd(t,e,o,n,i,r=!1){let s=tr(o,n),a=pd(o,n,s),l=t,c=new Set;for(;/\{\{slot:/.test(l);)if(l=l.replace(jh,(d,u)=>{if(c.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return c.add(u),p(u)}),c.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return l;function p(d){let u=Wh(o,d,e);return(u.grid?(m,f)=>cd(u,s[d],n.grid?.[d],m,f):(m,f)=>ld(u,ze(s[d],n.layout?.[d]),m,f))(m=>{let f=i(ws(u,m));if(typeof m!="string")return md(f,m,O=>`<!-- |field_${O}| -->`);let E=a(d,m);return E&&ud(`${o.id} slot "${d}" ${m}`,Fh(f),E),Ih(f,E)},r?`${o.section}.${d}`:void 0)}}function gd(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let i=tr(e,o),r=pd(e,o,i);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(s,a,l)=>{let c=new Map;for(let f of l.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))c.set(f[1],f[2]);let p=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(l)?.[1],d=p?JSON.parse(p):{},u=i[a];if(!u)throw new Error(`${e.id} has no slot "${a}"`);let m=e.slots[a];return(m.grid?(f,E)=>cd(m,u,o.grid?.[a],f,E):(f,E)=>ld(m,ze(u,o.layout?.[a]),f,E))(f=>{let E=c.get(Hh(f))??"";if(typeof f!="string")return md(E,f,M=>d[M]??"");let O=r(a,f);return O&&ud(`${e.id} slot "${a}" ${f}`,[...E.matchAll(/<mw-f k="(\w+)">/g)].map(M=>({role:M[1],label:""})),O),Bh(E,O)},n?`${e.section}.${a}`:void 0)})}function bd(t,e,o,n){if(!t.slots)return e;let i=tr(t,o),r=new Set;for(let[a,l]of Object.entries(i))for(let c of l)r.add(ws(t.slots[a],c));let s=[...r].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function wd(t,e,o){let n={...t.fields};if(!t.slots)return n;let i=tr(t,e);for(let[r,s]of Object.entries(i))for(let a of s){let l=typeof a=="string"?e.pieces?.[r]?.[a]:void 0;for(let[c,p]of Object.entries(o(ws(t.slots[r],a))??{}))l?.hide?.includes(c)||(n[c]=l?.labels?.[c]?{...p,label:l.labels[c]}:p);typeof a!="string"&&a.kind==="fact"&&(n[`field_${a.field}`]={label:`${a.label} (field ${a.field})`,kind:"text"})}return n}function vd(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var yd=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function xd(t){let e=$o[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function Uh(t,e){let o=$o[t],n=yd(e?.words?.trim()||o.label),i=e?.emoji?.trim(),r=e&&i&&ji(i)?e.show:"words";if(r==="words"&&n===o.label)return xd(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",r==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=r==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${yd(i)}</span>`,c=r==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:r==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function kd(t,e){if(!e)return t;for(let o of Vi){let n=Uh(o,e[o]),i=xd(o);n!==i&&(t=qh(t,i,n))}return t}function qh(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var Gh=new Set(["area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"]);function ro(t,e,o){let n=t.indexOf(o,e);return n<0?t.length:n+o.length}function Xn(t,e){let o=e+1;for(;o<t.length;){let n=t[o];if(t.startsWith("<!--",o))o=ro(t,o+4,"-->");else if(t.startsWith("{{",o))o=ro(t,o+2,"}}");else if(n==='"'||n==="'"){let i=o+1;for(;i<t.length&&t[i]!==n;)i=t.startsWith("<!--",i)?ro(t,i+4,"-->"):i+1;o=i+1}else{if(n===">")return o;o++}}return t.length-1}var Yh=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function Sd(t,e){return e==="all"?t:t.replace(Yh,(o,n)=>e.has(n)?o:"")}function Cd(t,e){let o=/^<([a-zA-Z][\w:-]*)/.exec(t.slice(e,e+80))[1].toLowerCase(),n=Xn(t,e);if(Gh.has(o)||t[n-1]==="/")return n+1;let i=1,r=n+1;for(;r<t.length;)if(t.startsWith("<!--",r))r=ro(t,r+4,"-->");else if(t.startsWith("{{",r))r=ro(t,r+2,"}}");else if(t[r]==="<"){let s=/^<(\/?)([a-zA-Z][\w:-]*)/.exec(t.slice(r,r+80));if(!s||s[2].toLowerCase()!==o){r=s&&!s[1]?Xn(t,r)+1:r+1;continue}if(s[1]){i-=1;let a=ro(t,r,">");if(i===0)return a;r=a}else{let a=Xn(t,r);t[a-1]!=="/"&&(i+=1),r=a+1}}else r++;return t.length}function Ld(t,e){let o=t;for(let[n,i]of Object.entries(e)){if(!i.length)continue;let r=`data-mw-el="${n}"`,s=0;for(;;){let a=o.indexOf(r,s);if(a<0)break;let l=o.lastIndexOf("<",a);for(;l>0&&!/^<[a-zA-Z]/.test(o.slice(l,l+2));)l=o.lastIndexOf("<",l-1);let c=Xn(o,l),p=Cd(o,l),d=[],u=c+1,m=o.lastIndexOf("</",p-1);for(;u<m;)if(o.startsWith("<!--",u))u=ro(o,u+4,"-->");else if(o.startsWith("{{",u))u=ro(o,u+2,"}}");else if(/^<[a-zA-Z]/.test(o.slice(u,u+2))){let M=Cd(o,u),I=o.slice(u,Xn(o,u)+1),U=new RegExp(`data-mw-el="${n.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&")}\\.(\\d+)"`).exec(I);U&&d.push({start:u,end:M,n:Number(U[1])}),u=M}else u++;let f=M=>{let I=i.indexOf(M);return I<0?i.length+M:I},E=[...d].sort((M,I)=>f(M.n)-f(I.n)),O=o.slice(0,d[0]?.start??p);d.length>1&&(d.forEach((M,I)=>{O+=o.slice(E[I].start,E[I].end),O+=o.slice(M.end,d[I+1]?.start??M.end)}),O+=o.slice(d[d.length-1].end),o=O),s=a+r.length}}return o}function Ed(t,e,o,n={}){let i={};for(let m of Wt){let f=t.parts[m].part,E=e.parts[f];if(!E)throw new Error(`Preview data for ${f} is not loaded`);if(E.manifest.section!==m)throw new Error(`${f} is a ${E.manifest.section} part, not ${m}`);i[m]=E}let r=Object.fromEntries(Wt.map(m=>{let f=i[m];return[m,{manifest:f.manifest,css:bd(f.manifest,f.css,t.parts[m],E=>f.blocks[E]?.css??"")}]})),s=Zc(t,r,{...e.base,wrapper:""}),a=m=>i[m].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=m=>{let f=Wt.find(I=>i[I].manifest.slot===m),E=f?a(f):void 0,O=E?.wrapper;if(!f||!O)return"";let M=i[f];return Mo(fd(O,"wrapper",M.manifest,t.parts[f],I=>E.blocks?.[I]??M.blocks[I]?.html??"",n.markPieces),t,l)},p=Wt.map(m=>{let f=a(m)?.crumbs;return f?Mo(f,t,l):""}).join(""),d=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(m,f,E)=>{let O=a(f),M=O?.regions[Number(E)];if(M===void 0)throw new Error(`${i[f].manifest.id} has no region ${E} on the ${o} page`);let I=f;return Mo(gd(M,i[I].manifest,t.parts[I],n.markPieces),t,O.values)}),u=Mo(e.page.shell,t,{...s.raw,...l,"core-BOARD":d,...Kc(c("header")),...Xc(t,i.navigation.manifest,c("navigation")),crumbs:p,"license-comment":""});return u=Sd(Ld(u,Vc(t)),n.inspect?"all":Hc(t)),u=kd(u,t.tokens.buttons),n.theme&&(u=u.replace("<html",`<html data-theme="${n.theme}"`)),{html:u,issues:s.issues}}var $d="A-Za-z0-9_-",ys=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,er=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function Ad(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function Md(t,e=Math.random){let o=new Set;for(let u of t.matchAll(ys))for(let m of u[3].split(/\s+/))m&&o.add(m);let n=new Set,i=[];for(let u of t.matchAll(er)){Ad(u[2],m=>(n.add(m),m));for(let m of u[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))i.push(m[1])}let r=t.replace(er,"").replace(ys," "),s=u=>new RegExp(`(^|[^${$d}])${u.replace(/[-]/g,"\\-")}($|[^${$d}])`).test(r),a={},l=new Map,c=new Set([...o,...n]);for(let u of o){if(!n.has(u)||/^\d/.test(u)||i.some(f=>u.includes(f))||s(u))continue;let m;do m="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(m));c.add(m),l.set(u,m),a[m]=u}let p=u=>l.get(u)??u;return{html:t.replace(ys,(u,m,f,E)=>`${m}${f}${E.split(/(\s+)/).map(p).join("")}${f}`).replace(er,(u,m,f,E)=>m+Ad(f,p)+E),map:a}}function Td(t){return t.replace(er,(e,o,n,i)=>{let r=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+r.replace(/\n\s*\n+/g,`
`).trim()+i})}function or(t){return t.split(/[:(]/)[0].trim()}var xs=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function Xh(t,e,o){let n=xs(o);if(!n.length)return 0;let i=[xs(or(e)),xs(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],r=0;for(let s of i){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;r=Math.max(r,a/Math.max(s.length,n.length))}return r}function Rd(t,e,o={}){let n={},i=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,i.add(a));let r=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=Xh(s,a.label,l.name);c>=.5&&r.push({role:s,id:l.id,s:c})}r.sort((s,a)=>a.s-s.s);for(let s of r)s.role in n||i.has(s.id)||(n[s.role]=s.id,i.add(s.id));return n}function Od(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var Kh={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function _d(t,e){return Object.entries(t).map(([o,n])=>{let i=o.match(/^field_(\d+)$/),r=i?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=i||s<0?"":n.label.slice(s+1).trim();return{role:o,name:r,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:Kh[n.kind],field:i?Number(i[1]):e[o]??null}})}var Kn=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function zd(t,e){let o=e.filter(r=>r.field!==null),n=e.filter(r=>r.field===null),i=r=>`<li><h3>${Kn(r.name)}${r.field!==null?` <span class="num">field ${r.field}</span>`:""}</h3>${r.about?`<p>${Kn(r.about)}</p>`:""}<p class="kind">${Kn(r.answer)}</p></li>`;return`<!doctype html>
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
`}var me=4.5,Pd=12,ks=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function Jn(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:Ye(o.background,o.panel??o.surface,n.panel),card:Ye(o.background,o.card??o.surfaceAlt,n.card)}}function Fd(t){let e=[];for(let o of["light","dark"]){let n=Jn(t,o);if(!n)continue;for(let[r,s]of ks){let a=Ht(n[r],n[s]);a<me&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${r} on ${s} is ${a.toFixed(2)}:1, needs ${me}:1`})}let i=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(i){let r=xe(i);r.forEach((s,a)=>{let l=a===0?"start":a===r.length-1?"end":`color ${a+1}`,c=Ht(n.text,s.color);c<me&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${me}:1`.replace("  "," ")})})}for(let[r,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=Ht(a,n[l]);c<me&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${r} color on ${l} is ${c.toFixed(2)}:1, needs ${me}:1`})}}for(let r of t.tokens.prefixes){let s=Ht(r.color,n.surface);s<me&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${r.label}" on surface is ${s.toFixed(2)}:1, needs ${me}:1`})}}return e.push(...Zh(t)),e}function Zn(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=Jn(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??Ye(n.border,n.text,.5):n[e]??null}function Cs(t,e,o,n){let i=t.tokens.elements?.[e];if(!i||i.hide||!t.tokens.themes[o]||!i.color&&!i.background&&!i.gradient)return null;let r=i.color?Zn(t,i.color,o):n?.color||Jn(t,o).text,s=i.gradient?xe(i.gradient).map(l=>l.color):i.background?[Zn(t,i.background,o)]:[],a=s.length&&s.every(Boolean)?s:n?.behind?[n.behind]:[];return!r||!a.length?null:{ratio:Math.min(...a.map(l=>Ht(r,l))),fg:r,bgs:a}}function Zh(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let i=Cs(t,n,o);i&&i.ratio<me&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${i.ratio.toFixed(2)}:1, needs ${me}:1`})}return e}function Jh(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function Id(t){let e=Jh(t);return e+1e-9<Pd?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${Pd}px`}]:[]}var Dd=/^#[0-9a-f]{6}$/,Qh=t=>Dd.test(t);function nr(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),Dd.test(e)?e:null}function Bd(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,i=(e&255)/255,r=Math.max(o,n,i),s=r-Math.min(o,n,i),a=0;return s&&(r===o?a=(n-i)/s%6:r===n?a=(i-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:r?s/r:0,v:r}}function ir(t,e,o){let n=i=>{let r=(i+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(r,4-r,1)))*255)};return`#${[n(5),n(3),n(1)].map(i=>i.toString(16).padStart(2,"0")).join("")}`}function tm(t,e=7){let o=Vo(t);return Array.from({length:e},(n,i)=>di({...o,l:92-77*i/(e-1)}))}function em(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&Qh(o)).slice(0,12):[]}catch{return[]}}var Ut=(t,e={},o)=>{let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n},rr=null;function _o(t){let e=nr(t.value)??"#000000",o=Bd(e),n=Ut("div",{class:"cp"}),i=Ut("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),r=Ut("span",{class:"cp-chip","aria-hidden":"true"}),s=Ut("span",{class:"cp-code"});i.append(r,s);let a=Ut("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(i,a);let l=Ut("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Ut("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let p=Ut("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),d=Ut("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),u=Ut("div",{class:"cp-tools"});u.append(d);let m=window.EyeDropper;if(m){let X=Ut("button",{type:"button",class:"cp-small"},"Pick from screen");X.addEventListener("click",()=>{new m().open().then(J=>{let Q=nr(J.sRGBHex);Q&&Z(Q)}).catch(()=>{})}),u.append(X)}let f=Ut("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),E=Ut("div",{class:"cp-reuse"}),O=Ut("p",{class:"cp-contrast","aria-live":"polite"}),M=Ut("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,p,u,Ut("p",{class:"cp-head"},"Lighter and darker"),f,E,O,M);let I=(X,J)=>{let Q=Ut("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${J} ${X}`,"aria-label":`${J} ${X}`});return Q.style.background=X,X===e&&Q.setAttribute("aria-current","true"),Q.addEventListener("click",()=>Z(X)),Q};function U(X=!1){r.style.background=e,s.textContent=e,i.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${ir(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),X||(p.value=String(Math.round(o.h))),document.activeElement!==d&&(d.value=e),f.replaceChildren(...tm(e).map((Q,Yt)=>I(Q,Yt<3?"Lighter":Yt>3?"Darker":"Middle")));let J=t.against?.();if(J){let Q=Ht(e,J.hex);O.textContent=`Against ${J.label}: ${Q.toFixed(1)} to 1. ${Q>=4.5?"Easy to read.":Q>=3?"Fine for big text only.":"Hard to read."}`,O.className=`cp-contrast ${Q>=4.5?"cp-ok":"cp-low"}`}else O.textContent=""}function Z(X,J){e=X,o=J??Bd(X),U(!!J),t.onInput(e)}function ct(){E.replaceChildren();let X=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",em().map(J=>({label:"Mood color",hex:J}))]];for(let[J,Q]of X){let Yt=new Set,Xt=Q.flatMap(Dt=>{let Nt=nr(Dt.hex);return!Nt||Yt.has(Nt)?[]:(Yt.add(Nt),[{label:Dt.label,hex:Nt}])});if(!Xt.length)continue;let Qt=Ut("div",{class:"cp-swatches",role:"list","aria-label":J});Qt.append(...Xt.map(Dt=>I(Dt.hex,Dt.label))),E.append(Ut("p",{class:"cp-head"},J),Qt)}}let mt=X=>{let J=l.getBoundingClientRect(),Q=Math.min(1,Math.max(0,(X.clientX-J.left)/J.width)),Yt=1-Math.min(1,Math.max(0,(X.clientY-J.top)/J.height)),Xt={h:o.h,s:Q,v:Yt};Z(ir(Xt.h,Q,Yt),Xt)};l.addEventListener("pointerdown",X=>{l.setPointerCapture(X.pointerId),mt(X)}),l.addEventListener("pointermove",X=>{l.hasPointerCapture(X.pointerId)&&mt(X)}),l.addEventListener("keydown",X=>{let J=X.shiftKey?.1:.02,Q={...o};if(X.key==="ArrowLeft")Q.s=Math.max(0,Q.s-J);else if(X.key==="ArrowRight")Q.s=Math.min(1,Q.s+J);else if(X.key==="ArrowUp")Q.v=Math.min(1,Q.v+J);else if(X.key==="ArrowDown")Q.v=Math.max(0,Q.v-J);else return;X.preventDefault(),Z(ir(Q.h,Q.s,Q.v),Q)}),p.addEventListener("input",()=>{let X={...o,h:Number(p.value)};Z(ir(X.h,X.s,X.v),X)}),d.addEventListener("input",()=>{let X=nr(d.value);d.setAttribute("aria-invalid",X?"false":"true"),X&&X!==e&&Z(X)}),d.addEventListener("blur",()=>{d.value=e,d.setAttribute("aria-invalid","false")});let Mt=()=>{a.hidden=!0,i.setAttribute("aria-expanded","false"),rr===Mt&&(rr=null)};return i.addEventListener("click",()=>{if(!a.hidden)return Mt();rr?.(),rr=Mt,ct(),U(),a.hidden=!1,i.setAttribute("aria-expanded","true"),t.onOpen?.()}),M.addEventListener("click",()=>{Mt(),i.focus()}),a.addEventListener("keydown",X=>{X.key==="Escape"&&(Mt(),i.focus())}),U(),n}var zo=(t,e,o)=>Math.max(e,Math.min(o,t));function Po(t,e,o){let n=Vo(t);return di({l:e(n.l),a:n.a*o,b:n.b*o})}function Nd(t,e){let o=e==="dark",n=o?.8:.6,i=Vo(t.background).l,r=o?zo(100-i,6,16):zo(100-i,92,97),s=p=>Math.abs(Vo(p).l-i),a={...t};a.background=Po(t.background,()=>r,n);for(let p of["surface","panel"]){let d=t[p];d&&(a[p]=Po(d,()=>o?zo(r+s(d)*1.2,r,26):zo(r+s(d)*1.2,r,100),n))}for(let p of["surfaceAlt","card"]){let d=t[p];d&&(a[p]=Po(d,()=>o?zo(r+s(d)*1.2,r+3,30):zo(r-s(d)*.4,82,r-3),n))}let l=(p,d)=>u=>zo(100-u,p,d);a.border=Po(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Po(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Po(t.text,o?l(82,94):l(8,22),n),a.textMuted=Po(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(p=>!!p);return a.text=jo(a.text,c,7),a.textMuted=jo(a.textMuted,c,4.5),a.link=jo(t.link,c,4.5),a.accent=jo(t.accent,[a.background,a.surface],3),a.onAccent=jo(t.onAccent,[a.accent],4.5),a}var om={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},ti={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Ss={skin:"Whole skin",header:"Header and menu",index:"Index",topics:"Topic list",posts:"Posts",profile:"Profile",members:"Member list"},nm={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},im={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Ce={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Hd=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Vd=["panel","card","borderStrong"],rm={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},sm={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},am={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},lm={above:"Above the header",below:"Under the header",tworows:"Two rows"},hn=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function C(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}function ae(t,e={},o){let n=document.createElement(t);for(let[i,r]of Object.entries(e))n.setAttribute(i,r);return o!==void 0&&(n.textContent=o),n}var cm=0;function D(t,e,o){let n=C("div",{class:"tune-row"}),i=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(i?.tagName==="WA-SWITCH")i.textContent=e;else if(i)i.setAttribute("label",e);else{let r=`tune-${++cm}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=r,n.append(C("label",{for:r},e))}return n.append(o),t.append(n),n}var Ls="(max-width: 699px)",Io="__none";function ut(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",i=ae("wa-select",{size:"small"});n&&i.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)i.append(ae("wa-option",{value:s.value||Io},s.label));return(s=>{let a=s||(n?"":Io);i.setAttribute("value",a),i.value=a})(e),i.addEventListener("change",()=>o(i.value===Io?"":i.value)),i}function $t(t,e,o,n,i,r){let s=C("span",{class:"tune-slider"}),a=ae("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=C("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=C("output",{}),p=(String(o).split(".")[1]??"").length,d=u=>{let m=i(u),f=m.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:m};return l.value=String(n),d(n),a.addEventListener("input",()=>{let u=Number(a.value);l.value=String(u),d(u),r(u)}),l.addEventListener("change",()=>{let u=Number(l.value);if(!Number.isFinite(u)||l.value.trim()===""){l.value=String(a.value);return}let m=Number((Math.round((Math.min(e,Math.max(t,u))-t)/o)*o+t).toFixed(p));l.value=String(m),a.value=m,d(m),r(m)}),s.append(a,l,c),s}function Qn(t,e){let o=ae("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function so(t,e,o,n){let i=ae("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return i.append(ae("wa-icon",{name:t,label:e})),i.disabled=o,i.addEventListener("click",n),i}function Fo(t,e,o,n){let i=ae("wa-details",{class:t,summary:e,appearance:"plain"});return o&&i.setAttribute("open",""),n&&(i.addEventListener("wa-show",r=>r.target===i&&n(!0)),i.addEventListener("wa-hide",r=>r.target===i&&n(!1))),i}function sr(t,e,o,n){let i=C("div",{class:"tune-grad"}),r=C("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});r.style.background=To({...e,shape:"linear",angle:90}),i.append(r);let s=(l,c)=>{l.stops=c.map(d=>({color:d.color,at:Math.round(d.at)}));let p=xe(l);l.from=p[0].color,l.to=p[p.length-1].color},a=xe(e);if(a.forEach((l,c)=>{let p=C("div",{class:"tune-grad-stop"}),d=`Color ${c+1}`;p.append(C("span",{class:"tune-grad-name"},d),_o({label:d,value:l.color,palette:n,onInput:m=>o(f=>{let E=xe(f);E[c].color=m,s(f,E)})}));let u=$t(0,100,1,l.at,m=>`${Math.round(m)}%`,m=>o(f=>{let E=xe(f);E[c].at=m,s(f,E)}));if(u.classList.add("tune-grad-at"),p.append(u),a.length>2){let m=C("button",{type:"button",class:"pv-btn tune-small"},"Remove");m.setAttribute("aria-label",`Remove ${d.toLowerCase()}`),m.addEventListener("click",()=>o(f=>{let E=xe(f);E.splice(c,1),s(f,E)},!0)),p.append(m)}i.append(p)}),a.length<Sc){let l=C("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let p=xe(c),d=0;for(let E=1;E<p.length;E++)p[E].at-p[E-1].at>p[d+1].at-p[d].at&&(d=E-1);let u=p[d],m=p[d+1],f=[1,3,5].map(E=>Math.round((parseInt(u.color.slice(E,E+2),16)+parseInt(m.color.slice(E,E+2),16))/2).toString(16).padStart(2,"0"));p.splice(d+1,0,{color:`#${f.join("")}`,at:(u.at+m.at)/2}),s(c,p)},!0)),i.append(l)}D(i,"Shape",ut([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&D(i,e.shape==="conic"?"Starting angle":"Direction",$t(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(D(i,"Center, left to right",$t(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),D(i,"Center, top to bottom",$t(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(i)}function jd(t,e){let o={},n=new Set,i="skin",r="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>li());let c=matchMedia(Ls);c.addEventListener("change",()=>li());let p=null,d=null,u=null,m=null;function f(S,b,T,$){let L=`${i}:${b}`,_=n.has(L)||!a.has(i)&&!S.querySelector("wa-details.tune-group");_&&n.add(L);let P=Fo("tune-group",b,_,F=>F?n.add(L):n.delete(L));return $&&P.append(C("p",{class:"tune-also"},`Also changes: ${$}.`)),T&&P.append(C("p",{class:"tune-note"},T)),S.append(P),P}function E(S,b,T){let $=ae("wa-select",{size:"small",value:S||Io});b&&$.append(ae("wa-option",{value:Io},typeof b=="string"?b:"Same as body text"));let L=e.fonts.some(_=>_.fonts.includes(S??""));S&&!L&&$.append(ae("wa-option",{value:S},S));for(let _ of e.fonts){$.append(C("small",{},_.label));for(let P of _.fonts)$.append(ae("wa-option",{value:P},P))}return $.value=S||Io,$.addEventListener("change",()=>T($.value===Io?"":$.value)),$}function O(S,b){let T=C("section",{class:"tune-inspect","aria-label":"The element you picked"}),$=T,L=(R,B)=>{let tt=`insp:${R}`,rt=Fo("tune-inspect-group",R,n.has(tt)||B&&!n.has(`!${tt}`),A=>{n.delete(A?`!${tt}`:tt),n.add(A?tt:`!${tt}`)});T.append(rt),$=rt},_=C("div",{class:"tune-inspect-head"}),P=b.name.indexOf(": "),F=C("div");F.append(C("h3",{},P>0?b.name.slice(0,P):b.name)),P>0&&F.append(C("p",{class:"tune-note tune-inspect-what"},b.name.slice(P+2))),_.append(F);let y=C("button",{type:"button",class:"pv-btn"},"Done");y.addEventListener("click",()=>e.pick?.(null)),_.append(y),$.append(_),$.append(C("p",{class:"tune-note"},`Changes here apply to this element everywhere it shows, like every post's date. Leave a setting on "The layout's own" to keep the layout's look.`)),b.parents.length&&D($,"Pick the box around it",ut([{value:"",label:"Choose a bigger box\u2026"},...b.parents.map(R=>({value:R.address,label:R.name}))],"",R=>R&&e.pick?.(R)));let g=b.address,w=e.spec().tokens.elements?.[g]??{},z=e.theme(),j=e.spec().tokens.themes[z],H=(R,B=!1)=>e.change(tt=>{let rt=tt.tokens.elements??={},A=rt[g]??={};R(A);for(let x of Object.keys(A))A[x]===void 0&&delete A[x];Object.keys(A).length||delete rt[g],Object.keys(rt).length||delete tt.tokens.elements},B),W=R=>R===""?void 0:R;D($,"Hide it",Qn(!!w.hide,R=>H(B=>B.hide=R||void 0)));let kt=(R,B,tt,rt)=>{let A=B===void 0?"":typeof B=="string"?B:"own";D($,R,ut([{value:"",label:"The layout's own"},...Object.entries(Xi).map(([x,k])=>({value:x,label:k.label})),{value:"own",label:"A color of my own"}],A,x=>H(k=>{if(x==="own"){let V=/^#[0-9a-f]{6}$/i.test(tt)?tt.toLowerCase():j.accent;rt(k,{light:V,dark:V})}else rt(k,W(x))},!0))),B&&typeof B!="string"&&D($,`${R}, ${z} theme`,_o({label:R,value:B[z],palette:J,onInput:x=>H(k=>rt(k,{...B,[z]:x}))}))};L("Colors",!0),kt("Text color",w.color,b.now.color,(R,B)=>R.color=B),kt("Fill",w.gradient?void 0:w.background,b.now.background,(R,B)=>{R.background=B,delete R.gradient}),D($,"Gradient fill",Qn(!!w.gradient,R=>H(B=>{R?B.gradient={from:j.accent,to:j.surface,angle:135,shape:"linear",stops:[{color:j.accent,at:0},{color:j.surface,at:100}]}:delete B.gradient},!0))),w.gradient&&sr($,w.gradient,(R,B)=>H(tt=>R(tt.gradient),B),J);let at=C("div",{class:"tune-warnings","aria-live":"polite"});$.append(at),d=()=>{at.textContent="";let R=e.spec(),B=e.theme(),tt=Cs(R,g,B,b.seen?.theme===B?b.seen:void 0);if(!tt)return;let rt=tt.ratio.toFixed(2);if(tt.ratio>=me){at.append(C("p",{class:"tune-ok"},`Easy to read: ${rt} to 1.`));return}at.append(C("p",{class:"tune-warn-head"},`This text may be hard to read: ${rt} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let A=R.tokens.elements?.[g]??{},x=B==="light"?"dark":"light",k=(nt,q)=>{let st=R.tokens.themes[x]?Zn(R,nt,x):null;return B==="light"?{light:q,dark:st??q}:{light:st??q,dark:q}},V=C("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Y=new Set,ot=(nt,q,st,Ct)=>{if(!q||Y.has(nt+q+st))return;Y.add(nt+q+st);let _t=C("button",{type:"button",class:"tune-choice"}),co=C("span",{class:"tune-sample","aria-hidden":"true"},"Aa");co.style.color=q,co.style.background=st,_t.append(co,C("span",{},nt)),_t.addEventListener("click",()=>H(Ct,!0)),V.append(_t)},bt=tt.bgs[0],wt=tt.bgs.every(nt=>Ht(nt,"#000000")<Ht(nt,"#ffffff"));for(let[nt,q,st]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",wt?"#ffffff":"#000000",7]]){let Ct=uo(tt.fg,tt.bgs,q,st);Ct&&ot(nt,Ct,bt,_t=>_t.color=k(A.color,Ct))}let vt=!A.gradient&&A.background?Zn(R,A.background,B):null;if(vt){let nt=Ht(tt.fg,"#000000")<Ht(tt.fg,"#ffffff"),q=uo(vt,[tt.fg],nt?"#ffffff":"#000000");q&&ot(nt?"Lighter fill":"Darker fill",tt.fg,q,st=>st.background=k(A.background,q))}V.childElementCount&&(at.append(C("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),at.append(V))},d(),L("Words",!1),D($,"Font",E(w.font,"The layout's own",R=>H(B=>B.font=W(R),!0)));let yt=(R,B,tt,rt,A,x,k)=>{let V=w[B]??Math.min(rt,Math.max(tt,Math.round(x/A)*A)),Y=D($,R,$t(tt,rt,A,V,k,ot=>{Y.classList.remove("tune-unset"),H(bt=>bt[B]=ot)}));if(w[B]===void 0)Y.classList.add("tune-unset");else{let ot=C("button",{type:"button",class:"tune-link"},"Use the layout's own");ot.addEventListener("click",()=>H(bt=>delete bt[B],!0)),Y.append(ot)}};yt("Text size","size",ns[0],ns[1],1,b.now.size||16,R=>`${R} px`),D($,"Weight",ut([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(R=>({value:String(R),label:om[R]??String(R)}))],w.weight?String(w.weight):"",R=>H(B=>B.weight=R?Number(R):void 0))),D($,"Slant",ut([{value:"",label:"The layout's own"},{value:"italic",label:"Italic"},{value:"normal",label:"Upright"}],w.italic===void 0?"":w.italic?"italic":"normal",R=>H(B=>B.italic=R?R==="italic":void 0))),D($,"Letters",ut([{value:"",label:"The layout's own"},...Object.entries(Rc).map(([R,B])=>({value:R,label:B}))],w.case??"",R=>H(B=>B.case=W(R)))),yt("Letter spacing","spacing",-2,20,.5,b.now.spacing,R=>`${R} px`),yt("Line height","lineHeight",.8,3,.05,b.now.lineHeight||1.4,R=>`${R}\xD7`),D($,"Line up words",ut([{value:"",label:"The layout's own"},...Object.entries(Oc).map(([R,B])=>({value:R,label:B}))],w.align??"",R=>H(B=>B.align=W(R)))),L("Box around it",!1),yt("Room at the sides","padX",0,is,1,b.now.padX,R=>`${R} px`),yt("Room above and below","padY",0,is,1,b.now.padY,R=>`${R} px`);let G=w.border;D($,"Border",ut([{value:"",label:"The layout's own"},...Object.entries(_c).map(([R,B])=>({value:R,label:B})),{value:"none",label:"No border"}],G?G.width===0?"none":G.style:"",R=>H(B=>{R?R==="none"?B.border={width:0,style:"solid",color:"border",sides:"all"}:B.border={width:B.border?.width||2,style:R,color:B.border?.color??"border",sides:B.border?.sides??"all"}:delete B.border},!0))),G&&G.width>0&&(D($,"Border width",$t(1,Fc,1,G.width,R=>`${R} px`,R=>H(B=>B.border.width=R))),D($,"Border on",ut(Pc.map(R=>({value:R,label:R==="all"?"Every side":`The ${R} only`})),G.sides,R=>H(B=>B.border.sides=R))),kt("Border color",G.color,j.border,(R,B)=>R.border.color=B??"border")),yt("Corners","radius",0,Ic,1,b.now.radius,R=>`${R} px`),D($,"Shadow",ut([{value:"",label:"The layout's own"},...Object.entries(zc).map(([R,B])=>({value:R,label:B}))],w.shadow??"",R=>H(B=>B.shadow=W(R))));{let R=D($,"How solid",$t(10,100,5,Math.round((w.opacity??(b.now.opacity||1))*100),B=>`${B} %`,B=>{R.classList.remove("tune-unset"),H(tt=>tt.opacity=B/100)}));w.opacity===void 0&&R.classList.add("tune-unset")}if(!b.phone){let B=e.spec().moves?.[g]?.nudge??[0,0],tt=(x,k=!1)=>e.change(V=>{let Y=V.moves??={},ot=Y[g]??={};x(ot),ot.nudge&&!ot.nudge[0]&&!ot.nudge[1]&&delete ot.nudge,Object.keys(ot).length||delete Y[g],Object.keys(Y).length||delete V.moves},k);L("Where it sits",!1),$.append(C("p",{class:"tune-note"},"A layout change. Nudges show on screens wider than a phone.")),D($,"Nudge left or right",$t(-Kt,Kt,1,B[0],x=>`${x} px`,x=>tt(k=>k.nudge=[x,k.nudge?.[1]??0]))),D($,"Nudge up or down",$t(-Kt,Kt,1,B[1],x=>`${x} px`,x=>tt(k=>k.nudge=[k.nudge?.[0]??0,x])));let rt=b.kids??[],A=b.me===void 0?-1:rt.indexOf(b.me);if(rt.length>1&&A>=0&&b.parents[0]){let x=b.parents[0].address,k=C("div",{class:"tune-row tune-order"});k.append(C("span",{},`Place ${A+1} of ${rt.length} in the box around it`));let V=Y=>e.change(ot=>{let bt=A+Y;if(bt<0||bt>=rt.length)return;let wt=[...rt];[wt[A],wt[bt]]=[wt[bt],wt[A]];let vt=ot.moves??={},nt=vt[x]??={};wt.every((q,st)=>st===0||q>wt[st-1])?delete nt.order:nt.order=wt,Object.keys(nt).length||delete vt[x],Object.keys(vt).length||delete ot.moves},!0);k.append(so("arrow-up","Move earlier",A===0,()=>V(-1)),so("arrow-down","Move later",A===rt.length-1,()=>V(1))),$.append(k)}}if(!b.phone&&b.piece){let[R,B,tt]=b.piece.split("."),rt=e.parts.find(x=>x.id===e.spec().parts[R]?.part),A=rt?.slots?.[B];if(A){let x=Fo("tune-inspect-group tune-inspect-piece",`Its piece, in ${A.label}`,!0);x.append(C("p",{class:"tune-note"},`Part of ${ti[R]}. Move it, line it up, or take it out. Layout changes.`)),mt(x,R,B,A,rt?.zones?rt.slots:void 0,Number(tt)),T.append(x)}}let it=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");it.disabled=!e.spec().tokens.elements?.[g]&&!e.spec().moves?.[g],it.addEventListener("click",()=>e.change(R=>{delete R.tokens.elements?.[g],delete R.moves?.[g],R.tokens.elements&&!Object.keys(R.tokens.elements).length&&delete R.tokens.elements,R.moves&&!Object.keys(R.moves).length&&delete R.moves},!0)),T.append(it),S.append(T)}function M(S,b,T,$){let L=[],_=ks.filter(([W])=>W===S).map(([,W])=>W),P=_.map(W=>b[W]),F=b[$[0]??_[0]],y=(W,kt,at,yt,G)=>{!at||L.some(it=>it.role===kt&&it.color===at)||L.push({label:W,role:kt,color:at,fg:yt,bg:G})},g=Ce[S].toLowerCase(),w=uo(b[S],P,"#000000"),z=uo(b[S],P,"#ffffff");y(`Darker ${g}`,S,w,w??"",F),y(`Lighter ${g}`,S,z,z??"",F);let j=P.every(W=>Ht(W,"#000000")<Ht(W,"#ffffff")),H=uo(b[S],P,j?"#ffffff":"#000000",7);y(`Extra clear ${g}`,S,H,H??"",F);for(let W of $){if(W==="panel"||W==="card"||!T[W])continue;let kt=Ht(b[S],"#000000")<Ht(b[S],"#ffffff"),at=uo(T[W],[b[S]],kt?"#ffffff":"#000000");y(`${kt?"Lighter":"Darker"} ${Ce[W].toLowerCase()}`,W,at,b[S],at??"")}return L}function I(){let S=e.spec(),b=e.theme();if(d?.(),p){p.textContent="";let T=Fd(S).filter($=>$.message.startsWith(`${b} theme`));if(!T.length)m=null,p.append(C("p",{class:"tune-ok"},"All text is easy to read on its background."));else{p.append(C("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let $=C("ul",{class:"tune-warn"}),L=Jn(S,b),_=S.tokens.themes[b],P=new Map;for(let F of T){let y=F.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(y&&y[1]in Ce){let g=y[1];P.set(g,[...P.get(g)??[],y[2]]),$.append(C("li",{},`${Ce[g]} on ${Ce[y[2]].toLowerCase()}: ${y[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(y=F.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let g=y[1],w=C("li",{},`Text you styled yourself, on its fill: ${y[2]} to 1. `);if(e.pick){let z=C("button",{type:"button",class:"tune-link"},"Show it");z.addEventListener("click",()=>e.pick?.(g)),w.append(z)}$.append(w)}else $.append(C("li",{},F.message.replace(/^\w+ theme: /,"")))}p.append($),m&&!P.has(m)&&(m=null);for(let[F,y]of P){let g=C("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(m===F)},`Fix ${Ce[F].toLowerCase()}`);g.addEventListener("click",()=>{m=m===F?null:F,I()}),p.append(g)}if(m){let F=m,y=C("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Ce[F].toLowerCase()}`});y.append(C("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let w of M(F,L,_,P.get(F))){let z=C("button",{type:"button",class:"tune-choice"}),j=C("span",{class:"tune-sample","aria-hidden":"true"},"Aa");j.style.color=w.fg,j.style.background=w.bg,z.append(j,C("span",{},w.label)),z.addEventListener("click",()=>{m=null,e.change(H=>{H.tokens.themes[b][w.role]=w.color},!0)}),y.append(z)}let g=C("button",{type:"button",class:"pv-btn"},"Keep my colors");g.addEventListener("click",()=>{m=null,I()}),y.append(g),p.append(y)}}}if(u){let T=Id(S);u.textContent=T.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",u.hidden=!T.length}}let U;function Z(S,b){let $=e.spec().parts[b],L="navigation.none",_=C("div",{class:"tune-part"});if(b==="navigation"&&e.parts.some(y=>y.id===L)){let y=$.part===L,g=C("label",{class:"tune-check"});g.append(Qn(y,w=>e.change(z=>{if(w){U=z.parts.navigation;let j=z.parts.navigation.modifiers.phonebar;z.parts.navigation={part:L,modifiers:j===void 0?{}:{phonebar:j}}}else z.parts.navigation=U??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),_.append(g)}let P=e.parts.filter(y=>y.section===b&&y.id!==L);$.part!==L&&D(_,ti[b],ut(P.map(y=>({value:y.id,label:y.name})),$.part,y=>e.change(g=>{let w=e.parts.find(yt=>yt.id===y)?.modifiers??{},z=Object.fromEntries(Object.entries(g.parts[b].modifiers).filter(([yt,G])=>w[yt]?.values.includes(G))),j=e.parts.find(yt=>yt.id===y)?.slots??{},H=Object.fromEntries(Object.entries(g.parts[b].slots??{}).filter(([yt,G])=>j[yt]&&G.every(it=>j[yt].kinds.includes(typeof it=="string"?it:it.kind)))),W={};for(let[yt,G]of Object.entries(g.parts[b].pieces??{}))for(let[it,R]of Object.entries(G)){let B=j[yt]?.facts?.[it]?.map(A=>A.role)??[],tt=R.hide?.filter(A=>B.includes(A))??[],rt=Object.fromEntries(Object.entries(R.labels??{}).filter(([A])=>B.includes(A)));!B.length||B.every(A=>tt.includes(A))||!tt.length&&!Object.keys(rt).length||((W[yt]??={})[it]={...tt.length?{hide:tt}:{},...Object.keys(rt).length?{labels:rt}:{}})}let kt=new Set(Object.keys(j)),at=Object.fromEntries(Object.entries(g.parts[b].layout??{}).filter(([yt])=>kt.has(yt)&&yt in H));g.parts[b]={part:y,modifiers:z,...Object.keys(H).length?{slots:H}:{},...Object.keys(W).length?{pieces:W}:{},...Object.keys(at).length?{layout:at}:{}}},!0)));let F=e.parts.find(y=>y.id===$.part);for(let[y,g]of Object.entries(F?.modifiers??{})){let w=$.modifiers[y]??g.default;D(_,g.label,ut(g.values.map(z=>({value:String(z),label:lm[String(z)]??hn(z)})),String(w),z=>e.change(j=>{let H=g.values.find(W=>String(W)===z);j.parts[b].modifiers[y]=H}))).classList.add("tune-sub")}for(let[y,g]of Object.entries(F?.slots??{}))mt(_,b,y,g,F?.zones?F.slots:void 0);S.append(_)}function ct(S,b,T,$,L){Yn(S,b,L[b].default,T,$,L[$].default)}function mt(S,b,T,$,L,_){if($.grid)return Mt(S,b,T,$,$.grid,_);let P=e.spec().parts[b],F=P.slots?.[T]??$.default,y=ze(F,P.layout?.[T]),g=(G,it=!0)=>e.change(R=>Ro(R.parts[b],T,G,$.default),it),w=G=>typeof G=="string"?pe[G]??hn(G):G.kind==="text"?`Your words: ${G.text.length>28?G.text.slice(0,28).trimEnd()+"\u2026":G.text}`:(G.kind==="fact"?`Fact: ${G.label} (field ${G.field})`:`Link: ${G.label}`)+(G.style?`, ${(G.kind==="fact"?Nn:Hn)[G.style]}`:""),z=C("div",{class:"tune-slot"});z.append(C("p",{class:"tune-slot-title"},`${$.label}: pieces in rows, top to bottom`)),F.length&&_===void 0&&z.append(C("p",{class:"tune-note"},"The arrows move a piece between rows or along its row. Pieces in one row sit side by side when they fit, and stack on phones. In the preview you can also drag a piece by its grip: drop it on another piece to sit beside it, or on empty room in its box to line it up left, center or right."));let j=C("div",{class:"tune-slot-form"});j.hidden=!0,y.forEach((G,it)=>{let R=C("div",{class:"tune-slot-row",role:"group","aria-label":`Row ${it+1}`}),B=C("div",{class:"tune-slot-rowhead"});B.append(C("span",{},`Row ${it+1}`));let tt=ut([{value:"",label:"The layout's own"},...Object.keys(Vn).map(A=>({value:A,label:Vn[A]}))],G.align??"",A=>{let x=y.map((k,V)=>V===it?{...k,align:A===""?void 0:A}:k);g(x)});tt.setAttribute("aria-label",`Line up row ${it+1}`),B.append(tt),R.append(B);let rt=C("ol",{class:"tune-slot-list"});G.items.forEach((A,x)=>{let k=A.entry,V=C("li");_!==void 0&&y.slice(0,it).reduce((nt,q)=>nt+q.items.length,0)+x===_&&(V.classList.add("tune-slot-focus"),V.setAttribute("aria-current","true")),V.append(C("span",{class:"tune-slot-name"},w(k)));let Y=C("div",{class:"tune-piece-tools"}),ot={"\u2191":"arrow-up","\u2193":"arrow-down","\u2190":"arrow-left","\u2192":"arrow-right",Remove:"trash",Edit:"pencil"},bt=(nt,q,st,Ct)=>Y.append(so(ot[nt]??"ellipsis",`${q} ${w(k)}`,st,Ct)),wt=G.items.length===1;if(bt("\u2191","Move up",it===0&&wt,()=>g(Oo(y,it,x,"up"))),bt("\u2193","Move down",it===y.length-1&&wt,()=>g(Oo(y,it,x,"down"))),bt("\u2190","Move left",x===0,()=>g(Oo(y,it,x,"left"))),bt("\u2192","Move right",x===G.items.length-1,()=>g(Oo(y,it,x,"right"))),bt("Remove","Remove",!1,()=>g(y.map((nt,q)=>q===it?{...nt,items:nt.items.filter((st,Ct)=>Ct!==x)}:nt))),typeof k!="string"&&bt("Edit","Edit",!1,()=>Xt(j,k.kind,nt=>g(y.map((q,st)=>st===it?{...q,items:q.items.map((Ct,_t)=>_t===x?{...Ct,entry:nt}:Ct)}:q)),()=>{},k)),V.append(Y),L){let nt=Object.entries(L).filter(([q,st])=>q!==T&&st.kinds.includes(typeof k=="string"?k:k.kind));if(nt.length){let q=y.slice(0,it).reduce((Ct,_t)=>Ct+_t.items.length,0)+x,st=ut([{value:"",label:"Move to\u2026"},...nt.map(([Ct,_t])=>({value:Ct,label:_t.label}))],"",Ct=>Ct&&e.change(_t=>ct(_t.parts[b],T,q,Ct,L),!0));st.setAttribute("aria-label",`Move ${w(k)} to another zone`),V.append(st)}}let vt=typeof k=="string"?$.facts?.[k]:void 0;vt&&typeof k=="string"&&V.append(Yt(b,T,k,vt)),V.append(X(A,y,g,w(k))),rt.append(V)}),R.append(rt),z.append(R)}),F.length||z.append(C("p",{class:"tune-note"},"This spot is empty. Add a piece below."));let H=oo.filter(G=>$.kinds.includes(G)),W=L?Object.entries(L).flatMap(([G,it])=>G===T?[]:e.spec().parts[b].slots?.[G]??it.default):[],kt=$.kinds.filter(G=>!H.includes(G)&&!F.includes(G)&&!W.includes(G)),at=F.length>=12,yt=G=>g([...y,{items:[{entry:G}]}]);if(!at&&(kt.length||H.length)){let G=[{value:"",label:"Add a piece\u2026"},...kt.map(R=>({value:R,label:w(R)}))];H.includes("fact")&&G.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),H.includes("link")&&G.push({value:"link",label:"Your own link\u2026"}),H.includes("text")&&G.push({value:"text",label:"Your own words\u2026"});let it=ut(G,"",R=>{R==="fact"||R==="link"||R==="text"?Xt(j,R,yt,()=>it.value=""):R&&yt(R)});D(z,"Add",it)}if(at&&z.append(C("p",{class:"tune-note"},"This spot holds 12 pieces, the most it can take.")),z.append(j),P.slots?.[T]||P.layout?.[T]){let G=C("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");G.addEventListener("click",()=>g(ze($.default,void 0))),z.append(G)}S.append(z)}function Mt(S,b,T,$,L,_){let P=e.spec().parts[b],F=P.slots?.[T]??$.default,y=P.grid?.[T],g=Ue(L,F,y),w=ln(L,F,y),z=(A,x,k=!0)=>e.change(V=>_e(V.parts[b],T,A,x),k),j=A=>typeof A=="string"?pe[A]??hn(A):A.kind==="text"?`Your words: ${A.text.length>28?A.text.slice(0,28).trimEnd()+"\u2026":A.text}`:A.kind==="fact"?`Fact: ${A.label} (field ${A.field})`:`Link: ${A.label}`,H=C("div",{class:"tune-slot tune-grid"});H.append(C("p",{class:"tune-slot-title"},`${$.label}: a grid of ${g.cols} columns`)),_===void 0&&H.append(C("p",{class:"tune-note"},"Each piece fills a block of cells. In the preview, drag a piece by its grip to any cells, or drag its corner handle to make it bigger or smaller. A piece dropped on another sends that one to Waiting to be placed. Phones stack the pieces from top left to bottom right."));let W=Fo("tune-grid-box","Grid settings",n.has(`grid:${b}.${T}`),A=>A?n.add(`grid:${b}.${T}`):n.delete(`grid:${b}.${T}`));D(W,"Columns",$t(1,Gi,1,g.cols,A=>String(A),A=>z(rd(w,g.cols,A),{cols:A},!1))),D(W,"Space between columns",$t(0,rn,2,g.gapX,A=>`${A}px`,A=>z(w,{gapX:A},!1))),D(W,"Space between rows",$t(0,rn,2,g.gapY,A=>`${A}px`,A=>z(w,{gapY:A},!1))),D(W,"Shortest row",$t(0,Yi,4,g.rowMin,A=>`${A}px`,A=>z(w,{rowMin:A},!1))),L.fill&&(W.append(C("p",{class:"tune-note"},"The rows share the height of the box, so a piece can sit in a corner.")),D(W,"Rows at least",$t(1,8,1,Math.max(1,y?.rows??L.rows??1),A=>String(A),A=>z(w,{rows:A},!1)))),H.append(W);let kt=(A,x,k,V,Y)=>{let ot=C("span",{class:"tune-step",role:"group","aria-label":A});return ot.append(C("span",{class:"tune-step-label"},A)),ot.append(so("minus",`Less ${A.toLowerCase()}`,x<=k,()=>Y(x-1))),ot.append(C("output",{},String(x))),ot.append(so("plus",`More ${A.toLowerCase()}`,x>=V,()=>Y(x+1))),ot},at=C("div",{class:"tune-slot-form"});at.hidden=!0;let yt=C("ol",{class:"tune-slot-list"});if(g.items.forEach((A,x)=>{let k=A.cell,V=C("li");_!==void 0&&A.index===_&&(V.classList.add("tune-slot-focus"),V.setAttribute("aria-current","true")),V.append(C("span",{class:"tune-slot-name"},j(A.entry))),V.append(C("span",{class:"tune-grid-where"},`${k.w===1?`Column ${k.c}`:`Columns ${k.c} to ${k.c+k.w-1}`}, ${k.h===1?`row ${k.r}`:`rows ${k.r} to ${k.r+k.h-1}`}`));let Y=C("div",{class:"tune-piece-tools"});if(Y.append(so("trash",`Remove ${j(A.entry)}`,!1,()=>z(id(w,x)))),typeof A.entry!="string"){let q=A.entry;Y.append(so("pencil",`Edit ${j(q)}`,!1,()=>Xt(at,q.kind,st=>z({...w,list:w.list.map((Ct,_t)=>_t===x?st:Ct)}),()=>{},q)))}V.append(Y);let ot=C("div",{class:"tune-grid-steps"});ot.append(kt("Column",k.c,1,g.cols-k.w+1,q=>z(cn(w,x,{...k,c:q},g.cols)))),ot.append(kt("Width",k.w,1,g.cols-k.c+1,q=>z(Gn(w,x,q,k.h,g.cols)))),ot.append(kt("Row",k.r,1,ye,q=>z(cn(w,x,{...k,r:q},g.cols)))),ot.append(kt("Height",k.h,1,ye-k.r+1,q=>z(Gn(w,x,k.w,q,g.cols)))),V.append(ot);let bt=ut([{value:"",label:"Fill the cells"},...Object.keys(es).map(q=>({value:q,label:es[q]}))],k.x??"",q=>z(ms(w,x,q||void 0,k.y)));bt.setAttribute("aria-label",`${j(A.entry)}: across its cells`);let wt=ut([{value:"",label:"Fill the cells"},...Object.keys(os).map(q=>({value:q,label:os[q]}))],k.y??"",q=>z(ms(w,x,k.x,q||void 0)));wt.setAttribute("aria-label",`${j(A.entry)}: up and down in its cells`);let vt=C("div",{class:"tune-grid-align"});D(vt,"Across",bt),D(vt,"Up and down",wt),V.append(vt);let nt=typeof A.entry=="string"?$.facts?.[A.entry]:void 0;nt&&typeof A.entry=="string"&&V.append(Yt(b,T,A.entry,nt)),yt.append(V)}),H.append(yt),g.items.length||H.append(C("p",{class:"tune-note"},"This box is empty. Add a piece below.")),g.held.length){let A=C("div",{class:"tune-held",role:"group","aria-label":"Waiting to be placed"});A.append(C("p",{class:"tune-slot-title"},"Waiting to be placed")),A.append(C("p",{class:"tune-note"},"These pieces don't show in the skin until you place them. Drag them from Add pieces above the preview, or use a button here."));let x=g.items.reduce((k,V)=>Math.max(k,V.cell.r+V.cell.h-1),0)+1;g.held.forEach((k,V)=>{let Y=C("div",{class:"tune-held-item"});if(Y.append(C("span",{class:"tune-slot-name"},j(k.entry))),k.spot){let bt=C("button",{type:"button",class:"pv-btn"},`Put it where ${(pe[k.by]??"the other piece").toLowerCase()} was`);bt.addEventListener("click",()=>z(un(w,V,k.spot,g.cols))),Y.append(bt)}let ot=C("button",{type:"button",class:"pv-btn"},"Put it in a new row");ot.addEventListener("click",()=>z(un(w,V,{c:1,w:g.cols,r:Math.min(ye,x),h:1},g.cols))),Y.append(ot),Y.append(so("trash",`Remove ${j(k.entry)}`,!1,()=>z(Ji(w,V)))),A.append(Y)}),H.append(A)}let G=oo.filter(A=>$.kinds.includes(A)),it=new Set([...w.list,...w.held.map(A=>A.entry)].filter(A=>typeof A=="string")),R=Object.entries(e.parts.find(A=>A.id===e.spec().parts[b].part)?.slots??{}).flatMap(([A,x])=>A===T?[]:e.spec().parts[b].slots?.[A]??x.default),B=$.kinds.filter(A=>!G.includes(A)&&!it.has(A)&&!R.includes(A)),tt=g.items.reduce((A,x)=>Math.max(A,x.cell.r+x.cell.h-1),0)+1,rt=A=>z(dn(w,A,{c:1,w:g.cols,r:Math.min(ye,tt),h:1},g.cols));if(w.list.length<12&&(B.length||G.length)){let A=[{value:"",label:"Add a piece\u2026"},...B.map(k=>({value:k,label:j(k)}))];G.includes("fact")&&A.push({value:"fact",label:"Your own fact (any custom field)\u2026"}),G.includes("link")&&A.push({value:"link",label:"Your own link\u2026"}),G.includes("text")&&A.push({value:"text",label:"Your own words\u2026"});let x=ut(A,"",k=>{k==="fact"||k==="link"||k==="text"?Xt(at,k,rt,()=>x.value=""):k&&rt(k)});D(H,"Add",x)}if(H.append(at),P.slots?.[T]||P.grid?.[T]){let A=C("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces");A.addEventListener("click",()=>e.change(x=>{let k=x.parts[b];delete k.slots?.[T],delete k.grid?.[T],k.slots&&!Object.keys(k.slots).length&&delete k.slots,k.grid&&!Object.keys(k.grid).length&&delete k.grid},!0)),H.append(A)}S.append(H)}function X(S,b,T,$){let L=Fo("tune-nudge",S.nudge?`Nudged ${S.nudge[0]}, ${S.nudge[1]}`:"Nudge",!1);L.setAttribute("aria-label",`Nudge ${$}`);let _=(y,g)=>{let w=[...S.nudge??[0,0]];w[y]=g,w[0]||w[1]?S.nudge=w:delete S.nudge,T(b,!1)},P=y=>y?`${y>0?"+":""}${y}px`:"0";D(L,"Left and right",$t(-Kt,Kt,1,S.nudge?.[0]??0,P,y=>_(0,y))).classList.add("tune-sub"),D(L,"Up and down",$t(-Kt,Kt,1,S.nudge?.[1]??0,P,y=>_(1,y))).classList.add("tune-sub");let F=C("button",{type:"button",class:"pv-btn tune-small"},"No nudge");return F.addEventListener("click",()=>{delete S.nudge,T(b)}),L.append(F,C("p",{class:"tune-note"},"Nudges show on wide screens. Turn on Move things to drag pieces in the preview.")),L}function J(){let S=e.spec().tokens.themes[e.theme()];return S?[...Hd,...Vd].flatMap(b=>S[b]?[{label:Ce[b],hex:S[b]}]:[]):[]}function Q(S){for(let[b,T]of Object.entries(S.pieces??{})){for(let[$,L]of Object.entries(T))L.hide&&!L.hide.length&&delete L.hide,L.labels&&!Object.keys(L.labels).length&&delete L.labels,!L.hide&&!L.labels&&delete T[$];Object.keys(T).length||delete S.pieces[b]}S.pieces&&!Object.keys(S.pieces).length&&delete S.pieces}function Yt(S,b,T,$){let L=Fo("tune-slot-piece","Which facts show, and their words",!1),_=C("p",{class:"tune-note tune-slot-error",role:"alert"}),P=()=>e.spec().parts[S].pieces?.[b]?.[T]??{},F=y=>e.change(g=>{let w=g.parts[S];y(((w.pieces??={})[b]??={})[T]??={}),Q(w)});for(let y of $){let g=C("div",{class:"tune-slot-fact"}),w=Qn(!P().hide?.includes(y.role),()=>{});w.setAttribute("aria-label",`Show ${y.label}`),w.addEventListener("change",()=>{let j=new Set(P().hide??[]);if(w.checked?j.delete(y.role):j.add(y.role),$.every(H=>j.has(H.role)))return w.checked=!0,void(_.textContent="Keep at least one fact. To show none, remove the piece.");_.textContent="",F(H=>H.hide=$.map(W=>W.role).filter(W=>j.has(W)))});let z=C("input",{type:"text",maxlength:"40",placeholder:y.label,"aria-label":`Words for ${y.label}`});z.value=P().labels?.[y.role]??"",z.addEventListener("change",()=>{let j=z.value.trim();if(j&&!nn(j))return void(_.textContent="Type 1 to 40 characters, with no < or >.");_.textContent="",F(H=>{let W={...H.labels??{}};j&&j!==y.label?W[y.role]=j:delete W[y.role],H.labels=W})}),g.append(w,z),L.append(g)}return L.append(_,C("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),L}function Xt(S,b,T,$,L){if(S.replaceChildren(),S.hidden=!1,b==="text")return Qt(S,T,$,L?.kind==="text"?L:void 0);if(L?.kind==="text")return;let _=C("input",{type:"text",maxlength:"40",placeholder:b==="fact"?"Hometown":"Discord"});L&&(_.value=L.label);let P=b==="fact"?C("input",{type:"number",min:"1",max:String(on),step:"1",inputmode:"numeric",placeholder:"7"}):C("input",{type:"url",maxlength:"300",spellcheck:"false",placeholder:"https://"});L&&(P.value=L.kind==="fact"?String(L.field):L.href),b==="fact"&&(D(S,"Field number",P),S.append(C("p",{class:"tune-note"},"The number Jcink gives the field in Admin CP, Custom Profile Fields."))),D(S,b==="fact"?"Show it as":"Link words",_),b==="link"&&(D(S,"Goes to",P),S.append(C("p",{class:"tune-note"},"A full https:// address, or a board page starting with / or index.php.")));let F=b==="fact"?Nn:Hn,y=L?.style??"";D(S,"Looks like",ut([{value:"",label:"The layout's own style"},...Object.entries(F).map(([W,kt])=>({value:W,label:kt}))],y,W=>y=W));let g=C("p",{class:"tune-note tune-slot-error",role:"alert"}),w=C("button",{type:"button"},L?"Save":b==="fact"?"Add fact":"Add link"),z=C("button",{type:"button"},"Cancel"),j=()=>{S.hidden=!0,S.replaceChildren(),$()};w.addEventListener("click",()=>{let W=_.value.trim();if(!nn(W))return void(g.textContent="Type 1 to 40 characters, with no < or >.");if(b==="fact"){let kt=Number(P.value);if(!(Number.isInteger(kt)&&kt>=1&&kt<=on))return void(g.textContent=`Type a field number from 1 to ${on}.`);T({kind:b,field:kt,label:W,...y?{style:y}:{}})}else{let kt=P.value.trim();if(!Wi(kt))return void(g.textContent="Start the address with https://, / or index.php, with no spaces or quotes.");T({kind:b,label:W,href:kt,...y?{style:y}:{}})}}),z.addEventListener("click",j);let H=C("div",{class:"tune-slot-formbuttons"});H.append(w,z),S.append(g,H),_.focus()}function Qt(S,b,T,$){let L=C("textarea",{rows:"4",maxlength:String(Ui),placeholder:"A line or two about your board"});$&&(L.value=$.text),D(S,"Your words",L);let _=C("p",{class:"tune-note tune-slot-error",role:"alert"}),P=C("button",{type:"button"},$?"Save":"Add words"),F=C("button",{type:"button"},"Cancel");P.addEventListener("click",()=>{let g=L.value.replace(/\r\n/g,`
`).trim();if(!qi(g))return void(_.textContent=`Type 1 to ${Ui} characters, with no < or >.`);b({kind:"text",text:g})}),F.addEventListener("click",()=>{S.hidden=!0,S.replaceChildren(),T()});let y=C("div",{class:"tune-slot-formbuttons"});y.append(P,F),S.append(_,y),L.focus()}function Dt(S){let b=e.spec().tokens.toggle??{spot:"corner",look:"icon"},T=($,L=!1)=>e.change(_=>$(_.tokens.toggle??={spot:"corner",look:"icon"}),L);if(D(S,"Toggle sits",ut([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],b.spot,$=>T(L=>L.spot=$))).classList.add("tune-sub"),D(S,"Toggle shows",ut([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],b.look,$=>T(L=>L.look=$,!0))).classList.add("tune-sub"),b.look==="custom"){let $="An emoji, a word up to 12 letters, or an image address that starts with https://",L=C("p",{class:"tune-note"},$);for(let[_,P]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let F=C("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:_==="light"?"\u{1F319}":"\u2600\uFE0F"});F.value=b.custom?.[_]??"",F.addEventListener("change",()=>{let y=F.value.trim();if(y&&!kc(y)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=$,T(g=>{g.custom??={},y?g.custom[_]=y:delete g.custom[_]})}),D(S,P,F).classList.add("tune-sub")}S.append(L)}S.append(C("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function Nt(S,b){if(c.matches)return;let T=f(S,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let $ of b)Z(T,$)}function fe(S,b){if(c.matches)return;let T=e.spec(),$=b.flatMap(_=>{let P=e.parts.find(F=>F.id===T.parts[_].part);return Object.entries(P?.movable??{}).map(([F,y])=>({id:`${P.id}:${F}`,label:y}))});if(!$.length)return;let L=f(S,"Positions","Drag these boxes on the preview with Move things, or use the sliders. Positions show on desktop and tablet. On phones, boxes stack in their usual place.");for(let _ of $){let P=T.tokens.positions?.[_.id];L.append(C("p",{class:"tune-sub-head"},_.label));let F=w=>z=>e.change(j=>{let H=j.tokens.positions??={},W=H[_.id]??{x:.5,y:.5};H[_.id]={...W,[w]:z/100}}),y=[];y.push(D(L,"Across",$t(0,100,1,Math.round((P?.x??.5)*100),w=>w===0?"Left":w===100?"Right":`${w}%`,F("x")))),y.push(D(L,"Down",$t(0,100,1,Math.round((P?.y??.5)*100),w=>w===0?"Top":w===100?"Bottom":`${w}%`,F("y"))));let g=C("button",{type:"button",class:"pv-btn tune-fix"},"Put it back");g.disabled=!P;for(let w of y)w.querySelector(".tune-slider").addEventListener("input",()=>g.disabled=!1);g.addEventListener("click",()=>e.change(w=>{delete w.tokens.positions?.[_.id],w.tokens.positions&&!Object.keys(w.tokens.positions).length&&delete w.tokens.positions},!0)),L.append(g)}}function ne(S,b,T){let $=e.spec().tokens.typography,L=f(S,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",T);for(let _ of b)D(L,pc[_],E($.spotFonts?.[_],"Keep the skin's font",P=>e.change(F=>{let y=F.tokens.typography,g={...y.spotFonts??{}};P?g[_]=P:delete g[_],Object.keys(g).length?y.spotFonts=g:delete y.spotFonts})))}function qt(S,b){let T=e.spec().tokens.shape,$=f(S,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of b){$.append(C("p",{class:"tune-sub-head"},mc[L]));let _=T.corners?.[L]??{},P=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let F of Hi){let y=D($,fc[F],$t(0,gc,1,_[F]??T.radiusPx,g=>`${g}px`,g=>e.change(w=>{let z=w.tokens.shape.corners??={};(z[L]??={})[F]=g})));y.classList.add("tune-corner"),_[F]===void 0&&y.classList.add("tune-unset"),y.querySelector(".tune-slider").addEventListener("input",()=>{y.classList.remove("tune-unset"),P.disabled=!1})}P.disabled=!T.corners?.[L],P.addEventListener("click",()=>e.change(F=>{let y=F.tokens.shape.corners;y&&(delete y[L],Object.keys(y).length||delete F.tokens.shape.corners)},!0)),$.append(P)}}function le(S,b,T){let $=e.spec(),L=f(S,b==="small"?"Small pictures":bc[b],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,T),_=$.tokens.avatars?.[b]??{},P=(g,w)=>e.change(z=>{let j=z.tokens.avatars??={},H=j[b]??={};w?H[g]=w:delete H[g],Object.keys(H).length||delete j[b],Object.keys(j).length||delete z.tokens.avatars},!0),F=g=>[{value:"",label:"The layout's own"},...Object.entries(g).map(([w,z])=>({value:w,label:z}))];D(L,"Shape",ut(F(wc),_.shape??"",g=>P("shape",g))),D(L,"Frame",ut(F(vc),_.frame??"",g=>P("frame",g))),D(L,"Frame color",ut(F(yc),_.frameColor??"",g=>P("frameColor",g))),D(L,"Keep in view",ut(F(xc),_.focus??"",g=>P("focus",g)));let y=C("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");y.disabled=!$.tokens.avatars?.[b],y.addEventListener("click",()=>e.change(g=>{g.tokens.avatars&&(delete g.tokens.avatars[b],Object.keys(g.tokens.avatars).length||delete g.tokens.avatars)},!0)),L.append(y)}function gn(S,b){let T=e.spec(),$=Ac[b];if(!$.parts.includes(T.parts[$.section].part))return;let L=f(S,Ec[b],b==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),_=T.tokens.covers?.[b],P=T.tokens.themes[T.tokens.themes.light?"light":"dark"],F=b==="header"?Mc:[...Lc],y=(g,w=!1)=>e.change(z=>g(z.tokens.covers[b]),w);if(D(L,"Fill",ut([{value:"",label:"The layout's own"},...F.map(g=>({value:g,label:$c[g]}))],_?.fill??"",g=>e.change(w=>{let z=w.tokens.covers??={};if(!g)delete z[b];else{let j=z[b]??{fill:g};j.fill=g,g==="color"&&(j.color??=P.accent),g==="gradient"&&(j.gradient??={from:P.accent,to:P.background,angle:180,shape:"linear",stops:[{color:P.accent,at:0},{color:P.background,at:100}]}),z[b]=j}Object.keys(z).length||delete w.tokens.covers},!0))),!!_){if(_.fill==="image"){let g=C("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});g.value=_.image??"";let w="Upload it to your board's File Manager, then paste its address.",z=C("p",{class:"tune-note"},w);g.addEventListener("change",()=>{let j=g.value.trim();if(j&&!/^https:\/\/[^\s"'<>()]+$/.test(j))return void(z.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");z.textContent=w,y(H=>{j?H.image=j:delete H.image},!0)}),D(L,"Picture address",g),L.append(z)}if(_.fill==="field"&&L.append(C("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),_.fill==="group"&&L.append(C("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),_.fill==="color"&&D(L,"Color",_o({label:"Cover color",value:_.color??P.accent,palette:J,onInput:g=>y(w=>w.color=g)})),_.fill==="gradient"&&_.gradient&&sr(L,_.gradient,(g,w)=>y(z=>g(z.gradient),w),J),_.fill==="blur"||_.fill==="field"||_.fill==="image"){let g=_.blur??(_.fill==="image"?0:24);D(L,"Blur",$t(0,40,1,g,w=>w?`${w}px`:"Sharp",w=>y(z=>z.blur=w)))}}}let Cu={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function lo(S,b,T,$="Ornaments"){let L=e.spec().tokens.ornament,_=f(S,$,"");if(L.family==="none"){_.append(C("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let P=L.places??Wn(L),F=g=>e.change(w=>{let z=structuredClone(w.tokens.ornament.places??Wn(w.tokens.ornament));g(z),w.tokens.ornament.places=z}),y=(g,w,z)=>{let j=C("label",{class:"tune-check"});j.append(Qn(w,z),document.createTextNode(g)),_.append(j)};for(let g of b)y(Cu[g],P[g],w=>F(z=>z[g]=w));for(let g of T)y(`Corners on ${am[g].toLowerCase()}`,P.corners.includes(g),w=>F(z=>{z.corners=w?[...new Set([...z.corners,g])]:z.corners.filter(j=>j!==g)}))}function Su(S){let b=e.spec(),T=e.theme(),$=f(S,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),L=b.tokens.themes,_=L.light&&L.dark?"both":L.light?"light":"dark";D($,"This skin has",ut([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],_,x=>e.change(k=>{let V=k.tokens.themes;for(let Y of["light","dark"]){let ot=Y==="light"?"dark":"light",bt=x==="both"||x===Y;bt&&!V[Y]&&(V[Y]=o[Y]??Nd(V[ot],Y)),!bt&&V[Y]&&(o[Y]=V[Y],delete V[Y])}V[V.defaultTheme]||(V.defaultTheme=V.light?"light":"dark")},!0))),_==="both"&&(D($,"First theme",ut([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],L.defaultTheme,x=>e.change(k=>k.tokens.themes.defaultTheme=x))),Dt($)),$.append(C("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let P=f(S,`Colors (${T} theme)`,"Switch the view to Light or Dark to edit that theme."),F=b.tokens.themes[T],y=C("div",{class:"tune-colors"});for(let x of[...Hd,...Vd.filter(k=>F[k])]){let k=rm[x],V=_o({label:Ce[x],value:F[x],onInput:Y=>e.change(ot=>ot.tokens.themes[T][x]=Y),onOpen:()=>e.showColor?.(e.spec().tokens.themes[T][x],sm[x]??"fill"),palette:J,against:()=>{let Y=k&&e.spec().tokens.themes[T]?.[k];return Y?{label:Ce[k].toLowerCase(),hex:Y}:void 0}});D(y,Ce[x],V)}P.append(y),p=C("div",{class:"tune-warnings","aria-live":"polite"}),P.append(p);let g={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},w={};try{let x=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let k of x.board?.groups??[])Number.isInteger(k.id)&&k.id>0&&k.id<1e3&&(w[String(k.id)]=typeof k.name=="string"?k.name.slice(0,40):"")}catch{}let z=f(S,`Member group colors (${T} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[x,k]of Object.entries(b.tokens.groupColors).sort((V,Y)=>Number(V[0])-Number(Y[0]))){let V=_o({label:`Group ${x}`,value:typeof k=="string"?k:k[T],onInput:wt=>e.change(vt=>{let nt=vt.tokens.groupColors[x],q=typeof nt=="string"?{light:nt,dark:nt}:{...nt};q[T]=wt,vt.tokens.groupColors[x]=q}),onOpen:()=>{let wt=e.spec().tokens.groupColors[x];wt&&e.showColor?.(typeof wt=="string"?wt:wt[T],"text")},palette:J,against:()=>({label:"panels",hex:e.spec().tokens.themes[T].surface})}),Y=w[x]||g[x],ot=D(z,Y?`Group ${x} (${Y})`:`Group ${x}`,V),bt=C("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${x}`},"Remove");bt.addEventListener("click",()=>e.change(wt=>delete wt.tokens.groupColors[x],!0)),ot.classList.add("tune-gc"),ot.append(bt)}let j=C("div",{class:"tune-row tune-add"}),H=C("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),W=C("button",{type:"button",class:"pv-btn"},"Add a group");W.addEventListener("click",()=>{let x=String(Math.trunc(Number(H.value)));if(!/^[1-9]\d{0,2}$/.test(x)||x in b.tokens.groupColors)return;let k=b.tokens.themes[T].link;e.change(V=>V.tokens.groupColors[x]=k,!0)}),j.append(H,W),z.append(j);let kt=Object.keys(w).filter(x=>!(x in b.tokens.groupColors));if(kt.length){let x=C("div",{class:"tune-row tune-add"});x.append(C("span",{class:"tune-note"},"From your brief:"));for(let k of kt){let V=C("button",{type:"button",class:"pv-btn"},w[k]?`Add ${w[k]} (${k})`:`Add group ${k}`);V.addEventListener("click",()=>e.change(Y=>Y.tokens.groupColors[k]=b.tokens.themes[T].link,!0)),x.append(V)}z.append(x)}let at=f(S,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${T} theme.`),yt=jn(b);if(D(at,"Behind the page",ut([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],yt,x=>e.change(k=>{let V=k.tokens.backdrop??={kind:"plain"};if(V.kind=x,x==="gradient"&&!V.gradient){let Y=ot=>{let bt=k.tokens.themes[ot]??k.tokens.themes[ot==="light"?"dark":"light"];return{from:bt.background,to:bt.surfaceAlt,angle:180,shape:"linear"}};V.gradient={light:Y("light"),dark:Y("dark")}}},!0))),yt==="photo"||yt==="plain"&&b.tokens.backdrop?.kind!=="plain"){let x=C("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});x.value=b.images.background?.startsWith("blob:")?"":b.images.background??"";let k="Upload it to your board's File Manager, then paste its address.",V=C("p",{class:"tune-note"},k);x.addEventListener("change",()=>{let wt=x.value.trim();if(wt&&!/^https:\/\/[^\s"'<>()]+$/.test(wt)){V.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}V.textContent=k,e.change(vt=>{wt?vt.images.background=wt:delete vt.images.background,vt.tokens.backdrop&&(vt.tokens.backdrop.kind="photo")},!0)}),D(at,"Background photo",x),at.append(V);let Y=C("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});Y.addEventListener("change",()=>{let wt=Y.files?.[0];wt&&e.change(vt=>{vt.images.background?.startsWith("blob:")&&URL.revokeObjectURL(vt.images.background),vt.images.background=URL.createObjectURL(wt),vt.tokens.backdrop&&(vt.tokens.backdrop.kind="photo")},!0)});let ot=C("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");ot.append(Y);let bt=C("div",{class:"tune-row"});if(bt.append(ot),at.append(bt),b.images.background?.startsWith("blob:")&&at.append(C("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),b.images.background){let wt=b.tokens.backgroundDim[T];D(at,"Photo brightness",$t(.1,1.5,.05,wt.brightness,q=>`${Math.round(q*100)}%`,q=>e.change(st=>st.tokens.backgroundDim[T].brightness=q))),D(at,"Photo color",$t(0,2,.05,wt.saturation,q=>q===0?"Gray":`${Math.round(q*100)}%`,q=>e.change(st=>st.tokens.backgroundDim[T].saturation=q)));let vt=b.tokens.backdrop?.overlay?.[T],nt=b.tokens.themes[T];if(D(at,`Over the photo (${T} theme)`,ut([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],vt?vt.gradient?"gradient":"color":"none",q=>e.change(st=>{let Ct=st.tokens.backdrop??={kind:"photo"},_t=Ct.overlay??={};if(q==="none")delete _t[T];else{let co=_t[T]??{color:nt.background,strength:.4};q==="gradient"?co.gradient??={from:nt.background,to:nt.text,angle:180,shape:"linear",stops:[{color:nt.background,at:0},{color:nt.text,at:100}]}:delete co.gradient,_t[T]=co}Object.keys(_t).length||delete Ct.overlay},!0))),vt){let q=(st,Ct=!1)=>e.change(_t=>st(_t.tokens.backdrop.overlay[T]),Ct);vt.gradient?sr(at,vt.gradient,(st,Ct)=>q(_t=>st(_t.gradient),Ct),J):D(at,"Overlay color",_o({label:"Overlay color",value:vt.color,palette:J,onInput:st=>q(Ct=>Ct.color=st)})),D(at,"How strongly it covers the photo",$t(0,1,.05,vt.strength,st=>`${Math.round(st*100)}%`,st=>q(Ct=>Ct.strength=st)))}}}yt==="gradient"&&sr(at,b.tokens.backdrop.gradient[T],(x,k)=>e.change(V=>x(V.tokens.backdrop.gradient[T]),k),J);let G=b.tokens.panelOpacity[T];D(at,"Cards",$t(0,1,.05,G.card,x=>`${Math.round(x*100)}% solid`,x=>e.change(k=>k.tokens.panelOpacity[T].card=x))),D(at,"Large panels",$t(0,1,.05,G.panel,x=>`${Math.round(x*100)}% solid`,x=>e.change(k=>k.tokens.panelOpacity[T].panel=x))),at.append(C("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let it=b.tokens.typography,R=f(S,"Fonts and sizes","Each area can also give single spots a font of their own.");D(R,"Headings",E(it.headingFont,!1,x=>e.change(k=>k.tokens.typography.headingFont=x))),D(R,"Body text",E(it.bodyFont,!1,x=>e.change(k=>k.tokens.typography.bodyFont=x))),D(R,"Labels and buttons",E(it.labelFont,!0,x=>e.change(k=>{x?k.tokens.typography.labelFont=x:delete k.tokens.typography.labelFont}))),D(R,"Text size",$t(13,20,.5,it.baseSizePx,x=>`${x}px`,x=>e.change(k=>k.tokens.typography.baseSizePx=x))),D(R,"Step between sizes",$t(1.1,1.4,.01,it.scaleRatio,x=>x.toFixed(2),x=>e.change(k=>k.tokens.typography.scaleRatio=x))),u=C("p",{class:"tune-warn-head",role:"status"}),R.append(u);let B=b.tokens.shape,tt=f(S,"Shape and spacing","Each area can also shape the corners of its own boxes.");D(tt,"Corner roundness",$t(0,32,1,B.radiusPx,x=>`${x}px`,x=>e.change(k=>k.tokens.shape.radiusPx=x))),D(tt,"Border width",$t(0,4,.5,B.borderWidthPx,x=>`${x}px`,x=>e.change(k=>k.tokens.shape.borderWidthPx=x))),D(tt,"Shadows",ut(["none","soft","strong"].map(x=>({value:x,label:hn(x)})),B.shadow,x=>e.change(k=>k.tokens.shape.shadow=x))),D(tt,"Spacing",ut([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],B.density,x=>e.change(k=>k.tokens.shape.density=x)));let rt=b.tokens.ornament,A=f(S,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(D(A,"Style",ut(us.map(x=>({value:x,label:x==="deco"?"Art Deco":hn(x)})),rt.family,x=>e.change(k=>{k.tokens.ornament.family=x,x!=="none"&&k.tokens.ornament.amount<=0&&!k.tokens.ornament.places&&(k.tokens.ornament.amount=.3)},!0))),rt.family!=="none"){D(A,"Detail",$t(0,1,.05,rt.ornate??.5,V=>V<.34?"Plain":V<.67?"Medium":"Ornate",V=>e.change(Y=>Y.tokens.ornament.ornate=V)));let x=C("button",{type:"button",class:"pv-btn"},"Try another design");x.addEventListener("click",()=>e.change(V=>V.tokens.ornament.seed=(V.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let k=C("div",{class:"tune-row"});k.append(x),A.append(k)}lo(S,["headings","marks"],[],"Ornaments on every heading"),Lu(S),Eu(S)}function Lu(S){let b=Object.entries(e.fieldRoles?.()??{}).filter(([y])=>!y.startsWith("field_"));if(!b.length)return;let T=e.spec(),$=Od(),L=f(S,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),_=(y,g)=>e.change(w=>{g?w.fields[y]=g:delete w.fields[y]},!0);if($.length){let y=C("button",{type:"button",class:"pv-btn"},"Match my fields by name"),g=C("p",{class:"tune-note",role:"status"});y.addEventListener("click",()=>{let z=Rd(Object.fromEntries(b),$);e.change(j=>{for(let[H]of b)delete j.fields[H];Object.assign(j.fields,z)},!0),g.textContent=`Matched ${Object.keys(z).length} of ${b.length} spots. Check each one below.`});let w=C("div",{class:"tune-row"});w.append(y),L.append(w,g)}else{let y=C("p",{class:"tune-note"}),g=C("a",{href:"/skin-builder/brief/"},"your brief");y.append("List your board's fields in ",g," to pick them by name. Or type each field's number from your Admin CP."),L.append(y)}for(let[y,g]of b){let w=T.fields[y],z;if($.length){let H=[{value:"",label:"Not on my board"},...$.map(W=>({value:String(W.id),label:W.name?`Field ${W.id}: ${W.name}`:`Field ${W.id}`}))];w&&!$.some(W=>W.id===w)&&H.push({value:String(w),label:`Field ${w}`}),z=ut(H,w?String(w):"",W=>_(y,W?Number(W):null))}else{let H=C("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});H.value=w?String(w):"",H.addEventListener("change",()=>{let W=Math.trunc(Number(H.value));_(y,H.value.trim()&&W>=1&&W<=999?W:null)}),z=H}let j=D(L,or(g.label),z);g.label!==or(g.label)&&(j.title=g.label)}let P=C("button",{type:"button",class:"pv-btn"},"Download field sheet");P.addEventListener("click",()=>{let y=e.spec(),g=zd(y.skinName,_d(e.fieldRoles?.()??{},y.fields)),w=C("a",{href:URL.createObjectURL(new Blob([g],{type:"text/html"})),download:`${y.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(w),w.click(),w.remove(),setTimeout(()=>URL.revokeObjectURL(w.href),1e3)});let F=C("div",{class:"tune-row"});F.append(P),L.append(F)}function Eu(S){let b=e.spec().tokens.buttons??{},T=f(S,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),$=(L,_,P=!1)=>e.change(F=>{let y=F.tokens.buttons??={},g=y[L]??{show:"words"};_(g),g.show==="words"&&!g.words&&!g.emoji?delete y[L]:y[L]=g,Object.keys(y).length||delete F.tokens.buttons},P);for(let[L,_]of[["large","Topic and forum buttons"],["small","Post buttons"]]){T.append(C("p",{class:"tune-subhead"},_));for(let P of Vi.filter(F=>$o[F].size===L)){let F=b[P],y=$o[P].label;D(T,y,ut(Object.keys(ts).map(w=>({value:w,label:ts[w]})),F?.show??"words",w=>$(P,z=>z.show=w,!0)));let g=F?.show??"words";if(g!=="emoji"){let w=C("input",{type:"text",maxlength:String(Cc),placeholder:y});w.value=F?.words??"",w.addEventListener("change",()=>{let z=w.value.trim().replace(/[<>]/g,"");w.value=z,$(P,j=>{z&&z!==y?j.words=z:delete j.words})}),D(T,"Words",w).classList.add("tune-sub")}if(g!=="words"){let w=C("p",{class:"tune-note"}),z=C("input",{type:"text",maxlength:"12",spellcheck:"false"});z.value=F?.emoji??"",z.addEventListener("change",()=>{let H=z.value.trim();if(H&&!ji(H)){w.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}w.textContent=H?"":"Add an emoji. Until then the button shows its words.",$(P,W=>{H?W.emoji=H:delete W.emoji})}),F?.emoji||(w.textContent="Add an emoji. Until then the button shows its words.");let j=D(T,"Emoji",z);j.classList.add("tune-sub"),w.id=`${z.id}-note`,z.setAttribute("aria-describedby",w.id),j.after(w)}}}}function $u(S){let b=e.spec(),T=f(S,"Board name","Your own words."),$=C("input",{type:"text",maxlength:"80"});$.value=b.board.name,$.addEventListener("input",()=>e.change(_=>_.board.name=$.value.trim()||"Your Board")),D(T,"Name",$);let L=C("input",{type:"text",maxlength:"160"});L.value=b.board.tagline,L.addEventListener("input",()=>e.change(_=>_.board.tagline=L.value.trim())),D(T,"Tagline",L),Nt(S,["header","navigation"]),fe(S,["header","navigation"]),ne(S,["board","nav"]),qt(S,["header","navigation"]),gn(S,"header"),lo(S,["header"],[])}function Au(S){let b=e.spec().tokens.forumImages;Nt(S,["index","boardStats"]),ne(S,["category","forum"],"forum titles on the Topic list too");let T=f(S,"Forum images","Admins paste an image into each forum's description.");D(T,"Style",ut([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],b.style,L=>e.change(_=>_.tokens.forumImages.style=L))),D(T,"Shape",ut([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],b.shape,L=>e.change(_=>_.tokens.forumImages.shape=L))),!!e.parts.find(L=>L.id===e.spec().parts.index.part)?.slots?.row?.grid?T.append(C("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):D(T,"Where it sits",ut([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],b.place??"auto",L=>e.change(_=>_.tokens.forumImages.place=L))),D(T,"Keep in view",ut(["top","center","bottom"].map(L=>({value:L,label:hn(L)})),b.focus,L=>e.change(_=>_.tokens.forumImages.focus=L))),qt(S,["category","forum","stats"]),le(S,"small","Header and menu, Topic list, Posts"),lo(S,[],["forums","stats"])}function Mu(S){Nt(S,["topicList"]),ne(S,["topic"]),qt(S,["topic"]),lo(S,[],["topics"])}function Tu(S){Nt(S,["postRow"]),ne(S,["postname","posttext"]),qt(S,["post","miniprofile"]),le(S,"post"),gn(S,"post"),lo(S,["posts"],["posts"])}function Ru(S){Nt(S,["profile"]),ne(S,["profilename"]),qt(S,["profile"]),le(S,"profile"),gn(S,"profile"),lo(S,[],["profile"])}function Ou(S){Nt(S,["memberList"]),ne(S,["membername"]),qt(S,["member"]),le(S,"member"),lo(S,[],["members"])}let Ns={skin:Su,header:$u,index:Au,topics:Mu,posts:Tu,profile:Ru,members:Ou};function li(){let S=t.scrollTop,b=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let T=()=>{t.scrollTop=S,Math.abs(window.scrollY-b)>1&&window.scrollTo(window.scrollX,b)};requestAnimationFrame(()=>{T(),requestAnimationFrame(()=>{T(),t.style.minHeight=""})}),t.textContent="",p=null,u=null,d=null;let $=C("div",{class:"tune-head"});$.append(C("h2",{},"Fine-tune"));let L=C("button",{type:"button",class:"pv-btn"},"Undo all changes");L.addEventListener("click",()=>e.reset()),$.append(L),t.append($);let _=e.picked?.();if(_&&_.address!==r){r=_.address;let P=(_.piece??_.address).split(/[.@/]/)[0],F=im[P];F&&F!==i&&(i=F,s.add(F))}if(_||(r=""),_&&O(t,_),c.matches&&t.append(C("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let P=ae("wa-tab-group",{class:"tune-tabs",active:i,"aria-label":"Areas of the skin"}),F=C("div");for(let[y,g]of Object.entries(Ss)){P.append(ae("wa-tab",{slot:"nav",panel:y},g));let w=ae("wa-tab-panel",{name:y});y===i&&(F=C("div",{class:"tune-area",id:"tune-area"}),w.append(F)),P.append(w)}P.addEventListener("wa-tab-show",y=>{let g=y.detail?.name;!g||g===i||!(g in Ss)||(i=g,Hs(g),setTimeout(()=>{li(),t.querySelector(`wa-tab[panel="${g}"]`)?.focus()}))}),t.append(P),Ns[i](F),a.add(i)}else for(let[P,F]of Object.entries(Ss)){let y=Fo("tune-area-fold",F,s.has(P),z=>{z?(s.add(P),Hs(P)):s.delete(P)});y.setAttribute("appearance","outlined");let g=C("div",{class:"tune-area"});y.append(g),t.append(y);let w=i;i=P,Ns[P](g),a.add(P),i=w}I()}function Hs(S){let b=nm[S];b&&e.showPage?.(b)}return{refresh:I,redraw:li,customPiece:(S,b,T,$)=>Xt(S,b,T,$)}}var dm="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",um=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(dm)}");}
body{-webkit-user-select:none;user-select:none;}
</style>`,ei=t=>'<script>(function(){["contextmenu","copy","cut","dragstart"].forEach(function(t){document.addEventListener(t,function(e){e.preventDefault()},true)});document.addEventListener("keydown",function(e){var k=e.key.toLowerCase();if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();parent.postMessage({mwKey:{key:e.key,ctrlKey:e.ctrlKey,metaKey:e.metaKey,shiftKey:e.shiftKey}},"*")}},true);'+fm+hm+`var m=${JSON.stringify(t)};if(m)addEventListener("load",function(){var e=document.documentElement;for(var i=0;i<m.path.length&&e;i++)e=e.children[m.path[i]];if(!e)return;if(e===document.documentElement)scrollTo(0,m.top);else e.scrollTop=m.top;});var t;document.addEventListener("scroll",function(ev){var el=ev.target===document?document.documentElement:ev.target;clearTimeout(t);t=setTimeout(function(){var p=[],e=el;while(e&&e!==document.documentElement){p.unshift([].indexOf.call(e.parentElement.children,e));e=e.parentElement;}parent.postMessage({mwScroll:{path:p,top:el===document.documentElement?scrollY:el.scrollTop}},"*")},100)},true);})();<\/script>`,pm="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}.mw-pv-hl{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}",hm=`addEventListener("message",function(e){var f=e.data&&e.data.mwFind;if(e.source!==parent||!f||typeof f.hex!=="string")return;var n=parseInt(f.hex.slice(1),16),want="rgb("+(n>>16&255)+", "+(n>>8&255)+", "+(n&255)+")",hits=[];document.querySelectorAll(".mw-pv-hl").forEach(function(x){x.classList.remove("mw-pv-hl")});var all=document.body.getElementsByTagName("*");for(var i=0;i<all.length&&hits.length<60;i++){var el=all[i],cs=getComputedStyle(el);if(cs.display==="none"||cs.visibility==="hidden")continue;var r=el.getBoundingClientRect();if(r.width<2||r.height<2)continue;var ok=false;if(f.kind==="text"){if(cs.color===want){for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3&&c.textContent.trim()){ok=true;break}}}else if(f.kind==="line"){ok=["Top","Right","Bottom","Left"].some(function(s){return parseFloat(cs["border"+s+"Width"])>0&&cs["border"+s+"Color"]===want})}else ok=cs.backgroundColor===want&&!hits.some(function(h){return h.contains(el)});if(ok)hits.push(el);}if(!document.getElementById("mw-pv-hlcss")){var st=document.createElement("style");st.id="mw-pv-hlcss";st.textContent=${JSON.stringify(pm)};document.head.appendChild(st);}hits.forEach(function(h){h.classList.add("mw-pv-hl")});if(hits[0])hits[0].scrollIntoView({block:"center",behavior:"smooth"});setTimeout(function(){hits.forEach(function(h){h.classList.remove("mw-pv-hl")})},3000);parent.postMessage({mwFound:hits.length},"*");});`,mm="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.",fm=`function note(y){var n=document.getElementById("mw-pv-note");if(!n){n=document.createElement("div");n.id="mw-pv-note";n.setAttribute("role","status");n.style.cssText="position:fixed;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3);pointer-events:none;transition:opacity .3s";document.body.appendChild(n);}n.style.top=Math.max(8,Math.min(innerHeight-130,(y||0)+18))+"px";n.textContent=${JSON.stringify(mm)};n.style.opacity="1";clearTimeout(n.t);n.t=setTimeout(function(){n.style.opacity="0"},3500);}function page(h){var u;try{u=new URL(h,"https://board.example/")}catch(x){return null}var path=u.pathname;if(!(path.slice(-9)==="index.php"||path.slice(-1)==="/"))return null;var q=u.searchParams,act=q.get("act");if(q.get("showforum"))return"forum";if(q.get("showtopic"))return"topic";if(q.get("showuser"))return"profile";if(act==="Members")return"members";if(!act||act==="idx")return"index";return null;}document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=(a.getAttribute("href")||"").trim(),t=h.toLowerCase();if(!t||t.charAt(0)==="#"||t.indexOf("javascript:")===0)return;e.preventDefault();var p=page(h);if(p)parent.postMessage({mwGo:p},"*");else note(e.clientY);},true);document.addEventListener("submit",function(e){e.preventDefault();var r=e.target.getBoundingClientRect();note(r.bottom);},true);`,gm="<style>[data-mw-move]{outline:2px dashed #e0603f;outline-offset:4px;cursor:move;touch-action:none}[data-mw-move]:focus-visible{outline-style:solid}</style>",bm='(function(){var drag=null;function place(el,x,y){var X=(x*100).toFixed(1)+"%",Y=(y*100).toFixed(1)+"%";el.style.position="absolute";el.style.left="calc(16px + (100% - 32px) * "+x+")";el.style.top="calc(16px + (100% - 32px) * "+y+")";el.style.transform="translate(-"+X+",-"+Y+")";el.style.margin="0";}function where(el){var a=el.offsetParent||document.body,ar=a.getBoundingClientRect(),r=el.getBoundingClientRect(),w=ar.width-r.width-32,h=ar.height-r.height-32;return{x:w>0?Math.min(1,Math.max(0,(r.left-ar.left-16)/w)):0.5,y:h>0?Math.min(1,Math.max(0,(r.top-ar.top-16)/h)):0.5,a:ar,w:w,h:h,r:r};}function send(el,x,y){parent.postMessage({mwMove:{id:el.getAttribute("data-mw-move"),x:Math.round(x*100)/100,y:Math.round(y*100)/100}},"*");}document.querySelectorAll("[data-mw-move]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Movable box. Drag it, or use the arrow keys.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!k)return;e.preventDefault();var p=where(el),st=e.shiftKey?0.1:0.02,x=Math.min(1,Math.max(0,p.x+k[0]*st)),y=Math.min(1,Math.max(0,p.y+k[1]*st));place(el,x,y);send(el,x,y);});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-move]");if(!el)return;e.preventDefault();var p=where(el);drag={el:el,sx:e.clientX,sy:e.clientY,p:p,x:p.x,y:p.y};el.setPointerCapture(e.pointerId);},true);document.addEventListener("pointermove",function(e){if(!drag)return;var p=drag.p,x=p.w>0?Math.min(1,Math.max(0,(p.r.left-p.a.left-16+e.clientX-drag.sx)/p.w)):0.5,y=p.h>0?Math.min(1,Math.max(0,(p.r.top-p.a.top-16+e.clientY-drag.sy)/p.h)):0.5;drag.x=x;drag.y=y;place(drag.el,x,y);},true);document.addEventListener("pointerup",function(){if(!drag)return;var d=drag;drag=null;if(d.x!==d.p.x||d.y!==d.p.y)send(d.el,d.x,d.y);},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-move]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',wm="<style>[data-mw-piece]{outline:1px dashed #2f6fd0;outline-offset:2px;cursor:grab;touch-action:none}[data-mw-piece]:focus-visible{outline:2px solid #2f6fd0}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0}</style>",vm='(function(){var drag=null,over=null;function id(el){return el.getAttribute("data-mw-piece")}function spot(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function send(m){parent.postMessage({mwPiece:m},"*")}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&spot(id(t))===spot(id(drag.el))&&id(t)!==id(drag.el)&&mwTakes(drag.el,t)?t:null}document.querySelectorAll("[data-mw-piece]").forEach(function(el){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label","Piece you can move. Drag it, or use the arrow keys. Alt and an arrow key moves it a row or a place.");el.addEventListener("keydown",function(e){var k={ArrowLeft:[-1,0,"left"],ArrowRight:[1,0,"right"],ArrowUp:[0,-1,"up"],ArrowDown:[0,1,"down"]}[e.key];if(!k||e.target!==el)return;e.preventDefault();e.stopPropagation();if(e.altKey)send({id:id(el),move:k[2]});else{var st=e.shiftKey?10:2;send({id:id(el),dx:k[0]*st,dy:k[1]*st});}});});document.addEventListener("pointerdown",function(e){var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(!el)return;e.preventDefault();e.stopImmediatePropagation();drag={el:el,sx:e.clientX,sy:e.clientY,dx:0,dy:0,tray:false};el.style.pointerEvents="none";el.style.zIndex="50";},true);document.addEventListener("pointermove",function(e){if(!drag)return;e.stopImmediatePropagation();drag.dx=e.clientX-drag.sx;drag.dy=e.clientY-drag.sy;if(!drag.tray&&(Math.abs(drag.dx)>6||Math.abs(drag.dy)>6)){drag.tray=true;mwTrayShow(id(drag.el),drag.el.getAttribute("data-mw-kind"));}mwTrayAt(e.clientX,e.clientY);drag.el.style.translate="calc(var(--mw-nx, 0px) + "+drag.dx+"px) calc(var(--mw-ny, 0px) + "+drag.dy+"px)";var t=target(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;},true);document.addEventListener("pointerup",function(e){if(!drag)return;e.stopImmediatePropagation();var d=drag,t=target(e.clientX,e.clientY),ts=mwTrayAt(e.clientX,e.clientY);mwTrayHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";if(t)send({id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)});else if(ts)send({id:id(d.el),toSlot:ts});else if(Math.abs(d.dx)>2||Math.abs(d.dy)>2)send({id:id(d.el),dx:Math.round(d.dx),dy:Math.round(d.dy)});else d.el.style.translate="";},true);document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("[data-mw-piece]")){e.preventDefault();e.stopImmediatePropagation();}},true);})();',Wd="<style>[data-mw-piece].mw-pv-hover{outline:1px dashed #2f6fd0;outline-offset:2px}[data-mw-piece].mw-pv-drop{outline:2px solid #2f6fd0;outline-offset:2px}#mw-pv-grip{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-grip:active{cursor:grabbing}#mw-pv-tab{position:fixed;z-index:2147483646;display:none;padding:2px 10px;border-radius:999px;background:#2f6fd0;color:#fff;font:600 12px/20px system-ui,sans-serif;white-space:nowrap;cursor:grab;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}#mw-pv-size{position:fixed;z-index:2147483646;display:none;width:22px;height:22px;border-radius:6px;background:#2f6fd0;color:#fff;font:700 14px/22px system-ui,sans-serif;text-align:center;cursor:nwse-resize;touch-action:none;box-shadow:0 2px 6px rgba(0,0,0,.3);user-select:none}</style>",Ud='(function(){var g=document.createElement("div"),cur=null,drag=null,over=null;g.id="mw-pv-grip";g.textContent="\u283F";g.title="Drag to move this piece";g.setAttribute("aria-hidden","true");document.body.appendChild(g);var sz=document.createElement("div");sz.id="mw-pv-size";sz.textContent="\u21F2";sz.title="Drag to make this piece wider or taller";sz.setAttribute("aria-hidden","true");document.body.appendChild(sz);var tb=document.createElement("div"),gcur=null;tb.id="mw-pv-tab";tb.setAttribute("aria-hidden","true");document.body.appendChild(tb);function id(el){return el.getAttribute("data-mw-piece")}function sec(v){var s=v.slice(0,v.indexOf("."));return s==="navigation"?"header":s}function show(el){if(cur&&cur!==el)cur.classList.remove("mw-pv-hover");if(gcur&&gcur!==el)gcur.classList.remove("mw-pv-hover");cur=el;if(!el){g.style.display="none";sz.style.display="none";tb.style.display="none";gcur=null;return}el.classList.add("mw-pv-hover");var r=vis(el);g.style.left=r.left+2+"px";g.style.top=r.top+2+"px";g.style.display="block";gcur=null;for(var x=el;x;x=x.parentElement&&x.parentElement.closest("[data-mw-piece]")){if(mwInGrid(x)&&mwGridGeo(x.parentElement)){gcur=x;break}}if(gcur){var q=vis(gcur);sz.style.left=Math.max(q.left+28,q.right-24)+"px";sz.style.top=Math.max(q.top+2,q.bottom-24)+"px";sz.style.display="block";sz.title="Drag to make "+nm(gcur)+" bigger or smaller"}else sz.style.display="none";if(gcur&&gcur!==el){var q2=vis(gcur);tb.textContent="\u283F "+nm(gcur);tb.title="Drag to move "+nm(gcur);tb.style.display="block";tb.style.left=Math.min(q2.right-tb.offsetWidth-4,Math.max(q2.left+30,q2.left+(q2.right-q2.left-tb.offsetWidth)/2))+"px";tb.style.top=Math.max(2,q2.top-12)+"px";gcur.classList.add("mw-pv-hover")}else tb.style.display="none";}function nm(x){var k=x.getAttribute("data-mw-kind");return typeof KN!=="undefined"&&KN[k]?KN[k]:"this box"}function vis(el){var r=el.getBoundingClientRect(),L=r.left,T=r.top,R=r.right,B=r.bottom;for(var a=el.parentElement;a&&a!==document.documentElement;a=a.parentElement){var o=getComputedStyle(a).overflow;if(o!=="visible"){var q=a.getBoundingClientRect();L=Math.max(L,q.left);T=Math.max(T,q.top);R=Math.min(R,q.right);B=Math.min(B,q.bottom)}}L=Math.max(2,Math.min(L,innerWidth-50));T=Math.max(2,Math.min(T,innerHeight-50));R=Math.min(innerWidth-2,Math.max(R,L+48));B=Math.min(innerHeight-2,Math.max(B,T+48));return{left:L,top:T,right:R,bottom:B}}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function target(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&drag&&t!==drag.el&&sec(id(t))===sec(id(drag.el))&&mwTakes(drag.el,t)?t:null}function area(el){var w=el.getBoundingClientRect().width;for(var a=el.parentElement;a&&a!==document.body;a=a.parentElement){var copies=a.querySelectorAll("[data-mw-piece]");for(var i=0;i<copies.length;i++)if(copies[i]!==el&&id(copies[i])===id(el))return null;if(a.getBoundingClientRect().width>w+24)return a}return null}var guide=null;function guideHide(){if(guide){guide.remove();guide=null}}function outer(el){var m=el&&el.closest&&el.closest("[data-mw-move]");return m&&m.offsetParent?{box:m,area:m.offsetParent}:null}function inside(r,x,y,pad){return x>=r.left&&x<=r.right&&y>=r.top-pad&&y<=r.bottom+pad}function third(r,x){var t=(x-r.left)/r.width;return t<1/3?"start":t>2/3?"end":"center"}function side(x,y){if(!drag)return null;if(drag.area){var r=drag.area.getBoundingClientRect();if(inside(r,x,y,drag.out?0:40))return{side:third(r,x),r:r,whole:false}}if(drag.out&&!mwSpots.some(function(d){var q=d.getBoundingClientRect();return x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom})){var b=drag.out.box.getBoundingClientRect(),o=drag.out.area.getBoundingClientRect();if(inside(o,x,y,0)&&!inside(b,x,y,0))return{side:third(o,x),r:o,whole:true}}return null}function guideAt(x,y){var s=side(x,y);if(!s){guideHide();return null}var r=s.r,key=s.whole?"w":"p";if(guide&&guide.getAttribute("data-k")!==key)guideHide();if(!guide){guide=document.createElement("div");guide.id="mw-pv-guide";guide.setAttribute("data-k",key);guide.style.cssText="position:fixed;z-index:2147483645;display:flex;pointer-events:none;outline:2px dashed #2f6fd0;border-radius:6px;font:600 13px/1.2 system-ui,sans-serif;color:#fff";var words=s.whole?[["start","Move the whole box left"],["center","Whole box to the center"],["end","Move the whole box right"]]:[["start","Line up left"],["center","Center"],["end","Line up right"]];words.forEach(function(b){var d=document.createElement("div");d.setAttribute("data-side",b[0]);d.textContent=b[1];d.style.cssText="flex:1;display:flex;align-items:flex-start;justify-content:center;text-align:center;padding:4px 6px 0;background:rgba(47,111,208,.12)";guide.appendChild(d)});document.body.appendChild(guide)}guide.style.left=r.left+"px";guide.style.top=r.top+"px";guide.style.width=r.width+"px";guide.style.height=Math.max(28,r.height)+"px";[].forEach.call(guide.children,function(d){var on=d.getAttribute("data-side")===s.side;d.style.background=on?"rgba(47,111,208,.55)":"rgba(47,111,208,.12)";d.style.textShadow=on?"none":"0 0 3px #000"});return s}function boxY(o){var a=o.area.getBoundingClientRect(),r=o.box.getBoundingClientRect(),h=a.height-r.height-32;return h>0?Math.min(1,Math.max(0,Math.round((r.top-a.top-16)/h*100)/100)):0.5}document.addEventListener("pointermove",function(e){if(drag||rs)return;if(e.target===g||e.target===sz||e.target===tb)return;var el=e.target.closest&&e.target.closest("[data-mw-piece]");if(el!==cur)show(el);},true);document.addEventListener("scroll",function(){if(!drag&&!rs)show(null)},true);function gridFor(x,y){if(!drag)return null;if(drag.area&&inside(drag.area.getBoundingClientRect(),x,y,0))return null;var geo=mwGridAt(x,y,drag.el.getAttribute("data-mw-kind"),drag.el);if(!geo)return null;var mine=geo.g===drag.el.parentElement,c=mine?mwCellOf(drag.el):null,w=c?c.w:Math.max(1,Math.round(drag.w/((geo.xs[0][1]-geo.xs[0][0])||1))),h=c?c.h:1;var cell=mwSnap(geo,x,y,w,h,mine?drag.grab:null);if(mwFree(geo,x,y,drag.el))cell=mwFit(geo,x,y,cell,drag.el);return{geo:geo,cell:cell}}function down(e,el){if(!el)return;e.preventDefault();var inG=mwInGrid(el);drag={el:el,sx:e.clientX,sy:e.clientY,w:el.getBoundingClientRect().width,area:inG?null:area(el),out:inG?null:outer(el),grab:null};if(drag.out&&drag.area&&!drag.out.box.contains(drag.area))drag.area=null;if(inG){var geo=mwGridGeo(el.parentElement),c=mwCellOf(el);if(geo)drag.grab=[Math.max(0,Math.min(c.w-1,mwNear(geo.xs,e.clientX)-(c.c-1))),Math.max(0,Math.min(c.h-1,mwNear(geo.ys,e.clientY)-(c.r-1)))]}g.setPointerCapture(e.pointerId);el.style.pointerEvents="none";el.style.zIndex="50";el.style.opacity=".75";g.style.display="none";sz.style.display="none";tb.style.display="none";mwTrayShow(id(el),el.getAttribute("data-mw-kind"));}g.addEventListener("pointerdown",function(e){down(e,cur)});tb.addEventListener("pointerdown",function(e){down(e,gcur)});g.addEventListener("pointermove",function(e){if(!drag)return;drag.el.style.translate=(e.clientX-drag.sx)+"px "+(e.clientY-drag.sy)+"px";var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),ts=t||gr?(mwTrayAt(-1,-1),null):mwTrayAt(e.clientX,e.clientY);if(over&&over!==t)over.classList.remove("mw-pv-drop");if(t)t.classList.add("mw-pv-drop");over=t;if(gr)mwGridShow(gr.geo,gr.cell,drag.el);else mwGridHide();if(t||ts||gr)guideHide();else guideAt(e.clientX,e.clientY);});g.addEventListener("pointerup",function(e){if(!drag)return;var t=target(e.clientX,e.clientY);if(mwInGrid(t))t=null;var gr=t?null:gridFor(e.clientX,e.clientY),d=drag,ts=t||gr?null:mwTrayAt(e.clientX,e.clientY),s=t||ts||gr?null:side(e.clientX,e.clientY);mwTrayHide();guideHide();mwGridHide();drag=null;if(over)over.classList.remove("mw-pv-drop");over=null;d.el.style.pointerEvents="";d.el.style.zIndex="";d.el.style.opacity="";d.el.style.translate="";if(gr)parent.postMessage({mwGrid:{id:id(d.el),grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell}},"*");else if(t)parent.postMessage({mwPiece:{id:id(d.el),to:id(t),where:zone(t,e.clientX,e.clientY)}},"*");else if(ts)parent.postMessage({mwPiece:{id:id(d.el),toSlot:ts}},"*");else if(s&&s.whole)parent.postMessage({mwMove:{id:d.out.box.getAttribute("data-mw-move"),x:s.side==="start"?0:s.side==="end"?1:0.5,y:boxY(d.out)}},"*");else if(s)parent.postMessage({mwPiece:{id:id(d.el),side:s.side}},"*");else show(null);});var rs=null;sz.addEventListener("pointerdown",function(e){if(!gcur)return;var geo=mwGridGeo(gcur.parentElement);if(!geo)return;e.preventDefault();e.stopPropagation();rs={el:gcur,geo:geo,c:mwCellOf(gcur),cell:null};sz.setPointerCapture(e.pointerId);g.style.display="none";tb.style.display="none";});sz.addEventListener("pointermove",function(e){if(!rs)return;var c=rs.c,w=Math.max(1,Math.min(rs.geo.cols-c.c+1,mwNear(rs.geo.xs,e.clientX)-c.c+2)),h=Math.max(1,mwNear(rs.geo.ys,e.clientY)-c.r+2);while(w>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:Math.min(h,c.h)},rs.el).length)w--;while(h>1&&mwClash(rs.geo,{c:c.c,w:w,r:c.r,h:h},rs.el).length)h--;rs.cell={c:c.c,w:w,r:c.r,h:h};mwGridShow(rs.geo,rs.cell,rs.el,w+" by "+h);});sz.addEventListener("pointerup",function(){if(!rs)return;var r=rs;rs=null;mwGridHide();show(null);if(r.cell&&(r.cell.w!==r.c.w||r.cell.h!==r.c.h))parent.postMessage({mwGridSize:{id:id(r.el),w:r.cell.w,h:r.cell.h}},"*");});})();',Es=t=>`var mwSlots=${JSON.stringify(t).replace(/</g,"\\u003c")},mwSpots=[];function mwBox(el){for(var a=el;a&&a.nodeType===1;a=a.parentElement){var r=a.getBoundingClientRect();if(r.width>4&&r.height>4)return{a:a,r:r}}return null}function mwRect(id,m){var name=id.split(".")[1],vw=innerWidth,vh=innerHeight;if(name==="left"||name==="right"){var iw=document.getElementById("innerwrapper"),b=(iw||document.body).getBoundingClientRect(),w=Math.min(140,b.width/3),t=Math.max(b.top,8),bt=Math.min(b.bottom,vh-8);if(bt-t<60)return null;return{left:name==="left"?b.left:b.right-w,top:t,width:w,height:bt-t}}var p=mwBox(m.parentElement);if(!p)return null;var kids=[].filter.call(p.a.children,function(k){return k.tagName!=="MW-DROP"&&k.getClientRects().length});if((name==="sidestart"||name==="sideend")&&kids.length){var lo=Infinity,hi=-Infinity;kids.forEach(function(k){var q=k.getBoundingClientRect();lo=Math.min(lo,q.left);hi=Math.max(hi,q.right)});var L=name==="sidestart"?p.r.left+8:hi+8,R=name==="sidestart"?lo-8:p.r.right-8;if(R-L<40)return null;return{left:L,top:p.r.top+8,width:R-L,height:p.r.height-16}}if(!kids.length&&name!=="above"&&name!=="under"&&name!=="footer")return{left:p.r.left,top:p.r.top,width:p.r.width,height:Math.max(40,p.r.height)};var y=m.getBoundingClientRect().top;if(!y&&!m.getClientRects().length)return null;return{left:p.r.left,top:y-22,width:p.r.width,height:44}}function mwTrayShow(pid,kind){mwTrayHide();var sec=pid.split(".")[0],own=pid.split(".").slice(0,2).join("."),wrapper=sec==="header"||sec==="navigation";var list=mwSlots.filter(function(s){var ss=s.id.split(".")[0];return s.empty&&s.id!==own&&(ss===sec||(wrapper&&(ss==="header"||ss==="navigation")))&&(!kind||s.kinds.indexOf(kind)>=0)}),left=[];list.forEach(function(s){var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(!left.length)return;var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px";t.appendChild(b)});document.body.appendChild(t);}function mwTakes(from,to){var a=from.getAttribute("data-mw-piece"),b=to.getAttribute("data-mw-piece"),sa=a.split(".")[0],sb=b.split(".")[0];if(sa===sb)return true;var k=from.getAttribute("data-mw-kind"),s=null,id=b.split(".").slice(0,2).join(".");mwSlots.forEach(function(x){if(x.id===id)s=x});return !!s&&s.kinds.indexOf(k)>=0&&s.held.indexOf(k)<0}function mwTrayHide(){var t=document.getElementById("mw-pv-tray");if(t)t.remove();mwSpots.forEach(function(d){d.remove()});mwSpots=[];}function mwTrayAt(x,y){var hit=null,all=mwSpots.slice(),t=document.getElementById("mw-pv-tray");if(t)all=all.concat([].slice.call(t.querySelectorAll("[data-mw-to-slot]")));all.forEach(function(b){var r=b.getBoundingClientRect(),on=!hit&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;b.style.background=on?"rgba(47,111,208,.6)":b.className==="mw-pv-spot"?"rgba(47,111,208,.14)":"";if(on)hit=b.getAttribute("data-mw-to-slot")});return hit;}`,$s='var mwGO=null;function mwGridGeo(g){var cs=getComputedStyle(g);if(cs.display!=="grid")return null;var r=g.getBoundingClientRect(),n=function(v){return parseFloat(v)||0};var cw=cs.gridTemplateColumns.split(" ").map(n),rh=cs.gridTemplateRows.split(" ").map(n),gx=n(cs.columnGap),gy=n(cs.rowGap);var xs=[],x=r.left+n(cs.borderLeftWidth)+n(cs.paddingLeft);cw.forEach(function(w){xs.push([x,x+w]);x+=w+gx});var ys=[],y=r.top+n(cs.borderTopWidth)+n(cs.paddingTop);rh.forEach(function(h){ys.push([y,y+h]);y+=h+gy});var spare=Math.max(40,n(cs.getPropertyValue("--mw-rmin")));ys.push([y,y+spare]);return{g:g,r:r,xs:xs,ys:ys,cols:xs.length,bottom:y+spare}}function mwNear(a,v){for(var i=0;i<a.length-1;i++){if(v<(a[i][1]+a[i+1][0])/2)return i}return a.length-1}function mwCellOf(el){var s=el.style,n=function(k){return parseInt(s.getPropertyValue(k),10)||1};return{c:n("--mw-c"),w:n("--mw-w"),r:n("--mw-r"),h:n("--mw-h")}}function mwInGrid(el){return !!(el&&el.parentElement&&el.parentElement.hasAttribute("data-mw-grid")&&el.hasAttribute("data-mw-cell"))}function mwGridAt(x,y,kind,from){var best=null,area=Infinity;document.querySelectorAll("[data-mw-grid]").forEach(function(g){var geo=mwGridGeo(g);if(!geo||x<geo.r.left||x>geo.r.right||y<geo.r.top||y>geo.bottom)return;var gid=g.getAttribute("data-mw-grid"),s=null;mwSlots.forEach(function(q){if(q.id===gid)s=q});if(!s||(kind&&s.kinds.indexOf(kind)<0))return;if(from){var fid=from.getAttribute("data-mw-piece"),fs=fid.split(".")[0],gs=gid.split(".")[0],w=function(v){return v==="header"||v==="navigation"};if(fs!==gs&&!(w(fs)&&w(gs)))return;if(fid.split(".").slice(0,2).join(".")!==gid&&s.held.indexOf(kind)>=0)return}var a=geo.r.width*geo.r.height;if(a<area){area=a;best=geo}});return best}function mwSnap(geo,x,y,w,h,grab){w=Math.max(1,Math.min(geo.cols,w));h=Math.max(1,h);var gc=grab?grab[0]:Math.floor((w-1)/2),gr=grab?grab[1]:0;var c=mwNear(geo.xs,x)-gc,r=mwNear(geo.ys,y)-gr;c=Math.max(0,Math.min(geo.cols-w,c));r=Math.max(0,Math.min(geo.ys.length-1,r));return{c:c+1,w:w,r:r+1,h:h}}function mwClash(geo,cell,skip){var out=[];[].forEach.call(geo.g.children,function(k){if(k===skip||!k.hasAttribute("data-mw-cell"))return;var o=mwCellOf(k);if(o.c<cell.c+cell.w&&cell.c<o.c+o.w&&o.r<cell.r+cell.h&&cell.r<o.r+o.h)out.push(k)});return out}function mwFree(geo,x,y,skip){return !mwClash(geo,{c:mwNear(geo.xs,x)+1,w:1,r:mwNear(geo.ys,y)+1,h:1},skip).length}function mwFit(geo,x,y,cell,skip){var h=cell.h,w=cell.w;while(mwClash(geo,cell,skip).length&&(w>1||h>1)){if(h>1)h--;else w--;cell=mwSnap(geo,x,y,w,h,null)}return cell}function mwSpan(a,i,n){var last=a[Math.min(a.length-1,i+n-1)],extra=i+n-1>=a.length?(i+n-a.length)*44:0;return[a[Math.min(a.length-1,i)][0],last[1]+extra]}function mwGridHide(){if(mwGO){mwGO.box.remove();mwGO.hit.forEach(function(k){k.style.outline=""});mwGO=null}}function mwGridShow(geo,cell,skip,words){if(mwGO&&mwGO.g!==geo.g)mwGridHide();if(!mwGO){var b=document.createElement("div");b.id="mw-pv-grid";b.style.cssText="position:fixed;inset:0;z-index:2147483644;pointer-events:none";document.body.appendChild(b);mwGO={g:geo.g,box:b,hit:[]}}var b=mwGO.box;b.replaceChildren();geo.ys.forEach(function(ry,ri){geo.xs.forEach(function(cx){var d=document.createElement("div");d.style.cssText="position:fixed;box-sizing:border-box;border:1px dashed rgba(47,111,208,.55);background:rgba(47,111,208,"+(ri===geo.ys.length-1?".04":".08")+");left:"+cx[0]+"px;top:"+ry[0]+"px;width:"+(cx[1]-cx[0])+"px;height:"+(ry[1]-ry[0])+"px";b.appendChild(d)})});var hit=mwClash(geo,cell,skip);mwGO.hit.forEach(function(k){k.style.outline=""});hit.forEach(function(k){k.style.outline="3px solid #d35400"});mwGO.hit=hit;var X=mwSpan(geo.xs,cell.c-1,cell.w),Y=mwSpan(geo.ys,cell.r-1,cell.h),gh=document.createElement("div"),warn=hit.length>0,col=warn?"#d35400":"#2f6fd0";gh.textContent=warn?(hit.length===1?"1 piece goes to Waiting to be placed":hit.length+" pieces go to Waiting to be placed"):(words||"Drop here");gh.style.cssText="position:fixed;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:3px solid "+col+";border-radius:6px;background:"+(warn?"rgba(211,84,0,.28)":"rgba(47,111,208,.3)")+";color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;left:"+X[0]+"px;top:"+Y[0]+"px;width:"+(X[1]-X[0])+"px;height:"+(Y[1]-Y[0])+"px";b.appendChild(gh)}',As=`(function(){var pl=null,lit=null,marked=[];function sid(v){return v.split(".").slice(0,2).join(".")}function slotOf(v){var s=null;mwSlots.forEach(function(x){if(x.id===sid(v))s=x});return s}function heldIn(sec,k){return mwSlots.some(function(x){return x.id.split(".")[0]===sec&&x.held.indexOf(k)>=0})}function ok(s){return !!s&&s.kinds.indexOf(pl.kind)>=0&&!(pl.own&&heldIn(s.id.split(".")[0],pl.kind))}function zone(t,x,y){var r=t.getBoundingClientRect();if(y<r.top+r.height/4)return"above";if(y>r.bottom-r.height/4)return"below";return x<r.left+r.width/2?"before":"after"}function draw(){mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];var left=[];mwSlots.forEach(function(s){if(!ok(s))return;if(!s.empty){document.querySelectorAll("[data-mw-piece]").forEach(function(p){if(sid(p.getAttribute("data-mw-piece"))===s.id){p.style.outline="2px dashed #2f6fd0";marked.push(p)}});return}var m=document.querySelector('mw-drop[data-mw-slot="'+s.id+'"]'),r=m&&mwRect(s.id,m);if(!r||r.top>innerHeight||r.top+r.height<0){left.push(s);return}var d=document.createElement("div");d.className="mw-pv-spot";d.setAttribute("data-mw-to-slot",s.id);d.textContent=s.label;d.style.cssText="position:fixed;z-index:2147483645;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;border:2px dashed #2f6fd0;border-radius:8px;background:rgba(47,111,208,.14);color:#fff;font:600 13px/1.2 system-ui,sans-serif;text-shadow:0 0 3px #000;pointer-events:none;left:"+r.left+"px;top:"+r.top+"px;width:"+r.width+"px;height:"+r.height+"px";document.body.appendChild(d);mwSpots.push(d)});if(left.length){var t=document.createElement("div");t.id="mw-pv-tray";t.style.cssText="position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483646;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px;border-radius:10px;background:rgba(31,42,46,.94);color:#fff;font:14px/1.3 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.35)";t.appendChild(document.createTextNode("More empty spots:"));left.forEach(function(s){var b=document.createElement("span");b.setAttribute("data-mw-to-slot",s.id);b.textContent=s.label;b.style.cssText="padding:8px 12px;border:2px dashed #8fb6f0;border-radius:8px;cursor:pointer";t.appendChild(b)});document.body.appendChild(t)}}function piece(x,y){var e=document.elementFromPoint(x,y),t=e&&e.closest&&e.closest("[data-mw-piece]");return t&&ok(slotOf(t.getAttribute("data-mw-piece")))?t:null}function gridAt(x,y){var geo=mwGridAt(x,y,pl.kind,null);if(!geo||!ok(slotOf(geo.g.getAttribute("data-mw-grid")+".0")))return null;var cell=mwSnap(geo,x,y,Math.max(1,Math.round(geo.cols/2)),1,null);if(mwFree(geo,x,y,null))cell=mwFit(geo,x,y,cell,null);return{geo:geo,cell:cell}}function at(x,y){if(lit){lit.style.outline="2px dashed #2f6fd0";lit=null}var t=piece(x,y);if(mwInGrid(t))t=null;if(t){mwGridHide();mwTrayAt(-1,-1);t.style.outline="3px solid #2f6fd0";lit=t;return{to:t.getAttribute("data-mw-piece"),where:zone(t,x,y)}}var gr=gridAt(x,y);if(gr){mwTrayAt(-1,-1);mwGridShow(gr.geo,gr.cell,null);return{grid:gr.geo.g.getAttribute("data-mw-grid"),cell:gr.cell}}mwGridHide();var s=mwTrayAt(x,y);return s?{toSlot:s}:null}function end(){mwGridHide();mwTrayHide();marked.forEach(function(m){m.style.outline=""});marked=[];lit=null;pl=null;document.documentElement.style.cursor=""}function drop(x,y){var a=at(x,y);end();parent.postMessage({mwAdd:a},"*")}var st;addEventListener("scroll",function(){if(!pl)return;clearTimeout(st);st=setTimeout(draw,80)},true);addEventListener("message",function(e){if(e.source!==parent||!e.data)return;var d=e.data;if(d.mwPlace){pl={kind:String(d.mwPlace.kind),own:!!d.mwPlace.own};document.documentElement.style.cursor="copy";draw()}else if(d.mwPlaceEnd){end()}else if(pl&&d.mwPlaceAt){var y=d.mwPlaceAt.y;if(y<48)scrollBy(0,-24);else if(y>innerHeight-48)scrollBy(0,24);at(d.mwPlaceAt.x,y)}else if(pl&&d.mwPlaceDrop){drop(d.mwPlaceDrop.x,d.mwPlaceDrop.y)}});addEventListener("pointermove",function(e){if(pl&&e.pointerType==="mouse")at(e.clientX,e.clientY)},true);addEventListener("pointerdown",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("click",function(e){if(!pl)return;e.preventDefault();e.stopImmediatePropagation();drop(e.clientX,e.clientY)},true);addEventListener("keydown",function(e){if(pl&&e.key==="Escape"){end();parent.postMessage({mwAdd:null},"*")}},true);})();`,ym=".mw-pv-pick{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}.mw-pv-picked{outline:3px solid #ff2e88!important;outline-offset:2px!important}",qd=t=>`var cur=null;function alpha(c){if(c==="transparent")return 0;var i=c.indexOf("/");if(i>=0)return parseFloat(c.slice(i+1));if(c.indexOf("rgba(")===0)return parseFloat(c.slice(5,-1).split(",")[3]);return 1}function behind(x){var l=[];for(;x&&x.nodeType===1;x=x.parentElement){var c=getComputedStyle(x).backgroundColor,a=alpha(c);if(a>0)l.push(c);if(a>=1)return l}l.push("rgb(255, 255, 255)");return l}function at(t){while(t&&t.nodeType===1&&!t.hasAttribute("data-mw-el"))t=t.parentElement;return t&&t.nodeType===1?t:null}function show(a){document.querySelectorAll(".mw-pv-picked").forEach(function(x){x.classList.remove("mw-pv-picked")});if(a)document.querySelectorAll("[data-mw-el]").forEach(function(x){if(x.getAttribute("data-mw-el")===a)x.classList.add("mw-pv-picked")})}addEventListener("load",function(){show(${JSON.stringify(t)})});var tag=document.createElement("div");tag.id="mw-pv-tag";tag.setAttribute("aria-hidden","true");tag.style.cssText="position:fixed;z-index:2147483646;display:none;pointer-events:none;padding:2px 8px;border-radius:6px;background:#ff2e88;color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)";addEventListener("load",function(){document.body.appendChild(tag)});var KN=${JSON.stringify(pe).replace(/</g,"\\u003c")};function what(el){var t=el.tagName.toLowerCase();return t==="a"?"Link":t==="img"?"Picture":/^h[1-6]$/.test(t)?"Heading":t==="button"?"Button":t==="input"||t==="select"||t==="textarea"?"Box to type in":t==="p"||t==="span"||t==="b"||t==="i"||t==="em"||t==="strong"?"Words":t==="ul"||t==="ol"?"List":t==="li"?"List item":"Box"}function nameIt(el){var p=el.closest("[data-mw-piece]"),k=p&&KN[p.getAttribute("data-mw-kind")];if(p===el&&k)return k;return what(el)+(k?" in "+k:"")}function tagAt(el,x,y){if(!el){tag.style.display="none";return}tag.textContent=nameIt(el);tag.style.display="block";var w=tag.offsetWidth;tag.style.left=Math.max(4,Math.min(innerWidth-w-4,x+14))+"px";tag.style.top=Math.max(4,y-28)+"px"}document.addEventListener("mousemove",function(e){if(document.documentElement.style.cursor==="copy"){tagAt(null);return}tagAt(at(e.target),e.clientX,e.clientY)},true);document.addEventListener("mouseover",function(e){var el=at(e.target);if(cur)cur.classList.remove("mw-pv-pick");cur=el;if(el)el.classList.add("mw-pv-pick")},true);document.addEventListener("mouseleave",function(){if(cur)cur.classList.remove("mw-pv-pick");cur=null;tagAt(null)});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.querySelector(".mw-pv-picked")){show(null);parent.postMessage({mwUnpick:true},"*")}});addEventListener("click",function(e){var el=at(e.target);if(!el)return;e.preventDefault();e.stopImmediatePropagation();var chain=[];for(var x=el;x;x=at(x.parentElement)){var w=(x.textContent||"").trim().slice(0,60);chain.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:w,fg:getComputedStyle(x).color,bg:behind(x)});if(chain.length>12)break}var cs=getComputedStyle(el),n=function(v){return parseFloat(v)||0};chain[0].theme=document.documentElement.getAttribute("data-theme");chain[0].now={size:n(cs.fontSize),weight:n(cs.fontWeight),spacing:n(cs.letterSpacing),lineHeight:cs.lineHeight==="normal"?1.3:n(cs.lineHeight)/(n(cs.fontSize)||16),padX:n(cs.paddingLeft),padY:n(cs.paddingTop),radius:n(cs.borderTopLeftRadius),opacity:n(cs.opacity),color:cs.color,background:cs.backgroundColor};var up=at(el.parentElement);if(up){var pa=up.getAttribute("data-mw-el");var kids=[];for(var c=up.firstElementChild;c;c=c.nextElementSibling){var ca=c.getAttribute("data-mw-el");if(ca&&ca.indexOf(pa+".")===0&&ca.slice(pa.length+1).indexOf(".")<0)kids.push(Number(ca.slice(pa.length+1)))}var me=chain[0].a.indexOf(pa+".")===0?Number(chain[0].a.slice(pa.length+1)):NaN;if(me===me){chain[0].kids=kids;chain[0].me=me}}var pc=el.closest("[data-mw-piece]");show(chain[0].a);parent.postMessage({mwPick:{chain:chain,piece:pc?pc.getAttribute("data-mw-piece"):null}},"*")},true);addEventListener("submit",function(e){e.preventDefault();e.stopImmediatePropagation()},true);addEventListener("message",function(e){if(e.source===parent&&e.data&&"mwSelect" in e.data)show(e.data.mwSelect)});`;function Gd(t,e,o="",n=[],i=null){let r=o==="move",s=`<style>${ym}</style>`,a=um+(r?gm+wm:o==="handles"?Wd:o==="edit"?Wd+s:o==="pick"?s:""),l=r?ei(e).replace("<\/script>",`${Es(n)}${$s}${As}${vm}${bm}<\/script>`):o==="handles"?ei(e).replace("<\/script>",`${Es(n)}${$s}${As}${Ud}<\/script>`):o==="edit"?ei(e).replace("<\/script>",`${Es(n)}${$s}${As}${qd(i)}${Ud}<\/script>`):o==="pick"?ei(e).replace("<\/script>",`${qd(i)}<\/script>`):ei(e);return t.replace("</head>",`${a}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,`${l}</body>`)}async function oi(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Yd(){try{return!!(await oi("/api/me")).user}catch{return!1}}var Xd=()=>oi("/api/skins"),Kd=t=>oi(`/api/skins/${encodeURIComponent(t)}`),Zd=(t,e,o)=>oi("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Qd(e)})}),Jd=t=>oi(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function Ms(t){return!!t.images.background?.startsWith("blob:")}function Qd(t){if(!Ms(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Ts="musewith-preview-draft";function tu(){try{let t=JSON.parse(localStorage.getItem(Ts)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function ni(t){try{localStorage.setItem(Ts,JSON.stringify({...t,spec:Qd(t.spec)}))}catch{}}function ar(){try{localStorage.removeItem(Ts)}catch{}}var Do=matchMedia(Ls),xm="/skin-builder/preview/pack/",Rs=new Map;function mn(t){return Rs.has(t)||Rs.set(t,fetch(xm+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Rs.get(t)}var N={spec:"",page:"index",theme:"light",width:"desktop",zoom:!1,scroll:null,move:!1,picked:null},Ge=new Map,dr=[],K=t=>document.getElementById(t),At=()=>(Ge.has(N.spec)||Ge.set(N.spec,structuredClone((dr.find(t=>t.id===N.spec)??dr[0]).spec)),Ge.get(N.spec));addEventListener("message",t=>{let e=K("pv-frame");if(t.source!==e.contentWindow)return;typeof t.data?.mwScroll?.top=="number"&&(N.scroll=t.data.mwScroll);let o=t.data?.mwMove;if(o&&typeof o.id=="string"&&typeof o.x=="number"&&typeof o.y=="number"){let l=At();(l.tokens.positions??={})[o.id]={x:Math.min(1,Math.max(0,o.x)),y:Math.min(1,Math.max(0,o.y))},Bo?.(),Bt()}let n=t.data?.mwPiece;n&&typeof n.id=="string"&&(ku(n)&&Bo?.(),Bt());let i=t.data?.mwGrid;i&&typeof i.id=="string"&&typeof i.grid=="string"&&(Em(i.id,i.grid,i.cell)&&Bo?.(),Bt());let r=t.data?.mwGridSize;if(r&&typeof r.id=="string"&&($m(r.id,Number(r.w),Number(r.h))&&Bo?.(),Bt()),Fe&&"mwAdd"in(t.data??{})){let l=t.data.mwAdd,{entry:c,held:p}=Fe;Ie(!1),l&&wu(c,l,p)&&Bo?.(),Bt()}t.data?.mwUnpick&&N.picked&&(N.picked=null,fr?.());let s=t.data?.mwPick;if(!N.move&&Array.isArray(s?.chain)&&s.chain.length&&typeof s.chain[0].a=="string"&&(N.picked=Om(s.chain,typeof s.piece=="string"&&/^\w+\.\w+\.\d+$/.test(s.piece)?s.piece:void 0),fu?.()),typeof t.data?.mwFound=="number"&&ao){let l=t.data.mwFound===0?ao.pages.shift():void 0;l?(N.page=l,N.scroll=null,Bt()):ao=null}let a=t.data?.mwGo;(a==="index"||a==="forum"||a==="topic"||a==="profile"||a==="members")&&(N.page=a,N.scroll=null,Bt())});var xt={id:"",spec:null,list:[],max:25,member:!1},Pe=t=>K("pv-save-status").textContent=t,km=60,ur=new Map;function Ds(){let t=ur.get(N.spec);return t||ur.set(N.spec,t={undo:[],redo:[],last:JSON.stringify(At()),at:0}),t}function mu(){let t=Ds(),e=JSON.stringify(At());if(e===t.last)return;let o=Date.now();(o-t.at>700||!t.undo.length)&&(t.undo.push(t.last),t.undo.length>km&&t.undo.shift()),t.at=o,t.last=e,t.redo=[],ai()}function Cm(){ur.delete(N.spec),ai()}function lr(t){let e=Ds(),o=t?e.undo:e.redo,n=t?e.redo:e.undo,i=o.pop();i!==void 0&&(n.push(JSON.stringify(At())),Ge.set(N.spec,JSON.parse(i)),e.last=i,e.at=0,N.picked=null,ni({base:N.spec,...xt.id?{savedId:xt.id}:{},name:K("pv-name").value,spec:At()}),fr?.(),ai(),Bt())}function ai(){let t=ur.get(N.spec);K("pv-undo").disabled=!t?.undo.length,K("pv-redo").disabled=!t?.redo.length}var eu;function oe(){mu(),clearTimeout(eu),eu=setTimeout(()=>ni({base:N.spec,...xt.id?{savedId:xt.id}:{},name:K("pv-name").value,spec:At()}),400)}function pr(){if(K("pv-login").hidden=xt.member,K("pv-save-tools").hidden=!xt.member,!xt.member)return;K("pv-save").textContent=xt.id?"Save changes":"Save",K("pv-save-new").hidden=!xt.id,K("pv-delete").hidden=!xt.id;let t=K("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:xt.list.length?`Your saved skins (${xt.list.length} of ${xt.max})`:"No saved skins yet"}),...xt.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=xt.id,t.disabled=!xt.list.length}async function _s(){let t=await Xd();xt.list=t.skins,xt.max=t.max}function zs(t){for(let e of Wt){let o=t.parts[e],n=Se.find(r=>r.id===o.part),i=n?.slots??{};n&&vs(n,o);for(let r of["slots","layout","pieces","grid"]){let s=o[r];if(s){for(let a of Object.keys(s))a in i||delete s[a];Object.keys(s).length||delete o[r]}}}return t}async function ou(t,e){Pe("Opening\u2026");try{let o=await Kd(t);xt.id=o.id,xt.spec=structuredClone(o.spec),Ge.set(N.spec,zs(o.spec)),Cm(),K("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),ar(),Pe(`Opened ${o.name}.`)}catch(o){Pe(o.message)}pr(),e(),Bt()}async function nu(t){let e=K("pv-name"),o=e.value.trim()||At().board.name;e.value=o;let n=At();Pe("Saving\u2026");try{let i=await Zd(o,n,t?void 0:xt.id||void 0);xt.id=i.id,xt.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(i.id)}`),await _s(),ar(),Pe(`Saved ${i.name}.${Ms(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(i){Pe(i.message)}pr()}var ao=null;function iu(){ao&&K("pv-frame").contentWindow?.postMessage({mwFind:{hex:ao.hex,kind:ao.kind}},"*")}var Bo,fu,gu=new Map,Ps=12,ii={link:"Your own link",fact:"Your own fact",text:"Your own words"},Fe=null,No=!1,ru=0,hr=[],bu,fn=()=>K("pv-frame").contentWindow;function Sm(t){let e=At().parts[t],o=Object.entries(Se.find(a=>a.id===e.part)?.slots??{}),n=o.filter(([a,l])=>(e.slots?.[a]??l.default).length<Ps),i=new Set(o.flatMap(([a,l])=>[...e.slots?.[a]??l.default,...(e.grid?.[a]?.held??[]).map(c=>c.entry)].filter(c=>typeof c=="string"))),r=[...new Set(n.flatMap(([,a])=>a.kinds))],s=oo;return{own:r.filter(a=>!s.includes(a)&&!i.has(a)),custom:s.filter(a=>r.includes(a))}}function Lm(t){if(typeof t=="string")return pe[t]??t;let e=t;return e.label?`${ii[e.kind]}: ${e.label}`:e.text?`${ii[e.kind]}: ${e.text.slice(0,24)}`:ii[e.kind]}var mr=(t,e)=>Se.find(o=>o.id===At().parts[t].part)?.slots?.[e];function su(t,e){let o=At().parts[t];return Object.entries(Se.find(n=>n.id===o.part)?.slots??{}).some(([n,i])=>(o.slots?.[n]??i.default).includes(e)||(o.grid?.[n]?.held??[]).some(r=>r.entry===e))}var Fs=t=>!!t&&typeof t=="object"&&["c","w","r","h"].every(e=>Number.isInteger(t[e]));function si(t,e){let o=At().parts[t],n=mr(t,e);if(!n?.grid)return null;let i=o.slots?.[e]??n.default;return{st:ln(n.grid,i,o.grid?.[e]),cols:Ue(n.grid,i,o.grid?.[e]).cols}}function Em(t,e,o){if(!Fs(o))return!1;let[n,i,r]=t.split("."),[s,a]=e.split(".");if(!n||!i||!s||!a||!Wt.includes(s))return!1;let l=si(s,a);if(!l)return!1;let c=At().parts[s];if(n===s&&i===a){let M=Number(r);return l.st.list[M]?(_e(c,a,cn(l.st,M,o,l.cols)),oe(),!0):!1}let p=At().parts[n],d=mr(n,i),u=d?(p.slots?.[i]??d.default)[Number(r)]:void 0;if(u===void 0)return!1;let m=structuredClone(At().parts);if(!ku({id:t,toSlot:e}))return!1;let f=si(s,a),E=JSON.stringify(u),O=f?f.st.list.map(M=>JSON.stringify(M)).lastIndexOf(E):-1;return!f||O<0?(At().parts=m,!1):(_e(c,a,cn(f.st,O,o,f.cols)),oe(),!0)}function $m(t,e,o){let[n,i,r]=t.split(".");if(!n||!i||!Wt.includes(n))return!1;let s=si(n,i),a=Number(r);if(!s||!s.st.list[a])return!1;let l=Gn(s.st,a,e,o,s.cols);return l===s.st?!1:(_e(At().parts[n],i,l),oe(),!0)}function wu(t,e,o){if(o){let f=At().parts[o.section],E=mr(o.section,o.slot);if(!E?.grid)return!1;let O=ln(E.grid,f.slots?.[o.slot]??E.default,f.grid?.[o.slot]);if(!O.held[o.h]||JSON.stringify(O.held[o.h].entry)!==JSON.stringify(t))return!1;if(typeof e.grid=="string"&&e.grid===`${o.section}.${o.slot}`&&Fs(e.cell))return _e(f,o.slot,un(O,o.h,e.cell,Ue(E.grid,O.list,f.grid?.[o.slot]).cols)),oe(),!0;let M=structuredClone(f);return _e(f,o.slot,Ji(O,o.h)),wu(t,e)?!0:(At().parts[o.section]=M,!1)}if(typeof e.grid=="string"&&Fs(e.cell)){let[f,E]=e.grid.split(".");if(!f||!E||!Wt.includes(f))return!1;let O=At().parts[f],M=mr(f,E);if(!M?.grid||!M.kinds.includes(qe(t))||typeof t=="string"&&su(f,t))return!1;let I=ln(M.grid,O.slots?.[E]??M.default,O.grid?.[E]);return I.list.length>=Ps?!1:(_e(O,E,dn(I,t,e.cell,Ue(M.grid,I.list,O.grid?.[E]).cols)),oe(),!0)}let n=typeof e.to=="string"?e.to:typeof e.toSlot=="string"?e.toSlot:"",[i,r,s]=n.split(".");if(!i||!r||!Wt.includes(i))return!1;let a=At().parts[i],c=(Se.find(f=>f.id===a.part)?.slots??{})[r],p=qe(t);if(!c||!c.kinds.includes(p)||typeof t=="string"&&su(i,t))return!1;let d=a.slots?.[r]??c.default;if(d.length>=Ps)return!1;let u=[...ze(d,a.layout?.[r]),{items:[{entry:t}]}],m=e.where;if(typeof e.to=="string"&&(m==="before"||m==="after"||m==="above"||m==="below")){let f=pn(u,Number(s));f&&(u=gs(u,u.length-1,0,f[0],f[1],m))}return Ro(a,r,u,c.default),oe(),!0}function Os(t,e,o){Ie(!0),Fe={entry:t,chip:e,...o?{held:o}:{}},e?.setAttribute("aria-pressed","true"),fn()?.postMessage({mwPlace:{kind:qe(t),own:typeof t=="string"&&!o}},"*"),ri("Now click or tap where it goes in the preview. Spots that take it are outlined. Press Escape or tap the piece again to stop.")}function Ie(t){Fe&&(Fe.chip?.setAttribute("aria-pressed","false"),Fe=null,t&&fn()?.postMessage({mwPlaceEnd:!0},"*"),ri())}function ri(t){let e=document.querySelector("#pv-drawer .pv-drawer-note");e&&(e.textContent=t??"Drag a piece onto the page, or tap it and then tap where it goes. Spots that take it light up.")}function au(t,e){let o=K("pv-frame"),n=K("pv-fit").getBoundingClientRect();if(t<n.left||t>n.right||e<n.top||e>n.bottom)return null;let i=o.getBoundingClientRect(),r=i.width/(o.offsetWidth||1);return{x:(t-i.left)/r,y:(e-i.top)/r}}function lu(t,e,o,n){t.addEventListener("pointerdown",i=>{if(i.button!==0)return;let r=i.clientX,s=i.clientY,a=null,l=null;t.setPointerCapture(i.pointerId);let c=d=>{if(!a){if(Math.abs(d.clientX-r)<6&&Math.abs(d.clientY-s)<6||(l=e(),!l))return;Ie(!0),a=document.createElement("div"),a.className="pv-ghost",a.textContent=t.textContent,document.body.append(a),fn()?.postMessage({mwPlace:{kind:qe(l),own:typeof l=="string"&&!n}},"*"),Fe={entry:l,chip:null,...n?{held:n}:{}}}a.style.left=`${d.clientX}px`,a.style.top=`${d.clientY}px`;let u=au(d.clientX,d.clientY);u&&fn()?.postMessage({mwPlaceAt:u},"*")},p=d=>{if(t.removeEventListener("pointermove",c),t.removeEventListener("pointerup",p),t.removeEventListener("pointercancel",p),!a){d.type==="pointerup"&&o();return}a.remove();let u=d.type==="pointerup"?au(d.clientX,d.clientY):null;u?fn()?.postMessage({mwPlaceDrop:u},"*"):Ie(!0)};t.addEventListener("pointermove",c),t.addEventListener("pointerup",p),t.addEventListener("pointercancel",p)}),t.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),o())})}function vu(){let t=K("pv-drawer");if(t.hidden=!No,K("pv-add").setAttribute("aria-pressed",String(No)),!No)return;t.replaceChildren();let e=document.createElement("p");if(e.className="small pv-drawer-note",t.append(e),N.width==="phone"||Do.matches){e.textContent="Switch to Desktop or Tablet to add pieces. Phones get the look settings.";return}ri();let o=document.createElement("div");o.className="pv-drawer-form",o.hidden=!0;let n=!1,i=a=>{let l=document.createElement("div");l.className="pv-drawer-group",l.setAttribute("role","group"),l.setAttribute("aria-label",a);let c=document.createElement("h3");return c.textContent=a,l.append(c),t.append(l),l},r=(a,l,c)=>{let p=document.createElement("button");return p.type="button",p.className=`pv-chip ${c}`,p.textContent=l,p.setAttribute("aria-pressed","false"),a.append(p),p};for(let a of hr){let l=At().parts[a];for(let[c,p]of Object.entries(Se.find(d=>d.id===l.part)?.slots??{})){let d=p.grid?si(a,c):null;if(!d?.st.held.length)continue;n=!0;let u=i(`Waiting to be placed: ${ti[a]}`);u.classList.add("pv-drawer-held"),d.st.held.forEach((m,f)=>{let E=Lm(m.entry),O={section:a,slot:c,h:f},M=r(u,E,"pv-chip-own");if(lu(M,()=>m.entry,()=>Fe?.chip===M?Ie(!0):Os(m.entry,M,O),O),m.spot){let I=document.createElement("button");I.type="button",I.className="pv-chip pv-chip-back",I.textContent=`Put it where ${m.by?pe[m.by]??m.by:"the other piece"} was`,I.setAttribute("aria-label",`Put ${E} where ${I.textContent.slice(14)}`),I.addEventListener("click",()=>{let U=si(a,c);U?.st.held[f]&&(_e(At().parts[a],c,un(U.st,f,m.spot,U.cols)),oe(),Bo?.(),Bt())}),u.append(I)}})}}let s=new Set;for(let a of hr){let{own:l,custom:c}=Sm(a);for(let d of c)s.add(d);if(!l.length)continue;n=!0;let p=i(ti[a]);for(let d of l){let u=r(p,pe[d]??d,"pv-chip-own");lu(u,()=>d,()=>Fe?.chip===u?Ie(!0):Os(d,u))}}if(s.size){n=!0;let a=i("Your own pieces");for(let l of oo){if(!s.has(l))continue;let c=r(a,`${ii[l]}\u2026`,"pv-chip-mine");c.addEventListener("click",()=>{Ie(!0),ri(`${ii[l]}: fill this in, then click or tap where it goes in the preview.`),queueMicrotask(()=>o.querySelector("input, textarea")?.focus()),bu?.(o,l,p=>{o.hidden=!0,o.replaceChildren(),Os(p,c)},()=>{o.hidden=!0,o.replaceChildren(),ri()})})}}t.append(o),n||(e.textContent="Every piece the components on this page can take is already in place. Try another page, or take a piece out in the panel.")}var Am={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Mm={a:"link",img:"picture",p:"paragraph",ul:"list",ol:"list",li:"list item",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down label",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function yu(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,i]=e.split("/");return i==="wrapper"?Tm[n.split(".")[0]]??"Page":Am[i]??"Page"}let o=gu.get(e);return o?pe[o]??"Piece":"Piece"}var Tm={header:"Header",navigation:"Menu"};function cu(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${yu(t.a)}: ${Mm[t.tag]??"box"}${o?` "${o}"`:""}`}function xu(t){let e=i=>"#"+i.map(r=>Math.max(0,Math.min(255,Math.round(r))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(i=>Number(i)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var Is=t=>{let e=xu(t);return e&&e.alpha>0?e.hex:""};function Rm(t){if(!Array.isArray(t))return"";let e=t.map(n=>xu(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=Ye(o,e[n].hex,Math.min(1,e[n].alpha));return o}function du(t,e){let o=Is(String(t.fg??"")),n=Rm(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function Om(t,e){let o=t[0],n=o.now??{},i=r=>typeof n[r]=="number"&&Number.isFinite(n[r])?n[r]:0;return{address:o.a,name:cu(o),parents:t.slice(1).map(r=>({address:r.a,name:cu(r),seen:du(r,o.theme)})),seen:du(o,o.theme),now:{size:i("size"),weight:i("weight"),spacing:i("spacing"),lineHeight:Math.round(i("lineHeight")*20)/20,padX:i("padX"),padY:i("padY"),radius:i("radius"),opacity:i("opacity"),color:Is(String(n.color??"")),background:Is(String(n.background??""))},...Array.isArray(o.kids)&&typeof o.me=="number"?{kids:o.kids.filter(r=>Number.isInteger(r)),me:o.me}:{},phone:N.width==="phone",...e?{piece:e}:{}}}var Se=[];function ku(t){let[e,o,n]=t.id.split("."),i=At();if(!e||!o||!Wt.includes(e))return!1;let r=i.parts[e],s=Se.find(u=>u.id===r.part)?.slots?.[o]?.default;if(!s)return!1;let a=r.slots?.[o]??s,l=ze(a,r.layout?.[o]),c=pn(l,Number(n));if(!c)return!1;let p=u=>{let m=Se.find(M=>M.id===r.part)?.slots?.[u],f=l[c[0]].items[c[1]].entry,E=typeof f=="string"?f:f.kind;if(!m||!m.kinds.includes(E))return null;let O=r.slots?.[u]??m.default;return typeof f=="string"&&O.some(M=>M===E)?null:m},d=(u,m,f)=>{let E=["header","navigation"];if(!E.includes(e)||!E.includes(u)||u===e)return!1;let O=i.parts[u],M=Se.find(ct=>ct.id===O.part)?.slots?.[m],I=l[c[0]].items[c[1]].entry,U=typeof I=="string"?I:I.kind;if(!M||!M.kinds.includes(U))return!1;let Z=O.slots?.[m]??M.default;return typeof I=="string"&&Z.some(ct=>ct===U)?!1:(bs(r,o,s,Number(n),O,m,M.default,f),oe(),!0)};if(typeof t.toSlot=="string"){let[u,m]=t.toSlot.split(".");if(u&&m&&u!==e)return d(u,m);let f=u===e&&m&&m!==o?p(m):null;return f?(Yn(r,o,s,Number(n),m,f.default),oe(),!0):!1}if(typeof t.to=="string"&&["before","after","above","below"].includes(t.where)){let[u,m,f]=t.to.split(".");if(u&&m&&u!==e)return d(u,m,{index:Number(f),where:t.where});if(u===e&&m&&m!==o){let O=p(m);return O?(Yn(r,o,s,Number(n),m,O.default,{index:Number(f),where:t.where}),oe(),!0):!1}let E=u===e&&m===o?pn(l,Number(f)):null;if(!E)return!1;l=gs(l,c[0],c[1],E[0],E[1],t.where)}else if(t.side==="start"||t.side==="center"||t.side==="end"){l=l.map(f=>({...f,items:f.items.slice()}));let u=l[c[0]],[m]=u.items.splice(c[1],1);delete m.nudge,u.items.length?l.splice(c[0]+(c[1]===0?0:1),0,{align:t.side,items:[m]}):l[c[0]]={align:t.side,items:[m]}}else if(t.move==="up"||t.move==="down"||t.move==="left"||t.move==="right")l=Oo(l,c[0],c[1],t.move);else if(typeof t.dx=="number"&&typeof t.dy=="number"){let u=l[c[0]].items[c[1]],m=u.nudge??[0,0];u.nudge=[Math.max(-Kt,Math.min(Kt,Math.round(m[0]+t.dx))),Math.max(-Kt,Math.min(Kt,Math.round(m[1]+t.dy)))]}else return!1;return Ro(r,o,l,s),oe(),!0}var uu=0,Bs={},fr=null;async function Bt(){let t=++uu,e=K("pv-status");e.textContent="Loading\u2026";try{let o=At();Ds(),ai();let[n,i]=await Promise.all([mn("base.json"),mn(`pages/${N.page}.json`)]),r=Object.values(o.parts).map(U=>U.part),s={};await Promise.all(r.map(async U=>s[U]=await mn(`parts/${U}.json`)));for(let U of Object.values(s))for(let Z of Object.values(U.manifest.slots??{}))for(let[ct,mt]of Object.entries(Z.blocks))mt&&gu.set(mt,ct);if(t!==uu)return;let a={};for(let U of Wt){let Z=s[o.parts[U].part];Object.assign(a,wd(Z.manifest,o.parts[U],ct=>Z.blocks[ct]?.fields))}vd(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(Bs)&&(Bs=a,fr?.());let l=o.tokens.themes,c=!!l.light,p=!!l.dark;N.theme==="dark"&&!p&&(N.theme="light"),N.theme==="light"&&!c&&(N.theme="dark");for(let U of document.querySelectorAll("[data-theme-pick]")){let Z=U.dataset.themePick;U.hidden=Z==="dark"?!p:!c}let d=N.move&&N.width!=="phone",u=!d,m=!d&&N.width!=="phone"&&!Do.matches,{html:f}=Ed(o,{base:n,page:i,parts:s},N.page,{theme:N.theme,markPieces:d||m||u,inspect:u}),E=K("pv-frame"),O=[];if(d||m)for(let U of Wt){let Z=o.parts[U];for(let[ct,mt]of Object.entries(Se.find(Mt=>Mt.id===Z.part)?.slots??{})){let Mt=Z.slots?.[ct]??mt.default,X=(Z.grid?.[ct]?.held??[]).map(J=>J.entry);O.push({id:`${U}.${ct}`,label:mt.label,kinds:mt.kinds,empty:!Mt.length,held:[...Mt,...X].filter(J=>typeof J=="string")})}}hr=Wt.filter(U=>f.includes(`data-mw-piece="${U}.`)||f.includes(`data-mw-slot="${U}.`)),Ie(!1);let M=hr.reduce((U,Z)=>U+Object.values(o.parts[Z].grid??{}).reduce((ct,mt)=>ct+(mt.held?.length??0),0),0);M>ru&&(d||m)&&(No=!0),ru=M,vu(),E.srcdoc=Gd(Td(Md(f).html),N.scroll,d?"move":m?"edit":"pick",O,N.picked?.address??null),K("pv-style-note").hidden=d;let I=K("pv-move-note");I.hidden=!N.move,I.textContent=N.width==="phone"?"Switch to Desktop or Tablet to move things. On phones, boxes stack in their usual place.":f.includes("data-mw-move")||f.includes("data-mw-piece")?"Drag a dashed box to move it. Drop a piece on another piece to put it beside, above or below it. Drop it anywhere else to nudge it a little. Arrow keys work too.":"Nothing on this page can move yet. Try the Hero image header on the Index.",cr(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===N.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===N.theme));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===N.width));K("pv-move").setAttribute("aria-pressed",String(N.move))}var pu={desktop:1280,tablet:768,phone:375};function cr(){let t=K("pv-fit"),e=K("pv-frame"),o=K("pv-zoom"),n=t.parentElement,i=parseFloat(getComputedStyle(n).paddingLeft)+parseFloat(getComputedStyle(n).paddingRight),r=Math.max(200,n.clientWidth-i),s=N.width==="desktop"?Math.max(r,pu.desktop):pu[N.width],a=r<s,l=a&&!N.zoom?r/s:1,c=Math.round(innerHeight*(Do.matches?.42:.8));e.style.width=`${s}px`,e.style.height=`${Math.round(c/l)}px`,e.style.transform=l<1?`scale(${l})`:"",t.style.width=`${Math.min(r,s*l)}px`,t.style.height=`${c}px`,t.classList.toggle("pv-zoomed",a&&N.zoom),o.hidden=!a,o.setAttribute("aria-pressed",String(N.zoom)),o.textContent=N.zoom?"Fit to screen":"Zoom in"}var hu,_m=()=>{clearTimeout(hu),hu=setTimeout(()=>{Bt()},180)};async function zm(){let[t,e,o]=await Promise.all([mn("specs.json"),mn("parts.json"),mn("fonts.json")]);Se=e,dr=t,K("pv-frame").addEventListener("load",iu);let n=K("pv-spec");for(let d of t)n.append(Object.assign(document.createElement("option"),{value:d.id,textContent:d.name}));t.length===1&&(n.hidden=!0,n.previousElementSibling?.removeAttribute("for"),Object.assign(K("pv-base"),{hidden:!1,textContent:t[0].name})),N.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(N.theme="dark");let i=jd(K("pv-tune"),{parts:e,fonts:o.groups,spec:At,theme:()=>{let d=At().tokens.themes;return d[N.theme]||(N.theme=d.light?"light":"dark"),N.theme},change(d,u){ao=null,d(At()),u?i.redraw():i.refresh(),_m(),oe()},fieldRoles:()=>Bs,picked:()=>N.picked,pick(d){if(!d){N.picked=null,K("pv-frame").contentWindow?.postMessage({mwSelect:null},"*"),i.redraw();return}let u=N.picked;if(u?.address===d){i.redraw();return}let m=u?u.parents.findIndex(f=>f.address===d):-1;if(u&&m>=0)N.picked={address:d,name:u.parents[m].name,parents:u.parents.slice(m+1),now:{...u.now,padX:0,padY:0,radius:0,color:"",background:""},seen:u.parents[m].seen,phone:u.phone};else if(N.picked={address:d,name:yu(d),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:""},phone:N.width==="phone"},N.move){N.move=!1,i.redraw(),Bt();return}K("pv-frame").contentWindow?.postMessage({mwSelect:d},"*"),i.redraw()},showColor(d,u){ao={hex:d,kind:u,pages:["index","topic","profile","forum","members"].filter(m=>m!==N.page)},iu()},showPage(d){N.page!==d&&(N.page=d,N.scroll=null,Bt())},reset(){xt.spec?Ge.set(N.spec,structuredClone(xt.spec)):Ge.delete(N.spec),mu(),ar(),i.redraw(),Bt()}});fr=()=>i.redraw(),Bo=()=>{i.redraw(),oe()},bu=i.customPiece,K("pv-add").addEventListener("click",()=>{No=!No,No&&N.move&&(N.move=!1,Bt()),Ie(!0),vu()}),addEventListener("keydown",d=>{d.key==="Escape"&&(Fe?Ie(!0):N.picked&&!d.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(N.picked=null,fn()?.postMessage({mwSelect:null},"*"),i.redraw()))});let r=()=>i.redraw();xt.member=await Yd();let s=new URLSearchParams(location.search).get("skin"),a=tu();if(xt.member){await _s().catch(()=>{});let d=s??a?.savedId;d&&xt.list.some(u=>u.id===d)&&(await ou(d,r),a&&a.savedId===d&&(Ge.set(N.spec,zs(a.spec)),K("pv-name").value=a.name,ni(a),Pe("Your unsaved changes are back. Press Save changes to keep them.")))}!xt.id&&a&&!a.savedId&&dr.some(d=>d.id===a.base)&&(N.spec=a.base,n.value=a.base,Ge.set(N.spec,zs(a.spec)),K("pv-name").value=a.name,ni(a),Pe(xt.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),pr(),K("pv-name").addEventListener("input",oe),K("pv-save").addEventListener("click",()=>{nu(!1)}),K("pv-save-new").addEventListener("click",()=>{nu(!0)}),K("pv-saved").addEventListener("change",d=>{let u=d.target.value;u&&ou(u,r)}),K("pv-delete").addEventListener("click",async()=>{let d=K("pv-name").value||"this skin";if(!(!xt.id||!confirm(`Delete ${d}? This can't be undone.`))){try{await Jd(xt.id),xt.id="",xt.spec=null,history.replaceState(null,"",location.pathname),await _s(),oe(),Pe(`Deleted ${d}. What's on screen stays until you leave or press Undo all changes.`)}catch(u){Pe(u.message)}pr()}}),K("pv-zoom").addEventListener("click",()=>{N.zoom=!N.zoom,cr()}),new ResizeObserver(()=>cr()).observe(K("pv-fit").parentElement);let l=()=>{K("pv-move").hidden=Do.matches,K("pv-add").hidden=Do.matches,Do.matches&&N.move&&(N.move=!1,Bt()),cr()};Do.addEventListener("change",l),l();let c="musewith-preview-tips";try{K("pv-tips").hidden=localStorage.getItem(c)==="seen"}catch{K("pv-tips").hidden=!1}K("pv-tips-ok").addEventListener("click",()=>{K("pv-tips").hidden=!0;try{localStorage.setItem(c,"seen")}catch{}}),K("pv-undo").addEventListener("click",()=>lr(!0)),K("pv-redo").addEventListener("click",()=>lr(!1));let p=d=>{if(!(d.ctrlKey||d.metaKey))return!1;let u=d.key.toLowerCase();if(u==="z")lr(!d.shiftKey);else if(u==="y")lr(!1);else return!1;return!0};addEventListener("keydown",d=>{let u=d.target;u&&(u.closest("input, textarea, [contenteditable]")||u.tagName==="WA-INPUT")||p(d)&&d.preventDefault()}),addEventListener("message",d=>{d.source===K("pv-frame").contentWindow&&d.data?.mwKey&&p(d.data.mwKey)}),ai(),K("pv-move").addEventListener("click",()=>{N.move=!N.move,N.move&&(N.picked=null,i.redraw()),Bt()}),fu=()=>{i.redraw(),K("pv-tune").scrollTo({top:0})},n.addEventListener("change",()=>{N.spec=n.value,N.scroll=null,i.redraw(),Bt()}),document.addEventListener("click",d=>{let u=d.target.closest(".pv-tools button");if(u){if(u.dataset.page)N.page=u.dataset.page,N.scroll=null;else if(u.dataset.themePick)N.theme=u.dataset.themePick;else if(u.dataset.width)N.width=u.dataset.width,N.zoom=!1;else return;i.redraw(),Bt()}}),await Bt(),i.redraw()}zm();})();
