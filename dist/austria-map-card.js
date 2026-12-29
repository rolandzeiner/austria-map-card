/*! Austria Map Card — bundled by Rolldown. Edit sources in src/, then `npm run build`. */
var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=globalThis,r=n.ShadowRoot&&(n.ShadyCSS===void 0||n.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,i=Symbol(),a=/* @__PURE__ */ new WeakMap,o=class{constructor(e,t,n){
/**
* @license
* Copyright 2019 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=a.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}},s=e=>new o(typeof e==`string`?e:e+``,void 0,i),c=(e,...t)=>new o(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,i),l=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let r of t){let t=document.createElement(`style`),i=n.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=r.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return s(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:m,getOwnPropertySymbols:h,getPrototypeOf:g}=Object,_=globalThis,v=_.trustedTypes,y=v?v.emptyScript:``,b=_.reactiveElementPolyfillSupport,x=(e,t)=>e,S={toAttribute(e,t){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
switch(t){case Boolean:e=e?y:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},C=(e,t)=>!d(e,t),w={attribute:!0,type:String,converter:S,reflect:!1,useDefault:!1,hasChanged:C};Symbol.metadata??=Symbol(`metadata`),_.litPropertyMetadata??=/* @__PURE__ */ new WeakMap;var T=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&f(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(x(`elementProperties`)))return;let e=g(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(x(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(x(`properties`))){let e=this.properties,t=[...m(e),...h(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=/* @__PURE__ */ new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(u(e))}else e!==void 0&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=/* @__PURE__ */ new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=/* @__PURE__ */ new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=/* @__PURE__ */ new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?S:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?S:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??C)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=/* @__PURE__ */ new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=/* @__PURE__ */ new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=/* @__PURE__ */ new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};T.elementStyles=[],T.shadowRootOptions={mode:`open`},T[x(`elementProperties`)]=/* @__PURE__ */ new Map,T[x(`finalized`)]=/* @__PURE__ */ new Map,b?.({ReactiveElement:T}),(_.reactiveElementVersions??=[]).push(`2.1.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var E=globalThis,D=e=>e,ee=E.trustedTypes,te=ee?ee.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ne=`$lit$`,O=`lit$${Math.random().toFixed(9).slice(2)}$`,re=`?`+O,ie=`<${re}>`,ae=document,oe=()=>ae.createComment(``),se=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ce=Array.isArray,le=e=>ce(e)||typeof e?.[Symbol.iterator]==`function`,ue=`[ 	
\f\r]`,de=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,fe=/-->/g,pe=/>/g,me=RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),he=/'/g,ge=/"/g,_e=/^(?:script|style|textarea|title)$/i,k=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),ve=Symbol.for(`lit-noChange`),A=Symbol.for(`lit-nothing`),ye=/* @__PURE__ */ new WeakMap,be=ae.createTreeWalker(ae,129);function xe(e,t){if(!ce(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return te===void 0?t:te.createHTML(t)}var Se=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=de;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===de?c[1]===`!--`?o=fe:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=me):(_e.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=me):o=pe:o===me?c[0]===`>`?(o=i??de,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?me:c[3]===`"`?ge:he):o===ge||o===he?o=me:o===fe||o===pe?o=de:(o=me,i=void 0);let d=o===me&&e[t+1].startsWith(`/>`)?` `:``;a+=o===de?n+ie:l>=0?(r.push(s),n.slice(0,l)+ne+n.slice(l)+O+d):n+O+(l===-2?t:d)}return[xe(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Ce=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Se(t,n);if(this.el=e.createElement(l,r),be.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=be.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ne)){let t=u[o++],n=i.getAttribute(e).split(O),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Oe:r[1]===`?`?ke:r[1]===`@`?Ae:De}),i.removeAttribute(e)}else e.startsWith(O)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(_e.test(i.tagName)){let e=i.textContent.split(O),t=e.length-1;if(t>0){i.textContent=ee?ee.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],oe()),be.nextNode(),c.push({type:2,index:++a});i.append(e[t],oe())}}}else if(i.nodeType===8){if(i.data===re)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(O,e+1))!==-1;)c.push({type:7,index:a}),e+=O.length-1}}a++}}static createElement(e,t){let n=ae.createElement(`template`);return n.innerHTML=e,n}};function we(e,t,n=e,r){if(t===ve)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=se(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=we(e,i._$AS(e,t.values),i,r)),t}var Te=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ae).importNode(t,!0);be.currentNode=r;let i=be.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ee(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new je(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=be.nextNode(),a++)}return be.currentNode=ae,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ee=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=we(this,e,t),se(e)?e===A||e==null||e===``?(this._$AH!==A&&this._$AR(),this._$AH=A):e!==this._$AH&&e!==ve&&this._(e):e._$litType$===void 0?e.nodeType===void 0?le(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==A&&se(this._$AH)?this._$AA.nextSibling.data=e:this.T(ae.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Ce.createElement(xe(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Te(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ye.get(e.strings);return t===void 0&&ye.set(e.strings,t=new Ce(e)),t}k(t){ce(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(oe()),this.O(oe()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=D(e).nextSibling;D(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},De=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=A,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(/* @__PURE__ */ new String),this.strings=n):this._$AH=A}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=we(this,e,t,0),a=!se(e)||e!==this._$AH&&e!==ve,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=we(this,r[n+o],t,o),s===ve&&(s=this._$AH[o]),a||=!se(s)||s!==this._$AH[o],s===A?e=A:e!==A&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Oe=class extends De{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===A?void 0:e}},ke=class extends De{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==A)}},Ae=class extends De{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=we(this,e,t,0)??A)===ve)return;let n=this._$AH,r=e===A&&n!==A||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==A&&(n===A||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},je=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){we(this,e)}};(0,E.litHtmlPolyfillSupport)?.(Ce,Ee),(E.litHtmlVersions??=[]).push(`3.3.3`);var Me=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ee(t.insertBefore(oe(),e),e,void 0,n??{})}return i._$AI(e),i},Ne=globalThis,Pe=class extends T{constructor(){
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Me(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ve}};Pe._$litElement$=!0,Pe.finalized=!0,Ne.litElementHydrateSupport?.({LitElement:Pe}),(0,Ne.litElementPolyfillSupport)?.({LitElement:Pe}),(Ne.litElementVersions??=[]).push(`4.2.2`);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var Fe=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Ie={attribute:!0,type:String,converter:S,reflect:!1,hasChanged:C},Le=(e=Ie,t,n)=>{
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=/* @__PURE__ */ new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function Re(e){return(t,n)=>typeof n==`object`?Le(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function j(e){return Re({...e,state:!0,attribute:!1})}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var ze=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/function Be(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return ze(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return ze(n,r,{get(){return a(this)}})}}
/**
* @license
* Copyright 2017 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
var Ve={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},He=e=>(...t)=>({_$litDirective$:e,values:t}),Ue=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},We=He(class extends Ue{constructor(e){
/**
* @license
* Copyright 2018 Google LLC
* SPDX-License-Identifier: BSD-3-Clause
*/
if(super(e),e.type!==Ve.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=/* @__PURE__ */ new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return ve}}),Ge=[`terrain`,`glaciers`,`lakes`,`rivers`,`municipalities`,`districts`,`provinces`,`main_roads`,`motorways`,`peaks`,`cities`],Ke=[`AT-1`,`AT-2`,`AT-3`,`AT-4`,`AT-5`,`AT-6`,`AT-7`,`AT-8`,`AT-9`],qe=[`default`,`leonida`,`schulatlas`,`winter`,`night`],Je=[`austria`,...Ke],M={layers:[`terrain`,`lakes`,`rivers`,`provinces`,`cities`],show_labels:!0,show_layer_control:!0,view:`austria`,theme:`default`,show_location:!1,location:`home`},Ye=[`home`,`device`],Xe=/^[a-z_]+\.[a-z0-9_]+$/,Ze=e=>e==null||e===``,Qe=e=>Ge.filter(t=>e.includes(t));function $e(e){if(Ze(e))return[...M.layers];let t=Ge;if(!Array.isArray(e)||e.some(e=>typeof e!=`string`||!t.includes(e)))throw Error(`"layers" must be a list of: ${Ge.join(`, `)}.`);return Qe(e)}function et(e,t){let n=e[t];if(Ze(n))return M[t];if(typeof n!=`boolean`)throw Error(`"${t}" must be true or false.`);return n}function tt(e){if(Ze(e))return M.view;if(typeof e==`string`&&Je.includes(e))return e;throw Error(`"view" must be one of: ${Je.join(`, `)}.`)}function nt(e){if(Ze(e))return M.theme;if(typeof e==`string`&&qe.includes(e))return e;throw Error(`"theme" must be one of: ${qe.join(`, `)}.`)}function rt(e){if(Ze(e))return M.location;if(typeof e==`string`&&(Ye.includes(e)||Xe.test(e)))return e;throw Error(`"location" must be home, device or an entity id such as person.anna.`)}function it(e){if(e==null)return``;if(typeof e!=`string`)throw Error(`"title" must be text.`);return e.trim()}function at(e){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`The card configuration must be a mapping of options.`);let t=e,n={title:it(t.title),layers:$e(t.layers),show_labels:et(t,`show_labels`),show_layer_control:et(t,`show_layer_control`),view:tt(t.view),theme:nt(t.theme),show_location:et(t,`show_location`),location:rt(t.location)},r={};for(let e of Object.keys(t))r[e]=e in n?n[e]:t[e];for(let[e,t]of Object.entries(n))e in r||(r[e]=t);return r}var ot=(e,t)=>Array.isArray(e)&&Qe(e).join()===Qe(t).join()&&e.length===t.length;function st(e){let t={};for(let[n,r]of Object.entries(e))if(!Ze(r)){if(n===`layers`){if(ot(r,M.layers))continue;t[n]=Array.isArray(r)?Qe(r):r}else n in M&&M[n]===r||(t[n]=r)}let{type:n,...r}=t;return n===void 0?r:{type:n,...r}}var ct=`0.4.0`,lt=`austria-map-card`,ut=`Austria Map Card`,dt=`https://github.com/rolandzeiner/austria-map-card`,ft=[...Ye,`entity`];function pt(e,t,n={shown:!1,entity:!1}){return[{name:`title`,selector:{text:{}}},{name:`view`,selector:{select:{mode:`dropdown`,options:Je.map(t=>({value:t,label:e(`view_${t}`)}))}}},{name:`theme`,selector:{select:{mode:`dropdown`,options:qe.map(t=>({value:t,label:e(`theme_${t}`)}))}}},{name:`layers`,selector:{select:{mode:`list`,multiple:!0,options:Ge.map(e=>({value:e,label:t(e)}))}}},{name:`show_labels`,selector:{boolean:{}}},{name:`show_layer_control`,selector:{boolean:{}}},{name:`show_location`,selector:{boolean:{}}},...n.shown?[{name:`location`,selector:{select:{mode:`dropdown`,options:ft.map(t=>({value:t,label:e(`location_mode_${t}`)}))}}}]:[],...n.shown&&n.entity?[{name:`location_entity`,selector:{entity:{filter:[{domain:`person`},{domain:`device_tracker`}]}}}]:[]]}var mt=/* @__PURE__ */ t({card:()=>ht,controls:()=>gt,default:()=>St,editor:()=>xt,facts:()=>bt,kinds:()=>yt,layer_notes:()=>vt,layers:()=>_t}),ht={map_label:`Map of Austria`,map_help:`Arrow keys move the map. Plus and minus zoom. 0 resets the view. Enter reads out what is at the centre.`,loading:`Loading map…`,zoom_hint:`Hold Ctrl or ⌘ and scroll to zoom.`,info_label:`Selected place`,info_idle:`Select a spot on the map to see what is there.`,nothing_here:`Nothing to show here. Move the map or switch on a layer.`,load_failed:`The map data did not load. Check your connection.`,retry:`Try again`,outdated:`The card was updated. Reload the page to show the map.`,reload:`Reload page`,credit:`Data: {holders}`,map_help_tilt:`Shift and the arrow keys tilt and turn the map.`,loading_relief:`Loading terrain…`,trail_label:`Lies in`,stand:`Data as of: {dates}`},gt={group:`Map controls`,layers:`Layers`,zoom_in:`Zoom in`,zoom_out:`Zoom out`,reset:`Reset view`,zoom_here:`Zoom here`,clear:`Clear selection`,my_location:`Show your location`,tilt:`3D view`,north:`Face north`},_t={terrain:`Terrain`,glaciers:`Glaciers`,lakes:`Lakes`,rivers:`Rivers`,provinces:`Provinces`,districts:`Districts`,municipalities:`Municipalities`,cities:`Towns and cities`,peaks:`Peaks`,motorways:`Motorways`,main_roads:`Main roads`},vt={zoom:`Appears when you zoom in`,loading:`Loading…`,failed:`Did not load`},yt={province:`Province`,district:`District`,municipality:`Municipality`,town_0:`City`,town_1:`Market town`,town_2:`Village`,river:`River`,stream:`Stream`,peak:`Peak`,motorway:`Motorway`,expressway:`Expressway`,main_road:`Main road`},bt={population:`Population`,area:`Area`,municipality_population:`Population of the municipality`,stream_order:`Stream order`,length:`Length`,length_in_austria:`Length in Austria`,height:`Height`,elevation:`Elevation`,postcode:`Postal code`,area_code:`Area code`,plate:`Number plate`},xt={title:`Title`,view:`Opening view`,view_austria:`All of Austria`,"view_AT-1":`Burgenland`,"view_AT-2":`Carinthia`,"view_AT-3":`Lower Austria`,"view_AT-4":`Upper Austria`,"view_AT-5":`Salzburg`,"view_AT-6":`Styria`,"view_AT-7":`Tyrol`,"view_AT-8":`Vorarlberg`,"view_AT-9":`Vienna`,theme:`Theme`,theme_default:`Standard`,theme_leonida:`Leonida`,theme_schulatlas:`School atlas`,theme_winter:`Winter`,theme_night:`Night`,theme_helper:`Standard follows your Home Assistant theme. The others have their own colours: Leonida is an island in the sea, School atlas a printed physical map, Winter a ski map in the snow, Night the lights of the towns from orbit.`,layers:`Layers shown at start`,layers_helper:`You can still switch layers on the map. That choice lasts until the page reloads.`,show_labels:`Show names on the map`,show_layer_control:`Show the layer button`,show_layer_control_helper:`Turn this off to lock the layers, for example on a wall display.`,show_location:`Mark your location`,show_location_helper:`Puts a pin on the map. The position stays in your browser.`,location:`Pin shows`,location_mode_home:`Your home, from the Home Assistant settings`,location_mode_device:`This device`,location_mode_entity:`A person or tracker`,location_helper:`“This device” needs HTTPS and your permission. Without them, the pin marks your home.`,location_entity:`Person or tracker`},St={card:ht,controls:gt,layers:_t,layer_notes:vt,kinds:yt,facts:bt,editor:xt},Ct=/* @__PURE__ */ t({card:()=>wt,controls:()=>Tt,default:()=>jt,editor:()=>At,facts:()=>kt,kinds:()=>Ot,layer_notes:()=>Dt,layers:()=>Et}),wt={map_label:`Karte von Österreich`,map_help:`Pfeiltasten verschieben die Karte. Plus und Minus zoomen. 0 setzt die Ansicht zurück. Die Eingabetaste liest vor, was in der Mitte liegt.`,loading:`Karte lädt …`,zoom_hint:`Halte Strg oder ⌘ gedrückt und scrolle, um zu zoomen.`,info_label:`Ausgewählter Ort`,info_idle:`Wähle eine Stelle auf der Karte, um zu sehen, was dort ist.`,nothing_here:`Hier gibt es nichts anzuzeigen. Verschiebe die Karte oder schalte eine Ebene ein.`,load_failed:`Die Kartendaten wurden nicht geladen. Prüfe deine Verbindung.`,retry:`Erneut versuchen`,outdated:`Die Karte wurde aktualisiert. Lade die Seite neu, um sie anzuzeigen.`,reload:`Seite neu laden`,credit:`Daten: {holders}`,map_help_tilt:`Umschalt und die Pfeiltasten neigen und drehen die Karte.`,loading_relief:`Gelände wird geladen…`,trail_label:`Liegt in`,stand:`Stand: {dates}`},Tt={group:`Kartensteuerung`,layers:`Ebenen`,zoom_in:`Hineinzoomen`,zoom_out:`Herauszoomen`,reset:`Ansicht zurücksetzen`,zoom_here:`Hierher zoomen`,clear:`Auswahl aufheben`,my_location:`Deinen Standort zeigen`,tilt:`3D-Ansicht`,north:`Nach Norden ausrichten`},Et={terrain:`Gelände`,glaciers:`Gletscher`,lakes:`Seen`,rivers:`Flüsse`,provinces:`Bundesländer`,districts:`Bezirke`,municipalities:`Gemeinden`,cities:`Städte und Orte`,peaks:`Gipfel`,motorways:`Autobahnen`,main_roads:`Bundesstraßen`},Dt={zoom:`Erscheint, wenn du hineinzoomst`,loading:`Lädt …`,failed:`Nicht geladen`},Ot={province:`Bundesland`,district:`Bezirk`,municipality:`Gemeinde`,town_0:`Stadt`,town_1:`Markt`,town_2:`Dorf`,river:`Fluss`,stream:`Bach`,peak:`Gipfel`,motorway:`Autobahn`,expressway:`Schnellstraße`,main_road:`Bundesstraße`},kt={population:`Einwohner`,area:`Fläche`,municipality_population:`Einwohner der Gemeinde`,stream_order:`Flussordnungszahl`,length:`Länge`,length_in_austria:`Länge in Österreich`,height:`Höhe`,elevation:`Seehöhe`,postcode:`Postleitzahl`,area_code:`Vorwahl`,plate:`Kfz-Kennzeichen`},At={title:`Titel`,view:`Ansicht beim Öffnen`,view_austria:`Ganz Österreich`,"view_AT-1":`Burgenland`,"view_AT-2":`Kärnten`,"view_AT-3":`Niederösterreich`,"view_AT-4":`Oberösterreich`,"view_AT-5":`Salzburg`,"view_AT-6":`Steiermark`,"view_AT-7":`Tirol`,"view_AT-8":`Vorarlberg`,"view_AT-9":`Wien`,theme:`Theme`,theme_default:`Standard`,theme_leonida:`Leonida`,theme_schulatlas:`Schulatlas`,theme_winter:`Winter`,theme_night:`Nacht`,theme_helper:`Standard folgt deinem Home-Assistant-Theme. Die anderen haben eigene Farben: Leonida ist eine Insel im Meer, Schulatlas eine gedruckte physische Karte, Winter eine Skikarte im Schnee, Nacht die Lichter der Orte aus dem All.`,layers:`Ebenen beim Öffnen`,layers_helper:`Auf der Karte kannst du Ebenen weiterhin ein- und ausschalten. Diese Auswahl gilt, bis die Seite neu lädt.`,show_labels:`Namen auf der Karte anzeigen`,show_layer_control:`Ebenen-Schaltfläche anzeigen`,show_layer_control_helper:`Schalte das aus, um die Ebenen zu sperren, zum Beispiel auf einem Wanddisplay.`,show_location:`Deinen Standort markieren`,show_location_helper:`Setzt eine Stecknadel auf die Karte. Die Position bleibt in deinem Browser.`,location:`Stecknadel zeigt`,location_mode_home:`Dein Zuhause, aus den Home-Assistant-Einstellungen`,location_mode_device:`Dieses Gerät`,location_mode_entity:`Eine Person oder einen Tracker`,location_helper:`„Dieses Gerät“ braucht HTTPS und deine Erlaubnis. Ohne beides markiert die Stecknadel dein Zuhause.`,location_entity:`Person oder Tracker`},jt={card:wt,controls:Tt,layers:Et,layer_notes:Dt,kinds:Ot,facts:kt,editor:At},Mt=Object.fromEntries([{code:`en`,nativeName:`English`,dict:mt},{code:`de`,nativeName:`Deutsch`,dict:Ct}].map(e=>[e.code,e.dict]));function Nt(e,t){let n=e.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},t);return typeof n==`string`?n:void 0}function Pt(e,t,n){let r=Mt[(t??`en`).toLowerCase().split(/[-_]/)[0]??`en`]??Mt.en??{},i=Mt.en??{},a=Nt(e,r);if(a===void 0&&(a=Nt(e,i)),a===void 0&&(a=e),n)for(let[e,t]of Object.entries(n)){let n=String(t);a=a.replace(RegExp(`\\{${e}\\}`,`g`),()=>n)}return a}function Ft(e){return e?.locale?.language??e?.language??(typeof navigator<`u`?navigator.language:`en`)}function N(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var It=e=>typeof e==`string`&&!Ye.includes(e),Lt=class extends Pe{constructor(...e){super(...e),this._config={type:`custom:${lt}`},this._entityMode=!1,this._t=e=>Pt(`editor.${e}`,Ft(this.hass)),this._layerName=e=>Pt(`layers.${e}`,Ft(this.hass)),this._label=({name:e})=>this._t(e),this._helper=({name:e})=>{let t=this._t(`${e}_helper`);return t===`editor.${e}_helper`?void 0:t},this._onChange=e=>{e.stopPropagation();let{location:t,location_entity:n,...r}=e.detail.value,i=t;t===`entity`?(this._entityMode=!0,i=typeof n==`string`&&n!==``?n:void 0):t!==void 0&&(this._entityMode=!1);let a=st({...this._config,...r,location:i});this._config=a,this.dispatchEvent(new CustomEvent(`config-changed`,{detail:{config:a},bubbles:!0,composed:!0}))}}static{this.styles=c`
    :host {
      display: block;
    }
  `}setConfig(e){this._config={...e}}_shown(){let e;try{e=at(this._config)}catch{e=this._config}let t=e.location;return!this._entityMode&&!It(t)?e:{...e,location:`entity`,location_entity:It(t)?t:void 0}}render(){let e=this._shown(),t={shown:e.show_location===!0,entity:e.location===`entity`};return k`
      <ha-form
        .hass=${this.hass}
        .data=${e}
        .schema=${pt(this._t,this._layerName,t)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._onChange}
      ></ha-form>
    `}};N([Re({attribute:!1})],Lt.prototype,`hass`,void 0),N([j()],Lt.prototype,`_config`,void 0),N([j()],Lt.prototype,`_entityMode`,void 0),Lt=N([Fe(`${lt}-editor`)],Lt);var Rt=Math.PI/180,zt=46*Rt,Bt=49*Rt,Vt=47.5*Rt,Ht=(13+20/60)*Rt,Ut=e=>Math.tan(Math.PI/4+e/2),Wt=Math.log(Math.cos(zt)/Math.cos(Bt))/Math.log(Ut(Bt)/Ut(zt)),Gt=Math.cos(zt)*Ut(zt)**+Wt/Wt,Kt=Gt/Ut(Vt)**+Wt,P=1e3,qt=10890,Jt=503.3,Yt=303.6;function Xt(e,t){let n=Gt/Ut(e*Rt)**+Wt,r=Wt*(t*Rt-Ht),i=n*Math.sin(r),a=Kt-n*Math.cos(r);return[Jt+qt*i,Yt-qt*a]}function Zt(e){return Math.max(Math.min(e.width/P,e.height/530),1e-6)}function Qt(e,t){return e.k/Zt(t)}function $t(e,t){let n=Zt(t),r=Math.min(Math.max(e.k,n),n*40),i=1-n/r,a=(e,t,n)=>{let a=n/(2*r)*(1-i),o=t-a;return a>=o?t/2:Math.min(Math.max(e,a),o)};return{x:a(e.x,P,t.width),y:a(e.y,530,t.height),k:r}}function en(e){return{x:P/2,y:265,k:Zt(e)}}function tn(e,t,n){let r=Math.max(e[2]-e[0],1e-6),i=Math.max(e[3]-e[1],1e-6),a=Math.min(Math.max(t.width-2*n,1)/r,Math.max(t.height-2*n,1)/i);return $t({x:(e[0]+e[2])/2,y:(e[1]+e[3])/2,k:a},t)}function nn(e,t,n,r){return[(n-e.x)*e.k+t.width/2,(r-e.y)*e.k+t.height/2]}function rn(e,t,n,r){return[(n-t.width/2)/e.k+e.x,(r-t.height/2)/e.k+e.y]}function an(e,t){let n=t.width/(2*e.k),r=t.height/(2*e.k);return[e.x-n,e.y-r,e.x+n,e.y+r]}function on(e,t,n,r,i){let a=Zt(t),o=Math.min(Math.max(e.k*i,a),a*40),[s,c]=rn(e,t,n,r);return $t({x:s-(n-t.width/2)/o,y:c-(r-t.height/2)/o,k:o},t)}function sn(e,t,n,r){return $t({x:e.x-n/e.k,y:e.y-r/e.k,k:e.k},t)}function cn(e,t,n){return $t({...e,k:Qt(e,t)*Zt(n)},n)}var ln=(e,t)=>e[0]<=t[2]&&e[2]>=t[0]&&e[1]<=t[3]&&e[3]>=t[1],un=class{constructor(e){this.paths=/* @__PURE__ */ new Map,this.create=e}get(e,t){let n=this.paths.get(e);return n===void 0&&(n=this.create(),t(n),this.paths.set(e,n)),n}get size(){return this.paths.size}};function dn(e,t,n){let{xy:r,start:i,closed:a}=t,o=t=>{let n=i[t],o=i[t+1];if(!(o-n<2)){e.moveTo(r[n*2],r[n*2+1]);for(let t=n+1;t<o;t+=1)e.lineTo(r[t*2],r[t*2+1]);a&&e.closePath()}};if(n===void 0)for(let e=0;e<t.count;e+=1)o(e);else for(let e of n)o(e)}function fn(e,t){let{xy:n,start:r}=t;for(let i=0;i<t.count;i+=1){let t=r[i],a=r[i+1]-t;if(a<3)continue;let o=e=>n[(t+e%a)*2],s=e=>n[(t+e%a)*2+1];e.moveTo((o(0)+o(1))/2,(s(0)+s(1))/2);for(let t=1;t<=a;t+=1)e.quadraticCurveTo(o(t),s(t),(o(t)+o(t+1))/2,(s(t)+s(t+1))/2);e.closePath()}}function pn(e,t){for(let n of t)if(!(n.length<6)){e.moveTo(n[0],n[1]);for(let t=2;t<n.length;t+=2)e.lineTo(n[t],n[t+1]);e.closePath()}}function mn(e,t){let n=/* @__PURE__ */ new Map;e.forEach((e,r)=>{let i=r*4,a=n.get(e);n.set(e,[Math.min(a?.[0]??1/0,t[i]),Math.min(a?.[1]??1/0,t[i+1]),Math.max(a?.[2]??-1/0,t[i+2]),Math.max(a?.[3]??-1/0,t[i+3])])});let r=new Float32Array(t.length);return e.forEach((e,t)=>r.set(n.get(e),t*4)),r}var hn=class{constructor(e,t,n,r=64){this.tiles=/* @__PURE__ */ new Map,this.lines=e;for(let i=0;i<e.count;i+=1){let e=t[i*4],a=t[i*4+1],o=t[i*4+2],s=t[i*4+3],c=Math.floor((a+s)/2/r)*4096+Math.floor((e+o)/2/r),l=this.tiles.get(c);l===void 0?(l={box:[e,a,o,s],byClass:/* @__PURE__ */ new Map},this.tiles.set(c,l)):l.box=[Math.min(l.box[0],e),Math.min(l.box[1],a),Math.max(l.box[2],o),Math.max(l.box[3],s)];let u=n===null?0:n[i],d=l.byClass.get(u);d===void 0?l.byClass.set(u,[i]):d.push(i)}}visit(e,t,n){for(let[r,i]of this.tiles){if(!ln(i.box,e))continue;let a=i.byClass.get(t);a!==void 0&&n(r,a)}}get tileCount(){return this.tiles.size}},F={fineBorders:2.2,terrainDetail:2.2,riversDetail:2,streams:5,municipalities:2.5};function I(e,t){return e*Math.min(1.7,Math.max(1,1+.18*Math.log2(t)))}function gn(e,t,n,r){let{xy:i,start:a}=e,o=1/0;for(let e=a[t];e+1<a[t+1];e+=1){let t=i[e*2],a=i[e*2+1],s=i[e*2+2]-t,c=i[e*2+3]-a,l=s*s+c*c,u=l===0?0:Math.max(0,Math.min(1,((n-t)*s+(r-a)*c)/l)),d=Math.hypot(n-(t+u*s),r-(a+u*c));d<o&&(o=d)}return o}var _n={motorway:{width:2,casing:3.6,fill:e=>e.motorway,casingColour:e=>e.motorwayCasing,fullFrom:0,thin:0},main:{width:1.4,casing:2.6,fill:e=>e.road,casingColour:e=>e.roadCasing,fullFrom:1.6,thin:.7}},vn={motorway:`motorways`,main:`main_roads`},yn=(e,t)=>t===`motorway`?e.motorways:e.mainRoads,bn=e=>e.startsWith(`B`)?`main`:`motorway`;function xn(e,t){let{ctx:n,store:r,palette:i,shapes:a,scale:o}=e,s=yn(r,t);if(s===void 0)return;let c=_n[t],l=a.get(`roads:${t}`,e=>dn(e,s.lines));n.lineCap=`round`,n.lineJoin=`round`,o<c.fullFrom?(n.strokeStyle=c.casingColour(i),n.lineWidth=c.thin/o,n.stroke(l)):(n.strokeStyle=c.casingColour(i),n.lineWidth=I(c.casing,o)/o,n.stroke(l),n.strokeStyle=c.fill(i),n.lineWidth=I(c.width,o)/o,n.stroke(l))}function Sn(e,t){let n=yn(e,bn(t)),r=n?.refs.indexOf(t)??-1;if(n===void 0||r<0)return;let i=[];for(let e=0;e<n.lines.count;e+=1)n.route[e]===r&&i.push(e);return{lines:n.lines,which:i}}function Cn(e,t){let n=Sn(e,t),r=yn(e,bn(t))?.boxes;if(n===void 0||r===void 0||n.which.length===0)return;let i=[1/0,1/0,-1/0,-1/0];for(let e of n.which)i=[Math.min(i[0],r[e*4]),Math.min(i[1],r[e*4+1]),Math.max(i[2],r[e*4+2]),Math.max(i[3],r[e*4+3])];return i}function wn(e,t,n,r){let i=r,a;for(let o=0;o<e.lines.count;o+=1){let s=e.boxes;if(t<s[o*4]-r||t>s[o*4+2]+r||n<s[o*4+1]-r||n>s[o*4+3]+r)continue;let c=gn(e.lines,o,t,n);c<i&&(i=c,a=e.refs[e.route[o]])}return a===void 0?void 0:{ref:a,distance:i}}function Tn(e,t,n,r,i){let a=t.has(`motorways`)&&e.motorways?wn(e.motorways,n,r,i):void 0,o=t.has(`main_roads`)&&e.mainRoads?wn(e.mainRoads,n,r,i):void 0;return a!==void 0&&(o===void 0||a.distance<=o.distance*1.5)?a.ref:o?.ref}var En={id:`motorways`,icon:`mdi:highway`,minScale:0,clipped:!1,chunks:()=>[`motorways`],draw:e=>xn(e,`motorway`)},Dn={id:`main_roads`,icon:`mdi:road-variant`,minScale:0,clipped:!1,chunks:()=>[`main-roads`],draw:e=>xn(e,`main`)};function On(e,t,n){return t.map(t=>{let r=t.values[n]??0,i=t.texts?.[r-1];return{label:t.label,value:r,format:t.format,...i===void 0?{}:{text:i},source:e.source(t.source)}}).filter(e=>e.value!==0)}function L(e,t,n){return e===void 0||n<0?[]:[{name:e.names[n]??``,feature:{kind:t,row:n}}]}function kn(e,t){let n=e.overview?.provinces;return(n?.names??[]).flatMap((e,r)=>t&1<<r?L(n,`province`,r):[])}function An(e,t){let n=e.overview?.provinces,r=e.detail;if(r===void 0||n===void 0||t<0)return[];let i=r.municipalities.parent?.[t]??-1;return[...L(r.municipalities,`municipality`,t),...L(r.districts,`district`,i),...L(n,`province`,r.provinceOf[t]??-1)]}var jn=(e,t,n,r,i)=>({name:t.names[n]??``,kind:r,parents:i,facts:On(e,t.facts,n)});function Mn(e,t){let n=e.overview?.provinces,r=e.detail;switch(t.kind){case`province`:return n===void 0?null:jn(e,n,t.row,`kinds.province`,[]);case`district`:{if(r===void 0||n===void 0)return null;let i=r.districts.parent?.[t.row]??-1;return jn(e,r.districts,t.row,`kinds.district`,L(n,`province`,i))}case`municipality`:{if(r===void 0||n===void 0)return null;let i=r.municipalities.parent?.[t.row]??-1;return jn(e,r.municipalities,t.row,`kinds.municipality`,[...L(r.districts,`district`,i),...L(n,`province`,r.provinceOf[t.row]??-1)])}case`city`:{let n=e.places;return n===void 0?null:{name:n.names[t.row]??``,kind:`kinds.town_${n.kind[t.row]??2}`,parents:An(e,n.municipality[t.row]??-1),facts:On(e,n.facts,t.row)}}case`peak`:{let r=e.peaks;if(r===void 0)return null;let i=r.at[t.row*2],a=r.at[t.row*2+1],o=An(e,e.municipalityIndex?.locate(i,a)??-1);return o.length===0&&e.overview!==void 0&&o.push(...L(n,`province`,e.overview.index.locate(i,a))),{name:r.names[t.row]??``,kind:`kinds.peak`,parents:o,facts:On(e,r.facts,t.row)}}case`road`:{let n=yn(e,bn(t.ref)),r=n?.refs.indexOf(t.ref)??-1;if(n===void 0||r<0)return null;let i=n.names[r]??``;return{name:i===``?t.ref:`${t.ref} · ${i}`,kind:{A:`kinds.motorway`,S:`kinds.expressway`,B:`kinds.main_road`}[t.ref[0]??`A`]??`kinds.motorway`,parents:kn(e,n.provinces[r]??0),facts:On(e,n.facts,r)}}case`river`:{let n=e.sources().find(e=>e.id===`bmluk-ggn`),r=[e.riversDetail,e.overview?.rivers].find(e=>e?.names.includes(t.name)),i=r?.names.indexOf(t.name)??-1;return{name:t.name,kind:t.order>=5?`kinds.river`:`kinds.stream`,parents:r===void 0||i<0?[]:kn(e,r.provinces[i]??0),facts:[...r===void 0||i<0?[]:On(e,r.facts,i),{label:`facts.stream_order`,value:t.order,format:`integer`,source:n}]}}}}var Nn=[`base`,`borders`,`gemeinden`,`terrain-detail`,`rivers-detail`,`places`,`relief`,`peaks`,`motorways`,`main-roads`,`lakes`,`glaciers`,`lights`],Pn=e=>`austria-map-data-${e}.js`,Fn=e=>e===33?0:e<92?e-34:e-35;function R(e){let t=0;for(let n=0;n<e.length;n+=1)Fn(e.charCodeAt(n))<46&&(t+=1);let n=new Int32Array(t),r=0,i=0,a=1;for(let t=0;t<e.length;t+=1){let o=Fn(e.charCodeAt(t));o>=46?(i+=(o-46)*a,a*=46):(i+=o*a,n[r]=i%2==0?i/2:-(i+1)/2,r+=1,i=0,a=1)}return n}function z(e){let t=R(e.d),n=new Uint32Array(e.n+1),r=0,i=0;for(let a=0;a<e.n;a+=1){let e=t[i];n[a]=r,r+=e,i+=1+e*2}if(n[e.n]=r,i!==t.length)throw Error(`packed lines are damaged`);let a=new Float32Array(r*2),o=0,s=0,c=0;i=0;for(let n=0;n<e.n;n+=1){let n=t[i];i+=1;let r=o,l=s;for(let u=0;u<n;u+=1)r+=t[i],l+=t[i+1],i+=2,u===0&&(o=r,s=l),a[c]=r*e.q,a[c+1]=l*e.q,c+=2}return{xy:a,start:n,count:e.n,closed:e.closed}}function In(e,t){let n=new Float32Array(e.xy.length+t.xy.length);n.set(e.xy,0),n.set(t.xy,e.xy.length);let r=new Uint32Array(e.count+t.count+1);r.set(e.start.subarray(0,e.count),0);let i=e.xy.length/2;for(let n=0;n<=t.count;n+=1)r[e.count+n]=t.start[n]+i;return{xy:n,start:r,count:e.count+t.count,closed:e.closed}}function Ln(e){let t=new Float32Array(e.count*4);for(let n=0;n<e.count;n+=1){let r=1/0,i=1/0,a=-1/0,o=-1/0;for(let t=e.start[n];t<e.start[n+1];t+=1){let n=e.xy[t*2],s=e.xy[t*2+1];n<r&&(r=n),n>a&&(a=n),s<i&&(i=s),s>o&&(o=s)}t.set([r,i,a,o],n*4)}return t}function Rn(e,t){let n=new Int32Array(e.length);for(let r=0;r<e.length;r+=1){let i=e[r];n[r]=i<0?-1:t[i]}return n}var zn=class{constructor(e,t,n,r){if(t.length!==e.count||n.length!==e.count)throw Error(`an arc set needs one pair of sides per line`);this.lines=e,this.groups=r,this.arcBoxes=Ln(e),this.members=Array.from({length:r},()=>[]),this.groupBoxes=new Float32Array(r*4);for(let e=0;e<r;e+=1)this.groupBoxes.set([1/0,1/0,-1/0,-1/0],e*4);for(let r=0;r<e.count;r+=1){let e=t[r],i=n[r];if(e!==i)for(let t of[e,i]){if(t<0)continue;this.members[t].push(r);let e=t*4,n=this.groupBoxes;n[e]=Math.min(n[e],this.arcBoxes[r*4]),n[e+1]=Math.min(n[e+1],this.arcBoxes[r*4+1]),n[e+2]=Math.max(n[e+2],this.arcBoxes[r*4+2]),n[e+3]=Math.max(n[e+3],this.arcBoxes[r*4+3])}}}arcsOf(e){return this.members[e]??[]}box(e){let t=e*4,n=this.groupBoxes;return[n[t],n[t+1],n[t+2],n[t+3]]}contains(e,t,n){let r=e*4,i=this.groupBoxes;if(!(t>=i[r]&&t<=i[r+2]&&n>=i[r+1]&&n<=i[r+3]))return!1;let{xy:a,start:o}=this.lines,s=!1;for(let r of this.members[e]){if(this.arcBoxes[r*4+2]<t||this.arcBoxes[r*4+1]>n||this.arcBoxes[r*4+3]<n)continue;let e=o[r+1]-1;for(let i=o[r];i<e;i+=1){let e=a[i*2+1],r=a[i*2+3];if(e>n==r>n)continue;let o=a[i*2];t<(a[i*2+2]-o)*(n-e)/(r-e)+o&&(s=!s)}}return s}locate(e,t){for(let n=0;n<this.groups;n+=1)if(this.contains(n,e,t))return n;return-1}rings(e){return Bn(this.lines,this.members[e]??[])}};function Bn(e,t){let{xy:n,start:r}=e,i=e=>`${n[e*2]},${n[e*2+1]}`,a=e=>r[e],o=e=>r[e+1]-1,s=/* @__PURE__ */ new Map;for(let e of t)for(let t of[i(a(e)),i(o(e))]){let n=s.get(t);n===void 0?s.set(t,[e]):n.push(e)}let c=/* @__PURE__ */ new Set,l=[];for(let e of t){if(c.has(e))continue;let t=[],r=i(a(e)),u=e,d=!0,f=!1;for(;;){c.add(u),t.push({arc:u,forward:d});let e=i(d?o(u):a(u));if(e===r){f=!0;break}let n=(s.get(e)??[]).find(e=>!c.has(e));if(n===void 0)break;d=i(a(n))===e,u=n}if(!f)continue;let p=1;for(let e of t)p+=o(e.arc)-a(e.arc);let m=new Float32Array(p*2),h=0;for(let e of t){let t=a(e.arc),r=o(e.arc);for(let i=0;i<r-t;i+=1){let a=e.forward?t+i:r-i;m[h]=n[a*2],m[h+1]=n[a*2+1],h+=2}}m[h]=m[0],m[h+1]=m[1],l.push(m)}return l}function Vn(e){let t=z(e.lines);return{refs:e.refs,names:e.names,facts:Jn(e.facts),provinces:R(e.provinces),lines:t,route:R(e.route),boxes:Ln(t)}}function Hn(e){let t=Jn(e.facts);return{count:e.names.length,names:e.names,at:z(e.at).xy,isolation:R(e.isolation),major:R(e.major),height:t.find(e=>e.key===`height`)?.values??new Int32Array(e.names.length),facts:t}}function Un(e){let t=z(e.rings);return{names:e.names,at:z(e.at).xy,rings:t,lake:R(e.lake),boxes:Ln(t)}}function Wn(e){let t=z(e.rings);return{rings:t,field:R(e.field),boxes:Ln(t),names:e.names,at:z(e.at).xy,size:R(e.size)}}function Gn(e){let t=R(e.d);if(t.length!==e.columns*e.rows)throw Error(`the relief grid is damaged`);let n=new Float32Array(t.length),r=0;for(let i=0;i<e.rows;i+=1){let a=0;for(let o=0;o<e.columns;o+=1){let s=i*e.columns+o;a+=t[s];let c=a*e.step;n[s]=c,c>r&&(r=c)}}return{columns:e.columns,rows:e.rows,metres:n,peak:r}}function Kn(e,t,n){let{columns:r,rows:i,metres:a}=e,o=Math.min(Math.max(t-.5,0),r-1),s=Math.min(Math.max(n-.5,0),i-1),c=Math.floor(o),l=Math.floor(s),u=Math.min(c+1,r-1),d=Math.min(l+1,i-1),f=o-c,p=s-l,m=(e,t)=>a[t*r+e],h=m(c,l)*(1-f)+m(u,l)*f,g=m(c,d)*(1-f)+m(u,d)*f;return h*(1-p)+g*p}function qn(e){let{perUnit:t,columns:n,rows:r,town:i}=e,a=R(e.d),o=new Uint8Array(n*r),s=-1;for(let e=0;e<a.length;e+=2)s+=a[e]+1,o[s]=a[e+1];if(s>=o.length)throw Error(`the grid of lights is damaged`);return{perUnit:t,columns:n,rows:r,town:i,levels:o}}var Jn=e=>e.map(e=>({...e,values:R(e.values)}));function Yn(e){return{count:e.ids.length,ids:e.ids,names:e.names,parent:e.parent===void 0?null:R(e.parent),at:z(e.at).xy,facts:Jn(e.facts)}}var Xn=e=>({lines:z(e.lines),a:R(e.a),b:R(e.b)}),Zn=e=>({levels:e.levels,bands:e.bands.map(z)});function Qn(e){let t=z(e.lines),n=z(e.labels);return{names:e.names,facts:Jn(e.facts),provinces:R(e.provinces),lines:t,name:R(e.name),order:R(e.order),boxes:Ln(t),labels:n,labelName:R(e.labelName),labelOrder:R(e.labelOrder),labelLevel:R(e.labelLevel),labelBoxes:Ln(n)}}function $n(e){return{count:e.names.length,names:e.names,at:z(e.at).xy,kind:R(e.kind),capital:R(e.capital),municipality:R(e.municipality),rank:R(e.rank),facts:Jn(e.facts)}}var er=e=>{let t=[];for(let n=0;n<e.lines.count;n+=1)e.a[n]<0&&t.push(n);return Bn(e.lines,t)},tr=class{constructor(){this.revision=0,this.loaded=/* @__PURE__ */ new Map}has(e){return this.loaded.has(e)}sources(){let e=/* @__PURE__ */ new Map;for(let t of Nn)for(let n of this.loaded.get(t)??[])e.has(n.id)||e.set(n.id,n);return[...e.values()]}source(e){return this.sources().find(t=>t.id===e)}add(e){if(e.format!==3)throw Error(`map data "${e.id}" is in format ${e.format}, this card reads 3`);if(!this.loaded.has(e.id)){switch(e.id){case`base`:{let t=Yn(e.provinces),n=Xn(e.arcs);this.overview={provinces:t,arcs:n,index:new zn(n.lines,n.a,n.b,t.count),country:er(n),terrain:Zn(e.terrain),rivers:Qn(e.rivers)};break}case`borders`:{let t=Yn(e.districts),n=Yn(e.municipalities),r=Xn(e.arcs),i=n.parent,a=Rn(i,t.parent),o=a.reduce((e,t)=>Math.max(e,t),-1)+1,s=new Uint8Array(r.lines.count);for(let e=0;e<s.length;e+=1){let t=r.a[e],n=r.b[e];s[e]=t<0?0:a[t]===a[n]?2:1}this.detail={districts:t,municipalities:n,arcs:r,level:s,provinceOf:a,districtIndex:new zn(r.lines,Rn(r.a,i),Rn(r.b,i),t.count),provinceIndex:new zn(r.lines,Rn(r.a,a),Rn(r.b,a),o),country:er(r)},this.municipal=void 0;break}case`gemeinden`:this.municipalArcs=Xn(e.arcs),this.municipal=void 0;break;case`terrain-detail`:this.terrainDetail=Zn(e.terrain);break;case`rivers-detail`:this.riversDetail=Qn(e.rivers);break;case`places`:this.places=$n(e.places);break;case`relief`:this.relief=Gn(e.relief);break;case`peaks`:this.peaks=Hn(e.peaks);break;case`motorways`:this.motorways=Vn(e.motorways);break;case`main-roads`:this.mainRoads=Vn(e.roads);break;case`lakes`:this.lakes=Un(e.lakes);break;case`glaciers`:this.glaciers=Wn(e.glaciers);break;case`lights`:this.lights=qn(e.lights)}this.loaded.set(e.id,e.sources),this.revision+=1}}get municipalityIndex(){if(this.municipal===void 0&&this.detail!==void 0&&this.municipalArcs!==void 0){let e=this.detail.arcs,t=this.municipalArcs;this.municipal=new zn(In(e.lines,t.lines),Int32Array.from([...e.a,...t.a]),Int32Array.from([...e.b,...t.b]),this.detail.municipalities.count)}return this.municipal}},nr=e=>import(
/* @vite-ignore */
e),rr=class{constructor(e,t){this.states=/* @__PURE__ */ new Map,this.attempts=/* @__PURE__ */ new Map,this.listeners=/* @__PURE__ */ new Set,this.store=e,this.base=t.base,this.version=t.version,this.importer=t.importer??nr}state(e){return this.states.get(e)??`idle`}url(e){let t=this.attempts.get(e)??0,n=t>0?`&retry=${t}`:``;return new URL(`${Pn(e)}?v=${encodeURIComponent(this.version)}${n}`,this.base).href}request(e){for(let t of e)this.state(t)===`idle`&&this.load(t)}retry(){for(let e of Nn)this.state(e)===`failed`&&(this.attempts.set(e,(this.attempts.get(e)??0)+1),this.states.set(e,`idle`),this.load(e))}get failed(){return Nn.filter(e=>this.state(e)===`failed`)}get outdated(){return Nn.some(e=>this.state(e)===`outdated`)}get loading(){return Nn.some(e=>this.state(e)===`loading`)}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}async load(e){this.set(e,`loading`);let t;try{t=await this.importer(this.url(e))}catch(t){console.warn(`[austria-map-card] map data "${e}" did not load`,t),this.set(e,`failed`);return}let n=t?.default;if(n==null||n.format!==3||n.id!==e)console.warn(`[austria-map-card] map data "${e}" is in format ${String(n?.format)}, this card reads 3`),this.set(e,`outdated`);else{try{this.store.add(n)}catch(t){console.error(`[austria-map-card] map data "${e}" could not be read`,t),this.set(e,`outdated`);return}this.set(e,`ready`)}}set(e,t){this.states.set(e,t);for(let e of Array.from(this.listeners))e()}},ir;function ar(e){return ir??=new rr(new tr,e)}var or=[1.5,1.1,.8,.5],sr=/* @__PURE__ */ new WeakMap;function cr(e,t){let n=sr.get(e.lines);return n===void 0&&(n=new hn(e.lines,Ln(e.lines),t),sr.set(e.lines,n)),n}function lr(e,t){let{ctx:n,store:r,palette:i,shapes:a,scale:o,box:s,fine:c}=e,l,u=``,d=t;if(t===3){if(r.municipalArcs===void 0)return;l=cr(r.municipalArcs,null),u=`municipal`,d=0}else if(c&&r.detail!==void 0)l=cr(r.detail.arcs,r.detail.level),u=`fine`;else if(r.overview!==void 0&&t<2){let{arcs:e}=r.overview;l=cr(e,Uint8Array.from(e.a,e=>e<0?0:1)),u=`coarse`}if(l===void 0)return;let f=l.lines;n.strokeStyle=[i.outline,i.province,i.district,i.municipality][t],n.lineWidth=I(or[t],o)/o,n.lineCap=`round`,n.lineJoin=`round`,l.visit(s,d,(e,r)=>{n.stroke(a.get(`borders:${u}:${t}:${e}`,e=>dn(e,f,r)))})}var ur={id:`provinces`,icon:`mdi:map-outline`,minScale:0,clipped:!1,chunks:()=>[],draw:e=>lr(e,1)},dr={id:`districts`,icon:`mdi:vector-polygon`,minScale:0,clipped:!1,chunks:()=>[`borders`],draw:e=>lr(e,2)},fr={id:`municipalities`,icon:`mdi:vector-square`,minScale:F.municipalities,clipped:!1,chunks:e=>e>=F.municipalities?[`borders`,`gemeinden`]:[],draw:e=>lr(e,3)},pr=/* @__PURE__ */ new WeakMap;function mr(e,t,n,r,i,a){let{ctx:o,shapes:s,box:c}=e,l=pr.get(n);l===void 0&&(l=new hn(n,mn(r,i),null),pr.set(n,l)),o.fillStyle=a,l.visit(c,0,(e,r)=>{o.fill(s.get(`${t}:${e}`,e=>dn(e,n,r)),`evenodd`)})}function hr(e){let t=e.store.glaciers;t!==void 0&&mr(e,`glaciers`,t.rings,t.field,t.boxes,e.palette.glacier)}var gr={id:`glaciers`,icon:`mdi:snowflake`,minScale:0,clipped:!0,chunks:()=>[`glaciers`],draw:hr};function _r(e){let t=e.store.lakes;t!==void 0&&mr(e,`lakes`,t.rings,t.lake,t.boxes,e.palette.water)}var vr={id:`lakes`,icon:`mdi:water`,minScale:0,clipped:!0,chunks:()=>[`lakes`],draw:_r},yr={id:`peaks`,icon:`mdi:summit`,minScale:0,clipped:!1,chunks:()=>[`peaks`],draw:()=>void 0},br={id:`cities`,icon:`mdi:city-variant-outline`,minScale:0,clipped:!1,chunks:()=>[`places`],draw:()=>void 0};function xr(e){return e<.75?4e4:e<1.2?25e3:e<2?12e3:e<3.5?5e3:e<6?2e3:e<10?800:0}function Sr(e,t){let n=e.capital[t],r=e.rank[t];return n===2?0:n===1||r>=1e5?1:r>=2e4?2:r>=5e3?3:4}var Cr={9:2.2,8:1.8,7:1.5,6:1.1,5:.8,4:.6,3:.45};function wr(e,t){let n=t>=F.riversDetail?e.riversDetail:void 0;if(n!==void 0)return{rivers:n,set:`detail`,minOrder:t>=F.streams?3:4};let r=e.overview?.rivers;return r===void 0?void 0:{rivers:r,set:`overview`,minOrder:5}}var Tr=/* @__PURE__ */ new WeakMap;function Er(e){let t=Tr.get(e.lines);return t===void 0&&(t=new hn(e.lines,e.boxes,e.order),Tr.set(e.lines,t)),t}function Dr(e){let{ctx:t,store:n,palette:r,shapes:i,scale:a,box:o}=e,s=wr(n,a);if(s===void 0)return;let c=Er(s.rivers);t.strokeStyle=r.water,t.lineCap=`round`,t.lineJoin=`round`;for(let e=s.minOrder;e<=9;e+=1)t.lineWidth=I(Cr[e]??.45,a)/a,c.visit(o,e,(n,r)=>{t.stroke(i.get(`rivers:${s.set}:${e}:${n}`,e=>dn(e,s.rivers.lines,r)))})}function Or(e,t,n){let r=wr(e,t);if(r===void 0)return;let i=r.rivers.names.indexOf(n);if(i<0)return;let a=[];for(let e=0;e<r.rivers.lines.count;e+=1)r.rivers.name[e]===i&&r.rivers.order[e]>=r.minOrder&&a.push(e);return{lines:r.rivers.lines,which:a}}function kr(e,t){let n=e.riversDetail??e.overview?.rivers;if(n===void 0)return;let r=n.names.indexOf(t);if(r<0)return;let i;for(let e=0;e<n.lines.count;e+=1){if(n.name[e]!==r)continue;let t=e*4,a=n.boxes;i=i===void 0?[a[t],a[t+1],a[t+2],a[t+3]]:[Math.min(i[0],a[t]),Math.min(i[1],a[t+1]),Math.max(i[2],a[t+2]),Math.max(i[3],a[t+3])]}return i}function Ar(e,t,n,r,i){let a=wr(e,t);if(a===void 0)return;let{rivers:o,minOrder:s}=a,c=i,l;for(let e=0;e<o.lines.count;e+=1){let t=o.order[e],a=o.names[o.name[e]];if(t<s||a===``)continue;let u=e*4;if(n<o.boxes[u]-i||n>o.boxes[u+2]+i||r<o.boxes[u+1]-i||r>o.boxes[u+3]+i)continue;let d=gn(o.lines,e,n,r);d<c&&(c=d,l={name:a,order:t})}return l}var jr={id:`rivers`,icon:`mdi:waves`,minScale:0,clipped:!1,chunks:e=>e>=F.riversDetail?[`rivers-detail`]:[],draw:Dr};function Mr(e){let{ctx:t,store:n,palette:r,shapes:i,scale:a}=e,o=a>=F.terrainDetail?n.terrainDetail:void 0,s=o??n.overview?.terrain;if(s===void 0)return;let c=o===void 0?`overview`:`detail`;s.bands.forEach((e,n)=>{t.fillStyle=r.band(s.levels[n]),t.fill(i.get(`terrain:${c}:${n}`,t=>fn(t,e)),`evenodd`)})}var Nr=[{id:`terrain`,icon:`mdi:image-filter-hdr`,minScale:0,clipped:!0,chunks:e=>e>=F.terrainDetail?[`terrain-detail`]:[],draw:Mr},gr,vr,jr,fr,dr,ur,Dn,En,yr,br];if(Nr.map(e=>e.id).join()!==Ge.join())throw Error(`the layer registry and LAYER_IDS have drifted apart`);function Pr(e,t){let n=/* @__PURE__ */ new Set([`base`]);t>=F.fineBorders&&n.add(`borders`);for(let r of Nr)if(e.has(r.id))for(let e of r.chunks(t))n.add(e);return Nn.filter(e=>n.has(e))}function Fr(e,t,n){return e.detail===void 0?!1:n>=F.fineBorders||t.has(`districts`)||t.has(`municipalities`)}var Ir=e=>typeof e==`number`&&Number.isFinite(e),Lr=(e,t)=>Ir(e)&&Ir(t)&&(e!==0||t!==0)?{latitude:e,longitude:t}:null,Rr=e=>Lr(e?.config?.latitude,e?.config?.longitude);function zr(e,t,n){if(t===`home`)return Rr(e);if(t===`device`)return n??Rr(e);let r=e?.states?.[t];return r===void 0?null:Lr(r.attributes.latitude,r.attributes.longitude)??(r.state===`home`?Rr(e):null)}function Br(e,t,n){let r=zr(e,t,n);return r===null?``:`${r.latitude},${r.longitude}`}var Vr={pitch:0,bearing:0},Hr=Math.PI/180,Ur=65*Hr,Wr=55*Hr,Gr=36*Hr;function Kr(e){return Math.min(3,Math.max(1.6,3/Math.max(e,1)**.4))}var qr=e=>e.pitch<1e-4&&Math.abs(Jr(e.bearing))<1e-4;function Jr(e){let t=e%(2*Math.PI);return t>Math.PI?t-2*Math.PI:t<=-Math.PI?t+2*Math.PI:t}function Yr(e,t,n){return{pitch:Math.min(Math.max(e.pitch+t,0),Ur),bearing:Jr(e.bearing+n)}}var Xr=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function Zr(e,t,n,r){return e===void 0?0:Kn(e,t,n)/585*r}var Qr=class{constructor(e,t,n,r){this.size=n,this.scale=e.k,this.stretch=Kr(e.k/Zt(n));let{pitch:i,bearing:a}=t,o=[Math.sin(a),-Math.cos(a)];this.forward=[o[0]*Math.sin(i),o[1]*Math.sin(i),-Math.cos(i)],this.right=[Math.cos(a),Math.sin(a),0],this.down=[-o[0]*Math.cos(i),-o[1]*Math.cos(i),-Math.sin(i)],this.focal=n.height/2/Math.tan(Gr/2);let s=this.focal/e.k;this.distance=s;let c=[e.x,e.y,Zr(r,e.x,e.y,this.stretch)],l=[c[0]-this.forward[0]*s,c[1]-this.forward[1]*s,c[2]-this.forward[2]*s];l[2]=Math.max(l[2],Zr(r,l[0],l[1],this.stretch)+s*.08),this.eye=l,this.near=Math.max(s*.02,.02),this.far=s*6+P*2}matrix(){let{eye:e,forward:t,right:n,down:r,near:i,far:a}=this,o=this.focal/(this.size.width/2),s=this.focal/(this.size.height/2),c=(a+i)/(a-i),l=-2*a*i/(a-i),u=[[o*n[0],o*n[1],o*n[2],-o*Xr(n,e)],[-s*r[0],-s*r[1],-s*r[2],s*Xr(r,e)],[c*t[0],c*t[1],c*t[2],-c*Xr(t,e)+l],[t[0],t[1],t[2],-Xr(t,e)]],d=/* @__PURE__ */ new Float32Array(16);for(let e=0;e<4;e+=1)for(let t=0;t<4;t+=1)d[t*4+e]=u[e][t];return d}projectGround(e,t,n){return this.project(t,n,Zr(e,t,n,this.stretch))}project(e,t,n){let r=[e-this.eye[0],t-this.eye[1],n-this.eye[2]],i=Xr(r,this.forward);return i<this.near?null:[this.size.width/2+this.focal*Xr(r,this.right)/i,this.size.height/2+this.focal*Xr(r,this.down)/i]}ray(e,t){let n=(e-this.size.width/2)/this.focal,r=(t-this.size.height/2)/this.focal,{forward:i,right:a,down:o}=this,s=[i[0]+a[0]*n+o[0]*r,i[1]+a[1]*n+o[1]*r,i[2]+a[2]*n+o[2]*r],c=Math.hypot(...s);return[s[0]/c,s[1]/c,s[2]/c]}pick(e,t,n){let r=this.ray(e,t),i=e=>[this.eye[0]+r[0]*e,this.eye[1]+r[1]*e,this.eye[2]+r[2]*e],a=e=>{let t=i(e);return t[2]-Zr(n,t[0],t[1],this.stretch)},o=Math.max(.4,this.near),s=this.near;if(a(s)<0)return null;for(let e=s+o;e<this.far;e+=o){if(a(e)<=0){let t=s,n=e;for(;n-t>.01;){let e=(t+n)/2;a(e)>0?t=e:n=e}let r=i(n);return r[0]<0||r[1]<0||r[0]>1e3||r[1]>530?null:[r[0],r[1]]}if(s=e,r[2]>=0&&i(e)[2]>this.eye[2]+1)return null}return null}};function $r(e,t,n,r,i){let{pitch:a,bearing:o}=t,s=[Math.sin(o),-Math.cos(o)],c=[Math.cos(o),Math.sin(o)],l=i/(e.k*Math.cos(a));return ti({x:e.x-c[0]*r/e.k+s[0]*l,y:e.y-c[1]*r/e.k+s[1]*l,k:e.k},n)}function ei(e,t,n){return ti({...e,k:e.k*n},t)}function ti(e,t){let n=Zt(t);return{x:Math.min(Math.max(e.x,0),P),y:Math.min(Math.max(e.y,0),530),k:Math.min(Math.max(e.k,n),n*40)}}var ni=6,ri=30,ii=.006,ai=.006,oi=10,si=.21,ci=class{constructor(){this.pointers=/* @__PURE__ */ new Map,this.travelled=0,this.pinched=!1,this.lastTap=null,this.twoFingers=`undecided`,this.starts=/* @__PURE__ */ new Map,this.twist=0,this.turning=!1}get active(){return this.pointers.size>0}down(e,t,n){this.pointers.size===0&&(this.travelled=0,this.pinched=!1),this.pointers.set(e,{x:t,y:n}),this.pointers.size>1&&(this.pinched=!0),this.pointers.size===2&&(this.twoFingers=`undecided`,this.starts=new Map([...this.pointers].map(([e,t])=>[e,{...t}])),this.twist=0,this.turning=!1)}movePose(e,t,n,r,i,a){let o=this.pointers.get(e);if(o===void 0)return null;let{camera:s,orientation:c}=r,l=qr(c);if(this.pointers.size===1){let[e,u]=this.drag(o,t,n);return this.travelled<=ni?r:a?{camera:s,orientation:Yr(c,-u*ii,-e*ai)}:{camera:l?sn(s,i,e,u):$r(s,c,i,e,u),orientation:c}}if(this.pointers.size!==2)return r;let u=this.spread(),d=n-o.y;o.x=t,o.y=n;let f=this.spread();if(this.twoFingers===`undecided`&&(this.twoFingers=this.decide()),this.twoFingers===`undecided`)return r;if(this.twoFingers===`tilt`)return{camera:s,orientation:Yr(c,-d/2*ii,0)};let p=c,m=f.angle-u.angle,h=Math.atan2(Math.sin(m),Math.cos(m));this.turning?p=Yr(c,0,-h):(this.twist+=h,Math.abs(this.twist)>si&&(this.turning=!0,p=Yr(c,0,-this.twist)));let g=u.distance>0?f.distance/u.distance:1;return l&&qr(p)?{camera:sn(on(s,i,u.x,u.y,g),i,f.x-u.x,f.y-u.y),orientation:p}:{camera:$r(ei(s,i,g),p,i,f.x-u.x,f.y-u.y),orientation:p}}decide(){let[e,t]=[...this.pointers].map(([e,t])=>{let n=this.starts.get(e)??t;return{dx:t.x-n.x,dy:t.y-n.y}});if(Math.max(Math.hypot(e.dx,e.dy),Math.hypot(t.dx,t.dy))<oi)return`undecided`;let n=e=>Math.abs(e.dy)>1.5*Math.abs(e.dx);return n(e)&&n(t)&&Math.sign(e.dy)===Math.sign(t.dy)?`tilt`:`pinch`}drag(e,t,n){let r=t-e.x,i=n-e.y;return e.x=t,e.y=n,this.travelled+=Math.abs(r)+Math.abs(i),[r,i]}move(e,t,n,r,i){let a=this.pointers.get(e);if(a===void 0)return null;if(this.pointers.size===1){let[e,o]=this.drag(a,t,n);return this.travelled>ni?sn(r,i,e,o):r}if(this.pointers.size!==2)return r;let o=this.spread();a.x=t,a.y=n;let s=this.spread();return sn(on(r,i,o.x,o.y,o.distance>0?s.distance/o.distance:1),i,s.x-o.x,s.y-o.y)}up(e,t,n){let r=this.pointers.get(e);if(r===void 0||(this.pointers.delete(e),t||this.pinched||this.travelled>ni||this.pointers.size>0))return`none`;let i=this.lastTap;return i!==null&&n-i.time<=320&&Math.hypot(r.x-i.x,r.y-i.y)<=ri?(this.lastTap=null,`double-tap`):(this.lastTap={x:r.x,y:r.y,time:n},`tap`)}reset(){this.pointers.clear()}spread(){let[e,t]=[...this.pointers.values()];return{x:(e.x+t.x)/2,y:(e.y+t.y)/2,distance:Math.hypot(e.x-t.x,e.y-t.y),angle:Math.atan2(t.y-e.y,t.x-e.x)}}},B=1.6,li={ArrowLeft:{kind:`pan`,dx:64,dy:0},ArrowRight:{kind:`pan`,dx:-64,dy:0},ArrowUp:{kind:`pan`,dx:0,dy:64},ArrowDown:{kind:`pan`,dx:0,dy:-64},"+":{kind:`zoom`,factor:B},"=":{kind:`zoom`,factor:B},"-":{kind:`zoom`,factor:1/B},0:{kind:`reset`},Enter:{kind:`identify`}},ui=10*Math.PI/180,di=15*Math.PI/180,fi={ArrowUp:{kind:`orient`,pitch:ui,bearing:0},ArrowDown:{kind:`orient`,pitch:-ui,bearing:0},ArrowLeft:{kind:`orient`,pitch:0,bearing:di},ArrowRight:{kind:`orient`,pitch:0,bearing:-di}};function pi(e,t=!1,n=!1){return t&&n&&fi[e]!==void 0?fi[e]:li[e]??null}function mi(e){return Math.exp(-Math.max(-120,Math.min(120,e))*.004)}var hi={background:[255,255,255],text:[33,33,33],muted:[114,114,114],accent:[3,169,244],dark:!1,font:`Roboto, Noto, sans-serif`},gi={background:[28,28,28],text:[225,225,225],muted:[155,155,155],accent:[3,169,244],dark:!0,font:`Roboto, Noto, sans-serif`},_i=e=>Math.round(Math.min(255,Math.max(0,e))),V=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],H=(e,t=1)=>t>=1?`rgb(${_i(e[0])}, ${_i(e[1])}, ${_i(e[2])})`:`rgba(${_i(e[0])}, ${_i(e[1])}, ${_i(e[2])}, ${t})`;function vi(e){let t=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(e.trim());if(t)return t[4]!==void 0&&yi(t[4])<.5?null:[Number(t[1]),Number(t[2]),Number(t[3])];let n=/^color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/.exec(e.trim());return n?n[4]!==void 0&&yi(n[4])<.5?null:[Number(n[1])*255,Number(n[2])*255,Number(n[3])*255]:null}var yi=e=>e.endsWith(`%`)?Number(e.slice(0,-1))/100:Number(e),bi=400,xi=300,Si=[236,152,54],Ci=[214,140,62],wi=[30,84,160],Ti=[250,220,120],Ei=[196,170,92],Di=[111,157,198],Oi=[92,148,204],ki=[236,244,250];function Ai(e){let{background:t,text:n,dark:r}=e,i=r?Oi:Di,a=V(V(t,n,r?.09:.065),i,.05),o=r?[214,226,236]:[52,64,74];return{dark:r,font:e.font,land:H(a),water:H(i),waterLabel:H(V(i,n,r?.35:.42)),glacier:H(r?V(ki,t,.08):ki),outline:H(V(a,n,.72)),province:H(V(a,n,.58)),district:H(V(a,n,.44)),municipality:H(V(a,n,.3)),label:H(n),labelMuted:H(V(e.muted,n,.25)),halo:H(a,.82),accent:H(e.accent),accentFill:H(e.accent,.18),motorway:H(r?Ci:Si),motorwayCasing:H(r?V(Ci,t,.55):V(Si,[60,30,0],.45)),road:H(r?Ei:Ti),roadCasing:H(r?V(Ei,t,.55):V(Ti,[70,50,0],.5)),shield:H(wi),shieldText:`rgb(255, 255, 255)`,mainShield:H(r?V(t,n,.85):[255,255,255]),mainShieldText:H(r?t:[40,40,40]),band:e=>{let t=Math.max(0,(e-bi)/xi+1);return H(V(a,o,1-.948**t))}}}var ji={background:`--amc-background`,text:`--amc-text`,muted:`--amc-muted`,accent:`--amc-accent`};function Mi(e,t){if(!e.isConnected)return null;e.style.setProperty(`transition`,`none`,`important`);let n=t=>(e.style.color=`var(${t})`,vi(getComputedStyle(e).color)),r=t?gi:hi,i=n(ji.text),a=n(ji.accent),o=n(ji.muted),s=n(ji.background)??r.background,c=getComputedStyle(e).fontFamily||r.font;return e.style.color=``,i===null||a===null?null:{background:s,text:i,muted:o??i,accent:a,dark:t,font:c}}var Ni=`#version 300 es
uniform highp sampler2D u_height;
uniform mat4 u_matrix;
uniform int u_stride;
uniform ivec2 u_grid;
uniform float u_zscale;
uniform vec2 u_map;
out vec2 v_uv;
out vec3 v_normal;

float heightAt(ivec2 cell) {
  return texelFetch(u_height, clamp(cell, ivec2(0), u_grid - 1), 0).r * u_zscale;
}

void main() {
  ivec2 cell = ivec2((gl_VertexID >> 1) * u_stride, (gl_InstanceID + (gl_VertexID & 1)) * u_stride);
  cell = min(cell, u_grid - 1);
  vec2 at = vec2(cell) + 0.5;
  ivec2 dx = ivec2(u_stride, 0);
  ivec2 dy = ivec2(0, u_stride);
  float run = 2.0 * float(u_stride);
  v_normal = vec3(
    (heightAt(cell - dx) - heightAt(cell + dx)) / run,
    (heightAt(cell - dy) - heightAt(cell + dy)) / run,
    1.0
  );
  v_uv = at / u_map;
  gl_Position = u_matrix * vec4(at, heightAt(cell), 1.0);
}
`,Pi=`#version 300 es
precision mediump float;
uniform sampler2D u_drape;
uniform vec3 u_light;
uniform float u_shade;
uniform vec3 u_shadow;
in vec2 v_uv;
in vec3 v_normal;
out vec4 colour;

void main() {
  vec4 map = texture(u_drape, v_uv);
  // Abroad: the flat map draws nothing there.
  if (map.a < 0.5) discard;
  float light = dot(normalize(v_normal), u_light);
  // Flat ground keeps its colour; slopes facing the light brighten, the
  // others turn towards the shadow colour, black unless the theme says.
  float shade = 1.0 + u_shade * (light - u_light.z);
  colour = vec4(map.rgb / map.a * shade + u_shadow * max(1.0 - shade, 0.0), 1.0);
}
`,Fi=`
uniform highp sampler2D u_height;
uniform ivec2 u_grid;
uniform int u_stride;
uniform float u_zscale;
uniform float u_lift;

float texel(ivec2 cell) {
  return texelFetch(u_height, clamp(cell, ivec2(0), u_grid - 1), 0).r;
}

float groundAt(vec2 at) {
  float s = float(u_stride);
  vec2 f = (at - 0.5) / s;
  vec2 base = floor(f);
  vec2 t = f - base;
  ivec2 c = ivec2(base) * u_stride;
  ivec2 right = ivec2(u_stride, 0);
  ivec2 down = ivec2(0, u_stride);
  // The mesh's strip runs top, bottom, top, bottom: its triangles meet on
  // the diagonal from the bottom-left corner to the top-right one.
  float h;
  if (t.x + t.y <= 1.0) {
    float h00 = texel(c);
    h = h00 + (texel(c + right) - h00) * t.x + (texel(c + down) - h00) * t.y;
  } else {
    float h11 = texel(c + right + down);
    h = h11 + (texel(c + down) - h11) * (1.0 - t.x) + (texel(c + right) - h11) * (1.0 - t.y);
  }
  return h * u_zscale + u_lift;
}
`,Ii=`#version 300 es
uniform mat4 u_matrix;
uniform vec2 u_half;
uniform float u_width;
in vec4 a_segment;
out float v_across;
${Fi}
void main() {
  float along = float(gl_VertexID >> 1);
  float side = float(gl_VertexID & 1) * 2.0 - 1.0;
  vec4 a = u_matrix * vec4(a_segment.xy, groundAt(a_segment.xy), 1.0);
  vec4 b = u_matrix * vec4(a_segment.zw, groundAt(a_segment.zw), 1.0);
  if (a.w <= 0.0 || b.w <= 0.0) {
    // Behind the eye: nothing to draw.
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    v_across = 0.0;
    return;
  }
  vec2 sa = a.xy / a.w * u_half;
  vec2 sb = b.xy / b.w * u_half;
  vec2 d = sb - sa;
  float len = length(d);
  vec2 dir = len > 1e-4 ? d / len : vec2(1.0, 0.0);
  vec2 normal = vec2(-dir.y, dir.x);
  float reach = u_width * 0.5 + 1.0;
  vec4 end = along > 0.5 ? b : a;
  vec2 at = (along > 0.5 ? sb : sa) + normal * side * reach + dir * (along * 2.0 - 1.0) * u_width * 0.5;
  v_across = side * reach;
  gl_Position = vec4(at / u_half * end.w, end.z, end.w);
}
`,Li=`#version 300 es
// highp: u_width is shared with the vertex shader, and a uniform must have
// the same precision in both or the program does not link.
precision highp float;
uniform vec3 u_colour;
uniform float u_width;
uniform float u_alpha;
in float v_across;
out vec4 colour;

void main() {
  // Full inside the line, fading over the last pixel: lines thinner than a
  // pixel come out fainter, not jagged.
  float cover = clamp(u_width * 0.5 + 0.5 - abs(v_across), 0.0, 1.0) * min(u_width, 1.0) * u_alpha;
  if (cover <= 0.0) discard;
  colour = vec4(u_colour * cover, cover);
}
`,Ri=`#version 300 es
uniform mat4 u_matrix;
in vec2 a_point;
${Fi}
void main() {
  gl_Position = u_matrix * vec4(a_point, groundAt(a_point), 1.0);
}
`,zi=`#version 300 es
precision mediump float;
uniform vec3 u_colour;
out vec4 colour;

void main() {
  colour = vec4(u_colour, 1.0);
}
`,Bi=e=>e.scale<1?2:1,Vi=(()=>{let e=40*Math.PI/180,t=[-Math.cos(e)/Math.SQRT2,-Math.cos(e)/Math.SQRT2,Math.sin(e)];return new Float32Array(t)})();function Hi(e,t,n){let r=e.createProgram();if(r===null)throw Error(`no program`);if(e.attachShader(r,Wi(e,e.VERTEX_SHADER,t)),e.attachShader(r,Wi(e,e.FRAGMENT_SHADER,n)),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(`program: ${e.getProgramInfoLog(r)??`did not link`}`);return r}var Ui=(e,t,n)=>Object.fromEntries(n.map(n=>[n,e.getUniformLocation(t,n)]));function Wi(e,t,n){let r=e.createShader(t);if(r===null)throw Error(`no shader`);if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(`shader: ${e.getShaderInfoLog(r)??`did not compile`}`);return r}var Gi=class e{static create(t){let n=null;try{n=t.getContext(`webgl2`,{alpha:!0,antialias:!0,premultipliedAlpha:!0,stencil:!0})}catch{n=null}if(n===null||!(n instanceof WebGL2RenderingContext))return null;try{return new e(t,n)}catch(e){return console.warn(`[austria-map-card] no 3D view:`,e),null}}constructor(e,t){this.lines=/* @__PURE__ */ new Map,this.fills=/* @__PURE__ */ new Map,this.drapeKey=``,this.lostContext=!1,this.gl=t;let n=Hi(t,Ni,Pi);this.program=n,this.uniforms=Ui(t,n,[`u_height`,`u_matrix`,`u_stride`,`u_grid`,`u_zscale`,`u_map`,`u_drape`,`u_light`,`u_shade`,`u_shadow`]),this.lineProgram=Hi(t,Ii,Li),this.lineUniforms=Ui(t,this.lineProgram,[`u_height`,`u_matrix`,`u_grid`,`u_stride`,`u_zscale`,`u_lift`,`u_half`,`u_width`,`u_colour`,`u_alpha`]),this.fillProgram=Hi(t,Ri,zi),this.fillUniforms=Ui(t,this.fillProgram,[`u_height`,`u_matrix`,`u_grid`,`u_stride`,`u_zscale`,`u_lift`,`u_colour`]);let r=()=>{let e=t.createTexture();if(e===null)throw Error(`no texture`);return e};this.heights=r(),this.drape=r(),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lostContext=!0})}get lost(){return this.lostContext||this.gl.isContextLost()}setRelief(e){if(this.relief===e)return;let{gl:t}=this;this.relief=e,t.bindTexture(t.TEXTURE_2D,this.heights),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.R32F,e.columns,e.rows,0,t.RED,t.FLOAT,e.metres),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.NEAREST)}setDrape(e,t){if(t===this.drapeKey)return;let{gl:n}=this;this.drapeKey=t,n.bindTexture(n.TEXTURE_2D,this.drape),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let r=n.getExtension(`EXT_texture_filter_anisotropic`);if(r!==null){let e=n.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT);n.texParameterf(n.TEXTURE_2D,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,e))}}resize(e,t,n,r){let i=Math.min(r||1,2),a=Math.max(1,Math.round(t*i)),o=Math.max(1,Math.round(n*i));e.width!==a&&(e.width=a),e.height!==o&&(e.height=o)}clear(e=null){let{gl:t}=this;e===null?t.clearColor(0,0,0,0):t.clearColor(e[0]/255,e[1]/255,e[2]/255,1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT|t.STENCIL_BUFFER_BIT)}lineBuffer(e){let t=this.lines.get(e.key);if(t!==void 0)return t;let{gl:n}=this,r=e.segments();if(r.length===0)return null;let i=n.createVertexArray(),a=n.createBuffer();if(i===null||a===null)return null;n.bindVertexArray(i),n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW);let o=n.getAttribLocation(this.lineProgram,`a_segment`);n.enableVertexAttribArray(o),n.vertexAttribPointer(o,4,n.FLOAT,!1,0,0),n.vertexAttribDivisor(o,1),n.bindVertexArray(null);let s={vao:i,buffer:a,count:r.length/4};return this.lines.set(e.key,s),s}fillBuffer(e){let t=this.fills.get(e.key);if(t!==void 0)return t;let{gl:n}=this,r=e.triangles();if(r.length===0)return null;let i=n.createVertexArray(),a=n.createBuffer();if(i===null||a===null)return null;n.bindVertexArray(i),n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,r,n.STATIC_DRAW);let o=n.getAttribLocation(this.fillProgram,`a_point`);n.enableVertexAttribArray(o),n.vertexAttribPointer(o,2,n.FLOAT,!1,0,0),n.bindVertexArray(null);let s={vao:i,buffer:a,count:r.length/2};return this.fills.set(e.key,s),s}drawFills(e,t){let{gl:n,relief:r,fillUniforms:i}=this;if(r!==void 0&&t.length!==0){n.useProgram(this.fillProgram),n.enable(n.STENCIL_TEST),n.depthMask(!1),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.heights),n.uniform1i(i.u_height,0),n.uniformMatrix4fv(i.u_matrix,!1,e.matrix()),n.uniform2i(i.u_grid,r.columns,r.rows),n.uniform1i(i.u_stride,Bi(e)),n.uniform1f(i.u_zscale,e.stretch/585),n.uniform1f(i.u_lift,e.distance*.0015);for(let e of t){let t=this.fillBuffer(e);t!==null&&(n.bindVertexArray(t.vao),n.clear(n.STENCIL_BUFFER_BIT),n.disable(n.DEPTH_TEST),n.colorMask(!1,!1,!1,!1),n.stencilFunc(n.ALWAYS,0,1),n.stencilOp(n.KEEP,n.KEEP,n.INVERT),n.drawArrays(n.TRIANGLES,0,t.count),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.colorMask(!0,!0,!0,!0),n.stencilFunc(n.EQUAL,1,1),n.stencilOp(n.KEEP,n.KEEP,n.ZERO),n.uniform3f(i.u_colour,e.colour[0]/255,e.colour[1]/255,e.colour[2]/255),n.drawArrays(n.TRIANGLES,0,t.count))}n.bindVertexArray(null),n.disable(n.STENCIL_TEST),n.depthMask(!0),n.disable(n.DEPTH_TEST)}}drawLines(e,t){let{gl:n,relief:r,lineUniforms:i}=this;if(r===void 0||t.length===0)return;let a=n.drawingBufferHeight/Math.max(e.size.height,1);n.useProgram(this.lineProgram),n.enable(n.DEPTH_TEST),n.depthFunc(n.LEQUAL),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.heights),n.uniform1i(i.u_height,0),n.uniformMatrix4fv(i.u_matrix,!1,e.matrix()),n.uniform2i(i.u_grid,r.columns,r.rows),n.uniform1i(i.u_stride,Bi(e)),n.uniform1f(i.u_zscale,e.stretch/585),n.uniform1f(i.u_lift,e.distance*.0015),n.uniform2f(i.u_half,n.drawingBufferWidth/2,n.drawingBufferHeight/2);for(let e of t){let t=this.lineBuffer(e);t!==null&&(n.uniform1f(i.u_width,e.width*a),n.uniform1f(i.u_alpha,e.alpha??1),n.uniform3f(i.u_colour,e.colour[0]/255,e.colour[1]/255,e.colour[2]/255),n.bindVertexArray(t.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,t.count))}n.bindVertexArray(null),n.depthMask(!0),n.disable(n.BLEND),n.disable(n.DEPTH_TEST)}draw(e,t=[],n=[],r=null,i=[0,0,0]){let{gl:a,relief:o,uniforms:s}=this;if(a.viewport(0,0,a.drawingBufferWidth,a.drawingBufferHeight),this.clear(r),o===void 0||this.drapeKey===``||this.lost)return;a.enable(a.DEPTH_TEST),a.useProgram(this.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,this.heights),a.uniform1i(s.u_height,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.drape),a.uniform1i(s.u_drape,1);let c=Bi(e);a.uniformMatrix4fv(s.u_matrix,!1,e.matrix()),a.uniform1i(s.u_stride,c),a.uniform2i(s.u_grid,o.columns,o.rows),a.uniform1f(s.u_zscale,e.stretch/585),a.uniform2f(s.u_map,P,530),a.uniform3fv(s.u_light,Vi),a.uniform1f(s.u_shade,.45),a.uniform3f(s.u_shadow,i[0]/255,i[1]/255,i[2]/255);let l=Math.ceil((o.columns-1)/c)+1,u=Math.ceil((o.rows-1)/c);a.drawArraysInstanced(a.TRIANGLE_STRIP,0,l*2,u),a.disable(a.DEPTH_TEST),this.drawFills(e,n),this.drawLines(e,t)}},U=106,Ki=(P-10*U)/2,qi=e=>e>=0&&e<10?String(e+1):``,Ji=e=>e>=0&&e<5?String.fromCharCode(65+e):``;function Yi(e,t,n){return[Math.ceil((e-n)/U),Math.floor((t-n)/U)]}function Xi(e,t,n,r,i){let a=e=>Math.round(e)+.5;e.save(),e.globalAlpha=i.lineAlpha,e.strokeStyle=i.line,e.lineWidth=1,e.beginPath();let[o,s]=Yi(r[0],r[2],Ki);for(let r=o;r<=s;r+=1){let i=a(nn(t,n,Ki+r*U,0)[0]);e.moveTo(i,0),e.lineTo(i,n.height)}let[c,l]=Yi(r[1],r[3],0);for(let r=c;r<=l;r+=1){let i=a(nn(t,n,0,r*U)[1]);e.moveTo(0,i),e.lineTo(n.width,i)}e.stroke(),e.restore()}function Zi(e,t,n,r,i,a){let{width:o,height:s}=n;e.save(),e.fillStyle=i.ruler,e.fillRect(0,s-16,o,16),e.fillRect(o-16,0,16,s-16),e.font=`600 10px ${a}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=i.text,e.strokeStyle=i.text,e.lineWidth=1,e.globalAlpha=1;let c=o-16,l=s-16;e.beginPath();let[u,d]=Yi(r[0],r[2],Ki);for(let r=u-1;r<=d;r+=1){let i=nn(t,n,Ki+r*U,0)[0],a=i+U*t.k;i>0&&i<c&&(e.moveTo(Math.round(i)+.5,l),e.lineTo(Math.round(i)+.5,s));let o=Math.max(i,0),u=Math.min(a,c),d=qi(r);d!==``&&u-o>=14&&e.fillText(d,(o+u)/2,s-8+.5)}let[f,p]=Yi(r[1],r[3],0);for(let r=f-1;r<=p;r+=1){let i=nn(t,n,0,r*U)[1],a=i+U*t.k;i>0&&i<l&&(e.moveTo(c,Math.round(i)+.5),e.lineTo(o,Math.round(i)+.5));let s=Math.max(i,0),u=Math.min(a,l),d=Ji(r);d!==``&&u-s>=12&&e.fillText(d,o-8,(s+u)/2+.5)}e.globalAlpha=.55,e.stroke(),e.restore()}function Qi(e){return{x:0,y:0,w:e.width-16,h:e.height-16}}function $i(){let e=Ki+10*U,t=[];for(let e=0;e<=10;e+=1){let n=Ki+e*U;t.push(n,0,n,530)}for(let n=0;n<=5;n+=1)t.push(Ki,n*U,e,n*U);let n=t.length/4;return{xy:Float32Array.from(t),start:Uint32Array.from({length:n+1},(e,t)=>t*2),count:n,closed:!1}}function ea(e,t,n){let r=!1;for(let i of e){let e=i.length,a=i[e-2],o=i[e-1];for(let s=0;s<e;s+=2){let e=i[s],c=i[s+1];c>n!=o>n&&t<(a-e)*(n-c)/(o-c)+e&&(r=!r),a=e,o=c}}return r}function ta(e,t){let n=W($i(),()=>!0),r=[];for(let i=0;i<n.length;i+=4){let[a,o,s,c]=n.subarray(i,i+4);(Kn(t,a,o)===0&&Kn(t,s,c)===0||ea(e,(a+s)/2,(o+c)/2))&&r.push(a,o,s,c)}return Float32Array.from(r)}function na(e,t,n,r){let i=[],a=(e,t)=>{if(e===t)return;let n=Math.min(e,t),r=Math.max(e,t);for(let a=Math.floor(n)+1;a<r;a+=1)i.push((a-e)/(t-e))};return a(e-.5,n-.5),a(t-.5,r-.5),a(e+t,n+r),i.sort((e,t)=>e-t),i}function W(e,t,n=e.closed){let{xy:r,start:i}=e,a=[],o=(e,t,n,r)=>{let i=0;for(let o of[...na(e,t,n,r),1])o-i<1e-6||(a.push(e+(n-e)*i,t+(r-t)*i,e+(n-e)*o,t+(r-t)*o),i=o)};for(let a=0;a<e.count;a+=1){if(!t(a))continue;let e=i[a],s=i[a+1];for(let t=e;t+1<s;t+=1)o(r[t*2],r[t*2+1],r[t*2+2],r[t*2+3]);n&&s-e>2&&o(r[(s-1)*2],r[(s-1)*2+1],r[e*2],r[e*2+1])}return Float32Array.from(a)}function ra(e){let t=e.reduce((e,t)=>e+t.length/2,0),n=new Float32Array(t*2),r=new Uint32Array(e.length+1),i=0;return e.forEach((e,t)=>{r[t]=i,n.set(e,i*2),i+=e.length/2}),r[e.length]=i,{xy:n,start:r,count:e.length,closed:!0}}var G=e=>vi(e)??[0,0,0];function ia(e,t,n,r,i){let a=[];if(t.has(`rivers`)){let t=wr(e,n);if(t!==void 0){let{rivers:e}=t;for(let r=t.minOrder;r<=9;r+=1)a.push({key:`rivers:${t.set}:${r}`,segments:()=>W(e.lines,t=>e.order[t]===r),colour:G(i.water),width:I(Cr[r]??.45,n)})}}let o=[i.outline,i.province,i.district,i.municipality],s=(e,t,r)=>{a.push({key:t,segments:r,colour:G(o[e]),width:I(or[e],n)})},c=Fr(e,t,n)&&e.detail!==void 0;if(t.has(`municipalities`)&&n>=F.municipalities&&e.municipalArcs!==void 0){let t=e.municipalArcs;s(3,`borders:municipal`,()=>W(t.lines,()=>!0))}if(c){let n=e.detail,r=[0,1,2].filter(e=>e===0||(e===1?t.has(`provinces`):t.has(`districts`)));for(let e of r.reverse())s(e,`borders:fine:${e}`,()=>W(n.arcs.lines,t=>n.level[t]===e))}else if(e.overview!==void 0){let{arcs:n}=e.overview;t.has(`provinces`)&&s(1,`borders:coarse:1`,()=>W(n.lines,e=>n.a[e]>=0)),s(0,`borders:coarse:0`,()=>W(n.lines,e=>n.a[e]<0))}let l=[];for(let r of[`main`,`motorway`]){let a=t.has(vn[r])?yn(e,r):void 0;if(a===void 0)continue;let o=_n[r],s=`roads:${r}`,c=()=>W(a.lines,()=>!0);n<o.fullFrom?l.push({key:s,segments:c,colour:G(o.casingColour(i)),width:o.thin}):(l.push({key:s,segments:c,colour:G(o.casingColour(i)),width:I(o.casing,n)}),l.push({key:s,segments:c,colour:G(o.fill(i)),width:I(o.width,n)}))}let u=a.findIndex(e=>e.key.startsWith(`borders:`)&&e.key.endsWith(`:0`));if(a.splice(u<0?a.length:u,0,...l),i.grid!==void 0){let{overview:t,relief:n}=e,r=t!==void 0&&n!==void 0;a.push({key:r?`grid:relief`:`grid`,segments:()=>r?ta(t.country,n):W($i(),()=>!0),colour:G(i.grid.line),width:1,alpha:i.grid.lineAlpha})}let d=G(i.accent);if(r?.kind===`road`){let t=Sn(e,r.ref);if(t!==void 0){let e=new Set(t.which);a.push({key:`selected:road:${r.ref}`,segments:()=>W(t.lines,t=>e.has(t)),colour:d,width:I(3.2,n)})}}else if(r?.kind===`river`){let t=Or(e,n,r.name);if(t!==void 0){let e=new Set(t.which);a.push({key:`selected:river:${r.name}:${n>=F.riversDetail?`detail`:`overview`}:${e.size}`,segments:()=>W(t.lines,t=>e.has(t)),colour:d,width:I(2.6,n)})}}else if(r!==null&&r.kind!==`city`&&r.kind!==`peak`){let t=r.kind===`province`?c?e.detail?.provinceIndex:e.overview?.index:r.kind===`district`?e.detail?.districtIndex:e.municipalityIndex;t!==void 0&&a.push({key:`selected:${r.kind}:${r.row}:${c?`fine`:`coarse`}`,segments:()=>W(ra(t.rings(r.row)),()=>!0),colour:d,width:2})}return a}function aa(e){let{xy:t,start:n}=e,r=[];for(let i=0;i<e.count;i+=1){let e=n[i],a=n[i+1],o=t[e*2],s=t[e*2+1];for(let n=e+1;n+1<a;n+=1)r.push(o,s,t[n*2],t[n*2+1],t[n*2+2],t[n*2+3])}return Float32Array.from(r)}function oa(e,t,n){let r=[],i=e.lakes;return t.has(`lakes`)&&i!==void 0&&r.push({key:`fill:lakes`,triangles:()=>aa(i.rings),colour:G(n.water)}),r}var sa=32,ca=64,la=[[7,.8],[26,.8],[60,.6]],ua=[[7,.18],[26,.17]],da=40,fa=8,pa=5,ma=e=>Math.min(sa,Math.max(1,2**Math.round(Math.log2(e))));function K(e,t){let n=(Math.imul(e+1,0x9e3779b1)^Math.imul(t+1,0x85ebca6b))>>>0;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}var ha=3,ga=.55;function _a(e,t){let[n,r]=[Math.floor(e/ha),Math.floor(t/ha)],i=e=>e*e*(3-2*e),[a,o]=[i(e/ha-n),i(t/ha-r)],s=e=>{let t=(t,i)=>K((r+i+1)*8192+n+t+1,e),i=t(0,0)*(1-a)+t(1,0)*a,s=t(0,1)*(1-a)+t(1,1)*a;return(i*(1-o)+s*o-.5)*2*ga};return[s(101),s(102)]}var va=e=>[(1-e)**2/2,.75-(e-.5)**2,e**2/2],ya=class{constructor(){this.lit=!1,this.sum=/* @__PURE__ */ new Float32Array(786432)}add(e,t,n,r){if(e<0||t<0||e>=512||t>=512||r===0)return;let i=(t*512+e)*3;for(let e=0;e<3;e+=1)this.sum[i+e]=this.sum[i+e]+n[e]/255*r;this.lit=!0}spot(e,t,n,r){let[i,a]=[Math.floor(e-.5),Math.floor(t-.5)],[o,s]=[e-.5-i,t-.5-a];this.add(i,a,n,r*(1-o)*(1-s)),this.add(i+1,a,n,r*o*(1-s)),this.add(i,a+1,n,r*(1-o)*s),this.add(i+1,a+1,n,r*o*s)}develop(){let{sum:e}=this,t=/* @__PURE__ */ new Uint8ClampedArray(1048576);for(let n=0,r=0;n<e.length;n+=3,r+=4){let i=Math.max(e[n],e[n+1],e[n+2]);if(i===0)continue;let a=.8*(1-Math.exp(-i*i*.12));for(let o=0;o<3;o+=1){let s=e[n+o]/i;t[r+o]=(s+(1-s)*a)*255}t[r+3]=(1-Math.exp(-i))*255}return t}};function ba(e,t,n,r,i){let{perUnit:a,columns:o,rows:s,town:c,levels:l}=e,u=512/n*a,d=n/a,[f,p]=[r*u,i*u],m=(e,t)=>e<0||t<0||e>=o||t>=s?0:l[t*o+e],h=new ya,g=e=>e%(c+1),_=e=>Math.floor(e/(c+1));if(n<fa){let e=.8*d**.8;for(let n=p;n<Math.min(p+u,s);n+=1)for(let r=f;r<Math.min(f+u,o);r+=1){let i=l[n*o+r];if(i===0)continue;let a=Math.floor((r-f)*d),s=Math.floor((n-p)*d),u=.5+K(n*o+r,0),m=g(i)/c;h.add(a,s,t.glow,e*u*(.5+.9*m)),h.add(a,s,t.core,e*u*2.2*m**3),h.add(a,s,t.road,e*.7*_(i))}return h.lit?h.develop():null}let v=(e,t)=>{let[n,r]=_a(e,t);return[e+n,t+r]},y=(e,t)=>{let n=t*o+e;return v(e+.04+.92*K(n,0),t+.04+.92*K(n,1))},b=(e,t,n,r)=>h.spot((e-f)*d,(t-p)*d,n,r),x=(e,n,r,i)=>{let[a,s]=[m(e,n),m(r,i)];if(a===0||s===0)return;let l=Math.min(_(a),_(s)),u=(g(a)+g(s))/2/c,f=(n*o+e)*9+(i-n)*3+(r-e);if(l===0&&K(f,5)<.3)return;let[p,h]=y(e,n),[v,x]=y(r,i),S=Math.max(2,Math.round(Math.hypot(v-p,x-h)*pa)),C=l>0?t.road:K(f,6)<.6*u?t.core:t.glow,w=(.24+1.5*u**2+.4*l)*(.35+1.5*K(f,7)**3)*.3*d;for(let e=0;e<S;e+=1){let t=(e+.5)/S;b(p+(v-p)*t,h+(x-h)*t,C,w)}};for(let e=p-2;e<=p+u+1;e+=1)for(let n=f-2;n<=f+u+1;n+=1){let r=m(n,e);if(r===0)continue;x(n,e,n+1,e),x(n,e,n,e+1);let[i,a]=[m(n+1,e),m(n,e+1)],s=K(e*o+n,4);i>0&&a>0&&m(n+1,e+1)>0&&s<.5&&(s<.25?x(n,e,n+1,e+1):x(n+1,e,n,e+1));let c=e*o+n;for(let i=0;i<1+g(r)/2;i+=1){let r=K(c,13+i*3)<.4?t.core:t.glow,[a,o]=v(n+.1+.8*K(c,11+i*3),e+.1+.8*K(c,12+i*3));b(a,o,r,.25*d*(.5+K(c,10)))}}let S=u+4,C=new Float32Array(S*S);for(let e=0;e<S;e+=1)for(let t=0;t<S;t+=1){let n=m(f+t-2,p+e-2);n>0&&(C[e*S+t]=.05+.6*(g(n)/c)**2.5)}let w=(e,t)=>{for(let n=t;n<t+5;n+=1)for(let t=e;t<e+5;t+=1)if(C[n*S+t]>0)return!0;return!1};for(let e=0;e<u;e+=1)for(let n=0;n<u;n+=1){if(!w(n,e))continue;let[r,i]=_a(f+n,p+e),[a,o]=_a(f+n+1,p+e),[s,c]=_a(f+n,p+e+1),[l,u]=_a(f+n+1,p+e+1);for(let f=0;f<d;f+=1){let p=(f+.5)/d;for(let m=0;m<d;m+=1){let g=(m+.5)/d,_=(r*(1-g)+a*g)*(1-p)+(s*(1-g)+l*g)*p,v=(i*(1-g)+o*g)*(1-p)+(c*(1-g)+u*g)*p,[y,b]=[n+2+g-_,e+2+p-v],[x,w]=[Math.floor(y),Math.floor(b)],T=va(y-x),E=va(b-w),D=0;for(let e=0;e<3;e+=1){let t=(w+e-1)*S+x-1;D+=E[e]*(T[0]*C[t]+T[1]*C[t+1]+T[2]*C[t+2])}h.add(n*d+m,e*d+f,t.glow,D)}}}return h.lit?h.develop():null}function xa(e,t,n,r){let i=r(512,512),a=r(640,640),[o,s]=[i.getContext(`2d`),a.getContext(`2d`)];if(o===null||s===null)return null;let c=o.createImageData(512,512);c.data.set(e),o.putImageData(c,0,0),s.globalCompositeOperation=`lighter`,s.shadowOffsetX=1024;for(let[e,r]of n)s.shadowBlur=e,s.shadowColor=H(t,r),s.drawImage(i,-960,ca);return s.shadowColor=`transparent`,s.drawImage(i,ca,ca),a}var Sa=class{constructor(e,t,n){this.tiles=/* @__PURE__ */ new Map,this.grid=e,this.lights=t,this.createCanvas=n}draw(e,t,n){let r=ma(n),i=512/r,a=ca/r,{columns:o,rows:s,perUnit:c}=this.grid,l=(e,t)=>Math.floor(Math.min(e,t/c-1e-6)/i);e.save(),e.globalCompositeOperation=`lighter`,e.imageSmoothingQuality=`high`;for(let n=Math.max(0,Math.floor((t[1]-a)/i));n<=l(t[3]+a,s);n+=1)for(let s=Math.max(0,Math.floor((t[0]-a)/i));s<=l(t[2]+a,o);s+=1){let t=this.tile(r,s,n);if(t!==null){let r=i+2*a;e.drawImage(t,s*i-a,n*i-a,r,r)}}e.restore();for(let e of this.tiles.keys()){if(this.tiles.size<=da)break;this.tiles.delete(e)}}tile(e,t,n){let r=`${e}/${t}/${n}`,i=this.tiles.get(r);if(i===void 0){let r=ba(this.grid,this.lights,e,t,n);i=r===null?null:xa(r,this.lights.glow,e<fa?la:ua,this.createCanvas)}return this.tiles.delete(r),this.tiles.set(r,i),i}},Ca=(e,t,n)=>e.x-n<t.x+t.w&&t.x<e.x+e.w+n&&e.y-n<t.y+t.h&&t.y<e.y+e.h+n,wa=class{constructor(e,t){this.taken=[],this.bounds=e,this.margin=t}fits(e){let{bounds:t}=this;return e.every(e=>e.x>=t.x&&e.y>=t.y&&e.x+e.w<=t.x+t.w&&e.y+e.h<=t.y+t.h&&!this.taken.some(t=>Ca(e,t,this.margin)))}take(e){this.taken.push(...e)}place(e){return this.fits(e)?(this.take(e),!0):!1}placeFirst(e){for(let t=0;t<e.length;t+=1)if(this.place([e[t]]))return t;return-1}get count(){return this.taken.length}};function Ta(e,t,n,r,i){let a=n+3;return[{x:e+a,y:t-i/2,w:r,h:i},{x:e-a-r,y:t-i/2,w:r,h:i},{x:e-r/2,y:t-a-i,w:r,h:i},{x:e-r/2,y:t+a,w:r,h:i}]}var Ea=(e,t,n,r)=>({x:e-n/2,y:t-r/2,w:n,h:r});function Da(e){let t=new Float32Array(e.length/2);for(let n=1;n<t.length;n+=1)t[n]=t[n-1]+Math.hypot(e[n*2]-e[n*2-2],e[n*2+1]-e[n*2-1]);return{xy:e,along:t}}function Oa(e,t){let{xy:n,along:r}=e,i=r.length-1;if(t<=0)return[n[0],n[1]];if(t>=r[i])return[n[i*2],n[i*2+1]];let a=0,o=i;for(;o-a>1;){let e=a+o>>1;r[e]<=t?a=e:o=e}let s=r[o]-r[a],c=s===0?0:(t-r[a])/s;return[n[a*2]+c*(n[o*2]-n[a*2]),n[a*2+1]+c*(n[o*2+1]-n[a*2+1])]}function ka(e,t){let{xy:n,along:r}=e,i=null,a=null,o=()=>{a!==null&&(i===null||a[1]-a[0]>i[1]-i[0])&&(i=a),a=null};for(let e=0;e+1<r.length;e+=1){let i=n[e*2],s=n[e*2+1],c=n[e*2+2]-i,l=n[e*2+3]-s,u=0,d=1,f=[[-c,i-t.x],[c,t.x+t.w-i],[-l,s-t.y],[l,t.y+t.h-s]];for(let[e,t]of f)e===0?t<0&&(u=2):e<0?u=Math.max(u,t/e):d=Math.min(d,t/e);if(u>d){o();continue}let p=r[e+1]-r[e],m=r[e]+u*p,h=r[e]+d*p;a!==null&&u===0?a=[a[0],h]:(o(),a=[m,h]),d<1&&o()}return o(),i}var Aa=100*Math.PI/180,ja=28*Math.PI/180;function Ma(e,t,n,r,i){let a=r.reduce((e,t)=>e+t,0)+i*(n.length-1),o=t-a/2,[s]=Oa(e,o),[c]=Oa(e,o+a),l=c>=s?1:-1,u=[],d=l===1?o:o+a,f;for(let t=0;t<n.length;t+=1){let a=r[t],o=d+l*a/2,s=Math.max(a,6),[c,p]=Oa(e,o-l*s),[m,h]=Oa(e,o+l*s),g=Math.atan2(h-p,m-c);if(Math.abs(g)>Aa||f!==void 0&&Math.abs(g-f)>ja)return null;f=g;let[_,v]=Oa(e,o);u.push({char:n[t],x:_,y:v,angle:g,width:a}),d+=l*(a+i)}return u}var Na=(e,t)=>e.map(e=>{let n=Math.max(e.width,t);return{x:e.x-n/2,y:e.y-n/2,w:n,h:n}});function Pa(e,t,n,r,i){e.save(),e.translate(t,n),e.fillStyle=r,e.beginPath(),e.moveTo(2.2,11),e.lineTo(6.5,11),e.lineTo(7.6,0),e.lineTo(6.7,0),e.closePath(),e.moveTo(13.8,11),e.lineTo(9.5,11),e.lineTo(8.4,0),e.lineTo(9.3,0),e.closePath(),e.fill(),e.fillStyle=i,e.fillRect(0,2.4,16,3.8),e.fillStyle=r,e.fillRect(.4,3.2,15.2,1.7),e.fillRect(.4,4.9,1.5,2.2),e.fillRect(14.1,4.9,1.5,2.2),e.restore()}function Fa(e,t){let n=[...e];return n.sort(t),n}var q={provincesBelow:4.5,districtsFrom:1.1,municipalitiesFrom:4,rivers:{9:0,8:0,7:0,6:.9,5:1.6,4:3.5,3:7},riverSweep:[.95,2.4],shortNamesBelow:3,glaciers:[1.4,3,7]};function Ia(e){return e<q.riverSweep[0]?2:+(e<q.riverSweep[1])}var La=e=>e.replace(/\s*[[(].*$/,``),Ra=e=>e.replace(/ (am|an der|im|in|bei|ob) .*$/,``),za=90,Ba=40,Va={motorway:{most:16,from:0},main:{most:20,from:2.5}},Ha=15,Ua=30,Wa=180,Ga=240,Ka=40,J=4.5,qa=14,Ja=28,Ya=12,Xa=12,Za=260,Qa=[{font:`700 13px`,size:13,radius:3.8,ringed:!0},{font:`600 12.5px`,size:12.5,radius:3.3,ringed:!0},{font:`500 12px`,size:12,radius:2.6,ringed:!1},{font:`400 11.5px`,size:11.5,radius:2.2,ringed:!1},{font:`400 11px`,size:11,radius:1.8,ringed:!1}],$a=/* @__PURE__ */ new Map;function eo(e,t,n,r=``){let i=`${t}\n${r}\n${n}`,a=$a.get(i);return a===void 0&&($a.size>6e3&&$a.clear(),e.font=t,a=e.measureText(n).width,$a.set(i,a)),a}var to=/* @__PURE__ */ new WeakMap;function no(e){let t=to.get(e);if(t===void 0){t=[];for(let n=0;n<e.count;n+=1)Sr(e,n)<=1&&t.push(n);to.set(e,t)}return t}var ro=/* @__PURE__ */ new WeakMap;function io(e){let t=ro.get(e);if(t===void 0){let{xy:n,start:r}=e.lines,i=e=>{let t=0;for(let i=r[e]+1;i<r[e+1];i+=1)t+=Math.hypot(n[i*2]-n[i*2-2],n[i*2+1]-n[i*2-1]);return t},a=Array.from({length:e.lines.count},(e,t)=>i(t));t=Fa(a.map((e,t)=>t),(e,t)=>a[t]-a[e]||e-t),ro.set(e,t)}return t}var ao=/* @__PURE__ */ new WeakMap;function oo(e){let t=ao.get(e);if(t===void 0){let n=t=>Math.hypot(e.labelBoxes[t*4+2]-e.labelBoxes[t*4],e.labelBoxes[t*4+3]-e.labelBoxes[t*4+1]);t=Fa(Array.from({length:e.labels.count},(e,t)=>t),(t,r)=>e.labelOrder[r]-e.labelOrder[t]||n(r)-n(t)||t-r),ao.set(e,t)}return t}var so=/* @__PURE__ */ new WeakMap;function co(e){let t=so.get(e);if(t===void 0){t=new Float32Array(e.names.length*4);for(let n=0;n<e.names.length;n+=1)t.set([1/0,1/0,-1/0,-1/0],n*4);e.lake.forEach((n,r)=>{let i=n*4,a=r*4,o=t;o[i]=Math.min(o[i],e.boxes[a]),o[i+1]=Math.min(o[i+1],e.boxes[a+1]),o[i+2]=Math.max(o[i+2],e.boxes[a+2]),o[i+3]=Math.max(o[i+3],e.boxes[a+3])}),so.set(e,t)}return t}function lo(e){let{ctx:t,store:n,palette:r,camera:i,size:a,box:o,layers:s,showLabels:c,selection:l}=e,u=i.k,d=r.font,f=new wa(e.bounds??{x:0,y:0,w:a.width,h:a.height},3),p=[],m=e.project??((e,t)=>nn(i,a,e,t)),h=(e,t)=>{if(e<o[0]||e>o[2]||t<o[1]||t>o[3])return null;let n=m(e,t);return n!==null&&n[0]>=0&&n[0]<=a.width&&n[1]>=0&&n[1]<=a.height?n:null};t.textBaseline=`middle`,t.lineJoin=`round`;let g=(e,n,i,a,o,s)=>{t.font=n,t.textAlign=s,t.lineWidth=3,t.strokeStyle=r.halo,t.strokeText(e,a,o),t.fillStyle=i,t.fillText(e,a,o)},_=s.has(`cities`)?n.places:void 0,v=/* @__PURE__ */ new Set,y=_?.facts.find(e=>e.key===`municipality_population`)?.values,b=/* @__PURE__ */ new Set,x=(e,n)=>{if(_===void 0||v.has(e))return!1;let i=_.at[e*2],a=_.at[e*2+1],o=h(i,a);if(o===null)return!1;let[s,l]=o,m=Qa[Sr(_,e)],x=`${m.font} ${d}`,S={x:s-m.radius-1,y:l-m.radius-1,w:m.radius*2+2,h:m.radius*2+2},C=null,w=Sr(_,e)<=1&&u<q.shortNamesBelow?Ra(_.names[e]):_.names[e];if(c){let e=Ta(s,l,m.radius,eo(t,x,w),m.size+2);if(f.fits([S])){let t=f.placeFirst(e);if(t>=0)C=e[t];else if(!n)return!1}else if(!n)return!1}else if(!n&&!f.fits([S]))return!1;return f.take([S]),v.add(e),t.beginPath(),t.arc(s,l,m.radius+1.2,0,Math.PI*2),t.fillStyle=r.halo,t.fill(),t.beginPath(),t.arc(s,l,m.radius,0,Math.PI*2),t.fillStyle=r.label,t.fill(),m.ringed&&(t.beginPath(),t.arc(s,l,m.radius*.42,0,Math.PI*2),t.fillStyle=r.land,t.fill()),C!==null&&(g(w,x,r.label,C.x,C.y+C.h/2,`left`),y?.[e]>0&&b.add(_.municipality[e])),p.push({kind:`city`,row:e,x:s,y:l,radius:m.radius,label:C}),!0};if(_!==void 0){l?.kind===`city`&&x(l.row,!0);for(let e of no(_))x(e,!0)}let S=(e,n,r,i,a,o,s,c)=>{let l=s>0&&`letterSpacing`in t;l&&(t.letterSpacing=`${s}px`);let p=`${r} ${d}`;for(let r=0;r<e.count;r+=1){if(c?.has(r))continue;let d=e.at[r*2],m=e.at[r*2+1],_=h(d,m);if(_===null)continue;let v=o?e.names[r].toUpperCase():e.names[r],y=eo(t,p,v,l?`spaced ${s}`:``);if(n!==void 0){let[e,,t]=n.box(r);if((t-e)*u<y*.7)continue}let[b,x]=_,S=[0,-1.3,1.3,-2.6,2.6].map(e=>e*(i+2)),C=f.placeFirst(S.map(e=>Ea(b,x+e,y,i+2)));C<0||g(v,p,a,b,x+S[C],`center`)}l&&(t.letterSpacing=`0px`)};if(c&&s.has(`provinces`)&&u<q.provincesBelow&&n.overview!==void 0&&S(n.overview.provinces,void 0,`600 11px`,11,r.labelMuted,!0,1.2),_!==void 0){let e=xr(u);for(let t=0;t<_.count&&p.length<za&&!(_.rank[t]<e);t+=1)x(t,!1)}let C=`700 10px ${d}`;for(let e of[`motorway`,`main`]){let i=s.has(vn[e])?yn(n,e):void 0,o=Va[e];if(!c||i===void 0||u<o.from)continue;let l=e===`motorway`?r.shield:r.mainShield,d=e===`motorway`?r.shieldText:r.mainShieldText,p=[],{xy:h,start:g}=i.lines;for(let n of io(i)){if(p.length>=o.most)break;let s=i.refs[i.route[n]],c=[];for(let e=g[n];e<g[n+1];e+=1){let t=m(h[e*2],h[e*2+1]);t!==null&&c.push(t[0],t[1])}if(c.length<4)continue;let u=Da(c),_=u.along[u.along.length-1],v=e===`motorway`&&r.motorwaySign===!0&&s.startsWith(`A`),y=Math.max(eo(t,C,s)+8,v?24:0),b=v?Ua:Ha;for(let n=Wa/2;n<_&&p.length<o.most;n+=Wa){let[i,o]=Oa(u,n);if(i<0||o<0||i>a.width||o>a.height||p.some(e=>e.ref===s&&Math.hypot(e.x-i,e.y-o)<Ga))continue;let c=Ea(i,o,y,b);f.place([c])&&(p.push({ref:s,x:i,y:o}),t.beginPath(),t.roundRect(c.x,c.y,c.w,c.h,v?4:3),t.lineWidth=2,t.strokeStyle=v||e!==`motorway`?d:r.halo,t.stroke(),t.fillStyle=l,t.fill(),v&&Pa(t,i-8,c.y+3.5,d,l),t.font=C,t.textAlign=`center`,t.fillStyle=d,t.fillText(s,i,v?c.y+3.5+11+8:o+.5))}}}let w=s.has(`peaks`)?n.peaks:void 0;if(w!==void 0){let e=`italic 500 11px ${d}`,n=`400 10px ${d}`,i=(i,a)=>{let o=h(w.at[i*2],w.at[i*2+1]);if(o===null)return!1;let[s,l]=o,u={x:s-J-1,y:l-J-1,w:11,h:10},d=w.names[i],m=`${w.height[i]}`,_=eo(t,e,d),v=_+4+eo(t,n,m),y=null;if(!f.fits([u])&&!a)return!1;if(c){let e=Ta(s,l,J,v,13),t=f.placeFirst(e);if(t>=0)y=e[t];else if(!a)return!1}if(f.take([u]),t.beginPath(),t.moveTo(s,l-J),t.lineTo(s+J,l+J*.75),t.lineTo(s-J,l+J*.75),t.closePath(),t.lineWidth=2,t.strokeStyle=r.halo,t.stroke(),t.fillStyle=r.label,t.fill(),y!==null){let t=y.y+y.h/2;g(d,e,r.label,y.x,t,`left`),g(m,n,r.labelMuted,y.x+_+4,t,`left`)}return p.push({kind:`peak`,row:i,x:s,y:l,radius:J,label:y}),!0};l?.kind===`peak`&&i(l.row,!0);let a=0;for(let e=0;e<w.count&&a<Ba&&!(w.isolation[e]/10*(w.major[e]>0?2:1)*u<Ka);e+=1)(l?.kind!==`peak`||l.row!==e)&&i(e,!1)&&(a+=1)}if(c&&s.has(`rivers`)&&n.overview!==void 0){let e=wr(n,u),i=[n.overview.rivers];e?.set===`detail`&&i.push(e.rivers);let s={x:6,y:6,w:a.width-12,h:a.height-12},c=[],l=Ia(u),p=0;for(let e of i)for(let i of oo(e)){if(p>=qa)break;let a=e.labelOrder[i];if(u<(q.rivers[a]??1/0)||e===n.overview.rivers&&e.labelLevel[i]!==l)continue;let h=i*4,g=e.labelBoxes;if(g[h]>o[2]||g[h+2]<o[0]||g[h+1]>o[3]||g[h+3]<o[1])continue;let _=e.labels.start[i],v=e.labels.start[i+1],y=new Float32Array((v-_)*2),b=!0;for(let t=_;t<v&&b;t+=1){let n=m(e.labels.xy[t*2],e.labels.xy[t*2+1]);n===null?b=!1:(y[(t-_)*2]=n[0],y[(t-_)*2+1]=n[1])}if(!b)continue;let x=Da(y),S=ka(x,s);if(S===null)continue;let C=e.labelName[i],w=La(e.names[C]),T=a>=7?12:11,E=`italic 400 ${T}px ${d}`,D=Array.from(w),ee=D.map(e=>eo(t,E,e)),te=1.2,ne=ee.reduce((e,t)=>e+t,0)+te*(D.length-1),O=(S[1]-S[0]-ne)/2-8;if(O<0)continue;let re=(S[0]+S[1])/2,ie=null;for(let t of[0,-.45,.45,-.9,.9]){let n=Ma(x,re+t*O,D,ee,te),r=n?.[Math.floor(n.length/2)];if(n!==null&&r!==void 0&&!c.some(t=>t.set===e&&t.name===C&&Math.hypot(t.x-r.x,t.y-r.y)<Za)&&f.place(Na(n,T))){ie=n,c.push({name:C,set:e,x:r.x,y:r.y});break}}if(ie!==null){t.font=E,t.textAlign=`center`,t.lineWidth=3,t.strokeStyle=r.halo,t.fillStyle=r.waterLabel;for(let e of[`halo`,`ink`])for(let n of ie)t.save(),t.translate(n.x,n.y),t.rotate(n.angle),e===`halo`?t.strokeText(n.char,0,0):t.fillText(n.char,0,0),t.restore();p+=1}}}let T=(e,n,i,a)=>{let o=h(e,n);if(o===null)return!1;let[s,c]=o,l=`italic 400 ${a}px ${d}`,u=eo(t,l,i),p=[0,-1.2,1.2].map(e=>e*(a+2)),m=f.placeFirst(p.map(e=>Ea(s,c+e,u,a+2)));return m<0?!1:(g(i,l,r.waterLabel,s,c+p[m],`center`),!0)},E=s.has(`lakes`)?n.lakes:void 0;if(c&&E!==void 0){let e=co(E),t=0;for(let n=0;n<E.names.length&&t<Ya;n+=1){let r=E.names[n];if(r===``)continue;let i=n*4;Math.max(e[i+2]-e[i],e[i+3]-e[i+1])*u<Ja||T(E.at[n*2],E.at[n*2+1],r,11)&&(t+=1)}}let D=s.has(`glaciers`)?n.glaciers:void 0;if(c&&D!==void 0){let e=0;for(let t=0;t<D.names.length&&e<Xa;t+=1){let n=D.size[t];if(u<(q.glaciers[n]??1/0))break;let r=D.names[t];T(D.at[t*2],D.at[t*2+1],r,10.5)&&(e+=1)}}if(c&&n.detail!==void 0){s.has(`districts`)&&u>=q.districtsFrom&&S(n.detail.districts,n.detail.districtIndex,`500 9.5px`,9.5,r.labelMuted,!0,.7);let e=n.municipalityIndex;s.has(`municipalities`)&&u>=q.municipalitiesFrom&&e!==void 0&&S(n.detail.municipalities,e,`400 10px`,10,r.labelMuted,!1,0,b)}return p}var uo=2.5;function fo(e,t,n=[0,0,0]){let{columns:r,rows:i,metres:a}=e,o=new Uint8ClampedArray(r*i*4),[s,c,l]=Vi,u=uo/585*.5;for(let e=0;e<i;e+=1){let d=Math.max(e-1,0)*r,f=Math.min(e+1,i-1)*r,p=e*r;for(let e=0;e<r;e+=1){let i=(a[p+Math.max(e-1,0)]-a[p+Math.min(e+1,r-1)])*u,m=(a[d+e]-a[f+e])*u,h=t*((i*s+m*c+l)/Math.sqrt(i*i+m*m+1)-l),g=(p+e)*4;h>0?o.fill(255,g,g+3):h<0&&o.set(n,g),o[g+3]=Math.abs(h)*255}}return o}var po=30,mo=20;function ho(e,t,n,r){let i=po/mo;e.save(),e.translate(t-12*i,n-22*i),e.scale(i,i),e.beginPath(),e.moveTo(12,22),e.bezierCurveTo(12,22,5,14.25,5,9),e.arc(12,9,7,Math.PI,Math.PI*2),e.bezierCurveTo(19,14.25,12,22,12,22),e.closePath(),e.lineJoin=`round`,e.lineWidth=3/i,e.strokeStyle=r.land,e.stroke(),e.fillStyle=r.accent,e.fill(),e.beginPath(),e.arc(12,9,2.5,0,Math.PI*2),e.fillStyle=r.land,e.fill(),e.restore()}var go=(e,t)=>Object.assign(document.createElement(`canvas`),{width:e,height:t}),_o=150,vo=2,yo=12,bo=7,Y=14,xo=class{constructor(e,t,n,r=go){this.width=0,this.height=0,this.dpr=1,this.cities=[],this.tilted=null;let i=e.getContext(`2d`);if(i===null)throw Error(`no 2D context`);this.canvas=e,this.ctx=i,this.store=t,this.shapes=new un(n),this.createCanvas=r}get hasPalette(){return this.palette!==void 0}setPalette(e){this.palette=e}get size(){return{width:this.width,height:this.height}}resize(e,t,n,r=2400){let i=Math.min(n||1,2,r/Math.max(e,1));this.width=e,this.height=t,this.dpr=i,this.canvas.width=Math.max(1,Math.round(e*i)),this.canvas.height=Math.max(1,Math.round(t*i))}draw(e){let{ctx:t,store:n,palette:r,dpr:i}=this;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,this.canvas.width,this.canvas.height),this.cities=[],this.tilted=null;let a=n.overview;if(r===void 0||a===void 0||this.width===0)return;let{camera:o,layers:s}=e,c=this.size,l=o.k,u=Fr(n,s,l),d={ctx:t,store:n,palette:r,shapes:this.shapes,camera:o,size:c,scale:l,box:an(o,c),fine:u},f=(e,t)=>s.has(e)&&l>=t,p=e.fillsOnly===!0?void 0:r.sea,m=e.fillsOnly===!0?void 0:r.grid;p!==void 0&&(t.fillStyle=p.deep,t.fillRect(0,0,this.canvas.width,this.canvas.height)),t.setTransform(i*l,0,0,i*l,i*(c.width/2-o.x*l),i*(c.height/2-o.y*l));let h=u&&n.detail!==void 0?this.shapes.get(`country:fine`,e=>pn(e,n.detail.country)):this.shapes.get(`country:coarse`,e=>pn(e,a.country));p!==void 0&&this.shallows(p,l),t.fillStyle=r.land,t.fill(h,`evenodd`),t.save(),t.clip(h,`evenodd`);let g=e.fillsOnly!==!0&&s.has(`terrain`);for(let e of Nr)e.id===`lakes`&&g&&this.shadeSlopes(r,l),e.clipped&&f(e.id,e.minScale)&&e.draw(d);if((e.lights??s.has(`cities`))&&this.lightTowns(r,d.box,l),t.restore(),e.fillsOnly!==!0){for(let e of Nr)!e.clipped&&f(e.id,e.minScale)&&e.draw(d);lr(d,0)}e.selection!==null&&this.highlight(d,e.selection,e.fillsOnly!==!0),t.setTransform(i,0,0,i,0,0),m!==void 0&&Xi(t,o,c,d.box,m),this.cities=lo({ctx:t,store:n,palette:r,camera:o,size:c,box:d.box,layers:s,showLabels:e.showLabels,selection:e.selection,...m===void 0?{}:{bounds:Qi(c)}}),this.ringSelected(e.selection,r),m!==void 0&&Zi(t,o,c,d.box,m,r.font),e.here!==null&&ho(t,...nn(o,c,...e.here),r)}shallows(e,t){let{ctx:n,store:r}=this,i=r.overview;if(i===void 0)return;let a=this.shapes.get(`country:coarse`,e=>pn(e,i.country));n.lineJoin=`round`,n.lineCap=`round`;for(let r of e.shelf)n.strokeStyle=r.colour,n.lineWidth=Math.min(r.reach*2,_o/t),n.stroke(a)}lightTowns(e,t,n){let r=this.store.lights;e.lights!==void 0&&r!==void 0&&((this.lights?.grid!==r||this.lights.lights!==e.lights)&&(this.lights=new Sa(r,e.lights,this.createCanvas)),this.lights.draw(this.ctx,t,n*this.dpr))}shadeSlopes(e,t){let n=this.store.relief,r=e.hillshade;if(r===void 0||n===void 0)return;if(this.shading?.relief!==n||this.shading.palette!==e){let t=this.createCanvas(n.columns,n.rows),i=t.getContext(`2d`);if(i===null)return;let a=i.createImageData(n.columns,n.rows);a.data.set(fo(n,r,e.shadow)),i.putImageData(a,0,0),this.shading={relief:n,palette:e,image:t}}let{ctx:i}=this;i.globalAlpha=Math.min(1,Math.max(.5,Math.sqrt(vo/t))),i.imageSmoothingQuality=`high`,i.drawImage(this.shading.image,0,0),i.globalAlpha=1}ringSelected(e,t){if(e?.kind!==`city`&&e?.kind!==`peak`)return;let{ctx:n}=this,r=this.cities.find(t=>t.kind===e.kind&&t.row===e.row);r!==void 0&&(n.beginPath(),n.arc(r.x,r.y,r.radius+4.5,0,Math.PI*2),n.lineWidth=2,n.strokeStyle=t.accent,n.stroke())}drawTilted(e,t){let{ctx:n,store:r,palette:i,dpr:a}=this;if(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.canvas.width,this.canvas.height),this.cities=[],this.tilted=t,i===void 0||r.overview===void 0||this.width===0)return;let o=r.relief,s=(e,n)=>t.projectGround(o,e,n);if(n.setTransform(a,0,0,a,0,0),this.cities=lo({ctx:n,store:r,palette:i,camera:e.camera,size:this.size,box:[0,0,P,530],layers:e.layers,showLabels:e.showLabels,selection:e.selection,project:s}),this.ringSelected(e.selection,i),e.here!==null){let t=s(...e.here);t!==null&&ho(n,t[0],t[1],i)}}highlight(e,t,n){let{ctx:r,store:i,palette:a,scale:o}=e;if(r.lineJoin=`round`,r.lineCap=`round`,t.kind===`road`){if(!n)return;let e=Sn(i,t.ref);if(e===void 0)return;let s=this.shapes.get(`selected:road:${t.ref}`,t=>dn(t,e.lines,e.which));r.strokeStyle=a.accent,r.lineWidth=I(3.2,o)/o,r.stroke(s);return}if(t.kind===`river`){if(!n)return;let e=Or(i,o,t.name);if(e===void 0)return;let s=this.shapes.get(`selected:river:${t.name}:${o>=2?`detail`:`overview`}:${e.which.length}`,t=>dn(t,e.lines,e.which));r.strokeStyle=a.accent,r.lineWidth=I(2.6,o)/o,r.stroke(s);return}let s=this.ringsOf(t,e.fine);if(s===void 0)return;let c=this.shapes.get(`selected:${t.kind}:${t.row}:${s.set}`,e=>pn(e,s.rings()));r.fillStyle=a.accentFill,r.fill(c,`evenodd`),n&&(r.strokeStyle=a.accent,r.lineWidth=2/o,r.stroke(c))}ringsOf(e,t){let{store:n}=this;if(e.kind===`province`){let r=t&&n.detail!==void 0?n.detail.provinceIndex:n.overview?.index;return r===void 0?void 0:{set:t?`fine`:`coarse`,rings:()=>r.rings(e.row)}}if(e.kind===`district`&&n.detail!==void 0){let t=n.detail.districtIndex;return{set:`fine`,rings:()=>t.rings(e.row)}}if(e.kind===`municipality`){let t=n.municipalityIndex;return t===void 0?void 0:{set:`fine`,rings:()=>t.rings(e.row)}}}hit(e,t,n){let{store:r}=this,{camera:i,layers:a}=e,o=i.k,s,c=1/0;for(let e of this.cities){let r=e.label!==null&&t>=e.label.x&&t<=e.label.x+e.label.w&&n>=e.label.y&&n<=e.label.y+e.label.h?0:Math.hypot(t-e.x,n-e.y);r<=Math.max(yo,e.radius+8)&&r<c&&(c=r,s=e)}if(s!==void 0)return{kind:s.kind,row:s.row};let l,u;if(this.tilted!==null){let e=this.tilted.pick(t,n,r.relief);if(e===null)return null;[l,u]=e}else[l,u]=rn(i,this.size,t,n);let d=Tn(r,a,l,u,bo/o);if(d!==void 0)return{kind:`road`,ref:d};if(a.has(`rivers`)){let e=Ar(r,o,l,u,bo/o);if(e!==void 0)return{kind:`river`,name:e.name,order:e.order}}let f=r.municipalityIndex,p=Nr.find(e=>e.id===`municipalities`);if(a.has(`municipalities`)&&f!==void 0&&o>=(p?.minScale??0)){let e=f.locate(l,u);if(e>=0)return{kind:`municipality`,row:e}}if(a.has(`districts`)&&r.detail!==void 0){let e=r.detail.districtIndex.locate(l,u);if(e>=0)return{kind:`district`,row:e}}if(a.has(`provinces`)){let e=(Fr(r,a,o)&&r.detail!==void 0?r.detail.provinceIndex:r.overview?.index)?.locate(l,u)??-1;if(e>=0)return{kind:`province`,row:e}}return null}boxOf(e){let{store:t}=this;switch(e.kind){case`province`:return(t.detail?.provinceIndex??t.overview?.index)?.box(e.row);case`district`:return t.detail?.districtIndex.box(e.row);case`municipality`:return t.municipalityIndex?.box(e.row);case`city`:{let n=t.places;if(n===void 0)return;let r=n.at[e.row*2],i=n.at[e.row*2+1];return[r-Y,i-Y,r+Y,i+Y]}case`peak`:{let n=t.peaks;if(n===void 0)return;let r=n.at[e.row*2],i=n.at[e.row*2+1];return[r-Y,i-Y,r+Y,i+Y]}case`river`:return kr(t,e.name);case`road`:return Cn(t,e.ref)}}},X=e=>[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)],So=[[0,X(`#5a9c88`)],[400,X(`#52987f`)],[700,X(`#4b9377`)],[1e3,X(`#448d70`)],[1300,X(`#3e866a`)],[1600,X(`#3a7f64`)],[1900,X(`#5a8d6b`)],[2200,X(`#86a287`)],[2500,X(`#b3c2b4`)]];function Z(e,t){let n=e[0];if(t<=n[0])return n[1];for(let n=1;n<e.length;n+=1){let[r,i]=e[n];if(t>r)continue;let[a,o]=e[n-1];return V(o,i,(t-a)/(r-a))}return e[e.length-1][1]}var Co=X(`#01abc8`),wo=X(`#8fd6e2`),To=X(`#6ec7d9`),Eo=X(`#dccfa6`),Do=X(`#0c3a3e`),Q=[255,255,255],Oo=X(`#f7f0c2`),ko=X(`#ff5c93`);function Ao(e){return{dark:!1,font:e,land:H(Z(So,0)),water:H(To),waterLabel:H(X(`#dcf6fa`)),glacier:H(X(`#f4fafa`)),outline:H(Eo),province:H(X(`#134843`)),district:H(X(`#1c544b`)),municipality:H(X(`#286052`)),label:H(Q),labelMuted:H(Oo),halo:H(Do,.86),accent:H(ko),accentFill:H(Q,.26),motorway:H(Q),motorwayCasing:H(X(`#2f675c`)),road:H(X(`#e2eee8`)),roadCasing:H(X(`#3b7566`)),shield:H(X(`#1e54a0`)),shieldText:H(Q),mainShield:H(Q),mainShieldText:H(X(`#1c1c1c`)),band:e=>H(Z(So,e)),sea:{deep:H(Co),shelf:[{reach:26,colour:H(wo,.14)},{reach:15,colour:H(wo,.2)},{reach:7,colour:H(wo,.32)},{reach:2.5,colour:H(wo,.5)}]},motorwaySign:!0,grid:{line:H(Q),lineAlpha:.3,ruler:H(X(`#03627a`),.82),text:H(Q)}}}var jo=[[0,X(`#86b975`)],[400,X(`#b9d68a`)],[700,X(`#f3eba6`)],[1e3,X(`#f0cf7c`)],[1300,X(`#e2ab5c`)],[1600,X(`#cd8a49`)],[1900,X(`#be7c4c`)],[2200,X(`#cfae98`)],[2500,X(`#fbf8f2`)]],Mo=X(`#f7f1df`),No=X(`#2a211b`),Po=X(`#d9797f`);function Fo(e){return{dark:!1,font:e,land:H(Z(jo,0)),water:H(X(`#3f8fc4`)),waterLabel:H(X(`#124a78`)),glacier:H(X(`#d3ebf5`)),outline:H(X(`#701522`)),province:H(X(`#5e3a33`)),district:H(X(`#74523f`)),municipality:H(X(`#866349`)),label:H(No),labelMuted:H(X(`#4d3d30`)),halo:H(X(`#fbf6e6`),.8),accent:H(X(`#5c1482`)),accentFill:H(Q,.34),motorway:H(X(`#d2322d`)),motorwayCasing:H(X(`#7d1a1c`)),road:H(X(`#e0685a`)),roadCasing:H(X(`#b5473b`)),shield:H(X(`#1e54a0`)),shieldText:H(Q),mainShield:H(Q),mainShieldText:H(No),band:e=>H(Z(jo,e)),hillshade:.6,sea:{deep:H(Mo),shelf:[{reach:7,colour:H(Po,.28)},{reach:3,colour:H(Po,.4)}]},grid:{line:H(X(`#4a6a80`)),lineAlpha:.28,ruler:H(X(`#e9dfc3`),.94),text:H(No)}}}var Io=[[0,X(`#7fae98`)],[400,X(`#9bc3b4`)],[700,X(`#a3c8d3`)],[1e3,X(`#a9cde2`)],[1300,X(`#bbd9ea`)],[1600,X(`#cfe4f1`)],[1900,X(`#e2eff7`)],[2200,X(`#f3f9fc`)],[2500,X(`#ffffff`)]],Lo=X(`#e4ebf2`),Ro=X(`#2f5f98`),zo=X(`#13294a`);function Bo(e){return{dark:!1,font:e,land:H(Z(Io,0)),water:H(X(`#2672ad`)),waterLabel:H(X(`#0c4a80`)),glacier:H(X(`#a4dcf2`)),outline:H(X(`#1d3557`)),province:H(X(`#2c4a73`)),district:H(X(`#42618a`)),municipality:H(X(`#56749a`)),label:H(zo),labelMuted:H(X(`#33496b`)),halo:H(X(`#f6fafd`),.82),accent:H(X(`#991059`)),accentFill:H(X(`#ffdcea`),.5),motorway:H(X(`#d81f3a`)),motorwayCasing:H(X(`#7c1024`)),road:H(X(`#e8637a`)),roadCasing:H(X(`#a83248`)),shield:H(X(`#1e54a0`)),shieldText:H(Q),mainShield:H(Q),mainShieldText:H(zo),band:e=>H(Z(Io,e)),hillshade:.75,shadow:Ro,sea:{deep:H(Lo),shelf:[{reach:14,colour:H(Ro,.07)},{reach:8,colour:H(Ro,.1)},{reach:3.5,colour:H(Ro,.16)}]}}}var Vo=[[0,X(`#0a101d`)],[400,X(`#0c1424`)],[700,X(`#0f192c`)],[1e3,X(`#131f36`)],[1300,X(`#182641`)],[1600,X(`#1e2e4c`)],[1900,X(`#263858`)],[2200,X(`#304466`)],[2500,X(`#3d5277`)]],Ho=X(`#4d9be6`);function Uo(e){return{dark:!0,font:e,land:H(Z(Vo,0)),water:H(X(`#1d4672`)),waterLabel:H(X(`#8dbbe8`)),glacier:H(X(`#61779f`)),outline:H(X(`#4f7db5`)),province:H(X(`#4a6493`)),district:H(X(`#3f5580`)),municipality:H(X(`#34476a`)),label:H(X(`#fbf1da`)),labelMuted:H(X(`#b4c2da`)),halo:H(X(`#05080f`),.8),accent:H(X(`#4fe0ff`)),accentFill:H(X(`#4fe0ff`),.14),motorway:H(X(`#a86f2a`)),motorwayCasing:H(X(`#3a2a1a`)),road:H(X(`#7d5c33`)),roadCasing:H(X(`#2a2320`)),shield:H(X(`#1e54a0`)),shieldText:H(Q),mainShield:H(X(`#d9dfea`)),mainShieldText:H(X(`#10182a`)),band:e=>H(Z(Vo,e)),hillshade:.4,lights:{core:X(`#fff0cc`),glow:X(`#ffb648`),road:X(`#ff9130`)},sea:{deep:H(X(`#04070d`)),shelf:[{reach:16,colour:H(Ho,.05)},{reach:9,colour:H(Ho,.08)},{reach:4,colour:H(Ho,.13)}]}}}function Wo(e,t){switch(e){case`leonida`:return Ao(t.font);case`schulatlas`:return Fo(t.font);case`winter`:return Bo(t.font);case`night`:return Uo(t.font);case`default`:return Ai(t)}}var Go=c`
  :host {
    /* No color-scheme here: Home Assistant sets it on the document from the
       active theme and the card inherits it. */
    display: block;

    container-type: inline-size;
    container-name: austria-map-card;

    --amc-background: var(--ha-card-background, var(--card-background-color, #fff));
    --amc-text: var(--primary-text-color, #212121);
    --amc-muted: var(--secondary-text-color, #727272);
    --amc-accent: var(--austria-map-accent-color, var(--primary-color, #03a9f4));
    --amc-line: var(--divider-color, rgba(0, 0, 0, 0.12));
    --amc-pad-x: var(--ha-space-4, 16px);
    --amc-pad-y: var(--ha-space-3, 12px);
    --amc-control: 40px;
  }

  ha-card {
    /* overflow: hidden keeps a card taller than its cell clipped inside its
       own bounds instead of painting over its neighbour. */
    overflow: hidden;
    display: flex;
    flex-direction: column;
    color: var(--amc-text);
  }

  /* Fill the grid cell the dashboard hands us. A sections view gives the
     cell WRAPPER a fixed pixel height whenever rows is numeric -- which a
     user causes just by dragging the row handle -- and styles nothing
     inside it. :host is display: block, so it is ha-card's containing
     block: without the host's line, ha-card's 100% computes to auto and the
     card paints over the card below.
     Gated on the layout HA sets on the card ("grid" in a sections view and
     its edit dialog, "panel" in a panel view), as Mushroom and HA's tile
     card gate it. The add-card picker sets none and centres each preview
     in a tile as tall as the tallest preview in its row; an ungated 100%
     resolved against that tile and stretched the card. The pair is guarded
     by tests/grid-cell.test.ts. */
  :host([layout="grid"]),
  :host([layout="panel"]) {
    block-size: 100%;
  }
  :host([layout="grid"]) ha-card,
  :host([layout="panel"]) ha-card {
    block-size: 100%;
  }

  /* Resolves the tokens above for the canvas; never seen. */
  .probe {
    position: absolute;
    inline-size: 0;
    block-size: 0;
    overflow: hidden;
    visibility: hidden;
  }

  .sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .title {
    margin: 0;
    padding: var(--amc-pad-y) var(--amc-pad-x) 0;
    font-size: var(--ha-font-size-l, 1.143rem);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.3;
  }

  /* ── The map ─────────────────────────────────────────────────────────
     The stage takes the map's own proportions where the card's height is
     free (a masonry view) and whatever is left where it is fixed (a
     sections cell): flex may stretch or squeeze it. An explicit
     min-block-size is what lets it go below the height the aspect ratio
     asks for, and it is not 0 but the height of the four buttons on the
     map plus their margins: on a card 300 px wide the proportions alone
     would give 159 px, and the buttons would hang out over the panel
     below. The buttons are one row now, but a narrow card wraps it, and
     the layer list opens under it. */
  .stage {
    position: relative;
    flex: 1 1 auto;
    min-block-size: calc(4 * var(--amc-control) + 3 * var(--ha-space-1, 4px) + var(--ha-space-5, 20px));
    aspect-ratio: 1000 / 530;
    margin: var(--ha-space-2, 8px) var(--ha-space-2, 8px) 0;
    /* The relief canvas sits under the map canvas, inside the stage. */
    isolation: isolate;
  }
  canvas {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    display: block;
    border-radius: var(--ha-border-radius-md, 8px);
    cursor: grab;
    /* On the whole-country view there is nothing to drag, so a vertical
       swipe scrolls the dashboard and the card never traps the page. */
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
  }
  /* The tilted map, drawn with WebGL under the canvas that takes the
     pointer and carries the names. */
  canvas.relief {
    z-index: -1;
    pointer-events: none;
  }
  canvas.relief[hidden] {
    display: none;
  }
  canvas.zoomed,
  canvas.tilted {
    touch-action: none;
  }
  canvas.dragging {
    cursor: grabbing;
  }
  canvas:focus-visible {
    outline: 2px solid var(--amc-accent);
    outline-offset: -2px;
  }

  /* The Leonida theme floods the canvas with a sea no theme colour is sure
     to stand off from, so its focus ring is two rings, white inside dark:
     one of them shows on the sea, the land and the ruler alike (WCAG
     1.4.11). */
  .theme-leonida canvas:focus-visible {
    outline-color: #fff;
  }
  .theme-leonida:has(canvas.map:focus-visible)::after {
    content: "";
    position: absolute;
    inset: calc(var(--amc-band, 0px) + 2px) 2px 2px;
    border: 2px solid #0c3a3e;
    border-radius: calc(var(--ha-border-radius-md, 8px) - 2px);
    pointer-events: none;
  }

  /* Schulatlas and Winter are light all over, whatever the dashboard's theme:
     one ring in their dark ink shows on the page and every height. */
  .theme-schulatlas canvas:focus-visible {
    outline-color: #2a211b;
  }
  .theme-winter canvas:focus-visible {
    outline-color: #13294a;
  }
  /* Night is dark all over, so its ring is light. */
  .theme-night canvas:focus-visible {
    outline-color: #4fe0ff;
  }

  /* Marks the spot that Enter reads out, while the map has keyboard focus. */
  .crosshair {
    position: absolute;
    inset-inline-start: 50%;
    inset-block-start: 50%;
    inline-size: 22px;
    block-size: 22px;
    margin: -11px 0 0 -11px;
    pointer-events: none;
    display: none;
    background:
      linear-gradient(var(--amc-accent), var(--amc-accent)) center / 2px 100% no-repeat,
      linear-gradient(var(--amc-accent), var(--amc-accent)) center / 100% 2px no-repeat;
  }
  canvas:focus-visible ~ .crosshair {
    display: block;
  }
  .theme-leonida .crosshair {
    --amc-accent: #fff;
    filter: drop-shadow(0 0 1.5px #0c3a3e);
  }

  .theme-schulatlas .crosshair {
    --amc-accent: #2a211b;
  }
  .theme-winter .crosshair {
    --amc-accent: #13294a;
  }
  .theme-night .crosshair {
    --amc-accent: #4fe0ff;
  }

  /* ── Controls on the map ─────────────────────────────────────────── */
  /* The compass. Its north half is the red of the Austrian flag, lifted a
     little on a dark theme so it keeps 3:1 against the dial (WCAG 1.4.11);
     the needle's shape tells north from south without the colour. */
  .compass {
    flex: none;
    inline-size: var(--amc-control);
    block-size: var(--amc-control);
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: none;
    color: var(--amc-text);
    cursor: pointer;
    /* Lets the rose lean back with the tilted map. */
    perspective: 90px;
    --amc-north: #c8102e;
    --amc-north: light-dark(#c8102e, #ff6b6b);
  }
  .compass svg {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    overflow: visible;
  }
  .compass-ring {
    fill: var(--amc-background);
    stroke: var(--amc-line);
    stroke-width: 1;
  }
  .compass-ticks {
    stroke: var(--amc-muted);
    stroke-width: 1.2;
    stroke-linecap: round;
  }
  .compass-north {
    fill: var(--amc-north);
  }
  .compass-south {
    fill: var(--amc-muted);
  }
  .compass-n {
    fill: var(--amc-north);
    font-size: 7.5px;
    font-weight: var(--ha-font-weight-bold, 700);
    text-anchor: middle;
    dominant-baseline: central;
  }
  .compass:focus-visible {
    border-radius: 50%;
  }
  /* The compass and the buttons, in a row along the top from the left:
     the empty corner over Bavaria. The row wraps on a card too narrow for
     it, and the layer list opens under it, however many lines it takes. */
  .controls {
    position: absolute;
    inset-block-start: var(--ha-space-2, 8px);
    inset-inline-start: var(--ha-space-2, 8px);
    max-inline-size: calc(100% - var(--ha-space-4, 16px));
    max-block-size: calc(100% - var(--ha-space-4, 16px));
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--ha-space-2, 8px);
  }
  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--ha-space-1, 4px);
  }
  .tool,
  .icon {
    inline-size: var(--amc-control);
    block-size: var(--amc-control);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 1px solid var(--amc-line);
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--amc-background);
    color: var(--amc-text);
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .tool:disabled {
    cursor: default;
    color: var(--disabled-text-color, #9e9e9e);
  }
  .tool[aria-expanded="true"] {
    border-color: var(--amc-accent);
    color: var(--amc-accent);
  }
  .tool-gap {
    inline-size: var(--ha-space-1, 4px);
  }

  /* Under the row of buttons; it scrolls in what is left of the stage. */
  .layers {
    inline-size: min(260px, 100%);
    min-block-size: 0;
    box-sizing: border-box;
    overflow-y: auto;
    padding: var(--ha-space-1, 4px);
    border: 1px solid var(--amc-line);
    border-radius: var(--ha-border-radius-lg, 12px);
    background: var(--amc-background);
    box-shadow: var(--ha-card-box-shadow, 0 2px 8px rgba(0, 0, 0, 0.2));
  }
  .layers h3 {
    margin: 0;
    padding: var(--ha-space-2, 8px) var(--ha-space-2, 8px) var(--ha-space-1, 4px);
    font-size: var(--ha-font-size-s, 0.857rem);
    font-weight: var(--ha-font-weight-medium, 500);
    color: var(--amc-muted);
  }
  .layer {
    inline-size: 100%;
    min-block-size: var(--amc-control);
    display: flex;
    align-items: center;
    gap: var(--ha-space-2, 8px);
    padding: var(--ha-space-1, 4px) var(--ha-space-2, 8px);
    border: 0;
    border-radius: var(--ha-border-radius-md, 8px);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .layer:hover {
    background: var(--secondary-background-color, rgba(0, 0, 0, 0.05));
  }
  .layer-text {
    flex: 1;
    min-inline-size: 0;
    display: flex;
    flex-direction: column;
    line-height: 1.25;
  }
  .layer-note {
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--amc-muted);
  }
  /* A switch drawn in CSS: on is told by position and by fill, not by
     colour alone (WCAG 1.4.1). */
  .switch {
    flex: none;
    inline-size: 34px;
    block-size: 20px;
    border-radius: 10px;
    border: 2px solid var(--amc-muted);
    box-sizing: border-box;
    position: relative;
    transition: background-color 120ms ease, border-color 120ms ease;
  }
  .switch::after {
    content: "";
    position: absolute;
    inset-block-start: 2px;
    inset-inline-start: 2px;
    inline-size: 12px;
    block-size: 12px;
    border-radius: 50%;
    background: var(--amc-muted);
    transition: transform 120ms ease, background-color 120ms ease;
  }
  .layer[aria-checked="true"] .switch {
    background: var(--amc-accent);
    border-color: var(--amc-accent);
  }
  .layer[aria-checked="true"] .switch::after {
    transform: translateX(14px);
    background: var(--amc-background);
  }
  :host(:dir(rtl)) .layer[aria-checked="true"] .switch::after {
    transform: translateX(-14px);
  }

  /* ── Messages on the map ─────────────────────────────────────────── */
  .toast,
  .notice {
    position: absolute;
    inset-inline: var(--ha-space-2, 8px);
    inset-block-end: var(--ha-space-2, 8px);
    margin-inline: auto;
    inline-size: fit-content;
    max-inline-size: calc(100% - var(--ha-space-4, 16px));
    padding: var(--ha-space-2, 8px) var(--ha-space-3, 12px);
    border: 1px solid var(--amc-line);
    border-radius: var(--ha-border-radius-md, 8px);
    background: var(--amc-background);
    font-size: var(--ha-font-size-s, 0.857rem);
    line-height: 1.35;
  }
  .toast {
    pointer-events: none;
  }
  .notice {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--ha-space-2, 8px);
  }
  .loading {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--amc-muted);
    pointer-events: none;
  }

  .text {
    min-block-size: var(--amc-control);
    padding: 0 var(--ha-space-3, 12px);
    border: 1px solid var(--amc-line);
    border-radius: var(--ha-border-radius-md, 8px);
    background: none;
    color: var(--amc-accent);
    font: inherit;
    font-weight: var(--ha-font-weight-medium, 500);
    cursor: pointer;
  }

  /* ── What was tapped ─────────────────────────────────────────────── */
  /* A gazetteer entry. The trail is the address line, the name the
     headline with the actions beside it, the facts one running line of
     label and value, and the dates of the data one sentence under them.
     Two columns: the text, and the actions on the name's row. */
  .info {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    column-gap: var(--ha-space-3, 12px);
    align-items: start;
    padding: var(--ha-space-2, 8px) var(--amc-pad-x) 0;
    min-block-size: var(--amc-control);
    line-height: 1.4;
  }
  .info-trail {
    grid-column: 1;
    grid-row: 1;
  }
  .info-live {
    grid-column: 1;
    grid-row: 2;
    min-inline-size: 0;
  }
  .info-actions {
    grid-column: 2;
    grid-row: 2;
    display: flex;
    gap: var(--ha-space-1, 4px);
  }
  /* Beside the name the action needs no frame of its own. */
  .info-actions .text {
    padding: 0 var(--ha-space-2, 8px);
    border-color: transparent;
  }

  /* The trail: "Steiermark › Graz(Stadt) › Graz". Every step but the last
     is a button set like a link: text colour with a hairline underline,
     the accent on hover and focus; the last, the selection itself, is
     muted. The separators are drawn, so they are neither copied nor read
     out. */
  .info-trail ol {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    margin: 0;
    padding: 0;
    list-style: none;
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--amc-muted);
  }
  .info-trail li + li::before {
    content: "›" / "";
    margin: 0 var(--ha-space-1, 4px);
  }
  .info-trail.list li + li::before {
    content: "," / "";
    margin: 0 var(--ha-space-1, 4px) 0 0;
  }
  .link {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    color: var(--amc-text);
    font: inherit;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-decoration-color: var(--amc-muted);
    text-underline-offset: 3px;
    cursor: pointer;
  }
  .link:hover,
  .link:focus-visible {
    color: var(--amc-accent);
    text-decoration-color: currentColor;
  }

  /* The name sits on the actions' row, so it takes a control's height and
     centres its line in it; the kind follows it on the same baseline. */
  .info-name {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    align-content: center;
    column-gap: var(--ha-space-2, 8px);
    min-block-size: var(--amc-control);
    margin: 0;
    font-size: var(--ha-font-size-xl, 1.286rem);
    font-weight: var(--ha-font-weight-medium, 500);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }
  .info-name:focus-visible {
    outline: 2px solid var(--amc-accent);
    outline-offset: 2px;
    border-radius: 6px;
  }
  .info-kind {
    font-size: var(--ha-font-size-m, 1rem);
    font-weight: var(--ha-font-weight-normal, 400);
    color: var(--amc-muted);
  }
  .info-idle {
    display: flex;
    align-items: center;
    min-block-size: var(--amc-control);
    margin: 0;
    color: var(--amc-muted);
  }

  /* "Einwohner 6.624   Seehöhe 321 m   Postleitzahl 3150": label, then
     value, pair by pair along the line, wrapping as the card narrows. */
  .facts {
    display: flex;
    flex-wrap: wrap;
    column-gap: var(--ha-space-4, 16px);
    margin: var(--ha-space-1, 4px) 0 0;
  }
  .facts div {
    display: flex;
    align-items: baseline;
    gap: var(--ha-space-1, 4px);
  }
  .facts dt {
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--amc-muted);
  }
  .facts dd {
    margin: 0;
    font-weight: var(--ha-font-weight-medium, 500);
    font-variant-numeric: tabular-nums;
  }
  .info-stand {
    margin: var(--ha-space-1, 4px) 0 0;
    font-size: var(--ha-font-size-s, 0.857rem);
    color: var(--amc-muted);
  }

  .credit {
    margin: 0;
    padding: var(--ha-space-2, 8px) var(--amc-pad-x) var(--amc-pad-y);
    font-size: var(--ha-font-size-s, 0.857rem);
    line-height: 1.4;
    color: var(--amc-muted);
  }
  .credit a {
    color: inherit;
  }

  /* A fixed-height cell (ha-card.fixed-height, set by the card's
     _fixedHeight). The stage already gives way down to its button floor;
     the info panel below grows with a selected place, and without these it
     pushed the credit, the licence line, out of the cell. The credit keeps
     its height, the info panel gives way down to one control's height and
     scrolls past it. The 4 px at its foot is the room the focus ring (2 px
     at a 2 px offset) of its last buttons needs inside a scroller. */
  ha-card.fixed-height .info {
    min-block-size: var(--amc-control);
    overflow-y: auto;
    padding-block-end: var(--ha-space-1, 4px);
  }
  ha-card.fixed-height .credit {
    flex-shrink: 0;
  }

  /* A card too narrow for the row of buttons to fit in the empty corner
     over Bavaria: the map starts under the row, and the stage grows by as
     much, so the whole-country view keeps its size and nothing of Austria
     is covered. Pointer positions are measured on the canvas, so moving it
     down needs nothing else. Below 340 px the row wraps onto two lines. */
  @container austria-map-card (inline-size < 760px) {
    .stage {
      --amc-band: calc(var(--amc-control) + var(--ha-space-3, 12px));
      padding-block-start: var(--amc-band);
      aspect-ratio: auto;
      block-size: calc((100cqi - 2 * var(--ha-space-2, 8px)) * 530 / 1000 + var(--amc-band));
    }
    canvas {
      inset-block-start: var(--amc-band);
      block-size: calc(100% - var(--amc-band));
    }
    .crosshair {
      inset-block-start: calc(50% + var(--amc-band) / 2);
    }
  }
  @container austria-map-card (inline-size < 340px) {
    .stage {
      --amc-band: calc(2 * var(--amc-control) + var(--ha-space-1, 4px) + var(--ha-space-3, 12px));
    }
  }

  @container austria-map-card (inline-size < 360px) {
    .info {
      grid-template-columns: minmax(0, 1fr);
    }
    .info-actions {
      grid-column: 1;
      grid-row: 3;
      justify-self: end;
    }
  }

  /* ── Accessibility primitives ───────────────────────────────────── */
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--amc-accent);
    outline-offset: 2px;
    border-radius: 6px;
  }
  @media (forced-colors: active) {
    a:focus-visible,
    button:focus-visible,
    canvas:focus-visible {
      outline-color: CanvasText;
    }
    .layer[aria-checked="true"] .switch {
      background: Highlight;
      border-color: Highlight;
    }
    .crosshair {
      forced-color-adjust: none;
    }
    .compass-ring {
      fill: Canvas;
      stroke: CanvasText;
    }
    .compass-north,
    .compass-n {
      fill: Highlight;
    }
    .compass-south {
      fill: CanvasText;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;console.info(`%c AUSTRIA-MAP-CARD %c ${ct} `,`color:#fff;background:#c8102e;font-weight:600`,`color:#c8102e;background:#fff`);var Ko=28,qo=14,Jo=1800,Yo=`https://creativecommons.org/licenses/by/4.0/`,Xo=3072,Zo=[`terrain`,`glaciers`],Qo=[`lakes`],$o=450,es=.75,ts=()=>typeof WebGL2RenderingContext<`u`,ns,rs=()=>ns??={columns:P,rows:530,metres:new Float32Array(P*530),peak:0},$=class extends Pe{constructor(...e){super(...e),this._config=at({type:`custom:${lt}`}),this._layers=new Set(this._config.layers),this._selection=null,this._layersOpen=!1,this._toast=!1,this._nothingHere=!1,this._orientation=Vr,this._canTilt=ts(),this._device=null,this._camera=null,this._loader=ar({base:import.meta.url,version:`${ct}-5bdca516`}),this._gesture=new ci,this._raf=0,this._hassKey=``,this._paletteKey=``,this._viewKey=``,this._locationKey=``,this._watch=null,this._gl=null,this._tiltRaf=0,this._turning=!1,this._frame=()=>{this._raf=0,this._drawNow()},this._onData=()=>{this.requestUpdate(),this._requestDraw()},this._onPointerDown=e=>{let t=e.currentTarget;t.setPointerCapture?.(e.pointerId),this._stopTilt(),this._turning=this._canTilt&&(e.button===2||e.shiftKey),this._gesture.down(e.pointerId,...this._local(e)),t.classList.add(`dragging`)},this._onPointerMove=e=>{let t=this._renderer?.size;if(!this._camera||!t)return;if(this._canTilt){let n={camera:this._camera,orientation:this._orientation},r=this._gesture.movePose(e.pointerId,...this._local(e),n,t,this._turning);r!==null&&(r.camera!==n.camera||r.orientation!==n.orientation)&&this._setPose(r);return}let n=this._gesture.move(e.pointerId,...this._local(e),this._camera,t);n!==null&&n!==this._camera&&this._setCamera(n)},this._onContextMenu=e=>{this._canTilt&&e.preventDefault()},this._onPointerUp=e=>{let[t,n]=this._local(e),r=this._gesture.up(e.pointerId,e.type!==`pointerup`,performance.now());this._gesture.active||e.currentTarget.classList.remove(`dragging`);let i=this._renderer;if(i&&this._camera){if(r===`double-tap`&&!this._flat){let e=new Qr(this._camera,this._orientation,i.size,this._loader.store.relief).pick(t,n,this._loader.store.relief),r=e===null?this._camera:{...this._camera,x:e[0],y:e[1]};this._setCamera(ei(r,i.size,B*B))}else r===`double-tap`?this._setCamera(on(this._camera,i.size,t,n,B*B)):r===`tap`&&this._select(i.hit(this._state(this._camera),t,n))}},this._wheel={handleEvent:e=>{if(!(e.ctrlKey||e.metaKey)){this._toast=!0,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>this._toast=!1,Jo);return}e.preventDefault();let t=this._renderer?.size;this._camera&&t&&(this._flat?this._setCamera(on(this._camera,t,...this._local(e),mi(e.deltaY))):this._setCamera(ei(this._camera,t,mi(e.deltaY))))},passive:!1},this._onKeyDown=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=pi(e.key,e.shiftKey,this._canTilt),n=this._renderer;if(!t||!n||!this._camera)return;e.preventDefault();let r=n.size;if(t.kind===`pan`)this._setCamera(this._flat?sn(this._camera,r,t.dx,t.dy):$r(this._camera,this._orientation,r,t.dx,t.dy));else if(t.kind===`orient`)this._orientBy(t.pitch,t.bearing);else if(t.kind===`zoom`)this._zoomBy(t.factor);else if(t.kind===`reset`)this._resetView();else{this._drawNow();let e=n.hit(this._state(this._camera),r.width/2,r.height/2);this._select(e),this._nothingHere=e===null}},this._zoomToSelection=()=>{let e=this._renderer;if(!e||this._selection===null)return;let t=e.boxOf(this._selection);t&&this._setCamera(tn(t,e.size,Ko))},this._onDocumentPointer=e=>{this._layersOpen&&(e.composedPath().some(e=>e instanceof HTMLElement&&(e.classList.contains(`layers`)||e.classList.contains(`layers-button`)))||this._closeLayers(!1))},this._onLayersKeyDown=e=>{e.key===`Escape`&&(e.stopPropagation(),this._closeLayers(!0))}}static{this.styles=Go}setConfig(e){let t=at(e),n=this._config;this._config=t,t.layers.join()!==n.layers.join()&&(this._layers=new Set(t.layers)),t.view!==n.view&&(this._camera=this._openingCamera()),t.theme!==n.theme&&this._refreshPalette(!1),t.show_layer_control||(this._layersOpen=!1),this.isConnected&&this._syncDeviceWatch(),this._requestDraw()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:7,min_columns:6,min_rows:7}}static getStubConfig(){return{}}static getConfigElement(){return document.createElement(`${lt}-editor`)}connectedCallback(){super.connectedCallback(),this._unsubscribe=this._loader.subscribe(this._onData),document.addEventListener(`pointerdown`,this._onDocumentPointer,!0),this._syncDeviceWatch(),this._renderer&&(this._observe(),this.updateComplete.then(()=>this._refreshPalette(!0)))}disconnectedCallback(){super.disconnectedCallback(),this._unsubscribe?.(),document.removeEventListener(`pointerdown`,this._onDocumentPointer,!0),this._resizeObserver?.disconnect(),cancelAnimationFrame(this._raf),this._raf=0,clearTimeout(this._toastTimer),this._gesture.reset(),this._stopDeviceWatch(),cancelAnimationFrame(this._tiltRaf),this._tiltRaf=0}shouldUpdate(e){return e.size===1&&e.has(`hass`)?this._hassFingerprint()!==this._hassKey||this._currentLocationKey()!==this._locationKey:!0}firstUpdated(){let e=this._canvas;if(e){try{this._renderer=new xo(e,this._loader.store,()=>new Path2D)}catch(e){console.error(`[austria-map-card] no canvas to draw on`,e);return}this._observe(),this._loader.request([`base`])}}updated(e){let t=e.has(`hass`)&&this._hassFingerprint()!==this._hassKey;e.has(`hass`)&&(this._hassKey=this._hassFingerprint()),this._refreshPalette(!1),t&&requestAnimationFrame(()=>this._refreshPalette(!0));let n=this._currentLocationKey();n!==this._locationKey&&(this._locationKey=n,this._requestDraw())}_observe(){let e=this._stage;e&&(this._resizeObserver?.disconnect(),this._resizeObserver=new ResizeObserver(e=>this._onResize(e[0]?.contentRect)),this._resizeObserver.observe(e))}_onResize(e){let t=this._renderer;if(!e||!t)return;let n={width:Math.floor(e.width),height:Math.floor(e.height)};if(n.width<=0||n.height<=0)return;let r=t.size;(n.width!==r.width||n.height!==r.height)&&(t.resize(n.width,n.height,window.devicePixelRatio),this._gl&&this._reliefCanvas&&this._gl.resize(this._reliefCanvas,n.width,n.height,window.devicePixelRatio),t.hasPalette||this._refreshPalette(!0),this._camera=this._camera!==null&&r.width>0?cn(this._camera,r,n):this._openingCamera(),this._drawNow())}_isDark(){return this.hass?.themes?.darkMode??window.matchMedia(`(prefers-color-scheme: dark)`).matches}_hassFingerprint(){let e=this.hass;return[Ft(e),e?.themes?.darkMode,e?.themes?.theme,e?.selectedTheme?.theme].join(`|`)}_refreshPalette(e){let t=this._renderer,n=this._probe;if(!t||!n)return;let r=`${this._hassFingerprint()}|${this._config.theme}`;if(!e&&r===this._paletteKey&&t.hasPalette)return;let i=Mi(n,this._isDark());i===null?this._paletteKey=``:(this._paletteKey=r,this._palette=Wo(this._config.theme,i),t.setPalette(this._palette),this._requestDraw())}_currentLocationKey(){let e=this._config;return e.show_location?Br(this.hass,e.location,this._device):``}_here(){let e=this._config;if(!e.show_location)return null;let t=zr(this.hass,e.location,this._device);return t===null?null:Xt(t.latitude,t.longitude)}_syncDeviceWatch(){if(!(this._config.show_location&&this._config.location===`device`)){this._stopDeviceWatch();return}let e=typeof navigator>`u`?void 0:navigator.geolocation;this._watch===null&&e!==void 0&&(this._watch=e.watchPosition(e=>this._device={latitude:e.coords.latitude,longitude:e.coords.longitude},e=>console.warn(`[austria-map-card] no device position:`,e.message),{maximumAge:6e4,timeout:3e4}))}_stopDeviceWatch(){this._watch!==null&&(navigator.geolocation?.clearWatch(this._watch),this._watch=null)}_goHere(){let e=this._here(),t=this._renderer?.size;if(e===null||!t)return;let[n,r]=e;this._setCamera(tn([n-qo,r-qo,n+qo,r+qo],t,0))}_openingCamera(){let e=this._renderer?.size;if(!e||e.width===0)return null;let t=this._config.view;if(t===`austria`)return en(e);let n=this._loader.store.overview;return n===void 0?null:tn(n.index.box(Ke.indexOf(t)),e,16)}_setCamera(e){this._camera=e,this._requestDraw()}_zoomBy(e){let t=this._renderer?.size;this._camera&&t&&(this._flat?this._setCamera(on(this._camera,t,t.width/2,t.height/2,e)):this._setCamera(ei(this._camera,t,e)))}_resetView(){let e=this._openingCamera();this._stopTilt(),this._orientation=Vr,e&&this._setCamera(e)}get _flat(){return qr(this._orientation)||!this._canTilt}_relief(){if(this._gl!==null||!this._canTilt)return this._gl;let e=this._reliefCanvas,t=this._renderer?.size;return!e||!t?null:(this._gl=Gi.create(e),this._gl===null?(this._canTilt=!1,this._orientation=Vr,null):(this._gl.resize(e,t.width,t.height,window.devicePixelRatio),this._gl))}_setPose(e){let t=this._renderer?.size;if(!t)return;let{orientation:n}=e;n.pitch===0&&Math.abs(n.bearing)<.05&&(n=Vr),this._orientation=n,this._setCamera(qr(n)?$t(e.camera,t):ti(e.camera,t))}_orientBy(e,t){this._camera&&this._canTilt&&(this._stopTilt(),this._setPose({camera:this._camera,orientation:Yr(this._orientation,e,t)}))}_stopTilt(){cancelAnimationFrame(this._tiltRaf),this._tiltRaf=0}_tiltTo(e){this._stopTilt();let t=this._orientation,n=Jr(e.bearing-t.bearing);if(window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches){this._camera&&this._setPose({camera:this._camera,orientation:e});return}let r=performance.now(),i=a=>{let o=Math.min(1,(a-r)/$o),s=o<.5?2*o*o:1-(-2*o+2)**2/2,c=this._camera;c&&(this._setPose({camera:c,orientation:o>=1?e:{pitch:t.pitch+(e.pitch-t.pitch)*s,bearing:Jr(t.bearing+n*s)}}),this._tiltRaf=o<1?requestAnimationFrame(i):0)};this._tiltRaf=requestAnimationFrame(i)}_toggleTilt(){this._tiltTo(this._orientation.pitch>0?Vr:{pitch:Wr,bearing:this._orientation.bearing})}_faceNorth(){this._tiltTo({pitch:this._orientation.pitch,bearing:0})}_drapeLayers(){return new Set(Zo.filter(e=>this._layers.has(e)))}_updateDrape(e){let t=this._palette;if(t===void 0)return;if(this._drape===void 0){let e=document.createElement(`canvas`);this._drape={canvas:e,renderer:new xo(e,this._loader.store,()=>new Path2D),key:``},this._drape.renderer.resize(Xo,Math.round(Xo*530/P),1,Xo)}let n=this._drape,r=this._drapeLayers(),i=this._selection?.kind===`city`||this._selection?.kind===`peak`?null:this._selection,a=t.lights!==void 0&&this._layers.has(`cities`),o=[this._loader.store.revision,[...r].join(),a,this._paletteKey,JSON.stringify(i)].join(`|`);o!==n.key&&(n.key=o,n.renderer.setPalette(t),n.renderer.draw({camera:{x:P/2,y:265,k:Xo/P},layers:r,showLabels:!1,selection:i,here:null,fillsOnly:!0,lights:a}),e.setDrape(n.canvas,o))}_state(e){return{camera:e,layers:this._layers,showLabels:this._config.show_labels,selection:this._selection,here:this._here()}}_requestDraw(){!this._raf&&this.isConnected&&(this._raf=requestAnimationFrame(this._frame))}_drawNow(){let e=this._renderer;if(!e)return;this._camera??=this._openingCamera();let t=this._camera??en(e.size);this._loader.request(Pr(this._layers,t.k)),this._palette?.hillshade!==void 0&&this._layers.has(`terrain`)&&this._loader.request([`relief`]),this._palette?.lights!==void 0&&this._layers.has(`cities`)&&this._loader.request([`lights`]);let n=this._flat?null:this._relief();if(n===null||n.lost)this._reliefCanvas&&(this._reliefCanvas.hidden=!0),n?.lost&&(this._canTilt=!1,this._orientation=Vr),e.draw(this._state(t));else{this._reliefCanvas&&(this._reliefCanvas.hidden=!1);let r=/* @__PURE__ */ new Set([...this._drapeLayers(),...Qo.filter(e=>this._layers.has(e))]);this._loader.request([`relief`,...Pr(r,Xo/P)]);let i=this._loader.store;n.setRelief(i.relief??rs()),this._updateDrape(n);let a=new Qr(t,this._orientation,e.size,i.relief);n.draw(a,this._palette?ia(i,this._layers,t.k,this._selection,this._palette):[],this._palette?oa(i,this._layers,this._palette):[],this._palette?.sea?vi(this._palette.sea.deep):null,this._palette?.shadow),e.drawTilted(this._state(t),a)}this._syncView(t,e.size)}_syncView(e,t){let n=Qt(e,t),r=[n<=1.0001,n>=39.9999,...Nr.map(t=>e.k>=t.minScale)].join();r!==this._viewKey&&(this._viewKey=r,this.requestUpdate())}_local(e){let t=e.currentTarget.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}_select(e){this._selection=e,this._nothingHere=!1,e?.kind===`city`&&this._loader.request([`borders`]),e?.kind===`peak`&&this._loader.request([`borders`,`gemeinden`]),this._requestDraw()}_toggleLayer(e){let t=new Set(this._layers);t.delete(e)||t.add(e),this._layers=t,this._requestDraw()}_layerNote(e){if(!this._layers.has(e.id))return null;let t=this._camera?.k??0;if(t<e.minScale)return`zoom`;let n=[`base`,...e.chunks(t)].map(e=>this._loader.state(e));return n.includes(`failed`)||n.includes(`outdated`)?`failed`:n.includes(`loading`)?`loading`:null}_closeLayers(e){this._layersOpen&&(this._layersOpen=!1,e&&this._layersButton?.focus())}_t(e,t){return Pt(e,Ft(this.hass),t)}get _fixedHeight(){let e=this._config.grid_options?.rows??this.getGridOptions().rows;return this.layout===`grid`&&typeof e==`number`}render(){let e=this._config,t=this._loader.state(`base`)===`ready`,n=this._renderer?.size,r=this._camera&&n?Qt(this._camera,n):1;return k`
      <ha-card class=${this._fixedHeight?`fixed-height`:``}>
        <span class="probe" aria-hidden="true"></span>
        ${e.title?k`<h2 class="title">${e.title}</h2>`:A}
        <div class="stage theme-${e.theme}">
          <canvas
            class=${We({map:!0,zoomed:r>1.0001,tilted:!this._flat})}
            tabindex="0"
            role="application"
            aria-label=${this._t(`card.map_label`)}
            aria-describedby="map-help"
            @pointerdown=${this._onPointerDown}
            @pointermove=${this._onPointerMove}
            @pointerup=${this._onPointerUp}
            @pointercancel=${this._onPointerUp}
            @wheel=${this._wheel}
            @keydown=${this._onKeyDown}
            @contextmenu=${this._onContextMenu}
          ></canvas>
          ${this._canTilt?k`<canvas class="relief" aria-hidden="true" hidden></canvas>`:A}
          <span class="crosshair" aria-hidden="true"></span>
          <span id="map-help" class="sr-only"
            >${this._t(`card.map_help`)}${this._canTilt?` ${this._t(`card.map_help_tilt`)}`:``}</span
          >
          ${t?A:this._renderLoading()} ${this._renderReliefLoading()}
          <div class="controls">
            ${this._renderToolbar(r)} ${this._layersOpen&&e.show_layer_control?this._renderLayers():A}
          </div>
          ${this._renderNotice()}
        </div>
        ${this._renderInfo()} ${this._renderCredit()}
      </ha-card>
    `}_renderLoading(){let e=this._loader.state(`base`);return e===`failed`||e===`outdated`?A:k`<div class="loading" role="status">${this._t(`card.loading`)}</div>`}_renderReliefLoading(){return this._flat||this._loader.state(`relief`)!==`loading`?A:k`<div class="toast" role="status">${this._t(`card.loading_relief`)}</div>`}_tool(e,t,n,r=!1){return k`
      <button type="button" class="tool" aria-label=${e} title=${e} ?disabled=${r} @click=${n}>
        <ha-icon icon=${t} aria-hidden="true"></ha-icon>
      </button>
    `}_renderCompass(){if(!this._canTilt)return A;let{pitch:e,bearing:t}=this._orientation,n=this._t(`controls.north`);return k`
      <button type="button" class="compass" aria-label=${n} title=${n} @click=${()=>this._faceNorth()}>
        <svg
          viewBox="-20 -20 40 40"
          aria-hidden="true"
          style=${`transform: rotateX(${e*es}rad) rotate(${-t}rad)`}
        >
          <circle class="compass-ring" r="18.5" />
          <path class="compass-ticks" d="M18.5 0h-3M0 18.5v-3M-18.5 0h3" />
          <path class="compass-south" d="M-3.4 0L0 10.5L3.4 0Z" />
          <path class="compass-north" d="M-3.4 0L0 -10.5L3.4 0Z" />
          <text class="compass-n" y="-14">N</text>
        </svg>
      </button>
    `}_renderToolbar(e){let t=this._t(`controls.layers`);return k`
      <div class="toolbar" role="group" aria-label=${this._t(`controls.group`)}>
        ${this._renderCompass()}
        ${this._config.show_layer_control?k`
              <button
                type="button"
                class="tool layers-button"
                aria-label=${t}
                title=${t}
                aria-expanded=${this._layersOpen?`true`:`false`}
                aria-controls="layers"
                @click=${()=>this._layersOpen=!this._layersOpen}
              >
                <ha-icon icon="mdi:layers-outline" aria-hidden="true"></ha-icon>
              </button>
              <span class="tool-gap"></span>
            `:A}
        ${this._tool(this._t(`controls.zoom_in`),`mdi:plus`,()=>this._zoomBy(B),e>=39.9999)}
        ${this._tool(this._t(`controls.zoom_out`),`mdi:minus`,()=>this._zoomBy(1/B),e<=1.0001)}
        ${this._tool(this._t(`controls.reset`),`mdi:fit-to-screen-outline`,()=>this._resetView())}
        ${this._canTilt?k`
              <button
                type="button"
                class="tool"
                aria-label=${this._t(`controls.tilt`)}
                title=${this._t(`controls.tilt`)}
                aria-pressed=${this._orientation.pitch>0?`true`:`false`}
                @click=${()=>this._toggleTilt()}
              >
                <ha-icon icon="mdi:rotate-3d-variant" aria-hidden="true"></ha-icon>
              </button>
            `:A}
        ${this._config.show_location?this._tool(this._t(`controls.my_location`),`mdi:crosshairs-gps`,()=>this._goHere(),this._here()===null):A}
      </div>
    `}_renderLayers(){return k`
      <div id="layers" class="layers" role="group" aria-labelledby="layers-title" @keydown=${this._onLayersKeyDown}>
        <h3 id="layers-title">${this._t(`controls.layers`)}</h3>
        ${Nr.map(e=>{let t=this._layerNote(e);return k`
            <button
              type="button"
              class="layer"
              role="switch"
              aria-checked=${this._layers.has(e.id)?`true`:`false`}
              @click=${()=>this._toggleLayer(e.id)}
            >
              <ha-icon icon=${e.icon} aria-hidden="true"></ha-icon>
              <span class="layer-text">
                <span>${this._t(`layers.${e.id}`)}</span>
                ${t?k`<span class="layer-note">${this._t(`layer_notes.${t}`)}</span>`:A}
              </span>
              <span class="switch" aria-hidden="true"></span>
            </button>
          `})}
      </div>
    `}_renderNotice(){let e=this._loader;return e.outdated?k`
        <div class="notice" role="alert">
          <span>${this._t(`card.outdated`)}</span>
          <button type="button" class="text" @click=${()=>window.location.reload()}>${this._t(`card.reload`)}</button>
        </div>
      `:e.failed.length>0?k`
        <div class="notice" role="alert">
          <span>${this._t(`card.load_failed`)}</span>
          <button type="button" class="text" @click=${()=>e.retry()}>${this._t(`card.retry`)}</button>
        </div>
      `:this._toast?k`<div class="toast" role="status">${this._t(`card.zoom_hint`)}</div>`:A}_number(e,t){try{return new Intl.NumberFormat(Ft(this.hass),t).format(e)}catch{return String(e)}}_factValue(e){switch(e.format){case`metres`:return`${this._number(e.value)} m`;case`kilometres`:return`${this._number(e.value/10,{maximumFractionDigits:+(e.value<1e3)})} km`;case`square_kilometres`:return`${this._number(e.value/100,{maximumFractionDigits:+(e.value<1e5)})} km²`;case`postcode`:return e.value<1e4?String(e.value):`${String(Math.floor(e.value/1e4))}–${String(e.value%1e4)}`;case`area_code`:return`0${String(e.value)}`;case`text`:return e.text??``;default:return this._number(e.value)}}_renderFacts(e){return e.facts.length===0?A:k`
      <dl class="facts">
        ${e.facts.map(e=>k`
            <div>
              <dt>${this._t(e.label)}</dt>
              <dd>${this._factValue(e)}</dd>
            </div>
          `)}
      </dl>
    `}_renderStand(e){let t=[...new Set(e.facts.flatMap(e=>e.source?[`${e.source.holder} ${e.source.stand}`]:[]))];return t.length===0?A:k`<p class="info-stand">${this._t(`card.stand`,{dates:t.join(`, `)})}</p>`}_renderTrail(e){let t=this._selection?.kind!==`river`&&this._selection?.kind!==`road`,n=/* @__PURE__ */ new Set([e.name]),r=e.parents.filter(e=>!n.has(e.name)&&(n.add(e.name),!0));if(r.length===0)return A;let i=t?[...r].reverse():r;return k`
      <nav class="info-trail ${t?`chain`:`list`}" aria-label=${this._t(`card.trail_label`)}>
        <ol lang="de">
          ${i.map(e=>k`
              <li>
                <button type="button" class="link" @click=${()=>this._selectStep(e.feature)}>${e.name}</button>
              </li>
            `)}
          ${t?k`<li aria-current="location">${e.name}</li>`:A}
        </ol>
      </nav>
    `}async _selectStep(e){this._select(e),await this.updateComplete,this.renderRoot.querySelector(`.info-name`)?.focus()}_renderInfo(){let e=this._selection===null?null:Mn(this._loader.store,this._selection);return k`
      <section class="info" aria-label=${this._t(`card.info_label`)}>
        ${e===null?A:this._renderTrail(e)}
        <div class="info-live" aria-live="polite" aria-atomic="true">
          ${e===null?k`<p class="info-idle">${this._t(this._nothingHere?`card.nothing_here`:`card.info_idle`)}</p>`:k`
                <p class="info-name" tabindex="-1">
                  <span lang="de">${e.name}</span>
                  <span class="info-kind">${this._t(e.kind)}</span>
                </p>
                ${this._renderFacts(e)} ${this._renderStand(e)}
              `}
        </div>
        ${e===null?A:k`
              <div class="info-actions">
                <button type="button" class="text" @click=${this._zoomToSelection}>${this._t(`controls.zoom_here`)}</button>
                <button
                  type="button"
                  class="icon"
                  aria-label=${this._t(`controls.clear`)}
                  title=${this._t(`controls.clear`)}
                  @click=${()=>this._select(null)}
                >
                  <ha-icon icon="mdi:close" aria-hidden="true"></ha-icon>
                </button>
              </div>
            `}
      </section>
    `}_renderCredit(){let e=this._loader.store.sources();if(e.length===0)return A;let t=[...new Set(e.map(e=>e.holder))].join(`, `),n=e[0]?.licence??``;return k`
      <p class="credit">
        ${this._t(`card.credit`,{holders:t})} ·
        <a href=${Yo} target="_blank" rel="noopener noreferrer">${n}</a>
      </p>
    `}};N([Re({attribute:!1})],$.prototype,`hass`,void 0),N([Re({reflect:!0})],$.prototype,`layout`,void 0),N([j()],$.prototype,`_config`,void 0),N([j()],$.prototype,`_layers`,void 0),N([j()],$.prototype,`_selection`,void 0),N([j()],$.prototype,`_layersOpen`,void 0),N([j()],$.prototype,`_toast`,void 0),N([j()],$.prototype,`_nothingHere`,void 0),N([j()],$.prototype,`_orientation`,void 0),N([j()],$.prototype,`_canTilt`,void 0),N([j()],$.prototype,`_device`,void 0),N([Be(`canvas.map`)],$.prototype,`_canvas`,void 0),N([Be(`canvas.relief`)],$.prototype,`_reliefCanvas`,void 0),N([Be(`.stage`)],$.prototype,`_stage`,void 0),N([Be(`.probe`)],$.prototype,`_probe`,void 0),N([Be(`.layers-button`)],$.prototype,`_layersButton`,void 0),$=N([Fe(lt)],$);var is=window;is.customCards??=[],is.customCards.some(e=>e.type===`austria-map-card`)||is.customCards.push({type:lt,name:ut,description:`A zoomable map of Austria with terrain, rivers, borders and towns.`,preview:!0,documentationURL:dt});export{$ as AustriaMapCard};