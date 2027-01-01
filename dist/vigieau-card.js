function e(e,t,i,r){var s,n=arguments.length,o=n<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)o=Reflect.decorate(e,t,i,r);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(o=(n<3?s(o):n>3?s(t,i,o):s(t,i))||o);return n>3&&o&&Object.defineProperty(t,i,o),o}"function"==typeof SuppressedError&&SuppressedError;const t=globalThis,i=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,r=Symbol(),s=new WeakMap;let n=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==r)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(i&&void 0===e){const i=void 0!==t&&1===t.length;i&&(e=s.get(t)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&s.set(t,e))}return e}toString(){return this.cssText}};const o=(e,...t)=>{const i=1===e.length?e[0]:t.reduce((t,i,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new n(i,e,r)},a=i?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return(e=>new n("string"==typeof e?e:e+"",void 0,r))(t)})(e):e,{is:c,defineProperty:l,getOwnPropertyDescriptor:d,getOwnPropertyNames:h,getOwnPropertySymbols:_,getPrototypeOf:g}=Object,p=globalThis,u=p.trustedTypes,f=u?u.emptyScript:"",v=p.reactiveElementPolyfillSupport,m=(e,t)=>e,y={toAttribute(e,t){switch(t){case Boolean:e=e?f:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=null!==e;break;case Number:i=null===e?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch(e){i=null}}return i}},$=(e,t)=>!c(e,t),w={attribute:!0,type:String,converter:y,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=w){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);void 0!==r&&l(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){const n=r?.call(this);s?.call(this,t),this.requestUpdate(e,n,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??w}static _$Ei(){if(this.hasOwnProperty(m("elementProperties")))return;const e=g(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(m("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(m("properties"))){const e=this.properties,t=[...h(e),..._(e)];for(const i of t)this.createProperty(i,e[i])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const i=this._$Eu(e,t);void 0!==i&&this._$Eh.set(i,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const e of i)t.unshift(a(e))}else void 0!==e&&t.push(a(e));return t}static _$Eu(e,t){const i=t.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((e,r)=>{if(i)e.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const i of r){const r=document.createElement("style"),s=t.litNonce;void 0!==s&&r.setAttribute("nonce",s),r.textContent=i.cssText,e.appendChild(r)}})(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(void 0!==r&&!0===i.reflect){const s=(void 0!==i.converter?.toAttribute?i.converter:y).toAttribute(t,i.type);this._$Em=e,null==s?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(void 0!==r&&this._$Em!==r){const e=i.getPropertyOptions(r),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:y;this._$Em=r;const n=s.fromAttribute(t,e.type);this[r]=n??this._$Ej?.get(r)??n,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(void 0!==e){const n=this.constructor;if(!1===r&&(s=this[e]),i??=n.getPropertyOptions(e),!((i.hasChanged??$)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,i))))return;this.C(e,t,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},n){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),!0!==s||void 0!==n)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,i]of e){const{wrapped:e}=i,r=this[t];!0!==e||this._$AL.has(t)||void 0===r||this.C(t,void 0,i,r)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[m("elementProperties")]=new Map,b[m("finalized")]=new Map,v?.({ReactiveElement:b}),(p.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,A=e=>e,E=x.trustedTypes,C=E?E.createPolicy("lit-html",{createHTML:e=>e}):void 0,S="$lit$",k=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+k,R=`<${P}>`,N=document,U=()=>N.createComment(""),O=e=>null===e||"object"!=typeof e&&"function"!=typeof e,M=Array.isArray,z="[ \t\n\f\r]",T=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,L=/>/g,j=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,B=/"/g,I=/^(?:script|style|textarea|title)$/i,V=(e=>(t,...i)=>({_$litType$:e,strings:t,values:i}))(1),q=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),F=new WeakMap,G=N.createTreeWalker(N,129);function K(e,t){if(!M(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==C?C.createHTML(t):t}const J=(e,t)=>{const i=e.length-1,r=[];let s,n=2===t?"<svg>":3===t?"<math>":"",o=T;for(let t=0;t<i;t++){const i=e[t];let a,c,l=-1,d=0;for(;d<i.length&&(o.lastIndex=d,c=o.exec(i),null!==c);)d=o.lastIndex,o===T?"!--"===c[1]?o=H:void 0!==c[1]?o=L:void 0!==c[2]?(I.test(c[2])&&(s=RegExp("</"+c[2],"g")),o=j):void 0!==c[3]&&(o=j):o===j?">"===c[0]?(o=s??T,l=-1):void 0===c[1]?l=-2:(l=o.lastIndex-c[2].length,a=c[1],o=void 0===c[3]?j:'"'===c[3]?B:D):o===B||o===D?o=j:o===H||o===L?o=T:(o=j,s=void 0);const h=o===j&&e[t+1].startsWith("/>")?" ":"";n+=o===T?i+R:l>=0?(r.push(a),i.slice(0,l)+S+i.slice(l)+k+h):i+k+(-2===l?t:h)}return[K(e,n+(e[i]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),r]};class Z{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,n=0;const o=e.length-1,a=this.parts,[c,l]=J(e,t);if(this.el=Z.createElement(c,i),G.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(r=G.nextNode())&&a.length<o;){if(1===r.nodeType){if(r.hasAttributes())for(const e of r.getAttributeNames())if(e.endsWith(S)){const t=l[n++],i=r.getAttribute(e).split(k),o=/([.?@])?(.*)/.exec(t);a.push({type:1,index:s,name:o[2],strings:i,ctor:"."===o[1]?te:"?"===o[1]?ie:"@"===o[1]?re:ee}),r.removeAttribute(e)}else e.startsWith(k)&&(a.push({type:6,index:s}),r.removeAttribute(e));if(I.test(r.tagName)){const e=r.textContent.split(k),t=e.length-1;if(t>0){r.textContent=E?E.emptyScript:"";for(let i=0;i<t;i++)r.append(e[i],U()),G.nextNode(),a.push({type:2,index:++s});r.append(e[t],U())}}}else if(8===r.nodeType)if(r.data===P)a.push({type:2,index:s});else{let e=-1;for(;-1!==(e=r.data.indexOf(k,e+1));)a.push({type:7,index:s}),e+=k.length-1}s++}}static createElement(e,t){const i=N.createElement("template");return i.innerHTML=e,i}}function Y(e,t,i=e,r){if(t===q)return t;let s=void 0!==r?i._$Co?.[r]:i._$Cl;const n=O(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(e),s._$AT(e,i,r)),void 0!==r?(i._$Co??=[])[r]=s:i._$Cl=s),void 0!==s&&(t=Y(e,s._$AS(e,t.values),s,r)),t}class Q{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??N).importNode(t,!0);G.currentNode=r;let s=G.nextNode(),n=0,o=0,a=i[0];for(;void 0!==a;){if(n===a.index){let t;2===a.type?t=new X(s,s.nextSibling,this,e):1===a.type?t=new a.ctor(s,a.name,a.strings,this,e):6===a.type&&(t=new se(s,this,e)),this._$AV.push(t),a=i[++o]}n!==a?.index&&(s=G.nextNode(),n++)}return G.currentNode=N,r}p(e){let t=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Y(this,e,t),O(e)?e===W||null==e||""===e?(this._$AH!==W&&this._$AR(),this._$AH=W):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>M(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==W&&O(this._$AH)?this._$AA.nextSibling.data=e:this.T(N.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r="number"==typeof i?this._$AC(e):(void 0===i.el&&(i.el=Z.createElement(K(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const e=new Q(r,this),i=e.u(this.options);e.p(t),this.T(i),this._$AH=e}}_$AC(e){let t=F.get(e.strings);return void 0===t&&F.set(e.strings,t=new Z(e)),t}k(e){M(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new X(this.O(U()),this.O(U()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const t=A(e).nextSibling;A(e).remove(),e=t}}setConnected(e){void 0===this._$AM&&(this._$Cv=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=W,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=W}_$AI(e,t=this,i,r){const s=this.strings;let n=!1;if(void 0===s)e=Y(this,e,t,0),n=!O(e)||e!==this._$AH&&e!==q,n&&(this._$AH=e);else{const r=e;let o,a;for(e=s[0],o=0;o<s.length-1;o++)a=Y(this,r[i+o],t,o),a===q&&(a=this._$AH[o]),n||=!O(a)||a!==this._$AH[o],a===W?e=W:e!==W&&(e+=(a??"")+s[o+1]),this._$AH[o]=a}n&&!r&&this.j(e)}j(e){e===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===W?void 0:e}}class ie extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==W)}}class re extends ee{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=Y(this,e,t,0)??W)===q)return;const i=this._$AH,r=e===W&&i!==W||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==W&&(i===W||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Y(this,e)}}const ne=x.litHtmlPolyfillSupport;ne?.(Z,X),(x.litHtmlVersions??=[]).push("3.3.3");const oe=globalThis;class ae extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=((e,t,i)=>{const r=i?.renderBefore??t;let s=r._$litPart$;if(void 0===s){const e=i?.renderBefore??null;r._$litPart$=s=new X(t.insertBefore(U(),e),e,void 0,i??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}}ae._$litElement$=!0,ae.finalized=!0,oe.litElementHydrateSupport?.({LitElement:ae});const ce=oe.litElementPolyfillSupport;ce?.({LitElement:ae}),(oe.litElementVersions??=[]).push("4.2.2");const le=e=>(t,i)=>{void 0!==i?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},de={attribute:!0,type:String,converter:y,reflect:!1,hasChanged:$},he=(e=de,t,i)=>{const{kind:r,metadata:s}=i;let n=globalThis.litPropertyMetadata.get(s);if(void 0===n&&globalThis.litPropertyMetadata.set(s,n=new Map),"setter"===r&&((e=Object.create(e)).wrapped=!0),n.set(i.name,e),"accessor"===r){const{name:r}=i;return{set(i){const s=t.get.call(this);t.set.call(this,i),this.requestUpdate(r,s,e,!0,i)},init(t){return void 0!==t&&this.C(r,void 0,e,t),t}}}if("setter"===r){const{name:r}=i;return function(i){const s=this[r];t.call(this,i),this.requestUpdate(r,s,e,!0,i)}}throw Error("Unsupported decorator location: "+r)};function _e(e){return(t,i)=>"object"==typeof i?he(e,t,i):((e,t,i)=>{const r=t.hasOwnProperty(i);return t.constructor.createProperty(i,e),r?Object.getOwnPropertyDescriptor(t,i):void 0})(e,t,i)}function ge(e){return _e({...e,state:!0,attribute:!1})}const pe={en:{city_code:"City code or slug",city_code_helper:"Ex: 35322 (INSEE code) or thorigne_fouillard (slug). Auto-generates entities when not set manually.",city_code_empty:"Leave empty to select entities manually.",alert_level_entity:"Alert level entity",alert_level_numeric_entity:"Numeric alert level entity (optional)",restriction_entities:"Restriction entities",show_alert_level:"Show alert level",show_restrictions:"Show restrictions",toggle_restrictions:"Show/hide restrictions",compact:"Compact size",hide_no_restriction:"Hide no restriction",show_city:"Show city",active_restrictions:"active restriction(s)",active_restrictions_hint:"Usage categories with a restriction among configured entities (independent of the global alert level)",alert_level_hint:"Global drought alert level (0 to 4 scale)",alert_level_number:"level {number}/4",unknown:"Unknown",no_data:"No data",configure_entities:"Please configure entities in the card editor",currently_restricted:"Currently restricted",yes:"Yes",no:"No",next_restriction:"Next restriction",entity_unavailable:"Entity unavailable",entity_not_found:"Entity not found",entity_unknown:"Unknown state",no_active_restrictions:"No active restrictions",progress_bar:"Progress bar",refresh:"Refresh",fountains:"Fountains",gardens:"Gardens",lawns:"Lawns",vehicle_wash:"Vehicle Wash",pools:"Pools",roads:"Roads",roofs:"Roofs",ponds:"Ponds","categorie.alimentation_des_fontaines":"Fountains","categorie.jardins_potagers":"Vegetable gardens","categorie.pelouses":"Lawns","categorie.lavage_des_vehicules":"Vehicle Wash","categorie.piscines":"Pools","categorie.voiries_trottoirs":"Roads and sidewalks","categorie.toitures_facades":"Roofs and facades","categorie.plans_deau":"Ponds","categorie.fountain_supply":"Fountain supply","categorie.lawn_watering":"Lawn watering","categorie.pool_draining_and_filling":"Pool draining and filling","categorie.vegetable_garden_watering":"Vegetable garden watering","categorie.vehicle_washing":"Vehicle washing","categorie.animal_use":"Animal use","categorie.canal_water_withdrawal":"Canal water withdrawal","categorie.golf_course_watering":"Golf course watering","categorie.market_gardening_and_crops":"Market gardening and crops","categorie.pond_filling_draining":"Pond filling and draining","categorie.river_navigation":"River navigation","categorie.river_works":"River works","categorie.road_and_pavement_watering":"Road and pavement watering","categorie.roof_and_facade_washing":"Roof and facade washing","categorie.specific_restriction":"Specific restriction","categorie.tree_and_plant_watering":"Tree and plant watering","categorie.watercraft_washing":"Watercraft washing"},fr:{city_code:"Code ville / slug",city_code_helper:"Ex: 35322 (code INSEE) ou thorigne_fouillard (slug). Génère automatiquement les entités si elles ne sont pas saisies.",city_code_empty:"Laissez vide pour sélectionner les entités manuellement.",alert_level_entity:"Entité niveau d'alerte",alert_level_numeric_entity:"Entité niveau numérique (optionnel)",restriction_entities:"Entités de restrictions",show_alert_level:"Afficher le niveau d'alerte",show_restrictions:"Afficher les restrictions",toggle_restrictions:"Afficher/masquer les restrictions",compact:"Taille compacte",hide_no_restriction:"Masquer sans restriction",show_city:"Afficher la ville",active_restrictions:"restriction(s) active(s)",active_restrictions_hint:"Catégories d'usage en restriction parmi les entités configurées (indépendant du niveau d'alerte global)",alert_level_hint:"Niveau d'alerte global de sécheresse (échelle 0 à 4)",alert_level_number:"niveau {number}/4",unknown:"Inconnu",no_data:"Aucune donnée",configure_entities:"Veuillez configurer les entités dans l'éditeur de carte",currently_restricted:"Restriction actuelle",yes:"Oui",no:"Non",next_restriction:"Prochaine restriction",entity_unavailable:"Entité indisponible",entity_not_found:"Entité introuvable",entity_unknown:"État inconnu",no_active_restrictions:"Aucune restriction active",progress_bar:"Barre de progression",refresh:"Rafraîchir",fountains:"Fontaines",gardens:"Jardins",lawns:"Pelouses",vehicle_wash:"Lavage de véhicules",pools:"Piscines",roads:"Routes",roofs:"Toits",ponds:"Étangs","categorie.alimentation_des_fontaines":"Alimentation des fontaines","categorie.jardins_potagers":"Jardins potagers","categorie.pelouses":"Pelouses","categorie.lavage_des_vehicules":"Lavage des véhicules","categorie.piscines":"Piscines","categorie.voiries_trottoirs":"Voiries et trottoirs","categorie.toitures_facades":"Toitures et façades","categorie.plans_deau":"Plans d'eau","categorie.fountain_supply":"Alimentation des fontaines","categorie.lawn_watering":"Arrosage des pelouses","categorie.pool_draining_and_filling":"Vidange et remplissage des piscines","categorie.vegetable_garden_watering":"Arrosage des potagers","categorie.vehicle_washing":"Lavage des véhicules","categorie.animal_use":"Usage pour animaux","categorie.canal_water_withdrawal":"Prélèvement en canaux","categorie.golf_course_watering":"Arrosage des golfs","categorie.market_gardening_and_crops":"Maraîchage et cultures","categorie.pond_filling_draining":"Remplissage et vidange des plans d'eau","categorie.river_navigation":"Navigation fluviale","categorie.river_works":"Travaux sur cours d'eau","categorie.road_and_pavement_watering":"Arrosage et nettoyage de la voirie","categorie.roof_and_facade_washing":"Nettoyage des toitures et façades","categorie.specific_restriction":"Restriction spécifique","categorie.tree_and_plant_watering":"Arrosage des arbres et plantes","categorie.watercraft_washing":"Lavage des embarcations"}};function ue(e,t="en"){return pe[t.startsWith("fr")?"fr":"en"][e]||e}const fe=["fountain_supply","lawn_watering","pool_draining_and_filling","vegetable_garden_watering","vehicle_washing","animal_use","canal_water_withdrawal","golf_course_watering","market_gardening_and_crops","pond_filling_draining","river_navigation","river_works","road_and_pavement_watering","roof_and_facade_washing","specific_restriction","tree_and_plant_watering","watercraft_washing"],ve={type:"custom:vigieau-card",city_code:"",alert_level_entity:"",alert_level_numeric_entity:"",restriction_entities:[],show_alert_level:!0,show_restrictions:!0,compact:!1,hide_no_restriction:!1,show_city:!0,sort:"severity",show_progress:!1};function me(e){const t=e.toLowerCase().trim(),i=fe.map(e=>`sensor.vigieau_aep_${e}_restrictions_in_${t}`),r=fe.map(e=>`binary_sensor.outdoor_vigieau_${t}_aep_${e}_allowed_in_${t}`);return{alert_level_entity:`sensor.outdoor_vigieau_${t}_aep_alert_level_in_${t}`,alert_level_numeric_entity:`sensor.outdoor_vigieau_${t}_aep_alert_level_in_${t}_numeric`,restriction_entities:[...i],restriction_binary_entities:r}}function ye(e,t){const i={...e};if(t&&t.trim()){const r=me(t);e.alert_level_entity||(i.alert_level_entity=r.alert_level_entity),e.alert_level_numeric_entity||(i.alert_level_numeric_entity=r.alert_level_numeric_entity),e.restriction_entities&&0!==e.restriction_entities.length||(i.restriction_entities=[...r.restriction_entities,...r.restriction_binary_entities])}return i}function $e(e){if(!e)return 0;return{"aucune restriction":0,vigilance:0,aucune:0,normale:0,aucun:0,rien:0,sensibilisation:1,alerte:2,"alerte renforcée":3,"réduction":3,"interdiction sauf exception":4,"interdiction sur plage horaire":4,crise:5,interdiction:5}[e.toLowerCase().trim()]??0}console.info("Vigieau Card v1.0.1-b9");const we={"aucune restriction":"green",vigilance:"green",alerte:"yellow","alerte renforcée":"orange",crise:"red","interdiction sauf exception":"orange",interdiction:"red","interdiction sur plage horaire":"orange",sensibilisation:"yellow","réduction":"orange"};function be(e){if(!e)return"grey";const t=e.toLowerCase().trim();return"unavailable"===t||"unknown"===t?"grey":we[t]||"grey"}function xe(e,t){const i=ue(`categorie.${e}`,t);return i!==`categorie.${e}`?i:e.replace(/_/g," ")}function Ae(e){return{alimentation_des_fontaines:"mdi:fountain",jardins_potagers:"mdi:flower",pelouses:"mdi:grass",lavage_des_vehicules:"mdi:car-wash",piscines:"mdi:pool",voiries_trottoirs:"mdi:road",toitures_facades:"mdi:roof",plans_deau:"mdi:water",fountain_supply:"mdi:fountain",lawn_watering:"mdi:grass",pool_draining_and_filling:"mdi:pool",vegetable_garden_watering:"mdi:watering-can",vehicle_washing:"mdi:car-wash",animal_use:"mdi:cow",canal_water_withdrawal:"mdi:water-pump",golf_course_watering:"mdi:golf",market_gardening_and_crops:"mdi:corn",pond_filling_draining:"mdi:waves",river_navigation:"mdi:ferry",river_works:"mdi:hydro-power",road_and_pavement_watering:"mdi:road",roof_and_facade_washing:"mdi:home-roof",specific_restriction:"mdi:alert",tree_and_plant_watering:"mdi:tree",watercraft_washing:"mdi:sail-boat",fountains:"mdi:fountain",gardens:"mdi:flower",lawns:"mdi:grass",vehicle_wash:"mdi:car-wash",pools:"mdi:pool",roads:"mdi:road",roofs:"mdi:roof",ponds:"mdi:water"}[e]||"mdi:water"}let Ee=class extends ae{constructor(){super(...arguments),this._restrictionsExpanded=!0,this._entities={alert_level:null,alert_level_numeric:null,restrictions:new Map}}static getStubConfig(){return{type:"custom:vigieau-card",city_code:"",alert_level_entity:"",alert_level_numeric_entity:"",restriction_entities:[],show_alert_level:!0,show_restrictions:!0,compact:!1,hide_no_restriction:!1,show_city:!0,sort:"severity",show_progress:!1}}static async getConfigElement(){return await Promise.resolve().then(function(){return ke}),document.createElement("vigieau-card-editor")}setConfig(e){const t=ye(e,e.city_code??"");this._config={...ve,...t},this._updateEntities()}getCardSize(){return 6}getGridOptions(){return{columns:12,min_columns:6}}shouldUpdate(e){if(e.has("_config"))return this._updateEntities(),!0;if(e.has("hass")){const t=e.get("hass");if(!t||!this._entities||!this._config)return this._updateEntities(),!0;if(this._config.alert_level_entity){const e=t.states[this._config.alert_level_entity],i=this.hass.states[this._config.alert_level_entity];if(e?.state!==i?.state)return this._updateEntities(),!0}if(this._config.alert_level_numeric_entity){const e=t.states[this._config.alert_level_numeric_entity],i=this.hass.states[this._config.alert_level_numeric_entity];if(e?.state!==i?.state)return this._updateEntities(),!0}const i=this._getRestrictionEntities().some(e=>t.states[e]?.state!==this.hass.states[e]?.state);return i&&this._updateEntities(),i}return!0}updated(e){super.updated(e)}_getRestrictionEntities(){return this._config.restriction_entities||[]}_getState(e){if(e&&this.hass)return this.hass.states[e]}_getColorFromAttributes(e){if(!e)return null;const t=e.Couleur??e.couleur;return t&&"string"==typeof t?t:null}_extractCategoryFromEntityId(e){const t=e.match(/^sensor\.vigieau_aep_(.+)_restrictions_in_/);if(t)return t[1];const i=e.match(/^binary_sensor\.outdoor_vigieau_.+_aep_(.+)_allowed_in_/);if(i)return i[1];const r=e.match(/^sensor\.(.+)_restrictions_/);if(r)return r[1];const s=e.match(/^binary_sensor\.vigieau-(.+)-/);if(s)return s[1];const n=e.split(".");return n.length>1?n[1].replace(/_restrictions.*$/,""):""}_updateEntities(){if(!this.hass||!this._config)return;const e=this._getState(this._config.alert_level_entity??null);this._entities.alert_level=e?.state||null,this._entities.alert_level_numeric=this._getState(this._config.alert_level_numeric_entity??null)?.state||null,this._entities.restrictions.clear();const t=this._getRestrictionEntities();for(const e of t){const t=this._getState(e);let i="";if(t){const e=t.attributes;e&&void 0!==e.categorie?i=e.categorie:e&&void 0!==e.category&&(i=e.category)}i||(i=this._extractCategoryFromEntityId(e)),this._entities.restrictions.set(e,{state:t?.state??"",entity_id:t?.entity_id??e,attributes:t?.attributes??{},category:i,entityFound:Boolean(t),isBinary:this._isBinarySensor(e)})}}_getDisplayLevel(e){return e?e.charAt(0).toUpperCase()+e.slice(1):"Inconnu"}_isBinarySensor(e){return e.startsWith("binary_sensor.")}_renderHeader(){const e=this._entities.alert_level,t=this.hass?.locale?.language||this.hass?.language||"fr";let i=be(e);const r=this._getState(this._config.alert_level_entity??null),s=r?this._getColorFromAttributes(r.attributes):null;s&&(i=s);const n=Boolean(this._config.alert_level_entity)&&!r;let o;o=n?ue("entity_not_found",t):e?"unavailable"===e?ue("entity_unavailable",t):"unknown"===e?ue("entity_unknown",t):this._getDisplayLevel(e):ue("unknown",t);let a=null;if(!n&&e&&"unavailable"!==e&&"unknown"!==e){const t=null!==this._entities.alert_level_numeric?parseFloat(this._entities.alert_level_numeric):NaN;a=!Number.isNaN(t)&&t>=0&&t<=4?t:(c=e)?{"pas de restriction":0,"pas de restrictions":0,"aucune restriction":0,normale:0,vigilance:1,alerte:2,"alerte renforcée":3,"alerte renforcee":3,crise:4}[c.toLowerCase().trim()]??null:null}var c;const l=null!==a?ue("alert_level_number",t).replace("{number}",String(a)):"",d=ue("alert_level_hint",t);let h=V``;this._config.show_city&&this._config.city_code&&(h=V`<span class="card-city">${this._config.city_code}</span>`);let _=V``;if(this._config.show_restrictions){const e=this._getRestrictionEntities().filter(e=>{const t=this._entities.restrictions.get(e);return t&&!this._isNoRestriction(t.state)}).length;if(e>0){const i=ue("active_restrictions",t),r=ue("active_restrictions_hint",t);_=V`<span class="active-count" title="${r}" aria-label="${e} ${i} — ${r}">${e} ${i}</span>`}}const g=this._config.alert_level_entity,p=Boolean(this._config.show_alert_level&&this._config.alert_level_entity),u=(this._config.restriction_entities??[]).length>0,f=Boolean(this._config.show_restrictions&&u),v=ue("toggle_restrictions",t);let m=V``;return f&&(m=V`
        <button
          class="restrictions-toggle"
          type="button"
          aria-expanded="${this._restrictionsExpanded}"
          aria-controls="restrictions-panel"
          aria-label="${v}"
          title="${v}"
          @click=${this._toggleRestrictions}
        >
          <ha-icon icon="${this._restrictionsExpanded?"mdi:chevron-up":"mdi:chevron-down"}"></ha-icon>
        </button>
      `),V`
      <div class="card-header">
        <div class="header-main">
          <div class="card-title">
            <h3 id="vigieau-title">Vigieau</h3>
            ${h}
            ${m}
          </div>
          <div class="header-meta">
            ${_}
          </div>
          ${p?V`
                <div
                  class="alert-level ${i} ${n?"entity-not-found":""}"
                  role="button"
                  tabindex="0"
                  aria-label="${o}${l?` — ${l}`:""}"
                  aria-live="polite"
                  title="${d}"
                  @click=${()=>this._showMoreInfo(g??null)}
                  @keydown=${e=>this._handleCardKeyDown(e,g??null)}
                >
                  <ha-icon icon="mdi:alert-circle-outline" style="color: ${i};" aria-hidden="true"></ha-icon>
                  <span class="alert-label">${o}</span>
                  ${l?V`<span class="alert-number">${l}</span>`:""}
                </div>
              `:""}
        </div>
      </div>
    `}_renderProgressBar(){const e=this._entities.alert_level_numeric,t=this.hass?.locale?.language||this.hass?.language||"fr",i=e?parseFloat(e):0,r=Math.max(0,Math.min(4,i)),s=r/4*100;return V`
      <div class="progress-section" aria-labelledby="progress-label">
        <span id="progress-label" class="visually-hidden">
          ${ue("progress_bar",t)}
        </span>
        <div class="progress-bar" role="progressbar"
             aria-valuemin="0" aria-valuemax="4" aria-valuenow="${r}"
             aria-label="${ue("progress_bar",t)}: ${r}">
          <div class="progress-fill" style="width: ${s}%;"></div>
        </div>
        <span class="progress-percent">${r} / 4</span>
      </div>
    `}_renderRestrictions(){const e=this._entities.restrictions,t=this.hass?.locale?.language||this.hass?.language||"fr";if(0===e.size)return V`
        <div class="restrictions-grid">
          <span>${ue("no_data",t)}</span>
        </div>
      `;let i=Array.from(e.entries());if(this._config.hide_no_restriction&&(i=i.filter(e=>{const t=e[1];return!this._isNoRestriction(t.state)})),"alpha"===this._config.sort?i.sort((e,i)=>{const r=xe(e[1].category,t),s=xe(i[1].category,t);return r.localeCompare(s,t)}):"severity"===this._config.sort&&i.sort((e,t)=>$e(t[1].state)-$e(e[1].state)),0===i.length)return V`
        <div class="restrictions-grid">
          <span>${ue("no_active_restrictions",t)}</span>
        </div>
      `;const r=i.filter(([,e])=>e.entityFound).map(([,e])=>{const{state:i,entity_id:r,attributes:s,category:n}=e,o=this._getColorFromAttributes(s)||be(i),a=xe(n,t),c=e.isBinary;let l=a;const d=s.currently_restricted;void 0!==d&&(l+=` - ${ue("currently_restricted",t)}: ${ue(d?"yes":"no",t)}`);const h=s.next_restriction_start,_=s.next_restriction_end;h&&_&&(l+=` - ${ue("next_restriction",t)}: ${h} / ${_}`);const g=Object.entries(s).filter(([e])=>e.startsWith("usage: "));for(const[e,t]of g){l+=` - ${e.replace(/^usage:\s*/,"")}: ${"string"==typeof t?t:String(t)}`}const p=c?"on"===i?"mdi:water-off":"mdi:water-check":Ae(n);let u;u=i?"unavailable"===i?ue("entity_unavailable",t):"unknown"===i?ue("entity_unknown",t):this._getDisplayLevel(i):ue("unknown",t);const f=`${a}: ${u}`;return V`
        <div
          class="restriction-item ${this._config.compact?"compact":""} ${c?"binary":""}"
          role="button"
          tabindex="0"
          aria-label="${f}"
          aria-labelledby="restriction-name-${r}"
          title="${l}"
          @click=${()=>this._showMoreInfo(r)}
          @keydown=${e=>this._handleCardKeyDown(e,r)}
          style="border-color: ${o};"
        >
          <ha-icon icon="${p}" style="color: ${o};" aria-hidden="true"></ha-icon>
          <div class="restriction-content">
            <span id="restriction-name-${r}" class="restriction-name">${a}</span>
            <span class="restriction-level" style="color: ${o};">${u}</span>
          </div>
        </div>
      `});return V`
      <div class="restrictions-grid ${this._config.compact?"compact":""}">
        ${r}
      </div>
    `}_renderConfigMissing(){const e=this.hass?.locale?.language||this.hass?.language||"fr";return V`
      <div class="config-missing">
        <ha-icon icon="mdi:alert-circle-outline"></ha-icon>
        <span>${ue("configure_entities",e)}</span>
      </div>
    `}_showMoreInfo(e){if(!e)return;const t=new CustomEvent("hass-more-info",{detail:{entityId:e},bubbles:!0,composed:!0});this.dispatchEvent(t)}_isNoRestriction(e){if(!e)return!1;const t=e.toLowerCase().trim();return"aucune restriction"===t||"vigilance"===t||"aucune"===t||"normale"===t||"aucun"===t||"rien"===t}_handleCardKeyDown(e,t){"Enter"!==e.key&&" "!==e.key||(e.preventDefault(),this._showMoreInfo(t))}_toggleRestrictions(){this._restrictionsExpanded=!this._restrictionsExpanded}render(){if(!this._config||!this.hass)return V``;const e=Boolean(this._config.alert_level_entity),t=(this._config.restriction_entities??[]).length>0;if(!e&&!t)return V`
        <ha-card>
          ${this._renderConfigMissing()}
        </ha-card>
      `;const i=this._config.show_alert_level&&e||this._config.show_restrictions&&t;return V`
      <ha-card class="${this._config.compact?"compact":""}">
        ${i?this._renderHeader():""}
        ${this._config.show_progress&&e?this._renderProgressBar():""}
        ${this._config.show_restrictions&&t?V`<div id="restrictions-panel" ?hidden=${!this._restrictionsExpanded}>${this._renderRestrictions()}</div>`:""}
      </ha-card>
    `}static get styles(){return o`
      :host {
        display: block;
      }

      ha-card {
        padding: 16px;
        --ha-card-box-shadow: none;
      }

      .card-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--divider-color);
        gap: 16px;
      }

      .header-main {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
      }

      .card-title {
        font-weight: 700;
        font-size: 1.25em;
        color: var(--primary-text-color);
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 0;
      }

      .card-title h3 {
        margin: 0;
        font-size: inherit;
        font-weight: inherit;
      }

      .restrictions-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--secondary-text-color);
        cursor: pointer;
        transition: background 0.2s ease, color 0.2s ease;
      }

      .restrictions-toggle:hover {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }

      .restrictions-toggle:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .restrictions-toggle ha-icon {
        width: 24px;
        height: 24px;
      }

      #restrictions-panel[hidden] {
        display: none;
      }

      .card-city {
        font-size: 0.8em;
        color: var(--secondary-text-color);
        background: var(--secondary-background-color);
        padding: 2px 8px;
        border-radius: 4px;
        border: 1px solid var(--divider-color);
        white-space: nowrap;
      }

      .header-meta {
        display: flex;
        gap: 12px;
        font-size: 0.8em;
        color: var(--secondary-text-color);
        flex-wrap: wrap;
      }

      .active-count {
        white-space: nowrap;
      }

      .alert-level {
        display: flex;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: all 0.2s ease;
        padding: 6px 10px;
        border-radius: 8px;
        background: var(--secondary-background-color);
        border: 1px solid var(--divider-color);
      }

      .alert-level:hover {
        color: var(--primary-color);
        background: var(--divider-color);
      }

      .alert-level ha-icon {
        width: 24px;
        height: 24px;
        color: var(--secondary-text-color);
      }

      .alert-level span {
        font-weight: bold;
        font-size: 1.2em;
      }

      .alert-level .alert-number {
        font-weight: 500;
        font-size: 0.8em;
        color: var(--secondary-text-color);
        white-space: nowrap;
      }

      .alert-level.entity-not-found {
        color: var(--warning-color, var(--primary-color));
      }

      .alert-level.entity-not-found ha-icon {
        color: var(--warning-color, var(--primary-color));
      }

      .progress-bar {
        width: 100%;
        height: 8px;
        background: var(--secondary-background-color);
        border-radius: 4px;
        overflow: hidden;
        margin-top: 8px;
      }

      .progress-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.3s ease;
      }

      .progress-percent {
        margin-top: 4px;
        text-align: right;
        font-size: 0.85em;
        color: var(--secondary-text-color);
      }

      .restrictions-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 12px;
        margin-top: 16px;
      }

      .restriction-item {
        display: flex;
        align-items: flex-start;
        gap: 8px;
        padding: 10px;
        background: var(--card-background-color);
        border-radius: 8px;
        border: 2px solid var(--divider-color);
        cursor: pointer;
        transition: all 0.2s ease;
        min-height: 80px;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
      }

      .restriction-item:hover {
        border-color: var(--primary-color);
        background: var(--secondary-background-color);
      }

      .restriction-item:active {
        transform: scale(0.98);
        border-color: var(--primary-color);
        background: var(--secondary-background-color);
      }

      .restriction-item.entity-not-found {
        border-color: var(--disabled-text-color, #aaa);
        opacity: 0.6;
      }

      .restriction-item.entity-not-found ha-icon {
        color: var(--disabled-text-color, #aaa);
      }

      .restriction-item.entity-not-found .restriction-level {
        color: var(--disabled-text-color, #aaa);
      }

      .restriction-item ha-icon {
        width: 20px;
        height: 20px;
        flex-shrink: 0;
        margin-top: 2px;
      }

      .restriction-content {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }

      .restriction-name {
        font-size: 0.85em;
        color: var(--primary-text-color);
        font-weight: 500;
        overflow: hidden;
        max-width: 150px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 1.3;
      }

      .restriction-level {
        font-size: 0.75em;
        color: var(--secondary-text-color);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      /* Accessibility: focus visible for keyboard navigation */
      .alert-level[role="button"]:focus-visible,
      .restriction-item[role="button"]:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      .alert-level[role="button"],
      .restriction-item[role="button"] {
        outline: none;
      }

      /* Compact mode */
      ha-card.compact {
        padding: 8px;
      }

      ha-card.compact .card-header {
        margin-bottom: 8px;
        padding-bottom: 6px;
      }

      ha-card.compact .alert-level span {
        font-size: 1em;
      }

      ha-card.compact .alert-level .alert-number {
        font-size: 0.8em;
      }

      ha-card.compact .card-title {
        font-size: 1.1em;
      }

      .restrictions-grid.compact {
        gap: 6px;
        margin-top: 8px;
      }

      .restriction-item.compact {
        padding: 6px;
        min-height: 60px;
        gap: 6px;
      }

      .restriction-item.compact ha-icon {
        width: 16px;
        height: 16px;
      }

      .restriction-item.compact .restriction-name {
        font-size: 0.75em;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        line-height: 1.2;
      }

      .restriction-item.compact .restriction-level {
        font-size: 0.65em;
      }

      .visually-hidden {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }

      .config-missing {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 20px;
        color: var(--secondary-text-color);
        text-align: center;
      }

      .config-missing ha-icon {
        width: 24px;
        height: 24px;
        color: var(--primary-color);
      }

      .refresh-button {
        width: 24px;
        height: 24px;
        color: var(--primary-color);
        cursor: pointer;
        margin-left: auto;
        transition: transform 0.2s ease;
      }

      .refresh-button:hover {
        color: var(--primary-text-color);
        transform: rotate(90deg);
      }

      .refresh-button:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
      }

      /* Accessibility: respect prefers-reduced-motion */
      @media (prefers-reduced-motion: reduce) {
        *,
        *::before,
        *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }

        .alert-level,
        .restriction-item {
          transition: none !important;
        }

        .restriction-item:active {
          transform: none !important;
        }

        .refresh-button:hover {
          transform: none !important;
        }
      }

      @media (max-width: 600px) {
        .restrictions-grid {
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        }

        .restriction-item {
          padding: 8px;
        }

        .restriction-item span {
          max-width: 150px;
          font-size: 0.8em;
        }

        .card-header {
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .alert-level {
          width: 100%;
        }
      }
    `}};var Ce;e([_e({attribute:!1})],Ee.prototype,"hass",void 0),e([_e()],Ee.prototype,"_config",void 0),e([ge()],Ee.prototype,"_restrictionsExpanded",void 0),e([ge()],Ee.prototype,"_entities",void 0),Ee=e([le("vigieau-card")],Ee),window.customCards=window.customCards||[],window.customCards.push({type:"vigieau-card",name:"Vigieau Eau",description:"French drought water restrictions card",preview:!1,documentationURL:"https://github.com/kamaradclimber/vigieau"});let Se=Ce=class extends ae{constructor(){super(...arguments),this._config={type:"custom:vigieau-card",city_code:"",device_id:void 0,alert_level_entity:"",alert_level_numeric_entity:"",restriction_entities:[],show_alert_level:!0,show_restrictions:!0,compact:!1,hide_no_restriction:!1,show_city:!0,sort:"severity",show_progress:!1}}get config(){return this._config}set config(e){this._config={...Ce.getStubConfig(),...e},this.requestUpdate()}static getStubConfig(){return{...ve}}setConfig(e){this.config=e}_notifyConfigChanged(){this.requestUpdate(),this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:{...this._config}},bubbles:!0,composed:!0}))}_handleCityCodeChanged(e){const t=e.detail?.value??e.target.value;this._config=ye({...this._config,city_code:t},t),this._notifyConfigChanged()}_handleDeviceChanged(e){const t=e.target.value;this._config.device_id=t||void 0,t&&this.hass?.entities?this._config.restriction_entities=Object.values(this.hass.entities).filter(e=>e.device_id===t).map(e=>e.entity_id).filter(e=>e.startsWith("sensor.")||e.startsWith("binary_sensor.")):this._config.restriction_entities=[],this._notifyConfigChanged()}getCardSize(){return 6}render(){const e="fr"===this.hass?.locale?.language;return V`
      <ha-settings>
        <!-- Vigieau device selector -->
        <div style="margin-bottom: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Device vigieau":"Vigieau device"}
          </div>
          <select
            .value=${this._config.device_id||""}
            @change=${this._handleDeviceChanged}
            style="width: 100%; padding: 8px; font-size: 1rem; border: 1px solid var(--divider-color); border-radius: 4px; background: var(--input-background-color, var(--card-background-color)); color: var(--primary-text-color); box-sizing: border-box;"
          >
            <option value="">${e?"Aucun device sélectionné":"No device selected"}</option>
            ${Object.values(this.hass?.devices??{}).map(e=>V`<option value=${e.id}>${e.name_by_user||e.name||e.id}</option>`)}
          </select>
          <div style="font-size: 0.8em; color: var(--secondary-text-color); margin-top: 4px;">
            ${e?"Sélectionnez un device vigieau pour importer ses entités de restriction.":"Select a vigieau device to import its restriction entities."}
          </div>
        </div>

        <!-- City code or slug -->
        <div style="margin-bottom: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Code ville / slug":"City code or slug"}
          </div>
          <input
            type="text"
            .value=${this._config.city_code||""}
            .placeholder=${e?"Ex: 35322 ou thorigne_fouillard":"Ex: 35322 or thorigne_fouillard"}
            @input=${e=>this._handleCityCodeChanged(e)}
            style="width: 100%; padding: 8px; font-size: 1rem; border: 1px solid var(--divider-color); border-radius: 4px; background: var(--input-background-color, var(--card-background-color)); color: var(--primary-text-color); box-sizing: border-box;"
          ></input>
          <div style="font-size: 0.8em; color: var(--secondary-text-color); margin-top: 4px;">
            ${e?"Laissez vide pour sélectionner les entités manuellement.":"Leave empty to select entities manually."}
          </div>
        </div>

        <!-- Alert level entity -->
        <div>
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Entité niveau d'alerte":"Alert level entity"}
          </div>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${this._config.alert_level_entity||""}
            .domain=${["sensor"]}
            @value-changed=${e=>{this._config.alert_level_entity=e.detail.value,this._notifyConfigChanged()}}
            .placeholder=${"Ex: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard"}
          ></ha-entity-picker>
        </div>

        <!-- Numeric alert level entity (optional) -->
        <div style="margin-top: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Entité niveau numérique (optionnel)":"Numeric alert level entity (optional)"}
          </div>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${this._config.alert_level_numeric_entity||""}
            .domain=${["sensor"]}
            @value-changed=${e=>{this._config.alert_level_numeric_entity=e.detail.value,this._notifyConfigChanged()}}
            .placeholder=${"Ex: sensor.outdoor_vigieau_thorigne_fouillard_aep_alert_level_in_thorigne_fouillard_numeric"}
          ></ha-entity-picker>
        </div>

        <!-- Restriction entities (multiple) -->
        <div style="margin-top: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Entités de restrictions":"Restriction entities"}
          </div>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${this._config.restriction_entities||[]}
            .domain=${["sensor","binary_sensor"]}
            .multiple=${!0}
            @value-changed=${e=>{this._config.restriction_entities=e.detail.value,this._notifyConfigChanged()}}
            .placeholder=${e?"Ex: sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard ou binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard":"Ex: sensor.vigieau_aep_fountain_supply_restrictions_in_thorigne_fouillard or binary_sensor.outdoor_vigieau_thorigne_fouillard_aep_fountain_supply_allowed_in_thorigne_fouillard"}
          ></ha-entity-picker>
        </div>

        <ha-switch
          .checked=${this._config.show_alert_level}
          @change=${e=>{this._config.show_alert_level=e.target.checked,this._notifyConfigChanged()}}
        >
          ${e?"Afficher le niveau d'alerte":"Show alert level"}
        </ha-switch>

        <ha-switch
          .checked=${this._config.show_restrictions}
          @change=${e=>{this._config.show_restrictions=e.target.checked,this._notifyConfigChanged()}}
        >
          ${e?"Afficher les restrictions":"Show restrictions"}
        </ha-switch>

        <ha-switch
          .checked=${this._config.compact}
          @change=${e=>{this._config.compact=e.target.checked,this._notifyConfigChanged()}}
        >
          ${e?"Taille compacte":"Compact size"}
        </ha-switch>

        <ha-switch
          .checked=${this._config.hide_no_restriction}
          @change=${e=>{this._config.hide_no_restriction=e.target.checked,this._notifyConfigChanged()}}
        >
          ${e?"Masquer sans restriction":"Hide no restriction"}
        </ha-switch>

        <ha-switch
          .checked=${this._config.show_city}
          @change=${e=>{this._config.show_city=e.target.checked,this._notifyConfigChanged()}}
        >
          ${e?"Afficher la ville":"Show city"}
        </ha-switch>

        <!-- Show progress bar -->
        <div style="margin-top: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Barre de progression":"Progress bar"}
          </div>
          <ha-switch
            .checked=${this._config.show_progress}
            @change=${e=>{this._config.show_progress=e.target.checked,this._notifyConfigChanged()}}
          >
            ${e?"Afficher la barre de progression":"Show progress bar"}
          </ha-switch>
        </div>

        <!-- Sort restrictions -->
        <div style="margin-top: 16px;">
          <div style="font-weight: 500; margin-bottom: 8px;">
            ${e?"Tri des restrictions":"Sort restrictions"}
          </div>
          <select
            .value=${this._config.sort||"config"}
            @change=${e=>{this._config.sort=e.target.value,this._notifyConfigChanged()}}
            style="width: 100%; padding: 8px; font-size: 1rem; border: 1px solid var(--divider-color); border-radius: 4px; background: var(--input-background-color, var(--card-background-color)); color: var(--primary-text-color); box-sizing: border-box;"
          >
            <option value="config">${e?"Ordre de configuration":"Config order"}</option>
            <option value="alpha">${e?"Alphabétique":"Alphabetical"}</option>
            <option value="severity">${e?"Sévérité":"Severity"}</option>
          </select>
        </div>

      </ha-settings>
    `}static get styles(){return o`
      input[type="text"],
      ha-entity-picker {
        margin-bottom: 16px;
        display: block;
        width: 100%;
      }

      ha-switch {
        margin-right: 16px;
        margin-bottom: 16px;
        display: block;
      }
    `}};e([_e()],Se.prototype,"hass",void 0),e([_e({attribute:!1})],Se.prototype,"config",null),Se=Ce=e([le("vigieau-card-editor")],Se);var ke=Object.freeze({__proto__:null,get VigieauCardEditor(){return Se}});export{Ee as VigieauCard,me as buildEntityIdsFromCityCode,xe as getCategoryDisplayName,Ae as getCategoryIcon,be as getRestrictionColor};
//# sourceMappingURL=vigieau-card.js.map
