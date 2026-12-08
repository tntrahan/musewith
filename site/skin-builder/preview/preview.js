"use strict";(()=>{function mr(t){let e=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(t);if(!e)throw new Error(`Not a 6-digit hex color: ${t}`);return{r:parseInt(e[1],16),g:parseInt(e[2],16),b:parseInt(e[3],16)}}function rn(t){let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}function zi(t){let{r:e,g:o,b:n}=mr(t);return .2126*rn(e)+.7152*rn(o)+.0722*rn(n)}function It(t,e){let o=zi(t),n=zi(e),[r,i]=o>=n?[o,n]:[n,o];return(r+.05)/(i+.05)}function sn(t){let{r:e,g:o,b:n}=mr(t),r=rn(e),i=rn(o),s=rn(n),a=(r*.4124+i*.3576+s*.1805)/.95047,l=r*.2126+i*.7152+s*.0722,c=(r*.0193+i*.1192+s*.9505)/1.08883,d=f=>f>.008856?Math.cbrt(f):7.787*f+16/116,u=d(a),p=d(l),g=d(c);return{l:116*p-16,a:500*(u-p),b:200*(p-g)}}function la({r:t,g:e,b:o}){let n=r=>Math.round(Math.max(0,Math.min(255,r))).toString(16).padStart(2,"0");return`#${n(t)}${n(e)}${n(o)}`}function po(t,e,o){let n=mr(t),r=mr(e);return la({r:n.r+(r.r-n.r)*o,g:n.g+(r.g-n.g)*o,b:n.b+(r.b-n.b)*o})}function an(t,e,o=4.5){let r=e.every(i=>zi(i)<.18)?"#ffffff":"#000000";for(let i=0;i<=100;i++){let s=po(t,r,i/100);if(e.every(a=>It(s,a)>=o))return s}return r}function Lo(t,e,o,n=4.5){for(let r=0;r<=100;r++){let i=po(t,o,r/100);if(e.every(s=>It(i,s)>=n))return i}return null}function fr(t){let e=(t.l+16)/116,o=e+t.a/500,n=e-t.b/200,r=p=>p**3>.008856?p**3:(p-16/116)/7.787,i=r(o)*.95047,s=r(e),a=r(n)*1.08883,l=[i*3.2406+s*-1.5372+a*-.4986,i*-.9689+s*1.8758+a*.0415,i*.0557+s*-.204+a*1.057],[c,d,u]=l.map(p=>{let g=Math.max(0,Math.min(1,p));return 255*(g<=.0031308?12.92*g:1.055*g**(1/2.4)-.055)});return la({r:c,g:d,b:u})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ca=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var da=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var gr=globalThis,br=gr.ShadowRoot&&(gr.ShadyCSS===void 0||gr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pi=Symbol(),pa=new WeakMap,Rn=class{constructor(e,o,n){if(this._$cssResult$=!0,n!==Pi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(br&&e===void 0){let n=o!==void 0&&o.length===1;n&&(e=pa.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&pa.set(o,e))}return e}toString(){return this.cssText}},ua=t=>new Rn(typeof t=="string"?t:t+"",void 0,Pi),nt=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((n,r,i)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[i+1],t[0]);return new Rn(o,t,Pi)},ha=(t,e)=>{if(br)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let n=document.createElement("style"),r=gr.litNonce;r!==void 0&&n.setAttribute("nonce",r),n.textContent=o.cssText,t.appendChild(n)}},Ii=br?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let n of e.cssRules)o+=n.cssText;return ua(o)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:yu,defineProperty:xu,getOwnPropertyDescriptor:ku,getOwnPropertyNames:Cu,getOwnPropertySymbols:Su,getPrototypeOf:Lu}=Object,wr=globalThis,ma=wr.trustedTypes,Eu=ma?ma.emptyScript:"",$u=wr.reactiveElementPolyfillSupport,_n=(t,e)=>t,On={toAttribute(t,e){switch(e){case Boolean:t=t?Eu:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},vr=(t,e)=>!yu(t,e),fa={attribute:!0,type:String,converter:On,reflect:!1,useDefault:!1,hasChanged:vr};Symbol.metadata??=Symbol("metadata"),wr.litPropertyMetadata??=new WeakMap;var Ke=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=fa){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,o);r!==void 0&&xu(this.prototype,e,r)}}static getPropertyDescriptor(e,o,n){let{get:r,set:i}=ku(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let a=r?.call(this);i?.call(this,s),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??fa}static _$Ei(){if(this.hasOwnProperty(_n("elementProperties")))return;let e=Lu(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(_n("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(_n("properties"))){let o=this.properties,n=[...Cu(o),...Su(o)];for(let r of n)this.createProperty(r,o[r])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[n,r]of o)this.elementProperties.set(n,r)}this._$Eh=new Map;for(let[o,n]of this.elementProperties){let r=this._$Eu(o,n);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let r of n)o.unshift(Ii(r))}else e!==void 0&&o.push(Ii(e));return o}static _$Eu(e,o){let n=o.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let n of o.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ha(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,n){this._$AK(e,n)}_$ET(e,o){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute!==void 0?n.converter:On).toAttribute(o,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,o){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=n.getPropertyOptions(r),s=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:On;this._$Em=r;let a=s.fromAttribute(o,i.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,o,n,r=!1,i){if(e!==void 0){let s=this.constructor;if(r===!1&&(i=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??vr)(i,o)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,o,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:n,reflect:r,wrapped:i},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),i!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(o=void 0),this._$AL.set(e,o)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[r,i]of n){let{wrapped:s}=i,a=this[r];s!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,i,a)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(o)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};Ke.elementStyles=[],Ke.shadowRootOptions={mode:"open"},Ke[_n("elementProperties")]=new Map,Ke[_n("finalized")]=new Map,$u?.({ReactiveElement:Ke}),(wr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Di=globalThis,ga=t=>t,yr=Di.trustedTypes,ba=yr?yr.createPolicy("lit-html",{createHTML:t=>t}):void 0,Bi="$lit$",Ye=`lit$${Math.random().toFixed(9).slice(2)}$`,Ni="?"+Ye,Au=`<${Ni}>`,Ao=document,Pn=()=>Ao.createComment(""),In=t=>t===null||typeof t!="object"&&typeof t!="function",Hi=Array.isArray,Ca=t=>Hi(t)||typeof t?.[Symbol.iterator]=="function",Fi=`[ 	
\f\r]`,zn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,wa=/-->/g,va=/>/g,Eo=RegExp(`>|${Fi}(?:([^\\s"'>=/]+)(${Fi}*=${Fi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ya=/'/g,xa=/"/g,Sa=/^(?:script|style|textarea|title)$/i,Vi=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),Y=Vi(1),La=Vi(2),Ea=Vi(3),jt=Symbol.for("lit-noChange"),kt=Symbol.for("lit-nothing"),ka=new WeakMap,$o=Ao.createTreeWalker(Ao,129);function $a(t,e){if(!Hi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ba!==void 0?ba.createHTML(e):e}var Aa=(t,e)=>{let o=t.length-1,n=[],r,i=e===2?"<svg>":e===3?"<math>":"",s=zn;for(let a=0;a<o;a++){let l=t[a],c,d,u=-1,p=0;for(;p<l.length&&(s.lastIndex=p,d=s.exec(l),d!==null);)p=s.lastIndex,s===zn?d[1]==="!--"?s=wa:d[1]!==void 0?s=va:d[2]!==void 0?(Sa.test(d[2])&&(r=RegExp("</"+d[2],"g")),s=Eo):d[3]!==void 0&&(s=Eo):s===Eo?d[0]===">"?(s=r??zn,u=-1):d[1]===void 0?u=-2:(u=s.lastIndex-d[2].length,c=d[1],s=d[3]===void 0?Eo:d[3]==='"'?xa:ya):s===xa||s===ya?s=Eo:s===wa||s===va?s=zn:(s=Eo,r=void 0);let g=s===Eo&&t[a+1].startsWith("/>")?" ":"";i+=s===zn?l+Au:u>=0?(n.push(c),l.slice(0,u)+Bi+l.slice(u)+Ye+g):l+Ye+(u===-2?a:g)}return[$a(t,i+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),n]},Fn=class t{constructor({strings:e,_$litType$:o},n){let r;this.parts=[];let i=0,s=0,a=e.length-1,l=this.parts,[c,d]=Aa(e,o);if(this.el=t.createElement(c,n),$o.currentNode=this.el.content,o===2||o===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=$o.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(let u of r.getAttributeNames())if(u.endsWith(Bi)){let p=d[s++],g=r.getAttribute(u).split(Ye),f=/([.?@])?(.*)/.exec(p);l.push({type:1,index:i,name:f[2],strings:g,ctor:f[1]==="."?kr:f[1]==="?"?Cr:f[1]==="@"?Sr:To}),r.removeAttribute(u)}else u.startsWith(Ye)&&(l.push({type:6,index:i}),r.removeAttribute(u));if(Sa.test(r.tagName)){let u=r.textContent.split(Ye),p=u.length-1;if(p>0){r.textContent=yr?yr.emptyScript:"";for(let g=0;g<p;g++)r.append(u[g],Pn()),$o.nextNode(),l.push({type:2,index:++i});r.append(u[p],Pn())}}}else if(r.nodeType===8)if(r.data===Ni)l.push({type:2,index:i});else{let u=-1;for(;(u=r.data.indexOf(Ye,u+1))!==-1;)l.push({type:7,index:i}),u+=Ye.length-1}i++}}static createElement(e,o){let n=Ao.createElement("template");return n.innerHTML=e,n}};function Mo(t,e,o=t,n){if(e===jt)return e;let r=n!==void 0?o._$Co?.[n]:o._$Cl,i=In(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(t),r._$AT(t,o,n)),n!==void 0?(o._$Co??=[])[n]=r:o._$Cl=r),r!==void 0&&(e=Mo(t,r._$AS(t,e.values),r,n)),e}var xr=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:n}=this._$AD,r=(e?.creationScope??Ao).importNode(o,!0);$o.currentNode=r;let i=$o.nextNode(),s=0,a=0,l=n[0];for(;l!==void 0;){if(s===l.index){let c;l.type===2?c=new ln(i,i.nextSibling,this,e):l.type===1?c=new l.ctor(i,l.name,l.strings,this,e):l.type===6&&(c=new Lr(i,this,e)),this._$AV.push(c),l=n[++a]}s!==l?.index&&(i=$o.nextNode(),s++)}return $o.currentNode=Ao,r}p(e){let o=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,o),o+=n.strings.length-2):n._$AI(e[o])),o++}},ln=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,n,r){this.type=2,this._$AH=kt,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=Mo(this,e,o),In(e)?e===kt||e==null||e===""?(this._$AH!==kt&&this._$AR(),this._$AH=kt):e!==this._$AH&&e!==jt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ca(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==kt&&In(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ao.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:n}=e,r=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Fn.createElement($a(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(o);else{let i=new xr(r,this),s=i.u(this.options);i.p(o),this.T(s),this._$AH=i}}_$AC(e){let o=ka.get(e.strings);return o===void 0&&ka.set(e.strings,o=new Fn(e)),o}k(e){Hi(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,n,r=0;for(let i of e)r===o.length?o.push(n=new t(this.O(Pn()),this.O(Pn()),this,this.options)):n=o[r],n._$AI(i),r++;r<o.length&&(this._$AR(n&&n._$AB.nextSibling,r),o.length=r)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let n=ga(e).nextSibling;ga(e).remove(),e=n}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},To=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,n,r,i){this.type=1,this._$AH=kt,this._$AN=void 0,this.element=e,this.name=o,this._$AM=r,this.options=i,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=kt}_$AI(e,o=this,n,r){let i=this.strings,s=!1;if(i===void 0)e=Mo(this,e,o,0),s=!In(e)||e!==this._$AH&&e!==jt,s&&(this._$AH=e);else{let a=e,l,c;for(e=i[0],l=0;l<i.length-1;l++)c=Mo(this,a[n+l],o,l),c===jt&&(c=this._$AH[l]),s||=!In(c)||c!==this._$AH[l],c===kt?e=kt:e!==kt&&(e+=(c??"")+i[l+1]),this._$AH[l]=c}s&&!r&&this.j(e)}j(e){e===kt?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},kr=class extends To{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===kt?void 0:e}},Cr=class extends To{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==kt)}},Sr=class extends To{constructor(e,o,n,r,i){super(e,o,n,r,i),this.type=5}_$AI(e,o=this){if((e=Mo(this,e,o,0)??kt)===jt)return;let n=this._$AH,r=e===kt&&n!==kt||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==kt&&(n===kt||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Lr=class{constructor(e,o,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Mo(this,e)}},Ma={M:Bi,P:Ye,A:Ni,C:1,L:Aa,R:xr,D:Ca,V:Mo,I:ln,H:To,N:Cr,U:Sr,B:kr,F:Lr},Mu=Di.litHtmlPolyfillSupport;Mu?.(Fn,ln),(Di.litHtmlVersions??=[]).push("3.3.3");var Ta=(t,e,o)=>{let n=o?.renderBefore??e,r=n._$litPart$;if(r===void 0){let i=o?.renderBefore??null;n._$litPart$=r=new ln(e.insertBefore(Pn(),i),i,void 0,o??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ji=globalThis,uo=class extends Ke{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ta(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return jt}};uo._$litElement$=!0,uo.finalized=!0,ji.litElementHydrateSupport?.({LitElement:uo});var Tu=ji.litElementPolyfillSupport;Tu?.({LitElement:uo});(ji.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ra=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ru(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Ro(t,e,o="vertical",n="smooth"){let r=Ru(t,e),i=r.top+e.scrollTop,s=r.left+e.scrollLeft,a=e.scrollLeft,l=e.scrollLeft+e.offsetWidth,c=e.scrollTop,d=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<a?e.scrollTo({left:s,behavior:n}):s+t.clientWidth>l&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:n})),(o==="vertical"||o==="both")&&(i<c?e.scrollTo({top:i,behavior:n}):i+t.clientHeight>d&&e.scrollTo({top:i-e.offsetHeight+t.clientHeight,behavior:n}))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function rt(t,e){let o={waitUntilFirstUpdate:!1,...e};return(n,r)=>{let{update:i}=n,s=Array.isArray(t)?t:[t];n.update=function(a){s.forEach(l=>{let c=l;if(a.has(c)){let d=a.get(c),u=this[c];d!==u&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](d,u)}}),i.call(this,a)}}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _u=Object.defineProperty,Ou=Object.getOwnPropertyDescriptor,_a=t=>{throw TypeError(t)},m=(t,e,o,n)=>{for(var r=n>1?void 0:n?Ou(e,o):e,i=t.length-1,s;i>=0;i--)(s=t[i])&&(r=(n?s(e,o,r):s(r))||r);return n&&r&&_u(e,o,r),r},Oa=(t,e,o)=>e.has(t)||_a("Cannot "+o),za=(t,e,o)=>(Oa(t,e,"read from private field"),o?o.call(t):e.get(t)),Pa=(t,e,o)=>e.has(t)?_a("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),Ia=(t,e,o,n)=>(Oa(t,e,"write to private field"),n?n.call(t,o):e.set(t,o),o);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var wt=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var zu={attribute:!0,type:String,converter:On,reflect:!1,hasChanged:vr},Pu=(t=zu,e,o)=>{let{kind:n,metadata:r}=o,i=globalThis.litPropertyMetadata.get(r);if(i===void 0&&globalThis.litPropertyMetadata.set(r,i=new Map),n==="setter"&&((t=Object.create(t)).wrapped=!0),i.set(o.name,t),n==="accessor"){let{name:s}=o;return{set(a){let l=e.get.call(this);e.set.call(this,a),this.requestUpdate(s,l,t,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,t,a),a}}}if(n==="setter"){let{name:s}=o;return function(a){let l=this[s];e.call(this,a),this.requestUpdate(s,l,t,!0,a)}}throw Error("Unsupported decorator location: "+n)};function y(t){return(e,o)=>typeof o=="object"?Pu(t,e,o):((n,r,i)=>{let s=r.hasOwnProperty(i);return r.constructor.createProperty(i,n),s?Object.getOwnPropertyDescriptor(r,i):void 0})(t,e,o)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function _t(t){return y({...t,state:!0,attribute:!1})}/**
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
 */function ot(t,e){return(o,n,r)=>{let i=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:a}=typeof n=="object"?o:r??(()=>{let l=Symbol();return{get(){return this[l]},set(c){this[l]=c}}})();return _o(o,n,{get(){let l=s.call(this);return l===void 0&&(l=i(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return _o(o,n,{get(){return i(this)}})}}/**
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
 *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Iu=nt`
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
`,Fu=/;\s+$/;function Du(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Fa(t){let{property:e,value:o,element:n}=t;if(o){let r=n.getAttribute("style")||"";r&&(r.match(Fu)||(r+=";"),r+=" ");let i=`${e}: ${o}`;return r.includes(i)?void 0:`${r}${i};`}return null}var Er,Ct=class extends uo{constructor(){super(),Pa(this,Er,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(n){if(String(n).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw n}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Iu,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){za(this,Er)||(this.constructor.elementProperties.forEach((n,r)=>{n.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Ia(this,Er,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=Fa({property:Du(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=Fa({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Er=new WeakMap;m([y()],Ct.prototype,"dir",2);m([y()],Ct.prototype,"lang",2);m([y({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ct.prototype,"didSSR",2);var Wi=new Set,cn=new Map,Je,Ui="ltr",qi="en",Da=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Da){let t=new MutationObserver(Ba);Ui=document.documentElement.dir||"ltr",qi=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Dn(...t){t.map(e=>{let o=e.$code.toLowerCase();cn.has(o)?cn.set(o,Object.assign(Object.assign({},cn.get(o)),e)):cn.set(o,e),Je||(Je=e)}),Ba()}function Ba(){Da&&(Ui=document.documentElement.dir||"ltr",qi=document.documentElement.lang||navigator.language),[...Wi.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var $r=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Wi.add(this.host)}hostDisconnected(){Wi.delete(this.host)}dir(){return`${this.host.dir||Ui}`.toLowerCase()}lang(){let e=`${this.host.lang||qi}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Je?Je.$code.toLowerCase():"en"}}getTranslationData(e){var o,n;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=r.language.toLowerCase(),s=(n=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&n!==void 0?n:"",a=cn.get(`${i}-${s}`),l=cn.get(i);return{locale:r,language:i,region:s,primary:a,secondary:l}}exists(e,o){var n;let{primary:r,secondary:i}=this.getTranslationData((n=o.lang)!==null&&n!==void 0?n:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[e]||i&&i[e]||o.includeFallback&&Je&&Je[e])}term(e,...o){let{primary:n,secondary:r}=this.getTranslationData(this.lang()),i;if(n&&n[e])i=n[e];else if(r&&r[e])i=r[e];else if(Je&&Je[e])i=Je[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof i=="function"?i(...o):i}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,n){return new Intl.RelativeTimeFormat(this.lang(),n).format(e,o)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Na={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Dn(Na);var Ha=Na;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ft=class extends $r{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Dn(Ha);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var de={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ho=t=>(...e)=>({_$litDirective$:t,values:e}),Fe=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,n){this._$Ct=e,this._$AM=o,this._$Ci=n}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var St=ho(class extends Fe{constructor(t){if(super(t),t.type!==de.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(n=>n!=="")));for(let n in e)e[n]&&!this.nt?.has(n)&&this.st.add(n);return this.render(e)}let o=t.element.classList;for(let n of this.st)n in e||(o.remove(n),this.st.delete(n));for(let n in e){let r=!!e[n];r===this.st.has(n)||this.nt?.has(n)||(r?(o.add(n),this.st.add(n)):(o.remove(n),this.st.delete(n)))}return jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ne=class extends Ct{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new Ft(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let n=e.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);n&&n.closest("wa-tab-group")===this&&this.setActiveTab(n)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,n)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Ro(this.activeTab,this.nav,"horizontal","auto"),n.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.tabs.find(a=>a.matches(":focus")),i=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(i?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let a=this.tabs.findIndex(l=>l===r);s=this.findNextFocusableTab(a,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(a=>{a.tabIndex=a===s?0:-1}),["top","bottom"].includes(this.placement)&&Ro(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,n=e==="forward"?1:-1,r=t+n;for(;t<this.tabs.length;){if(o=this.tabs[r]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=n}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(n=>{n.active=n===this.activeTab,n.tabIndex=n===this.activeTab?0:-1}),this.panels.forEach(n=>n.active=n.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Ro(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new ca({name:o.panel})),this.dispatchEvent(new da({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Y`
      <div
        part="base tab-group"
        class=${St({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?Y`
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

          ${this.hasScrollControls?Y`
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
    `}};ne.css=Ra;m([ot(".tab-group")],ne.prototype,"tabGroup",2);m([ot(".body slot")],ne.prototype,"defaultSlot",2);m([ot(".nav")],ne.prototype,"nav",2);m([_t()],ne.prototype,"hasScrollControls",2);m([y({reflect:!0})],ne.prototype,"active",2);m([y()],ne.prototype,"placement",2);m([y()],ne.prototype,"activation",2);m([y({attribute:"without-scroll-controls",type:Boolean})],ne.prototype,"withoutScrollControls",2);m([rt("active")],ne.prototype,"updateActiveTab",1);m([rt("withoutScrollControls",{waitUntilFirstUpdate:!0})],ne.prototype,"updateScrollControls",1);ne=m([wt("wa-tab-group")],ne);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Va=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bu=0,mo=class extends Ct{constructor(){super(...arguments),this.attrId=++Bu,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return Y`
      <div
        part="base tab-panel"
        class=${St({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};mo.css=Va;m([y({reflect:!0})],mo.prototype,"name",2);m([y({type:Boolean,reflect:!0})],mo.prototype,"active",2);m([y({reflect:!0})],mo.prototype,"role",2);m([rt("active")],mo.prototype,"handleActiveChange",1);mo=m([wt("wa-tab-panel")],mo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ja=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Nu=0,pe=class extends Ct{constructor(){super(...arguments),this.attrId=++Nu,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,Y`
      <div
        part="base tab"
        class=${St({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};pe.css=ja;m([ot(".tab")],pe.prototype,"tab",2);m([y({reflect:!0})],pe.prototype,"panel",2);m([y({type:Boolean,reflect:!0})],pe.prototype,"active",2);m([y({type:Boolean,reflect:!0})],pe.prototype,"disabled",2);m([y({type:Number,reflect:!0})],pe.prototype,"tabIndex",2);m([y({reflect:!0})],pe.prototype,"slot",2);m([y({reflect:!0})],pe.prototype,"role",2);m([rt("active")],pe.prototype,"handleActiveChange",1);m([rt("disabled")],pe.prototype,"handleDisabledChange",1);pe=m([wt("wa-tab")],pe);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ar=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let n=!0;if("checkValidity"in e&&(n=e.checkValidity()),n)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let r in e.validity){if(r==="valid")continue;let i=r;e.validity[i]&&o.invalidKeys.push(i)}return o}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mr=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Hu=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Nt=class extends Ct{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Mr))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Hu()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],n=t[2];n||(n=this.validationTarget),this.internals.setValidity(e,o,n||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,n="";for(let r of t){let{isValid:i,message:s,invalidKeys:a}=r.checkValidity(this);i||(n||(n=s),a?.length>=0&&a.forEach(l=>e[l]=!0))}n||(n=this.validationMessage),this.setValidity(e,n,o)}};Nt.formAssociated=!0;m([y({reflect:!0})],Nt.prototype,"name",2);m([y({type:Boolean})],Nt.prototype,"disabled",2);m([y({state:!0,attribute:!1})],Nt.prototype,"valueHasChanged",2);m([y({state:!0,attribute:!1})],Nt.prototype,"hasInteracted",2);m([y({attribute:"custom-error",reflect:!0})],Nt.prototype,"customError",2);m([y({attribute:!1,state:!0,type:Object})],Nt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa={small:"s",medium:"m",large:"l"},Ua=new Set;function De(t,e){e in Wa&&!Ua.has(`${t}:${e}`)&&(Ua.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Wa[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fo=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let n=o.target;(this.slotNames.includes("[default]")&&!n.name||n.name&&this.slotNames.includes(n.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Be=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qa=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Tr=nt`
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
 */var Yt=t=>t??kt;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Za=Symbol.for(""),Vu=t=>{if(t?.r===Za)return t?._$litStatic$};var Gi=(t,...e)=>({_$litStatic$:e.reduce((o,n,r)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+t[r+1],t[0]),r:Za}),Ga=new Map,Zi=t=>(e,...o)=>{let n=o.length,r,i,s=[],a=[],l,c=0,d=!1;for(;c<n;){for(l=e[c];c<n&&(i=o[c],(r=Vu(i))!==void 0);)l+=r+e[++c],d=!0;c!==n&&a.push(i),s.push(l),c++}if(c===n&&s.push(e[n]),d){let u=s.join("$$lit$$");(e=Ga.get(u))===void 0&&(s.raw=s,Ga.set(u,e=s)),o=a}return t(e,...o)},Rr=Zi(Y),S1=Zi(La),L1=Zi(Ea);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ct=class extends Nt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new fo(this,"[default]","start","end"),this.localize=new Ft(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Ar()]}handleSizeChange(){De(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,n=()=>{if(o||(o=!0,window.removeEventListener("click",r),t.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},r=i=>{i===t&&n()};window.addEventListener("click",r),setTimeout(n)}handleInvalid(){this.dispatchEvent(new Mr)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,n=!1,r=!1;[...t].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let s=i;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):r=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(n=!0)}),this.isIconButton=o&&!n&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Gi`a`:Gi`button`;return Rr`
      <${e}
        part="base button"
        class=${St({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Yt(t?void 0:this.disabled)}
        type=${Yt(t?void 0:this.type)}
        title=${this.title}
        name=${Yt(t?void 0:this.name)}
        value=${Yt(t?void 0:this.value)}
        href=${Yt(t?this.href:void 0)}
        target=${Yt(t?this.target:void 0)}
        download=${Yt(t?this.download:void 0)}
        rel=${Yt(t&&this.rel?this.rel:void 0)}
        role=${Yt(t?void 0:"button")}
        aria-disabled=${Yt(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Rr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Rr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};ct.shadowRootOptions={...Nt.shadowRootOptions,delegatesFocus:!0};ct.css=[qa,Tr,Be];m([ot(".button")],ct.prototype,"button",2);m([ot("slot:not([name])")],ct.prototype,"labelSlot",2);m([_t()],ct.prototype,"invalid",2);m([_t()],ct.prototype,"isIconButton",2);m([y()],ct.prototype,"title",2);m([y({reflect:!0})],ct.prototype,"variant",2);m([y({reflect:!0})],ct.prototype,"appearance",2);m([y({reflect:!0})],ct.prototype,"size",2);m([rt("size")],ct.prototype,"handleSizeChange",1);m([y({attribute:"with-caret",type:Boolean,reflect:!0})],ct.prototype,"withCaret",2);m([y({attribute:"with-start",type:Boolean})],ct.prototype,"withStart",2);m([y({attribute:"with-end",type:Boolean})],ct.prototype,"withEnd",2);m([y({type:Boolean})],ct.prototype,"disabled",2);m([y({type:Boolean,reflect:!0})],ct.prototype,"loading",2);m([y({type:Boolean,reflect:!0})],ct.prototype,"pill",2);m([y()],ct.prototype,"type",2);m([y({reflect:!0})],ct.prototype,"name",2);m([y({reflect:!0})],ct.prototype,"value",2);m([y({reflect:!0})],ct.prototype,"href",2);m([y()],ct.prototype,"target",2);m([y()],ct.prototype,"rel",2);m([y()],ct.prototype,"download",2);m([y({attribute:"formaction"})],ct.prototype,"formAction",2);m([y({attribute:"formenctype"})],ct.prototype,"formEnctype",2);m([y({attribute:"formmethod"})],ct.prototype,"formMethod",2);m([y({attribute:"formnovalidate",type:Boolean})],ct.prototype,"formNoValidate",2);m([y({attribute:"formtarget"})],ct.prototype,"formTarget",2);m([rt("disabled",{waitUntilFirstUpdate:!0})],ct.prototype,"handleDisabledChange",1);m([rt("href")],ct.prototype,"handleHrefChange",1);m([rt("loading",{waitUntilFirstUpdate:!0})],ct.prototype,"handleLoadingChange",1);ct=m([wt("wa-button")],ct);ct.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xa=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xi=class extends Ct{constructor(){super(...arguments),this.localize=new Ft(this)}render(){return Y`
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
    `}};Xi.css=Xa;Xi=m([wt("wa-spinner")],Xi);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ya=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ja=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ki="",Yi="";function go(){return Ki||(Ki=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Ki}function Bn(){return Yi||(Yi=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Yi}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ju="",Ji="";function Qa(){return ju.replace(/\/$/,"")}function Wu(t){Ji=t}function tl(){if(!Ji){let t=document.querySelector("[data-fa-kit-code]");t&&Wu(t.getAttribute("data-fa-kit-code")||"")}return Ji}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var el="7.3.0";function Qi(t,e,o){let n="solid";return e==="chisel"&&(n="chisel-regular"),e==="etch"&&(n="etch-solid"),e==="graphite"&&(n="graphite-thin"),e==="jelly"&&(n="jelly-regular",o==="duo-regular"&&(n="jelly-duo-regular"),o==="fill-regular"&&(n="jelly-fill-regular")),e==="jelly-duo"&&(n="jelly-duo-regular"),e==="jelly-fill"&&(n="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(n="notdog-solid"),o==="duo-solid"&&(n="notdog-duo-solid")),e==="notdog-duo"&&(n="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(n="slab-regular"),o==="press-regular"&&(n="slab-press-regular")),e==="slab-press"&&(n="slab-press-regular"),e==="slab-duo"&&(n="slab-duo-regular"),e==="slab-press-duo"&&(n="slab-press-duo-regular"),e==="thumbprint"&&(n="thumbprint-light"),e==="utility"&&(n="utility-semibold"),e==="utility-duo"&&(n="utility-duo-semibold"),e==="utility-fill"&&(n="utility-fill-semibold"),e==="whiteboard"&&(n="whiteboard-semibold"),e==="mosaic"&&(n="mosaic-solid"),e==="pixel"&&(n="pixel-regular"),e==="vellum"&&(n="vellum-solid"),e==="classic"&&(o==="thin"&&(n="thin"),o==="light"&&(n="light"),o==="regular"&&(n="regular"),o==="solid"&&(n="solid")),e==="duotone"&&(o==="thin"&&(n="duotone-thin"),o==="light"&&(n="duotone-light"),o==="regular"&&(n="duotone-regular"),o==="solid"&&(n="duotone")),e==="sharp"&&(o==="thin"&&(n="sharp-thin"),o==="light"&&(n="sharp-light"),o==="regular"&&(n="sharp-regular"),o==="solid"&&(n="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(n="sharp-duotone-thin"),o==="light"&&(n="sharp-duotone-light"),o==="regular"&&(n="sharp-duotone-regular"),o==="solid"&&(n="sharp-duotone-solid")),e==="brands"&&(n="brands"),n}function Uu(t,e,o){let n=Qi(t,e,o),r=Qa();if(r)return`${r}/${n}/${t}.svg`;let i=tl();return i.length>0?`https://ka-p.fontawesome.com/releases/v${el}/svgs/${n}/${t}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${el}/svgs/${n}/${t}.svg`}var qu={name:"default",resolver:(t,e,o)=>Uu(t,e||go(),o||Bn()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||go(),{variant:n}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&n==="duo-solid"||o==="jelly-duo"||o==="jelly"&&n==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...t.querySelectorAll("path")],i=r.find(a=>!a.hasAttribute("opacity")),s=r.find(a=>a.hasAttribute("opacity"));if(!i||!s)return;if(i.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&i&&s){let a=s.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",a),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},ol=qu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nl={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Gu(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Nn={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},rl=new Map,Zu={name:"system",resolver:(t,e="classic",o="solid")=>{let n=a=>{let l=a?.[o]?.[t]??(Nn[o]??Nn.solid)[t]??Nn.regular[t]??Nn.regular["circle-question"];return l?Gu(l):""},r=Qi(t,go(),Bn()),i=nl[r];if(!i)return n();let s=rl.get(r);return s||(s=i().then(a=>a.default,()=>{}),rl.set(r,s)),s.then(n)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},Hn=Zu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _r=[ol,Hn],ts=new Set;function es(t){ts.add(t)}function os(t){ts.delete(t)}function Vn(t){return _r.find(e=>e.name===t)}function Or(t,e){il(t),_r.push({name:t,resolver:e.resolver,mutator:e.mutator,spriteSheet:e.spriteSheet}),ts.forEach(o=>{o.library===t&&o.setIcon()})}function il(t){_r=_r.filter(e=>e.name!==t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{I:Sg}=Ma;var sl=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var al=t=>t.strings===void 0;var Xu={},ll=(t,e=Xu)=>t._$AH=e;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jn=Symbol(),zr=Symbol(),ns,rs=new Map,Ht=class extends Ct{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=Y`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let n=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(n,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?jn:zr}catch{return zr}try{let n=document.createElement("div");n.innerHTML=await o.text();let r=n.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return jn;ns||(ns=new DOMParser);let s=ns.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):jn}catch{return jn}}}connectedCallback(){super.connectedCallback(),es(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),os(this)}async getIconSource(){let t=Vn(this.library),e=this.family||go();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,n;try{n=await t.resolver(this.name,e,this.variant,o)}catch{n=void 0}return{url:n,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?Vn(this.library):void 0;if(!t){this.svg=null;return}let n=rs.get(t);n||(n=this.resolveIcon(t,o),rs.set(t,n));let r=await n;r===zr&&rs.delete(t);let i=await this.getIconSource();if(t===i.url){if(sl(r)){this.svg=r;return}switch(r){case zr:case jn:this.svg=null,this.dispatchEvent(new Ka);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new Ya)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=Vn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:Y`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ht.css=Ja;m([_t()],Ht.prototype,"svg",2);m([y({reflect:!0})],Ht.prototype,"name",2);m([y({reflect:!0})],Ht.prototype,"family",2);m([y({reflect:!0})],Ht.prototype,"variant",2);m([y({reflect:!0})],Ht.prototype,"canvas",2);m([y({attribute:"auto-width",type:Boolean,reflect:!0})],Ht.prototype,"autoWidth",2);m([y({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ht.prototype,"swapOpacity",2);m([y()],Ht.prototype,"src",2);m([y()],Ht.prototype,"label",2);m([y({reflect:!0})],Ht.prototype,"library",2);m([y({type:Number,reflect:!0})],Ht.prototype,"rotate",2);m([y({type:String,reflect:!0})],Ht.prototype,"flip",2);m([y({type:String,reflect:!0})],Ht.prototype,"animation",2);m([rt("label")],Ht.prototype,"handleLabelChange",1);m([rt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ht.prototype,"setIcon",1);Ht=m([wt("wa-icon")],Ht);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cl=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dl=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pl=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let n={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let i={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(i.message=typeof n.message=="function"?n.message(r):n.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return n};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dn=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pn=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var un=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hn=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mn=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Oo=[];function Pr(t){fn(t),Oo.push(t)}function fn(t){for(let e=Oo.length-1;e>=0;e--)if(Oo[e]===t){Oo.splice(e,1);break}}function Ir(t){return Oo.length>0&&Oo[Oo.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qe(t,e){return new Promise(o=>{function n(r){r.target===t&&(t.removeEventListener(e,n),o())}t.addEventListener(e,n)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function is(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function gn(t,e){t.getAnimations(),t.classList.add(e),await new Promise(n=>requestAnimationFrame(()=>n()));let o=[];for(let n of t.getAnimations())n instanceof CSSAnimation&&n.effect?.getComputedTiming().endTime!==1/0&&o.push(n.finished);await Promise.allSettled(o),t.classList.remove(e)}function ss(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Wn=class extends Fe{constructor(e){if(super(e),this.it=kt,e.type!==de.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===kt||e==null)return this._t=void 0,this.it=e;if(e===jt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};Wn.directiveName="unsafeHTML",Wn.resultType=1;var ul=ho(Wn);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var dt=class extends Nt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new fo(this,"hint","label"),this.localize=new Ft(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>Y`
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
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,n=e.closest("wa-button")!==null;if(!(o||n)){if(t.key==="Escape"&&this.open&&Ir(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.getAllOptions(),i=r.indexOf(this.currentOption),s=Math.max(0,i);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=i+1,s>r.length-1&&(s=0)):t.key==="ArrowUp"?(s=i-1,s<0&&(s=r.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(t.key?.length===1||t.key==="Backspace"){let r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let i of r)if(i.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(i);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[pl({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,n)=>o===e[n])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){De(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(n=>n.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Pr(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),fn(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new dl),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let n=t.target.closest("wa-tag[data-value]");if(n){let r=n.dataset.value;o=this.selectedOptions.find(i=>i.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Ro(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(n=>{o.includes(n)||(n.selected=!1)}),o.length&&o.forEach(n=>n.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return s.hasAttribute("selected")||s.defaultSelected||s.selected||l?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=e.sort((s,a)=>{let l=this.selectionOrder.get(s.value)??0,c=this.selectionOrder.get(a.value)??0;return l-c});let i=new Set(this.selectedOptions.map(s=>s.value));if(i.size>0||this._value){let s=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...i),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?ul(o):o:null}else if(e===this.maxOptionsVisible)return Y`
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
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(n=>e.includes(n.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new pn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await gn(this.popup.popup,"show"),this.currentOption&&Ro(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new mn)}else{let t=new un;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await gn(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new hn)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Qe(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Qe(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return Y`
      <div
        part="form-control"
        class=${St({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${St({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${St({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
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
              ${this.multiple&&this.hasUpdated?Y`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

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

              ${r?Y`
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
          class=${St({"has-slotted":n})}
          aria-hidden=${n?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};dt.css=[cl,dn,Be];m([ot(".select")],dt.prototype,"popup",2);m([ot(".combobox")],dt.prototype,"combobox",2);m([ot(".display-input")],dt.prototype,"displayInput",2);m([ot(".value-input")],dt.prototype,"valueInput",2);m([ot(".listbox")],dt.prototype,"listbox",2);m([_t()],dt.prototype,"displayLabel",2);m([_t()],dt.prototype,"currentOption",2);m([_t()],dt.prototype,"selectedOptions",2);m([y({reflect:!0})],dt.prototype,"name",2);m([y({attribute:!1})],dt.prototype,"defaultValue",1);m([y({attribute:"value",reflect:!1})],dt.prototype,"value",1);m([y({reflect:!0})],dt.prototype,"size",2);m([rt("size")],dt.prototype,"handleSizeChange",1);m([y()],dt.prototype,"placeholder",2);m([y({type:Boolean,reflect:!0})],dt.prototype,"multiple",2);m([y({attribute:"max-options-visible",type:Number})],dt.prototype,"maxOptionsVisible",2);m([y({type:Boolean})],dt.prototype,"disabled",2);m([y({attribute:"with-clear",type:Boolean})],dt.prototype,"withClear",2);m([y({type:Boolean,reflect:!0})],dt.prototype,"open",2);m([y({reflect:!0})],dt.prototype,"appearance",2);m([y({type:Boolean,reflect:!0})],dt.prototype,"pill",2);m([y()],dt.prototype,"label",2);m([y({reflect:!0})],dt.prototype,"placement",2);m([y({attribute:"hint"})],dt.prototype,"hint",2);m([y({attribute:"with-label",type:Boolean})],dt.prototype,"withLabel",2);m([y({attribute:"with-hint",type:Boolean})],dt.prototype,"withHint",2);m([y({type:Boolean,reflect:!0})],dt.prototype,"required",2);m([y({attribute:!1})],dt.prototype,"getTag",2);m([rt("disabled",{waitUntilFirstUpdate:!0})],dt.prototype,"handleDisabledChange",1);m([rt("value",{waitUntilFirstUpdate:!0})],dt.prototype,"handleValueChange",1);m([rt("open",{waitUntilFirstUpdate:!0})],dt.prototype,"handleOpenChange",1);dt=m([wt("wa-select")],dt);dt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hl=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ml=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var to=class extends Ct{constructor(){super(...arguments),this.localize=new Ft(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){De(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new hl)}render(){return Y`
      <slot part="content" class="content"></slot>

      ${this.withRemove?Y`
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
    `}};to.css=[ml,Tr,Be];m([y({reflect:!0})],to.prototype,"variant",2);m([y({reflect:!0})],to.prototype,"appearance",2);m([y({reflect:!0})],to.prototype,"size",2);m([rt("size")],to.prototype,"handleSizeChange",1);m([y({type:Boolean,reflect:!0})],to.prototype,"pill",2);m([y({attribute:"with-remove",type:Boolean})],to.prototype,"withRemove",2);to=m([wt("wa-tag")],to);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fl=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Un(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(r=>Un(r,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let n=o;if(n.hasAttribute("slot")||n.matches("style, script"))return"";if(n instanceof HTMLSlotElement){let r=n.assignedNodes({flatten:!0});if(r.length>0)return Un(r,--e)}return e>-1?Un(n,--e):n.textContent??""}return o.hasChildNodes()?Un(o.childNodes,--e):""}var Le=class extends Ct{constructor(){super(...arguments),this.localize=new Ft(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=Un(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),kt):Y`
      ${t?Y`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:Y`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Le.css=fl;m([ot(".label")],Le.prototype,"defaultSlot",2);m([_t()],Le.prototype,"current",2);m([y({reflect:!0})],Le.prototype,"value",2);m([y({type:Boolean})],Le.prototype,"disabled",2);m([y({type:Boolean,attribute:!1})],Le.prototype,"selected",2);m([y({type:Boolean,attribute:"selected"})],Le.prototype,"defaultSelected",2);m([y()],Le.prototype,"label",1);Le=m([wt("wa-option")],Le);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gl=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl=nt`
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
`;var Ne=Math.min,Ee=Math.max,Gn=Math.round,Zn=Math.floor,He=t=>({x:t,y:t}),Ku={left:"right",right:"left",bottom:"top",top:"bottom"};function as(t,e,o){return Ee(t,Ne(e,o))}function zo(t,e){return typeof t=="function"?t(e):t}function bo(t){return t.split("-")[0]}function Po(t){return t.split("-")[1]}function ls(t){return t==="x"?"y":"x"}function Dr(t){return t==="y"?"height":"width"}function Ve(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function Br(t){return ls(Ve(t))}function yl(t,e,o){o===void 0&&(o=!1);let n=Po(t),r=Br(t),i=Dr(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return e.reference[i]>e.floating[i]&&(s=qn(s)),[s,qn(s)]}function xl(t){let e=qn(t);return[Fr(t),e,Fr(e)]}function Fr(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var wl=["left","right"],vl=["right","left"],Yu=["top","bottom"],Ju=["bottom","top"];function Qu(t,e,o){switch(t){case"top":case"bottom":return o?e?vl:wl:e?wl:vl;case"left":case"right":return e?Yu:Ju;default:return[]}}function kl(t,e,o,n){let r=Po(t),i=Qu(bo(t),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),e&&(i=i.concat(i.map(Fr)))),i}function qn(t){let e=bo(t);return Ku[e]+t.slice(e.length)}function th(t){var e,o,n,r;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(n=t.bottom)!=null?n:0,left:(r=t.left)!=null?r:0}}function cs(t){return typeof t!="number"?th(t):{top:t,right:t,bottom:t,left:t}}function Io(t){let{x:e,y:o,width:n,height:r}=t;return{width:n,height:r,top:o,left:e,right:e+n,bottom:o+r,x:e,y:o}}function Cl(t,e,o){let{reference:n,floating:r}=t,i=Ve(e),s=Br(e),a=Dr(s),l=bo(e),c=i==="y",d=n.x+n.width/2-r.width/2,u=n.y+n.height/2-r.height/2,p=n[a]/2-r[a]/2,g;switch(l){case"top":g={x:d,y:n.y-r.height};break;case"bottom":g={x:d,y:n.y+n.height};break;case"right":g={x:n.x+n.width,y:u};break;case"left":g={x:n.x-r.width,y:u};break;default:g={x:n.x,y:n.y}}let f=Po(e);return f&&(g[s]+=p*(f==="end"?1:-1)*(o&&c?-1:1)),g}async function Sl(t,e){var o;e===void 0&&(e={});let{x:n,y:r,platform:i,rects:s,elements:a,strategy:l}=t,{boundary:c="clippingAncestors",rootBoundary:d="viewport",elementContext:u="floating",altBoundary:p=!1,padding:g=0}=zo(e,t),f=cs(g),M=a[p?u==="floating"?"reference":"floating":u],C=Io(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(M)))==null||o?M:M.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(a.floating)),boundary:c,rootBoundary:d,strategy:l})),z=u==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,k=await(i.getOffsetParent==null?void 0:i.getOffsetParent(a.floating)),A=await(i.isElement==null?void 0:i.isElement(k))&&await(i.getScale==null?void 0:i.getScale(k))||{x:1,y:1},X=Io(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:z,offsetParent:k,strategy:l}):z);return{top:(C.top-X.top+f.top)/A.y,bottom:(X.bottom-C.bottom+f.bottom)/A.y,left:(C.left-X.left+f.left)/A.x,right:(X.right-C.right+f.right)/A.x}}var eh=50,Ll=async(t,e,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,a=s.detectOverflow?s:{...s,detectOverflow:Sl},l=await(s.isRTL==null?void 0:s.isRTL(e)),c=await s.getElementRects({reference:t,floating:e,strategy:r}),{x:d,y:u}=Cl(c,n,l),p=n,g=0,f={};for(let h=0;h<i.length;h++){let M=i[h];if(!M)continue;let{name:C,fn:z}=M,{x:k,y:A,data:X,reset:tt}=await z({x:d,y:u,initialPlacement:n,placement:p,strategy:r,middlewareData:f,rects:c,platform:a,elements:{reference:t,floating:e}});d=k??d,u=A??u,f[C]={...f[C],...X},tt&&g<eh&&(g++,typeof tt=="object"&&(tt.placement&&(p=tt.placement),tt.rects&&(c=tt.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:r}):tt.rects),{x:d,y:u}=Cl(c,p,l)),h=-1)}return{x:d,y:u,placement:p,strategy:r,middlewareData:f}},El=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:n,placement:r,rects:i,platform:s,elements:a,middlewareData:l}=e,{element:c,padding:d=0}=zo(t,e)||{};if(c==null)return{};let u=cs(d),p={x:o,y:n},g=Br(r),f=Dr(g),h=await s.getDimensions(c),M=g==="y",C=M?"top":"left",z=M?"bottom":"right",k=M?"clientHeight":"clientWidth",A=i.reference[f]+i.reference[g]-p[g]-i.floating[f],X=p[g]-i.reference[g],tt=await(s.getOffsetParent==null?void 0:s.getOffsetParent(c)),J=tt?tt[k]:0;(!J||!await(s.isElement==null?void 0:s.isElement(tt)))&&(J=a.floating[k]||i.floating[f]);let H=A/2-X/2,U=J/2-h[f]/2-1,W=Ne(u[C],U),lt=Ne(u[z],U),mt=J-h[f]-lt,Lt=J/2-h[f]/2+H,At=as(W,Lt,mt),Bt=!l.arrow&&Po(r)!=null&&Lt!==At&&i.reference[f]/2-(Lt<W?W:lt)-h[f]/2<0,Ce=Bt?Lt<W?Lt-W:Lt-mt:0;return{[g]:p[g]+Ce,data:{[g]:At,centerOffset:Lt-At-Ce,...Bt&&{alignmentOffset:Ce}},reset:Bt}}});var $l=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:a,platform:l,elements:c}=e,{mainAxis:d=!0,crossAxis:u=!0,fallbackPlacements:p,fallbackStrategy:g="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:h=!0,...M}=zo(t,e);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let C=bo(r),z=Ve(a),k=bo(a)===a,A=await(l.isRTL==null?void 0:l.isRTL(c.floating)),X=p||(k||!h?[qn(a)]:xl(a)),tt=f!=="none";!p&&tt&&X.push(...kl(a,h,f,A));let J=[a,...X],H=await l.detectOverflow(e,M),U=[],W=((n=i.flip)==null?void 0:n.overflows)||[];if(d&&U.push(H[C]),u){let At=yl(r,s,A);U.push(H[At[0]],H[At[1]])}if(W=[...W,{placement:r,overflows:U}],!U.every(At=>At<=0)){var lt,mt;let At=(((lt=i.flip)==null?void 0:lt.index)||0)+1,Bt=J[At];if(Bt&&(!(u==="alignment"?z!==Ve(Bt):!1)||W.every(ae=>Ve(ae.placement)===z?ae.overflows[0]>0:!0)))return{data:{index:At,overflows:W},reset:{placement:Bt}};let Ce=(mt=W.filter(Xt=>Xt.overflows[0]<=0).sort((Xt,ae)=>Xt.overflows[1]-ae.overflows[1])[0])==null?void 0:mt.placement;if(!Ce)switch(g){case"bestFit":{var Lt;let Xt=(Lt=W.filter(ae=>{if(tt){let ze=Ve(ae.placement);return ze===z||ze==="y"}return!0}).map(ae=>[ae.placement,ae.overflows.filter(ze=>ze>0).reduce((ze,Ti)=>ze+Ti,0)]).sort((ae,ze)=>ae[1]-ze[1])[0])==null?void 0:Lt[0];Xt&&(Ce=Xt);break}case"initialPlacement":Ce=a;break}if(r!==Ce)return{reset:{placement:Ce}}}return{}}}};var oh=new Set(["left","top"]);async function nh(t,e){let{placement:o,platform:n,elements:r}=t,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=bo(o),a=Po(o),l=Ve(o)==="y",c=oh.has(s)?-1:1,d=i&&l?-1:1,u=zo(e,t),{mainAxis:p,crossAxis:g,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(g=a==="end"?f*-1:f),l?{x:g*d,y:p*c}:{x:p*c,y:g*d}}var Al=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,n;let{x:r,y:i,placement:s,middlewareData:a}=e,l=await nh(e,t);return s===((o=a.offset)==null?void 0:o.placement)&&(n=a.arrow)!=null&&n.alignmentOffset?{}:{x:r+l.x,y:i+l.y,data:{...l,placement:s}}}}},Ml=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:n,placement:r,platform:i}=e,{mainAxis:s=!0,crossAxis:a=!1,limiter:l={fn:z=>{let{x:k,y:A}=z;return{x:k,y:A}}},...c}=zo(t,e),d={x:o,y:n},u=await i.detectOverflow(e,c),p=Ve(r),g=ls(p),f=d[g],h=d[p],M=(z,k)=>as(k+u[z==="y"?"top":"left"],k,k-u[z==="y"?"bottom":"right"]);s&&(f=M(g,f)),a&&(h=M(p,h));let C=l.fn({...e,[g]:f,[p]:h});return{...C,data:{x:C.x-o,y:C.y-n,enabled:{[g]:s,[p]:a}}}}}};var Tl=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:n,platform:r,elements:i}=e,{apply:s=()=>{},...a}=zo(t,e),l=await r.detectOverflow(e,a),c=bo(o),d=Po(o),u=Ve(o)==="y",{width:p,height:g}=n.floating,f,h;c==="top"||c==="bottom"?(f=c,h=d===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(h=c,f=d==="end"?"top":"bottom");let M=g-l.top-l.bottom,C=p-l.left-l.right,z=Ne(g-l[f],M),k=Ne(p-l[h],C),A=e.middlewareData.shift,X=!A,tt=z,J=k;A!=null&&A.enabled.x&&(J=C),A!=null&&A.enabled.y&&(tt=M),X&&!d&&(u?J=p-2*Ee(l.left,l.right):tt=g-2*Ee(l.top,l.bottom)),await s({...e,availableWidth:J,availableHeight:tt});let H=await r.getDimensions(i.floating);return p!==H.width||g!==H.height?{reset:{rects:!0}}:{}}}};function Nr(){return typeof window<"u"}function Do(t){return _l(t)?(t.nodeName||"").toLowerCase():"#document"}function Jt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function je(t){var e;return(e=(_l(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function _l(t){return Nr()?t instanceof Node||t instanceof Jt(t).Node:!1}function $e(t){return Nr()?t instanceof Element||t instanceof Jt(t).Element:!1}function oo(t){return Nr()?t instanceof HTMLElement||t instanceof Jt(t).HTMLElement:!1}function Rl(t){return!Nr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof Jt(t).ShadowRoot}function Xn(t){let{overflow:e,overflowX:o,overflowY:n,display:r}=Ae(t);return/auto|scroll|overlay|hidden|clip/.test(e+n+o)&&r!=="inline"&&r!=="contents"}function Ol(t){return/^(table|td|th)$/.test(Do(t))}function Kn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var rh=/transform|translate|scale|rotate|perspective|filter/,ih=/paint|layout|strict|content/,Fo=t=>!!t&&t!=="none",ds;function bn(t){let e=$e(t)?Ae(t):t;return Fo(e.transform)||Fo(e.translate)||Fo(e.scale)||Fo(e.rotate)||Fo(e.perspective)||!Hr()&&(Fo(e.backdropFilter)||Fo(e.filter))||rh.test(e.willChange||"")||ih.test(e.contain||"")}function zl(t){let e=wo(t);for(;oo(e)&&!wn(e);){if(bn(e))return e;if(Kn(e))return null;e=wo(e)}return null}function Hr(){return ds==null&&(ds=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ds}function wn(t){return/^(html|body|#document)$/.test(Do(t))}function Ae(t){return Jt(t).getComputedStyle(t)}function Yn(t){return $e(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function wo(t){if(Do(t)==="html")return t;let e=t.assignedSlot||t.parentNode||Rl(t)&&t.host||je(t);return Rl(e)?e.host:e}function Pl(t){let e=wo(t);return wn(e)?(t.ownerDocument||t).body:oo(e)&&Xn(e)?e:Pl(e)}function eo(t,e,o){var n;e===void 0&&(e=[]),o===void 0&&(o=!0);let r=Pl(t),i=r===((n=t.ownerDocument)==null?void 0:n.body),s=Jt(r);if(i){let a=Vr(s);return e.concat(s,s.visualViewport||[],Xn(r)?r:[],a&&o?eo(a):[])}else return e.concat(r,eo(r,[],o))}function Vr(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Dl(t){let e=Ae(t),o=parseFloat(e.width)||0,n=parseFloat(e.height)||0,r=oo(t),i=r?t.offsetWidth:o,s=r?t.offsetHeight:n,a=Gn(o)!==i||Gn(n)!==s;return a&&(o=i,n=s),{width:o,height:n,$:a}}function us(t){return $e(t)?t:t.contextElement}function vn(t){let e=us(t);if(!oo(e))return He(1);let o=e.getBoundingClientRect(),{width:n,height:r,$:i}=Dl(e),s=(i?Gn(o.width):o.width)/n,a=(i?Gn(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!a||!Number.isFinite(a))&&(a=1),{x:s,y:a}}var sh=He(0);function Bl(t){let e=Jt(t);return!Hr()||!e.visualViewport?sh:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function ah(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===Jt(t)}function Bo(t,e,o,n){e===void 0&&(e=!1),o===void 0&&(o=!1);let r=t.getBoundingClientRect(),i=us(t),s=He(1);e&&(n?$e(n)&&(s=vn(n)):s=vn(t));let a=ah(i,o,n)?Bl(i):He(0),l=(r.left+a.x)/s.x,c=(r.top+a.y)/s.y,d=r.width/s.x,u=r.height/s.y;if(i&&n){let p=Jt(i),g=$e(n)?Jt(n):n,f=p,h=Vr(f);for(;h&&g!==f;){let M=vn(h),C=h.getBoundingClientRect(),z=Ae(h),k=C.left+(h.clientLeft+parseFloat(z.paddingLeft))*M.x,A=C.top+(h.clientTop+parseFloat(z.paddingTop))*M.y;l*=M.x,c*=M.y,d*=M.x,u*=M.y,l+=k,c+=A,f=Jt(h),h=Vr(f)}}return Io({width:d,height:u,x:l,y:c})}function jr(t,e){let o=Yn(t).scrollLeft;return e?e.left+o:Bo(je(t)).left+o}function Nl(t,e){let o=t.getBoundingClientRect(),n=o.left+e.scrollLeft-jr(t,o),r=o.top+e.scrollTop;return{x:n,y:r}}function lh(t){let{elements:e,rect:o,offsetParent:n,strategy:r}=t,i=r==="fixed",s=je(n),a=e?Kn(e.floating):!1;if(n===s||a&&i)return o;let l={scrollLeft:0,scrollTop:0},c=He(1),d=He(0),u=oo(n);if((u||!i)&&((Do(n)!=="body"||Xn(s))&&(l=Yn(n)),u)){let g=Bo(n);c=vn(n),d.x=g.x+n.clientLeft,d.y=g.y+n.clientTop}let p=s&&!u&&!i?Nl(s,l):He(0);return{width:o.width*c.x,height:o.height*c.y,x:o.x*c.x-l.scrollLeft*c.x+d.x+p.x,y:o.y*c.y-l.scrollTop*c.y+d.y+p.y}}function ch(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function dh(t){let e=Yn(t),o=t.ownerDocument.body,n=Ee(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),r=Ee(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),i=-e.scrollLeft+jr(t),s=-e.scrollTop;return Ae(o).direction==="rtl"&&(i+=Ee(t.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}var ph=25;function uh(t,e,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=Jt(t),i=je(t),s=r.visualViewport,a=i.clientWidth,l=i.clientHeight,c=0,d=0;if(s){let p=!Hr()||e==="fixed";n?p||(c=-s.offsetLeft,d=-s.offsetTop):(a=s.width,l=s.height,p&&(c=s.offsetLeft,d=s.offsetTop))}if(jr(i)<=0){let p=i.ownerDocument,g=p.body,f=getComputedStyle(g),h=p.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,M=Math.abs(i.clientWidth-g.clientWidth-h),C=getComputedStyle(i).scrollbarGutter==="stable both-edges"?M/2:M;C<=ph&&(a-=C)}return{width:a,height:l,x:c,y:d}}function hh(t,e){let o=Bo(t,!0,e==="fixed"),n=o.top+t.clientTop,r=o.left+t.clientLeft,i=vn(t),s=t.clientWidth*i.x,a=t.clientHeight*i.y,l=r*i.x,c=n*i.y;return{width:s,height:a,x:l,y:c}}function Il(t,e,o){let n;if(e==="viewport"||e==="layoutViewport")n=uh(t,o,e);else if(e==="document")n=dh(je(t));else if($e(e))n=hh(e,o);else{let r=Bl(t);n={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Io(n)}function mh(t,e){let o=e.get(t);if(o)return o;let n=eo(t,[],!1).filter(a=>$e(a)&&Do(a)!=="body"),r=null,i=Ae(t).position==="fixed",s=i?wo(t):t;for(;$e(s)&&!wn(s);){let a=Ae(s),l=bn(s),c=r?r.position:i?"fixed":"";!l&&(c==="fixed"||c==="absolute"&&a.position==="static")?n=n.filter(u=>u!==s):r=a,s=wo(s)}return e.set(t,n),n}function fh(t){let{element:e,boundary:o,rootBoundary:n,strategy:r}=t,s=[...o==="clippingAncestors"?Kn(e)?[]:mh(e,this._c):[].concat(o),n],a=Il(e,s[0],r),l=a.top,c=a.right,d=a.bottom,u=a.left;for(let p=1;p<s.length;p++){let g=Il(e,s[p],r);l=Ee(g.top,l),c=Ne(g.right,c),d=Ne(g.bottom,d),u=Ee(g.left,u)}return{width:c-u,height:d-l,x:u,y:l}}function gh(t){let{width:e,height:o}=Dl(t);return{width:e,height:o}}function bh(t,e,o){let n=oo(e),r=je(e),i=o==="fixed",s=Bo(t,!0,i,e),a={scrollLeft:0,scrollTop:0},l=He(0);if((n||!i)&&((Do(e)!=="body"||Xn(r))&&(a=Yn(e)),n)){let p=Bo(e,!0,i,e);l.x=p.x+e.clientLeft,l.y=p.y+e.clientTop}!n&&r&&(l.x=jr(r));let c=r&&!n&&!i?Nl(r,a):He(0),d=s.left+a.scrollLeft-l.x-c.x,u=s.top+a.scrollTop-l.y-c.y;return{x:d,y:u,width:s.width,height:s.height}}function ps(t){return Ae(t).position==="static"}function Fl(t,e){if(!oo(t)||Ae(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return je(t)===o&&(o=o.ownerDocument.body),o}function Hl(t,e){let o=Jt(t);if(Kn(t))return o;if(!oo(t)){let r=wo(t);for(;r&&!wn(r);){if($e(r)&&!ps(r))return r;r=wo(r)}return o}let n=Fl(t,e);for(;n&&Ol(n)&&ps(n);)n=Fl(n,e);return n&&wn(n)&&ps(n)&&!bn(n)?o:n||zl(t)||o}var wh=async function(t){let e=this.getOffsetParent||Hl,o=this.getDimensions,n=await o(t.floating);return{reference:bh(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function vh(t){return Ae(t).direction==="rtl"}var Jn={convertOffsetParentRelativeRectToViewportRelativeRect:lh,getDocumentElement:je,getClippingRect:fh,getOffsetParent:Hl,getElementRects:wh,getClientRects:ch,getDimensions:gh,getScale:vn,isElement:$e,isRTL:vh};function Vl(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function yh(t,e,o){let n=null,r,i=je(t);function s(){var d;clearTimeout(r),(d=n)==null||d.disconnect(),n=null}function a(d,u){d===void 0&&(d=!1),u===void 0&&(u=1),s();let p=t.getBoundingClientRect(),{left:g,top:f,width:h,height:M}=p;if(d||e(),!h||!M)return;let C=Zn(f),z=Zn(i.clientWidth-(g+h)),k=Zn(i.clientHeight-(f+M)),A=Zn(g),tt={rootMargin:-C+"px "+-z+"px "+-k+"px "+-A+"px",threshold:Ee(0,Ne(1,u))||1},J=!0;function H(U){let W=U[0].intersectionRatio;if(!Vl(p,t.getBoundingClientRect()))return a();if(W!==u){if(!J)return a();W?a(!1,W):r=setTimeout(()=>{a(!1,1e-7)},1e3)}J=!1}try{n=new IntersectionObserver(H,{...tt,root:i.ownerDocument})}catch{n=new IntersectionObserver(H,tt)}n.observe(t)}let l=Jt(t),c=()=>a(o);return l.addEventListener("resize",c),a(!0),()=>{l.removeEventListener("resize",c),s()}}function jl(t,e,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=n,c=us(t),d=r||i?[...c?eo(c):[],...e?eo(e):[]]:[];d.forEach(C=>{r&&C.addEventListener("scroll",o),i&&C.addEventListener("resize",o)});let u=c&&a?yh(c,o,i):null,p=-1,g=null;s&&(g=new ResizeObserver(C=>{let[z]=C;z&&z.target===c&&g&&e&&(g.unobserve(e),cancelAnimationFrame(p),p=requestAnimationFrame(()=>{var k;(k=g)==null||k.observe(e)})),o()}),c&&!l&&g.observe(c),e&&g.observe(e));let f,h=l?Bo(t):null;l&&M();function M(){let C=Bo(t);h&&!Vl(h,C)&&o(),h=C,f=requestAnimationFrame(M)}return o(),()=>{var C;d.forEach(z=>{r&&z.removeEventListener("scroll",o),i&&z.removeEventListener("resize",o)}),u?.(),(C=g)==null||C.disconnect(),g=null,l&&cancelAnimationFrame(f)}}var Wl=Al;var Ul=Ml,ql=$l,hs=Tl;var Gl=El;var Zl=(t,e,o)=>{let n=new Map,r=o??{},i={...Jn,...r.platform,_c:n};return Ll(t,e,{...r,platform:i})};function Xl(t){return xh(t)}function ms(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function xh(t){for(let e=t;e;e=ms(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=ms(t);e;e=ms(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||bn(o)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Kl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var kh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),vt=class extends Ct{constructor(){super(...arguments),this.localize=new Ft(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),n=0,r=0,i=0,s=0,a=0,l=0,c=0,d=0;o?t.top<e.top?(n=t.left,r=t.bottom,i=t.right,s=t.bottom,a=e.left,l=e.top,c=e.right,d=e.top):(n=e.left,r=e.bottom,i=e.right,s=e.bottom,a=t.left,l=t.top,c=t.right,d=t.top):t.left<e.left?(n=t.right,r=t.top,i=e.left,s=e.top,a=t.right,l=t.bottom,c=e.left,d=e.bottom):(n=e.right,r=e.top,i=t.left,s=t.top,a=e.right,l=e.bottom,c=t.left,d=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${n}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${d}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=kh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Kl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=jl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[Wl({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(hs({apply:({rects:n})=>{let r=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${n.reference.width}px`:"",this.popup.style.height=i?`${n.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Kl(this.anchor)&&this.boundary==="scroll"&&(e=eo(this.anchorEl).filter(n=>n instanceof Element)),this.flip&&t.push(ql({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(Ul({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(hs({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:n,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${n}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(Gl({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?n=>Jn.getOffsetParent(n,Xl):Jn.getOffsetParent;Zl(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Jn,getOffsetParent:o}}).then(({x:n,y:r,middlewareData:i,placement:s})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${n}px`,top:`${r}px`}),this.arrow){let c=i.arrow.x,d=i.arrow.y,u="",p="",g="",f="";if(this.arrowPlacement==="start"){let h=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",p=a?h:"",f=a?"":h}else if(this.arrowPlacement==="end"){let h=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";p=a?"":h,f=a?h:"",g=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof c=="number"?`${c}px`:"",u=typeof d=="number"?`${d}px`:"");Object.assign(this.arrowEl.style,{top:u,right:p,bottom:g,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new gl)}render(){return Y`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${St({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${St({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?Y`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};vt.css=bl;m([ot(".popup")],vt.prototype,"popup",2);m([ot(".arrow")],vt.prototype,"arrowEl",2);m([y({attribute:!1,type:Boolean})],vt.prototype,"SUPPORTS_POPOVER",2);m([y()],vt.prototype,"anchor",2);m([y({type:Boolean,reflect:!0})],vt.prototype,"active",2);m([y({reflect:!0})],vt.prototype,"placement",2);m([y()],vt.prototype,"boundary",2);m([y({type:Number})],vt.prototype,"distance",2);m([y({type:Number})],vt.prototype,"skidding",2);m([y({type:Boolean})],vt.prototype,"arrow",2);m([y({attribute:"arrow-placement"})],vt.prototype,"arrowPlacement",2);m([y({attribute:"arrow-padding",type:Number})],vt.prototype,"arrowPadding",2);m([y({type:Boolean})],vt.prototype,"flip",2);m([y({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],vt.prototype,"flipFallbackPlacements",2);m([y({attribute:"flip-fallback-strategy"})],vt.prototype,"flipFallbackStrategy",2);m([y({type:Object})],vt.prototype,"flipBoundary",2);m([y({attribute:"flip-padding",type:Number})],vt.prototype,"flipPadding",2);m([y({type:Boolean})],vt.prototype,"shift",2);m([y({type:Object})],vt.prototype,"shiftBoundary",2);m([y({attribute:"shift-padding",type:Number})],vt.prototype,"shiftPadding",2);m([y({attribute:"auto-size"})],vt.prototype,"autoSize",2);m([y()],vt.prototype,"sync",2);m([y({type:Object})],vt.prototype,"autoSizeBoundary",2);m([y({attribute:"auto-size-padding",type:Number})],vt.prototype,"autoSizePadding",2);m([y({attribute:"hover-bridge",type:Boolean})],vt.prototype,"hoverBridge",2);vt=m([wt("wa-popup")],vt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yl=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var We=class extends Ct{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){Wr(t.target)?.classList.add("button-focus")}handleBlur(t){Wr(t.target)?.classList.remove("button-focus")}handleMouseOver(t){Wr(t.target)?.classList.add("button-hover")}handleMouseOut(t){Wr(t.target)?.classList.remove("button-hover")}render(){return Y`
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
    `}};We.css=[Yl];m([ot("slot")],We.prototype,"defaultSlot",2);m([_t()],We.prototype,"disableRole",2);m([_t()],We.prototype,"hasOutlined",2);m([y()],We.prototype,"label",2);m([y({reflect:!0})],We.prototype,"orientation",2);m([rt(["label","disableRole"])],We.prototype,"handleLabelChange",1);We=m([wt("wa-button-group")],We);function Wr(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jl=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qt=class extends Ct{constructor(){super(...arguments),this.localize=new Ft(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(n=>{if(!(n instanceof HTMLElement))return!1;let r=n.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:n instanceof Nt?!("disabled"in n)||!n.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new pn;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ss(getComputedStyle(this.body).getPropertyValue("--show-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await is(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new mn)}else{let e=new un;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ss(getComputedStyle(this.body).getPropertyValue("--hide-duration")),n=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await is(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:n}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new hn)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Qe(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Qe(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return Y`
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
          class=${St({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};qt.css=Jl;m([ot("details")],qt.prototype,"details",2);m([ot("summary")],qt.prototype,"header",2);m([ot(".body")],qt.prototype,"body",2);m([ot(".expand-icon-slot")],qt.prototype,"expandIconSlot",2);m([_t()],qt.prototype,"isAnimating",2);m([y({type:Boolean,reflect:!0})],qt.prototype,"open",2);m([y()],qt.prototype,"summary",2);m([y({reflect:!0})],qt.prototype,"name",2);m([y({type:Boolean,reflect:!0})],qt.prototype,"disabled",2);m([y({reflect:!0})],qt.prototype,"appearance",2);m([y({attribute:"icon-placement",reflect:!0})],qt.prototype,"iconPlacement",2);m([rt("open",{waitUntilFirstUpdate:!0})],qt.prototype,"handleOpenChange",1);qt=m([wt("wa-details")],qt);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ql=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*fs(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*fs(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function tc(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Eh(e)})}var Ch=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),Sh=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Lh=t=>{let e=t?.localName;if(!e||!!!Ch.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let n=t.type;return!!Sh.get(n)};function Eh(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),n=o.find(r=>r.type==="submit");if(n){if(n.matches(":disabled"))return;["input","button"].includes(n.localName)?e.requestSubmit(n):n.click();return}o.filter(Lh).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function $h(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var gs=typeof window<"u"&&"ontouchstart"in window,Qn=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;this.isDragging||!gs&&o.buttons>1||(this.isDragging=!0,o instanceof PointerEvent&&$h(this.element,o),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(n,r))},this.handleDragStop=o=>{let n="changedTouches"in o?o.changedTouches[0].clientX:o.clientX,r="changedTouches"in o?o.changedTouches[0].clientY:o.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(n,r)},this.handleDragMove=o=>{let n="touches"in o?o.touches[0].clientX:o.clientX,r="touches"in o?o.touches[0].clientY:o.clientY;window.getSelection()?.removeAllRanges(),this.options.move(n,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),gs&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),gs&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};var ec="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var oc=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=ec[o[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function ue(t,e,o){let n=r=>Object.is(r,-0)?0:r;return t<e?n(e):t>o?n(o):n(t)}function nc(t=""){return`${t}${oc()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var rc="important",Ah=" !"+rc,No=ho(class extends Fe{constructor(t){if(super(t),t.type!==de.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let n=t[o];return n==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let n of this.ft)e[n]==null&&(this.ft.delete(n),n.includes("-")?o.removeProperty(n):o[n]=null);for(let n in e){let r=e[n];if(r!=null){this.ft.add(n);let i=typeof r=="string"&&r.endsWith(Ah);n.includes("-")||i?o.setProperty(n,i?r.slice(0,-11):r,i?rc:""):o[n]=r}}return jt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function bs(t,e,o){let n=(t-e)/o;return Math.abs(n-Math.round(n))>1e-9}var Mh=()=>({observedAttributes:["min","max","step"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]},o=(n,r,i,s)=>{if(typeof document>"u")return"";let a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(i),a.step=String(s),a.value=String(n),a.checkValidity(),a.validationMessage};if(t.isRange){let n=t.minValue,r=t.maxValue;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){let i=bs(n,t.min,t.step),s=bs(r,t.min,t.step);if(i||s){e.isValid=!1,e.invalidKeys.push("stepMismatch");let a=i?n:r;return e.message=o(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{let n=t.value;if(n<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=o(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&bs(n,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=o(n,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),st=class extends Nt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new fo(this,"hint","label"),this.localize=new Ft(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Mh()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){let e=this._value??this.minValue??0;return ue(e,this.min,this.max)}let t=this._value??this.defaultValue;return ue(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){De(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Qn(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Qn(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,o)=>{this.setThumbValueFromCoordinates(e,o,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Qn(this.track,{start:(e,o)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{let n=this.getValueFromCoordinates(e,o),r=Math.abs(n-this.minValue),i=Math.abs(n-this.maxValue);if(r===i)if(n>this.maxValue)this.activeThumb="max";else if(n<this.minValue)this.activeThumb="min";else{let s=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?o:e,c=this.lastTrackPosition||l;this.lastTrackPosition=l;let d=l>c!==s&&!a||l<c&&a;this.activeThumb=d?"max":"min"}else this.activeThumb=r<=i?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,o,this.activeThumb),this.showRangeTooltips()},move:(e,o)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,o,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Qn(this.slider,{start:(e,o)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,o),this.showTooltip()},move:(e,o)=>{this.setValueFromCoordinates(e,o)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=ue(this.minValue,this.min,this.maxValue),this.maxValue=ue(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){let e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){let e=Number(this.step),o=Number(this.min),n=Number(this.max);t=Math.round((t-o)/e)*e+o,t=ue(t,o,n);let r=i=>(String(i).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(o))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){let o=this.localize.dir()==="rtl",n=this.orientation==="vertical",{top:r,right:i,bottom:s,left:a,height:l,width:c}=this.trackBoundingClientRect,d=n?e:t,u=n?{start:r,end:s,size:l}:{start:a,end:i,size:c},g=(n||o?u.end-d:d-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*g)}handleBlur(){this.isRange?requestAnimationFrame(()=>{let t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){let e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){let e=this.localize.dir()==="rtl",o=t.target;if(this.disabled||this.readonly||this.isRange&&(o===this.thumbMin?this.activeThumb="min":o===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;let n=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value,r=n;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(n+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(n-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();let i=Math.max(n+(this.max-this.min)/10,n+this.step);r=this.clampAndRoundToStep(i);break;case"PageDown":t.preventDefault();let s=Math.min(n-(this.max-this.min)/10,n-this.step);r=this.clampAndRoundToStep(s);break;case"Enter":tc(t,this);return}r!==n&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=ue(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){let o=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,o){let n=this.getValueFromCoordinates(t,e),r=o==="min"?this.minValue:this.maxValue;o==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),r!==(o==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;let t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){let e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(let t of fs())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){let t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=ue(t,this.min,this.maxValue),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){let t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=ue(t,this.minValue,this.max),this.updateFormValue()}else{let t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,n=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),i=St({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),s=[];if(this.withMarkers)for(let p=this.min;p<=this.max;p+=this.step)s.push(this.getPercentageFromValue(p));let a=Y`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${St({vh:!o,"has-label":o})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=Y`
      <div
        id="hint"
        part="hint"
        class=${St({"has-slotted":n})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,c=this.withMarkers?Y`
          <div id="markers" part="markers">
            ${s.map(p=>Y`<span part="marker" class="marker" style=${No({"--position":`${p}%`})}></span>`)}
          </div>
        `:"",d=r?Y`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(p,g)=>this.withTooltip?Y`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(g):this.localize.number(g)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){let p=ue(this.getPercentageFromValue(this.minValue),0,100),g=ue(this.getPercentageFromValue(this.maxValue),0,100);return Y`
        ${a}

        <div id="slider" part="slider" class=${i}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${No({"--start":`${Math.min(p,g)}%`,"--end":`${Math.max(p,g)}%`})}
            ></div>

            ${c}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${No({"--position":`${p}%`})}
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
              style=${No({"--position":`${g}%`})}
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
      `}else{let p=ue(this.getPercentageFromValue(this.value),0,100),g=ue(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return Y`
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
              style=${No({"--start":`${g}%`,"--end":`${p}%`})}
            ></div>

            ${c}
            <span id="thumb" part="thumb" style=${No({"--position":`${p}%`})}></span>
          </div>

          ${d} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};st.formAssociated=!0;st.observeSlots=!0;st.css=[Be,dn,Ql];m([ot("#slider")],st.prototype,"slider",2);m([ot("#thumb")],st.prototype,"thumb",2);m([ot("#thumb-min")],st.prototype,"thumbMin",2);m([ot("#thumb-max")],st.prototype,"thumbMax",2);m([ot("#track")],st.prototype,"track",2);m([ot("#tooltip")],st.prototype,"tooltip",2);m([y()],st.prototype,"label",2);m([y({attribute:"hint"})],st.prototype,"hint",2);m([y({reflect:!0})],st.prototype,"name",2);m([y({type:Number,attribute:"min-value"})],st.prototype,"minValue",2);m([y({type:Number,attribute:"max-value"})],st.prototype,"maxValue",2);m([y({attribute:"value",reflect:!0,type:Number})],st.prototype,"defaultValue",2);m([_t()],st.prototype,"value",1);m([y({type:Boolean,reflect:!0})],st.prototype,"range",2);m([y({type:Boolean})],st.prototype,"disabled",2);m([y({type:Boolean,reflect:!0})],st.prototype,"readonly",2);m([y({reflect:!0})],st.prototype,"orientation",2);m([y({reflect:!0})],st.prototype,"size",2);m([rt("size")],st.prototype,"handleSizeChange",1);m([y({attribute:"indicator-offset",type:Number})],st.prototype,"indicatorOffset",2);m([y({type:Number})],st.prototype,"min",2);m([y({type:Number})],st.prototype,"max",2);m([y({type:Number})],st.prototype,"step",2);m([y({type:Boolean})],st.prototype,"autofocus",2);m([y({attribute:"tooltip-distance",type:Number})],st.prototype,"tooltipDistance",2);m([y({attribute:"tooltip-placement",reflect:!0})],st.prototype,"tooltipPlacement",2);m([y({attribute:"with-markers",type:Boolean})],st.prototype,"withMarkers",2);m([y({attribute:"with-tooltip",type:Boolean})],st.prototype,"withTooltip",2);m([y({attribute:"with-label",type:Boolean})],st.prototype,"withLabel",2);m([y({attribute:"with-hint",type:Boolean})],st.prototype,"withHint",2);m([y({attribute:!1})],st.prototype,"valueFormatter",2);st=m([wt("wa-slider")],st);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ic=nt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function sc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var Ot=class extends Ct{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Ir(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&sc(this.anchor,e)),n=!!(e&&sc(this,e));o||n||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=nc("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),fn(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);n.includes(e)||(n.push(e),t.setAttribute("aria-labelledby",n.join(" ")))}removeFromAriaLabelledBy(t,e){let r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new pn;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Pr(this)),this.body.hidden=!1,this.popup.active=!0,await gn(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new mn)}else{let t=new un;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),fn(this),await gn(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new hn)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:n}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:n}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:n}),e.addEventListener("click",this.handleClick,{signal:n}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:n}),e.addEventListener("mouseover",this.handleMouseOver,{signal:n}),e.addEventListener("mouseout",this.handleMouseOut,{signal:n})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Qe(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Qe(this,"wa-after-hide")}render(){return Y`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${St({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Ot.css=ic;Ot.dependencies={"wa-popup":vt};m([ot("slot:not([name])")],Ot.prototype,"defaultSlot",2);m([ot(".body")],Ot.prototype,"body",2);m([ot("wa-popup")],Ot.prototype,"popup",2);m([y()],Ot.prototype,"placement",2);m([y({type:Boolean,reflect:!0})],Ot.prototype,"disabled",2);m([y({type:Number})],Ot.prototype,"distance",2);m([y({type:Boolean,reflect:!0})],Ot.prototype,"open",2);m([y({type:Number})],Ot.prototype,"skidding",2);m([y({attribute:"show-delay",type:Number})],Ot.prototype,"showDelay",2);m([y({attribute:"hide-delay",type:Number})],Ot.prototype,"hideDelay",2);m([y()],Ot.prototype,"trigger",2);m([y({attribute:"without-arrow",type:Boolean,reflect:!0})],Ot.prototype,"withoutArrow",2);m([y()],Ot.prototype,"for",2);m([_t()],Ot.prototype,"anchor",2);m([rt("open",{waitUntilFirstUpdate:!0})],Ot.prototype,"handleOpenChange",1);m([rt("for")],Ot.prototype,"handleForChange",1);m([rt(["distance","placement","skidding"])],Ot.prototype,"handleOptionsChange",1);m([rt("disabled")],Ot.prototype,"handleDisabledChange",1);Ot=m([wt("wa-tooltip")],Ot);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ac=nt`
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
 */var lc=ho(class extends Fe{constructor(t){if(super(t),t.type!==de.PROPERTY&&t.type!==de.ATTRIBUTE&&t.type!==de.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!al(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===jt||e===kt)return e;let o=t.element,n=t.name;if(t.type===de.PROPERTY){if(e===o[n])return jt}else if(t.type===de.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(n))return jt}else if(t.type===de.ATTRIBUTE&&o.getAttribute(n)===e+"")return jt;return ll(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dt=class extends Nt{constructor(){super(...arguments),this.hasSlotController=new fo(this,"hint"),this.localize=new Ft(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Ar()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){De(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:lc(this.checked);return Y`
      <label
        part="base switch"
        class=${St({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${Yt(this.name)}
          value=${Yt(this.value)}
          .checked=${Yt(n)}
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
        class=${St({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};Dt.shadowRootOptions={...Nt.shadowRootOptions,delegatesFocus:!0};Dt.css=[dn,Be,ac];m([ot('input[type="checkbox"]')],Dt.prototype,"input",2);m([y()],Dt.prototype,"title",2);m([y({reflect:!0})],Dt.prototype,"name",2);m([y({reflect:!0})],Dt.prototype,"value",1);m([y({reflect:!0})],Dt.prototype,"size",2);m([rt("size")],Dt.prototype,"handleSizeChange",1);m([y({type:Boolean})],Dt.prototype,"disabled",2);m([y({type:Boolean,attribute:!1})],Dt.prototype,"checked",1);m([y({type:Boolean,attribute:"checked",reflect:!0})],Dt.prototype,"defaultChecked",2);m([y({type:Boolean,reflect:!0})],Dt.prototype,"required",2);m([y({attribute:"hint"})],Dt.prototype,"hint",2);m([y({attribute:"with-hint",type:Boolean})],Dt.prototype,"withHint",2);m([rt(["checked","defaultChecked"])],Dt.prototype,"handleStateChange",1);m([rt("disabled",{waitUntilFirstUpdate:!0})],Dt.prototype,"handleDisabledChange",1);Dt=m([wt("wa-switch")],Dt);Dt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *//*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var dc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"/></svg>';var pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"/></svg>';var uc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"/></svg>';var hc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"/></svg>';var mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>';var fc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';var gc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></svg>';var bc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></svg>';var wc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>';var vc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z"/></svg>';var yc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"/></svg>';var xc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z"/></svg>';var kc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"/></svg>';var Cc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z"/></svg>';var Sc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>';var Lc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';var Ec='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z"/></svg>';var $c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"/></svg>';var Ac='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"/></svg>';var Mc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z"/></svg>';var Tc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z"/></svg>';var Rc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z"/></svg>';var _c='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z"/></svg>';var Oc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z"/></svg>';var zc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z"/></svg>';var Pc='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';var Ic='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>';/*! Phosphor Icons, MIT License, Copyright (c) 2023 Phosphor Icons. https://phosphoricons.com */var Ur={"chevron-down":cc,"chevron-up":dc,"chevron-left":pc,"chevron-right":uc,check:hc,xmark:mc,"circle-xmark":fc,minus:gc,plus:bc,eye:wc,"eye-slash":vc,"grip-vertical":yc,ellipsis:xc,"arrow-up":kc,"arrow-down":Cc,"arrow-left":Sc,"arrow-right":Lc,trash:Ec,pencil:$c,undo:Ac,"text-b":Mc,"text-italic":Tc,"text-underline":Rc,"text-aa":_c,"text-align-left":Oc,"text-align-center":zc,"text-align-right":Pc,"text-align-justify":Ic},Fc=t=>`data:image/svg+xml,${encodeURIComponent(t)}`;Or("system",{resolver:(t,e,o,n)=>Ur[t]?Fc(Ur[t]):Hn.resolver(t,e,o,n),mutator:t=>t.setAttribute("fill","currentColor")});Or("default",{resolver:t=>Fc(Ur[t]??Ur.ellipsis),mutator:t=>t.setAttribute("fill","currentColor")});var Dc=matchMedia("(prefers-color-scheme: dark)"),Bc=()=>document.documentElement.classList.toggle("wa-dark",Dc.matches);Bc();Dc.addEventListener("change",Bc);var ws={home:'<path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',active:'<path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"/>',newposts:'<path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',members:'<path d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"/>',statslink:'<path d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"/>',help:'<path d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/>',searchlink:'<path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/>',account:'<path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/>',settings:'<path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',messages:'<path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"/>',admincp:'<path d="M80.57,117A8,8,0,0,1,91,112.57l29,11.61V96a8,8,0,0,1,16,0v28.18l29-11.61A8,8,0,1,1,171,127.43l-30.31,12.12L158.4,163.2a8,8,0,1,1-12.8,9.6L128,149.33,110.4,172.8a8,8,0,1,1-12.8-9.6l17.74-23.65L85,127.43A8,8,0,0,1,80.57,117ZM224,56v56c0,52.72-25.52,84.67-46.93,102.19-23.06,18.86-46,25.27-47,25.53a8,8,0,0,1-4.2,0c-1-.26-23.91-6.67-47-25.53C57.52,196.67,32,164.72,32,112V56A16,16,0,0,1,48,40H208A16,16,0,0,1,224,56Zm-16,0L48,56l0,56c0,37.3,13.82,67.51,41.07,89.81A128.25,128.25,0,0,0,128,223.62a129.3,129.3,0,0,0,39.41-22.2C194.34,179.16,208,149.07,208,112Z"/>',modcp:'<path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"/>',switcher:'<path d="M213.66,181.66l-32,32a8,8,0,0,1-11.32-11.32L188.69,184H48a8,8,0,0,1,0-16H188.69l-18.35-18.34a8,8,0,0,1,11.32-11.32l32,32A8,8,0,0,1,213.66,181.66Zm-139.32-64a8,8,0,0,0,11.32-11.32L67.31,88H208a8,8,0,0,0,0-16H67.31L85.66,53.66A8,8,0,0,0,74.34,42.34l-32,32a8,8,0,0,0,0,11.32Z"/>',logout:'<path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>',login:'<path d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"/>',register:'<path d="M256,136a8,8,0,0,1-8,8H232v16a8,8,0,0,1-16,0V144H200a8,8,0,0,1,0-16h16V112a8,8,0,0,1,16,0v16h16A8,8,0,0,1,256,136Zm-57.87,58.85a8,8,0,0,1-12.26,10.3C165.75,181.19,138.09,168,108,168s-57.75,13.19-77.87,37.15a8,8,0,0,1-12.25-10.3c14.94-17.78,33.52-30.41,54.17-37.17a68,68,0,1,1,71.9,0C164.6,164.44,183.18,177.07,198.13,194.85ZM108,152a52,52,0,1,0-52-52A52.06,52.06,0,0,0,108,152Z"/>',link:'<path d="M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z"/>'};function Nc(t,e){return!ws[e]||!/^\s*<a[\s>]/.test(t)?t:t.replace(/<a\b/,`<a data-mw-icon="${e}"`).replace(/<span (class="[^"]*\bnm-)/g,"<span data-mw-badge $1")}function Hc(t){return t.replace(/ data-mw-icon="[\w-]+"/g,"").replace(/<span data-mw-badge /g,"<span ")}var rm=t=>`url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'>${t.replace(/"/g,"'")}</svg>`.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,im={round:"999px",soft:"8px",square:"0"};function Vc(t){if(!t)return[];let e=t.show==="icons",o=t.size?`${t.size}px`:e?"20px":"1.15em",n=[];n.push(`[data-mw-icon] {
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
}`);for(let[r,i]of Object.entries(ws))n.push(`[data-mw-icon="${r}"] {
  --mw-ic: ${rm(i)};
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
  border-radius: ${im[t.tile]} !important;
  text-decoration: none;
  box-sizing: border-box;
}`,`[data-mw-icon]:hover,
[data-mw-icon]:focus-visible {
  background: color-mix(in srgb, var(--color-primary) 26%, transparent) !important;
}`)}return n}var Pt=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"],jc={board:"Board name",nav:"Navigation",category:"Category headers",forum:"Forum titles",topic:"Topic titles",postname:"Names on posts",posttext:"Post text",profilename:"Profile names",membername:"Member list names"},Wc={board:".mw-f-board, .mw-f-board a",nav:".mw-f-nav, .mw-f-nav a",category:".mw-f-category, .mw-f-category span",forum:".mw-f-forum, .mw-f-forum a",topic:".mw-f-topic, .mw-f-topic a",postname:".mw-f-postname, .mw-f-postname a",posttext:".postcolor",profilename:".mw-f-profilename",membername:".mw-f-membername, .mw-f-membername a"},Uc={header:"Header",navigation:"Navigation and sidebar",category:"Category headers",forum:"Forums",topic:"Topics in a forum",post:"Posts",miniprofile:"Mini profiles on posts",profile:"Profiles",member:"Member list entries",stats:"Board stats"},qr=["topLeft","topRight","bottomRight","bottomLeft"],qc={topLeft:"Top left",topRight:"Top right",bottomRight:"Bottom right",bottomLeft:"Bottom left"},Gc=120,Zc={post:"Pictures on posts",profile:"Profile pictures",member:"Member list pictures",small:"Small pictures (menu, last post, topic starter)"},Xc={square:"Square corners",rounded:"Rounded corners",circle:"Circle",arch:"Arch (rounded top)"},Kc={none:"No frame",thin:"Thin line",thick:"Thick line",double:"Double line",floating:"Floating line"},Yc={border:"Strong lines",accent:"Accent",link:"Links",text:"Text"},Jc={top:"Top",center:"Center",bottom:"Bottom"};var Qc={both:"Icons and words",icons:"Icons only"},td={none:"No tile",round:"Round tile",soft:"Rounded square",square:"Square tile"},vs=[14,32];function ed(t){return/^https:\/\/[^\s"'<>()\\]+$/.test(t)||t.length<=12&&!/[<>"'&\\`]/.test(t)}var Ho={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},Gr=Object.keys(Ho),ys={words:"Words",emoji:"Emoji",both:"Emoji and words"},od=30;function Zr(t){return t.length>=1&&t.length<=12&&!/[<>"'&\\`\s]/.test(t)}var Ue={portrait:"Portrait",name:"Character name",alias:"Writer's alias",group:"Member group",fields:"Character facts",stats:"Post count",date:"Post date",links:"Links",about:"About",history:"History",writer:"The writer (OOC)",allposts:"All posts link",fact:"Your own fact",link:"Your own link",image:"Header image",boardname:"Board name",tagline:"Tagline",text:"Your own words",quicklinks:"Board links",search:"Search bar",toggle:"Light and dark switch",divider:"Ornament divider",cattitle:"Category name",staff:"Staff team",heading:"Heading",home:"Home link",active:"Active topics link",newposts:"New posts link",members:"Member list link",statslink:"Stats link",help:"Help link",searchlink:"Search page link",account:"Account menu",settings:"Settings link",messages:"Messages link",admincp:"Admin CP link",modcp:"Mod CP link",switcher:"Account switcher",logout:"Log out link",login:"Log in link",register:"Register link",forumtitle:"Forum name",forumimage:"Forum image",namepanel:"Name panel",description:"Forum description",subforums:"Subforums",forumstats:"Topic and reply counts",lastpost:"Last post",lastavatar:"Last poster's picture",lasttopic:"Last post's topic",lastby:"Last poster's name",lastdate:"Last post's date",leader:"Dotted leader line",topictitle:"Topic title",prefix:"Prefix",newmark:"New posts mark",modbox:"Moderator checkbox",pages:"Page links",topicdesc:"Topic description",starter:"Started by",topicstats:"Reply and view counts",replies:"Reply count",views:"View count",statstitle:"Stats title",activity:"Activity box",statlinks:"Stats links",totalposts:"Total posts",totaltopics:"Total topics",totalmembers:"Total members",onlinecount:"Online now count",recordonline:"Most online record",onlinelist:"Who is online",onlinetoday:"Online today",birthdays:"Birthdays",newest:"Newest member",listlinks:"Online list links",stafflink:"Staff list link",report:"Report link",delete:"Delete button",edit:"Edit button",quote:"Quote button",quoteline:"Quote under the name",status:"Online status",pm:"Message link",filetab:"File tab (group and number)",listtitle:"Forum title",activeusers:"Who is reading",sort:"Sort options",mltitle:"Directory title",mlsearch:"Search form",pagestop:"Page links (top)",pagesbottom:"Page links (bottom)",welcome:"Welcome and picture",hits:"Visit count",subtitle:"Subforums heading",entrytab:"Entry number tab",iclabel:"In character label",ooclabel:"Out of character label",accountfacts:"Played by, joined and last active",oocnotes:"Out of character notes",linked:"Linked accounts",starteravatar:"Topic starter's picture",startername:"Topic starter's name",startdate:"Date the topic started",topiccount:"Topic count",forumposts:"Post count (forum)",viewing:"Who is viewing count",playedby:"Played by",joined:"Joined date",lastactive:"Last active",myavatar:"Your picture (menu)",myname:"Welcome with your name"},Xr={lastpost:["lastavatar","lasttopic","lastby","lastdate"],starter:["starteravatar","startername","startdate"],forumstats:["topiccount","forumposts","viewing"],accountfacts:["playedby","joined","lastactive"],welcome:["myavatar","myname"],activity:["totalposts","totaltopics","totalmembers","newest"]},no=["fact","link","text"],nd={pill:"Pill",box:"Box",line:"Plain line"},rd={pill:"Pill",button:"Button",text:"Plain text link"},sm=40,id=999;function yn(t){return t.length<=300&&/^(https:\/\/|\/|index\.php|\?)/.test(t)&&!/["'<>\s\\`]/.test(t)}var Kr=400;function xn(t){return t.trim().length>0&&t.length<=Kr&&!/[<>]/.test(t)}function qe(t){return t.trim().length>0&&t.length<=sm&&!/[<>]/.test(t)}var re=24,sd=5;var ad=["blur","field","image","color","gradient","group"],ld={post:"Behind the portrait on posts",profile:"Behind the portrait on profiles",header:"Behind the header"},cd={blur:"The portrait again, blurred",field:"A picture from each character's profile",image:"One picture for everyone",color:"A color",gradient:"A gradient",group:"The member's group color"},dd={post:{section:"postRow",parts:["postRow.icon","postRow.side","postRow.top"]},profile:{section:"profile",parts:["profile.cover","profile.single","profile.split","profile.tabbed"]},header:{section:"header",parts:["header.arch","header.custom","header.foundation","header.hero","header.slim","header.split"]}},pd=["image","color","gradient"];var vo=12,Qt=24,kn=64,Yr=400,Me=["start","center","end"];var ud=/^[\w.-]+(\/[\w-]+)?@\d+(\.\d+)*$/;var Jr={text:{label:"Text",css:"var(--color-text)"},textMuted:{label:"Quiet text",css:"var(--color-text-light)"},accent:{label:"Accent",css:"var(--color-primary)"},onAccent:{label:"Text on accent",css:"var(--color-on-primary)"},link:{label:"Links",css:"var(--color-link)"},background:{label:"Page background",css:"var(--color-bg)"},surface:{label:"Panels",css:"var(--color-white)"},surfaceAlt:{label:"Boxes",css:"var(--color-accent)"},card:{label:"Cards",css:"var(--color-card-bg)"},border:{label:"Borders",css:"var(--color-border)"},borderStrong:{label:"Strong lines",css:"var(--color-border-dark)"},transparent:{label:"See-through",css:"transparent"}},hd={none:"As written",upper:"CAPITALS",lower:"lower case",title:"Each Word Capped",small:"Small capitals"},md={left:"Left",center:"Center",right:"Right",justify:"Both edges"},fd={solid:"Solid",dashed:"Dashed",dotted:"Dotted",double:"Double"},gd={none:"None",soft:"Soft",strong:"Strong",glow:"Glow",inset:"Pressed in"},bd={soft:"Soft",glow:"Glow",offset:"Offset in the accent color",lift:"Lifted"},wd=4,vd={wave:"Waves",scallop:"Scallops",zigzag:"Zigzag",torn:"Torn paper",steps:"Notches",drip:"Drips"},yd={bottom:"Bottom",top:"Top",both:"Top and bottom"},xs=[4,48],xd={dots:"Dots",lines:"Fine lines",stripes:"Wide stripes",grid:"Grid",crosshatch:"Crosshatch",grain:"Paper grain"},kd=["all","top","right","bottom","left"],tr=[12,120],Cd={square:"Square",portrait:"Tall (3 by 4)",tall:"Taller (2 by 3)",landscape:"Wide (4 by 3)",wide:"Wider (16 by 9)",banner:"Banner (3 by 1)",circle:"Circle",free:"Its own shape"},er=[24,1200],Sd={top:"Top",center:"Middle",bottom:"Bottom",left:"Left",right:"Right"},ks=80,Ld=12,Ed=200;function yo(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Cs(t,e){let o=t.fields[e];return o?`<!-- |field_${o}| -->`:null}function $d(t,e){let o=e.slice(4);if(!(o in t))throw new Error(`Missing renderer value {{${e}}}`);return t[o]}function Ad(t,e,o){if(o.includes("|"))return o.split("|").some(n=>Ad(t,e,n));if(o.startsWith("raw:"))return $d(e,o).trim()!=="";if(o.startsWith("field:"))return Cs(t,o.slice(6))!==null;if(o==="board.tagline")return t.board.tagline.trim()!=="";if(o==="board.name")return!0;if(o.startsWith("image:")){let n=o.slice(6);if(n!=="header"&&n!=="background")throw new Error(`Unknown image {{#if ${o}}}`);return!!t.images[n]}throw new Error(`Unknown condition {{#if ${o}}}`)}function Vo(t,e,o={}){let n=/\{\{#(if|unless) ([\w:.|-]+)\}\}((?:(?!\{\{#(?:if|unless) )[\s\S])*?)\{\{\/\1\}\}/g,r=t;for(let i="";i!==r;)i=r,r=r.replace(n,(s,a,l,c)=>Ad(e,o,l)!==(a==="if")?"":a==="if"&&l.split("|").every(d=>d.startsWith("field:"))?c.replace(/^(\s*<[a-zA-Z][\w-]*)(?=[\s>])(?![^>]*data-mw-empty)/,"$1 data-mw-empty-group"):c);if(r=r.replace(/\{\{([\w:.-]+)\}\}/g,(i,s)=>{if(s.startsWith("raw:"))return $d(o,s);if(s==="board.name")return yo(e.board.name);if(s==="board.tagline")return yo(e.board.tagline);if(s.startsWith("field:")){let a=Cs(e,s.slice(6));return a?`<span class="mw-fv" data-mw-empty>${a}</span>`:""}if(s.startsWith("fieldlink:")){let a=Cs(e,s.slice(10));return a?`<span class="mw-link-src" data-mw-empty hidden>${a}</span>`:""}throw new Error(`Unknown placeholder {{${s}}}`)}),/\{\{[#/]?[\w:.-]/.test(r))throw new Error("Unclosed or malformed placeholder left in template");return r}function Td(t){return new Set(Object.keys(t.tokens.elements??{}))}var Ss=t=>`[data-mw-el="${t}"]`;function Qr(t,e){return typeof t=="string"?Jr[t].css:t[e]}var am={none:"none",soft:"0 2px 8px rgba(0, 0, 0, 0.12)",strong:"0 6px 18px rgba(0, 0, 0, 0.3)",glow:"0 0 12px color-mix(in srgb, var(--color-primary) 60%, transparent)",inset:"inset 0 2px 6px rgba(0, 0, 0, 0.25)"},lm={soft:"0 1px 3px rgba(0, 0, 0, 0.35)",glow:"0 0 8px color-mix(in srgb, var(--color-primary) 70%, transparent)",offset:"2px 2px 0 var(--color-primary)",lift:"0 3px 0 rgba(0, 0, 0, 0.2), 0 6px 12px rgba(0, 0, 0, 0.2)"},cm={soft:"drop-shadow(0 1px 2px rgba(0, 0, 0, 0.35))",glow:"drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 70%, transparent))",offset:"drop-shadow(2px 2px 0 var(--color-primary))",lift:"drop-shadow(0 3px 0 rgba(0, 0, 0, 0.2)) drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2))"},dm={none:["text-transform","none"],upper:["text-transform","uppercase"],lower:["text-transform","lowercase"],title:["text-transform","capitalize"],small:["font-variant","small-caps"]},ve=t=>`${Math.round(t*100)/100}px`,pm=t=>/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`;function um(t){let e=[];if(t.hide&&e.push("display: none"),t.font&&e.push(`font-family: ${pm(t.font)}, var(--font-body)`),t.size!==void 0&&e.push(`font-size: ${ve(t.size)}`),t.weight!==void 0&&e.push(`font-weight: ${t.weight}`),t.italic!==void 0&&e.push(`font-style: ${t.italic?"italic":"normal"}`),t.underline!==void 0&&e.push(`text-decoration-line: ${t.underline?"underline":"none"}`),t.case){let[o,n]=dm[t.case];e.push(`${o}: ${n}`),t.case==="small"&&e.push("text-transform: none")}return t.spacing!==void 0&&e.push(`letter-spacing: ${ve(t.spacing)}`),t.lineHeight!==void 0&&e.push(`line-height: ${t.lineHeight}`),t.align&&e.push(`text-align: ${t.align}`),t.padX!==void 0&&e.push(`padding-left: ${ve(t.padX)}`,`padding-right: ${ve(t.padX)}`),t.padY!==void 0&&e.push(`padding-top: ${ve(t.padY)}`,`padding-bottom: ${ve(t.padY)}`),t.radius!==void 0&&e.push(`border-radius: ${ve(t.radius)}`),t.shadow&&e.push(`box-shadow: ${am[t.shadow]}`),t.opacity!==void 0&&e.push(`opacity: ${t.opacity}`),t.textShadow&&e.push(t.textGradient?`filter: ${cm[t.textShadow]}`:`text-shadow: ${lm[t.textShadow]}`),t.width!==void 0&&e.push(`width: ${ve(t.width)}`,"max-width: 100%"),t.ratio&&t.ratio!=="free"&&e.push(`aspect-ratio: ${hm[t.ratio]}`,"height: auto","overflow: hidden","object-fit: cover"),t.ratio==="free"&&e.push("aspect-ratio: auto","height: auto"),t.ratio==="circle"?e.push("border-radius: 50%"):t.ratio&&t.radius===void 0&&e.push("border-radius: 0"),t.focus&&e.push(`object-position: ${t.focus}`,`background-position: ${t.focus}`),e.push(...bm(t)),e}var hm={square:"1 / 1",portrait:"3 / 4",tall:"2 / 3",landscape:"4 / 3",wide:"16 / 9",banner:"3 / 1",circle:"1 / 1"};function mm(t){let e=[];return t.ratio&&t.ratio!=="free"?e.push("width: 100%","height: 100%","max-width: none","object-fit: cover"):(t.ratio==="free"||t.width!==void 0)&&e.push("width: 100%","height: auto","max-width: none"),t.ratio&&e.push("border-radius: inherit"),t.focus&&e.push(`object-position: ${t.focus}`),e}function Ls(t,e,o){let n=[];t.color&&n.push(`color: ${Qr(t.color,e)}`);let r=o??jo,i=!t.gradient&&t.background?Qr(t.background,e):void 0,s=[];if(t.textGradient&&s.push({image:r(t.textGradient),size:"auto",clip:"text"}),t.texture)for(let[a,l]of fm(t.texture,e))s.push({image:a,size:l,clip:"padding-box"});if(t.gradient&&s.push({image:r(t.gradient),size:"auto",clip:"padding-box"}),!s.length)i&&n.push(`background: ${i}`);else if(s[s.length-1].clip==="text"&&s.push({image:"linear-gradient(transparent, transparent)",size:"auto",clip:"padding-box"}),i&&n.push(`background-color: ${i}`),n.push(`background-image: ${s.map(a=>a.image).join(", ")}`),n.push(`background-size: ${s.map(a=>a.size).join(", ")}`,"background-repeat: repeat","background-position: 0 0"),t.textGradient){let a=s.map(l=>l.clip).join(", ");n.push(`-webkit-background-clip: ${a}`,`background-clip: ${a}`),n.push("-webkit-text-fill-color: transparent","color: transparent")}if(t.stroke&&n.push(`-webkit-text-stroke: ${ve(t.stroke.width*2)} ${Qr(t.stroke.color,e)}`,"paint-order: stroke fill"),t.border){let a=t.border,l=`${ve(a.width)} ${a.style} ${Qr(a.color,e)}`;n.push(a.sides==="all"?`border: ${l}`:`border-${a.sides}: ${l}`)}return n}function fm(t,e){let o=`color-mix(in srgb, var(--color-text) ${Math.round(t.strength*100)}%, transparent)`;switch(t.kind){case"dots":return[[`radial-gradient(${o} 1px, transparent 1.6px)`,"10px 10px"]];case"lines":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 6px)`,"auto"]];case"stripes":return[[`repeating-linear-gradient(-45deg, ${o} 0 10px, transparent 10px 20px)`,"auto"]];case"grid":return[[`linear-gradient(${o} 1px, transparent 1px)`,"16px 16px"],[`linear-gradient(90deg, ${o} 1px, transparent 1px)`,"16px 16px"]];case"crosshatch":return[[`repeating-linear-gradient(45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"],[`repeating-linear-gradient(-45deg, ${o} 0 1px, transparent 1px 7px)`,"auto"]];case"grain":{let n=e==="dark"?1:0,r=Math.round(t.strength*2*100)/100,i=`<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${n} 0 0 0 0 ${n} 0 0 0 0 ${n} ${r} 0 0 0 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;return[[Rd(i),"160px 160px"]]}}}var Rd=t=>`url("data:image/svg+xml,${t.replace(/%/g,"%25").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/#/g,"%23")}")`,gm={wave:"M0 0H40V10C35 0 25 0 20 10S5 20 0 10Z",scallop:"M0 0H40V6A10 10 0 0 1 20 6A10 10 0 0 1 0 6Z",zigzag:"M0 0H40V8L30 20L20 8L10 20L0 8Z",torn:"M0 0H40V12L37 15L33 11L29 17L25 12L21 16L17 10L13 14L9 11L5 16L0 12Z",steps:"M0 0H40V8H30V18H20V8H10V18H0Z",drip:"M0 0H40V6H35C35 6 35 17 32 17S29 6 29 6H17C17 6 17 12 15 12S13 6 13 6H0Z"};function Md(t,e){let o=`<path d='${gm[t]}'/>`;return Rd(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 20' preserveAspectRatio='none'>${e?`<g transform='matrix(1 0 0 -1 0 20)'>${o}</g>`:o}</svg>`)}function bm(t){let e=t.edge;if(!e)return[];let o=e.size,n=`${o*2}px ${o}px`,r=`${Md(e.shape,!0)} top center / ${n} repeat-x`,i=`${Md(e.shape,!1)} bottom center / ${n} repeat-x`,s=(d,u)=>`linear-gradient(#000 0 0) ${d} / 100% calc(100% - ${u}px) no-repeat`,a=e.side==="bottom"?[i,s("top",o-1)]:e.side==="top"?[r,s("bottom",o-1)]:[r,i,s("center",2*o-2)],l=[`-webkit-mask: ${a.join(", ")}`,`mask: ${a.join(", ")}`],c=(t.padY??6)+o;return e.side!=="top"&&l.push(`padding-bottom: ${ve(c)}`),e.side!=="bottom"&&l.push(`padding-top: ${ve(c)}`),l}var Es=(t,e)=>e.length?`${t} {
${e.map(o=>`  ${o} !important;`).join(`
`)}
}`:"";function _d(t){let e=[],o=t.tokens.themes,n=o.defaultTheme,r=n==="light"?"dark":"light";for(let[i,s]of Object.entries(t.tokens.elements??{}))if(e.push(Es(Ss(i),[...um(s),...Ls(s,n)])),e.push(Es(`${Ss(i)} img`,mm(s))),o[r]){let a=Ls(s,n).join(),l=Ls(s,r);l.join()!==a&&e.push(Es(`:root[data-theme="${r}"] ${Ss(i)}`,l))}return e.filter(Boolean)}function ti(t){return/^[\w-]+$/.test(t)?t:`'${t.replace(/'/g,"")}'`}function ei(t){return`${Math.round(t*1e3)/10}%`}function or(t){let e=t.tokens.backdrop?.kind;return e==="gradient"&&t.tokens.backdrop?.gradient?"gradient":e==="plain"?"plain":t.images.background?"photo":"plain"}function ye(t){return(t.stops?.length?[...t.stops]:[{color:t.from,at:0},{color:t.to,at:100}]).sort((o,n)=>o.at-n.at)}function jo(t,e=1){let o=i=>e>=1?i:`color-mix(in srgb, ${i} ${ei(e)}, transparent)`,n=ye(t).map(i=>`${o(i.color)} ${Math.round(i.at*10)/10}%`).join(", "),r=`at ${t.x??50}% ${t.y??50}%`;return t.shape==="radial"?`radial-gradient(circle ${r}, ${n})`:t.shape==="conic"?`conic-gradient(from ${t.angle}deg ${r}, ${n})`:`linear-gradient(${t.angle}deg, ${n})`}function wm(t){let e=[];for(let[o,n]of Object.entries(t)){let r=n.blur??(n.fill==="blur"||n.fill==="field"?24:0),i=r?`blur(${ie(r)}) saturate(1.1) var(--bg-filter)`:"none",s=n.fill==="image"&&n.image?`background: url("${n.image}") center / cover no-repeat;`:n.fill==="color"&&n.color?`background: ${n.color};`:n.fill==="gradient"&&n.gradient?`background: ${jo(n.gradient)};`:n.fill==="group"?"background: currentColor;":"";if(o==="header"){s&&e.push(`#logo .mw-box-header {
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
}`))}return e}function vm(t){if(t.gradient)return jo(t.gradient,t.strength);let e=`color-mix(in srgb, ${t.color} ${ei(t.strength)}, transparent)`;return`linear-gradient(${e}, ${e})`}function $s(t,e,o,n,r){return[...n?[`--bg-image: ${jo(n)};`,"--bg-filter: none;"]:[`--bg-filter: brightness(${e.brightness}) saturate(${e.saturation});`],...r&&!n?[`--bg-image: ${vm(r.layer)}, url("${r.photo}");`]:[],`--color-bg: ${t.background};`,`--color-white: ${t.surface};`,`--color-accent: ${t.surfaceAlt};`,`--color-primary: ${t.accent};`,`--color-on-primary: ${t.onAccent};`,`--color-secondary: ${t.link};`,`--color-text: ${t.text};`,`--color-text-light: ${t.textMuted};`,`--color-link: ${t.link};`,`--color-link-hover: ${t.accent};`,`--color-border: ${t.border};`,`--color-border-dark: ${t.borderStrong??`color-mix(in srgb, ${t.border} 70%, ${t.text})`};`,`--color-card-bg: color-mix(in srgb, ${t.card??t.surfaceAlt} ${ei(o.card)}, transparent);`,`--color-card-bg-alt: color-mix(in srgb, ${t.panel??t.surface} ${ei(o.panel)}, transparent);`]}var ym={compact:.75,cozy:1,spacious:1.3},xm={none:0,soft:.08,strong:.25};function ie(t){return`${Math.round(t*100)/100}px`}function Od(t){let e=t.tokens,o=e.typography,n=ym[e.shape.density],r=xm[e.shape.shadow],i=[`--font-decorative: ${ti(o.headingFont)}, serif;`,`--font-display: ${ti(o.labelFont??o.bodyFont)}, sans-serif;`,`--font-body: ${ti(o.bodyFont)}, sans-serif;`,`--font-size-base: ${ie(o.baseSizePx)};`,`--font-size-small: ${ie(o.baseSizePx/o.scaleRatio)};`,`--font-size-medium: ${ie(o.baseSizePx)};`,`--font-size-large: ${ie(o.baseSizePx*o.scaleRatio)};`,"--font-shadow-small: none;",`--spacing-xs: ${ie(4*n)};`,`--spacing-sm: ${ie(8*n)};`,`--spacing-md: ${ie(16*n)};`,`--spacing-lg: ${ie(24*n)};`,`--spacing-xl: ${ie(36*n)};`,"--avatar-userbar: 75px;","--avatar-miniprofile: 200px;","--avatar-topic: 36px;","--width-wrapper: 1200px;","--width-inner: 1100px;",`--radius-sm: ${ie(e.shape.radiusPx)};`,`--radius-md: ${ie(e.shape.radiusPx*1.25)};`,"--radius-lg: 999px;",`--border-width: ${ie(e.shape.borderWidthPx)};`,"--transition-speed: 0.2s;",`--color-shadow: rgba(0, 0, 0, ${r});`,`--shadow-small: 0 2px 8px rgba(0, 0, 0, ${r});`,`--shadow-medium: -1px 3px 8px rgba(0, 0, 0, ${r*2});`,`--shadow-large: 5px 6px 8px rgba(0, 0, 0, ${r*2});`,`--bg-image: ${t.images.background&&or(t)==="photo"?`url("${t.images.background}")`:"none"};`,`--header-image: ${t.images.header?`url("${t.images.header}")`:"none"};`],s=e.themes,a=s[s.defaultTheme],l=[],c=[],d=e.backgroundDim,u=h=>or(t)==="gradient"?e.backdrop.gradient[h]:void 0,p=h=>{let M=e.backdrop?.overlay?.[h];return M&&t.images.background&&or(t)==="photo"&&M.strength>0?{photo:t.images.background,layer:M}:void 0};l.push(`:root {
  ${[...i,...$s(a,d[s.defaultTheme],e.panelOpacity[s.defaultTheme],u(s.defaultTheme),p(s.defaultTheme))].join(`
  `)}
}`);for(let h of["light","dark"]){let M=s[h];M&&l.push(`:root[data-theme="${h}"] {
  ${$s(M,d[h],e.panelOpacity[h],u(h),p(h)).join(`
  `)}
}`)}if(s.light&&s.dark)for(let h of["light","dark"]){let M=s[h];l.push(`@media (prefers-color-scheme: ${h}) {
  :root:has(#redirect-screen) {
    ${$s(M,d[h],e.panelOpacity[h],u(h),p(h)).join(`
    `)}
  }
}`)}let g=h=>Object.entries(e.groupColors).map(([M,C])=>`--group-${M}: ${typeof C=="string"?C:C[h]};`);if(Object.keys(e.groupColors).length){l.push(`:root {
  ${g(s.defaultTheme).join(`
  `)}
}`);for(let h of["light","dark"])s[h]&&l.push(`:root[data-theme="${h}"] {
  ${g(h).join(`
  `)}
}`)}for(let h of Object.keys(e.groupColors)){let M=`.group-${h}`;l.push(`${M},
${M} a:link,
${M} a:visited,
${M} a:hover,
${M} a:focus,
${M} a:active {
  color: var(--group-${h});
}`)}l.push(...wm(e.covers??{})),l.push(...Vc(e.menuIcons)),c.push(..._d(t));let f={topLeft:"top-left",topRight:"top-right",bottomRight:"bottom-right",bottomLeft:"bottom-left"};for(let[h,M]of Object.entries(e.shape.corners??{})){let C=qr.filter(A=>M[A]!==void 0);if(!C.length)continue;let z=C.map(A=>`  border-${f[A]}-radius: ${ie(M[A])} !important;`).join(`
`),k=h==="header"||h==="navigation"?"":`
  overflow: clip;`;l.push(`.mw-box-${h} {
${z}${k}
}`)}for(let[h,M]of Object.entries(e.avatars??{})){let C=Cm(M);C.length&&l.push(`.mw-av-${h} img:not([aria-hidden="true"] img) {
${C.map(z=>`  ${z} !important;`).join(`
`)}
}`)}for(let[h,M]of Object.entries(e.typography.spotFonts??{})){let C=Wc[h];C&&l.push(`${C} {
  font-family: ${ti(M)}, var(--font-body) !important;
}`)}return l.push(...c),l.join(`

`)+`
`}function zd(t){let e=t.tokens.typography;return`https://fonts.googleapis.com/css2?${[...new Set([e.headingFont,e.bodyFont,e.labelFont,...Object.values(e.spotFonts??{}),...Object.values(t.tokens.elements??{}).map(r=>r.font)].filter(r=>!!r))].map(r=>`family=${encodeURIComponent(r).replace(/%20/g,"+")}`).join("&")}&display=swap`}var km={border:"--color-border-dark",accent:"--color-accent",link:"--color-link",text:"--color-text"};function Cm(t){let e=[],o=`var(${km[t.frameColor??"border"]})`;return t.shape==="square"&&e.push("border-radius: 0"),t.shape==="rounded"&&e.push("border-radius: 14px"),t.shape==="arch"&&e.push("border-radius: 999px 999px 0 0"),t.shape==="circle"&&e.push("border-radius: 50%","aspect-ratio: 1 / 1","height: auto","object-fit: cover"),(t.shape==="arch"||t.focus)&&e.push("object-fit: cover"),t.focus&&e.push(`object-position: center ${t.focus}`),t.frame==="none"&&e.push("border: 0","outline: 0"),t.frame==="thin"&&e.push(`border: 2px solid ${o}`,"outline: 0"),t.frame==="thick"&&e.push(`border: 5px solid ${o}`,"outline: 0"),t.frame==="double"&&e.push(`border: 6px double ${o}`,"outline: 0"),t.frame==="floating"&&e.push("border: 0",`outline: 2px solid ${o}`,"outline-offset: 4px"),t.frameColor&&!t.frame&&e.push(`border-color: ${o}`,`outline-color: ${o}`),t.frame&&t.frame!=="none"&&e.push("box-sizing: border-box"),[...new Set(e)]}var Ms=["none","botanical","celestial","deco","minimal"];function Sm(t){let e=t+1831565813>>>0;return()=>{e=e+1831565813>>>0;let o=e;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}var bt=t=>Number(t.toFixed(2));function xe(t,e,o){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${e}" fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round">${o}</svg>`}function Ut(t,e,o,n,r){let i=o*Math.PI/180,s=t+Math.cos(i)*n,a=e+Math.sin(i)*n,l=n*.38,c=-Math.sin(i)*l,d=Math.cos(i)*l,u=(t+s)/2,p=(e+a)/2;if(!r)return`<path fill="#000" stroke="none" d="M${bt(t)} ${bt(e)} Q${bt(u+c)} ${bt(p+d)} ${bt(s)} ${bt(a)} Q${bt(u-c)} ${bt(p-d)} ${bt(t)} ${bt(e)}Z"/>`;let g=-Math.sin(i)*.45,f=Math.cos(i)*.45,h=(M,C,z)=>`M${bt(t+M)} ${bt(e+C)} Q${bt(u+c*z+M)} ${bt(p+d*z+C)} ${bt(s)} ${bt(a)} L${bt(t+M)} ${bt(e+C)}Z`;return`<path fill="#000" stroke="none" d="${h(g,f,1)} ${h(-g,-f,-1)}"/>`}function As(t,e,o){return`M${bt(t-o)} ${bt(e)} a${o} ${o} 0 1 0 ${bt(o*2)} 0 a${o} ${o} 0 1 0 ${bt(-o*2)} 0Z`}function Cn(t,e,o,n,r,i=0,s=-90){let a=[];for(let c=0;c<o*2;c++){let d=c%2===0?n:r,u=(s+c*180/o)*Math.PI/180;a.push(`${bt(t+Math.cos(u)*d)} ${bt(e+Math.sin(u)*d)}`)}let l=`M${a.join(" L")}Z`;return i>0?`<path fill="#000" fill-rule="evenodd" stroke="none" d="${l} ${As(t,e,i)}"/>`:`<path fill="#000" stroke="none" d="${l}"/>`}function Lm(t,e){let o=e>.6,n=1+Math.round(e*3),r=t()<.5,i=t()<.5?1:3,s='<path stroke-width="1.4" d="M12 22 Q12 14 12 4"/>';i===1?s+=Ut(12,16,-60,9,o)+Ut(12,12,-120,9,o):s+=Ut(12,18,-35,8,o)+Ut(12,14,-145,8,o)+Ut(12,10,-90,7,o),r&&e>.3&&(s+='<circle fill="#000" stroke="none" cx="17" cy="6" r="1.6"/>');let a='<path stroke-width="1.2" d="M8 12 Q50 6 100 12 T192 12"/>';for(let d=1;d<=n;d++){let u=d*(70/(n+1));a+=Ut(100-u-10,10,-150-t()*20,8,o),a+=Ut(100+u+10,10,-30+t()*20,8,o)}let l=Math.floor(t()*3);if(l===0)a+=Ut(100,12,-90,10,o)+Ut(100,12,-45,9,o)+Ut(100,12,-135,9,o),r&&(a+='<circle fill="#000" stroke="none" cx="100" cy="17" r="2"/>');else if(l===1)a+=Ut(100,16,-60,12,o)+Ut(100,16,-120,12,o),a+='<circle fill="#000" stroke="none" cx="100" cy="16" r="2.2"/>';else{for(let d=0;d<5;d++)a+=Ut(100,12,-90+d*72,8,!1);a+=`<path fill="#000" fill-rule="evenodd" stroke="none" d="${As(100,12,3)} ${As(100,12,1.4)}"/>`}let c='<path stroke-width="1.4" d="M4 44 Q4 4 44 4"/>';return c+=Ut(6,30,-20,9,o)+Ut(18,8,70,9,o),e>.4&&(c+=Ut(9,18,-45,8,o)+Ut(30,6,30,8,o)),{divider:xe(200,24,a),mark:xe(24,24,s),corner:xe(48,48,c)}}function Em(t,e){let o=[4,5,6,8][Math.floor(t()*4)],n=t()<.4,r=n?'<path fill="#000" stroke="none" d="M15 3 A9 9 0 1 0 21 17 A7 7 0 1 1 15 3Z"/>'+Cn(19,6,4,2.6,.9):Cn(12,12,o,10,o>5?4.5:4,e>.6?1.6:0),i=2+Math.round(e*4),s='<path stroke-width="0.9" d="M6 12 H82 M118 12 H194"/>';for(let c=0;c<i;c++){let d=14+c*(62/i);s+=Cn(d,12+(t()-.5)*6,4,1.8+t()*1.4,.7),s+=Cn(200-d,12+(t()-.5)*6,4,1.8+t()*1.4,.7)}s+=n?'<path fill="#000" stroke="none" d="M103 3 A9 9 0 1 0 109 17 A7 7 0 1 1 103 3Z"/>':Cn(100,12,o,10,o>5?4.5:4);let a='<path stroke-width="0.9" d="M4 40 Q6 6 40 4"/>',l=2+Math.round(e*3);for(let c=0;c<=l;c++){let d=c/l,u=(1-d)*(1-d)*4+2*(1-d)*d*6+d*d*40,p=(1-d)*(1-d)*40+2*(1-d)*d*6+d*d*4;a+=Cn(u,p,4,c%2?2:3.2,.9)}return{divider:xe(200,24,s),mark:xe(24,24,r),corner:xe(48,48,a)}}function $m(t,e){let o=3+Math.round(e*4),n=t()<.6,r=(d,u,p)=>{let f="";for(let h=0;h<o;h++){let M=Math.PI-h*Math.PI/o-(h===0?0:.035),C=Math.PI-(h+1)*Math.PI/o+(h===o-1?0:.07/2);f+=`M${bt(d)} ${bt(u)} L${bt(d+Math.cos(M)*p)} ${bt(u-Math.sin(M)*p)} A${p} ${p} 0 0 1 ${bt(d+Math.cos(C)*p)} ${bt(u-Math.sin(C)*p)}Z `}return`<path fill="#000" stroke="none" d="${f.trim()}"/>`},i=(d,u,p)=>`<path fill="#000" fill-rule="evenodd" stroke="none" d="M${d} ${u-p} L${d+p} ${u} L${d} ${u+p} L${d-p} ${u}Z M${d} ${u-p/2} L${d+p/2} ${u} L${d} ${u+p/2} L${d-p/2} ${u}Z M${d} ${u-p/5} L${d+p/5} ${u} L${d} ${u+p/5} L${d-p/5} ${u}Z"/>`,s=n?r(12,20,10):i(12,12,10),a='<path stroke-width="1" d="M6 10 H74 L80 7 H88 M6 14 H74 L80 17 H88 M194 10 H126 L120 7 H112 M194 14 H126 L120 17 H112"/>';a+=n?r(100,18,10):i(100,12,10),e>.5&&(a+='<polygon fill="#000" stroke="none" points="40,12 43,9 46,12 43,15"/><polygon fill="#000" stroke="none" points="154,12 157,9 160,12 157,15"/>');let l=2+Math.round(e*2),c="";for(let d=0;d<l;d++){let u=4+d*6;c+=`<path stroke-width="1.2" d="M${u} 44 V${u} H44"/>`}return e>.5&&(c+=`<polygon fill="#000" stroke="none" points="${4+l*6},${4+l*6} ${7+l*6},${1+l*6} ${10+l*6},${4+l*6} ${7+l*6},${7+l*6}"/>`),{divider:xe(200,24,a),mark:xe(24,24,s),corner:xe(48,48,c)}}function Am(t,e){let o=["dot","diamond","bracket"][Math.floor(t()*3)],n=(a,l,c)=>o==="dot"?`<circle fill="#000" stroke="none" cx="${a}" cy="${l}" r="${c}"/>`:o==="diamond"?`<polygon fill="#000" stroke="none" points="${a},${l-c*1.4} ${a+c*1.4},${l} ${a},${l+c*1.4} ${a-c*1.4},${l}"/>`:`<path stroke-width="1.5" d="M${a-c} ${l-c*2} H${a-c*2} V${l+c*2} H${a-c} M${a+c} ${l-c*2} H${a+c*2} V${l+c*2} H${a+c}"/>`,r=n(12,12,4),i='<path stroke-width="1" d="M8 12 H88 M112 12 H192"/>'+n(100,12,4);e>.4&&(i+=n(8,12,1.6)+n(192,12,1.6)),e>.7&&(i+=n(94,12,1)+n(106,12,1));let s='<path stroke-width="1.2" d="M4 30 V4 H30"/>';return e>.5&&(s+='<path stroke-width="1" d="M10 22 V10 H22"/>'),{divider:xe(200,24,i),mark:xe(24,24,r),corner:xe(48,48,s)}}function Pd(t){let e=t.family;if(!Ms.includes(e))throw new Error(`Unknown ornament family "${t.family}"`);if(e==="none"||t.amount<=0&&!t.places)return null;let o=Sm(t.seed),n=Math.min(1,Math.max(0,t.ornate??.5)),r=e==="botanical"?Lm(o,n):e==="celestial"?Em(o,n):e==="deco"?$m(o,n):Am(o,n);return{...r,corner:Mm(r.corner)}}function Mm(t){return t.replace(/stroke-width="([\d.]+)"/g,(e,o)=>`stroke-width="${bt(Number(o)*1.9)}"`)}var Tm=["forums","posts","profile","topics","members","stats"];function nr(t){let e={header:!1,headings:!1,posts:!1,marks:!1,corners:[]};if(t.family==="none")return e;if(t.places)return t.places;if(t.amount<=0)return e;let o=Rm(t.amount);return{header:!0,headings:!0,posts:!0,marks:o!=="light",corners:o==="heavy"?[...Tm]:[]}}function Id(t){let e=[];for(let o of["header","headings","posts","marks"])t[o]&&e.push(`mw-orn-${o}`);return t.corners.length&&e.push("mw-orn-corners",...t.corners.map(o=>`mw-orn-corners-${o}`)),e}function Rm(t){return t<=0?"none":t<.4?"light":t<.75?"medium":"heavy"}var _m=/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*>(?:<(?:path|circle|polygon|line|rect)\b[^<>]*\/>)*<\/svg>$/;function Fd(t,e){return _m.test(e)?e.length>6e3?`${t} ornament is too large`:null:`${t} ornament uses elements outside the shape grammar`}function oi(t){return`url("data:image/svg+xml,${encodeURIComponent(t).replace(/'/g,"%27").replace(/"/g,"%22")}")`}function Om(t,e,o){let n=e.modifiers??{};for(let i of Object.keys(o))if(!(i in n))throw new Error(`${e.id} has no option "${i}"`);let r=e.bodyClass?[e.bodyClass]:[];for(let[i,s]of Object.entries(n)){let a=o[i]??s.default;if(!s.values.includes(a))throw new Error(`${e.id} option "${i}" must be one of ${s.values.join(", ")}, not ${String(a)}`);r.push(`mw-${t.toLowerCase()}-${i}-${String(a)}`)}return r}function Dd(t,e,o){return(t.parts.navigation.modifiers.place??e.modifiers?.place?.default??"above")==="below"?{navigation:"","navigation-below":o}:{navigation:o,"navigation-below":""}}var zm=["above","under","left","right","footer"];function Bd(t){let e=Object.fromEntries(zm.map(n=>[`zone-${n}`,""]));return{header:t.replace(/<!--mw-zone:(above|under|left|right|footer)-->([\s\S]*?)<!--\/mw-zone-->/g,(n,r,i)=>(/^\s*<(\w+)[^>]*>\s*<\/\1>\s*$/.test(i)||(e[`zone-${r}`]+=i),"")),...e}}function Pm(t){let e=t.tokens.toggle??{spot:"corner",look:"icon"},o=JSON.stringify({spot:e.spot,look:e.look,light:e.custom?.light??"",dark:e.custom?.dark??""});return JSON.stringify(o).slice(1,-1).replace(/</g,"\\u003c")}function Nd(t,e,o){let n=[],r=Pt.flatMap(C=>Om(C,e[C].manifest,t.parts[C].modifiers));for(let C of Pt)r.push(`mw-part-${C}-${t.parts[C].part.split(".").pop()}`);let i=t.tokens.forumImages,s=i.style==="auto"?e.index.manifest.forumImageDefault??"banner":i.style,a={none:"wide",thumbnail:"square",banner:"wide",tile:"landscape"},l=i.place==="auto"||!i.place?e.index.manifest.forumImagePlace??"auto":i.place,c=l==="left"||l==="right"||l==="alternate",d=i.shape==="auto"?c&&s!=="thumbnail"?"landscape":a[s]:i.shape;r.push(`mw-forumimg-${s}`,`mw-forumimg-shape-${d}`,`mw-forumimg-focus-${i.focus}`,`mw-forumimg-place-${l}`);let u=t.tokens.ornament,p=Pd(u);p&&r.push(`mw-ornament-${u.family}`,...Id(nr(u)));for(let[C,z]of Object.entries(p??{})){let k=Fd(C,z);k&&n.push({check:"ornament",message:k})}let g=p?`:root {
  --orn-divider: ${oi(p.divider)};
  --orn-mark: ${oi(p.mark)};
  --orn-corner: ${oi(p.corner)};
}
`:`:root {
  --orn-divider: none;
  --orn-mark: none;
  --orn-corner: none;
}
`,f=t.tokens.themes,h={"theme-init":o.themeInit.trim(),"fonts-href":zd(t),"body-class":r.join(" "),"theme-toggle":f.light&&f.dark?"yes":"",phonebar:(t.parts.navigation.modifiers.phonebar??e.navigation.manifest.modifiers?.phonebar?.default)===!0?"yes":"","base-script":Vo(o.baseJs,t,{"default-theme":f.defaultTheme,"toggle-config":Pm(t)}).trim(),"native-script":o.nativeJs.trim()};return{css:[Od(t),o.css.base,o.css.extra,o.css.native,o.css.frames,o.css.subforums,o.css.stock,g+o.css.ornament,...Pt.map(C=>e[C].css)].join(`
`),bodyClasses:r,raw:h,issues:n}}var Wo={cols:12,gapX:8,gapY:6,place:{}},ni=(t,e,o,n)=>{let r=Math.round(Number(t));return Number.isFinite(r)?Math.max(e,Math.min(o,r)):n},Hd=t=>Me.includes(t)?t:void 0;function ri(t,e){if(!t)return null;let o=ni(t.c,1,e,0);if(!o)return null;let n={c:o,w:ni(t.w,1,e-o+1,1),r:ni(t.r,1,Qt,1),h:ni(t.h,1,Qt,1)},r=Hd(t.x),i=Hd(t.y);return r&&(n.x=r),i&&(n.y=i),n}var Sn=(t,e)=>t.c<e.c+e.w&&e.c<t.c+t.w&&t.r<e.r+e.h&&e.r<t.r+t.h,Ts=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function Vd(t,e,o=!1){let n=`--mw-cols:${t.cols};--mw-rows:${t.rows};--mw-gx:${t.gapX}px;--mw-gy:${t.gapY}px;--mw-rmin:${t.rowMin}px${Fm(t)}`;return`<div class="mw-grid${t.fill?" mw-grid-fill":""}${o?" mw-grid-plain":""}"${e?` data-mw-grid="${e}"`:""} style="${n}">`}var Im=40;function Fm(t){if(t.fill)return"";let e=Ts(t.cells),o=new Set;for(let i of t.cells)for(let s=i.r;s<i.r+i.h;s++)o.add(s);let n=[],r=!1;for(let i=1;i<=e;i++)o.has(i)?n.push("minmax(var(--mw-rmin, 0px), auto)"):(n.push(`${Math.max(Im,t.rowMin)}px`),r=!0);return r?`;--mw-trows:${n.join(" ")}`:""}function jd(t){return{attrs:`data-mw-cell${t.x?` data-mw-x="${t.x}"`:""}${t.y?` data-mw-y="${t.y}"`:""}`,style:`--mw-c:${t.c};--mw-w:${t.w};--mw-r:${t.r};--mw-h:${t.h}`}}var Rs=/^[a-z][a-z0-9-]{0,31}$/,_s=/^c\d+$/,te=t=>typeof t=="string"?t:t.kind,Mt=t=>typeof t=="string",Dm=t=>no.includes(t);function rr(t,e){return e==="wrapper"&&(t==="header"||t==="navigation")?"wrapper":`${t}:${e}`}var ii=(t,e)=>t.r-e.r||t.c-e.c,Bm=t=>t.reduce((e,o)=>Math.max(e,o.r+o.h-1),0);function Uo(t){let e={cols:t.cols,gapX:t.gapX??12,gapY:t.gapY??8,rowMin:t.rowMin??0};return t.rows&&(e.rows=t.rows),e}function Ln(t,e,o,n=r=>r.cell){let r=[],i=[];t.forEach((s,a)=>{let l=n(s,a),c=ri(l!==void 0?l:o[te(s.entry)],e);c&&!r.some(d=>Sn(d.cell,c))?r.push({...s,cell:c}):i.push(s)});for(let s of i){let a=Bm(r.map(l=>l.cell))+1;a>Qt||r.push({...s,cell:{c:1,w:e,r:a,h:1}})}return r.sort((s,a)=>ii(s.cell,a.cell))}function ro(t){let e=t.default.map(o=>({id:o,entry:o}));return t.grid?{pieces:Ln(e,t.grid.cols,t.grid.place,()=>{}),grid:Uo(t.grid)}:{pieces:e}}function qo(t,e,o){return t.slots?.[o]??ro(e)}function he(t,e){let o=new Map;for(let n of Pt){let r=t[n],i=r&&e.parts[r.part];if(!(!r||!i))for(let[s,a]of Object.entries(i.slots)){let l=rr(n,a.template),c=o.get(l)??[];c.push({section:n,slot:s,def:a,arrangement:qo(r,a,s)}),o.set(l,c)}}return o}function Nm(t){let e=new Map;for(let o of t)for(let n of o.def.default)e.set(n,(e.get(n)??0)+1);return e}function Wd(t){let e=0;for(let o of t){let n=/^c(\d+)$/.exec(o.id);n&&(e=Math.max(e,Number(n[1])))}return`c${e+1}`}var Ge=t=>t.flatMap(e=>[...e.arrangement.pieces,...e.arrangement.held??[]]);function si(t,e,o){let n=[];for(let r of Pt){let i=t[r];if(!i)continue;let s=e.parts[i.part];if(!s){n.push(`${r}: unknown part ${i.part}`);continue}s.section!==r&&n.push(`${r}: ${i.part} is a ${s.section} part`);for(let a of Object.keys(i.slots??{}))s.slots[a]||n.push(`${i.part} has no slot "${a}"`)}for(let[r,i]of he(t,e))o&&!o.has(r)||n.push(...Hm(r,i));return n}function Hm(t,e){let o=[],n=Nm(e),r=new Map,i=new Set;for(let{section:s,slot:a,def:l,arrangement:c}of e){let d=`${s}/${a}`,u=c.held??[],p=[...c.pieces,...u];p.length>re&&o.push(`${d}: more than ${re} pieces`);let g=new Set;for(let f of p){let h=te(f.entry);l.kinds.includes(h)||o.push(`${d}: does not take "${h}"`),Mt(f.entry)?(Dm(h)&&o.push(`${d}: "${h}" needs its settings`),(f.id!==h||!Rs.test(f.id))&&o.push(`${d}: piece "${h}" has id "${f.id}"`),r.set(h,(r.get(h)??0)+1)):(_s.test(f.id)||o.push(`${d}: buyer-made piece has id "${f.id}"`),i.has(f.id)&&o.push(`${t}: id "${f.id}" is used twice`),i.add(f.id),f.settings&&o.push(`${d}: "${f.id}" takes no settings`)),g.has(f.id)&&o.push(`${d}: id "${f.id}" is used twice`),g.add(f.id)}if(c.grid){let f=c.grid;f.cols>=1&&f.cols<=vo||o.push(`${d}: ${f.cols} columns`),f.rows!==void 0&&!(f.rows>=1&&f.rows<=Qt)&&o.push(`${d}: ${f.rows} rows`),f.gapX>=0&&f.gapX<=kn&&f.gapY>=0&&f.gapY<=kn||o.push(`${d}: gaps out of range`),f.rowMin>=0&&f.rowMin<=Yr||o.push(`${d}: row height out of range`),c.pieces.forEach((h,M)=>{let C=h.cell;if(!C)return o.push(`${d}: "${h.id}" has no cell`);(C.c<1||C.w<1||C.c+C.w-1>f.cols||C.r<1||C.h<1||C.r+C.h-1>Qt)&&o.push(`${d}: "${h.id}" sits outside the grid`),c.pieces.slice(0,M).forEach(k=>{k.cell&&Sn(k.cell,C)&&o.push(`${d}: "${k.id}" and "${h.id}" overlap`)});let z=c.pieces[M-1]?.cell;z&&ii(z,C)>0&&o.push(`${d}: pieces are not in reading order`)});for(let h of u)h.cell&&o.push(`${d}: waiting piece "${h.id}" has a cell`)}else{for(let f of c.pieces)f.cell&&o.push(`${d}: "${f.id}" has a cell in a flow spot`);c.held&&o.push(`${d}: a flow spot has waiting pieces`)}}for(let[s,a]of r)a>Math.max(1,n.get(s)??0)&&o.push(`${t}: "${s}" shows ${a} times`);return o}function Ud(t){let e=Object.fromEntries(Object.entries(t.blocks).filter(o=>typeof o[1]=="string"));return{label:t.label,template:t.template,kinds:Object.keys(e),blocks:e,default:[...t.default],axis:t.axis??"column",...t.grid?{grid:t.grid}:{}}}var qd=(t,e)=>e.length&&t.wrap?`${t.wrap[0]}${e.join(`
`)}${t.wrap[1]}`:e.join(`
`),Gd=t=>typeof t=="string"?t:t.kind;function Vm(t,e){return t.replace(/<([a-zA-Z][\w-]*)/,o=>`${o} ${e}`)}function Zd(t,e,o,n){let r=(s,a)=>{let l=o(s);return t.template==="wrapper"&&(l=Nc(l,Gd(s.entry))),a&&(l=a(l)),n&&(l=Vm(l,`data-mw-piece="${n}/${s.id}" data-mw-kind="${Gd(s.entry)}"`)),l};if(e.grid){if(!e.pieces.length&&!n)return"";let s=e.grid,a=t.grid??Wo,l=e.pieces.map(u=>u.cell),c={cols:s.cols,rows:Math.max(s.rows??1,Ts(l)),fill:!!a.fill&&!!t.grid,gapX:s.gapX,gapY:s.gapY,rowMin:s.rowMin,cells:l},d=e.pieces.map(u=>r(u,p=>{let{attrs:g,style:f}=jd(u.cell);return jm(p,g,f)}));return qd(t,[`${Vd(c,n,!t.grid)}
${d.join(`
`)}
</div>`])}if(n&&!e.pieces.length)return`<mw-drop data-mw-slot="${n}"></mw-drop>`;let i=e.pieces.map(s=>r(s));return qd(t,n&&i.length?[`<!--mw-slot ${n}-->`,...i,"<!--/mw-slot-->"]:i)}function jm(t,e,o){let n=/<([a-zA-Z][\w-]*)((?:\s+[^>]*?)?)(\/?)>/.exec(t);if(!n)return t;let r=/\sstyle="([^"]*)"/.exec(n[2]),i=r?n[2].replace(r[0],""):n[2],s=r?`${o};${r[1]}`:o;return t.slice(0,n.index)+`<${n[1]} ${e} style="${s}"${i}${n[3]}>`+t.slice(n.index+n[0].length)}var Xd=/\{\{label:(\w+)\|([^}]*)\}\}/g,Wm=/\{\{#if field:(\w+)\}\}((?:(?!\{\{#if|\{\{\/if\}\})[\s\S])*?)\{\{\/if\}\}/g;function Um(t){return[...t.matchAll(Xd)].map(e=>({role:e[1],label:e[2]}))}function Kd(t,e,o){let n=new Set(e.map(r=>r.role));for(let r of[...o.hide??[],...Object.keys(o.labels??{})])if(!n.has(r))throw new Error(`${t} has no fact "${r}"`);for(let r of Object.values(o.labels??{}))if(!qe(r))throw new Error(`${t}: bad words for a fact`);if(e.length&&e.every(r=>o.hide?.includes(r.role)))throw new Error(`${t} hides every fact. Take the piece out instead.`)}function qm(t,e){let o=new Set(e?.hide??[]);return t.replace(Wm,(n,r)=>o.has(r)&&n.includes(`{{label:${r}|`)?"":n).replace(Xd,(n,r,i)=>e?.labels?.[r]!==void 0?yo(e.labels[r]):i)}function Gm(t,e){let o=new Set(e?.hide??[]);return t.replace(/<mw-f k="(\w+)">([\s\S]*?)<\/mw-f>/g,(n,r,i)=>o.has(r)?"":i).replace(/<mw-l k="(\w+)">([\s\S]*?)<\/mw-l>/g,(n,r,i)=>e?.labels?.[r]!==void 0?yo(e.labels[r]):i)}var ai=t=>typeof t=="string"?t:t.kind,Zm=t=>no.includes(t),Xm={fact:"fact",link:"link"},Yd=t=>typeof t=="string"||t.kind==="text"?void 0:t.style;function Os(t,e){let o=ai(e);return Yd(e)?Xm[o]:t.blocks[o]}var Km=t=>Yd(t)?`${ai(t)}-styled`:ai(t);function Ym(t){if(typeof t=="string")throw new Error(`"${t}" needs its settings`);if(t.kind==="text"){if(!xn(t.text))throw new Error("Bad words for a text piece");return}if(!qe(t.label))throw new Error(`Bad label for a ${t.kind}`);if(t.kind==="fact"&&!(Number.isInteger(t.field)&&t.field>=1&&t.field<=id))throw new Error(`Bad field number ${String(t.field)}`);if(t.kind==="link"&&!yn(t.href))throw new Error("Bad link address");let e=t.kind==="fact"?nd:rd;if(t.style!==void 0&&!Object.hasOwn(e,t.style))throw new Error(`Bad style for a ${t.kind}`)}function Jd(t,e,o){return typeof e=="string"?t:t.replace(/\{\{custom:(\w+)\}\}|<mw-cv k="(\w+)"><\/mw-cv>/g,(n,r,i)=>{let s=r??i;if(e.kind==="text"){if(s==="text")return yo(e.text).replace(/\r?\n/g,"<br>");throw new Error(`{{custom:${s}}} does not fit a text piece`)}if(s==="label")return yo(e.label);if(s==="style")return e.style?` mwb-s-${e.style}`:"";if(s==="href"&&e.kind==="link")return yo(e.href);if(s==="value"&&e.kind==="fact")return`<span class="mw-fv" data-mw-empty>${o(e.field)}</span>`;throw new Error(`{{custom:${s}}} does not fit a ${e.kind}`)})}var Jm=/\{\{slot:([\w-]+)\}\}/g;function li(t,e){let o=t.slots??{};for(let r of Object.keys(e.slots??{}))if(!(r in o))throw new Error(`${t.id} has no slot "${r}"`);let n={};for(let[r,i]of Object.entries(o)){let s=e.slots?.[r]??ro(Ud(i));if(s.pieces.length+(s.held?.length??0)>re)throw new Error(`${t.id} slot "${r}" holds more than ${re} pieces`);let a=new Set;for(let l of[...s.pieces,...s.held??[]]){let c=ai(l.entry);if(!(c in Ue))throw new Error(`Unknown piece "${c}"`);if(!i.blocks[c])throw new Error(`${t.id} slot "${r}" cannot hold "${c}"`);if(Zm(c)){Ym(l.entry);continue}if(typeof l.entry!="string")throw new Error(`"${c}" takes no settings`);if(a.has(c))throw new Error(`${t.id} slot "${r}" holds "${c}" twice`);a.add(c)}if(s.grid){for(let l of s.pieces)if(!l.cell)throw new Error(`${t.id} slot "${r}": "${l.id}" has no cell`)}n[r]=s}return n}function Qm(t,e,o){let n=t.slots?.[e];if(!n)throw new Error(`${t.id} uses {{slot:${e}}} but part.json has no such slot`);if(n.template!==o)throw new Error(`${t.id} slot "${e}" sits in ${o}, not ${n.template}`);return n}function Qd(t,e,o,n,r,i=!1){let s=li(o,n),a=t,l=new Set;for(;/\{\{slot:/.test(a);)if(a=a.replace(Jm,(d,u)=>{if(l.has(u)&&e!=="wrapper")throw new Error(`${o.id} slot "${u}" shows twice`);return l.add(u),c(u)}),l.size>Object.keys(o.slots??{}).length+1)throw new Error(`${o.id}: slots inside slots go too deep`);return a;function c(d){let u=Qm(o,d,e);return Zd(u,s[d],p=>{let g=r(Os(u,p.entry));return typeof p.entry!="string"?Jd(g,p.entry,f=>`<!-- |field_${f}| -->`):(p.settings&&Kd(`${o.id} slot "${d}" ${p.entry}`,Um(g),p.settings),qm(g,p.settings))},i?`${o.section}/${d}`:void 0)}}function tp(t,e,o,n=!1){if(!t.includes("<mw-slotset"))return t;let r=li(e,o);return t.replace(/<mw-slotset n="([\w-]+)">([\s\S]*?)<\/mw-slotset>/g,(i,s,a)=>{let l=new Map;for(let g of a.matchAll(/<mw-b k="([\w-]+)">([\s\S]*?)<\/mw-b>/g))l.set(g[1],g[2]);let c=/<mw-fieldvals>([\s\S]*?)<\/mw-fieldvals>/.exec(a)?.[1],d=c?JSON.parse(c):{},u=r[s];if(!u)throw new Error(`${e.id} has no slot "${s}"`);let p=e.slots[s];return Zd(p,u,g=>{let f=l.get(Km(g.entry))??"";return typeof g.entry!="string"?Jd(f,g.entry,h=>d[h]??""):(g.settings&&Kd(`${e.id} slot "${s}" ${g.entry}`,[...f.matchAll(/<mw-f k="(\w+)">/g)].map(h=>({role:h[1],label:""})),g.settings),Gm(f,g.settings))},n?`${e.section}/${s}`:void 0)})}function ep(t,e,o,n){if(!t.slots)return e;let r=li(t,o),i=new Set;for(let[a,l]of Object.entries(r))for(let c of l.pieces)i.add(Os(t.slots[a],c.entry));let s=[...i].sort().map(n).filter(a=>a.trim());return s.length?[e,...s].join(`
`):e}function op(t,e,o){let n={...t.fields};if(!t.slots)return n;let r=li(t,e);for(let[i,s]of Object.entries(r))for(let a of s.pieces){let l=a.entry,c=typeof l=="string"?a.settings:void 0;for(let[d,u]of Object.entries(o(Os(t.slots[i],l))??{}))c?.hide?.includes(d)||(n[d]=c?.labels?.[d]?{...u,label:c.labels[d]}:u);typeof l!="string"&&l.kind==="fact"&&(n[`field_${l.field}`]={label:`${l.label} (field ${l.field})`,kind:"text"})}return n}function np(t){return Object.values(t.covers??{}).some(e=>e?.fill==="field")}var rp=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function ip(t){let e=Ho[t];return e.size==="large"?`<div class='button-large${t==="closed"?" closed":""}'>${e.label}</div>`:`<span class='button-small'>${e.label}</span>`}function tf(t,e){let o=Ho[t],n=rp(e?.words?.trim()||o.label),r=e?.emoji?.trim(),i=e&&r&&Zr(r)?e.show:"words";if(i==="words"&&n===o.label)return ip(t);let s=o.size==="large"?"div":"span",a=[o.size==="large"?"button-large":"button-small",t==="closed"?"closed":"","mw-btn",i==="emoji"?"mw-btn-emoji":""].filter(Boolean).join(" "),l=i==="words"?"":`<span class='mw-btn-icon' aria-hidden='true'>${rp(r)}</span>`,c=i==="emoji"?`<span class='mw-btn-sr'>${n}</span>`:i==="both"?` <span class='mw-btn-words'>${n}</span>`:n;return`<${s} class='${a}' data-mw-btn='${t}'>${l}${c}</${s}>`}function sp(t,e){if(!e)return t;for(let o of Gr){let n=tf(o,e[o]),r=ip(o);n!==r&&(t=ef(t,r,n))}return t}function ef(t,e,o){return t.split(e).join(o).split(e.replace(/'/g,'"')).join(o)}var of=/ ?data-mw-el="([^"]*)"(?=\s*\/?>)/g;function ap(t,e){return e==="all"?t:t.replace(of,(o,n)=>e.has(n)?o:"")}function lp(t,e,o,n={}){let r={};for(let g of Pt){let f=t.parts[g].part,h=e.parts[f];if(!h)throw new Error(`Preview data for ${f} is not loaded`);if(h.manifest.section!==g)throw new Error(`${f} is a ${h.manifest.section} part, not ${g}`);r[g]=h}let i=Object.fromEntries(Pt.map(g=>{let f=r[g];return[g,{manifest:f.manifest,css:ep(f.manifest,f.css,t.parts[g],h=>f.blocks[h]?.css??"")}]})),s=Nd(t,i,{...e.base,wrapper:""}),a=g=>r[g].pages[o],l={...e.page.cores,"core-CSS":`<style>
${s.css}
</style>`},c=g=>{let f=Pt.find(z=>r[z].manifest.slot===g),h=f?a(f):void 0,M=h?.wrapper;if(!f||!M)return"";let C=r[f];return Vo(Qd(M,"wrapper",C.manifest,t.parts[f],z=>h.blocks?.[z]??C.blocks[z]?.html??"",n.markPieces),t,l)},d=Pt.map(g=>{let f=a(g)?.crumbs;return f?Vo(f,t,l):""}).join(""),u=e.page.board.replace(/<mw-region s="(\w+)" i="(\d+)"><\/mw-region>/g,(g,f,h)=>{let M=a(f),C=M?.regions[Number(h)];if(C===void 0)throw new Error(`${r[f].manifest.id} has no region ${h} on the ${o} page`);let z=f;return Vo(tp(C,r[z].manifest,t.parts[z],n.markPieces),t,M.values)}),p=Vo(e.page.shell,t,{...s.raw,...l,"core-BOARD":u,...Bd(c("header")),...Dd(t,r.navigation.manifest,c("navigation")),crumbs:d,"license-comment":""});return p=ap(p,n.inspect?"all":Td(t)),t.tokens.menuIcons||(p=Hc(p)),p=sp(p,t.tokens.buttons),n.theme&&(p=p.replace("<html",`<html data-theme="${n.theme}"`)),{html:p,issues:s.issues}}var cp="A-Za-z0-9_-",zs=/(\sclass\s*=\s*)(["'])([^"']*)\2/gi,ci=/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi;function dp(t,e){return t.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\.(-?[A-Za-z_][A-Za-z0-9_-]*)/g,(o,n)=>n?`.${e(n)}`:o)}function pp(t,e=Math.random){let o=new Set;for(let p of t.matchAll(zs))for(let g of p[3].split(/\s+/))g&&o.add(g);let n=new Set,r=[];for(let p of t.matchAll(ci)){dp(p[2],g=>(n.add(g),g));for(let g of p[2].matchAll(/\[class\s*[*^$|~]?=\s*["']?([^"'\]]+)["']?\s*\]/g))r.push(g[1])}let i=t.replace(ci,"").replace(zs," "),s=p=>new RegExp(`(^|[^${cp}])${p.replace(/[-]/g,"\\-")}($|[^${cp}])`).test(i),a={},l=new Map,c=new Set([...o,...n]);for(let p of o){if(!n.has(p)||/^\d/.test(p)||r.some(f=>p.includes(f))||s(p))continue;let g;do g="x"+Math.floor(e()*36**5).toString(36).padStart(5,"0");while(c.has(g));c.add(g),l.set(p,g),a[g]=p}let d=p=>l.get(p)??p;return{html:t.replace(zs,(p,g,f,h)=>`${g}${f}${h.split(/(\s+)/).map(d).join("")}${f}`).replace(ci,(p,g,f,h)=>g+dp(f,d)+h),map:a}}function up(t){return t.replace(ci,(e,o,n,r)=>{let i=n.replace(/\/\*[\s\S]*?\*\/|url\([^)]*\)|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g,s=>s.startsWith("/*")?"":s);return o+i.replace(/\n\s*\n+/g,`
`).trim()+r})}var di=class extends Error{},xt=t=>{throw new di(t)};function ge(t){let e=t.entry;return typeof e=="string"?Ue[e]??e:e.kind==="link"?`Link "${e.label}"`:e.kind==="fact"?`Fact "${e.label}"`:"Your words"}function fp(t,e,o){let n=structuredClone(t),r=[],i=new Set;try{rf(n,e,o,r,i)}catch(a){if(a instanceof di)return{ok:!1,reason:a.message};throw a}let s=si(n.parts,o,i);return s.length?{ok:!1,reason:s[0]}:{ok:!0,spec:n,notes:r}}function me(t,e,o,n){let r=t.parts[e.section],i=r&&o.parts[r.part]?.slots[e.slot];if(!r||!i)return xt(`There is no spot "${e.slot}" here`);let s=rr(e.section,i.template);return n.add(s),{ref:e,pick:r,def:i,a:structuredClone(qo(r,i,e.slot)),component:s}}function fe(t){let e=t.a;e.held&&!e.held.length&&delete e.held,e.grid&&e.pieces.sort((o,n)=>ii(o.cell,n.cell)),JSON.stringify(e)===JSON.stringify(ro(t.def))?(delete t.pick.slots?.[t.ref.slot],t.pick.slots&&!Object.keys(t.pick.slots).length&&delete t.pick.slots):(t.pick.slots??={})[t.ref.slot]=e}var hp=(t,e)=>t.section===e.section&&t.slot===e.slot;function Go(t,e){let o=t.a.pieces.findIndex(n=>n.id===e);return o>=0?{list:"pieces",i:o,piece:t.a.pieces[o]}:(o=t.a.held?.findIndex(n=>n.id===e)??-1,o>=0?{list:"held",i:o,piece:t.a.held[o]}:xt("That piece is not in this spot"))}function Ps(t,e){let o=Go(t,e);(o.list==="pieces"?t.a.pieces:t.a.held).splice(o.i,1);let{cell:n,...r}=o.piece;return r}function Is(t,e,o,n){if((t.a.pieces.some(s=>s.id===e.id)||t.a.held?.some(s=>s.id===e.id))&&xt(`${ge(e)} is already in this spot`),t.def.kinds.includes(te(e.entry))||xt(`This spot does not take ${ge(e)}`),o.kind==="insert"){t.a.grid&&xt("This spot places pieces freely. Drop it on the cells.");let s=Math.max(0,Math.min(t.a.pieces.length,Math.round(o.index)));t.a.pieces.splice(s,0,e);return}t.a.grid||xt("This spot keeps its pieces in order. Turn on Place freely first.");let r=ri(o.cell,t.a.grid.cols),i=o.cell;if(!r||r.c!==i.c||r.w!==i.w||r.r!==i.r||r.h!==i.h||r.r+r.h-1>Qt)return xt("That place is outside the grid");nf(t,r,n),t.a.pieces.push({...e,cell:r})}function nf(t,e,o){let n=t.a.pieces.filter(r=>r.cell&&Sn(r.cell,e));if(n.length){t.a.pieces=t.a.pieces.filter(r=>!n.includes(r)),t.a.held=[...t.a.held??[],...n.map(({cell:r,...i})=>i)];for(let r of n)o.push(`${ge(r)} went to Waiting`)}}function mp(t,e,o,n,r){let i=Math.floor(e/t),s=1;return Array.from({length:t},(a,l)=>{let c=l===t-1?e-s+1:i,d={c:s,w:c,r:o,h:1};return n&&(d.x=n),r&&(d.y=r),s+=c,d})}function rf(t,e,o,n,r){switch(e.t){case"drop":{let i=me(t,e.piece,o,r),s=hp(e.piece,e.target.slot),a=s?i:me(t,e.target.slot,o,r);a.component!==i.component&&xt("Pieces stay in their own part of the skin");let l=Ps(i,e.piece.id);Is(a,l,e.target,n),fe(i),s||fe(a);return}case"add":{let i=me(t,e.target.slot,o,r),s=structuredClone(e.entry);Mt(s)||(s.kind==="link"?qe(s.label)&&yn(s.href):s.kind==="fact"?qe(s.label)&&Number.isInteger(s.field)&&s.field>0:xn(s.text))||xt("That piece needs its words checked");let a=he(t.parts,o).get(i.component)??[],l=Mt(s)?s:Wd(Ge(a));Is(i,{id:l,entry:s},e.target,n),fe(i);return}case"resize":{let i=me(t,e.piece,o,r);if(!i.a.grid)return xt("Only pieces placed freely change size");let s=Go(i,e.piece.id);s.list!=="pieces"&&xt("Place it first");let a=s.piece.cell,l={c:a.c,r:a.r,w:Math.round(e.w),h:Math.round(e.h)};(l.w<1||l.h<1||l.c+l.w-1>i.a.grid.cols||l.r+l.h-1>Qt)&&xt("It does not fit there"),i.a.pieces.some(c=>c.id!==s.piece.id&&Sn(c.cell,l))&&xt("Not enough free room"),s.piece.cell=l,fe(i);return}case"align":{let i=me(t,e.piece,o,r);if(!i.a.grid)return xt("Only pieces placed freely line up in their cells");let s=Go(i,e.piece.id);s.list!=="pieces"&&xt("Place it first");let a={...s.piece.cell};for(let l of["x","y"]){if(!(l in e))continue;let c=e[l];c===void 0?delete a[l]:Me.includes(c)?a[l]=c:xt("Unknown line-up")}s.piece.cell=a,fe(i);return}case"remove":{let i=me(t,e.piece,o,r),s=Go(i,e.piece.id),a=Ps(i,e.piece.id);i.a.grid&&s.list==="pieces"&&(i.a.held=[...i.a.held??[],a],n.push(`${ge(a)} went to Waiting`)),fe(i);return}case"unhold":{let i=me(t,e.piece,o,r);Go(i,e.piece.id).list!=="held"&&xt("That piece is not waiting");let s=Ps(i,e.piece.id);Is(i,s,{kind:"cell",slot:e.piece,cell:e.cell},n),fe(i);return}case"freeOn":{let i=me(t,e.slot,o,r);if(i.a.grid)return xt("This spot already places pieces freely");let s=i.a.pieces;if(i.def.grid)i.a={pieces:Ln(s,i.def.grid.cols,i.def.grid.place,()=>{}),grid:Uo(i.def.grid)};else{let a=Uo(Wo),l=[];if(i.def.axis==="column")s.forEach((c,d)=>l.push({...c,cell:{c:1,w:a.cols,r:d+1,h:1}}));else for(let c=0,d=1;c<s.length;c+=a.cols,d++){let u=s.slice(c,c+a.cols);mp(u.length,a.cols,d,"start","center").forEach((p,g)=>l.push({...u[g],cell:p}))}i.a={pieces:l,grid:a}}fe(i);return}case"freeOff":{let i=me(t,e.slot,o,r);if(!i.a.grid)return xt("This spot already keeps its pieces in order");let s=i.a.pieces.map(({cell:a,...l})=>l);for(let a of i.a.held??[])Mt(a.entry)?n.push(`${ge(a)} went back to Add pieces`):s.push(a);i.a={pieces:s},fe(i);return}case"split":{let i=me(t,e.piece,o,r),s=Go(i,e.piece.id);s.list!=="pieces"&&xt("Place it first");let a=te(s.piece.entry),l=Xr[a];if(!l)return xt(`${ge(s.piece)} does not split`);let c=he(t.parts,o).get(i.component)??[],d=new Set(Ge(c).map(p=>p.id)),u=l.filter(p=>i.def.kinds.includes(p)&&!d.has(p));if(u.length||xt("Nothing to split into here"),i.a.grid){let p=s.piece.cell;p.w<u.length&&xt(`Make it at least ${u.length} columns wide first`);let g=mp(u.length,p.w,p.r,"start").map(f=>({...f,c:f.c+p.c-1,h:p.h}));i.a.pieces.splice(s.i,1,...u.map((f,h)=>({id:f,entry:f,cell:g[h]})))}else i.a.pieces.splice(s.i,1,...u.map(p=>({id:p,entry:p})));fe(i);return}case"settings":{let i=me(t,e.piece,o,r),s=Go(i,e.piece.id);Mt(s.piece.entry)||xt("Edit this piece's words instead");let a=e.settings;if(!a||!a.hide?.length&&!(a.labels&&Object.keys(a.labels).length))delete s.piece.settings;else{a.hide&&!a.hide.every(c=>/^\w+$/.test(c))&&xt("Unknown fact"),a.labels&&!Object.entries(a.labels).every(([c,d])=>/^\w+$/.test(c)&&qe(d))&&xt("A label needs 1 to 40 characters, with no < or >");let l={};a.hide?.length&&(l.hide=[...a.hide]),a.labels&&Object.keys(a.labels).length&&(l.labels={...a.labels}),s.piece.settings=l}fe(i);return}case"box":{let i=me(t,e.slot,o,r);if(!i.a.grid)return xt("Turn on Place freely first");let s={...i.a.grid},a=e.box,l=(c,d,u)=>c===void 0||Number.isInteger(c)&&c>=d&&c<=u;if((!l(a.cols,1,vo)||!l(a.rows,1,Qt)||!l(a.gapX,0,kn)||!l(a.gapY,0,kn)||!l(a.rowMin,0,Yr))&&xt("That setting is out of range"),a.rows!==void 0&&(s.rows=a.rows),"rows"in a&&a.rows===void 0&&delete s.rows,a.gapX!==void 0&&(s.gapX=a.gapX),a.gapY!==void 0&&(s.gapY=a.gapY),a.rowMin!==void 0&&(s.rowMin=a.rowMin),a.cols!==void 0&&a.cols!==s.cols){let c=s.cols,d=a.cols,u=p=>{let g=Math.min(d,Math.floor((p.c-1)*d/c)+1),f=Math.max(1,Math.min(d-g+1,Math.round(p.w*d/c)));return{...p,c:g,w:f}};s.cols=d,i.a.pieces=Ln(i.a.pieces,d,{},p=>u(p.cell))}i.a.grid=s,fe(i);return}case"reset":{let i=me(t,e.slot,o,r),s=(he(t.parts,o).get(i.component)??[]).filter(p=>!hp(p,e.slot)),a=new Map;for(let p of he(t.parts,o).get(i.component)??[])for(let g of p.def.default)a.set(g,(a.get(g)??0)+1);let l=new Map;for(let p of Ge(s))Mt(p.entry)&&l.set(p.id,(l.get(p.id)??0)+1);let c=ro(i.def),d=p=>(l.get(p.id)??0)<Math.max(1,a.get(p.id)??0),u=c.pieces.filter(p=>!d(p));for(let p of u)n.push(`${ge(p)} stays where you put it`);i.a={...c,pieces:c.pieces.filter(d)},fe(i);return}}}var sf={start:"Start",center:"Middle",end:"End"},ir=null,pt=(t,e={},...o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return n.append(...o),n};function Zo(t,e,o=!1){let n=pt("button",{type:"button",class:"pv-btn tune-small","aria-label":e},t);return n.disabled=o,n}var af=t=>t.reduce((e,o)=>Math.max(e,o.cell?o.cell.r+o.cell.h-1:0),0);function gp(t,e,o,n,r={}){let i=pt("div",{class:"tune-slot"});t.append(i);let s="id"in e?e.id:null,a=()=>{i.replaceChildren();let l=o.spec().parts[e.section],c=l&&n.parts[l.part]?.slots[e.slot];if(!l||!c)return;let d={section:e.section,slot:e.slot},u=qo(l,c,e.slot),p=`${d.section}/${d.slot}`,g=r.label??c.label;i.classList.toggle("tune-grid",!!u.grid);let f=(k,A,X)=>{let tt=o.dispatch(k);if(!tt.ok){let J=A.querySelector(":scope > .tune-slot-error");J||A.append(J=pt("p",{class:"tune-note tune-slot-error",role:"alert"})),J.textContent=tt.reason;return}X&&(ir=`${p}/${X}`),i.isConnected&&a()};i.append(pt("p",{class:"tune-slot-title"},`${g}: ${u.grid?"pieces placed freely":"pieces in order"}`));let h=pt("div",{class:"tune-row tune-slot-free"}),M=pt("input",{type:"checkbox",id:`free-${p.replace("/","-")}`});M.checked=!!u.grid,M.addEventListener("change",()=>f(M.checked?{t:"freeOn",slot:d}:{t:"freeOff",slot:d},h)),h.append(M,pt("label",{for:M.id},"Place freely")),i.append(h);let C=pt("ol",{class:"tune-slot-list"}),z=u.pieces;if((!s||!z.some(k=>k.id===s))&&(s=z[0]?.id??null),z.forEach((k,A)=>{let X={...d,id:k.id},tt=ge(k),J=pt("li",{tabindex:"0","data-piece":k.id,"aria-label":tt});"id"in e&&k.id===e.id&&J.classList.add("tune-slot-focus"),J.append(pt("span",{class:"tune-slot-name"},tt));let H=pt("div",{class:"tune-piece-tools"});if(u.grid){if(k.id!==s){let lt=Zo("Place",`Place ${tt}`);lt.addEventListener("click",()=>{s=k.id,ir=`${p}/${k.id}`,a()}),H.append(lt)}}else{let lt=Zo("\u2191",`Move ${tt} up`,A===0),mt=Zo("\u2193",`Move ${tt} down`,A===z.length-1);lt.addEventListener("click",()=>f({t:"drop",piece:X,target:{kind:"insert",slot:d,index:A-1}},J)),mt.addEventListener("click",()=>f({t:"drop",piece:X,target:{kind:"insert",slot:d,index:A+1}},J)),H.append(lt,mt)}let U=Zo("Take out",`Take out ${tt}`);U.addEventListener("click",()=>f({t:"remove",piece:X},J)),H.append(U),J.append(H),J.addEventListener("keydown",lt=>{if(lt.target!==J)return;let mt=k.cell,Lt=null;if(!u.grid)lt.key==="ArrowUp"&&A>0&&(Lt={t:"drop",piece:X,target:{kind:"insert",slot:d,index:A-1}}),lt.key==="ArrowDown"&&A<z.length-1&&(Lt={t:"drop",piece:X,target:{kind:"insert",slot:d,index:A+1}});else if(mt){let Bt={ArrowLeft:{c:mt.c-1},ArrowRight:{c:mt.c+1},ArrowUp:{r:mt.r-1},ArrowDown:{r:mt.r+1}}[lt.key];Bt&&(Lt={t:"drop",piece:X,target:{kind:"cell",slot:d,cell:{...mt,...Bt}}})}Lt&&(lt.preventDefault(),f(Lt,J,k.id))}),u.grid&&k.cell&&k.id===s&&J.append(lf(X,k.cell,u.grid.cols,f));let W=typeof k.entry=="string"?r.facts?.[te(k.entry)]:void 0;W&&J.append(cf(X,k.settings??{},W,f)),C.append(J)}),i.append(C),z.length||i.append(pt("p",{class:"tune-note"},"This spot is empty. Drag a piece here from Add pieces.")),u.held?.length&&u.grid){let k=pt("div",{class:"tune-slot-held"},pt("p",{class:"tune-slot-title"},"Waiting to be placed")),A=pt("ul",{class:"tune-slot-list"});for(let X of u.held){let tt={...d,id:X.id},J=ge(X),H=pt("li",{tabindex:"0","data-piece":X.id,"aria-label":`${J}, waiting. Press Enter to place it.`}),U={c:1,w:u.grid.cols,r:af(z)+1,h:1},W=()=>f({t:"unhold",piece:tt,cell:U},H,X.id),lt=Zo("Place",`Place ${J} in the first free row`);lt.addEventListener("click",W),H.addEventListener("keydown",mt=>{mt.key==="Enter"&&mt.target===H&&(mt.preventDefault(),W())}),H.append(pt("span",{class:"tune-slot-name"},J),pt("div",{class:"tune-piece-tools"},lt)),A.append(H)}k.append(A),i.append(k)}if(l.slots?.[e.slot]){let k=pt("button",{type:"button",class:"tune-slot-reset"},"Back to the layout's own pieces"),A=pt("div",{},k);k.addEventListener("click",()=>f({t:"reset",slot:d},A)),i.append(A)}if(ir?.startsWith(`${p}/`)){let k=ir.slice(p.length+1);ir=null,[...i.querySelectorAll("li[data-piece]")].find(A=>A.dataset.piece===k)?.focus()}};a()}function lf(t,e,o,n){let r=pt("div",{class:"tune-cell"}),i={section:t.section,slot:t.slot},s=l=>({t:"drop",piece:t,target:{kind:"cell",slot:i,cell:{...e,...l}}}),a=[["Column",e.c,1,o-e.w+1,l=>s({c:l})],["Width",e.w,1,o-e.c+1,l=>({t:"resize",piece:t,w:l,h:e.h})],["Row",e.r,1,1/0,l=>s({r:l})],["Height",e.h,1,1/0,l=>({t:"resize",piece:t,w:e.w,h:l})]];for(let[l,c,d,u,p]of a){let g=pt("div",{class:"tune-row tune-stepper"},pt("span",{},l)),f=Zo("\u2212",`${l} down`,c<=d),h=Zo("+",`${l} up`,c>=u);f.addEventListener("click",()=>n(p(c-1),g,t.id)),h.addEventListener("click",()=>n(p(c+1),g,t.id)),g.append(f,pt("output",{"aria-label":l},String(c)),h),r.append(g)}for(let[l,c]of[["x","Line up across"],["y","Line up top to bottom"]]){let d=pt("div",{class:"tune-row"}),u=pt("select",{"aria-label":c});u.append(pt("option",{value:""},"Fill its cells"),...Me.map(p=>pt("option",{value:p},sf[p]))),u.value=e[l]??"",u.addEventListener("change",()=>n({t:"align",piece:t,[l]:u.value||void 0},d,t.id)),d.append(pt("label",{},c),u),r.append(d)}return r}function cf(t,e,o,n){let r=pt("details",{class:"tune-slot-piece"},pt("summary",{},"Which facts show, and their words")),i=s=>{let a=structuredClone(e);s(a),a.hide&&!a.hide.length&&delete a.hide,a.labels&&!Object.keys(a.labels).length&&delete a.labels,n({t:"settings",piece:t,settings:a.hide||a.labels?a:null},r)};for(let s of o){let a=pt("div",{class:"tune-slot-fact"}),l=pt("input",{type:"checkbox","aria-label":`Show ${s.label}`});l.checked=!e.hide?.includes(s.role),l.addEventListener("change",()=>{let d=new Set(e.hide??[]);if(l.checked?d.delete(s.role):d.add(s.role),o.every(u=>d.has(u.role))){l.checked=!0;let u=r.querySelector(":scope > .tune-slot-error");u||r.append(u=pt("p",{class:"tune-note tune-slot-error",role:"alert"})),u.textContent="Keep at least one fact. To show none, take the piece out.";return}i(u=>u.hide=o.map(p=>p.role).filter(p=>d.has(p)))});let c=pt("input",{type:"text",maxlength:"40",placeholder:s.label,"aria-label":`Words for ${s.label}`});c.value=e.labels?.[s.role]??"",c.addEventListener("change",()=>{let d=c.value.trim();i(u=>{let p={...u.labels??{}};d&&d!==s.label?p[s.role]=d:delete p[s.role],u.labels=p})}),a.append(l,c),r.append(a)}return r.append(pt("p",{class:"tune-note"},"Leave the words blank to keep the layout's own.")),r}function pi(t){return t.split(/[:(]/)[0].trim()}var Fs=t=>t.toLowerCase().replace(/[’']s\b/g,"").split(/[^a-z0-9]+/).filter(e=>e&&!["the","a","an","of","link","full","web","address","text","long"].includes(e));function df(t,e,o){let n=Fs(o);if(!n.length)return 0;let r=[Fs(pi(e)),Fs(t.replace(/([a-z])([A-Z])/g,"$1 $2"))],i=0;for(let s of r){if(!s.length)continue;if(s.join(" ")===n.join(" "))return 1;let a=s.filter(l=>n.includes(l)).length;i=Math.max(i,a/Math.max(s.length,n.length))}return i}function bp(t,e,o={}){let n={},r=new Set;for(let[s,a]of Object.entries(o))s in t&&(n[s]=a,r.add(a));let i=[];for(let[s,a]of Object.entries(t))if(!(s in n||s.startsWith("field_")))for(let l of e){let c=df(s,a.label,l.name);c>=.5&&i.push({role:s,id:l.id,s:c})}i.sort((s,a)=>a.s-s.s);for(let s of i)s.role in n||r.has(s.id)||(n[s.role]=s.id,r.add(s.id));return n}function wp(){try{return(JSON.parse(localStorage.getItem("musewith-brief")??"{}").board?.fields??[]).flatMap(e=>Number.isInteger(e.id)&&e.id>0&&e.id<1e3?[{id:e.id,name:typeof e.name=="string"?e.name.slice(0,60):""}]:[])}catch{return[]}}var pf={text:"A short answer, one line",long:"Long text, several paragraphs",url:"A full web address, starting with https://"};function vp(t,e){return Object.entries(t).map(([o,n])=>{let r=o.match(/^field_(\d+)$/),i=r?n.label.replace(/\s*\(field \d+\)$/,""):n.label.split(/[:(]/)[0].trim(),s=n.label.indexOf(":"),a=r||s<0?"":n.label.slice(s+1).trim();return{role:o,name:i,about:a?a.charAt(0).toUpperCase()+a.slice(1):"",answer:pf[n.kind],field:r?Number(r[1]):e[o]??null}})}var sr=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function yp(t,e){let o=e.filter(i=>i.field!==null),n=e.filter(i=>i.field===null),r=i=>`<li><h3>${sr(i.name)}${i.field!==null?` <span class="num">field ${i.field}</span>`:""}</h3>${i.about?`<p>${sr(i.about)}</p>`:""}<p class="kind">${sr(i.answer)}</p></li>`;return`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${sr(t)}: field sheet</title>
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
<h1>${sr(t)}: field sheet</h1>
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
`}var ke=4.5,xp=12,Ds=[["text","background"],["text","surface"],["text","card"],["textMuted","background"],["textMuted","surface"],["link","background"],["link","surface"],["onAccent","accent"],["text","panel"]];function lr(t,e){let o=t.tokens.themes[e];if(!o)return null;let n=t.tokens.panelOpacity[e];return{...o,panel:po(o.background,o.panel??o.surface,n.panel),card:po(o.background,o.card??o.surfaceAlt,n.card)}}function kp(t){let e=[];for(let o of["light","dark"]){let n=lr(t,o);if(!n)continue;for(let[i,s]of Ds){let a=It(n[i],n[s]);a<ke&&e.push({check:"contrast",severity:"advice",message:`${o} theme: ${i} on ${s} is ${a.toFixed(2)}:1, needs ${ke}:1`})}let r=t.tokens.backdrop?.kind==="gradient"?t.tokens.backdrop.gradient?.[o]:void 0;if(r){let i=ye(r);i.forEach((s,a)=>{let l=a===0?"start":a===i.length-1?"end":`color ${a+1}`,c=It(n.text,s.color);c<ke&&e.push({check:"contrast",severity:"advice",message:`${o} theme: text on the gradient's ${l} ${l.startsWith("color")?"":"color "}is ${c.toFixed(2)}:1, needs ${ke}:1`.replace("  "," ")})})}for(let[i,s]of Object.entries(t.tokens.groupColors)){let a=typeof s=="string"?s:s[o];for(let l of["background","surface"]){let c=It(a,n[l]);c<ke&&e.push({check:"contrast",severity:"advice",message:`${o} theme: group ${i} color on ${l} is ${c.toFixed(2)}:1, needs ${ke}:1`})}}for(let i of t.tokens.prefixes){let s=It(i.color,n.surface);s<ke&&e.push({check:"contrast",severity:"advice",message:`${o} theme: prefix "${i.label}" on surface is ${s.toFixed(2)}:1, needs ${ke}:1`})}}return e.push(...uf(t)),e}function ar(t,e,o){if(!e)return null;if(typeof e!="string")return e[o];let n=lr(t,o);return!n||e==="transparent"?null:e==="borderStrong"?n.borderStrong??po(n.border,n.text,.5):n[e]??null}function Bs(t,e,o,n){let r=t.tokens.elements?.[e];if(!r||r.hide||!t.tokens.themes[o]||!r.color&&!r.background&&!r.gradient&&!r.textGradient)return null;let i=r.gradient?ye(r.gradient).map(l=>l.color):r.background?[ar(t,r.background,o)]:[],s=i.length&&i.every(Boolean)?i:n?.behind?[n.behind]:[];if(!s.length)return null;if(r.textGradient){let l=ye(r.textGradient).map(c=>({fg:c.color,ratio:Math.min(...s.map(d=>It(c.color,d)))})).sort((c,d)=>c.ratio-d.ratio)[0];return{ratio:l.ratio,fg:l.fg,bgs:s,letters:!0}}let a=r.color?ar(t,r.color,o):n?.color||lr(t,o).text;return a?{ratio:Math.min(...s.map(l=>It(a,l))),fg:a,bgs:s}:null}function uf(t){let e=[];for(let o of["light","dark"])for(let n of Object.keys(t.tokens.elements??{})){let r=Bs(t,n,o);r&&r.ratio<ke&&e.push({check:"contrast",severity:"advice",message:`${o} theme: element ${n} text on its fill is ${r.ratio.toFixed(2)}:1, needs ${ke}:1`})}return e}function hf(t){let e=t.tokens.typography;return e.baseSizePx/e.scaleRatio}function Cp(t){let e=hf(t);return e+1e-9<xp?[{check:"font-floor",message:`Smallest text is ${e.toFixed(2)}px, the floor is ${xp}px`}]:[]}var Lp=/^#[0-9a-f]{6}$/,mf=t=>Lp.test(t);function ui(t){let e=t.trim().toLowerCase();return e.startsWith("#")||(e=`#${e}`),/^#[0-9a-f]{3}$/.test(e)&&(e=`#${e[1]}${e[1]}${e[2]}${e[2]}${e[3]}${e[3]}`),Lp.test(e)?e:null}function Sp(t){let e=parseInt(t.slice(1),16),o=(e>>16&255)/255,n=(e>>8&255)/255,r=(e&255)/255,i=Math.max(o,n,r),s=i-Math.min(o,n,r),a=0;return s&&(i===o?a=(n-r)/s%6:i===n?a=(r-o)/s+2:a=(o-n)/s+4,a*=60,a<0&&(a+=360)),{h:a,s:i?s/i:0,v:i}}function hi(t,e,o){let n=r=>{let i=(r+t/60)%6;return Math.round((o-o*e*Math.max(0,Math.min(i,4-i,1)))*255)};return`#${[n(5),n(3),n(1)].map(r=>r.toString(16).padStart(2,"0")).join("")}`}function ff(t,e=7){let o=sn(t);return Array.from({length:e},(n,r)=>fr({...o,l:92-77*r/(e-1)}))}function gf(){try{let t=localStorage.getItem("musewith-brief"),e=t?JSON.parse(t).palette:[];return Array.isArray(e)?e.filter(o=>typeof o=="string"&&mf(o)).slice(0,12):[]}catch{return[]}}var Vt=(t,e={},o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n},mi=null;function Xo(t){let e=ui(t.value)??"#000000",o=Sp(e),n=Vt("div",{class:"cp"}),r=Vt("button",{type:"button",class:"cp-button","aria-expanded":"false","aria-label":`${t.label}: ${e}. Change color`}),i=Vt("span",{class:"cp-chip","aria-hidden":"true"}),s=Vt("span",{class:"cp-code"});r.append(i,s);let a=Vt("div",{class:"cp-panel",role:"group","aria-label":`${t.label} color`});a.hidden=!0,n.append(r,a);let l=Vt("div",{class:"cp-square",role:"slider",tabindex:"0","aria-label":"Shade: left to right is color strength, top to bottom is brightness"}),c=Vt("span",{class:"cp-dot","aria-hidden":"true"});l.append(c);let d=Vt("input",{type:"range",min:"0",max:"359",step:"1",class:"cp-hue","aria-label":"Hue"}),u=Vt("input",{type:"text",class:"cp-hex",maxlength:"7",spellcheck:"false",autocomplete:"off","aria-label":"Hex code"}),p=Vt("div",{class:"cp-tools"});p.append(u);let g=window.EyeDropper;if(g){let H=Vt("button",{type:"button",class:"cp-small"},"Pick from screen");H.addEventListener("click",()=>{new g().open().then(U=>{let W=ui(U.sRGBHex);W&&A(W)}).catch(()=>{})}),p.append(H)}let f=Vt("div",{class:"cp-swatches",role:"list","aria-label":"Lighter and darker"}),h=Vt("div",{class:"cp-reuse"}),M=Vt("p",{class:"cp-contrast","aria-live":"polite"}),C=Vt("button",{type:"button",class:"cp-small cp-done"},"Done");a.append(l,d,p,Vt("p",{class:"cp-head"},"Lighter and darker"),f,h,M,C);let z=(H,U)=>{let W=Vt("button",{type:"button",class:"cp-swatch",role:"listitem",title:`${U} ${H}`,"aria-label":`${U} ${H}`});return W.style.background=H,H===e&&W.setAttribute("aria-current","true"),W.addEventListener("click",()=>A(H)),W};function k(H=!1){i.style.background=e,s.textContent=e,r.setAttribute("aria-label",`${t.label}: ${e}. Change color`),l.style.background=`linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hi(o.h,1,1)})`,c.style.left=`${o.s*100}%`,c.style.top=`${(1-o.v)*100}%`,c.style.background=e,l.setAttribute("aria-valuetext",`${Math.round(o.s*100)}% strength, ${Math.round(o.v*100)}% brightness`),H||(d.value=String(Math.round(o.h))),document.activeElement!==u&&(u.value=e),f.replaceChildren(...ff(e).map((W,lt)=>z(W,lt<3?"Lighter":lt>3?"Darker":"Middle")));let U=t.against?.();if(U){let W=It(e,U.hex);M.textContent=`Against ${U.label}: ${W.toFixed(1)} to 1. ${W>=4.5?"Easy to read.":W>=3?"Fine for big text only.":"Hard to read."}`,M.className=`cp-contrast ${W>=4.5?"cp-ok":"cp-low"}`}else M.textContent=""}function A(H,U){e=H,o=U??Sp(H),k(!!U),t.onInput(e)}function X(){h.replaceChildren();let H=[["Your skin's colors",t.palette?.()??[]],["Your mood colors",gf().map(U=>({label:"Mood color",hex:U}))]];for(let[U,W]of H){let lt=new Set,mt=W.flatMap(At=>{let Bt=ui(At.hex);return!Bt||lt.has(Bt)?[]:(lt.add(Bt),[{label:At.label,hex:Bt}])});if(!mt.length)continue;let Lt=Vt("div",{class:"cp-swatches",role:"list","aria-label":U});Lt.append(...mt.map(At=>z(At.hex,At.label))),h.append(Vt("p",{class:"cp-head"},U),Lt)}}let tt=H=>{let U=l.getBoundingClientRect(),W=Math.min(1,Math.max(0,(H.clientX-U.left)/U.width)),lt=1-Math.min(1,Math.max(0,(H.clientY-U.top)/U.height)),mt={h:o.h,s:W,v:lt};A(hi(mt.h,W,lt),mt)};l.addEventListener("pointerdown",H=>{l.setPointerCapture(H.pointerId),tt(H)}),l.addEventListener("pointermove",H=>{l.hasPointerCapture(H.pointerId)&&tt(H)}),l.addEventListener("keydown",H=>{let U=H.shiftKey?.1:.02,W={...o};if(H.key==="ArrowLeft")W.s=Math.max(0,W.s-U);else if(H.key==="ArrowRight")W.s=Math.min(1,W.s+U);else if(H.key==="ArrowUp")W.v=Math.min(1,W.v+U);else if(H.key==="ArrowDown")W.v=Math.max(0,W.v-U);else return;H.preventDefault(),A(hi(W.h,W.s,W.v),W)}),d.addEventListener("input",()=>{let H={...o,h:Number(d.value)};A(hi(H.h,H.s,H.v),H)}),u.addEventListener("input",()=>{let H=ui(u.value);u.setAttribute("aria-invalid",H?"false":"true"),H&&H!==e&&A(H)}),u.addEventListener("blur",()=>{u.value=e,u.setAttribute("aria-invalid","false")});let J=()=>{a.hidden=!0,r.setAttribute("aria-expanded","false"),mi===J&&(mi=null)};return r.addEventListener("click",()=>{if(!a.hidden)return J();mi?.(),mi=J,X(),k(),a.hidden=!1,r.setAttribute("aria-expanded","true"),t.onOpen?.()}),C.addEventListener("click",()=>{J(),r.focus()}),a.addEventListener("keydown",H=>{H.key==="Escape"&&(J(),r.focus())}),k(),n}var Ko=(t,e,o)=>Math.max(e,Math.min(o,t));function Yo(t,e,o){let n=sn(t);return fr({l:e(n.l),a:n.a*o,b:n.b*o})}function Ep(t,e){let o=e==="dark",n=o?.8:.6,r=sn(t.background).l,i=o?Ko(100-r,6,16):Ko(100-r,92,97),s=d=>Math.abs(sn(d).l-r),a={...t};a.background=Yo(t.background,()=>i,n);for(let d of["surface","panel"]){let u=t[d];u&&(a[d]=Yo(u,()=>o?Ko(i+s(u)*1.2,i,26):Ko(i+s(u)*1.2,i,100),n))}for(let d of["surfaceAlt","card"]){let u=t[d];u&&(a[d]=Yo(u,()=>o?Ko(i+s(u)*1.2,i+3,30):Ko(i-s(u)*.4,82,i-3),n))}let l=(d,u)=>p=>Ko(100-p,d,u);a.border=Yo(t.border,o?l(22,40):l(72,88),n),t.borderStrong&&(a.borderStrong=Yo(t.borderStrong,o?l(32,58):l(55,78),n)),a.text=Yo(t.text,o?l(82,94):l(8,22),n),a.textMuted=Yo(t.textMuted,o?l(62,76):l(34,48),n);let c=[a.background,a.surface,a.surfaceAlt,a.panel,a.card].filter(d=>!!d);return a.text=an(a.text,c,7),a.textMuted=an(a.textMuted,c,4.5),a.link=an(t.link,c,4.5),a.accent=an(t.accent,[a.background,a.surface],3),a.onAccent=an(t.onAccent,[a.accent],4.5),a}var bf={300:"Light",400:"Regular",500:"Medium",600:"Semibold",700:"Bold",800:"Extra bold",900:"Black"},Ns={header:"Header",navigation:"Navigation",index:"Forum index",postRow:"Posts",profile:"Profile",topicList:"Topic list",memberList:"Member list",boardStats:"Board stats"},Jo={skin:"Whole skin",header:"Wrapper: header and menu",index:"Forum rows and stats",topics:"Topic rows",posts:"Post rows and mini profiles",profile:"Profile",members:"Member list rows"},wf={index:"index",topics:"forum",posts:"topic",profile:"profile",members:"members"},$p={header:"header",navigation:"header",index:"index",boardStats:"index",topicList:"topics",postRow:"posts",profile:"profile",memberList:"members"},Te={background:"Page background",surface:"Panels",surfaceAlt:"Boxes",text:"Text",textMuted:"Quiet text",accent:"Accent",onAccent:"Text on accent",link:"Links",border:"Borders",panel:"Large panel tint",card:"Card tint",borderStrong:"Strong lines"},Ap=["background","surface","surfaceAlt","text","textMuted","accent","onAccent","link","border"],Mp=["panel","card","borderStrong"],vf={background:"text",surface:"text",surfaceAlt:"text",panel:"text",card:"text",text:"surface",textMuted:"surface",link:"surface",accent:"onAccent",onAccent:"accent"},yf={text:"text",textMuted:"text",link:"text",onAccent:"text",border:"line",borderStrong:"line"},xf={forums:"Forums",posts:"Posts",profile:"Profile",topics:"Topics",members:"Members",stats:"Stats"},kf={above:"Above the header",below:"Under the header",tworows:"Two rows"},fi=t=>t===!0?"On":t===!1?"Off":String(t).replace(/[-_]/g," ").replace(/^./,e=>e.toUpperCase());function R(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}function Et(t,e={},o){let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return o!==void 0&&(n.textContent=o),n}var Cf=0;function N(t,e,o){let n=R("div",{class:"tune-row"});n.dataset.find=e;let r=o.matches("wa-select, wa-slider, wa-switch")?o:o.querySelector(":scope > wa-select, :scope > wa-slider, :scope > wa-switch");if(r?.tagName==="WA-SWITCH")r.textContent=e;else if(r)r.setAttribute("label",e);else{let i=`tune-${++Cf}`;(o.matches("input, select")?o:o.querySelector("input, select")??o).id=i,n.append(R("label",{for:i},e))}return n.append(o),t.append(n),n}var Hs="(max-width: 699px)",ee="__none";function at(t,e,o){let n=t[0]?.value===""&&t[0].label.endsWith("\u2026")?t[0].label:"",r=Et("wa-select",{size:"small"});n&&r.setAttribute("placeholder",n);for(let s of n?t.slice(1):t)r.append(Et("wa-option",{value:s.value||ee},s.label));return(s=>{let a=s||(n?"":ee);r.setAttribute("value",a),r.value=a})(e),r.addEventListener("change",()=>o(r.value===ee?"":r.value)),r}function $t(t,e,o,n,r,i){let s=R("span",{class:"tune-slider"}),a=Et("wa-slider",{min:String(t),max:String(e),step:String(o),value:String(n),size:"small"}),l=R("input",{type:"number",min:String(t),max:String(e),step:String(o),class:"tune-num","aria-label":"Type a number"}),c=R("output",{}),d=(String(o).split(".")[1]??"").length,u=p=>{let g=r(p),f=g.match(/^-?[\d.]+\s*([a-z%°]*)$/i);c.textContent=f?f[1]:g};return l.value=String(n),u(n),a.addEventListener("input",()=>{let p=Number(a.value);l.value=String(p),u(p),i(p)}),l.addEventListener("change",()=>{let p=Number(l.value);if(!Number.isFinite(p)||l.value.trim()===""){l.value=String(a.value);return}let g=Number((Math.round((Math.min(e,Math.max(t,p))-t)/o)*o+t).toFixed(d));l.value=String(g),a.value=g,u(g),i(g)}),s.append(a,l,c),s}function cr(t,e){let o=Et("wa-switch",{size:"small"});return t&&o.setAttribute("checked",""),o.checked=t,o.addEventListener("change",()=>e(o.checked)),o}function Tp(t,e,o,n){let r=Et("wa-button",{size:"small",appearance:"outlined",class:"tune-icon-btn",title:e});return r.append(Et("wa-icon",{name:t,label:e})),r.disabled=o,r.addEventListener("click",n),r}function dr(t,e,o,n){let r=Et("wa-details",{class:t,summary:e,appearance:"plain"});return o&&r.setAttribute("open",""),n&&(r.addEventListener("wa-show",i=>i.target===r&&n(!0)),r.addEventListener("wa-hide",i=>i.target===r&&n(!1))),r}function pr(t,e,o,n){let r=R("div",{class:"tune-grad"}),i=R("div",{class:"tune-grad-strip",role:"img","aria-label":"How the gradient looks"});i.style.background=jo({...e,shape:"linear",angle:90}),r.append(i);let s=(l,c)=>{l.stops=c.map(u=>({color:u.color,at:Math.round(u.at)}));let d=ye(l);l.from=d[0].color,l.to=d[d.length-1].color},a=ye(e);if(a.forEach((l,c)=>{let d=R("div",{class:"tune-grad-stop"}),u=`Color ${c+1}`;d.append(R("span",{class:"tune-grad-name"},u),Xo({label:u,value:l.color,palette:n,onInput:g=>o(f=>{let h=ye(f);h[c].color=g,s(f,h)})}));let p=$t(0,100,1,l.at,g=>`${Math.round(g)}%`,g=>o(f=>{let h=ye(f);h[c].at=g,s(f,h)}));if(p.classList.add("tune-grad-at"),d.append(p),a.length>2){let g=R("button",{type:"button",class:"pv-btn tune-small"},"Remove");g.setAttribute("aria-label",`Remove ${u.toLowerCase()}`),g.addEventListener("click",()=>o(f=>{let h=ye(f);h.splice(c,1),s(f,h)},!0)),d.append(g)}r.append(d)}),a.length<sd){let l=R("button",{type:"button",class:"pv-btn tune-small"},"Add a color");l.addEventListener("click",()=>o(c=>{let d=ye(c),u=0;for(let h=1;h<d.length;h++)d[h].at-d[h-1].at>d[u+1].at-d[u].at&&(u=h-1);let p=d[u],g=d[u+1],f=[1,3,5].map(h=>Math.round((parseInt(p.color.slice(h,h+2),16)+parseInt(g.color.slice(h,h+2),16))/2).toString(16).padStart(2,"0"));d.splice(u+1,0,{color:`#${f.join("")}`,at:(p.at+g.at)/2}),s(c,d)},!0)),r.append(l)}N(r,"Shape",at([{value:"linear",label:"In a line"},{value:"radial",label:"In circles from a point"},{value:"conic",label:"Sweeping around a point"}],e.shape,l=>o(c=>c.shape=l,!0))),e.shape!=="radial"&&N(r,e.shape==="conic"?"Starting angle":"Direction",$t(0,360,1,e.angle,l=>`${Math.round(l)}\xB0`,l=>o(c=>c.angle=Math.round(l)))),e.shape!=="linear"&&(N(r,"Center, left to right",$t(0,100,1,e.x??50,l=>`${Math.round(l)}%`,l=>o(c=>c.x=Math.round(l)))),N(r,"Center, top to bottom",$t(0,100,1,e.y??50,l=>`${Math.round(l)}%`,l=>o(c=>c.y=Math.round(l))))),t.append(r)}function Rp(t,e){let o={},n=new Set,r="skin",i="",s=new Set,a=new Set,l=matchMedia("(min-width: 1100px)");l.addEventListener("change",()=>on());let c=matchMedia(Hs);c.addEventListener("change",()=>on());let d=null,u=null,p=null,g=null;function f(x,v,_,S){let L=`${r}:${v}`,$=n.has(L)||!a.has(r)&&!x.querySelector("wa-details.tune-group");$&&n.add(L);let P=dr("tune-group",v,$,F=>F?n.add(L):n.delete(L));return S&&P.append(R("p",{class:"tune-also"},`Also changes: ${S}.`)),_&&P.append(R("p",{class:"tune-note"},_)),x.append(P),P}function h(x,v,_){let S=Et("wa-select",{size:"small",value:x||ee});v&&S.append(Et("wa-option",{value:ee},typeof v=="string"?v:"Same as body text"));let L=e.fonts.some($=>$.fonts.includes(x??""));x&&!L&&S.append(Et("wa-option",{value:x},x));for(let $ of e.fonts){S.append(R("small",{},$.label));for(let P of $.fonts)S.append(Et("wa-option",{value:P},P))}return S.value=x||ee,S.addEventListener("change",()=>_(S.value===ee?"":S.value)),S}let M=!1;function C(){if(M)return;M=!0;let x=e.fonts.flatMap(S=>S.fonts),v=[...new Set(x.join(""))].join(""),_=document.createElement("link");_.rel="stylesheet",_.href=`https://fonts.googleapis.com/css2?${x.map(S=>`family=${encodeURIComponent(S).replace(/%20/g,"+")}`).join("&")}&text=${encodeURIComponent(v)}&display=swap`,document.head.append(_)}function z(x,v,_){let S=R("div",{class:"tune-words",role:"toolbar","aria-label":"Words"}),L=Et("wa-select",{size:"small",value:x.font||ee,class:"tune-words-font","aria-label":"Font"});L.append(Et("wa-option",{value:ee},"The layout's font"));for(let K of e.fonts){L.append(R("small",{},K.label));for(let Z of K.fonts){let Tt=Et("wa-option",{value:Z},Z);Tt.style.fontFamily=`"${Z}", system-ui, sans-serif`,L.append(Tt)}}x.font&&!e.fonts.some(K=>K.fonts.includes(x.font))&&L.append(Et("wa-option",{value:x.font},x.font)),L.value=x.font||ee,x.font&&(L.style.fontFamily=`"${x.font}", system-ui, sans-serif`),L.addEventListener("wa-show",C),L.addEventListener("pointerenter",C,{once:!0}),L.addEventListener("focusin",C,{once:!0}),L.addEventListener("change",()=>_(K=>K.font=L.value===ee?void 0:L.value,!0)),S.append(L);let $=R("div",{class:"tune-words-strip"}),P=(K,Z,Tt,le)=>{let gt=Et("wa-button",{size:"small",appearance:Tt?"accent":"outlined",variant:Tt?"brand":"neutral",class:"tune-icon-btn",title:Z});return gt.setAttribute("aria-pressed",String(Tt)),gt.append(Et("wa-icon",{name:K,label:Z})),gt.addEventListener("click",le),gt},F=Et("wa-button-group",{label:"Bold, italic, underline"}),T=(x.weight??v.weight)>=600;F.append(P("text-b","Bold",T,()=>_(K=>K.weight=T?400:700,!0)),P("text-italic","Italic",x.italic===!0,()=>_(K=>K.italic=x.italic?void 0:!0,!0)),P("text-underline","Underline",x.underline===!0,()=>_(K=>K.underline=x.underline?void 0:!0,!0))),$.append(F);let E=Et("wa-select",{size:"small",value:x.case??ee,class:"tune-words-case","aria-label":"Letters",title:"Letters"});E.append(Et("wa-option",{value:ee},"Aa"));for(let[K,Z]of Object.entries(hd))E.append(Et("wa-option",{value:K},Z));E.value=x.case??ee,E.addEventListener("change",()=>_(K=>K.case=E.value===ee?void 0:E.value,!0)),$.append(E);let O=Et("wa-button-group",{label:"Line up"});for(let[K,Z]of[["left","text-align-left"],["center","text-align-center"],["right","text-align-right"],["justify","text-align-justify"]]){let Tt=x.align===K;O.append(P(Z,`Line up: ${md[K]}`,Tt,()=>_(le=>le.align=Tt?void 0:K,!0)))}$.append(O);let D=x.size??(Math.round(v.size)||16),q=R("span",{class:"tune-words-size",role:"group","aria-label":"Text size"}),B=R("output",{"aria-live":"polite"},`${D} px`);x.size===void 0&&B.classList.add("tune-unset-out");let G=K=>_(Z=>Z.size=Math.min(tr[1],Math.max(tr[0],D+K)),!0);if(q.append(Tp("minus","Smaller text",D<=tr[0],()=>G(-1)),B,Tp("plus","Bigger text",D>=tr[1],()=>G(1))),$.append(q),S.append($),x.size!==void 0||x.font||x.weight!==void 0||x.italic!==void 0||x.underline!==void 0||x.case||x.align){let K=R("button",{type:"button",class:"tune-link"},"Words back to the layout's own");K.addEventListener("click",()=>_(Z=>{for(let Tt of["size","font","weight","italic","underline","case","align"])delete Z[Tt]},!0)),S.append(K)}return S}function k(x,v){let _=R("section",{class:"tune-inspect","aria-label":"The element you picked"}),S=_,L={layout:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-layout"}),style:R("div",{class:"tune-inspect-pane",role:"tabpanel",id:"tune-pane-style"})},$=n.has("insp-tab:style")||v.phone&&!n.has("insp-tab:layout")?"style":"layout",P=(b,w,I=L.style)=>{let j=`insp:${b}`,Q=dr("tune-inspect-group",b,n.has(j)||w&&!n.has(`!${j}`),it=>{n.delete(it?`!${j}`:j),n.add(it?j:`!${j}`)});I.append(Q),S=Q},F=R("div",{class:"tune-inspect-head"}),T=v.name.indexOf(": "),E=R("div");E.append(R("h3",{},T>0?v.name.slice(0,T):v.name)),T>0&&E.append(R("p",{class:"tune-note tune-inspect-what"},v.name.slice(T+2))),F.append(E);let O=R("button",{type:"button",class:"pv-btn"},"Done");O.addEventListener("click",()=>e.pick?.(null)),F.append(O),S.append(F);let D=R("div",{class:"tune-inspect-tabs",role:"tablist","aria-label":"Settings for it"});for(let[b,w]of[["layout","Layout"],["style","Style"]]){let I=R("button",{type:"button",role:"tab",id:`tune-tab-${b}`,"aria-controls":`tune-pane-${b}`,"aria-selected":String(b===$)},w);I.tabIndex=b===$?0:-1,I.addEventListener("click",()=>{n.delete("insp-tab:layout"),n.delete("insp-tab:style"),n.add(`insp-tab:${b}`);for(let[j,Q]of Object.entries(L))Q.hidden=j!==b;for(let j of D.querySelectorAll("[role=tab]")){let Q=j===I;j.setAttribute("aria-selected",String(Q)),j.tabIndex=Q?0:-1}}),I.addEventListener("keydown",j=>{if(j.key!=="ArrowLeft"&&j.key!=="ArrowRight")return;let Q=D.querySelector(`[role=tab]:not(#${I.id})`);Q.click(),Q.focus()}),D.append(I)}_.append(D);for(let[b,w]of Object.entries(L))w.setAttribute("aria-labelledby",`tune-tab-${b}`),w.hidden=b!==$,_.append(w);if(S=L.layout,!v.phone&&v.piece){let[b,w,I]=v.piece.split("/"),Q=e.parts.find(it=>it.id===e.spec().parts[b]?.part)?.slots?.[w];if(Q){let it=R("div",{class:"tune-inspect-place"});it.append(R("p",{class:"tune-inspect-sub"},`Where it sits in ${Q.label.replace(/^The /,"the ")}`)),H(it,b,w,Q,I);let ut=R("button",{type:"button",class:"tune-link"},`Every piece in ${Q.label.replace(/^The /,"the ")}`);ut.addEventListener("click",()=>{let Rt=$p[b];Rt&&(r=Rt),n.add(`${r}:Layout`),on(),t.querySelector(".tune-area")?.scrollIntoView({block:"start"})}),it.append(ut);let ht=e.splitParts?.(v.piece)??[];if(ht.length){let Rt=v.piece,yt=R("button",{type:"button",class:"pv-btn"},"Split into pieces");yt.addEventListener("click",()=>e.splitPiece?.(Rt)),it.append(R("p",{class:"tune-note"},`Split it into ${ht.join(", ")}, so each moves on its own.`),yt)}L.layout.append(it)}}let q=v.address,B=e.spec().tokens.elements?.[q]??{},G=e.theme(),K=e.spec().tokens.themes[G],Z=(b,w=!1)=>e.change(I=>{let j=I.tokens.elements??={},Q=j[q]??={};b(Q);for(let it of Object.keys(Q))Q[it]===void 0&&delete Q[it];Object.keys(Q).length||delete j[q],Object.keys(j).length||delete I.tokens.elements},w),Tt=b=>b===""?void 0:b;N(L.layout,"Hide it",cr(!!B.hide,b=>Z(w=>w.hide=b||void 0))),v.phone&&L.layout.append(R("p",{class:"tune-note"},"Moving things needs a tablet or computer."));let le=(b,w,I,j)=>{let Q=w===void 0?"":typeof w=="string"?w:"own";N(S,b,at([{value:"",label:"The layout's own"},...Object.entries(Jr).map(([it,ut])=>({value:it,label:ut.label})),{value:"own",label:"A color of my own"}],Q,it=>Z(ut=>{if(it==="own"){let ht=/^#[0-9a-f]{6}$/i.test(I)?I.toLowerCase():K.accent;j(ut,{light:ht,dark:ht})}else j(ut,Tt(it))},!0))),w&&typeof w!="string"&&N(S,`${b}, ${G} theme`,Xo({label:b,value:w[G],palette:U,onInput:it=>Z(ut=>j(ut,{...w,[G]:it}))}))};P("Colors",!1),le("Text color",B.color,v.now.color,(b,w)=>b.color=w),le("Fill",B.gradient?void 0:B.background,v.now.background,(b,w)=>{b.background=w,delete b.gradient}),N(S,"Gradient fill",cr(!!B.gradient,b=>Z(w=>{b?w.gradient={from:K.accent,to:K.surface,angle:135,shape:"linear",stops:[{color:K.accent,at:0},{color:K.surface,at:100}]}:delete w.gradient},!0))),B.gradient&&pr(S,B.gradient,(b,w)=>Z(I=>b(I.gradient),w),U);let gt=R("div",{class:"tune-warnings","aria-live":"polite"});S.append(gt),u=()=>{gt.textContent="";let b=e.spec(),w=e.theme(),I=Bs(b,q,w,v.seen?.theme===w?v.seen:void 0);if(!I)return;let j=I.ratio.toFixed(2);if(I.ratio>=ke){gt.append(R("p",{class:"tune-ok"},`Easy to read: ${j} to 1.`));return}gt.append(R("p",{class:"tune-warn-head"},`This text may be hard to read: ${j} to 1. Easy reading starts at 4.5 to 1. A fix is recommended, not required.`));let Q=b.tokens.elements?.[q]??{},it=w==="light"?"dark":"light",ut=(Wt,Kt)=>{let Ie=b.tokens.themes[it]?ar(b,Wt,it):null;return w==="light"?{light:Kt,dark:Ie??Kt}:{light:Ie??Kt,dark:Kt}},ht=R("div",{class:"tune-choices",role:"group","aria-label":"Ways to make it easier to read"}),Rt=new Set,yt=(Wt,Kt,Ie,Mn)=>{if(!Kt||Rt.has(Wt+Kt+Ie))return;Rt.add(Wt+Kt+Ie);let Tn=R("button",{type:"button",class:"tune-choice"}),Oi=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");Oi.style.color=Kt,Oi.style.background=Ie,Tn.append(Oi,R("span",{},Wt)),Tn.addEventListener("click",()=>Z(Mn,!0)),ht.append(Tn)},zt=I.bgs[0],we=I.bgs.every(Wt=>It(Wt,"#000000")<It(Wt,"#ffffff"));if(I.letters){gt.append(R("p",{class:"tune-note"},"The hardest part is the gradient color "+I.fg+". Move that color in Text effects, or keep it as it is."));return}for(let[Wt,Kt,Ie]of[["Darker text","#000000",4.5],["Lighter text","#ffffff",4.5],["Extra clear text",we?"#ffffff":"#000000",7]]){let Mn=Lo(I.fg,I.bgs,Kt,Ie);Mn&&yt(Wt,Mn,zt,Tn=>Tn.color=ut(Q.color,Mn))}let Se=!Q.gradient&&Q.background?ar(b,Q.background,w):null;if(Se){let Wt=It(I.fg,"#000000")<It(I.fg,"#ffffff"),Kt=Lo(Se,[I.fg],Wt?"#ffffff":"#000000");Kt&&yt(Wt?"Lighter fill":"Darker fill",I.fg,Kt,Ie=>Ie.background=ut(Q.background,Kt))}ht.childElementCount&&(gt.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are.")),gt.append(ht))},u(),P("Words",!v.now.pic),L.style.prepend(S),S.append(z(B,v.now,Z));let Pe=(b,w,I,j,Q,it,ut)=>{let ht=B[w]??Math.min(j,Math.max(I,Math.round(it/Q)*Q)),Rt=N(S,b,$t(I,j,Q,ht,ut,yt=>{Rt.classList.remove("tune-unset"),Z(zt=>zt[w]=yt)}));if(B[w]===void 0)Rt.classList.add("tune-unset");else{let yt=R("button",{type:"button",class:"tune-link"},"Use the layout's own");yt.addEventListener("click",()=>Z(zt=>delete zt[w],!0)),Rt.append(yt)}},An=dr("tune-inspect-group tune-more","More word settings",n.has("insp:more"),b=>b?n.add("insp:more"):n.delete("insp:more"));S.append(An);let co=S;S=An,N(S,"Weight",at([{value:"",label:"The layout's own"},...[300,400,500,600,700,800,900].map(b=>({value:String(b),label:bf[b]??String(b)}))],B.weight?String(B.weight):"",b=>Z(w=>w.weight=b?Number(b):void 0))),Pe("Letter spacing","spacing",-2,20,.5,v.now.spacing,b=>`${b} px`),Pe("Line height","lineHeight",.8,3,.05,v.now.lineHeight||1.4,b=>`${b}\xD7`),S=co;let Xe=dr("tune-inspect-group tune-more","Text effects",n.has("insp:fx")||!!(B.textGradient||B.stroke||B.textShadow),b=>b?n.add("insp:fx"):n.delete("insp:fx"));S.append(Xe),S=Xe,N(S,"Gradient letters",cr(!!B.textGradient,b=>Z(w=>{b?w.textGradient={from:K.accent,to:K.text,angle:90,shape:"linear",stops:[{color:K.accent,at:0},{color:K.text,at:100}]}:delete w.textGradient},!0))),B.textGradient&&(S.append(R("p",{class:"tune-note"},"Check it in both themes. Every color of the gradient has to read well on what sits behind it.")),pr(S,B.textGradient,(b,w)=>Z(I=>b(I.textGradient),w),U));let Co=B.stroke?.width??0;if(N(S,"Outline",$t(0,wd,.5,Co,b=>b?`${b} px`:"None",b=>Z(w=>{b?w.stroke={width:b,color:w.stroke?.color??"text"}:delete w.stroke},!!b!=!!Co))),B.stroke&&le("Outline color",B.stroke.color,K.text,(b,w)=>b.stroke={width:b.stroke?.width??1,color:w??"text"}),N(S,"Text shadow",at([{value:"",label:"None"},...Object.entries(bd).map(([b,w])=>({value:b,label:w}))],B.textShadow??"",b=>Z(w=>w.textShadow=Tt(b)))),S=co,v.now.pic){P("Picture",!0),N(S,"Shape",at([{value:"",label:"The layout's own"},...Object.entries(Cd).map(([b,w])=>({value:b,label:w}))],B.ratio??"",b=>Z(w=>w.ratio=Tt(b),!0)));{let b=Math.round(Math.min(er[1],Math.max(er[0],v.now.width||200))),w=N(S,"Width",$t(er[0],er[1],1,B.width??b,I=>`${I} px`,I=>{w.classList.remove("tune-unset"),Z(j=>j.width=I)}));if(B.width===void 0)w.classList.add("tune-unset");else{let I=R("button",{type:"button",class:"tune-link"},"Use the layout's own");I.addEventListener("click",()=>Z(j=>delete j.width,!0)),w.append(I)}}N(S,"What stays in view",at([{value:"",label:"The layout's own"},...Object.entries(Sd).map(([b,w])=>({value:b,label:w}))],B.focus??"",b=>Z(w=>w.focus=Tt(b),!0))),S.append(R("p",{class:"tune-note"},"On phones a picture never runs wider than the screen. Images of any size are trimmed to fit the shape.")),L.style.prepend(S)}P("Shape and box",!1),Pe("Room at the sides","padX",0,ks,1,v.now.padX,b=>`${b} px`),Pe("Room above and below","padY",0,ks,1,v.now.padY,b=>`${b} px`);let ce=B.border;if(N(S,"Border",at([{value:"",label:"The layout's own"},...Object.entries(fd).map(([b,w])=>({value:b,label:w})),{value:"none",label:"No border"}],ce?ce.width===0?"none":ce.style:"",b=>Z(w=>{b?b==="none"?w.border={width:0,style:"solid",color:"border",sides:"all"}:w.border={width:w.border?.width||2,style:b,color:w.border?.color??"border",sides:w.border?.sides??"all"}:delete w.border},!0))),ce&&ce.width>0&&(N(S,"Border width",$t(1,Ld,1,ce.width,b=>`${b} px`,b=>Z(w=>w.border.width=b))),N(S,"Border on",at(kd.map(b=>({value:b,label:b==="all"?"Every side":`The ${b} only`})),ce.sides,b=>Z(w=>w.border.sides=b))),le("Border color",ce.color,K.border,(b,w)=>b.border.color=w??"border")),Pe("Corners","radius",0,Ed,1,v.now.radius,b=>`${b} px`),N(S,"Edge shape",at([{value:"",label:"Straight (the layout's own)"},...Object.entries(vd).map(([b,w])=>({value:b,label:w}))],B.edge?.shape??"",b=>Z(w=>{b?w.edge={shape:b,side:w.edge?.side??"bottom",size:w.edge?.size??12}:delete w.edge},!0))),B.edge){let b=B.edge;N(S,"Shaped side",at(Object.entries(yd).map(([w,I])=>({value:w,label:I})),b.side,w=>Z(I=>I.edge={...b,side:w}))),N(S,"Edge size",$t(xs[0],xs[1],1,b.size,w=>`${w} px`,w=>Z(I=>I.edge={...I.edge,size:w}))),S.append(R("p",{class:"tune-note"},"The shape trims the box's own edge, its shadow included. Room for it is added inside, so the words stay clear."))}N(S,"Texture",at([{value:"",label:"None"},...Object.entries(xd).map(([b,w])=>({value:b,label:w}))],B.texture?.kind??"",b=>Z(w=>{b?w.texture={kind:b,strength:w.texture?.strength??.12}:delete w.texture},!0))),B.texture&&N(S,"Texture strength",$t(3,50,1,Math.round(B.texture.strength*100),b=>`${b} %`,b=>Z(w=>w.texture={...w.texture,strength:b/100}))),N(S,"Shadow",at([{value:"",label:"The layout's own"},...Object.entries(gd).map(([b,w])=>({value:b,label:w}))],B.shadow??"",b=>Z(w=>w.shadow=Tt(b))));{let b=N(S,"How solid",$t(10,100,5,Math.round((B.opacity??(v.now.opacity||1))*100),w=>`${w} %`,w=>{b.classList.remove("tune-unset"),Z(I=>I.opacity=w/100)}));B.opacity===void 0&&b.classList.add("tune-unset")}let nn=R("div",{class:"tune-inspect-foot"});v.parents.length&&N(nn,"Pick the box around it",at([{value:"",label:"Choose a bigger box\u2026"},...v.parents.map(b=>({value:b.address,label:b.name}))],"",b=>b&&e.pick?.(b))),L.layout.append(nn),_.append(R("p",{class:"tune-note"},"Settings here apply everywhere this shows, like every post's date."));let So=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look for this element");So.disabled=!e.spec().tokens.elements?.[q],So.addEventListener("click",()=>e.change(b=>{delete b.tokens.elements?.[q],b.tokens.elements&&!Object.keys(b.tokens.elements).length&&delete b.tokens.elements},!0)),_.append(So),x.append(_)}function A(x,v,_,S){let L=[],$=Ds.filter(([G])=>G===x).map(([,G])=>G),P=$.map(G=>v[G]),F=v[S[0]??$[0]],T=(G,K,Z,Tt,le)=>{!Z||L.some(gt=>gt.role===K&&gt.color===Z)||L.push({label:G,role:K,color:Z,fg:Tt,bg:le})},E=Te[x].toLowerCase(),O=Lo(v[x],P,"#000000"),D=Lo(v[x],P,"#ffffff");T(`Darker ${E}`,x,O,O??"",F),T(`Lighter ${E}`,x,D,D??"",F);let q=P.every(G=>It(G,"#000000")<It(G,"#ffffff")),B=Lo(v[x],P,q?"#ffffff":"#000000",7);T(`Extra clear ${E}`,x,B,B??"",F);for(let G of S){if(G==="panel"||G==="card"||!_[G])continue;let K=It(v[x],"#000000")<It(v[x],"#ffffff"),Z=Lo(_[G],[v[x]],K?"#ffffff":"#000000");T(`${K?"Lighter":"Darker"} ${Te[G].toLowerCase()}`,G,Z,v[x],Z??"")}return L}function X(){let x=e.spec(),v=e.theme();if(u?.(),d){d.textContent="";let _=kp(x).filter(S=>S.message.startsWith(`${v} theme`));if(!_.length)g=null,d.append(R("p",{class:"tune-ok"},"All text is easy to read on its background."));else{d.append(R("p",{class:"tune-warn-head"},"Some text may be hard to read. A fix is recommended, not required. You confirm your choice once at checkout."));let S=R("ul",{class:"tune-warn"}),L=lr(x,v),$=x.tokens.themes[v],P=new Map;for(let F of _){let T=F.message.match(/: (\w+) on (\w+) is ([\d.]+):1/);if(T&&T[1]in Te){let E=T[1];P.set(E,[...P.get(E)??[],T[2]]),S.append(R("li",{},`${Te[E]} on ${Te[T[2]].toLowerCase()}: ${T[3]} to 1. Easy reading starts at 4.5 to 1.`))}else if(T=F.message.match(/element (\S+) text on its fill is ([\d.]+):1/)){let E=T[1],O=R("li",{},`Text you styled yourself, on its fill: ${T[2]} to 1. `);if(e.pick){let D=R("button",{type:"button",class:"tune-link"},"Show it");D.addEventListener("click",()=>e.pick?.(E)),O.append(D)}S.append(O)}else S.append(R("li",{},F.message.replace(/^\w+ theme: /,"")))}d.append(S),g&&!P.has(g)&&(g=null);for(let[F,T]of P){let E=R("button",{type:"button",class:"pv-btn tune-fix","aria-expanded":String(g===F)},`Fix ${Te[F].toLowerCase()}`);E.addEventListener("click",()=>{g=g===F?null:F,X()}),d.append(E)}if(g){let F=g,T=R("div",{class:"tune-choices",role:"group","aria-label":`Ways to fix ${Te[F].toLowerCase()}`});T.append(R("p",{class:"tune-note"},"Pick one, or keep your colors as they are."));for(let O of A(F,L,$,P.get(F))){let D=R("button",{type:"button",class:"tune-choice"}),q=R("span",{class:"tune-sample","aria-hidden":"true"},"Aa");q.style.color=O.fg,q.style.background=O.bg,D.append(q,R("span",{},O.label)),D.addEventListener("click",()=>{g=null,e.change(B=>{B.tokens.themes[v][O.role]=O.color},!0)}),T.append(D)}let E=R("button",{type:"button",class:"pv-btn"},"Keep my colors");E.addEventListener("click",()=>{g=null,X()}),T.append(E),d.append(T)}}}if(p){let _=Cp(x);p.textContent=_.length?"The smallest text would fall under 12px. Raise the text size or lower the step between sizes.":"",p.hidden=!_.length}}let tt;function J(x,v){let S=e.spec().parts[v],L="navigation.none",$=R("div",{class:"tune-part"});if(v==="navigation"&&e.parts.some(T=>T.id===L)){let T=S.part===L,E=R("label",{class:"tune-check"});E.append(cr(T,O=>e.change(D=>{if(O){tt=D.parts.navigation;let q=D.parts.navigation.modifiers.phonebar;D.parts.navigation={part:L,modifiers:q===void 0?{}:{phonebar:q}}}else D.parts.navigation=tt??{part:"navigation.foundation",modifiers:{}}},!0)),document.createTextNode("No navigation bar (keeps a small line of account links)")),$.append(E)}let P=e.parts.filter(T=>T.section===v&&T.id!==L);S.part!==L&&N($,Ns[v],at(P.map(T=>({value:T.id,label:T.name})),S.part,T=>e.change(E=>{let O=e.parts.find(B=>B.id===T)?.modifiers??{},D=Object.fromEntries(Object.entries(E.parts[v].modifiers).filter(([B,G])=>O[B]?.values.includes(G))),q=E.parts[v].slots;if(E.parts[v]={part:T,modifiers:D},q){let B=e.lib.parts[T]?.slots??{},G=Object.fromEntries(Object.entries(q).filter(([K])=>K in B));Object.keys(G).length&&(E.parts[v].slots=G,si(E.parts,e.lib).length&&delete E.parts[v].slots)}},!0)));let F=e.parts.find(T=>T.id===S.part);for(let[T,E]of Object.entries(F?.modifiers??{})){let O=S.modifiers[T]??E.default;N($,E.label,at(E.values.map(D=>({value:String(D),label:kf[String(D)]??fi(D)})),String(O),D=>e.change(q=>{let B=E.values.find(G=>String(G)===D);q.parts[v].modifiers[T]=B}))).classList.add("tune-sub")}for(let[T,E]of Object.entries(F?.slots??{}))H($,v,T,E);x.append($)}function H(x,v,_,S,L){gp(x,L!==void 0?{section:v,slot:_,id:L}:{section:v,slot:_},{spec:e.spec,dispatch:P=>e.dispatch(P)},e.lib,{label:S.label,...S.facts?{facts:S.facts}:{}})}function U(){let x=e.spec().tokens.themes[e.theme()];return x?[...Ap,...Mp].flatMap(v=>x[v]?[{label:Te[v],hex:x[v]}]:[]):[]}function W(x){let v=e.spec().tokens.toggle??{spot:"corner",look:"icon"},_=(S,L=!1)=>e.change($=>S($.tokens.toggle??={spot:"corner",look:"icon"}),L);if(N(x,"Toggle sits",at([{value:"corner",label:"Floating in the corner"},{value:"nav",label:"In the navigation"},{value:"header",label:"In the header"},{value:"footer",label:"At the bottom of the page"}],v.spot,S=>_(L=>L.spot=S))).classList.add("tune-sub"),N(x,"Toggle shows",at([{value:"icon",label:"Moon and sun"},{value:"words",label:"Words (Dark, Light)"},{value:"both",label:"Moon and sun with words"},{value:"custom",label:"My own emoji, word or image"}],v.look,S=>_(L=>L.look=S,!0))).classList.add("tune-sub"),v.look==="custom"){let S="An emoji, a word up to 12 letters, or an image address that starts with https://",L=R("p",{class:"tune-note"},S);for(let[$,P]of[["light","Shown in light theme"],["dark","Shown in dark theme"]]){let F=R("input",{type:"text",maxlength:"300",spellcheck:"false",placeholder:$==="light"?"\u{1F319}":"\u2600\uFE0F"});F.value=v.custom?.[$]??"",F.addEventListener("change",()=>{let T=F.value.trim();if(T&&!ed(T)){L.textContent="That won't work. Use an emoji, a short word with no quotes or brackets, or an https:// image address.";return}L.textContent=S,_(E=>{E.custom??={},T?E.custom[$]=T:delete E.custom[$]})}),N(x,P,F).classList.add("tune-sub")}x.append(L)}x.append(R("p",{class:"tune-note"},"When the spot you pick isn't on screen (some headers hide on phones), the toggle floats in the corner instead."))}function lt(x,v){if(c.matches)return;let _=f(x,"Layout","A layout change after purchase carries a small fee. Everything else here is free to change.");for(let S of v)J(_,S)}function mt(x,v,_){let S=e.spec().tokens.typography,L=f(x,"Fonts","Give these spots a font of their own. The skin's main fonts are under Whole skin.",_);for(let $ of v)N(L,jc[$],h(S.spotFonts?.[$],"Keep the skin's font",P=>e.change(F=>{let T=F.tokens.typography,E={...T.spotFonts??{}};P?E[$]=P:delete E[$],Object.keys(E).length?T.spotFonts=E:delete T.spotFonts})))}function Lt(x,v){let _=e.spec().tokens.shape,S=f(x,"Corners","Each corner starts at the skin's roundness (Whole skin, Shape). A corner shows only where the box has a background or border.");for(let L of v){S.append(R("p",{class:"tune-sub-head"},Uc[L]));let $=_.corners?.[L]??{},P=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the skin's corners");for(let F of qr){let T=N(S,qc[F],$t(0,Gc,1,$[F]??_.radiusPx,E=>`${E}px`,E=>e.change(O=>{let D=O.tokens.shape.corners??={};(D[L]??={})[F]=E})));T.classList.add("tune-corner"),$[F]===void 0&&T.classList.add("tune-unset"),T.querySelector(".tune-slider").addEventListener("input",()=>{T.classList.remove("tune-unset"),P.disabled=!1})}P.disabled=!_.corners?.[L],P.addEventListener("click",()=>e.change(F=>{let T=F.tokens.shape.corners;T&&(delete T[L],Object.keys(T).length||delete F.tokens.shape.corners)},!0)),S.append(P)}}function At(x,v,_){let S=e.spec(),L=f(x,v==="small"?"Small pictures":Zc[v],`Anything left on "The layout's own" keeps the layout's look. Size stays with the layout.`,_),$=S.tokens.avatars?.[v]??{},P=(E,O)=>e.change(D=>{let q=D.tokens.avatars??={},B=q[v]??={};O?B[E]=O:delete B[E],Object.keys(B).length||delete q[v],Object.keys(q).length||delete D.tokens.avatars},!0),F=E=>[{value:"",label:"The layout's own"},...Object.entries(E).map(([O,D])=>({value:O,label:D}))];N(L,"Shape",at(F(Xc),$.shape??"",E=>P("shape",E))),N(L,"Frame",at(F(Kc),$.frame??"",E=>P("frame",E))),N(L,"Frame color",at(F(Yc),$.frameColor??"",E=>P("frameColor",E))),N(L,"Keep in view",at(F(Jc),$.focus??"",E=>P("focus",E)));let T=R("button",{type:"button",class:"pv-btn tune-fix"},"Use the layout's own look here");T.disabled=!S.tokens.avatars?.[v],T.addEventListener("click",()=>e.change(E=>{E.tokens.avatars&&(delete E.tokens.avatars[v],Object.keys(E.tokens.avatars).length||delete E.tokens.avatars)},!0)),L.append(T)}function Bt(x,v){let _=e.spec(),S=dd[v];if(!S.parts.includes(_.parts[S.section].part))return;let L=f(x,ld[v],v==="header"?"What fills the header's box. A header photo still sits on top.":"The big picture behind the framed portrait. The framed portrait stays as it is."),$=_.tokens.covers?.[v],P=_.tokens.themes[_.tokens.themes.light?"light":"dark"],F=v==="header"?pd:[...ad],T=(E,O=!1)=>e.change(D=>E(D.tokens.covers[v]),O);if(N(L,"Fill",at([{value:"",label:"The layout's own"},...F.map(E=>({value:E,label:cd[E]}))],$?.fill??"",E=>e.change(O=>{let D=O.tokens.covers??={};if(!E)delete D[v];else{let q=D[v]??{fill:E};q.fill=E,E==="color"&&(q.color??=P.accent),E==="gradient"&&(q.gradient??={from:P.accent,to:P.background,angle:180,shape:"linear",stops:[{color:P.accent,at:0},{color:P.background,at:100}]}),D[v]=q}Object.keys(D).length||delete O.tokens.covers},!0))),!!$){if($.fill==="image"){let E=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});E.value=$.image??"";let O="Upload it to your board's File Manager, then paste its address.",D=R("p",{class:"tune-note"},O);E.addEventListener("change",()=>{let q=E.value.trim();if(q&&!/^https:\/\/[^\s"'<>()]+$/.test(q))return void(D.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.");D.textContent=O,T(B=>{q?B.image=q:delete B.image},!0)}),N(L,"Picture address",E),L.append(D)}if($.fill==="field"&&L.append(R("p",{class:"tune-note"},"Each character pastes a picture address into a profile field. Pick that field under Whole skin, Custom profile fields. A blank field shows the blurred portrait.")),$.fill==="group"&&L.append(R("p",{class:"tune-note"},"Uses the colors under Whole skin, Member group colors. A group with no color there uses the text color.")),$.fill==="color"&&N(L,"Color",Xo({label:"Cover color",value:$.color??P.accent,palette:U,onInput:E=>T(O=>O.color=E)})),$.fill==="gradient"&&$.gradient&&pr(L,$.gradient,(E,O)=>T(D=>E(D.gradient),O),U),$.fill==="blur"||$.fill==="field"||$.fill==="image"){let E=$.blur??($.fill==="image"?0:24);N(L,"Blur",$t(0,40,1,E,O=>O?`${O}px`:"Sharp",O=>T(D=>D.blur=O)))}}}let Ce={header:"Under the header",headings:"Under headings",posts:"Between posts",marks:"Marks before headings"};function Xt(x,v,_,S="Ornaments"){let L=e.spec().tokens.ornament,$=f(x,S,"");if(L.family==="none"){$.append(R("p",{class:"tune-note"},"Pick an ornament style under Whole skin first."));return}let P=L.places??nr(L),F=E=>e.change(O=>{let D=structuredClone(O.tokens.ornament.places??nr(O.tokens.ornament));E(D),O.tokens.ornament.places=D}),T=(E,O,D)=>{let q=R("label",{class:"tune-check"});q.append(cr(O,D),document.createTextNode(E)),$.append(q)};for(let E of v)T(Ce[E],P[E],O=>F(D=>D[E]=O));for(let E of _)T(`Corners on ${xf[E].toLowerCase()}`,P.corners.includes(E),O=>F(D=>{D.corners=O?[...new Set([...D.corners,E])]:D.corners.filter(q=>q!==E)}))}function ae(x){let v=e.spec(),_=e.theme(),S=f(x,"Board name","Your own words."),L=R("input",{type:"text",maxlength:"80"});L.value=v.board.name,L.addEventListener("input",()=>e.change(b=>b.board.name=L.value.trim()||"Your Board")),N(S,"Name",L);let $=R("input",{type:"text",maxlength:"160"});$.value=v.board.tagline,$.addEventListener("input",()=>e.change(b=>b.board.tagline=$.value.trim())),N(S,"Tagline",$);let P=f(x,"Themes","Both gives visitors a light and dark toggle. A visitor's own pick wins over the first theme."),F=v.tokens.themes,T=F.light&&F.dark?"both":F.light?"light":"dark";N(P,"This skin has",at([{value:"both",label:"Light and dark, with a toggle"},{value:"light",label:"Light only"},{value:"dark",label:"Dark only"}],T,b=>e.change(w=>{let I=w.tokens.themes;for(let j of["light","dark"]){let Q=j==="light"?"dark":"light",it=b==="both"||b===j;it&&!I[j]&&(I[j]=o[j]??Ep(I[Q],j)),!it&&I[j]&&(o[j]=I[j],delete I[j])}I[I.defaultTheme]||(I.defaultTheme=I.light?"light":"dark")},!0))),T==="both"&&(N(P,"First theme",at([{value:"light",label:"Light"},{value:"dark",label:"Dark"}],F.defaultTheme,b=>e.change(w=>w.tokens.themes.defaultTheme=b))),W(P)),P.append(R("p",{class:"tune-note"},"A new theme starts from your other theme's colors, flipped. Tune it under Colors."));let E=f(x,`Colors (${_} theme)`,"Switch the view to Light or Dark to edit that theme."),O=v.tokens.themes[_],D=R("div",{class:"tune-colors"});for(let b of[...Ap,...Mp.filter(w=>O[w])]){let w=vf[b],I=Xo({label:Te[b],value:O[b],onInput:j=>e.change(Q=>Q.tokens.themes[_][b]=j),onOpen:()=>e.showColor?.(e.spec().tokens.themes[_][b],yf[b]??"fill"),palette:U,against:()=>{let j=w&&e.spec().tokens.themes[_]?.[w];return j?{label:Te[w].toLowerCase(),hex:j}:void 0}});N(D,Te[b],I)}E.append(D),d=R("div",{class:"tune-warnings","aria-live":"polite"}),E.append(d);let q={1:"Validating",2:"Guests",3:"Members",4:"Admin",5:"Banned"},B={};try{let b=JSON.parse(localStorage.getItem("musewith-brief")??"{}");for(let w of b.board?.groups??[])Number.isInteger(w.id)&&w.id>0&&w.id<1e3&&(B[String(w.id)]=typeof w.name=="string"?w.name.slice(0,40):"")}catch{}let G=f(x,`Member group colors (${_} theme)`,"Names of members in a group show in its color. Use the group numbers from your Admin CP.");for(let[b,w]of Object.entries(v.tokens.groupColors).sort((I,j)=>Number(I[0])-Number(j[0]))){let I=Xo({label:`Group ${b}`,value:typeof w=="string"?w:w[_],onInput:ut=>e.change(ht=>{let Rt=ht.tokens.groupColors[b],yt=typeof Rt=="string"?{light:Rt,dark:Rt}:{...Rt};yt[_]=ut,ht.tokens.groupColors[b]=yt}),onOpen:()=>{let ut=e.spec().tokens.groupColors[b];ut&&e.showColor?.(typeof ut=="string"?ut:ut[_],"text")},palette:U,against:()=>({label:"panels",hex:e.spec().tokens.themes[_].surface})}),j=B[b]||q[b],Q=N(G,j?`Group ${b} (${j})`:`Group ${b}`,I),it=R("button",{type:"button",class:"pv-btn tune-small","aria-label":`Remove group ${b}`},"Remove");it.addEventListener("click",()=>e.change(ut=>delete ut.tokens.groupColors[b],!0)),Q.classList.add("tune-gc"),Q.append(it)}let K=R("div",{class:"tune-row tune-add"}),Z=R("input",{type:"number",min:"1",max:"999",step:"1",placeholder:"Group number","aria-label":"Group number"}),Tt=R("button",{type:"button",class:"pv-btn"},"Add a group");Tt.addEventListener("click",()=>{let b=String(Math.trunc(Number(Z.value)));if(!/^[1-9]\d{0,2}$/.test(b)||b in v.tokens.groupColors)return;let w=v.tokens.themes[_].link;e.change(I=>I.tokens.groupColors[b]=w,!0)}),K.append(Z,Tt),G.append(K);let le=Object.keys(B).filter(b=>!(b in v.tokens.groupColors));if(le.length){let b=R("div",{class:"tune-row tune-add"});b.append(R("span",{class:"tune-note"},"From your brief:"));for(let w of le){let I=R("button",{type:"button",class:"pv-btn"},B[w]?`Add ${B[w]} (${w})`:`Add group ${w}`);I.addEventListener("click",()=>e.change(j=>j.tokens.groupColors[w]=v.tokens.themes[_].link,!0)),b.append(I)}G.append(b)}let gt=f(x,"Background and panels",`What sits behind the page. The photo is shared by both themes. Gradients and panels are set for the ${_} theme.`),Pe=or(v);if(N(gt,"Behind the page",at([{value:"photo",label:"A photo"},{value:"gradient",label:"A gradient"},{value:"plain",label:"Plain color"}],Pe,b=>e.change(w=>{let I=w.tokens.backdrop??={kind:"plain"};if(I.kind=b,b==="gradient"&&!I.gradient){let j=Q=>{let it=w.tokens.themes[Q]??w.tokens.themes[Q==="light"?"dark":"light"];return{from:it.background,to:it.surfaceAlt,angle:180,shape:"linear"}};I.gradient={light:j("light"),dark:j("dark")}}},!0))),Pe==="photo"||Pe==="plain"&&v.tokens.backdrop?.kind!=="plain"){let b=R("input",{type:"text",inputmode:"url",placeholder:"https://",spellcheck:"false"});b.value=v.images.background?.startsWith("blob:")?"":v.images.background??"";let w="Upload it to your board's File Manager, then paste its address.",I=R("p",{class:"tune-note"},w);b.addEventListener("change",()=>{let ut=b.value.trim();if(ut&&!/^https:\/\/[^\s"'<>()]+$/.test(ut)){I.textContent="That address won't work. It must start with https:// and have no spaces, quotes or brackets.";return}I.textContent=w,e.change(ht=>{ut?ht.images.background=ut:delete ht.images.background,ht.tokens.backdrop&&(ht.tokens.backdrop.kind="photo")},!0)}),N(gt,"Background photo",b),gt.append(I);let j=R("input",{type:"file",accept:"image/png, image/jpeg, image/webp, image/gif",class:"tune-file"});j.addEventListener("change",()=>{let ut=j.files?.[0];ut&&e.change(ht=>{ht.images.background?.startsWith("blob:")&&URL.revokeObjectURL(ht.images.background),ht.images.background=URL.createObjectURL(ut),ht.tokens.backdrop&&(ht.tokens.backdrop.kind="photo")},!0)});let Q=R("label",{class:"pv-btn tune-file-btn"},"Try a picture from this device");Q.append(j);let it=R("div",{class:"tune-row"});if(it.append(Q),gt.append(it),v.images.background?.startsWith("blob:")&&gt.append(R("p",{class:"tune-note"},"Showing a picture from this device, in this preview only. For your skin, upload it to your board's File Manager and paste its address above.")),v.images.background){let ut=v.tokens.backgroundDim[_];N(gt,"Photo brightness",$t(.1,1.5,.05,ut.brightness,yt=>`${Math.round(yt*100)}%`,yt=>e.change(zt=>zt.tokens.backgroundDim[_].brightness=yt))),N(gt,"Photo color",$t(0,2,.05,ut.saturation,yt=>yt===0?"Gray":`${Math.round(yt*100)}%`,yt=>e.change(zt=>zt.tokens.backgroundDim[_].saturation=yt)));let ht=v.tokens.backdrop?.overlay?.[_],Rt=v.tokens.themes[_];if(N(gt,`Over the photo (${_} theme)`,at([{value:"none",label:"Nothing"},{value:"color",label:"A color"},{value:"gradient",label:"A gradient"}],ht?ht.gradient?"gradient":"color":"none",yt=>e.change(zt=>{let we=zt.tokens.backdrop??={kind:"photo"},Se=we.overlay??={};if(yt==="none")delete Se[_];else{let Wt=Se[_]??{color:Rt.background,strength:.4};yt==="gradient"?Wt.gradient??={from:Rt.background,to:Rt.text,angle:180,shape:"linear",stops:[{color:Rt.background,at:0},{color:Rt.text,at:100}]}:delete Wt.gradient,Se[_]=Wt}Object.keys(Se).length||delete we.overlay},!0))),ht){let yt=(zt,we=!1)=>e.change(Se=>zt(Se.tokens.backdrop.overlay[_]),we);ht.gradient?pr(gt,ht.gradient,(zt,we)=>yt(Se=>zt(Se.gradient),we),U):N(gt,"Overlay color",Xo({label:"Overlay color",value:ht.color,palette:U,onInput:zt=>yt(we=>we.color=zt)})),N(gt,"How strongly it covers the photo",$t(0,1,.05,ht.strength,zt=>`${Math.round(zt*100)}%`,zt=>yt(we=>we.strength=zt)))}}}Pe==="gradient"&&pr(gt,v.tokens.backdrop.gradient[_],(b,w)=>e.change(I=>b(I.tokens.backdrop.gradient[_]),w),U);let An=v.tokens.panelOpacity[_];N(gt,"Cards",$t(0,1,.05,An.card,b=>`${Math.round(b*100)}% solid`,b=>e.change(w=>w.tokens.panelOpacity[_].card=b))),N(gt,"Large panels",$t(0,1,.05,An.panel,b=>`${Math.round(b*100)}% solid`,b=>e.change(w=>w.tokens.panelOpacity[_].panel=b))),gt.append(R("p",{class:"tune-note"},"Below 100% the background shows through. Readability tips under Colors update as you go."));let co=v.tokens.typography,Xe=f(x,"Fonts and sizes","Each area can also give single spots a font of their own.");N(Xe,"Headings",h(co.headingFont,!1,b=>e.change(w=>w.tokens.typography.headingFont=b))),N(Xe,"Body text",h(co.bodyFont,!1,b=>e.change(w=>w.tokens.typography.bodyFont=b))),N(Xe,"Labels and buttons",h(co.labelFont,!0,b=>e.change(w=>{b?w.tokens.typography.labelFont=b:delete w.tokens.typography.labelFont}))),N(Xe,"Text size",$t(13,20,.5,co.baseSizePx,b=>`${b}px`,b=>e.change(w=>w.tokens.typography.baseSizePx=b))),N(Xe,"Step between sizes",$t(1.1,1.4,.01,co.scaleRatio,b=>b.toFixed(2),b=>e.change(w=>w.tokens.typography.scaleRatio=b))),p=R("p",{class:"tune-warn-head",role:"status"}),Xe.append(p);let Co=v.tokens.shape,ce=f(x,"Shape and spacing","Each area can also shape the corners of its own boxes.");N(ce,"Corner roundness",$t(0,32,1,Co.radiusPx,b=>`${b}px`,b=>e.change(w=>w.tokens.shape.radiusPx=b))),N(ce,"Border width",$t(0,4,.5,Co.borderWidthPx,b=>`${b}px`,b=>e.change(w=>w.tokens.shape.borderWidthPx=b))),N(ce,"Shadows",at(["none","soft","strong"].map(b=>({value:b,label:fi(b)})),Co.shadow,b=>e.change(w=>w.tokens.shape.shadow=b))),N(ce,"Spacing",at([{value:"compact",label:"Compact"},{value:"cozy",label:"Cozy"},{value:"spacious",label:"Spacious"}],Co.density,b=>e.change(w=>w.tokens.shape.density=b)));let nn=v.tokens.ornament,So=f(x,"Ornaments","Each design is drawn from our own shape rules, never by AI. Each area picks where its ornaments show.");if(N(So,"Style",at(Ms.map(b=>({value:b,label:b==="deco"?"Art Deco":fi(b)})),nn.family,b=>e.change(w=>{w.tokens.ornament.family=b,b!=="none"&&w.tokens.ornament.amount<=0&&!w.tokens.ornament.places&&(w.tokens.ornament.amount=.3)},!0))),nn.family!=="none"){N(So,"Detail",$t(0,1,.05,nn.ornate??.5,I=>I<.34?"Plain":I<.67?"Medium":"Ornate",I=>e.change(j=>j.tokens.ornament.ornate=I)));let b=R("button",{type:"button",class:"pv-btn"},"Try another design");b.addEventListener("click",()=>e.change(I=>I.tokens.ornament.seed=(I.tokens.ornament.seed+1+Math.floor(Math.random()*997))%1e5));let w=R("div",{class:"tune-row"});w.append(b),So.append(w)}Xt(x,["headings","marks"],[],"Ornaments on every heading"),ze(x),Ti(x)}function ze(x){let v=Object.entries(e.fieldRoles?.()??{}).filter(([T])=>!T.startsWith("field_"));if(!v.length)return;let _=e.spec(),S=wp(),L=f(x,"Custom profile fields","Pick the field from your board that fills each spot. A spot set to Not on my board stays out of the skin. The preview shows sample answers, so it looks the same whatever number you pick."),$=(T,E)=>e.change(O=>{E?O.fields[T]=E:delete O.fields[T]},!0);if(S.length){let T=R("button",{type:"button",class:"pv-btn"},"Match my fields by name"),E=R("p",{class:"tune-note",role:"status"});T.addEventListener("click",()=>{let D=bp(Object.fromEntries(v),S);e.change(q=>{for(let[B]of v)delete q.fields[B];Object.assign(q.fields,D)},!0),E.textContent=`Matched ${Object.keys(D).length} of ${v.length} spots. Check each one below.`});let O=R("div",{class:"tune-row"});O.append(T),L.append(O,E)}else{let T=R("p",{class:"tune-note"}),E=R("a",{href:"/skin-builder/brief/"},"your brief");T.append("List your board's fields in ",E," to pick them by name. Or type each field's number from your Admin CP."),L.append(T)}for(let[T,E]of v){let O=_.fields[T],D;if(S.length){let B=[{value:"",label:"Not on my board"},...S.map(G=>({value:String(G.id),label:G.name?`Field ${G.id}: ${G.name}`:`Field ${G.id}`}))];O&&!S.some(G=>G.id===O)&&B.push({value:String(O),label:`Field ${O}`}),D=at(B,O?String(O):"",G=>$(T,G?Number(G):null))}else{let B=R("input",{type:"number",min:"1",max:"999",step:"1",inputmode:"numeric",placeholder:"Not on my board"});B.value=O?String(O):"",B.addEventListener("change",()=>{let G=Math.trunc(Number(B.value));$(T,B.value.trim()&&G>=1&&G<=999?G:null)}),D=B}let q=N(L,pi(E.label),D);E.label!==pi(E.label)&&(q.title=E.label)}let P=R("button",{type:"button",class:"pv-btn"},"Download field sheet");P.addEventListener("click",()=>{let T=e.spec(),E=yp(T.skinName,vp(e.fieldRoles?.()??{},T.fields)),O=R("a",{href:URL.createObjectURL(new Blob([E],{type:"text/html"})),download:`${T.skinName.replace(/[^\w -]+/g,"").trim()||"skin"} field sheet.html`});document.body.append(O),O.click(),O.remove(),setTimeout(()=>URL.revokeObjectURL(O.href),1e3)});let F=R("div",{class:"tune-row"});F.append(P),L.append(F)}function Ti(x){let v=e.spec().tokens.buttons??{},_=f(x,"Buttons","Each button can show its words, an emoji, or both. Paste or type any emoji. Emoji-only buttons keep their words for screen readers."),S=(L,$,P=!1)=>e.change(F=>{let T=F.tokens.buttons??={},E=T[L]??{show:"words"};$(E),E.show==="words"&&!E.words&&!E.emoji?delete T[L]:T[L]=E,Object.keys(T).length||delete F.tokens.buttons},P);for(let[L,$]of[["large","Topic and forum buttons"],["small","Post buttons"]]){_.append(R("p",{class:"tune-subhead"},$));for(let P of Gr.filter(F=>Ho[F].size===L)){let F=v[P],T=Ho[P].label;N(_,T,at(Object.keys(ys).map(O=>({value:O,label:ys[O]})),F?.show??"words",O=>S(P,D=>D.show=O,!0)));let E=F?.show??"words";if(E!=="emoji"){let O=R("input",{type:"text",maxlength:String(od),placeholder:T});O.value=F?.words??"",O.addEventListener("change",()=>{let D=O.value.trim().replace(/[<>]/g,"");O.value=D,S(P,q=>{D&&D!==T?q.words=D:delete q.words})}),N(_,"Words",O).classList.add("tune-sub")}if(E!=="words"){let O=R("p",{class:"tune-note"}),D=R("input",{type:"text",maxlength:"12",spellcheck:"false"});D.value=F?.emoji??"",D.addEventListener("change",()=>{let B=D.value.trim();if(B&&!Zr(B)){O.textContent="That won't work. Use one emoji or a few characters, with no spaces, quotes or brackets.";return}O.textContent=B?"":"Add an emoji. Until then the button shows its words.",S(P,G=>{B?G.emoji=B:delete G.emoji})}),F?.emoji||(O.textContent="Add an emoji. Until then the button shows its words.");let q=N(_,"Emoji",D);q.classList.add("tune-sub"),O.id=`${D.id}-note`,D.setAttribute("aria-describedby",O.id),q.after(O)}}}}function pu(x){let v=e.spec().tokens.menuIcons,_=f(x,"Menu icons","Icons for every menu and header link. Icons only keeps the words for screen readers, and the new messages count sits on the envelope.");if(N(_,"Menu links show",at([{value:"",label:"Words only (the layout's own)"},...Object.entries(Qc).map(([L,$])=>({value:L,label:$}))],v?.show??"",L=>e.change($=>{L?$.tokens.menuIcons={...$.tokens.menuIcons??{tile:"none"},show:L}:delete $.tokens.menuIcons},!0))),!v)return;N(_,"Tile",at(Object.entries(td).map(([L,$])=>({value:L,label:$})),v.tile,L=>e.change($=>$.tokens.menuIcons.tile=L)));let S=v.size??(v.show==="icons"?20:16);N(_,"Icon size",$t(vs[0],vs[1],1,S,L=>`${L} px`,L=>e.change($=>$.tokens.menuIcons.size=L)))}function uu(x){lt(x,["header","navigation"]),mt(x,["board","nav"]),pu(x),Lt(x,["header","navigation"]),Bt(x,"header"),Xt(x,["header"],[])}function hu(x){let v=e.spec().tokens.forumImages;lt(x,["index","boardStats"]),mt(x,["category","forum"],"forum titles on the Topic list too");let _=f(x,"Forum images","Admins paste an image into each forum's description.");N(_,"Style",at([{value:"auto",label:"The layout's own style"},{value:"none",label:"None"},{value:"thumbnail",label:"Thumbnail"},{value:"banner",label:"Banner"},{value:"tile",label:"Tile"}],v.style,L=>e.change($=>$.tokens.forumImages.style=L))),N(_,"Shape",at([{value:"auto",label:"Fit the style"},{value:"wide",label:"Wide"},{value:"landscape",label:"Landscape"},{value:"square",label:"Square"}],v.shape,L=>e.change($=>$.tokens.forumImages.shape=L))),!!e.parts.find(L=>L.id===e.spec().parts.index.part)?.slots?.row?.grid?_.append(R("p",{class:"tune-note"},"This forum layout places its image as a piece: drag the Forum image piece in the preview, or set its cells under Index.")):N(_,"Where it sits",at([{value:"auto",label:"The layout's own spot"},{value:"top",label:"Top"},{value:"left",label:"Left"},{value:"right",label:"Right"},{value:"alternate",label:"Left and right, taking turns"},{value:"center",label:"Center, under the description"},{value:"bottom",label:"Bottom"},{value:"behind",label:"Behind the words"}],v.place??"auto",L=>e.change($=>$.tokens.forumImages.place=L))),N(_,"Keep in view",at(["top","center","bottom"].map(L=>({value:L,label:fi(L)})),v.focus,L=>e.change($=>$.tokens.forumImages.focus=L))),Lt(x,["category","forum","stats"]),At(x,"small","Header and menu, Topic list, Posts"),Xt(x,[],["forums","stats"])}function mu(x){lt(x,["topicList"]),mt(x,["topic"]),Lt(x,["topic"]),Xt(x,[],["topics"])}function fu(x){lt(x,["postRow"]),mt(x,["postname","posttext"]),Lt(x,["post","miniprofile"]),At(x,"post"),Bt(x,"post"),Xt(x,["posts"],["posts"])}function gu(x){lt(x,["profile"]),mt(x,["profilename"]),Lt(x,["profile"]),At(x,"profile"),Bt(x,"profile"),Xt(x,[],["profile"])}function bu(x){lt(x,["memberList"]),mt(x,["membername"]),Lt(x,["member"]),At(x,"member"),Xt(x,[],["members"])}let Ri={skin:ae,header:uu,index:hu,topics:mu,posts:fu,profile:gu,members:bu};function on(){let x=t.scrollTop,v=window.scrollY;t.style.minHeight=`${t.offsetHeight}px`;let _=()=>{t.scrollTop=x,Math.abs(window.scrollY-v)>1&&window.scrollTo(window.scrollX,v)};requestAnimationFrame(()=>{_(),requestAnimationFrame(()=>{_(),t.style.minHeight=""})}),t.textContent="",d=null,p=null,u=null;let S=R("div",{class:"tune-head"});S.append(R("h2",{},"Fine-tune")),t.append(S),t.append(vu());let L=e.picked?.();if(L&&L.address!==i){i=L.address;let $=(L.piece??L.address).split(/[.@/]/)[0],P=$p[$];P&&P!==r&&(r=P,s.add(P))}if(L||(i=""),L&&k(t,L),c.matches&&t.append(R("p",{class:"tune-note tune-phone"},"On a phone you can change colors, fonts, sizes, pictures, words and other looks. Layouts, pieces and moving things need a tablet or computer. Your layout stays as it is.")),l.matches){let $=Et("wa-tab-group",{class:"tune-tabs",active:r,"aria-label":"Areas of the skin"}),P=R("div");for(let[F,T]of Object.entries(Jo)){$.append(Et("wa-tab",{slot:"nav",panel:F},T));let E=Et("wa-tab-panel",{name:F});F===r&&(P=R("div",{class:"tune-area",id:"tune-area","data-area":F}),E.append(P)),$.append(E)}$.addEventListener("wa-tab-show",F=>{let T=F.detail?.name;!T||T===r||!(T in Jo)||(r=T,_i(T),setTimeout(()=>{on(),t.querySelector(`wa-tab[panel="${T}"]`)?.focus()}))}),t.append($),Ri[r](P),a.add(r)}else for(let[$,P]of Object.entries(Jo)){let F=dr("tune-area-fold",P,s.has($),O=>{O?(s.add($),_i($)):s.delete($)});F.setAttribute("appearance","outlined");let T=R("div",{class:"tune-area","data-area":$});F.append(T),t.append(F);let E=r;r=$,Ri[$](T),a.add($),r=E}X()}let $n=[],lo="",wu={colour:"color",radius:"corner",rounded:"corner",round:"corner",typeface:"font",bold:"weight",padding:"room",margin:"room",avatar:"picture",portrait:"picture",photo:"picture",nav:"menu",navigation:"menu",divider:"ornament",toggle:"switch"};function ra(x){for(let v=x.previousElementSibling;v;v=v.previousElementSibling)if(v.classList.contains("tune-sub-head"))return`${v.textContent}: ${x.dataset.find}`.trim();return(x.dataset.find??"").trim()}function ia(){let x={open:new Set(n),area:r,warnBox:d,floorBox:p},v=[];for(let _ of Object.keys(Jo)){let S=R("div");r=_;try{Ri[_](S)}catch{continue}for(let L of S.querySelectorAll("wa-details.tune-group")){let $=L.getAttribute("summary")??"";v.push({area:_,group:$,label:""});for(let P of L.querySelectorAll(".tune-row[data-find]")){let F=ra(P);F&&!v.some(T=>T.area===_&&T.group===$&&T.label===F)&&v.push({area:_,group:$,label:F})}}}n.clear();for(let _ of x.open)n.add(_);r=x.area,d=x.warnBox,p=x.floorBox,$n=v}function sa(x){let v=x.toLowerCase().split(/\s+/).filter(Boolean).map(S=>wu[S]??S);if(!v.length)return[];let _=$n.map(S=>{let L=`${S.label} ${S.group} ${Jo[S.area]}`.toLowerCase();if(!v.every(P=>L.includes(P)))return null;let $=(S.label||S.group).toLowerCase();return{f:S,score:v.every(P=>$.includes(P))?S.label?1:0:2}}).filter(S=>!!S);return _.sort((S,L)=>S.score-L.score),_.slice(0,12).map(S=>S.f)}function aa(x){r=x.area,s.add(x.area),n.add(`${x.area}:${x.group}`),lo="",_i(x.area),on(),setTimeout(()=>{let v=[...t.querySelectorAll(`.tune-area[data-area="${x.area}"] wa-details.tune-group`)].find(S=>S.getAttribute("summary")===x.group);if(!v)return;v.open=!0;let _=x.label&&[...v.querySelectorAll(".tune-row[data-find]")].find(S=>ra(S)===x.label)||v;_.scrollIntoView({block:"center",behavior:document.body.classList.contains("pv-calm")?"auto":"smooth"}),_.classList.add("tune-found"),setTimeout(()=>_.classList.remove("tune-found"),2400),_.querySelector("input, select, wa-select, wa-slider, wa-switch, button")?.focus({preventScroll:!0})},80)}function vu(){let x=R("div",{class:"tune-search",role:"search"}),v=R("input",{type:"search",placeholder:"Find a setting: font, corners, buttons\u2026","aria-label":"Find a setting",autocomplete:"off","aria-controls":"tune-search-results"});v.value=lo;let _=R("div",{class:"tune-search-results",id:"tune-search-results",role:"group","aria-label":"Settings found"}),S=()=>{if(_.textContent="",!lo.trim())return;let L=sa(lo);if(!L.length){_.append(R("p",{class:"tune-note"},"No setting by that name. Try another word, like color, font or corners."));return}for(let $ of L){let P=R("button",{type:"button",class:"tune-search-hit"});P.append(R("span",{class:"tune-search-name"},$.label||$.group),R("span",{class:"tune-search-where"},$.label?`${Jo[$.area]} \u203A ${$.group}`:Jo[$.area])),P.addEventListener("click",()=>aa($)),P.addEventListener("keydown",F=>{let T=[..._.querySelectorAll(".tune-search-hit")],E=T.indexOf(P);if(F.key==="ArrowDown")(T[E+1]??T[0])?.focus();else if(F.key==="ArrowUp")(E===0?v:T[E-1])?.focus();else if(F.key==="Escape")v.focus();else return;F.preventDefault()}),_.append(P)}};return v.addEventListener("focus",()=>{$n=[],setTimeout(()=>{$n.length||ia(),S()})}),v.addEventListener("input",()=>{lo=v.value,$n.length||ia(),S()}),v.addEventListener("keydown",L=>{if(L.key==="Enter"){let $=sa(lo)[0];$&&aa($),L.preventDefault()}else L.key==="ArrowDown"?(_.querySelector(".tune-search-hit")?.focus(),L.preventDefault()):L.key==="Escape"&&lo&&(lo="",v.value="",S(),L.preventDefault())}),x.append(v,_),x}function _i(x){let v=wf[x];v&&e.showPage?.(v)}return{refresh:X,redraw:on}}var Sf="<svg xmlns='http://www.w3.org/2000/svg' width='260' height='160'><text x='10' y='90' transform='rotate(-24 130 80)' font-family='sans-serif' font-size='18' fill='rgba(128,128,128,0.16)'>MuseWith preview</text></svg>",Lf=`<style>
html::after{content:"";position:fixed;inset:0;z-index:2147483647;pointer-events:none;background-image:url("data:image/svg+xml,${encodeURIComponent(Sf)}");}
body{-webkit-user-select:none;user-select:none;}
html[data-mw-dragging],html[data-mw-dragging] *{cursor:grabbing!important;}
</style>`,Ef=t=>t.replace(/<\/(script)/gi,"<\\/$1").replace(/<!--/g,"<\\!--");function _p(t,e,o){let n=`<script>window.__MW=${JSON.stringify(e).replace(/</g,"\\u003c")}<\/script><script>${Ef(o)}<\/script>`;return t.replace("</head>",()=>`${Lf}</head>`).replace(/<\/body>(?![\s\S]*<\/body>)/,()=>`${n}</body>`)}var gi=2,be={nudges:"Small nudges on pieces were removed. Pieces now line up on a grid instead.",order:"Element order inside pieces was reset. Move whole pieces instead.",elementNudges:"Small nudges on elements were removed.",positions:"Moved boxes went back to their layout's own place.",dropped:"Some pieces no longer fit their spot and were taken out.",retired:"A retired option was turned into its piece."},Qo=class extends Error{},se=t=>!!t&&typeof t=="object"&&!Array.isArray(t),$f=(t,e)=>JSON.stringify(t)===JSON.stringify(e),Op=t=>no.includes(t),Pp=t=>Me.includes(t)?t:void 0;function Ip(t,e){if(!se(t))throw new Qo("This is not a saved skin.");let o=t.specVersion??1;if(o!==1&&o!==2)throw typeof o=="number"&&o>gi?new Qo(`This skin was saved by a newer MuseWith (version ${o}). Reload the page and try again.`):new Qo(`Unknown skin version: ${String(o)}`);let n=structuredClone(t),r=new Set;if(o===2)return Of(n,e,r),{spec:n,notes:[...r]};let i=se(n.parts)?n.parts:{},s={},a=e.migrations.filter(d=>d.version<=gi);for(let d of Pt){let u=i[d];if(!se(u))continue;let p=e.parts[u.part];for(let g of a)Mf(u,g.slotRenames[u.part]??{},g.oldDefaults[u.part]??{},p,r);s[d]=Tf(u,p,r)}for(let d of he(s,e).values()){let u=0;for(let p of d){let g=s[p.section]?.slots?.[p.slot];if(g)for(let f of[...g.pieces,...g.held??[]])Mt(f.entry)||(f.id=`c${++u}`)}}for(let d of a){for(let u of Pt){let p=s[u];if(p){for(let[g,f]of Object.entries(d.retired[p.part]??{}))if(g in p.modifiers){if(p.modifiers[g]===!1){let h=e.parts[p.part];for(let[M,C]of Object.entries(h?.slots??{})){let z=p.slots?.[M]??ro(C);if(!z.pieces.some(A=>A.id===f)&&!z.held?.some(A=>A.id===f))continue;let k={...z,pieces:z.pieces.filter(A=>A.id!==f)};z.held&&(k.held=z.held.filter(A=>A.id!==f)),Vs(p,M,C,k)}r.add(be.retired)}delete p.modifiers[g]}}}Fp(n,d.addressRenames)}for(let d of he(s,e).values()){let u=new Map;for(let g of d)for(let f of g.def.default)u.set(f,(u.get(f)??0)+1);let p=new Map;for(let g of d){let f=s[g.section],h=k=>{if(!Mt(k.entry))return!0;let A=(p.get(k.id)??0)+1;return p.set(k.id,A),A<=Math.max(1,u.get(k.id)??0)?!0:(r.add(be.dropped),!1)},M=g.arrangement,C=M.pieces.filter(h),z=M.held?.filter(h);(C.length!==M.pieces.length||z?.length!==M.held?.length)&&Vs(f,g.slot,g.def,{...M,pieces:C,...z?{held:z}:{}})}}for(let d of Pt)s[d]&&(i[d]=s[d]);let l=n.moves;if(se(l))for(let d of Object.values(l))se(d)&&Array.isArray(d.order)&&r.add(be.order),se(d)&&Array.isArray(d.nudge)&&(d.nudge[0]||d.nudge[1])&&r.add(be.elementNudges);delete n.moves;let c=n.tokens;if(se(c)&&"positions"in c){let d=c.positions;se(d)&&Object.keys(d).length&&r.add(be.positions),delete c.positions}return n.specVersion=gi,n.libraryVersion=e.version,{spec:Af(n),notes:[...r]}}function Af(t){let{specVersion:e,libraryVersion:o,...n}=t;return{specVersion:e,libraryVersion:o,...n}}function Mf(t,e,o,n,r){let i=new Map;for(let[s,a]of Object.entries(e))i.set(a,[...i.get(a)??[],s]);for(let[s,a]of i)if(a.filter(c=>t.slots?.[c]||t.layout?.[c]||t.grid?.[c]||t.pieces?.[c]).length){if(a.some(c=>t.slots?.[c])){let c=[...t.slots?.[s]??[]],d=u=>{if(Mt(u)&&c.includes(u))return r.add(be.dropped);c.push(u)};for(let u of a)for(let p of t.slots?.[u]??o[u]??[])d(p);if(!t.slots?.[s]){let u=new Set(a.flatMap(p=>o[p]??[]));(n?.slots[s]?.default??[]).forEach((p,g)=>{!u.has(p)&&!c.includes(p)&&c.splice(Math.min(g,c.length),0,p)})}(t.slots??={})[s]=c.slice(0,re)}for(let c of a)t.pieces?.[c]&&(t.pieces[s]={...t.pieces[c],...t.pieces[s]??{}}),t.layout?.[c]?.nudge&&Object.keys(t.layout[c].nudge).length&&r.add(be.nudges),delete t.slots?.[c],delete t.layout?.[c],delete t.grid?.[c],delete t.pieces?.[c]}}function Tf(t,e,o){let n={part:t.part,modifiers:{...se(t.modifiers)?t.modifiers:{}}},r=new Set([...Object.keys(t.slots??{}),...Object.keys(t.layout??{}),...Object.keys(t.grid??{}),...Object.keys(t.pieces??{})]);for(let i of r){let s=e?.slots[i];if(!s){(t.slots?.[i]?.length||t.grid?.[i]?.held?.length)&&o.add(be.dropped);continue}Vs(n,i,s,Rf(s,t.slots?.[i],t.layout?.[i],t.grid?.[i],t.pieces?.[i],o))}return n}function Vs(t,e,o,n){if($f(n,ro(o))){delete t.slots?.[e],t.slots&&!Object.keys(t.slots).length&&delete t.slots;return}(t.slots??={})[e]=n}function Rf(t,e,o,n,r,i){let s=[],a=new Set;(e??t.default).forEach((h,M)=>{let C=te(h);if(!(t.kinds.includes(C)&&(Mt(h)?!Op(C)&&!a.has(C):Op(C))))return i.add(be.dropped);Mt(h)&&a.add(C),s.push({piece:zp({id:Mt(h)?C:"c0",entry:structuredClone(h)},r),index:M})}),o?.nudge&&Object.values(o.nudge).some(h=>Array.isArray(h)&&(h[0]||h[1]))&&i.add(be.nudges);let c=s.slice(0,re),d=(n?.held??[]).map(h=>h.entry).filter(h=>{let M=h!==void 0&&t.kinds.includes(te(h))&&(!Mt(h)||!a.has(h));return M?Mt(h)&&a.add(h):i.add(be.dropped),M}).map(h=>zp({id:Mt(h)?h:"c0",entry:structuredClone(h)},r)).slice(0,Math.max(0,re-c.length)),u=t.grid??(n?Wo:void 0);if(u){let h={...Uo(u)};return n&&(n.cols&&(h.cols=n.cols),n.rows&&(h.rows=n.rows),n.gapX!==void 0&&(h.gapX=n.gapX),n.gapY!==void 0&&(h.gapY=n.gapY),n.rowMin!==void 0&&(h.rowMin=n.rowMin)),{pieces:Ln(c.map(C=>C.piece),h.cols,u.place,(C,z)=>n?.cells?.[c[z].index]),grid:h,...d.length?{held:d}:{}}}d.length&&i.add(be.dropped);let p=_f(c,o);if(p.every(h=>h.items.length===1&&!h.align))return{pieces:c.map(h=>h.piece)};let g=[],f=0;for(let h of p)for(let M=0;M<h.items.length;M+=12){let C=h.items.slice(M,M+12);f+=1;let z=C.length,k=Math.floor(12/z),A=1;C.forEach((X,tt)=>{let J=tt===z-1?13-A:k,H={c:A,w:J,r:f,h:1},U=h.align==="between"?tt===0?"start":tt===z-1?"end":"center":Pp(h.align);U&&(H.x=U),g.push({...X,cell:H}),A+=J})}return{pieces:g,grid:Uo(Wo)}}function zp(t,e){let o=Mt(t.entry)?e?.[t.entry]:void 0;return o&&(o.hide?.length||o.labels&&Object.keys(o.labels).length)&&(t.settings=structuredClone(o)),t}function _f(t,e){let o=[],n=0;return t.forEach(({piece:r,index:i},s)=>{let a=e?.row?.[i];for(s>0&&(a===void 0||a>n)&&(n+=1);o.length<=n;)o.push({items:[]});o[n].items.push(r)}),o.forEach((r,i)=>{let s=e?.align?.[String(i)];(s==="between"||Pp(s))&&(r.align=s)}),o.filter(r=>r.items.length)}function Fp(t,e){let o=t.tokens;if(!se(o)||!se(o.elements)||!Object.keys(e).length)return;let n=o.elements;o.elements=Object.fromEntries(Object.entries(n).map(([r,i])=>[e[r]??r,i]))}function Of(t,e,o){let n=typeof t.libraryVersion=="number"?t.libraryVersion:gi,r=e.migrations.filter(s=>s.version>n);if(!r.length)return;let i=se(t.parts)?t.parts:{};for(let s of r){for(let a of Object.values(i))if(se(a)){for(let[l,c]of Object.entries(s.slotRenames[a.part]??{})){let d=a.slots?.[l];if(d)if(delete a.slots[l],a.slots[c]){let u=a.slots[c],p=new Set(Ge([{arrangement:u}]).map(f=>f.id)),g=[...d.pieces,...d.held??[]].filter(f=>!p.has(f.id)).map(({cell:f,...h})=>h);g.length<d.pieces.length+(d.held?.length??0)&&o.add(be.dropped),u.grid?u.held=[...u.held??[],...g].slice(0,re):u.pieces=[...u.pieces,...g].slice(0,re)}else a.slots[c]=d}for(let[l,c]of Object.entries(s.retired[a.part]??{}))if(!(!se(a.modifiers)||!(l in a.modifiers))){if(a.modifiers[l]===!1)for(let d of Object.values(a.slots??{}))d.pieces=d.pieces.filter(u=>u.id!==c),d.held&&(d.held=d.held.filter(u=>u.id!==c));delete a.modifiers[l]}}Fp(t,s.addressRenames)}t.libraryVersion=e.version}var bi=class{past=[];future=[];lastKey=null;lastAt=0;record(e,o,n=Date.now()){o!==void 0&&o===this.lastKey&&n-this.lastAt<700&&this.past.length>0||(this.past.push(JSON.stringify(e)),this.past.length>60&&this.past.shift()),this.future=[],this.lastKey=o??null,this.lastAt=n}undo(e){let o=this.past.pop();return o===void 0?null:(this.future.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}redo(e){let o=this.future.pop();return o===void 0?null:(this.past.push(JSON.stringify(e)),this.lastKey=null,JSON.parse(o))}canUndo(){return this.past.length>0}canRedo(){return this.future.length>0}clear(){this.past=[],this.future=[],this.lastKey=null}};var wi=class{constructor(e,o,n=()=>{}){this.lib=e;this.onChange=n;this.current=structuredClone(o)}lib;onChange;current;history=new bi;spec(){return this.current}dispatch(e){let o=fp(this.current,e,this.lib);return o.ok&&(this.history.record(this.current),this.current=o.spec,this.onChange(this.current,"edit")),o}look(e,o){let n=JSON.stringify(this.current);o(this.current),JSON.stringify(this.current)!==n&&(this.history.record(JSON.parse(n),e),this.onChange(this.current,"look"))}load(e,o=!1){o?this.history.clear():this.history.record(this.current),this.current=structuredClone(e),this.onChange(this.current,"load")}undo(){let e=this.history.undo(this.current);e&&(this.current=e,this.onChange(this.current,"undo"))}redo(){let e=this.history.redo(this.current);e&&(this.current=e,this.onChange(this.current,"redo"))}canUndo(){return this.history.canUndo()}canRedo(){return this.history.canRedo()}};var zf=["index","forum","topic","profile","members"],yi=class extends Error{},_e=()=>{throw new yi},xo=t=>t&&typeof t=="object"&&!Array.isArray(t)?t:_e(),io=(t,e,o)=>typeof t=="number"&&Number.isInteger(t)&&t>=e&&t<=o?t:_e(),Ws=t=>typeof t=="number"&&Number.isFinite(t)?t:_e(),js=t=>typeof t=="boolean"?t:_e(),Re=(t,e,o)=>typeof t=="string"&&t.length<=e&&(!o||o.test(t))?t:_e(),ur=(t,e)=>e.includes(t)?t:_e();function Us(t){let e=xo(t);return{section:ur(e.section,Pt),slot:Re(e.slot,40,/^[\w-]+$/)}}function vi(t){let e=xo(t),o=Re(e.id,40);return!Rs.test(o)&&!_s.test(o)&&_e(),{...Us(e),id:o}}function Pf(t){let e=xo(t),o={c:io(e.c,1,vo),w:io(e.w,1,vo),r:io(e.r,1,Qt),h:io(e.h,1,Qt)};return e.x!==void 0&&(o.x=ur(e.x,Me)),e.y!==void 0&&(o.y=ur(e.y,Me)),o}function Dp(t){let e=xo(t);return e.kind==="insert"?{kind:"insert",slot:Us(e.slot),index:io(e.index,0,re)}:e.kind==="cell"?{kind:"cell",slot:Us(e.slot),cell:Pf(e.cell)}:_e()}function If(t){let e=xo(t),o={a:Re(e.a,200,ud),tag:Re(e.tag,20,/^[a-z][a-z0-9-]*$/)};if(e.text!==void 0&&(o.text=Re(e.text,200)),e.fg!==void 0&&(o.fg=Re(e.fg,80)),e.bg!==void 0&&((!Array.isArray(e.bg)||e.bg.length>40)&&_e(),o.bg=e.bg.map(n=>Re(n,200))),e.theme!==void 0&&(o.theme=ur(e.theme,["light","dark"])),e.now!==void 0){let n=xo(e.now);Object.keys(n).length>30&&_e(),o.now=Object.fromEntries(Object.entries(n).map(([r,i])=>[Re(r,30,/^\w+$/),typeof i=="number"?Ws(i):Re(i,80)]))}return o}function Bp(t){try{let e=xo(t),o=io(e.gen,0,Number.MAX_SAFE_INTEGER);switch(e.t){case"ready":return{t:"ready",gen:o};case"drop":return{t:"drop",gen:o,piece:vi(e.piece),target:Dp(e.target)};case"add":return{t:"add",gen:o,target:e.target===null?null:Dp(e.target)};case"resize":return{t:"resize",gen:o,piece:vi(e.piece),w:io(e.w,1,vo),h:io(e.h,1,Qt)};case"remove":return{t:"remove",gen:o,piece:vi(e.piece)};case"pick":{if(!Array.isArray(e.chain)||!e.chain.length||e.chain.length>13)return _e();let n={t:"pick",gen:o,chain:e.chain.map(If)};return e.piece!==void 0&&e.piece!==null&&(n.piece=vi(e.piece)),n}case"scroll":{let n=xo(e.anchor);return{t:"scroll",gen:o,anchor:{value:n.value===null?null:Re(n.value,200),offset:Ws(n.offset),top:Ws(n.top)}}}case"key":return{t:"key",gen:o,key:Re(e.key,20),ctrl:js(e.ctrl),meta:js(e.meta),shift:js(e.shift)};case"found":return{t:"found",gen:o,count:io(e.count,0,1e6)};case"go":return{t:"go",gen:o,page:ur(e.page,zf)};default:return null}}catch(e){if(e instanceof yi)return null;throw e}}var Ff=4e3,xi=class{constructor(e,o,n,r=()=>{}){this.onMessage=n;this.onShow=r;let i=o.cloneNode(!1);i.id=`${o.id}-b`,o.after(i),this.frames=[o,i],e.style.position="relative";for(let s of this.frames)Object.assign(s.style,{position:"absolute",top:"0",left:"0"});this.hide(i),addEventListener("message",s=>this.receive(s))}onMessage;onShow;frames;front=0;shown=-1;pending=-1;timer;all(){return[...this.frames]}shownFrame(){return this.frames[this.front]}get gen(){return this.shown}show(e,o){this.pending=o;let n=this.frames[1-this.front];n.srcdoc=e,clearTimeout(this.timer),this.timer=setTimeout(()=>this.swap(o),Ff)}toFrame(e,o){let n=this.shownFrame(),r=n.getBoundingClientRect(),i=n.offsetWidth?r.width/n.offsetWidth:1;return{x:(e-r.left)/i,y:(o-r.top)/i}}post(e){this.shown<0||this.shownFrame().contentWindow?.postMessage({...e,gen:this.shown},"*")}hide(e){e.style.visibility="hidden",e.style.pointerEvents="none",e.setAttribute("aria-hidden","true"),e.tabIndex=-1}swap(e){if(e!==this.pending)return;clearTimeout(this.timer);let o=this.frames[this.front];this.front=1-this.front;let n=this.frames[this.front];this.shown=e,this.pending=-1,n.style.visibility="",n.style.pointerEvents="",n.removeAttribute("aria-hidden"),n.removeAttribute("tabindex"),this.hide(o),this.onShow()}receive(e){let o=this.frames.findIndex(r=>r.contentWindow===e.source);if(o<0)return;let n=Bp(e.data);if(n){if(n.t==="ready"){o!==this.front&&n.gen===this.pending&&this.swap(n.gen);return}o===this.front&&n.gen===this.shown&&this.onMessage(n)}}};var Df={index:["header","navigation","index","boardStats"],forum:["header","navigation","topicList"],topic:["header","navigation","postRow"],profile:["header","navigation","profile"],members:["header","navigation","memberList"]},Bf={link:"Your own link",fact:"Your own fact",text:"Your own words"},Gt=(t,e={},...o)=>{let n=document.createElement(t);for(let[r,i]of Object.entries(e))n.setAttribute(r,i);return n.append(...o),n},ki=class{constructor(e,o,n){this.button=e;this.box=o;this.host=n;e.addEventListener("click",()=>this.toggle(!this.open))}button;box;host;open=!1;form=null;made=new Map;toggle(e){this.open=e,this.draw()}draw(){let{button:e,box:o}=this;if(o.hidden=!this.open,e.setAttribute("aria-pressed",String(this.open)),e.textContent=this.open?"Close pieces":"Add pieces",!this.open)return;o.replaceChildren();let n=Gt("button",{type:"button",class:"pv-btn tune-small pv-drawer-close","aria-label":"Close the pieces drawer"},"Close");if(n.addEventListener("click",()=>{this.toggle(!1),e.focus()}),o.append(n),this.host.phone()){o.append(Gt("p",{class:"small pv-drawer-note"},"Switch to Desktop or Tablet to add pieces. Phones get the look settings."));return}o.append(Gt("p",{class:"small pv-drawer-note"},"Drag a piece onto the page. A pink bar or box shows where it lands. Let go anywhere else to stop."));let r=this.host.spec(),i=this.host.lib(),s=new Set(Df[this.host.page()]),a=[];for(let[l,c]of he(r.parts,i)){let d=c.filter(h=>s.has(h.section));if(!d.length)continue;let u=d[0].section,p=Gt("div",{class:"pv-drawer-group"},Gt("h3",{},this.host.componentName(l,u)));for(let h of d)for(let M of h.arrangement.held??[]){let C=this.chip(`\u21A9 ${ge(M)}`,"pv-chip pv-chip-back"),z={section:h.section,slot:h.slot,id:M.id};this.drag(C,()=>({entry:null,kind:te(M.entry),own:Mt(M.entry),piece:z})),p.append(C)}let g=new Set(Ge(c).filter(h=>Mt(h.entry)).map(h=>te(h.entry))),f=[...new Set(d.flatMap(h=>h.def.kinds))];for(let h of f){if(no.includes(h)||g.has(h))continue;let M=this.chip(Ue[h]??h,"pv-chip");this.drag(M,()=>({entry:h,kind:h,own:!0})),p.append(M)}for(let h of no){if(!f.includes(h))continue;let M=this.made.get(`${l}:${h}`);if(M){let z=this.chip(`${ge({entry:M})}`,"pv-chip pv-chip-own");this.drag(z,()=>({entry:M,kind:h,own:!1})),p.append(z)}let C=Gt("button",{type:"button",class:"pv-chip pv-chip-own","aria-expanded":String(this.form?.key===l&&this.form.kind===h)},`${Bf[h]}\u2026`);C.addEventListener("click",()=>{this.form=this.form?.key===l&&this.form.kind===h?null:{key:l,kind:h},this.draw()}),p.append(C),this.form?.key===l&&this.form.kind===h&&p.append(this.ownForm(l,h))}p.children.length>1&&a.push(p)}a.length||o.append(Gt("p",{class:"small"},"Every piece on this page is in place.")),o.append(...a)}chip(e,o){return Gt("button",{type:"button",class:o},e)}ownForm(e,o){let n=Gt("form",{class:"pv-drawer-form"}),r=Gt("p",{class:"tune-note tune-slot-error",role:"alert"}),i=(a,l)=>{let c=Gt("input",l);return n.append(Gt("label",{class:"tune-row"},a,c)),c},s;if(o==="link"){let a=i("Words",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Address",{type:"text",name:"href",placeholder:"https://\u2026 or index.php?\u2026",required:""});s=()=>qe(a.value.trim())?yn(l.value.trim())?{kind:"link",label:a.value.trim(),href:l.value.trim()}:"Start the address with https://, /, index.php or ?, with no spaces or quotes.":"Type 1 to 40 characters, with no < or >."}else if(o==="fact"){let a=i("Words beside it",{type:"text",maxlength:"40",name:"label",required:""}),l=i("Custom field number",{type:"number",min:"1",step:"1",name:"field",required:""});s=()=>qe(a.value.trim())?Number.isInteger(Number(l.value))&&Number(l.value)>0?{kind:"fact",label:a.value.trim(),field:Number(l.value)}:"Type the field's number from your Admin CP.":"Type 1 to 40 characters, with no < or >."}else{let a=Gt("textarea",{name:"text",maxlength:String(Kr),rows:"3",required:""});n.append(Gt("label",{class:"tune-row"},"Your words",a)),s=()=>xn(a.value.trim())?{kind:"text",text:a.value.trim()}:`Type up to ${Kr} characters, with no < or >.`}return n.append(Gt("button",{type:"submit",class:"pv-btn"},"Make the piece"),r),n.addEventListener("submit",a=>{a.preventDefault();let l=s();if(typeof l=="string")return void(r.textContent=l);this.made.set(`${e}:${o}`,l),this.form=null,this.draw()}),n}drag(e,o){e.style.touchAction="none",e.addEventListener("pointerdown",n=>{if(n.button!==0)return;let r=n.pointerId,i=n.clientX,s=n.clientY,a=null;try{e.setPointerCapture(r)}catch{}let l=this.host.stage(),c=l.shownFrame().parentElement,d=(C,z)=>{let k=c.getBoundingClientRect();return C<k.left||C>k.right||z<k.top||z>k.bottom?{x:-1e5,y:-1e5}:l.toFrame(C,z)},u=C=>{if(C.pointerId===r){if(!a){if(Math.hypot(C.clientX-i,C.clientY-s)<4)return;let z=o();this.host.arm(z.entry),l.post({t:"armAdd",kind:z.kind,own:z.own,...z.piece?{piece:z.piece}:{}}),a=Gt("div",{class:"pv-ghost"},e.textContent??""),document.body.append(a)}a.style.left=`${C.clientX}px`,a.style.top=`${C.clientY}px`,l.post({t:"pointer",phase:"move",...d(C.clientX,C.clientY)})}},p=C=>{e.removeEventListener("pointermove",u),e.removeEventListener("pointerup",g),e.removeEventListener("pointercancel",f),removeEventListener("keydown",h,!0),removeEventListener("blur",M),a&&(a.remove(),C?l.post({t:"pointer",phase:"up",...d(C.clientX,C.clientY)}):(this.host.arm(null),l.post({t:"pointer",phase:"cancel",x:0,y:0})))},g=C=>C.pointerId===r&&p(C),f=C=>C.pointerId===r&&p(null),h=C=>{C.key==="Escape"&&a&&(C.preventDefault(),C.stopImmediatePropagation(),p(null))},M=()=>p(null);e.addEventListener("pointermove",u),e.addEventListener("pointerup",g),e.addEventListener("pointercancel",f),addEventListener("keydown",h,!0),addEventListener("blur",M)})}};async function hr(t,e={}){let o=await fetch(t,{credentials:"same-origin",...e,headers:{"content-type":"application/json",...e.headers??{}}}),n=await o.json().catch(()=>({}));if(!o.ok)throw new Error(n.error||"Something went wrong. Please try again.");return n}async function Np(){try{return!!(await hr("/api/me")).user}catch{return!1}}var Hp=()=>hr("/api/skins"),Vp=t=>hr(`/api/skins/${encodeURIComponent(t)}`),jp=(t,e,o)=>hr("/api/skins",{method:"POST",body:JSON.stringify({...o?{id:o}:{},name:t,spec:Up(e)})}),Wp=t=>hr(`/api/skins/${encodeURIComponent(t)}`,{method:"DELETE"});function qs(t){return!!t.images.background?.startsWith("blob:")}function Up(t){if(!qs(t))return t;let e=structuredClone(t);return delete e.images.background,e}var Gs="musewith-preview-draft";function qp(){try{let t=JSON.parse(localStorage.getItem(Gs)??"null");return t&&typeof t.base=="string"&&t.spec&&typeof t.spec=="object"?t:null}catch{return null}}function Gp(t){try{localStorage.setItem(Gs,JSON.stringify({...t,spec:Up(t.spec)}))}catch{}}function Ci(){try{localStorage.removeItem(Gs)}catch{}}var $i=matchMedia(Hs),Nf="/skin-builder/preview/pack/",Zs=new Map;function tn(t){return Zs.has(t)||Zs.set(t,fetch(Nf+t).then(e=>{if(!e.ok)throw new Error(`Could not load ${t}`);return e.json()})),Zs.get(t)}var V={spec:"",page:"index",theme:"light",viewer:"member",width:matchMedia("(max-width: 699px)").matches?"phone":"desktop",zoom:!1,scroll:null,picked:null},Ks=new Map,en,En=[];function Hf(t){let e={"m-2":"m-4","g-2":"g-4","acp-0":"acp-1","mcp-0":"mcp-1","group-2":"group-4"};return t=t.replace(/(<span\b[^>]*\bclass="[\w-]*username\b[^"]*"[^>]*>)\s*(<\/span>)/g,"$1Member Name$2"),t.replace(/\bclass=(["'])([^"']*)\1/g,(o,n,r)=>`class=${n}${r.split(/(\s+)/).map(i=>e[i]??i).join("")}${n}`)}var et=t=>document.getElementById(t);function Oe(){let t=Ks.get(V.spec);if(!t){let e=(En.find(o=>o.id===V.spec)??En[0]).spec;Ks.set(V.spec,t=new wi(en,e,Vf))}return t}var ko=()=>Oe().spec();function Vf(t,e){e!=="load"&&Js(),na(),e!=="look"&&(e!=="edit"&&(V.picked=null),Mi?.(),ao())}function Ys(t,e=[]){try{let o=Ip(t,en),n=[...new Set([...e,...o.notes])];return n.length&&Zt(n.join(" ")),o.spec}catch(o){return Zt(o instanceof Qo?o.message:"This skin couldn't be opened."),null}}var so,Li=null,oa=null,ru=()=>!1,Zp=t=>`${t.section}/${t.slot}/${t.id}`;function jf(t){switch(t.t){case"scroll":V.scroll=t.anchor;return;case"pick":V.picked=Zf(t.chain,t.piece?Zp(t.piece):void 0),iu?.();return;case"drop":Si({t:"drop",piece:t.piece,target:t.target});return;case"add":Li&&t.target&&Si({t:"add",entry:Li,target:t.target}),Li=null;return;case"resize":Si({t:"resize",piece:t.piece,w:t.w,h:t.h});return;case"remove":V.picked?.piece?.startsWith(Zp(t.piece))&&(V.picked=null),Si({t:"remove",piece:t.piece});return;case"key":t.key==="Escape"?V.picked&&(V.picked=null,so.post({t:"select",address:null}),Mi?.()):ru({key:t.key,ctrlKey:t.ctrl,metaKey:t.meta,shiftKey:t.shift});return;case"found":{if(!Ze)return;let e=t.count===0?Ze.pages.shift():void 0;e?(V.page=e,V.scroll=null,ao()):Ze=null;return}case"go":V.page=t.page,V.scroll=null,ao();return}}function Si(t){Ze=null;let e=Oe().dispatch(t);e.ok?e.notes.length&&(Zt(e.notes.join(". ")+"."),e.notes.some(o=>o.endsWith("went to Waiting"))&&oa?.toggle(!0)):Zt(e.reason)}var ft={id:"",spec:null,list:[],max:25,member:!1},Zt=t=>et("pv-save-status").textContent=t;function na(){let t=Ks.get(V.spec);et("pv-undo").disabled=!t?.canUndo(),et("pv-redo").disabled=!t?.canRedo()}var Xp;function Js(){clearTimeout(Xp),Xp=setTimeout(()=>Gp({base:V.spec,...ft.id?{savedId:ft.id}:{},name:et("pv-name").value,spec:ko()}),400)}var Xs=()=>{};function Ai(){if(et("pv-back").textContent=ft.id?"Back to saved":"Start over",et("pv-login").hidden=ft.member,et("pv-save-tools").hidden=!ft.member,!ft.member)return;et("pv-save").textContent=ft.id?"Save changes":"Save",et("pv-save-new").hidden=!ft.id,et("pv-delete").hidden=!ft.id;let t=et("pv-saved");t.replaceChildren(Object.assign(document.createElement("option"),{value:"",textContent:ft.list.length?`Your saved skins (${ft.list.length} of ${ft.max})`:"No saved skins yet"}),...ft.list.map(e=>Object.assign(document.createElement("option"),{value:e.id,textContent:e.name}))),t.value=ft.id,t.disabled=!ft.list.length}async function Qs(){let t=await Hp();ft.list=t.skins,ft.max=t.max}async function Kp(t,e){Zt("Opening\u2026");try{let o=await Vp(t);Zt(`Opened ${o.name}.`);let n=Ys(o.spec,o.notes);if(!n)return;ft.id=o.id,ft.spec=structuredClone(n),et("pv-name").value=o.name,history.replaceState(null,"",`?skin=${encodeURIComponent(o.id)}`),Ci(),Oe().load(n,!0)}catch(o){Zt(o.message)}Ai(),e(),ao()}async function Yp(t){let e=et("pv-name"),o=e.value.trim()||ko().board.name;e.value=o;let n=ko();Zt("Saving\u2026");try{let r=await jp(o,n,t?void 0:ft.id||void 0);ft.id=r.id,ft.spec=structuredClone(n),history.replaceState(null,"",`?skin=${encodeURIComponent(r.id)}`),await Qs(),Ci(),Zt(`Saved ${r.name}.${qs(n)?" The picture from this device stays here only. Paste its address from your board's File Manager to keep it.":""}`)}catch(r){Zt(r.message)}Ai()}var Ze=null;function Jp(){Ze&&so.post({t:"find",hex:Ze.hex,kind:Ze.kind})}var iu,su=new Map;function au(t){let[e,o,n]=t.split("/");return!e||!o||!n||!Pt.includes(e)?null:{section:e,slot:o,id:n}}function Wf(t){let e=au(t);if(!e)return[];let o=ko().parts[e.section],n=en.parts[o.part]?.slots[e.slot];if(!n)return[];let r=qo(o,n,e.slot).pieces.find(i=>i.id===e.id);return!r||typeof r.entry!="string"?[]:(Xr[r.entry]??[]).filter(i=>n.kinds.includes(i))}var lu={mini_profile:"Mini profile",post_row:"Post",profile:"Profile",forum_row:"Forum row",cat_head:"Category",topic_row:"Topic row",topic_list_head:"Topic list",board_stats:"Board stats",memberlist_row:"Member list entry",memberlist_head:"Member list",subf_head:"Subforums",redirect_row:"Link forum",crumbs:"Breadcrumb"},Uf={a:"link",img:"picture",p:"words",ul:"list",ol:"list",li:"line in a list",button:"button",input:"box to type in",form:"form",nav:"menu",span:"words",strong:"bold words",b:"bold words",em:"words",i:"words",time:"date",table:"table",tr:"table row",td:"table cell",th:"table cell",label:"label",svg:"drawing",details:"drop-down",summary:"drop-down title",select:"menu",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading"};function cu(t){let e=t.split("@")[0];if(e==="zones/wrapper")return"Page zone";if(e.includes("/")){let[n,r]=e.split("/");return r==="wrapper"?qf[n.split(".")[0]]??"Page":lu[r]??"Page"}let o=su.get(e);return o?Ue[o]??"Piece":"Piece"}var qf={header:"Header",navigation:"Menu"};function Qp(t){let e=(t.text??"").replace(/\s+/g," ").trim(),o=e.length>28?`${e.slice(0,26)}\u2026`:e;return`${cu(t.a)}: ${Uf[t.tag]??"box"}${o?` "${o}"`:""}`}function du(t){let e=r=>"#"+r.map(i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0")).join(""),o=/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/.exec(t??"");if(o)return{hex:e([o[1],o[2],o[3]].map(r=>Number(r)*255)),alpha:o[4]===void 0?1:Number(o[4])};let n=/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(t??"");return n?{hex:e([n[1],n[2],n[3]].map(Number)),alpha:n[4]===void 0?1:Number(n[4])}:null}var ta=t=>{let e=du(t);return e&&e.alpha>0?e.hex:""};function Gf(t){if(!Array.isArray(t))return"";let e=t.map(n=>du(String(n))).filter(n=>!!n&&n.alpha>0);if(!e.length)return"";let o=e[e.length-1].hex;for(let n=e.length-2;n>=0;n--)o=po(o,e[n].hex,Math.min(1,e[n].alpha));return o}function tu(t,e){let o=ta(String(t.fg??"")),n=Gf(t.bg);return o&&n&&(e==="light"||e==="dark")?{theme:e,color:o,behind:n}:void 0}function Zf(t,e){let o=t[0],n=o.now??{},r=i=>typeof n[i]=="number"&&Number.isFinite(n[i])?n[i]:0;return{address:o.a,name:Qp(o),parents:t.slice(1).map(i=>({address:i.a,name:Qp(i),seen:tu(i,o.theme)})),seen:tu(o,o.theme),now:{size:r("size"),weight:r("weight"),spacing:r("spacing"),lineHeight:Math.round(r("lineHeight")*20)/20,padX:r("padX"),padY:r("padY"),radius:r("radius"),opacity:r("opacity"),color:ta(String(n.color??"")),background:ta(String(n.background??"")),width:r("width"),pic:n.pic===1},phone:V.width==="phone",...e?{piece:e}:{}}}var eu=0,Xf=0;function Kf(t,e){let o={},n={};for(let[r,i]of he(t.parts,en)){n[r]=[...new Set(Ge(i).filter(s=>Mt(s.entry)).map(s=>te(s.entry)))];for(let{section:s,slot:a,def:l,arrangement:c}of i){let d={component:rr(s,l.template),takes:l.kinds,mode:c.grid?"grid":"flow",axis:l.axis};if(c.grid){d.cols=c.grid.cols,d.cells=c.pieces.map(p=>({id:p.id,cell:p.cell}));let u=l.grid?.place??{};d.sizes=Object.fromEntries(Object.entries(u).map(([p,g])=>[p,{w:g.w,h:g.h}]))}o[`${s}/${a}`]=d}}return{gen:e,mode:V.width==="phone"||$i.matches?"pick":"edit",slots:o,own:n,names:Ue,picked:V.picked?.address??null,scroll:V.scroll}}var ea={},Mi=null;async function ao(){let t=++eu,e=et("pv-status");e.textContent="Loading\u2026";try{let o=ko();na();let[n,r]=await Promise.all([tn("base.json"),tn(`pages/${V.page}.json`)]),i=Object.values(o.parts).map(f=>f.part),s={};await Promise.all(i.map(async f=>s[f]=await tn(`parts/${f}.json`)));for(let f of Object.values(s))for(let h of Object.values(f.manifest.slots??{}))for(let[M,C]of Object.entries(h.blocks))C&&su.set(C,M);if(t!==eu)return;let a={};for(let f of Pt){let h=s[o.parts[f].part];Object.assign(a,op(h.manifest,o.parts[f],M=>h.blocks[M]?.fields))}np(o.tokens)||delete a.cover,JSON.stringify(a)!==JSON.stringify(ea)&&(ea=a,Mi?.());let l=o.tokens.themes,c=!!l.light,d=!!l.dark;V.theme==="dark"&&!d&&(V.theme="light"),V.theme==="light"&&!c&&(V.theme="dark");for(let f of document.querySelectorAll("[data-theme-pick]")){let h=f.dataset.themePick;f.hidden=h==="dark"?!d:!c}let u=lp(o,{base:n,page:r,parts:s},V.page,{theme:V.theme,markPieces:!0,inspect:!0}).html,p=V.viewer==="member"?Hf(u):u,g=++Xf;so.show(_p(up(pp(p).html),Kf(o,g),'"use strict";(()=>{var Se=Object.defineProperty;var ke=(n,e,t)=>e in n?Se(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var y=(n,e,t)=>ke(n,typeof e!="symbol"?e+"":e,t);var F=["header","navigation","index","postRow","profile","topicList","memberList","boardStats"];var Te={newTopic:{label:"New Topic",macros:["A_POST"],size:"large"},reply:{label:"Add Reply",macros:["A_REPLY"],size:"large"},poll:{label:"New Poll",macros:["A_POLL"],size:"large"},closed:{label:"Closed",macros:["A_LOCKED_B","A_POLLONLY_B"],size:"large"},fastReply:{label:"Fast Reply",macros:["T_QREPLY"],size:"large"},topicOptions:{label:"Topic Options",macros:["T_OPTS"],size:"large"},addEvent:{label:"Add Event",macros:["CAL_NEWEVENT"],size:"large"},quote:{label:"Quote",macros:["P_QUOTE"],size:"small"},edit:{label:"Edit",macros:["P_EDIT"],size:"small"},delete:{label:"Delete",macros:["P_DELETE"],size:"small"},report:{label:"Report",macros:["P_REPORT"],size:"small"},pm:{label:"PM",macros:["P_MSG"],size:"small"},email:{label:"Email",macros:["P_EMAIL"],size:"small"},website:{label:"Website",macros:["P_WEBSITE"],size:"small"},card:{label:"Card",macros:["ADDRESS_CARD"],size:"small"}},it=Object.keys(Te);var Q=/^[\\w.-]+(\\/[\\w-]+)?@\\d+(\\.\\d+)*$/;var J=/^[a-z][a-z0-9-]{0,31}$/,I=/^c\\d+$/;var O=class extends Error{},A=()=>{throw new O},z=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:A();var ee=n=>typeof n=="number"&&Number.isFinite(n)?n:A(),Me=n=>typeof n=="boolean"?n:A(),v=(n,e,t)=>typeof n=="string"&&n.length<=e&&(!t||t.test(n))?n:A(),W=(n,e)=>e.includes(n)?n:A();function ve(n){let e=z(n);return{section:W(e.section,F),slot:v(e.slot,40,/^[\\w-]+$/)}}function Ce(n){let e=z(n),t=v(e.id,40);return!J.test(t)&&!I.test(t)&&A(),{...ve(e),id:t}}function te(n,e){try{let t=z(n);if(t.gen!==e)return null;switch(t.t){case"armAdd":{let o={t:"armAdd",gen:e,kind:v(t.kind,40,/^[\\w-]+$/),own:Me(t.own)};return t.piece!==void 0&&(o.piece=Ce(t.piece)),o}case"pointer":return{t:"pointer",gen:e,phase:W(t.phase,["move","up","cancel"]),x:ee(t.x),y:ee(t.y)};case"find":return{t:"find",gen:e,hex:v(t.hex,7,/^#[0-9a-fA-F]{6}$/),kind:W(t.kind,["text","fill","line"])};case"select":return{t:"select",gen:e,address:t.address===null?null:v(t.address,200,Q)};default:return null}}catch(t){if(t instanceof O)return null;throw t}}var _e={w:4,h:1},H=(n,e)=>n.section===e.section&&n.slot===e.slot,ne=n=>(n.right-n.left)*(n.bottom-n.top),Pe=(n,e)=>n.left>=e.left-1&&n.right<=e.right+1&&n.top>=e.top-1&&n.bottom<=e.bottom+1;function Ie(n){let e={left:n.left-12,top:n.top-12,right:n.right+12,bottom:n.bottom+12};if(e.bottom-e.top<32){let o=(e.top+e.bottom)/2;e.top=o-32/2,e.bottom=o+32/2}return e}function Oe(n,e,t){let o=Ie(n.rect);if(e.x<o.left||e.x>o.right||e.y<o.top||e.y>o.bottom||!n.takes.includes(t.kind)||t.component!==void 0&&t.component!==n.component)return!1;let r=!!t.piece&&t.component===n.component;return!(t.own&&((n.pieces.some(s=>s.id===t.kind)||n.cells?.some(s=>s.id===t.kind))&&!(t.piece&&H(t.piece,n.slot))||n.ownInComponent.includes(t.kind)&&!r)||t.self?.some(i=>Pe(n.rect,i)))}function re(n,e,t){let o=n.filter(i=>Oe(i,e,t));if(!o.length)return null;o.sort((i,s)=>s.depth-i.depth||ne(i.rect)-ne(s.rect));let r=o[0];return{target:r.mode==="grid"?Ge(r,e,t):$e(r,e,t),at:r}}function De(n,e,t){return t==="column"?(n.top+n.bottom)/2<e.y:e.y>n.bottom?!0:e.y<n.top?!1:(n.left+n.right)/2<e.x}function $e(n,e,t){let o=t.piece&&H(t.piece,n.slot)?t.piece.id:void 0,r=n.pieces.filter(i=>i.id!==o&&De(i.rect,e,n.axis)).length;return{kind:"insert",slot:n.slot,index:r}}function oe(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let a=e<r?r-e:e>i?e-i:0;a<o&&(o=a,t=s)}),t+1}var Ne=(n,e)=>n.c<e.c+e.w&&e.c<n.c+n.w&&n.r<e.r+e.h&&e.r<n.r+n.h;function C(n,e,t){return(n.cells??[]).filter(o=>o.id!==t&&Ne(o.cell,e)).map(o=>o.id)}function Ge(n,e,t){let o=n.xs??[[n.rect.left,n.rect.right]],r=n.ys??[[n.rect.top,n.rect.bottom]],i=o.length,s=r.length,a=!!t.piece&&H(t.piece,n.slot),u=a?t.piece.id:void 0,m=a&&t.size?t.size:n.sizes?.[t.kind]??_e,f=a&&t.grab?t.grab:[0,0],d=Math.max(1,Math.min(i,m.w)),c=Math.max(1,Math.min(s,m.h)),g=oe(o,e.x),h=oe(r,e.y),b=(l,p)=>({c:Math.max(1,Math.min(i-l+1,g-Math.min(f[0],l-1))),w:l,r:Math.max(1,Math.min(s-p+1,h-Math.min(f[1],p-1))),h:p}),x=b(d,c);if(!a&&!C(n,{c:g,w:1,r:h,h:1}).length){for(;d>1&&C(n,x=b(d,c)).length;)d--;for(;c>1&&C(n,x=b(d,c)).length;)c--;x=b(d,c)}return{kind:"cell",slot:n.slot,cell:x}}var Be=4;function _(n,e){let t=0,o=1/0;return n.forEach(([r,i],s)=>{let a=e<r?r-e:e>i?e-i:0;a<o&&(o=a,t=s)}),t+1}function se(n,e,t){let o=n[Math.min(n.length,t.c)-1],r=n[Math.min(n.length,t.c+t.w-1)-1],i=e[Math.min(e.length,t.r)-1],s=e[Math.min(e.length,t.r+t.h-1)-1];return{left:o[0],top:i[0],right:r[1],bottom:s[1]}}var ie=(n,e)=>n.section===e.section&&n.slot===e.slot;function Fe(n,e,t,o){let r=n.filter(c=>!c.pieces.length&&c.mode==="flow"&&c.takes.includes(o.kind)).map(c=>c.rect);if(!t||!e)return{target:null,spots:r};if(t.kind==="cell"){let c=o.piece&&ie(o.piece,e.slot)?o.piece.id:void 0;return{target:t,spots:r,box:se(e.xs??[[e.rect.left,e.rect.right]],e.ys??[[e.rect.top,e.rect.bottom]],t.cell),warn:C(e,t.cell,c).length}}let i=o.piece&&ie(o.piece,e.slot)?o.piece.id:void 0,s=e.pieces.filter(c=>c.id!==i);if(!s.length)return{target:t,spots:r,box:e.rect};let a=3,u=s[t.index],m=s[t.index-1];if(e.axis==="column"){let c=u?u.rect.top-a:m.rect.bottom+a,g=(u??m).rect;return{target:t,spots:r,bar:{left:g.left,right:g.right,top:c-2,bottom:c+2}}}let f=(u??m).rect,d=u?f.left-a:f.right+a;return{target:t,spots:r,bar:{left:d-2,right:d+2,top:f.top,bottom:f.bottom}}}var D=class{constructor(e){y(this,"host",e);y(this,"state","idle");y(this,"pointer",-1);y(this,"from",{x:0,y:0});y(this,"grab",null);y(this,"scene",[]);y(this,"now",null)}press(e,t,o,r,i=!1){return this.state!=="idle"?!1:(this.pointer=e,this.from={x:t,y:o},this.grab=r,this.state="pressed",i&&this.begin(t,o),!0)}move(e,t,o){if(!(this.state==="idle"||e!==this.pointer)){if(this.state==="pressed"){if(Math.hypot(t-this.from.x,o-this.from.y)<Be)return;this.begin(t,o);return}this.track(t,o)}}release(e,t,o){if(this.state==="idle"||e!==this.pointer)return;let r=this.state==="dragging";r&&this.track(t,o);let i=this.now,s=this.grab;if(this.end(),!(!r||!i)){if(s.kind==="resize"){i.size&&(i.size.w!==s.cell.w||i.size.h!==s.cell.h)&&this.host.send({t:"resize",piece:s.piece,...i.size});return}i.target&&(s.kind==="move"?this.host.send({t:"drop",piece:s.piece,target:i.target}):this.host.send({t:"add",target:i.target}))}}cancel(){this.state!=="idle"&&this.end()}rescan(){this.state==="dragging"&&(this.scene=this.host.scene())}listen(e){e.addEventListener("pointermove",t=>this.move(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointerup",t=>this.release(t.pointerId,t.clientX,t.clientY),!0),e.addEventListener("pointercancel",t=>{t.pointerId===this.pointer&&this.cancel()},!0),e.addEventListener("keydown",t=>{t.key==="Escape"&&this.state!=="idle"&&(t.preventDefault(),t.stopImmediatePropagation(),this.cancel())},!0),e.addEventListener("blur",()=>this.cancel()),e.addEventListener("scroll",()=>this.rescan(),!0)}lost(e){e===this.pointer&&this.cancel()}begin(e,t){this.state="dragging",this.scene=this.host.scene(),this.track(e,t)}track(e,t){let o=this.grab;if(o.kind==="resize"){let r=o.cell,i=Math.max(1,Math.min(o.xs.length-r.c+1,_(o.xs,e)-r.c+1)),s=Math.max(1,Math.min(o.ys.length-r.r+1,_(o.ys,t)-r.r+1));this.now={target:null,spots:[],box:se(o.xs,o.ys,{...r,w:i,h:s}),size:{w:i,h:s}}}else{let r=re(this.scene,{x:e,y:t},o.info);this.now=Fe(this.scene,r?.at??null,r?.target??null,o.info)}this.host.draw(this.now)}end(){this.state="idle",this.pointer=-1,this.grab=null,this.now=null,this.scene=[],this.host.draw(null)}};var We="@keyframes mwpvhl{0%,100%{outline-color:rgba(255,46,136,.95)}50%{outline-color:rgba(255,46,136,.25)}}[data-mw-found]{outline:3px solid #ff2e88!important;outline-offset:2px!important;animation:mwpvhl .7s ease-in-out 4}";function le(n,e,t){let o=n.defaultView;if(!n.querySelector("style[data-mw-find]")){let u=n.createElement("style");u.setAttribute("data-mw-find",""),u.textContent=We,n.head.appendChild(u)}for(let u of n.querySelectorAll("[data-mw-found]"))u.removeAttribute("data-mw-found");let r=parseInt(e.slice(1),16),i=`rgb(${r>>16&255}, ${r>>8&255}, ${r&255})`,s=[],a=n.body.getElementsByTagName("*");for(let u=0;u<a.length&&s.length<60;u++){let m=a[u],f=o.getComputedStyle(m);if(f.display==="none"||f.visibility==="hidden")continue;let d=m.getBoundingClientRect();if(d.width<2||d.height<2)continue;let c=!1;t==="text"?c=f.color===i&&[...m.childNodes].some(g=>g.nodeType===3&&!!g.textContent?.trim()):t==="line"?c=["Top","Right","Bottom","Left"].some(g=>parseFloat(f.getPropertyValue(`border-${g.toLowerCase()}-width`))>0&&f.getPropertyValue(`border-${g.toLowerCase()}-color`)===i):c=f.backgroundColor===i&&!s.some(g=>g.contains(m)),c&&s.push(m)}for(let u of s)u.setAttribute("data-mw-found","");return s[0]?.scrollIntoView({block:"center",behavior:"smooth"}),setTimeout(()=>s.forEach(u=>u.removeAttribute("data-mw-found")),3e3),s.length}var ae="This link works on your real board. The preview shows five sample pages: Index, Forum, Topic, Profile and Member list.";function ze(n){let e;try{e=new URL(n,"https://board.example/")}catch{return null}if(!(e.pathname.endsWith("index.php")||e.pathname.endsWith("/")))return null;let t=e.searchParams,o=t.get("act");return t.get("showforum")?"forum":t.get("showtopic")?"topic":t.get("showuser")?"profile":o==="Members"?"members":!o||o==="idx"?"index":null}function ce(n,e,t){n.addEventListener("click",o=>{let r=o.target?.closest?.("a[href]");if(!r)return;let i=(r.getAttribute("href")??"").trim(),s=i.toLowerCase();if(!s||s.startsWith("#")||s.startsWith("javascript:"))return;o.preventDefault();let a=ze(i);a?e(a):t(ae,o.clientY)},!0),n.addEventListener("submit",o=>{o.preventDefault(),t(ae,o.target.getBoundingClientRect().bottom)},!0)}var $="#c2185b",pe="#e65100",He=`\n:host{all:initial}\n*{box-sizing:border-box}\n#tools,#fb{position:fixed;inset:0;pointer-events:none}\nbutton{all:initial;position:fixed;display:none;align-items:center;justify-content:center;pointer-events:auto;touch-action:none;\n  min-width:24px;height:24px;padding:0 6px;border-radius:6px;background:${$};color:#fff;font:600 12px/1 system-ui,sans-serif;\n  box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:grab;white-space:nowrap;user-select:none;-webkit-user-select:none}\nbutton:focus-visible{outline:2px solid #fff;outline-offset:1px}\n#trash{background:#b71c1c;cursor:pointer}\n#resize{cursor:nwse-resize;min-width:18px;height:18px;padding:0;border-radius:4px}\n#tag{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${$};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3)}\n#bar{position:fixed;display:none;background:${$};border-radius:2px;box-shadow:0 0 0 1px #fff}\n#box{position:fixed;display:none;border:2px solid ${$};background:rgba(194,24,91,.14);border-radius:4px}\n#box[data-warn]{border-color:${pe};background:rgba(230,81,0,.16)}\n#warn{position:fixed;display:none;padding:2px 8px;border-radius:6px;background:${pe};color:#fff;font:600 12px/1.5 system-ui,sans-serif;white-space:nowrap}\n#note{position:fixed;display:none;left:50%;transform:translateX(-50%);max-width:min(92vw,420px);padding:12px 16px;border-radius:8px;background:#1f2a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.3)}\n#spots>div{position:fixed;border:2px dashed rgba(194,24,91,.7);border-radius:4px;background:rgba(194,24,91,.06)}\n`;function X(n,e){n.style.display="block",n.style.left=`${e.left}px`,n.style.top=`${e.top}px`,n.style.width=`${Math.max(0,e.right-e.left)}px`,n.style.height=`${Math.max(0,e.bottom-e.top)}px`}var N=class{constructor(e){y(this,"host");y(this,"root");y(this,"tools");y(this,"tag");y(this,"bar");y(this,"box");y(this,"warn");y(this,"spots");y(this,"noteEl");y(this,"noteTimer");this.host=e.createElement("mw-overlay"),this.host.setAttribute("aria-hidden","true"),this.host.style.cssText="all:initial;position:fixed;inset:0;z-index:2147483646;pointer-events:none;display:block",this.root=this.host.attachShadow({mode:"open"});let t=e.createElement("style");t.textContent=He;let o=(s,a,u,m="")=>{let f=e.createElement(s);return f.id=a,m&&(f.textContent=m),u.appendChild(f),f};this.root.appendChild(t);let r=o("div","fb",this.root);this.spots=o("div","spots",r),this.box=o("div","box",r),this.bar=o("div","bar",r),this.warn=o("div","warn",r);let i=o("div","tools",this.root);this.tools={grip:o("button","grip",i,"\\u283F"),tab:o("button","tab",i),trash:o("button","trash",i,"\\u{1F5D1}"),resize:o("button","resize",i,"\\u2921")},this.tools.grip.title="Drag to move",this.tools.trash.title="Take it out",this.tools.resize.title="Drag to resize",this.tag=o("div","tag",this.root),this.noteEl=o("div","note",this.root),this.noteEl.setAttribute("role","status"),e.documentElement.appendChild(this.host)}showTools(e,t={}){let{grip:o,tab:r,trash:i,resize:s}=this.tools;for(let d of[o,r,i,s])d.style.display="none";if(!e)return;let a=this.host.ownerDocument.defaultView,u=(d,c)=>Math.max(2,Math.min(a.innerWidth-c-2,d)),m=(d,c)=>Math.max(2,Math.min(a.innerHeight-c-2,d)),f=(d,c,g,h,b)=>{d.style.display="flex",d.style.left=`${u(c,h)}px`,d.style.top=`${m(g,b)}px`};f(o,e.left+2,e.top+2,24,24),f(i,Math.max(e.right-26,e.left+28),e.top+2,24,24),t.grid&&f(s,e.right-20,e.bottom-20,18,18),t.tab&&(r.textContent=`\\u283F ${t.tab.name}`,f(r,t.tab.rect.left+30,t.tab.rect.top-12,r.offsetWidth||80,24))}showTag(e,t=0,o=0){if(!e){this.tag.style.display="none";return}let r=this.host.ownerDocument.defaultView;this.tag.textContent=e,this.tag.style.display="block";let i=this.tag.offsetWidth;this.tag.style.left=`${Math.max(4,Math.min(r.innerWidth-i-4,t+14))}px`,this.tag.style.top=`${Math.max(4,o-28)}px`}note(e,t){let o=this.host.ownerDocument.defaultView;this.noteEl.textContent=e,this.noteEl.style.display="block",this.noteEl.style.top=`${Math.max(8,Math.min(o.innerHeight-130,t+18))}px`,clearTimeout(this.noteTimer),this.noteTimer=setTimeout(()=>this.noteEl.style.display="none",3500)}draw(e){if(this.bar.style.display="none",this.box.style.display="none",this.warn.style.display="none",this.box.removeAttribute("data-warn"),this.spots.replaceChildren(),!e)return;let t=this.host.ownerDocument;for(let o of e.spots){let r=t.createElement("div");X(r,o),this.spots.appendChild(r)}e.bar&&X(this.bar,e.bar),e.box&&(X(this.box,e.box),e.warn&&(this.box.setAttribute("data-warn",""),this.warn.textContent=e.warn===1?"1 piece goes to Waiting":`${e.warn} pieces go to Waiting`,this.warn.style.display="block",this.warn.style.left=`${e.box.left}px`,this.warn.style.top=`${Math.max(2,e.box.top-24)}px`))}};var Xe="[data-mw-hover]{outline:2px dashed #ff2e88!important;outline-offset:1px!important;cursor:pointer!important}",Ye=n=>`[data-mw-el="${n.replace(/["\\\\]/g,"")}"]{outline:3px solid #ff2e88!important;outline-offset:2px!important}`;function Ve(n){if(n==="transparent")return 0;let e=n.indexOf("/");return e>=0?parseFloat(n.slice(e+1)):n.startsWith("rgba(")?parseFloat(n.slice(5,-1).split(",")[3]):1}function Ue(n,e){let t=[];for(;e;e=e.parentElement){let o=n.getComputedStyle(e).backgroundColor,r=Ve(o);if(r>0&&t.push(o),r>=1)return t}return t.push("rgb(255, 255, 255)"),t}var Y=n=>{let e=n;for(;e&&e.nodeType===1&&!e.hasAttribute("data-mw-el");)e=e.parentElement;return e&&e.nodeType===1?e:null};function P(n){let e=n?.getAttribute("data-mw-piece"),t=e&&/^(\\w+)\\/([\\w-]+)\\/([\\w-]+)$/.exec(e);return t?{section:t[1],slot:t[2],id:t[3]}:null}function Ke(n){let e=n.tagName.toLowerCase();return e==="a"?"Link":e==="img"?"Picture":/^h[1-6]$/.test(e)?"Heading":e==="button"?"Button":e==="input"||e==="select"||e==="textarea"?"Box to type in":["p","span","b","i","em","strong"].includes(e)?"Words":e==="ul"||e==="ol"?"List":e==="li"?"List item":"Box"}function V(n,e){let t=n.closest("[data-mw-piece]"),o=t&&e[t.getAttribute("data-mw-kind")??""];return t===n&&o?o:Ke(n)+(o?` in ${o}`:"")}function ue(n,e,t,o,r){let i=n.defaultView,s=n.createElement("style");s.setAttribute("data-mw-frame","");let a=n.createElement("style");a.setAttribute("data-mw-frame",""),s.textContent=Xe,n.head.append(s,a);let u=null,m=d=>a.textContent=d?Ye(d):"";m(e.picked);let f=(d,c,g)=>{if(d===t.host)return;let h=r()?null:Y(d);h!==u&&(u?.removeAttribute("data-mw-hover"),u=h,u?.setAttribute("data-mw-hover","")),t.showTag(h?V(h,e.names):null,c,g)};return n.addEventListener("mouseleave",()=>f(null,0,0)),i.addEventListener("click",d=>{if(d.target===t.host)return;let c=Y(d.target);if(!c||r())return;d.preventDefault(),d.stopImmediatePropagation();let g=[];for(let x=c;x&&(g.push({a:x.getAttribute("data-mw-el"),tag:x.tagName.toLowerCase(),text:(x.textContent??"").trim().slice(0,60),fg:i.getComputedStyle(x).color,bg:Ue(i,x)}),!(g.length>12));x=Y(x.parentElement));let h=i.getComputedStyle(c),b=x=>parseFloat(x)||0;g[0].theme=n.documentElement.getAttribute("data-theme")==="dark"?"dark":"light",g[0].now={size:b(h.fontSize),weight:b(h.fontWeight),spacing:b(h.letterSpacing),lineHeight:h.lineHeight==="normal"?1.3:b(h.lineHeight)/(b(h.fontSize)||16),padX:b(h.paddingLeft),padY:b(h.paddingTop),radius:b(h.borderTopLeftRadius),opacity:b(h.opacity),color:h.color,background:h.backgroundColor,width:Math.round(c.getBoundingClientRect().width),pic:c.tagName==="IMG"||c.querySelector("img")||h.backgroundImage.includes("url(")?1:0},m(g[0].a),o(g,P(c.closest("[data-mw-piece]")))},!0),i.addEventListener("submit",d=>{d.preventDefault(),d.stopImmediatePropagation()},!0),{select:m,hover:f}}function de(n,e){for(let t of["contextmenu","copy","cut","dragstart"])n.addEventListener(t,o=>o.preventDefault(),!0);n.addEventListener("keydown",t=>{let o=t.key.toLowerCase();(t.ctrlKey||t.metaKey)&&(o==="z"||o==="y")?(t.preventDefault(),e({key:t.key,ctrl:t.ctrlKey,meta:t.metaKey,shift:t.shiftKey})):t.key==="Escape"&&e({key:"Escape",ctrl:!1,meta:!1,shift:!1})},!0)}var me={w:64,h:28},je=40,ge="data-mw-piece";function M(n){let e=n.getBoundingClientRect();return e.width<=0&&e.height<=0?null:{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}var qe=n=>n.length?n.reduce((e,t)=>({left:Math.min(e.left,t.left),top:Math.min(e.top,t.top),right:Math.max(e.right,t.right),bottom:Math.max(e.bottom,t.bottom)})):null;function U(n){let e=0;for(let t=n.parentElement;t;t=t.parentElement)t.hasAttribute(ge)&&e++;return e}function Qe(n){let[e,t]=n.split("/");return{section:e,slot:t}}function he(n,e){let t=[];for(let o of n){let r=o.getAttribute(ge);if(!r||!r.startsWith(e+"/"))continue;let i=M(o);i&&t.push({id:r.slice(e.length+1),rect:i,el:o})}return t}function K(n,e,t,o,r){return{slot:Qe(n),component:e.component,rect:o,depth:r,takes:e.takes,ownInComponent:t.own[e.component]??[],mode:e.mode,axis:e.axis,pieces:[],...e.sizes?{sizes:e.sizes}:{}}}function fe(n,e,t,o,r){let i=n&&n!=="none"?n.split(/\\s+/).map(u=>parseFloat(u)).filter(u=>Number.isFinite(u)):[],s=i.length?i:Array.from({length:Math.max(1,r)},()=>(t-o*(r-1))/Math.max(1,r)),a=e;return s.map(u=>{let m=[a,a+u];return a+=u+o,m})}function G(n,e,t,o){let r=M(n);if(!r)return null;let i=n.ownerDocument.defaultView.getComputedStyle(n),s=l=>parseFloat(l)||0,a=r.left+s(i.paddingLeft)+s(i.borderLeftWidth),u=r.top+s(i.paddingTop)+s(i.borderTopWidth),m=r.right-r.left-s(i.paddingLeft)-s(i.paddingRight),f=r.bottom-r.top-s(i.paddingTop)-s(i.paddingBottom),d=s(i.columnGap),c=s(i.rowGap),g=(t.cells??[]).reduce((l,p)=>Math.max(l,p.cell.r+p.cell.h-1),1),h=fe(i.gridTemplateColumns,a,m,d,t.cols??12),b=fe(i.gridTemplateRows,u,f,c,g);for(let l=0;l<2;l++){let p=b[b.length-1][1];b.push([p+c,p+c+je])}let x=K(e,t,o,{...r,bottom:Math.max(r.bottom,b[b.length-1][1])},U(n));return x.pieces=he([...n.children],e).map(({id:l,rect:p})=>({id:l,rect:p})),x.xs=h,x.ys=b,x.cells=t.cells??[],x}function be(n,e){let t=[],o=n.createTreeWalker(n.body??n.documentElement,128);for(let r=o.nextNode();r;r=o.nextNode()){let i=/^mw-slot (\\w+\\/[\\w-]+)$/.exec(r.data.trim()),s=i&&e.slots[i[1]];if(!i||!s)continue;let a=i[1],u=[];for(let c=r.nextSibling;c&&!(c.nodeType===8&&c.data.trim()==="/mw-slot");c=c.nextSibling)c.nodeType===1&&u.push(c);let m=he(u,a),f=qe(m.map(c=>c.rect));if(!f)continue;let d=K(a,s,e,f,U(r));d.pieces=m.map(({id:c,rect:g})=>({id:c,rect:g})),t.push(d)}for(let r of n.querySelectorAll("[data-mw-grid]")){let i=r.getAttribute("data-mw-grid"),s=e.slots[i],a=s&&G(r,i,s,e);a&&t.push(a)}for(let r of n.querySelectorAll("mw-drop[data-mw-slot]")){let i=r.getAttribute("data-mw-slot"),s=e.slots[i];if(!s)continue;let a=r.getBoundingClientRect();!a.left&&!a.top&&!a.width&&!a.height&&!r.offsetParent||t.push(K(i,s,e,{left:a.left,top:a.top,right:a.left+me.w,bottom:a.top+me.h},U(r)))}return t}var xe=["data-mw-piece","data-mw-el"];function Ze(n,e){for(let t=e;t;t=t.parentElement){let o=n.getComputedStyle(t).position;if(o==="fixed"||o==="sticky")return!0}return!1}function Je(n,e,t,o){let r=0;for(let i of n.querySelectorAll(`[${e}]`)){if(i===o)return r;i.getAttribute(e)===t&&r++}return 0}function et(n){let e=n.defaultView,t=e.scrollY;for(let o of[.15,.3,.5]){let r=n.elementFromPoint(e.innerWidth/2,e.innerHeight*o);for(;r&&!xe.some(a=>r.hasAttribute(a));)r=r.parentElement;if(!r||Ze(e,r))continue;let i=xe.find(a=>r.hasAttribute(a)),s=r.getAttribute(i);return{value:`${i==="data-mw-piece"?"p":"e"}:${s}#${Je(n,i,s,r)}`,offset:r.getBoundingClientRect().top,top:t}}return{value:null,offset:0,top:t}}function tt(n,e){for(let t=e.parentElement;t&&t!==t.ownerDocument.body&&t!==t.ownerDocument.documentElement;t=t.parentElement){let o=n.getComputedStyle(t).overflowY;if((o==="auto"||o==="scroll")&&t.scrollHeight>t.clientHeight)return t}return null}function we(n,e){if(!e)return;let t=n.defaultView,o=e.value&&/^([pe]):(.+)#(\\d+)$/.exec(e.value);if(o){let r=o[1]==="p"?"data-mw-piece":"data-mw-el",i=[...n.querySelectorAll(`[${r}]`)].filter(s=>s.getAttribute(r)===o[2])[Number(o[3])];if(i){let s=i.getBoundingClientRect().top-e.offset,a=tt(t,i);a?a.scrollTop+=s:t.scrollBy(0,s);return}}t.scrollTo(0,e.top)}function ye(n,e){let t;n.addEventListener("scroll",()=>{clearTimeout(t),t=setTimeout(()=>e(et(n)),100)},!0)}var j=-2,nt=1500;function ot(n){let e=n.__MW;if(!e)return;let t=n.document,o=l=>n.parent.postMessage({...l,gen:e.gen},"*"),r=new N(t),i=new D({scene:()=>be(t,e),send:l=>o(l),draw:l=>{r.draw(l),l?t.documentElement.setAttribute("data-mw-dragging",""):t.documentElement.removeAttribute("data-mw-dragging")}}),s=()=>i.state==="dragging";i.listen(n),de(t,l=>o({t:"key",...l})),ce(t,l=>o({t:"go",page:l}),(l,p)=>r.note(l,p));let a=ue(t,e,r,(l,p)=>o({t:"pick",chain:l,...p?{piece:p}:{}}),s),u=null,m=null,f=l=>l.parentElement?.hasAttribute("data-mw-grid")?l.parentElement:null,d=(l,p,L)=>{let E=P(l),R=E&&e.slots[`${E.section}/${E.slot}`];if(!E||!R)return null;let w=l.getAttribute("data-mw-kind")??E.id,S=M(l),k={kind:"move",piece:E,info:{piece:E,component:R.component,kind:w,own:!I.test(E.id),...S?{self:[S]}:{}}},T=R.cells?.find(Ee=>Ee.id===E.id)?.cell,q=f(l),B=T&&q&&G(q,`${E.section}/${E.slot}`,R,e);return T&&B&&(k.info.size={w:T.w,h:T.h},k.info.grab=[Math.max(0,Math.min(T.w-1,_(B.xs,p)-T.c)),Math.max(0,Math.min(T.h-1,_(B.ys,L)-T.r))]),k},c=l=>{let p=P(l),L=p&&e.slots[`${p.section}/${p.slot}`],E=L?.cells?.find(S=>S.id===p.id)?.cell,R=f(l),w=p&&L&&E&&R&&G(R,`${p.section}/${p.slot}`,L,e);return w?{kind:"resize",piece:p,cell:E,xs:w.xs,ys:w.ys.slice(0,-1)}:null},g=()=>{let l=u&&M(u),p=m&&M(m);r.showTools(l??null,{grid:!!u&&!!f(u),...m&&p?{tab:{rect:p,name:V(m,e.names)}}:{}})};if(e.mode==="edit"){t.addEventListener("pointermove",w=>{if(i.state!=="idle"||w.target===r.host)return;let S=w.target?.closest?.("[data-mw-piece]")??null,k=S?.parentElement?.closest("[data-mw-piece]")??null,T=k&&f(k)?k:null;(S!==u||T!==m)&&(u=S,m=T,g())},!0),n.addEventListener("scroll",()=>i.state==="idle"&&g(),!0);let{grip:l,tab:p,trash:L,resize:E}=r.tools,R=(w,S)=>w.addEventListener("pointerdown",k=>{if(k.button!==0)return;let T=S(k.clientX,k.clientY);if(!(!T||!i.press(k.pointerId,k.clientX,k.clientY,T))){k.preventDefault(),n.focus();try{w.setPointerCapture(k.pointerId)}catch{}}});R(l,(w,S)=>u?d(u,w,S):null),R(p,(w,S)=>m?d(m,w,S):null),R(E,()=>u?c(u):null);for(let w of[l,p,E])w.addEventListener("lostpointercapture",S=>i.lost(S.pointerId));L.addEventListener("click",()=>{let w=P(u);w&&o({t:"remove",piece:w})})}t.addEventListener("pointermove",l=>a.hover(l.target,l.clientX,l.clientY),!0);let h=null,b=l=>{if(!l.piece)return{kind:"add",info:{kind:l.kind,own:l.own}};let p=e.slots[`${l.piece.section}/${l.piece.slot}`];return p?{kind:"move",piece:l.piece,info:{piece:l.piece,component:p.component,kind:l.kind,own:l.own}}:null};n.addEventListener("message",l=>{if(l.source!==n.parent)return;let p=te(l.data,e.gen);if(p){if(p.t==="select")a.select(p.address);else if(p.t==="find")o({t:"found",count:le(t,p.hex,p.kind)});else if(p.t==="armAdd")h=e.mode==="edit"?{kind:p.kind,own:p.own,...p.piece?{piece:p.piece}:{}}:null;else if(p.t==="pointer")if(p.phase==="cancel")h=null,i.cancel();else if(i.state==="idle"&&h&&p.phase==="move"){let L=b(h);L&&i.press(j,p.x,p.y,L,!0)}else p.phase==="move"?i.move(j,p.x,p.y):(h=null,i.release(j,p.x,p.y))}}),ye(t,l=>o({t:"scroll",anchor:l})),new Promise(l=>t.readyState==="complete"?l():n.addEventListener("load",()=>l())).then(()=>Promise.race([t.fonts?.ready??Promise.resolve(),new Promise(l=>setTimeout(l,nt))])).then(()=>{we(t,e.scroll),o({t:"ready"})})}ot(window);})();\n'),g),Ei(),e.textContent=""}catch(o){console.error(o),e.textContent="The preview didn't load. Please refresh the page and try again."}oa?.draw();for(let o of document.querySelectorAll("[data-page]"))o.setAttribute("aria-pressed",String(o.dataset.page===V.page));for(let o of document.querySelectorAll("[data-theme-pick]"))o.setAttribute("aria-pressed",String(o.dataset.themePick===V.theme));for(let o of document.querySelectorAll("[data-viewer]"))o.setAttribute("aria-pressed",String(o.dataset.viewer===V.viewer));for(let o of document.querySelectorAll("[data-width]"))o.setAttribute("aria-pressed",String(o.dataset.width===V.width))}var ou={desktop:1280,tablet:768,phone:375};function Ei(){let t=et("pv-fit"),e=et("pv-zoom"),o=t.parentElement,n=parseFloat(getComputedStyle(o).paddingLeft)+parseFloat(getComputedStyle(o).paddingRight),r=Math.max(200,o.clientWidth-n),i=V.width==="desktop"?Math.max(r,ou.desktop):ou[V.width],s=r<i,a=s&&!V.zoom?r/i:1,l=Math.round(innerHeight*($i.matches?.42:.8));for(let c of so.all())c.style.width=`${i}px`,c.style.height=`${Math.round(l/a)}px`,c.style.transform=a<1?`scale(${a})`:"";t.style.width=`${Math.min(r,i*a)}px`,t.style.height=`${l}px`,t.classList.toggle("pv-zoomed",s&&V.zoom),e.hidden=!s,e.setAttribute("aria-pressed",String(V.zoom)),e.textContent=V.zoom?"Fit to screen":"Zoom in"}var nu,Yf=()=>{clearTimeout(nu),nu=setTimeout(()=>{ao()},180)};async function Jf(){let[t,e,o,n]=await Promise.all([tn("specs.json"),tn("parts.json"),tn("fonts.json"),tn("library.json")]);en=n,En=t,so=new xi(et("pv-fit"),et("pv-frame"),jf,Jp);let r=et("pv-spec");for(let k of t)r.append(Object.assign(document.createElement("option"),{value:k.id,textContent:k.name}));t.length===1&&(r.hidden=!0,r.previousElementSibling?.removeAttribute("for"),Object.assign(et("pv-base"),{hidden:!1,textContent:t[0].name})),V.spec=t[0].id,t[0].spec.tokens.themes.defaultTheme==="dark"&&(V.theme="dark");let i=Rp(et("pv-tune"),{parts:e,lib:en,dispatch(k){Ze=null;let A=Oe().dispatch(k);return A.ok&&A.notes.length&&Zt(A.notes.join(". ")+"."),A},fonts:o.groups,spec:ko,theme:()=>{let k=ko().tokens.themes;return k[V.theme]||(V.theme=k.light?"light":"dark"),V.theme},change(k,A){Ze=null,Oe().look("panel",k),A?i.redraw():i.refresh(),Yf()},fieldRoles:()=>ea,picked:()=>V.picked,splitParts:k=>Wf(k).map(A=>Ue[A]),splitPiece:k=>{let A=au(k);if(!A)return;V.picked=null;let X=Oe().dispatch({t:"split",piece:A});X.ok||(Zt(X.reason),i.redraw())},pick(k){if(!k){V.picked=null,so.post({t:"select",address:null}),i.redraw();return}let A=V.picked;if(A?.address===k){i.redraw();return}let X=A?A.parents.findIndex(tt=>tt.address===k):-1;A&&X>=0?V.picked={address:k,name:A.parents[X].name,parents:A.parents.slice(X+1),now:{...A.now,padX:0,padY:0,radius:0,color:"",background:""},seen:A.parents[X].seen,phone:A.phone}:V.picked={address:k,name:cu(k),parents:[],now:{size:0,weight:0,spacing:0,lineHeight:0,padX:0,padY:0,radius:0,opacity:0,color:"",background:"",width:0},phone:V.width==="phone"},so.post({t:"select",address:k}),i.redraw()},showColor(k,A){Ze={hex:k,kind:A,pages:["index","topic","profile","forum","members"].filter(X=>X!==V.page)},Jp()},showPage(k){V.page!==k&&(V.page=k,V.scroll=null,ao())},reset(){Xs()}});Mi=()=>i.redraw(),oa=new ki(et("pv-add"),et("pv-drawer"),{spec:ko,lib:()=>en,page:()=>V.page,phone:()=>V.width==="phone"||$i.matches,stage:()=>so,componentName:(k,A)=>k==="wrapper"?"Header and menu":lu[k.split(":")[1]??""]??Ns[A],arm:k=>Li=k}),Xs=()=>{let k=ft.spec??(En.find(A=>A.id===V.spec)??En[0]).spec;Oe().load(k),Ci()},et("pv-back").addEventListener("click",()=>Xs()),addEventListener("keydown",k=>{k.key==="Escape"&&V.picked&&!k.target?.closest?.("input, textarea, wa-select, wa-dialog, .cp-panel")&&(V.picked=null,so.post({t:"select",address:null}),i.redraw())});let s=()=>i.redraw();ft.member=await Np();let a=new URLSearchParams(location.search).get("skin"),l=qp();if(ft.member){await Qs().catch(()=>{});let k=a??l?.savedId;if(k&&ft.list.some(A=>A.id===k)){await Kp(k,s);let A=l&&l.savedId===k?Ys(l.spec):null;l&&A&&(Oe().load(A),et("pv-name").value=l.name,Zt("Your unsaved changes are back. Press Save changes to keep them."))}}let c=!ft.id&&l&&!l.savedId&&En.some(k=>k.id===l.base)?Ys(l.spec):null;l&&c&&(V.spec=l.base,r.value=l.base,Oe().load(c,!0),et("pv-name").value=l.name,Zt(ft.member?"Your unsaved changes are back. Press Save to keep them.":"Your changes from last time are back.")),Ai(),et("pv-name").addEventListener("input",Js),et("pv-save").addEventListener("click",()=>{Yp(!1)}),et("pv-save-new").addEventListener("click",()=>{Yp(!0)}),et("pv-saved").addEventListener("change",k=>{let A=k.target.value;A&&Kp(A,s)}),et("pv-delete").addEventListener("click",async()=>{let k=et("pv-name").value||"this skin";if(!(!ft.id||!confirm(`Delete ${k}? This can't be undone.`))){try{await Wp(ft.id),ft.id="",ft.spec=null,history.replaceState(null,"",location.pathname),await Qs(),Js(),Zt(`Deleted ${k}. What's on screen stays until you leave or press Undo all changes.`)}catch(A){Zt(A.message)}Ai()}}),et("pv-zoom").addEventListener("click",()=>{V.zoom=!V.zoom,Ei()}),new ResizeObserver(()=>Ei()).observe(et("pv-fit").parentElement);let d=()=>Ei();$i.addEventListener("change",d),d();let u="musewith-preview-a11y",p={};try{p=JSON.parse(localStorage.getItem(u)??"{}")??{}}catch{p={}}p.calm===void 0&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(p.calm=!0);let g=et("pv-a11y-btn"),f=et("pv-a11y-menu");for(let k of f.querySelectorAll("input[data-a11y]")){let A=k.dataset.a11y;k.checked=!!p[A],document.body.classList.toggle(`pv-${A}`,k.checked),k.addEventListener("change",()=>{p[A]=k.checked,document.body.classList.toggle(`pv-${A}`,k.checked);try{localStorage.setItem(u,JSON.stringify(p))}catch{}})}let h=k=>{f.hidden=!k,g.setAttribute("aria-expanded",String(k))};g.addEventListener("click",()=>{h(f.hasAttribute("hidden")),f.hidden||f.querySelector("input")?.focus()}),f.addEventListener("keydown",k=>{k.key==="Escape"&&(h(!1),g.focus())}),addEventListener("pointerdown",k=>{!f.hidden&&!k.target.closest?.(".pv-a11y")&&h(!1)});let M="musewith-preview-tips";try{et("pv-tips").hidden=localStorage.getItem(M)==="seen"}catch{et("pv-tips").hidden=!1}et("pv-tips-ok").addEventListener("click",()=>{et("pv-tips").hidden=!0;try{localStorage.setItem(M,"seen")}catch{}});let C=k=>k?Oe().undo():Oe().redo();et("pv-undo").addEventListener("click",()=>C(!0)),et("pv-redo").addEventListener("click",()=>C(!1));let z=k=>{if(!(k.ctrlKey||k.metaKey))return!1;let A=k.key.toLowerCase();if(A==="z")C(!k.shiftKey);else if(A==="y")C(!1);else return!1;return!0};addEventListener("keydown",k=>{let A=k.target;A&&(A.closest("input, textarea, [contenteditable]")||A.tagName==="WA-INPUT")||z(k)&&k.preventDefault()}),ru=z,na(),iu=()=>{if(i.redraw(),et("pv-tune").scrollTo({top:0}),document.body.classList.contains("pv-keys")){let k=document.querySelector(".tune-inspect h3");k&&(k.tabIndex=-1,k.focus())}},r.addEventListener("change",()=>{V.spec=r.value,V.scroll=null,i.redraw(),ao()}),document.addEventListener("click",k=>{let A=k.target.closest(".pv-tools button, .pv-framebar button");if(A){if(A.dataset.page)V.page=A.dataset.page,V.scroll=null;else if(A.dataset.themePick)V.theme=A.dataset.themePick;else if(A.dataset.viewer)V.viewer=A.dataset.viewer;else if(A.dataset.width)V.width=A.dataset.width,V.zoom=!1;else return;i.redraw(),ao()}}),await ao(),i.redraw()}Jf();})();
