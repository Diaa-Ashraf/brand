function a_(i,e){return function(){return i.apply(e,arguments)}}const{toString:jx}=Object.prototype,{getPrototypeOf:Ld}=Object,Ic=(i=>e=>{const t=jx.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Li=i=>(i=i.toLowerCase(),e=>Ic(e)===i),Nc=i=>e=>typeof e===i,{isArray:wa}=Array,So=Nc("undefined");function ev(i){return i!==null&&!So(i)&&i.constructor!==null&&!So(i.constructor)&&ci(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const o_=Li("ArrayBuffer");function tv(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&o_(i.buffer),e}const nv=Nc("string"),ci=Nc("function"),l_=Nc("number"),Uc=i=>i!==null&&typeof i=="object",iv=i=>i===!0||i===!1,zl=i=>{if(Ic(i)!=="object")return!1;const e=Ld(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},rv=Li("Date"),sv=Li("File"),av=Li("Blob"),ov=Li("FileList"),lv=i=>Uc(i)&&ci(i.pipe),cv=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||ci(i.append)&&((e=Ic(i))==="formdata"||e==="object"&&ci(i.toString)&&i.toString()==="[object FormData]"))},uv=Li("URLSearchParams"),[fv,dv,hv,pv]=["ReadableStream","Request","Response","Headers"].map(Li),mv=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Bo(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),wa(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),a=s.length;let o;for(n=0;n<a;n++)o=s[n],e.call(null,i[o],o,i)}}function c_(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const ls=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,u_=i=>!So(i)&&i!==ls;function Ju(){const{caseless:i}=u_(this)&&this||{},e={},t=(n,r)=>{const s=i&&c_(e,r)||r;zl(e[s])&&zl(n)?e[s]=Ju(e[s],n):zl(n)?e[s]=Ju({},n):wa(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&Bo(arguments[n],t);return e}const _v=(i,e,t,{allOwnKeys:n}={})=>(Bo(e,(r,s)=>{t&&ci(r)?i[s]=a_(r,t):i[s]=r},{allOwnKeys:n}),i),gv=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),xv=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},vv=(i,e,t,n)=>{let r,s,a;const o={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)a=r[s],(!n||n(a,i,e))&&!o[a]&&(e[a]=i[a],o[a]=!0);i=t!==!1&&Ld(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},Sv=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},Mv=i=>{if(!i)return null;if(wa(i))return i;let e=i.length;if(!l_(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},yv=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&Ld(Uint8Array)),Ev=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},bv=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},Tv=Li("HTMLFormElement"),wv=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),Jh=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),Av=Li("RegExp"),f_=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};Bo(t,(r,s)=>{let a;(a=e(r,s,i))!==!1&&(n[s]=a||r)}),Object.defineProperties(i,n)},Rv=i=>{f_(i,(e,t)=>{if(ci(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(ci(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Cv=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return wa(i)?n(i):n(String(i).split(e)),t},Pv=()=>{},Dv=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function Lv(i){return!!(i&&ci(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const Iv=i=>{const e=new Array(10),t=(n,r)=>{if(Uc(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=wa(n)?[]:{};return Bo(n,(a,o)=>{const l=t(a,r+1);!So(l)&&(s[o]=l)}),e[r]=void 0,s}}return n};return t(i,0)},Nv=Li("AsyncFunction"),Uv=i=>i&&(Uc(i)||ci(i))&&ci(i.then)&&ci(i.catch),d_=((i,e)=>i?setImmediate:e?((t,n)=>(ls.addEventListener("message",({source:r,data:s})=>{r===ls&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),ls.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",ci(ls.postMessage)),Ov=typeof queueMicrotask<"u"?queueMicrotask.bind(ls):typeof process<"u"&&process.nextTick||d_,j={isArray:wa,isArrayBuffer:o_,isBuffer:ev,isFormData:cv,isArrayBufferView:tv,isString:nv,isNumber:l_,isBoolean:iv,isObject:Uc,isPlainObject:zl,isReadableStream:fv,isRequest:dv,isResponse:hv,isHeaders:pv,isUndefined:So,isDate:rv,isFile:sv,isBlob:av,isRegExp:Av,isFunction:ci,isStream:lv,isURLSearchParams:uv,isTypedArray:yv,isFileList:ov,forEach:Bo,merge:Ju,extend:_v,trim:mv,stripBOM:gv,inherits:xv,toFlatObject:vv,kindOf:Ic,kindOfTest:Li,endsWith:Sv,toArray:Mv,forEachEntry:Ev,matchAll:bv,isHTMLForm:Tv,hasOwnProperty:Jh,hasOwnProp:Jh,reduceDescriptors:f_,freezeMethods:Rv,toObjectSet:Cv,toCamelCase:wv,noop:Pv,toFiniteNumber:Dv,findKey:c_,global:ls,isContextDefined:u_,isSpecCompliantForm:Lv,toJSONObject:Iv,isAsyncFn:Nv,isThenable:Uv,setImmediate:d_,asap:Ov};function Xe(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}j.inherits(Xe,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:j.toJSONObject(this.config),code:this.code,status:this.status}}});const h_=Xe.prototype,p_={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{p_[i]={value:i}});Object.defineProperties(Xe,p_);Object.defineProperty(h_,"isAxiosError",{value:!0});Xe.from=(i,e,t,n,r,s)=>{const a=Object.create(h_);return j.toFlatObject(i,a,function(l){return l!==Error.prototype},o=>o!=="isAxiosError"),Xe.call(a,i.message,e,t,n,r),a.cause=i,a.name=i.name,s&&Object.assign(a,s),a};const Fv=null;function Qu(i){return j.isPlainObject(i)||j.isArray(i)}function m_(i){return j.endsWith(i,"[]")?i.slice(0,-2):i}function Qh(i,e,t){return i?i.concat(e).map(function(r,s){return r=m_(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function Bv(i){return j.isArray(i)&&!i.some(Qu)}const zv=j.toFlatObject(j,{},null,function(e){return/^is[A-Z]/.test(e)});function Oc(i,e,t){if(!j.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=j.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(x,p){return!j.isUndefined(p[x])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,a=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&j.isSpecCompliantForm(e);if(!j.isFunction(r))throw new TypeError("visitor must be a function");function c(_){if(_===null)return"";if(j.isDate(_))return _.toISOString();if(!l&&j.isBlob(_))throw new Xe("Blob is not supported. Use a Buffer instead.");return j.isArrayBuffer(_)||j.isTypedArray(_)?l&&typeof Blob=="function"?new Blob([_]):Buffer.from(_):_}function u(_,x,p){let m=_;if(_&&!p&&typeof _=="object"){if(j.endsWith(x,"{}"))x=n?x:x.slice(0,-2),_=JSON.stringify(_);else if(j.isArray(_)&&Bv(_)||(j.isFileList(_)||j.endsWith(x,"[]"))&&(m=j.toArray(_)))return x=m_(x),m.forEach(function(M,S){!(j.isUndefined(M)||M===null)&&e.append(a===!0?Qh([x],S,s):a===null?x:x+"[]",c(M))}),!1}return Qu(_)?!0:(e.append(Qh(p,x,s),c(_)),!1)}const h=[],f=Object.assign(zv,{defaultVisitor:u,convertValue:c,isVisitable:Qu});function d(_,x){if(!j.isUndefined(_)){if(h.indexOf(_)!==-1)throw Error("Circular reference detected in "+x.join("."));h.push(_),j.forEach(_,function(m,v){(!(j.isUndefined(m)||m===null)&&r.call(e,m,j.isString(v)?v.trim():v,x,f))===!0&&d(m,x?x.concat(v):[v])}),h.pop()}}if(!j.isObject(i))throw new TypeError("data must be an object");return d(i),e}function jh(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Id(i,e){this._pairs=[],i&&Oc(i,this,e)}const __=Id.prototype;__.append=function(e,t){this._pairs.push([e,t])};__.toString=function(e){const t=e?function(n){return e.call(this,n,jh)}:jh;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function kv(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function g_(i,e,t){if(!e)return i;const n=t&&t.encode||kv;j.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=j.isURLSearchParams(e)?e.toString():new Id(e,t).toString(n),s){const a=i.indexOf("#");a!==-1&&(i=i.slice(0,a)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class ep{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){j.forEach(this.handlers,function(n){n!==null&&e(n)})}}const x_={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},Hv=typeof URLSearchParams<"u"?URLSearchParams:Id,Gv=typeof FormData<"u"?FormData:null,Vv=typeof Blob<"u"?Blob:null,Wv={isBrowser:!0,classes:{URLSearchParams:Hv,FormData:Gv,Blob:Vv},protocols:["http","https","file","blob","url","data"]},Nd=typeof window<"u"&&typeof document<"u",ju=typeof navigator=="object"&&navigator||void 0,Xv=Nd&&(!ju||["ReactNative","NativeScript","NS"].indexOf(ju.product)<0),qv=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Yv=Nd&&window.location.href||"http://localhost",$v=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Nd,hasStandardBrowserEnv:Xv,hasStandardBrowserWebWorkerEnv:qv,navigator:ju,origin:Yv},Symbol.toStringTag,{value:"Module"})),Tn={...$v,...Wv};function Kv(i,e){return Oc(i,new Tn.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return Tn.isNode&&j.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function Zv(i){return j.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function Jv(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function v_(i){function e(t,n,r,s){let a=t[s++];if(a==="__proto__")return!0;const o=Number.isFinite(+a),l=s>=t.length;return a=!a&&j.isArray(r)?r.length:a,l?(j.hasOwnProp(r,a)?r[a]=[r[a],n]:r[a]=n,!o):((!r[a]||!j.isObject(r[a]))&&(r[a]=[]),e(t,n,r[a],s)&&j.isArray(r[a])&&(r[a]=Jv(r[a])),!o)}if(j.isFormData(i)&&j.isFunction(i.entries)){const t={};return j.forEachEntry(i,(n,r)=>{e(Zv(n),r,t,0)}),t}return null}function Qv(i,e,t){if(j.isString(i))try{return(e||JSON.parse)(i),j.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const zo={transitional:x_,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=j.isObject(e);if(s&&j.isHTMLForm(e)&&(e=new FormData(e)),j.isFormData(e))return r?JSON.stringify(v_(e)):e;if(j.isArrayBuffer(e)||j.isBuffer(e)||j.isStream(e)||j.isFile(e)||j.isBlob(e)||j.isReadableStream(e))return e;if(j.isArrayBufferView(e))return e.buffer;if(j.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let o;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return Kv(e,this.formSerializer).toString();if((o=j.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return Oc(o?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),Qv(e)):e}],transformResponse:[function(e){const t=this.transitional||zo.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(j.isResponse(e)||j.isReadableStream(e))return e;if(e&&j.isString(e)&&(n&&!this.responseType||r)){const a=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(o){if(a)throw o.name==="SyntaxError"?Xe.from(o,Xe.ERR_BAD_RESPONSE,this,null,this.response):o}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Tn.classes.FormData,Blob:Tn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};j.forEach(["delete","get","head","post","put","patch"],i=>{zo.headers[i]={}});const jv=j.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),eS=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(a){r=a.indexOf(":"),t=a.substring(0,r).trim().toLowerCase(),n=a.substring(r+1).trim(),!(!t||e[t]&&jv[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},tp=Symbol("internals");function Oa(i){return i&&String(i).trim().toLowerCase()}function kl(i){return i===!1||i==null?i:j.isArray(i)?i.map(kl):String(i)}function tS(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const nS=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function jc(i,e,t,n,r){if(j.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!j.isString(e)){if(j.isString(n))return e.indexOf(n)!==-1;if(j.isRegExp(n))return n.test(e)}}function iS(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function rS(i,e){const t=j.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,a){return this[n].call(this,e,r,s,a)},configurable:!0})})}let Wn=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(o,l,c){const u=Oa(l);if(!u)throw new Error("header name must be a non-empty string");const h=j.findKey(r,u);(!h||r[h]===void 0||c===!0||c===void 0&&r[h]!==!1)&&(r[h||l]=kl(o))}const a=(o,l)=>j.forEach(o,(c,u)=>s(c,u,l));if(j.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(j.isString(e)&&(e=e.trim())&&!nS(e))a(eS(e),t);else if(j.isHeaders(e))for(const[o,l]of e.entries())s(l,o,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=Oa(e),e){const n=j.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return tS(r);if(j.isFunction(t))return t.call(this,r,n);if(j.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=Oa(e),e){const n=j.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||jc(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(a){if(a=Oa(a),a){const o=j.findKey(n,a);o&&(!t||jc(n,n[o],o,t))&&(delete n[o],r=!0)}}return j.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||jc(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return j.forEach(this,(r,s)=>{const a=j.findKey(n,s);if(a){t[a]=kl(r),delete t[s];return}const o=e?iS(s):String(s).trim();o!==s&&delete t[s],t[o]=kl(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return j.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&j.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[tp]=this[tp]={accessors:{}}).accessors,r=this.prototype;function s(a){const o=Oa(a);n[o]||(rS(r,a),n[o]=!0)}return j.isArray(e)?e.forEach(s):s(e),this}};Wn.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);j.reduceDescriptors(Wn.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});j.freezeMethods(Wn);function eu(i,e){const t=this||zo,n=e||t,r=Wn.from(n.headers);let s=n.data;return j.forEach(i,function(o){s=o.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function S_(i){return!!(i&&i.__CANCEL__)}function Aa(i,e,t){Xe.call(this,i??"canceled",Xe.ERR_CANCELED,e,t),this.name="CanceledError"}j.inherits(Aa,Xe,{__CANCEL__:!0});function M_(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new Xe("Request failed with status code "+t.status,[Xe.ERR_BAD_REQUEST,Xe.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function sS(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function aS(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,a;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];a||(a=c),t[r]=l,n[r]=c;let h=s,f=0;for(;h!==r;)f+=t[h++],h=h%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-a<e)return;const d=u&&c-u;return d?Math.round(f*1e3/d):void 0}}function oS(i,e){let t=0,n=1e3/e,r,s;const a=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),h=u-t;h>=n?a(c,u):(r=c,s||(s=setTimeout(()=>{s=null,a(r)},n-h)))},()=>r&&a(r)]}const ac=(i,e,t=3)=>{let n=0;const r=aS(50,250);return oS(s=>{const a=s.loaded,o=s.lengthComputable?s.total:void 0,l=a-n,c=r(l),u=a<=o;n=a;const h={loaded:a,total:o,progress:o?a/o:void 0,bytes:l,rate:c||void 0,estimated:c&&o&&u?(o-a)/c:void 0,event:s,lengthComputable:o!=null,[e?"download":"upload"]:!0};i(h)},t)},np=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},ip=i=>(...e)=>j.asap(()=>i(...e)),lS=Tn.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,Tn.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(Tn.origin),Tn.navigator&&/(msie|trident)/i.test(Tn.navigator.userAgent)):()=>!0,cS=Tn.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const a=[i+"="+encodeURIComponent(e)];j.isNumber(t)&&a.push("expires="+new Date(t).toGMTString()),j.isString(n)&&a.push("path="+n),j.isString(r)&&a.push("domain="+r),s===!0&&a.push("secure"),document.cookie=a.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function uS(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function fS(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function y_(i,e,t){let n=!uS(e);return i&&n||t==!1?fS(i,e):e}const rp=i=>i instanceof Wn?{...i}:i;function Ts(i,e){e=e||{};const t={};function n(c,u,h,f){return j.isPlainObject(c)&&j.isPlainObject(u)?j.merge.call({caseless:f},c,u):j.isPlainObject(u)?j.merge({},u):j.isArray(u)?u.slice():u}function r(c,u,h,f){if(j.isUndefined(u)){if(!j.isUndefined(c))return n(void 0,c,h,f)}else return n(c,u,h,f)}function s(c,u){if(!j.isUndefined(u))return n(void 0,u)}function a(c,u){if(j.isUndefined(u)){if(!j.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function o(c,u,h){if(h in e)return n(c,u);if(h in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,responseEncoding:a,validateStatus:o,headers:(c,u,h)=>r(rp(c),rp(u),h,!0)};return j.forEach(Object.keys(Object.assign({},i,e)),function(u){const h=l[u]||r,f=h(i[u],e[u],u);j.isUndefined(f)&&h!==o||(t[u]=f)}),t}const E_=i=>{const e=Ts({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:a,auth:o}=e;e.headers=a=Wn.from(a),e.url=g_(y_(e.baseURL,e.url),i.params,i.paramsSerializer),o&&a.set("Authorization","Basic "+btoa((o.username||"")+":"+(o.password?unescape(encodeURIComponent(o.password)):"")));let l;if(j.isFormData(t)){if(Tn.hasStandardBrowserEnv||Tn.hasStandardBrowserWebWorkerEnv)a.setContentType(void 0);else if((l=a.getContentType())!==!1){const[c,...u]=l?l.split(";").map(h=>h.trim()).filter(Boolean):[];a.setContentType([c||"multipart/form-data",...u].join("; "))}}if(Tn.hasStandardBrowserEnv&&(n&&j.isFunction(n)&&(n=n(e)),n||n!==!1&&lS(e.url))){const c=r&&s&&cS.read(s);c&&a.set(r,c)}return e},dS=typeof XMLHttpRequest<"u",hS=dS&&function(i){return new Promise(function(t,n){const r=E_(i);let s=r.data;const a=Wn.from(r.headers).normalize();let{responseType:o,onUploadProgress:l,onDownloadProgress:c}=r,u,h,f,d,_;function x(){d&&d(),_&&_(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function m(){if(!p)return;const M=Wn.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),b={data:!o||o==="text"||o==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:M,config:i,request:p};M_(function(g){t(g),x()},function(g){n(g),x()},b),p=null}"onloadend"in p?p.onloadend=m:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(m)},p.onabort=function(){p&&(n(new Xe("Request aborted",Xe.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new Xe("Network Error",Xe.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const b=r.transitional||x_;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new Xe(S,b.clarifyTimeoutError?Xe.ETIMEDOUT:Xe.ECONNABORTED,i,p)),p=null},s===void 0&&a.setContentType(null),"setRequestHeader"in p&&j.forEach(a.toJSON(),function(S,b){p.setRequestHeader(b,S)}),j.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),o&&o!=="json"&&(p.responseType=r.responseType),c&&([f,_]=ac(c,!0),p.addEventListener("progress",f)),l&&p.upload&&([h,d]=ac(l),p.upload.addEventListener("progress",h),p.upload.addEventListener("loadend",d)),(r.cancelToken||r.signal)&&(u=M=>{p&&(n(!M||M.type?new Aa(null,i,p):M),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const v=sS(r.url);if(v&&Tn.protocols.indexOf(v)===-1){n(new Xe("Unsupported protocol "+v+":",Xe.ERR_BAD_REQUEST,i));return}p.send(s||null)})},pS=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,o();const u=c instanceof Error?c:this.reason;n.abort(u instanceof Xe?u:new Aa(u instanceof Error?u.message:u))}};let a=e&&setTimeout(()=>{a=null,s(new Xe(`timeout ${e} of ms exceeded`,Xe.ETIMEDOUT))},e);const o=()=>{i&&(a&&clearTimeout(a),a=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>j.asap(o),l}},mS=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},_S=async function*(i,e){for await(const t of gS(i))yield*mS(t,e)},gS=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},sp=(i,e,t,n)=>{const r=_S(i,e);let s=0,a,o=l=>{a||(a=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){o(),l.close();return}let h=u.byteLength;if(t){let f=s+=h;t(f)}l.enqueue(new Uint8Array(u))}catch(c){throw o(c),c}},cancel(l){return o(l),r.return()}},{highWaterMark:2})},Fc=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",b_=Fc&&typeof ReadableStream=="function",xS=Fc&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),T_=(i,...e)=>{try{return!!i(...e)}catch{return!1}},vS=b_&&T_(()=>{let i=!1;const e=new Request(Tn.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),ap=64*1024,ef=b_&&T_(()=>j.isReadableStream(new Response("").body)),oc={stream:ef&&(i=>i.body)};Fc&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!oc[e]&&(oc[e]=j.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new Xe(`Response type '${e}' is not supported`,Xe.ERR_NOT_SUPPORT,n)})})})(new Response);const SS=async i=>{if(i==null)return 0;if(j.isBlob(i))return i.size;if(j.isSpecCompliantForm(i))return(await new Request(Tn.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(j.isArrayBufferView(i)||j.isArrayBuffer(i))return i.byteLength;if(j.isURLSearchParams(i)&&(i=i+""),j.isString(i))return(await xS(i)).byteLength},MS=async(i,e)=>{const t=j.toFiniteNumber(i.getContentLength());return t??SS(e)},yS=Fc&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:a,onDownloadProgress:o,onUploadProgress:l,responseType:c,headers:u,withCredentials:h="same-origin",fetchOptions:f}=E_(i);c=c?(c+"").toLowerCase():"text";let d=pS([r,s&&s.toAbortSignal()],a),_;const x=d&&d.unsubscribe&&(()=>{d.unsubscribe()});let p;try{if(l&&vS&&t!=="get"&&t!=="head"&&(p=await MS(u,n))!==0){let b=new Request(e,{method:"POST",body:n,duplex:"half"}),w;if(j.isFormData(n)&&(w=b.headers.get("content-type"))&&u.setContentType(w),b.body){const[g,y]=np(p,ac(ip(l)));n=sp(b.body,ap,g,y)}}j.isString(h)||(h=h?"include":"omit");const m="credentials"in Request.prototype;_=new Request(e,{...f,signal:d,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:m?h:void 0});let v=await fetch(_);const M=ef&&(c==="stream"||c==="response");if(ef&&(o||M&&x)){const b={};["status","statusText","headers"].forEach(P=>{b[P]=v[P]});const w=j.toFiniteNumber(v.headers.get("content-length")),[g,y]=o&&np(w,ac(ip(o),!0))||[];v=new Response(sp(v.body,ap,g,()=>{y&&y(),x&&x()}),b)}c=c||"text";let S=await oc[j.findKey(oc,c)||"text"](v,i);return!M&&x&&x(),await new Promise((b,w)=>{M_(b,w,{data:S,headers:Wn.from(v.headers),status:v.status,statusText:v.statusText,config:i,request:_})})}catch(m){throw x&&x(),m&&m.name==="TypeError"&&/fetch/i.test(m.message)?Object.assign(new Xe("Network Error",Xe.ERR_NETWORK,i,_),{cause:m.cause||m}):Xe.from(m,m&&m.code,i,_)}}),tf={http:Fv,xhr:hS,fetch:yS};j.forEach(tf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const op=i=>`- ${i}`,ES=i=>j.isFunction(i)||i===null||i===!1,w_={getAdapter:i=>{i=j.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let a;if(n=t,!ES(t)&&(n=tf[(a=String(t)).toLowerCase()],n===void 0))throw new Xe(`Unknown adapter '${a}'`);if(n)break;r[a||"#"+s]=n}if(!n){const s=Object.entries(r).map(([o,l])=>`adapter ${o} `+(l===!1?"is not supported by the environment":"is not available in the build"));let a=e?s.length>1?`since :
`+s.map(op).join(`
`):" "+op(s[0]):"as no adapter specified";throw new Xe("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return n},adapters:tf};function tu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Aa(null,i)}function lp(i){return tu(i),i.headers=Wn.from(i.headers),i.data=eu.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),w_.getAdapter(i.adapter||zo.adapter)(i).then(function(n){return tu(i),n.data=eu.call(i,i.transformResponse,n),n.headers=Wn.from(n.headers),n},function(n){return S_(n)||(tu(i),n&&n.response&&(n.response.data=eu.call(i,i.transformResponse,n.response),n.response.headers=Wn.from(n.response.headers))),Promise.reject(n)})}const A_="1.8.1",Bc={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{Bc[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const cp={};Bc.transitional=function(e,t,n){function r(s,a){return"[Axios v"+A_+"] Transitional option '"+s+"'"+a+(n?". "+n:"")}return(s,a,o)=>{if(e===!1)throw new Xe(r(a," has been removed"+(t?" in "+t:"")),Xe.ERR_DEPRECATED);return t&&!cp[a]&&(cp[a]=!0,console.warn(r(a," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,a,o):!0}};Bc.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function bS(i,e,t){if(typeof i!="object")throw new Xe("options must be an object",Xe.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],a=e[s];if(a){const o=i[s],l=o===void 0||a(o,s,i);if(l!==!0)throw new Xe("option "+s+" must be "+l,Xe.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new Xe("Unknown option "+s,Xe.ERR_BAD_OPTION)}}const Hl={assertOptions:bS,validators:Bc},Ni=Hl.validators;let ds=class{constructor(e){this.defaults=e,this.interceptors={request:new ep,response:new ep}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Ts(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&Hl.assertOptions(n,{silentJSONParsing:Ni.transitional(Ni.boolean),forcedJSONParsing:Ni.transitional(Ni.boolean),clarifyTimeoutError:Ni.transitional(Ni.boolean)},!1),r!=null&&(j.isFunction(r)?t.paramsSerializer={serialize:r}:Hl.assertOptions(r,{encode:Ni.function,serialize:Ni.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Hl.assertOptions(t,{baseUrl:Ni.spelling("baseURL"),withXsrfToken:Ni.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let a=s&&j.merge(s.common,s[t.method]);s&&j.forEach(["delete","get","head","post","put","patch","common"],_=>{delete s[_]}),t.headers=Wn.concat(a,s);const o=[];let l=!0;this.interceptors.request.forEach(function(x){typeof x.runWhen=="function"&&x.runWhen(t)===!1||(l=l&&x.synchronous,o.unshift(x.fulfilled,x.rejected))});const c=[];this.interceptors.response.forEach(function(x){c.push(x.fulfilled,x.rejected)});let u,h=0,f;if(!l){const _=[lp.bind(this),void 0];for(_.unshift.apply(_,o),_.push.apply(_,c),f=_.length,u=Promise.resolve(t);h<f;)u=u.then(_[h++],_[h++]);return u}f=o.length;let d=t;for(h=0;h<f;){const _=o[h++],x=o[h++];try{d=_(d)}catch(p){x.call(this,p);break}}try{u=lp.call(this,d)}catch(_){return Promise.reject(_)}for(h=0,f=c.length;h<f;)u=u.then(c[h++],c[h++]);return u}getUri(e){e=Ts(this.defaults,e);const t=y_(e.baseURL,e.url,e.allowAbsoluteUrls);return g_(t,e.params,e.paramsSerializer)}};j.forEach(["delete","get","head","options"],function(e){ds.prototype[e]=function(t,n){return this.request(Ts(n||{},{method:e,url:t,data:(n||{}).data}))}});j.forEach(["post","put","patch"],function(e){function t(n){return function(s,a,o){return this.request(Ts(o||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:a}))}}ds.prototype[e]=t(),ds.prototype[e+"Form"]=t(!0)});let TS=class R_{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const a=new Promise(o=>{n.subscribe(o),s=o}).then(r);return a.cancel=function(){n.unsubscribe(s)},a},e(function(s,a,o){n.reason||(n.reason=new Aa(s,a,o),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new R_(function(r){e=r}),cancel:e}}};function wS(i){return function(t){return i.apply(null,t)}}function AS(i){return j.isObject(i)&&i.isAxiosError===!0}const nf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(nf).forEach(([i,e])=>{nf[e]=i});function C_(i){const e=new ds(i),t=a_(ds.prototype.request,e);return j.extend(t,ds.prototype,e,{allOwnKeys:!0}),j.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return C_(Ts(i,r))},t}const Wt=C_(zo);Wt.Axios=ds;Wt.CanceledError=Aa;Wt.CancelToken=TS;Wt.isCancel=S_;Wt.VERSION=A_;Wt.toFormData=Oc;Wt.AxiosError=Xe;Wt.Cancel=Wt.CanceledError;Wt.all=function(e){return Promise.all(e)};Wt.spread=wS;Wt.isAxiosError=AS;Wt.mergeConfig=Ts;Wt.AxiosHeaders=Wn;Wt.formToJSON=i=>v_(j.isHTMLForm(i)?new FormData(i):i);Wt.getAdapter=w_.getAdapter;Wt.HttpStatusCode=nf;Wt.default=Wt;const{Axios:qC,AxiosError:YC,CanceledError:$C,isCancel:KC,CancelToken:ZC,VERSION:JC,all:QC,Cancel:jC,isAxiosError:eP,spread:tP,toFormData:nP,AxiosHeaders:iP,HttpStatusCode:rP,formToJSON:sP,getAdapter:aP,mergeConfig:oP}=Wt;window.axios=Wt;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var rf=!1,sf=!1,hs=[],af=-1;function RS(i){CS(i)}function CS(i){hs.includes(i)||hs.push(i),DS()}function PS(i){let e=hs.indexOf(i);e!==-1&&e>af&&hs.splice(e,1)}function DS(){!sf&&!rf&&(rf=!0,queueMicrotask(LS))}function LS(){rf=!1,sf=!0;for(let i=0;i<hs.length;i++)hs[i](),af=i;hs.length=0,af=-1,sf=!1}var Ra,Is,Ca,P_,of=!0;function IS(i){of=!1,i(),of=!0}function NS(i){Ra=i.reactive,Ca=i.release,Is=e=>i.effect(e,{scheduler:t=>{of?RS(t):t()}}),P_=i.raw}function up(i){Is=i}function US(i){let e=()=>{};return[n=>{let r=Is(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),Ca(r))},r},()=>{e()}]}function D_(i,e){let t=!0,n,r=Is(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>Ca(r)}var L_=[],I_=[],N_=[];function OS(i){N_.push(i)}function Ud(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,I_.push(e))}function U_(i){L_.push(i)}function O_(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function F_(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function FS(i){var e,t;for((e=i._x_effects)==null||e.forEach(PS);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var Od=new MutationObserver(kd),Fd=!1;function Bd(){Od.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Fd=!0}function B_(){BS(),Od.disconnect(),Fd=!1}var Fa=[];function BS(){let i=Od.takeRecords();Fa.push(()=>i.length>0&&kd(i));let e=Fa.length;queueMicrotask(()=>{if(Fa.length===e)for(;Fa.length>0;)Fa.shift()()})}function Ut(i){if(!Fd)return i();B_();let e=i();return Bd(),e}var zd=!1,lc=[];function zS(){zd=!0}function kS(){zd=!1,kd(lc),lc=[]}function kd(i){if(zd){lc=lc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(a=>{a.nodeType===1&&a._x_marker&&t.add(a)}),i[s].addedNodes.forEach(a=>{if(a.nodeType===1){if(t.has(a)){t.delete(a);return}a._x_marker||e.push(a)}})),i[s].type==="attributes")){let a=i[s].target,o=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(a)||n.set(a,[]),n.get(a).push({name:o,value:a.getAttribute(o)})},u=()=>{r.has(a)||r.set(a,[]),r.get(a).push(o)};a.hasAttribute(o)&&l===null?c():a.hasAttribute(o)?(u(),c()):u()}r.forEach((s,a)=>{F_(a,s)}),n.forEach((s,a)=>{L_.forEach(o=>o(a,s))});for(let s of t)e.some(a=>a.contains(s))||I_.forEach(a=>a(s));for(let s of e)s.isConnected&&N_.forEach(a=>a(s));e=null,t=null,n=null,r=null}function z_(i){return Ho(pa(i))}function ko(i,e,t){return i._x_dataStack=[e,...pa(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function pa(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?pa(i.host):i.parentNode?pa(i.parentNode):[]}function Ho(i){return new Proxy({objects:i},HS)}var HS={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?GS:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(a=>Object.prototype.hasOwnProperty.call(a,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function GS(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function k_(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:a,enumerable:o}])=>{if(o===!1||a===void 0||typeof a=="object"&&a!==null&&a.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof a=="object"&&a!==null&&a._x_interceptor?n[s]=a.initialize(i,l,s):e(a)&&a!==n&&!(a instanceof Element)&&t(a,l)})};return t(i)}function H_(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>VS(n,r),a=>lf(n,r,a),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,a,o)=>{let l=n.initialize(s,a,o);return t.initialValue=l,r(s,a,o)}}else t.initialValue=n;return t}}function VS(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function lf(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),lf(i[e[0]],e.slice(1),t)}}var G_={};function Ii(i,e){G_[i]=e}function cf(i,e){let t=WS(e);return Object.entries(G_).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function WS(i){let[e,t]=$_(i),n={interceptor:H_,...e};return Ud(i,t),n}function XS(i,e,t,...n){try{return t(...n)}catch(r){Mo(r,i,e)}}function Mo(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var Gl=!0;function V_(i){let e=Gl;Gl=!1;let t=i();return Gl=e,t}function ps(i,e,t={}){let n;return Bn(i,e)(r=>n=r,t),n}function Bn(...i){return W_(...i)}var W_=X_;function qS(i){W_=i}function X_(i,e){let t={};cf(t,i);let n=[t,...pa(i)],r=typeof e=="function"?YS(n,e):KS(n,e,i);return XS.bind(null,i,e,r)}function YS(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(Ho([n,...i]),r);cc(t,s)}}var nu={};function $S(i,e){if(nu[i])return nu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let a=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(a,"name",{value:`[Alpine] ${i}`}),a}catch(a){return Mo(a,e,i),Promise.resolve()}})();return nu[i]=s,s}function KS(i,e,t){let n=$S(e,t);return(r=()=>{},{scope:s={},params:a=[]}={})=>{n.result=void 0,n.finished=!1;let o=Ho([s,...i]);if(typeof n=="function"){let l=n(n,o).catch(c=>Mo(c,t,e));n.finished?(cc(r,n.result,o,a,t),n.result=void 0):l.then(c=>{cc(r,c,o,a,t)}).catch(c=>Mo(c,t,e)).finally(()=>n.result=void 0)}}}function cc(i,e,t,n,r){if(Gl&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(a=>cc(i,a,t,n)).catch(a=>Mo(a,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var Hd="x-";function Pa(i=""){return Hd+i}function ZS(i){Hd=i}var uc={};function Qt(i,e){return uc[i]=e,{before(t){if(!uc[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=cs.indexOf(t);cs.splice(n>=0?n:cs.indexOf("DEFAULT"),0,i)}}}function JS(i){return Object.keys(uc).includes(i)}function Gd(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([o,l])=>({name:o,value:l})),a=q_(s);s=s.map(o=>a.find(l=>l.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),e=e.concat(s)}let n={};return e.map(J_((s,a)=>n[s]=a)).filter(j_).map(eM(n,t)).sort(tM).map(s=>jS(i,s))}function q_(i){return Array.from(i).map(J_()).filter(e=>!j_(e))}var uf=!1,$a=new Map,Y_=Symbol();function QS(i){uf=!0;let e=Symbol();Y_=e,$a.set(e,[]);let t=()=>{for(;$a.get(e).length;)$a.get(e).shift()();$a.delete(e)},n=()=>{uf=!1,t()};i(t),n()}function $_(i){let e=[],t=o=>e.push(o),[n,r]=US(i);return e.push(r),[{Alpine:Go,effect:n,cleanup:t,evaluateLater:Bn.bind(Bn,i),evaluate:ps.bind(ps,i)},()=>e.forEach(o=>o())]}function jS(i,e){let t=()=>{},n=uc[e.type]||t,[r,s]=$_(i);O_(i,e.original,s);let a=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),uf?$a.get(Y_).push(n):n())};return a.runCleanups=s,a}var K_=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),Z_=i=>i;function J_(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=Q_.reduce((s,a)=>a(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var Q_=[];function Vd(i){Q_.push(i)}function j_({name:i}){return eg().test(i)}var eg=()=>new RegExp(`^${Hd}([^:^.]+)\\b`);function eM(i,e){return({name:t,value:n})=>{let r=t.match(eg()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),a=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],o=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:a.map(l=>l.replace(".","")),expression:n,original:o}}}var ff="DEFAULT",cs=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",ff,"teleport"];function tM(i,e){let t=cs.indexOf(i.type)===-1?ff:i.type,n=cs.indexOf(e.type)===-1?ff:e.type;return cs.indexOf(t)-cs.indexOf(n)}function so(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function ws(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>ws(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)ws(n,e),n=n.nextElementSibling}function Si(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var fp=!1;function nM(){fp&&Si("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),fp=!0,document.body||Si("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),so(document,"alpine:init"),so(document,"alpine:initializing"),Bd(),OS(e=>mr(e,ws)),Ud(e=>La(e)),U_((e,t)=>{Gd(e,t).forEach(n=>n())});let i=e=>!zc(e.parentElement,!0);Array.from(document.querySelectorAll(ig().join(","))).filter(i).forEach(e=>{mr(e)}),so(document,"alpine:initialized"),setTimeout(()=>{aM()})}var Wd=[],tg=[];function ng(){return Wd.map(i=>i())}function ig(){return Wd.concat(tg).map(i=>i())}function rg(i){Wd.push(i)}function sg(i){tg.push(i)}function zc(i,e=!1){return Da(i,t=>{if((e?ig():ng()).some(r=>t.matches(r)))return!0})}function Da(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return Da(i.parentElement,e)}}function iM(i){return ng().some(e=>i.matches(e))}var ag=[];function rM(i){ag.push(i)}var sM=1;function mr(i,e=ws,t=()=>{}){Da(i,n=>n._x_ignore)||QS(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),ag.forEach(s=>s(n,r)),Gd(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=sM++),n._x_ignore&&r())})})}function La(i,e=ws){e(i,t=>{FS(t),F_(t),delete t._x_marker})}function aM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{JS(t)||n.some(r=>{if(document.querySelector(r))return Si(`found "${r}", but missing ${e} plugin`),!0})})}var df=[],Xd=!1;function qd(i=()=>{}){return queueMicrotask(()=>{Xd||setTimeout(()=>{hf()})}),new Promise(e=>{df.push(()=>{i(),e()})})}function hf(){for(Xd=!1;df.length;)df.shift()()}function oM(){Xd=!0}function Yd(i,e){return Array.isArray(e)?dp(i,e.join(" ")):typeof e=="object"&&e!==null?lM(i,e):typeof e=="function"?Yd(i,e()):dp(i,e)}function dp(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function lM(i,e){let t=o=>o.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([o,l])=>l?t(o):!1).filter(Boolean),r=Object.entries(e).flatMap(([o,l])=>l?!1:t(o)).filter(Boolean),s=[],a=[];return r.forEach(o=>{i.classList.contains(o)&&(i.classList.remove(o),a.push(o))}),n.forEach(o=>{i.classList.contains(o)||(i.classList.add(o),s.push(o))}),()=>{a.forEach(o=>i.classList.add(o)),s.forEach(o=>i.classList.remove(o))}}function kc(i,e){return typeof e=="object"&&e!==null?cM(i,e):uM(i,e)}function cM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=fM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{kc(i,t)}}function uM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function fM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function pf(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}Qt("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?hM(i,t,e):dM(i,n,e))});function dM(i,e,t){og(i,Yd,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function hM(i,e,t){og(i,kc);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((m,v)=>v<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((m,v)=>v>e.indexOf("out")));let a=!e.includes("opacity")&&!e.includes("scale"),o=a||e.includes("opacity"),l=a||e.includes("scale"),c=o?0:1,u=l?Ba(e,"scale",95)/100:1,h=Ba(e,"delay",0)/1e3,f=Ba(e,"origin","center"),d="opacity, transform",_=Ba(e,"duration",150)/1e3,x=Ba(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:f,transitionDelay:`${h}s`,transitionProperty:d,transitionDuration:`${_}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:f,transitionDelay:`${h}s`,transitionProperty:d,transitionDuration:`${x}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function og(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){mf(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){mf(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((a,o)=>{i._x_transition.out(()=>{},()=>a(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>o({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let a=lg(i);a?(a._x_hideChildren||(a._x_hideChildren=[]),a._x_hideChildren.push(i)):r(()=>{let o=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(o)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};o(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function lg(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:lg(e)}function mf(i,e,{during:t,start:n,end:r}={},s=()=>{},a=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),a();return}let o,l,c;pM(i,{start(){o=e(i,n)},during(){l=e(i,t)},before:s,end(){o(),c=e(i,r)},after:a,cleanup(){l(),c()}})}function pM(i,e){let t,n,r,s=pf(()=>{Ut(()=>{t=!0,n||e.before(),r||(e.end(),hf()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(a){this.beforeCancels.push(a)},cancel:pf(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},Ut(()=>{e.start(),e.during()}),oM(),requestAnimationFrame(()=>{if(t)return;let a=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,o=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;a===0&&(a=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),Ut(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||(Ut(()=>{e.end()}),hf(),setTimeout(i._x_transitioning.finish,a+o),r=!0)})})}function Ba(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var kr=!1;function $r(i,e=()=>{}){return(...t)=>kr?e(...t):i(...t)}function mM(i){return(...e)=>kr&&i(...e)}var cg=[];function Hc(i){cg.push(i)}function _M(i,e){cg.forEach(t=>t(i,e)),kr=!0,ug(()=>{mr(e,(t,n)=>{n(t,()=>{})})}),kr=!1}var _f=!1;function gM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),kr=!0,_f=!0,ug(()=>{xM(e)}),kr=!1,_f=!1}function xM(i){let e=!1;mr(i,(n,r)=>{ws(n,(s,a)=>{if(e&&iM(s))return a();e=!0,r(s,a)})})}function ug(i){let e=Is;up((t,n)=>{let r=e(t);return Ca(r),()=>{}}),i(),up(e)}function fg(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=Ra({})),i._x_bindings[e]=t,e=n.includes("camel")?wM(e):e,e){case"value":vM(i,t);break;case"style":MM(i,t);break;case"class":SM(i,t);break;case"selected":case"checked":yM(i,e,t);break;default:dg(i,e,t);break}}function vM(i,e){if(mg(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=Vl(i.value)===e:i.checked=hp(i.value,e));else if($d(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>hp(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")TM(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function SM(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=Yd(i,e)}function MM(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=kc(i,e)}function yM(i,e,t){dg(i,e,t),bM(i,e,t)}function dg(i,e,t){[null,void 0,!1].includes(t)&&RM(e)?i.removeAttribute(e):(hg(e)&&(t=e),EM(i,e,t))}function EM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function bM(i,e,t){i[e]!==t&&(i[e]=t)}function TM(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function wM(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function hp(i,e){return i==e}function Vl(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var AM=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function hg(i){return AM.has(i)}function RM(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function CM(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:pg(i,e,t)}function PM(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,V_(()=>ps(i,r.expression))}return pg(i,e,t)}function pg(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:hg(e)?!![e,"true"].includes(n):n}function $d(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function mg(i){return i.type==="radio"||i.localName==="ui-radio"}function _g(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function gg(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function xg({get:i,set:e},{get:t,set:n}){let r=!0,s,a=Is(()=>{let o=i(),l=t();if(r)n(iu(o)),r=!1;else{let c=JSON.stringify(o),u=JSON.stringify(l);c!==s?n(iu(o)):c!==u&&e(iu(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{Ca(a)}}function iu(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function DM(i){(Array.isArray(i)?i:[i]).forEach(t=>t(Go))}var rs={},pp=!1;function LM(i,e){if(pp||(rs=Ra(rs),pp=!0),e===void 0)return rs[i];rs[i]=e,k_(rs[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&rs[i].init()}function IM(){return rs}var vg={};function NM(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?Sg(i,t()):(vg[i]=t,()=>{})}function UM(i){return Object.entries(vg).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function Sg(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([a,o])=>({name:a,value:o})),s=q_(r);return r=r.map(a=>s.find(o=>o.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),Gd(i,r,t).map(a=>{n.push(a.runCleanups),a()}),()=>{for(;n.length;)n.pop()()}}var Mg={};function OM(i,e){Mg[i]=e}function FM(i,e){return Object.entries(Mg).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var BM={get reactive(){return Ra},get release(){return Ca},get effect(){return Is},get raw(){return P_},version:"3.14.8",flushAndStopDeferringMutations:kS,dontAutoEvaluateFunctions:V_,disableEffectScheduling:IS,startObservingMutations:Bd,stopObservingMutations:B_,setReactivityEngine:NS,onAttributeRemoved:O_,onAttributesAdded:U_,closestDataStack:pa,skipDuringClone:$r,onlyDuringClone:mM,addRootSelector:rg,addInitSelector:sg,interceptClone:Hc,addScopeToNode:ko,deferMutations:zS,mapAttributes:Vd,evaluateLater:Bn,interceptInit:rM,setEvaluator:qS,mergeProxies:Ho,extractProp:PM,findClosest:Da,onElRemoved:Ud,closestRoot:zc,destroyTree:La,interceptor:H_,transition:mf,setStyles:kc,mutateDom:Ut,directive:Qt,entangle:xg,throttle:gg,debounce:_g,evaluate:ps,initTree:mr,nextTick:qd,prefixed:Pa,prefix:ZS,plugin:DM,magic:Ii,store:LM,start:nM,clone:gM,cloneNode:_M,bound:CM,$data:z_,watch:D_,walk:ws,data:OM,bind:NM},Go=BM;function zM(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var kM=Object.freeze({}),HM=Object.prototype.hasOwnProperty,Gc=(i,e)=>HM.call(i,e),ms=Array.isArray,ao=i=>yg(i)==="[object Map]",GM=i=>typeof i=="string",Kd=i=>typeof i=="symbol",Vc=i=>i!==null&&typeof i=="object",VM=Object.prototype.toString,yg=i=>VM.call(i),Eg=i=>yg(i).slice(8,-1),Zd=i=>GM(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,WM=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},XM=WM(i=>i.charAt(0).toUpperCase()+i.slice(1)),bg=(i,e)=>i!==e&&(i===i||e===e),gf=new WeakMap,za=[],Fi,_s=Symbol("iterate"),xf=Symbol("Map key iterate");function qM(i){return i&&i._isEffect===!0}function YM(i,e=kM){qM(i)&&(i=i.raw);const t=ZM(i,e);return e.lazy||t(),t}function $M(i){i.active&&(Tg(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var KM=0;function ZM(i,e){const t=function(){if(!t.active)return i();if(!za.includes(t)){Tg(t);try{return QM(),za.push(t),Fi=t,i()}finally{za.pop(),wg(),Fi=za[za.length-1]}}};return t.id=KM++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function Tg(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var ma=!0,Jd=[];function JM(){Jd.push(ma),ma=!1}function QM(){Jd.push(ma),ma=!0}function wg(){const i=Jd.pop();ma=i===void 0?!0:i}function Di(i,e,t){if(!ma||Fi===void 0)return;let n=gf.get(i);n||gf.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has(Fi)||(r.add(Fi),Fi.deps.push(r),Fi.options.onTrack&&Fi.options.onTrack({effect:Fi,target:i,type:e,key:t}))}function Hr(i,e,t,n,r,s){const a=gf.get(i);if(!a)return;const o=new Set,l=u=>{u&&u.forEach(h=>{(h!==Fi||h.allowRecurse)&&o.add(h)})};if(e==="clear")a.forEach(l);else if(t==="length"&&ms(i))a.forEach((u,h)=>{(h==="length"||h>=n)&&l(u)});else switch(t!==void 0&&l(a.get(t)),e){case"add":ms(i)?Zd(t)&&l(a.get("length")):(l(a.get(_s)),ao(i)&&l(a.get(xf)));break;case"delete":ms(i)||(l(a.get(_s)),ao(i)&&l(a.get(xf)));break;case"set":ao(i)&&l(a.get(_s));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};o.forEach(c)}var jM=zM("__proto__,__v_isRef,__isVue"),Ag=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(Kd)),ey=Rg(),ty=Rg(!0),mp=ny();function ny(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=wt(this);for(let s=0,a=this.length;s<a;s++)Di(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(wt)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){JM();const n=wt(this)[e].apply(this,t);return wg(),n}}),i}function Rg(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?_y:Lg:e?my:Dg).get(n))return n;const a=ms(n);if(!i&&a&&Gc(mp,r))return Reflect.get(mp,r,s);const o=Reflect.get(n,r,s);return(Kd(r)?Ag.has(r):jM(r))||(i||Di(n,"get",r),e)?o:vf(o)?!a||!Zd(r)?o.value:o:Vc(o)?i?Ig(o):th(o):o}}var iy=ry();function ry(i=!1){return function(t,n,r,s){let a=t[n];if(!i&&(r=wt(r),a=wt(a),!ms(t)&&vf(a)&&!vf(r)))return a.value=r,!0;const o=ms(t)&&Zd(n)?Number(n)<t.length:Gc(t,n),l=Reflect.set(t,n,r,s);return t===wt(s)&&(o?bg(r,a)&&Hr(t,"set",n,r,a):Hr(t,"add",n,r)),l}}function sy(i,e){const t=Gc(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&Hr(i,"delete",e,void 0,n),r}function ay(i,e){const t=Reflect.has(i,e);return(!Kd(e)||!Ag.has(e))&&Di(i,"has",e),t}function oy(i){return Di(i,"iterate",ms(i)?"length":_s),Reflect.ownKeys(i)}var ly={get:ey,set:iy,deleteProperty:sy,has:ay,ownKeys:oy},cy={get:ty,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},Qd=i=>Vc(i)?th(i):i,jd=i=>Vc(i)?Ig(i):i,eh=i=>i,Wc=i=>Reflect.getPrototypeOf(i);function Jo(i,e,t=!1,n=!1){i=i.__v_raw;const r=wt(i),s=wt(e);e!==s&&!t&&Di(r,"get",e),!t&&Di(r,"get",s);const{has:a}=Wc(r),o=n?eh:t?jd:Qd;if(a.call(r,e))return o(i.get(e));if(a.call(r,s))return o(i.get(s));i!==r&&i.get(e)}function Qo(i,e=!1){const t=this.__v_raw,n=wt(t),r=wt(i);return i!==r&&!e&&Di(n,"has",i),!e&&Di(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function jo(i,e=!1){return i=i.__v_raw,!e&&Di(wt(i),"iterate",_s),Reflect.get(i,"size",i)}function _p(i){i=wt(i);const e=wt(this);return Wc(e).has.call(e,i)||(e.add(i),Hr(e,"add",i,i)),this}function gp(i,e){e=wt(e);const t=wt(this),{has:n,get:r}=Wc(t);let s=n.call(t,i);s?Pg(t,n,i):(i=wt(i),s=n.call(t,i));const a=r.call(t,i);return t.set(i,e),s?bg(e,a)&&Hr(t,"set",i,e,a):Hr(t,"add",i,e),this}function xp(i){const e=wt(this),{has:t,get:n}=Wc(e);let r=t.call(e,i);r?Pg(e,t,i):(i=wt(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,a=e.delete(i);return r&&Hr(e,"delete",i,void 0,s),a}function vp(){const i=wt(this),e=i.size!==0,t=ao(i)?new Map(i):new Set(i),n=i.clear();return e&&Hr(i,"clear",void 0,void 0,t),n}function el(i,e){return function(n,r){const s=this,a=s.__v_raw,o=wt(a),l=e?eh:i?jd:Qd;return!i&&Di(o,"iterate",_s),a.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function tl(i,e,t){return function(...n){const r=this.__v_raw,s=wt(r),a=ao(s),o=i==="entries"||i===Symbol.iterator&&a,l=i==="keys"&&a,c=r[i](...n),u=t?eh:e?jd:Qd;return!e&&Di(s,"iterate",l?xf:_s),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:o?[u(h[0]),u(h[1])]:u(h),done:f}},[Symbol.iterator](){return this}}}}function Sr(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${XM(i)} operation ${t}failed: target is readonly.`,wt(this))}return i==="delete"?!1:this}}function uy(){const i={get(s){return Jo(this,s)},get size(){return jo(this)},has:Qo,add:_p,set:gp,delete:xp,clear:vp,forEach:el(!1,!1)},e={get(s){return Jo(this,s,!1,!0)},get size(){return jo(this)},has:Qo,add:_p,set:gp,delete:xp,clear:vp,forEach:el(!1,!0)},t={get(s){return Jo(this,s,!0)},get size(){return jo(this,!0)},has(s){return Qo.call(this,s,!0)},add:Sr("add"),set:Sr("set"),delete:Sr("delete"),clear:Sr("clear"),forEach:el(!0,!1)},n={get(s){return Jo(this,s,!0,!0)},get size(){return jo(this,!0)},has(s){return Qo.call(this,s,!0)},add:Sr("add"),set:Sr("set"),delete:Sr("delete"),clear:Sr("clear"),forEach:el(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=tl(s,!1,!1),t[s]=tl(s,!0,!1),e[s]=tl(s,!1,!0),n[s]=tl(s,!0,!0)}),[i,t,e,n]}var[fy,dy,lP,cP]=uy();function Cg(i,e){const t=i?dy:fy;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(Gc(t,r)&&r in n?t:n,r,s)}var hy={get:Cg(!1)},py={get:Cg(!0)};function Pg(i,e,t){const n=wt(t);if(n!==t&&e.call(i,n)){const r=Eg(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var Dg=new WeakMap,my=new WeakMap,Lg=new WeakMap,_y=new WeakMap;function gy(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function xy(i){return i.__v_skip||!Object.isExtensible(i)?0:gy(Eg(i))}function th(i){return i&&i.__v_isReadonly?i:Ng(i,!1,ly,hy,Dg)}function Ig(i){return Ng(i,!0,cy,py,Lg)}function Ng(i,e,t,n,r){if(!Vc(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const a=xy(i);if(a===0)return i;const o=new Proxy(i,a===2?n:t);return r.set(i,o),o}function wt(i){return i&&wt(i.__v_raw)||i}function vf(i){return!!(i&&i.__v_isRef===!0)}Ii("nextTick",()=>qd);Ii("dispatch",i=>so.bind(so,i));Ii("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),o=D_(()=>{let l;return s(c=>l=c),l},r);t(o)});Ii("store",IM);Ii("data",i=>z_(i));Ii("root",i=>zc(i));Ii("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=Ho(vy(i))),i._x_refs_proxy));function vy(i){let e=[];return Da(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var ru={};function Ug(i){return ru[i]||(ru[i]=0),++ru[i]}function Sy(i,e){return Da(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function My(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=Ug(e))}Ii("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return yy(i,r,e,()=>{let s=Sy(i,t),a=s?s._x_ids[t]:Ug(t);return n?`${t}-${a}-${n}`:`${t}-${a}`})});Hc((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function yy(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Ii("el",i=>i);Og("Focus","focus","focus");Og("Persist","persist","persist");function Og(i,e,t){Ii(e,n=>Si(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}Qt("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),a=()=>{let u;return s(h=>u=h),u},o=n(`${e} = __placeholder`),l=u=>o(()=>{},{scope:{__placeholder:u}}),c=a();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,h=i._x_model.set,f=xg({get(){return u()},set(d){h(d)}},{get(){return a()},set(d){l(d)}});r(f)})});Qt("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Si("x-teleport can only be used on a <template> tag",i);let r=Sp(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(o=>{s.addEventListener(o,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),ko(s,{},i);let a=(o,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(o,l):c.includes("append")?l.parentNode.insertBefore(o,l.nextSibling):l.appendChild(o)};Ut(()=>{a(s,r,e),$r(()=>{mr(s)})()}),i._x_teleportPutBack=()=>{let o=Sp(t);Ut(()=>{a(i._x_teleport,o,e)})},n(()=>Ut(()=>{s.remove(),La(s)}))});var Ey=document.createElement("div");function Sp(i){let e=$r(()=>document.querySelector(i),()=>Ey)();return e||Si(`Cannot find x-teleport element for selector: "${i}"`),e}var Fg=()=>{};Fg.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};Qt("ignore",Fg);Qt("effect",$r((i,{expression:e},{effect:t})=>{t(Bn(i,e))}));function Sf(i,e,t,n){let r=i,s=l=>n(l),a={},o=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=by(e)),t.includes("camel")&&(e=Ty(e)),t.includes("passive")&&(a.passive=!0),t.includes("capture")&&(a.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=fc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=_g(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=fc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=gg(s,c)}return t.includes("prevent")&&(s=o(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=o(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=o(s,(l,c)=>{l(c),r.removeEventListener(e,s,a)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=o(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=o(s,(l,c)=>{c.target===i&&l(c)})),(Ay(e)||Bg(e))&&(s=o(s,(l,c)=>{Ry(c,t)||l(c)})),r.addEventListener(e,s,a),()=>{r.removeEventListener(e,s,a)}}function by(i){return i.replace(/-/g,".")}function Ty(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function fc(i){return!Array.isArray(i)&&!isNaN(i)}function wy(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function Ay(i){return["keydown","keyup"].includes(i)}function Bg(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function Ry(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,fc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,fc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&Mp(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(a=>((a==="cmd"||a==="super")&&(a="meta"),i[`${a}Key`])).length===r.length&&(Bg(i.type)||Mp(i.key).includes(t[0])))}function Mp(i){if(!i)return[];i=wy(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}Qt("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let a=Bn(s,t),o;typeof t=="string"?o=Bn(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?o=Bn(s,`${t()} = __placeholder`):o=()=>{};let l=()=>{let f;return a(d=>f=d),yp(f)?f.get():f},c=f=>{let d;a(_=>d=_),yp(d)?d.set(f):o(()=>{},{scope:{__placeholder:f}})};typeof t=="string"&&i.type==="radio"&&Ut(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let h=kr?()=>{}:Sf(i,u,e,f=>{c(su(i,e,f,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||$d(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(su(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=h,r(()=>i._x_removeModelListeners.default()),i.form){let f=Sf(i.form,"reset",[],d=>{qd(()=>i._x_model&&i._x_model.set(su(i,e,{target:i},l())))});r(()=>f())}i._x_model={get(){return l()},set(f){c(f)}},i._x_forceModelUpdate=f=>{f===void 0&&typeof t=="string"&&t.match(/\./)&&(f=""),window.fromModel=!0,Ut(()=>fg(i,"value",f)),delete window.fromModel},n(()=>{let f=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(f)})});function su(i,e,t,n){return Ut(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if($d(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=au(t.target.value):e.includes("boolean")?r=Vl(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!Cy(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return au(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Vl(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return mg(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?au(r):e.includes("boolean")?Vl(r):e.includes("trim")?r.trim():r}}})}function au(i){let e=i?parseFloat(i):null;return Py(e)?e:i}function Cy(i,e){return i==e}function Py(i){return!Array.isArray(i)&&!isNaN(i)}function yp(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}Qt("cloak",i=>queueMicrotask(()=>Ut(()=>i.removeAttribute(Pa("cloak")))));sg(()=>`[${Pa("init")}]`);Qt("init",$r((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));Qt("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Ut(()=>{i.textContent=s})})})});Qt("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Ut(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,mr(i),delete i._x_ignoreSelf})})})});Vd(K_(":",Z_(Pa("bind:"))));var zg=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:a})=>{if(!e){let l={};UM(l),Bn(i,n)(u=>{Sg(i,u,r)},{scope:l});return}if(e==="key")return Dy(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let o=Bn(i,n);s(()=>o(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),Ut(()=>fg(i,e,l,t))})),a(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};zg.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};Qt("bind",zg);function Dy(i,e){i._x_keyExpression=e}rg(()=>`[${Pa("data")}]`);Qt("data",(i,{expression:e},{cleanup:t})=>{if(Ly(i))return;e=e===""?"{}":e;let n={};cf(n,i);let r={};FM(r,n);let s=ps(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),cf(s,i);let a=Ra(s);k_(a);let o=ko(i,a);a.init&&ps(i,a.init),t(()=>{a.destroy&&ps(i,a.destroy),o()})});Hc((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function Ly(i){return kr?_f?!0:i.hasAttribute("data-has-alpine-state"):!1}Qt("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=Bn(i,t);i._x_doHide||(i._x_doHide=()=>{Ut(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{Ut(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},a=()=>{i._x_doShow(),i._x_isShown=!0},o=()=>setTimeout(a),l=pf(h=>h?a():s(),h=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,h,a,s):h?o():s()}),c,u=!0;n(()=>r(h=>{!u&&h===c||(e.includes("immediate")&&(h?o():s()),l(h),c=h,u=!1)}))});Qt("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=Ny(e),s=Bn(i,r.items),a=Bn(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>Iy(i,r,s,a)),n(()=>{Object.values(i._x_lookup).forEach(o=>Ut(()=>{La(o),o.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function Iy(i,e,t,n){let r=a=>typeof a=="object"&&!Array.isArray(a),s=i;t(a=>{Uy(a)&&a>=0&&(a=Array.from(Array(a).keys(),p=>p+1)),a===void 0&&(a=[]);let o=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(a))a=Object.entries(a).map(([p,m])=>{let v=Ep(e,m,p,a);n(M=>{u.includes(M)&&Si("Duplicate key on x-for",i),u.push(M)},{scope:{index:p,...v}}),c.push(v)});else for(let p=0;p<a.length;p++){let m=Ep(e,a[p],p,a);n(v=>{u.includes(v)&&Si("Duplicate key on x-for",i),u.push(v)},{scope:{index:p,...m}}),c.push(m)}let h=[],f=[],d=[],_=[];for(let p=0;p<l.length;p++){let m=l[p];u.indexOf(m)===-1&&d.push(m)}l=l.filter(p=>!d.includes(p));let x="template";for(let p=0;p<u.length;p++){let m=u[p],v=l.indexOf(m);if(v===-1)l.splice(p,0,m),h.push([x,p]);else if(v!==p){let M=l.splice(p,1)[0],S=l.splice(v-1,1)[0];l.splice(p,0,S),l.splice(v,0,M),f.push([M,S])}else _.push(m);x=m}for(let p=0;p<d.length;p++){let m=d[p];m in o&&(Ut(()=>{La(o[m]),o[m].remove()}),delete o[m])}for(let p=0;p<f.length;p++){let[m,v]=f[p],M=o[m],S=o[v],b=document.createElement("div");Ut(()=>{S||Si('x-for ":key" is undefined or invalid',s,v,o),S.after(b),M.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),b.before(M),M._x_currentIfEl&&M.after(M._x_currentIfEl),b.remove()}),S._x_refreshXForScope(c[u.indexOf(v)])}for(let p=0;p<h.length;p++){let[m,v]=h[p],M=m==="template"?s:o[m];M._x_currentIfEl&&(M=M._x_currentIfEl);let S=c[v],b=u[v],w=document.importNode(s.content,!0).firstElementChild,g=Ra(S);ko(w,g,s),w._x_refreshXForScope=y=>{Object.entries(y).forEach(([P,A])=>{g[P]=A})},Ut(()=>{M.after(w),$r(()=>mr(w))()}),typeof b=="object"&&Si("x-for key cannot be an object, it must be a string or an integer",s),o[b]=w}for(let p=0;p<_.length;p++)o[_[p]]._x_refreshXForScope(c[u.indexOf(_[p])]);s._x_prevKeys=u})}function Ny(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let a=r[1].replace(t,"").trim(),o=a.match(e);return o?(s.item=a.replace(e,"").trim(),s.index=o[1].trim(),o[2]&&(s.collection=o[2].trim())):s.item=a,s}function Ep(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(a=>a.trim()).forEach((a,o)=>{r[a]=e[o]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(a=>a.trim()).forEach(a=>{r[a]=e[a]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function Uy(i){return!Array.isArray(i)&&!isNaN(i)}function kg(){}kg.inline=(i,{expression:e},{cleanup:t})=>{let n=zc(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};Qt("ref",kg);Qt("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Si("x-if can only be used on a <template> tag",i);let r=Bn(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let o=i.content.cloneNode(!0).firstElementChild;return ko(o,{},i),Ut(()=>{i.after(o),$r(()=>mr(o))()}),i._x_currentIfEl=o,i._x_undoIf=()=>{Ut(()=>{La(o),o.remove()}),delete i._x_currentIfEl},o},a=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(o=>{o?s():a()})),n(()=>i._x_undoIf&&i._x_undoIf())});Qt("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>My(i,r))});Hc((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});Vd(K_("@",Z_(Pa("on:"))));Qt("on",$r((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?Bn(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let a=Sf(i,e,t,o=>{s(()=>{},{scope:{$event:o},params:[o]})});r(()=>a())}));Xc("Collapse","collapse","collapse");Xc("Intersect","intersect","intersect");Xc("Focus","trap","focus");Xc("Mask","mask","mask");function Xc(i,e,t){Qt(e,n=>Si(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}Go.setEvaluator(X_);Go.setReactivityEngine({reactive:th,effect:YM,release:$M,raw:wt});var Oy=Go,nh=Oy;function ar(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Hg(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ui={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},yo={duration:.5,overwrite:!1,delay:0},ih,gn,Ct,Yi=1e8,pn=1/Yi,Mf=Math.PI*2,Fy=Mf/4,By=0,Gg=Math.sqrt,zy=Math.cos,ky=Math.sin,dn=function(e){return typeof e=="string"},kt=function(e){return typeof e=="function"},_r=function(e){return typeof e=="number"},rh=function(e){return typeof e>"u"},Zi=function(e){return typeof e=="object"},Xn=function(e){return e!==!1},sh=function(){return typeof window<"u"},nl=function(e){return kt(e)||dn(e)},Vg=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Rn=Array.isArray,Hy=/random\([^)]+\)/g,Gy=/,\s*/g,bp=/(?:-?\.?\d|\.)+/gi,Wg=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,na=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ou=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Xg=/[+-]=-?[.\d]+/,Vy=/[^,'"\[\]\s]+/gi,Wy=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Lt,Bi,yf,ah,fi={},dc={},qg,Yg=function(e){return(dc=_a(e,fi))&&Zn},oh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Eo=function(e,t){return!t&&console.warn(e)},$g=function(e,t){return e&&(fi[e]=t)&&dc&&(dc[e]=t)||fi},bo=function(){return 0},Xy={suppressEvents:!0,isStart:!0,kill:!1},Wl={suppressEvents:!0,kill:!1},qy={suppressEvents:!0},lh={},Or=[],Ef={},Kg,ii={},lu={},Tp=30,Xl=[],ch="",uh=function(e){var t=e[0],n,r;if(Zi(t)||kt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Xl.length;r--&&!Xl[r].targetTest(t););n=Xl[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new g0(e[r],n)))||e.splice(r,1);return e},gs=function(e){return e._gsap||uh(Mi(e))[0]._gsap},Zg=function(e,t,n){return(n=e[t])&&kt(n)?e[t]():rh(n)&&e.getAttribute&&e.getAttribute(t)||n},qn=function(e,t){return(e=e.split(",")).forEach(t)||e},Gt=function(e){return Math.round(e*1e5)/1e5||0},Dt=function(e){return Math.round(e*1e7)/1e7||0},sa=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Yy=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},hc=function(){var e=Or.length,t=Or.slice(0),n,r;for(Ef={},Or.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},fh=function(e){return!!(e._initted||e._startAt||e.add)},Jg=function(e,t,n,r){Or.length&&!gn&&hc(),e.render(t,n,!!(gn&&t<0&&fh(e))),Or.length&&!gn&&hc()},Qg=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Vy).length<2?t:dn(e)?e.trim():e},jg=function(e){return e},di=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},$y=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},_a=function(e,t){for(var n in t)e[n]=t[n];return e},wp=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Zi(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},pc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},oo=function(e){var t=e.parent||Lt,n=e.keyframes?$y(Rn(e.keyframes)):di;if(Xn(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Ky=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},e0=function(e,t,n,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},qc=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Gr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},xs=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Zy=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},bf=function(e,t,n,r){return e._startAt&&(gn?e._startAt.revert(Wl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Jy=function i(e){return!e||e._ts&&i(e.parent)},Ap=function(e){return e._repeat?ga(e._tTime,e=e.duration()+e._rDelay)*e:0},ga=function(e,t){var n=Math.floor(e=Dt(e/t));return e&&n===e?n-1:n},mc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Yc=function(e){return e._end=Dt(e._start+(e._tDur/Math.abs(e._ts||e._rts||pn)||0))},$c=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Dt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Yc(e),n._dirty||xs(n,e)),e},t0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=mc(e.rawTime(),t),(!t._dur||Vo(0,t.totalDuration(),n)-t._tTime>pn)&&t.render(n,!0)),xs(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},Hi=function(e,t,n,r){return t.parent&&Gr(t),t._start=Dt((_r(n)?n:!n&&_c(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Lt?mi(e,n,t):e._time)+t._delay),t._end=Dt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),e0(e,t,"_first","_last",e._sort?"_start":0),_c(t)||(e._recent=t),r||t0(e,t),e._ts<0&&$c(e,e._tTime),e},n0=function(e,t){return(fi.ScrollTrigger||oh("scrollTrigger",t))&&fi.ScrollTrigger.create(t,e)},i0=function(e,t,n,r,s){if(hh(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!gn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Kg!==si.frame)return Or.push(e),e._lazy=[s,r],1},Qy=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},_c=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},jy=function(e,t,n,r){var s=e.ratio,a=t<0||!t&&(!e._start&&Qy(e)&&!(!e._initted&&_c(e))||(e._ts<0||e._dp._ts<0)&&!_c(e))?0:1,o=e._rDelay,l=0,c,u,h;if(o&&e._repeat&&(l=Vo(0,e._tDur,t),u=ga(l,o),e._yoyo&&u&1&&(a=1-a),u!==ga(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||gn||r||e._zTime===pn||!t&&e._zTime){if(!e._initted&&i0(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?pn:0),n||(n=t&&!h),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&bf(e,t,n,!0),e._onUpdate&&!n&&oi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&oi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Gr(e,1),!n&&!gn&&(oi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},eE=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},xa=function(e,t,n,r){var s=e._repeat,a=Dt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Dt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&$c(e,e._tTime=e._tDur*o),e.parent&&Yc(e),n||xs(e.parent,e),e},Rp=function(e){return e instanceof Hn?xs(e):xa(e,e._dur)},tE={_start:0,endTime:bo,totalDuration:bo},mi=function i(e,t,n){var r=e.labels,s=e._recent||tE,a=e.duration()>=Yi?s.endTime(!1):e._dur,o,l,c;return dn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(Rn(n)?n[0]:n).totalDuration()),o>1?i(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},lo=function(e,t,n){var r=_r(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=Xn(l.vars.inherit)&&l.parent;a.immediateRender=Xn(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new Jt(t[0],a,t[s+1])},Kr=function(e,t){return e||e===0?t(e):t},Vo=function(e,t,n){return n<e?e:n>t?t:n},wn=function(e,t){return!dn(e)||!(t=Wy.exec(e))?"":t[1]},nE=function(e,t,n){return Kr(n,function(r){return Vo(e,t,r)})},Tf=[].slice,r0=function(e,t){return e&&Zi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Zi(e[0]))&&!e.nodeType&&e!==Bi},iE=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return dn(r)&&!t||r0(r,1)?(s=n).push.apply(s,Mi(r)):n.push(r)})||n},Mi=function(e,t,n){return Ct&&!t&&Ct.selector?Ct.selector(e):dn(e)&&!n&&(yf||!va())?Tf.call((t||ah).querySelectorAll(e),0):Rn(e)?iE(e,n):r0(e)?Tf.call(e,0):e?[e]:[]},wf=function(e){return e=Mi(e)[0]||Eo("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Mi(t,n.querySelectorAll?n:n===e?Eo("Invalid scope")||ah.createElement("div"):e)}},s0=function(e){return e.sort(function(){return .5-Math.random()})},a0=function(e){if(kt(e))return e;var t=Zi(e)?e:{each:e},n=vs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,h=r;return dn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],h=r[1]),function(f,d,_){var x=(_||t).length,p=a[x],m,v,M,S,b,w,g,y,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,Yi])[1],!P){for(g=-1e8;g<(g=_[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(p=a[x]=[],m=l?Math.min(P,x)*u-.5:r%P,v=P===Yi?0:l?x*h/P-.5:r/P|0,g=0,y=Yi,w=0;w<x;w++)M=w%P-m,S=v-(w/P|0),p[w]=b=c?Math.abs(c==="y"?S:M):Gg(M*M+S*S),b>g&&(g=b),b<y&&(y=b);r==="random"&&s0(p),p.max=g-y,p.min=y,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(r==="edges"?-1:1),p.b=x<0?s-x:s,p.u=wn(t.amount||t.each)||0,n=n&&x<0?_E(n):n}return x=(p[f]-p.min)/p.max||0,Dt(p.b+(n?n(x):x)*p.v)+p.u}},Af=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Dt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(_r(n)?0:wn(n))}},o0=function(e,t){var n=Rn(e),r,s;return!n&&Zi(e)&&(r=n=e.radius||Yi,e.values?(e=Mi(e.values),(s=!_r(e[0]))&&(r*=r)):e=Af(e.increment)),Kr(t,n?kt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=Yi,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-o,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-o),f<c&&(c=f,u=h);return u=!r||c<=r?e[u]:a,s||u===a||_r(a)?u:u+wn(a)}:Af(e))},l0=function(e,t,n,r){return Kr(Rn(e)?!t:n===!0?!!(n=0):!r,function(){return Rn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},rE=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,a){return a(s)},r)}},sE=function(e,t){return function(n){return e(parseFloat(n))+(t||wn(n))}},aE=function(e,t,n){return u0(e,t,0,1,n)},c0=function(e,t,n){return Kr(n,function(r){return e[~~t(r)]})},oE=function i(e,t,n){var r=t-e;return Rn(e)?c0(e,i(0,e.length),t):Kr(n,function(s){return(r+(s-e)%r)%r+e})},lE=function i(e,t,n){var r=t-e,s=r*2;return Rn(e)?c0(e,i(0,e.length-1),t):Kr(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},To=function(e){return e.replace(Hy,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Gy);return l0(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},u0=function(e,t,n,r,s){var a=t-e,o=r-n;return Kr(s,function(l){return n+((l-e)/a*o||0)})},cE=function i(e,t,n,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var a=dn(e),o={},l,c,u,h,f;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(Rn(e)&&!Rn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(i(e[c-1],e[c]));h--,s=function(_){_*=h;var x=Math.min(f,~~_);return u[x](_-x)},n=t}else r||(e=_a(Rn(e)?[]:{},e));if(!u){for(l in t)dh.call(o,e,l,"get",t[l]);s=function(_){return _h(_,o)||(a?e.p:e)}}}return Kr(n,s)},Cp=function(e,t,n){var r=e.labels,s=Yi,a,o,l;for(a in r)o=r[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},oi=function(e,t,n){var r=e.vars,s=r[t],a=Ct,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Or.length&&hc(),o&&(Ct=o),u=l?s.apply(c,l):s.call(c),Ct=a,u},Ka=function(e){return Gr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!gn),e.progress()<1&&oi(e,"onInterrupt"),e},ia,f0=[],d0=function(e){if(e)if(e=!e.name&&e.default||e,sh()||e.headless){var t=e.name,n=kt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:bo,render:_h,add:dh,kill:wE,modifier:TE,rawVars:0},a={targetTest:0,get:0,getSetter:mh,aliases:{},register:0};if(va(),e!==r){if(ii[t])return;di(r,di(pc(e,s),a)),_a(r.prototype,_a(s,pc(e,a))),ii[r.prop=t]=r,e.targetTest&&(Xl.push(r),lh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}$g(t,r),e.register&&e.register(Zn,r,Yn)}else f0.push(e)},bt=255,Za={aqua:[0,bt,bt],lime:[0,bt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,bt],navy:[0,0,128],white:[bt,bt,bt],olive:[128,128,0],yellow:[bt,bt,0],orange:[bt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[bt,0,0],pink:[bt,192,203],cyan:[0,bt,bt],transparent:[bt,bt,bt,0]},cu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*bt+.5|0},h0=function(e,t,n){var r=e?_r(e)?[e>>16,e>>8&bt,e&bt]:0:Za.black,s,a,o,l,c,u,h,f,d,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Za[e])r=Za[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&bt,r&bt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&bt,e&bt]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(bp),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=cu(l+1/3,s,a),r[1]=cu(l,s,a),r[2]=cu(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(Wg),n&&r.length<4&&(r[3]=1),r}else r=e.match(bp)||Za.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/bt,a=r[1]/bt,o=r[2]/bt,h=Math.max(s,a,o),f=Math.min(s,a,o),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(a-o)/d+(a<o?6:0):h===a?(o-s)/d+2:(s-a)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},p0=function(e){var t=[],n=[],r=-1;return e.split(Fr).forEach(function(s){var a=s.match(na)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},Pp=function(e,t,n){var r="",s=(e+r).match(Fr),a=t?"hsla(":"rgba(",o=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=h0(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=p0(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Fr,"1").split(na),h=c.length-1;o<h;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Fr),h=c.length-1;o<h;o++)r+=c[o]+s[o];return r+c[h]},Fr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Za)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),uE=/hsl[a]?\(/,m0=function(e){var t=e.join(" "),n;if(Fr.lastIndex=0,Fr.test(t))return n=uE.test(t),e[1]=Pp(e[1],n),e[0]=Pp(e[0],n,p0(e[1])),!0},wo,si=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,c,u,h,f,d,_=function x(p){var m=i()-r,v=p===!0,M,S,b,w;if((m>e||m<0)&&(n+=m-t),r+=m,b=r-n,M=b-a,(M>0||v)&&(w=++h.frame,f=b-h.time*1e3,h.time=b=b/1e3,a+=M+(M>=s?0:s-M),S=1),v||(l=c(x)),S)for(d=0;d<o.length;d++)o[d](b,f,w,p)};return h={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){qg&&(!yf&&sh()&&(Bi=yf=window,ah=Bi.document||{},fi.gsap=Zn,(Bi.gsapVersions||(Bi.gsapVersions=[])).push(Zn.version),Yg(dc||Bi.GreenSockGlobals||!Bi.gsap&&Bi||{}),f0.forEach(d0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,a-h.time*1e3+1|0)},wo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),wo=0,c=bo},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=h.time*1e3+s},add:function(p,m,v){var M=m?function(S,b,w,g){p(S,b,w,g),h.remove(M)}:p;return h.remove(p),o[v?"unshift":"push"](M),va(),M},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&d>=m&&d--},_listeners:o},h}(),va=function(){return!wo&&si.wake()},st={},fE=/^[\d.\-M][\d.\-,\s]/,dE=/["']/g,hE=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(dE,"").trim():+c,r=l.substr(o+1).trim();return t},pE=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},mE=function(e){var t=(e+"").split("("),n=st[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[hE(t[1])]:pE(e).split(",").map(Qg)):st._CE&&fE.test(e)?st._CE("",e):n},_E=function(e){return function(t){return 1-e(1-t)}},vs=function(e,t){return e&&(kt(e)?e:st[e]||mE(e))||t},Ns=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},a;return qn(e,function(o){st[o]=fi[o]=s,st[a=o.toLowerCase()]=n;for(var l in s)st[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=st[o+"."+l]=s[l]}),s},_0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},uu=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Mf*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*ky((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:_0(o);return s=Mf/s,l.config=function(c,u){return i(e,c,u)},l},fu=function i(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:_0(n);return r.config=function(s){return i(e,s)},r};qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ns(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});st.Linear.easeNone=st.none=st.Linear.easeIn;Ns("Elastic",uu("in"),uu("out"),uu());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(o){return o<t?i*o*o:o<n?i*Math.pow(o-1.5/e,2)+.75:o<r?i*(o-=2.25/e)*o+.9375:i*Math.pow(o-2.625/e,2)+.984375};Ns("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Ns("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ns("Circ",function(i){return-(Gg(1-i*i)-1)});Ns("Sine",function(i){return i===1?1:-zy(i*Fy)+1});Ns("Back",fu("in"),fu("out"),fu());st.SteppedEase=st.steps=fi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,a=1-pn;return function(o){return((r*Vo(0,a,o)|0)+s)*n}}};yo.ease=st["quad.out"];qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return ch+=i+","+i+"Params,"});var g0=function(e,t){this.id=By++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Zg,this.set=t?t.getSetter:mh},Ao=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,xa(this,+t.duration,1,1),this.data=t.data,Ct&&(this._ctx=Ct,Ct.data.push(this)),wo||si.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,xa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(va(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for($c(this,n),!s._dp||s.parent||t0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Hi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===pn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Jg(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ap(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ap(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?ga(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?mc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(Vo(-Math.abs(this._delay),o,s),r!==!1),Yc(this),Zy(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{va(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==pn,a;if(s)for(this._tTime-=pn,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+pn){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Dt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Hi(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Xn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?mc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=qy);var r=gn;return gn=n,fh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),gn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Rp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Rp(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(mi(this,n),Xn(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,Xn(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-pn)},e.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(a){var o=kt(n)?n:jg,l=function(){var u=r.then;r.then=null,s&&s(),kt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ka(this)},i}();di(Ao.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var Hn=function(i){Hg(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Xn(n.sortChildren),Lt&&Hi(n.parent||Lt,ar(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&n0(ar(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return lo(0,arguments,this),this},t.from=function(r,s,a){return lo(1,arguments,this),this},t.fromTo=function(r,s,a,o){return lo(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,oo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Jt(r,s,mi(this,a),1),this},t.call=function(r,s,a){return Hi(this,Jt.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new Jt(r,a,mi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,oo(a).immediateRender=Xn(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,h){return o.startAt=a,oo(o).immediateRender=Xn(o.immediateRender),this.staggerTo(r,s,o,l,c,u,h)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Dt(r),h=this._zTime<0!=r<0&&(this._initted||!c),f,d,_,x,p,m,v,M,S,b,w,g;if(this!==Lt&&u>l&&r>=0&&(u=l),u!==this._tTime||a||h){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),f=u,S=this._start,M=this._ts,m=!M,h&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,a);if(f=Dt(u%p),u===l?(x=this._repeat,f=c):(b=Dt(u/p),x=~~b,x&&x===b&&(f=c,x--),f>c&&(f=c)),b=ga(this._tTime,p),!o&&this._tTime&&b!==x&&this._tTime-b*p-this._dur<=0&&(b=x),w&&x&1&&(f=c-f,g=1),x!==b&&!this._lock){var y=w&&b&1,P=y===(w&&x&1);if(x<b&&(y=!y),o=y?0:u%c?c:u,this._lock=1,this.render(o||(g?0:Dt(x*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&oi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,b=x),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=y?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=eE(this,Dt(o),Dt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!b&&(oi(this,"onStart"),this._tTime!==u))return this;if(f>=o&&r>=0)for(d=this._first;d;){if(_=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,a);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,a),f!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=-1e-8);break}}d=_}else{d=this._last;for(var A=r<0?r:f;d;){if(_=d._prev,(d._act||A<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,a);if(d.render(d._ts>0?(A-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(A-d._start)*d._ts,s,a||gn&&fh(d)),f!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=A?-1e-8:pn);break}}d=_}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-1e-8)._zTime=f>=o?1:-1,this._ts))return this._start=S,Yc(this),this.render(r,s,a);this._onUpdate&&!s&&oi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Gr(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(oi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(_r(s)||(s=mi(this,s,r)),!(r instanceof Ao)){if(Rn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(dn(r))return this.addLabel(r,s);if(kt(r))r=Jt.delayedCall(0,r);else return this}return this!==r?Hi(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-1e8);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Jt?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return dn(r)?this.removeLabel(r):kt(r)?this.killTweensOf(r):(r.parent===this&&qc(this,r),r===this._recent&&(this._recent=this._last),xs(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Dt(si.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=mi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=Jt.delayedCall(0,s||bo,a);return o.data="isPause",this._hasPause=1,Hi(this,o,mi(this,r))},t.removePause=function(r){var s=this._first;for(r=mi(this,r);s;)s._start===r&&s.data==="isPause"&&Gr(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Cr!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Mi(r),l=this._first,c=_r(s),u;l;)l instanceof Jt?Yy(l._targets,o)&&(c?(!Cr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=mi(a,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,_=Jt.to(a,di({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||pn,onStart:function(){if(a.pause(),!d){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==p&&xa(_,p,0,1).render(_._time,!0,!0),d=1}u&&u.apply(_,h||[])}},s));return f?_.render(0):_},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,di({startAt:{time:mi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Cp(this,mi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Cp(this,mi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+pn)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=Dt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return xs(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),xs(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=Yi,c,u,h;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(h=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Hi(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!h&&!a._dp||h&&h.smoothChildTiming)&&(a._start+=Dt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;xa(a,a===Lt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Lt._ts&&(Jg(Lt,mc(r,Lt)),Kg=si.frame),si.frame>=Tp){Tp+=ui.autoSleep||120;var s=Lt._first;if((!s||!s._ts)&&ui.autoSleep&&si._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||si.sleep()}}},e}(Ao);di(Hn.prototype,{_lock:0,_hasPause:0,_forcing:0});var gE=function(e,t,n,r,s,a,o){var l=new Yn(this._pt,e,t,0,1,y0,null,s),c=0,u=0,h,f,d,_,x,p,m,v;for(l.b=n,l.e=r,n+="",r+="",(m=~r.indexOf("random("))&&(r=To(r)),a&&(v=[n,r],a(v,e,t),n=v[0],r=v[1]),f=n.match(ou)||[];h=ou.exec(r);)_=h[0],x=r.substring(c,h.index),d?d=(d+1)%5:x.substr(-5)==="rgba("&&(d=1),_!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:_.charAt(1)==="="?sa(p,_)-p:parseFloat(_)-p,m:d&&d<4?Math.round:0},c=ou.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(Xg.test(r)||m)&&(l.e=0),this._pt=l,l},dh=function(e,t,n,r,s,a,o,l,c,u){kt(r)&&(r=r(s||0,e,a));var h=e[t],f=n!=="get"?n:kt(h)?c?e[t.indexOf("set")||!kt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=kt(h)?c?yE:S0:ph,_;if(dn(r)&&(~r.indexOf("random(")&&(r=To(r)),r.charAt(1)==="="&&(_=sa(f,r)+(wn(f)||0),(_||_===0)&&(r=_))),!u||f!==r||Rf)return!isNaN(f*r)&&r!==""?(_=new Yn(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?bE:M0,0,d),c&&(_.fp=c),o&&_.modifier(o,this,e),this._pt=_):(!h&&!(t in e)&&oh(t,r),gE.call(this,e,t,f,r,d,l||ui.stringFilter,c))},xE=function(e,t,n,r,s){if(kt(e)&&(e=co(e,s,t,n,r)),!Zi(e)||e.style&&e.nodeType||Rn(e)||Vg(e))return dn(e)?co(e,s,t,n,r):e;var a={},o;for(o in e)a[o]=co(e[o],s,t,n,r);return a},x0=function(e,t,n,r,s,a){var o,l,c,u;if(ii[e]&&(o=new ii[e]).init(s,o.rawVars?t[e]:xE(t[e],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new Yn(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==ia))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Cr,Rf,hh=function i(e,t,n){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,f=r.keyframes,d=r.autoRevert,_=e._dur,x=e._startAt,p=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:p,M=e._overwrite==="auto"&&!ih,S=e.timeline,b=r.easeReverse||h,w,g,y,P,A,I,N,V,L,B,q,O,Y;if(S&&(!f||!s)&&(s="none"),e._ease=vs(s,yo.ease),e._rEase=b&&(vs(b)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(V=p[0]?gs(p[0]).harness:0,O=V&&r[V.prop],w=pc(r,lh),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!d?x.render(-1,!0):x.revert(u&&_?Wl:Xy),x._lazy=0),a){if(Gr(e._startAt=Jt.set(p,di({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!x&&Xn(l),startAt:null,delay:0,onUpdate:c&&function(){return oi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn||!o&&!d)&&e._startAt.revert(Wl),o&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!x){if(t&&(o=!1),y=di({overwrite:!1,data:"isFromStart",lazy:o&&!x&&Xn(l),immediateRender:o,stagger:0,parent:m},w),O&&(y[V.prop]=O),Gr(e._startAt=Jt.set(p,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(gn?e._startAt.revert(Wl):e._startAt.render(-1,!0)),e._zTime=t,!o)i(e._startAt,pn,pn);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&Xn(l)||l&&!_,g=0;g<p.length;g++){if(A=p[g],N=A._gsap||uh(p)[g]._gsap,e._ptLookup[g]=B={},Ef[N.id]&&Or.length&&hc(),q=v===p?g:v.indexOf(A),V&&(L=new V).init(A,O||w,e,q,v)!==!1&&(e._pt=P=new Yn(e._pt,A,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(k){B[k]=P}),L.priority&&(I=1)),!V||O)for(y in w)ii[y]&&(L=x0(y,w,e,q,A,v))?L.priority&&(I=1):B[y]=P=dh.call(e,A,y,"get",w[y],q,v,0,r.stringFilter);e._op&&e._op[g]&&e.kill(A,e._op[g]),M&&e._pt&&(Cr=e,Lt.killTweensOf(A,B,e.globalTime(t)),Y=!e.parent,Cr=0),e._pt&&l&&(Ef[N.id]=1)}I&&E0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Y,f&&t<=0&&S.render(Yi,!0,!0)},vE=function(e,t,n,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Rf=1,e.vars[t]="+=0",hh(e,o),Rf=0,l?Eo(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=n-u.s,h.e&&(h.e=Gt(n)+wn(h.e)),h.b&&(h.b=u.s+wn(h.b))},SE=function(e,t){var n=e[0]?gs(e[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return t;s=_a({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},ME=function(e,t,n,r){var s=t.ease||r||"power1.inOut",a,o;if(Rn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},co=function(e,t,n,r,s){return kt(e)?e.call(t,n,r,s):dn(e)&&~e.indexOf("random(")?To(e):e},gc=ch+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",v0={};qn(gc+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return v0[i]=1});gc=gc.split(",");var Jt=function(i){Hg(e,i);function e(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:oo(r))||this;var l=o.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,_=l.keyframes,x=l.defaults,p=l.scrollTrigger,m=r.parent||Lt,v=(Rn(n)||Vg(n)?_r(n[0]):"length"in r)?[n]:Mi(n),M,S,b,w,g,y,P,A;if(o._targets=v.length?uh(v):Eo("GSAP target "+n+" not found. https://gsap.com",!ui.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,_||f||nl(c)||nl(u)){r=o.vars;var I=r.easeReverse||r.yoyoEase;if(M=o.timeline=new Hn({data:"nested",defaults:x||{},targets:m&&m.data==="nested"?m.vars.targets:v}),M.kill(),M.parent=M._dp=ar(o),M._start=0,f||nl(c)||nl(u)){if(w=v.length,P=f&&a0(f),Zi(f))for(g in f)~gc.indexOf(g)&&(A||(A={}),A[g]=f[g]);for(S=0;S<w;S++)b=pc(r,v0),b.stagger=0,I&&(b.easeReverse=I),A&&_a(b,A),y=v[S],b.duration=+co(c,ar(o),S,y,v),b.delay=(+co(u,ar(o),S,y,v)||0)-o._delay,!f&&w===1&&b.delay&&(o._delay=u=b.delay,o._start+=u,b.delay=0),M.to(y,b,P?P(S,y,v):0),M._ease=st.none;M.duration()?c=u=0:o.timeline=0}else if(_){oo(di(M.vars.defaults,{ease:"none"})),M._ease=vs(_.ease||r.ease||"none");var N=0,V,L,B;if(Rn(_))_.forEach(function(q){return M.to(v,q,">")}),M.duration();else{b={};for(g in _)g==="ease"||g==="easeEach"||ME(g,_[g],b,_.easeEach);for(g in b)for(V=b[g].sort(function(q,O){return q.t-O.t}),N=0,S=0;S<V.length;S++)L=V[S],B={ease:L.e,duration:(L.t-(S?V[S-1].t:0))/100*c},B[g]=L.v,M.to(v,B,N),N+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||o.duration(c=M.duration())}else o.timeline=0;return d===!0&&!ih&&(Cr=ar(o),Lt.killTweensOf(v),Cr=0),Hi(m,ar(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(h||!c&&!_&&o._start===Dt(m._time)&&Xn(h)&&Jy(ar(o))&&m.data!=="nested")&&(o._tTime=-1e-8,o.render(Math.max(0,-u)||0)),p&&n0(ar(o),p),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-pn&&!u?l:r<pn?0:r,f,d,_,x,p,m,v,M;if(!c)jy(this,r,s,a);else if(h!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,M=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+r,s,a);if(f=Dt(h%x),h===l?(_=this._repeat,f=c):(p=Dt(h/x),_=~~p,_&&_===p?(f=c,_--):f>c&&(f=c)),m=this._yoyo&&_&1,m&&(f=c-f),p=ga(this._tTime,x),f===o&&!a&&this._initted&&_===p)return this._tTime=h,this;_!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==x&&this._initted&&(this._lock=a=1,this.render(Dt(x*_),!0).invalidate()._lock=0)}if(!this._initted){if(i0(this,u?r:f,a,s,h))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var S=f<o;if(S!==this._inv){var b=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(S?-1:1)/b:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!s&&!p&&(oi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;M&&M.render(r<0?r:M._dur*M._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&bf(this,r,s,a),oi(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&oi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&bf(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Gr(this,1),!s&&!(u&&!o)&&(h||o||m)&&(oi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){wo||si.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||hh(this,c),u=this._ease(c/this._dur),vE(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):($c(this,0),this.parent||e0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ka(this):this.scrollTrigger&&this.scrollTrigger.kill(!!gn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Cr&&Cr.vars.overwrite!==!0)._first||Ka(this),this.parent&&a!==this.timeline.totalDuration()&&xa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Mi(r):o,c=this._ptLookup,u=this._pt,h,f,d,_,x,p,m;if((!s||s==="all")&&Ky(o,l))return s==="all"&&(this._pt=0),Ka(this);for(h=this._op=this._op||[],s!=="all"&&(dn(s)&&(x={},qn(s,function(v){return x[v]=1}),s=x),s=SE(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){f=c[m],s==="all"?(h[m]=s,_=f,d={}):(d=h[m]=h[m]||{},_=s);for(x in _)p=f&&f[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&qc(this,p,"_pt"),delete f[x]),d!=="all"&&(d[x]=1)}return this._initted&&!this._pt&&u&&Ka(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return lo(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return lo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Lt.killTweensOf(r,s,a)},e}(Ao);di(Jt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});qn("staggerTo,staggerFrom,staggerFromTo",function(i){Jt[i]=function(){var e=new Hn,t=Tf.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var ph=function(e,t,n){return e[t]=n},S0=function(e,t,n){return e[t](n)},yE=function(e,t,n,r){return e[t](r.fp,n)},EE=function(e,t,n){return e.setAttribute(t,n)},mh=function(e,t){return kt(e[t])?S0:rh(e[t])&&e.setAttribute?EE:ph},M0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},bE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},y0=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},_h=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},TE=function(e,t,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,n),s=a},wE=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?qc(this,t,"_pt"):t.dep||(n=1),t=r;return!n},AE=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},E0=function(e){for(var t=e._pt,n,r,s,a;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=s},Yn=function(){function i(t,n,r,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||M0,this.d=l||this,this.set=c||ph,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=AE,this.m=n,this.mt=s,this.tween=r},i}();qn(ch+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return lh[i]=1});fi.TweenMax=fi.TweenLite=Jt;fi.TimelineLite=fi.TimelineMax=Hn;Lt=new Hn({sortChildren:!1,defaults:yo,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ui.stringFilter=m0;var Ss=[],ql={},RE=[],Dp=0,CE=0,du=function(e){return(ql[e]||RE).map(function(t){return t()})},Ro=function(){var e=Date.now(),t=[];e-Dp>2&&(du("matchMediaInit"),Ss.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,c;for(o in r)a=Bi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),du("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Dp=e,du("matchMedia"))},b0=function(){function i(t,n){this.selector=n&&wf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=CE++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){kt(n)&&(s=r,r=n,n=kt);var a=this,o=function(){var c=Ct,u=a.selector,h;return c&&c!==a&&c.data.push(a),s&&(a.selector=wf(s)),Ct=a,h=r.apply(a,arguments),kt(h)&&a._r.push(h),Ct=c,a.selector=u,a.isReverted=!1,h};return a.last=o,n===kt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var r=Ct;Ct=null,n(this),Ct=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof Jt&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Hn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Jt)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Ss.length;a--;)Ss[a].id===this.id&&Ss.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Ro):o.removeEventListener("change",Ro)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),PE=function(){function i(t){this.contexts=[],this.scope=t,Ct&&Ct.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){Zi(n)||(n={matches:n});var a=new b0(0,s||this.scope),o=a.conditions={},l,c,u;Ct&&!a.selector&&(a.selector=Ct.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?u=1:(l=Bi.matchMedia(n[c]),l&&(Ss.indexOf(a)<0&&Ss.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Ro):l.addEventListener("change",Ro),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(h){return a.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),xc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return d0(r)})},timeline:function(e){return new Hn(e)},getTweensOf:function(e,t){return Lt.getTweensOf(e,t)},getProperty:function(e,t,n,r){dn(e)&&(e=Mi(e)[0]);var s=gs(e||{}).get,a=n?jg:Qg;return n==="native"&&(n=""),e&&(t?a((ii[t]&&ii[t].get||s)(e,t,n,r)):function(o,l,c){return a((ii[o]&&ii[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Mi(e),e.length>1){var r=e.map(function(u){return Zn.quickSetter(u,t,n)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var a=ii[t],o=gs(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var h=new a;ia._pt=0,h.init(e,n?u+n:u,ia,0,[e]),h.render(1,h),ia._pt&&_h(1,ia)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var r,s=Zn.to(e,di((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Lt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=vs(e.ease,yo.ease)),wp(yo,e||{})},config:function(e){return wp(ui,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!ii[o]&&!fi[o]&&Eo(t+" effect requires "+o+" plugin.")}),lu[t]=function(o,l,c){return n(Mi(o),di(l||{},s),c)},a&&(Hn.prototype[t]=function(o,l,c){return this.add(lu[t](o,Zi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){st[e]=vs(t)},parseEase:function(e,t){return arguments.length?vs(e,t):st},getById:function(e){return Lt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Hn(e),r,s;for(n.smoothChildTiming=Xn(e.smoothChildTiming),Lt.remove(n),n._dp=0,n._time=n._tTime=Lt._time,r=Lt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof Jt&&r.vars.onComplete===r._targets[0]))&&Hi(n,r,r._start-r._delay),r=s;return Hi(Lt,n,0),n},context:function(e,t){return e?new b0(e,t):Ct},matchMedia:function(e){return new PE(e)},matchMediaRefresh:function(){return Ss.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Ro()},addEventListener:function(e,t){var n=ql[e]||(ql[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ql[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:oE,wrapYoyo:lE,distribute:a0,random:l0,snap:o0,normalize:aE,getUnit:wn,clamp:nE,splitColor:h0,toArray:Mi,selector:wf,mapRange:u0,pipe:rE,unitize:sE,interpolate:cE,shuffle:s0},install:Yg,effects:lu,ticker:si,updateRoot:Hn.updateRoot,plugins:ii,globalTimeline:Lt,core:{PropTween:Yn,globals:$g,Tween:Jt,Timeline:Hn,Animation:Ao,getCache:gs,_removeLinkedListItem:qc,reverting:function(){return gn},context:function(e){return e&&Ct&&(Ct.data.push(e),e._ctx=Ct),Ct},suppressOverwrites:function(e){return ih=e}}};qn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return xc[i]=Jt[i]});si.add(Hn.updateRoot);ia=xc.to({},{duration:0});var DE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},LE=function(e,t){var n=e._targets,r,s,a;for(r in t)for(s=n.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=DE(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[s],r))},hu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(dn(s)&&(l={},qn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}LE(o,s)}}}},Zn=xc.registerPlugin({name:"attr",init:function(e,t,n,r,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)gn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},hu("roundProps",Af),hu("modifiers"),hu("snap",o0))||xc;Jt.version=Hn.version=Zn.version="3.15.1";qg=1;sh()&&va();st.Power0;st.Power1;st.Power2;st.Power3;st.Power4;st.Linear;st.Quad;st.Cubic;st.Quart;st.Quint;st.Strong;st.Elastic;st.Back;st.SteppedEase;st.Bounce;st.Sine;st.Expo;st.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Lp,Pr,aa,gh,us,Ip,xh,IE=function(){return typeof window<"u"},gr={},ss=180/Math.PI,oa=Math.PI/180,Fs=Math.atan2,Np=1e8,vh=/([A-Z])/g,NE=/(left|right|width|margin|padding|x)/i,UE=/[\s,\(]\S/,Vi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Cf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},OE=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},FE=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},BE=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},zE=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},T0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},w0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},kE=function(e,t,n){return e.style[t]=n},HE=function(e,t,n){return e.style.setProperty(t,n)},GE=function(e,t,n){return e._gsap[t]=n},VE=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},WE=function(e,t,n,r,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},XE=function(e,t,n,r,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},It="transform",$n=It+"Origin",qE=function i(e,t){var n=this,r=this.target,s=r.style,a=r._gsap;if(e in gr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Vi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=or(r,o)}):this.tfm[e]=a.x?a[e]:or(r,e),e===$n&&(this.tfm.zOrigin=a.zOrigin);else return Vi.transform.split(",").forEach(function(o){return i.call(n,o,t)});if(this.props.indexOf(It)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push($n,t,"")),e=It}(s||t)&&this.props.push(e,t,s[e])},A0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},YE=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(vh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=xh(),(!s||!s.isStart)&&!n[It]&&(A0(n),r.zOrigin&&n[$n]&&(n[$n]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},R0=function(e,t){var n={target:e,props:[],revert:YE,save:qE};return e._gsap||Zn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},C0,Pf=function(e,t){var n=Pr.createElementNS?Pr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Pr.createElement(e);return n&&n.style?n:Pr.createElement(e)},li=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(vh,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Sa(t)||t,1)||""},Up="O,Moz,ms,Ms,Webkit".split(","),Sa=function(e,t,n){var r=t||us,s=r.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Up[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Up[a]:"")+e},Df=function(){IE()&&window.document&&(Lp=window,Pr=Lp.document,aa=Pr.documentElement,us=Pf("div")||{style:{}},Pf("div"),It=Sa(It),$n=It+"Origin",us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",C0=!!Sa("perspective"),xh=Zn.core.reverting,gh=1)},Op=function(e){var t=e.ownerSVGElement,n=Pf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),aa.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),aa.removeChild(n),s},Fp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},P0=function(e){var t,n;try{t=e.getBBox()}catch{t=Op(e),n=1}return t&&(t.width||t.height)||n||(t=Op(e)),t&&!t.width&&!t.x&&!t.y?{x:+Fp(e,["x","cx","x1"])||0,y:+Fp(e,["y","cy","y1"])||0,width:0,height:0}:t},D0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&P0(e))},Vr=function(e,t){if(t){var n=e.style,r;t in gr&&t!==$n&&(t=It),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(vh,"-$1").toLowerCase())):n.removeAttribute(t)}},Dr=function(e,t,n,r,s,a){var o=new Yn(e._pt,t,n,0,1,a?w0:T0);return e._pt=o,o.b=r,o.e=s,e._props.push(n),o},Bp={deg:1,rad:1,turn:1},$E={grid:1,flex:1},Wr=function i(e,t,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=us.style,l=NE.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",d=r==="%",_,x,p,m;if(r===a||!s||Bp[r]||Bp[a])return s;if(a!=="px"&&!f&&(s=i(e,t,n,"px")),m=e.getCTM&&D0(e),(d||a==="%")&&(gr[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],Gt(d?s/_*h:s/100*_);if(o[l?"width":"height"]=h+(f?a:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Pr||!x.appendChild)&&(x=Pr.body),p=x._gsap,p&&d&&p.width&&l&&p.time===si.time&&!p.uncache)return Gt(s/p.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+r,_=e[u],v?e.style[t]=v:Vr(e,t)}else(d||a==="%")&&!$E[li(x,"display")]&&(o.position=li(e,"position")),x===e&&(o.position="static"),x.appendChild(us),_=us[u],x.removeChild(us),o.position="absolute";return l&&d&&(p=gs(x),p.time=si.time,p.width=x[u]),Gt(f?_*s/h:_&&s?h/_*s:0)},or=function(e,t,n,r){var s;return gh||Df(),t in Vi&&t!=="transform"&&(t=Vi[t],~t.indexOf(",")&&(t=t.split(",")[0])),gr[t]&&t!=="transform"?(s=Po(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Sc(li(e,$n))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=vc[t]&&vc[t](e,t,n)||li(e,t)||Zg(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Wr(e,t,s,n)+n:s},KE=function(e,t,n,r){if(!n||n==="none"){var s=Sa(t,e,1),a=s&&li(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=li(e,"borderTopColor"))}var o=new Yn(this._pt,e.style,t,0,1,y0),l=0,c=0,u,h,f,d,_,x,p,m,v,M,S,b;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=li(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=li(e,t)||r,x?e.style[t]=x:Vr(e,t)),u=[n,r],m0(u),n=u[0],r=u[1],f=n.match(na)||[],b=r.match(na)||[],b.length){for(;h=na.exec(r);)p=h[0],v=r.substring(l,h.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),p!==(x=f[c++]||"")&&(d=parseFloat(x)||0,S=x.substr((d+"").length),p.charAt(1)==="="&&(p=sa(d,p)+S),m=parseFloat(p),M=p.substr((m+"").length),l=na.lastIndex-M.length,M||(M=M||ui.units[t]||S,l===r.length&&(r+=M,o.e+=M)),S!==M&&(d=Wr(e,t,x,M)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:d,c:m-d,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?w0:T0;return Xg.test(r)&&(o.e=0),this._pt=o,o},zp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ZE=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=zp[n]||n,t[1]=zp[r]||r,t.join(" ")},JE=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],gr[o]&&(l=1,o=o==="transformOrigin"?$n:It),Vr(n,o);l&&(Vr(n,It),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Po(n,1),a.uncache=1,A0(r)))}},vc={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var a=e._pt=new Yn(e._pt,t,n,0,0,JE);return a.u=r,a.pr=-10,a.tween=s,e._props.push(n),1}}},Co=[1,0,0,1,0,0],L0={},I0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},kp=function(e){var t=li(e,It);return I0(t)?Co:t.substr(7).match(Wg).map(Gt)},Sh=function(e,t){var n=e._gsap||gs(e),r=e.style,s=kp(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Co:s):(s===Co&&!e.offsetParent&&e!==aa&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,aa.appendChild(e)),s=kp(e),l?r.display=l:Vr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):aa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Lf=function(e,t,n,r,s,a){var o=e._gsap,l=s||Sh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,h=o.xOffset||0,f=o.yOffset||0,d=l[0],_=l[1],x=l[2],p=l[3],m=l[4],v=l[5],M=t.split(" "),S=parseFloat(M[0])||0,b=parseFloat(M[1])||0,w,g,y,P;n?l!==Co&&(g=d*p-_*x)&&(y=S*(p/g)+b*(-x/g)+(x*v-p*m)/g,P=S*(-_/g)+b*(d/g)-(d*v-_*m)/g,S=y,b=P):(w=P0(e),S=w.x+(~M[0].indexOf("%")?S/100*w.width:S),b=w.y+(~(M[1]||M[0]).indexOf("%")?b/100*w.height:b)),r||r!==!1&&o.smooth?(m=S-c,v=b-u,o.xOffset=h+(m*d+v*x)-m,o.yOffset=f+(m*_+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[$n]="0px 0px",a&&(Dr(a,o,"xOrigin",c,S),Dr(a,o,"yOrigin",u,b),Dr(a,o,"xOffset",h,o.xOffset),Dr(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+b)},Po=function(e,t){var n=e._gsap||new g0(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=li(e,$n)||"0",u,h,f,d,_,x,p,m,v,M,S,b,w,g,y,P,A,I,N,V,L,B,q,O,Y,k,C,te,ye,Fe,Z,fe;return u=h=f=x=p=m=v=M=S=0,d=_=1,n.svg=!!(e.getCTM&&D0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[It]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[It]!=="none"?l[It]:"")),r.scale=r.rotate=r.translate="none"),g=Sh(e,n.svg),n.svg&&(n.uncache?(Y=e.getBBox(),c=n.xOrigin-Y.x+"px "+(n.yOrigin-Y.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Lf(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,g)),b=n.xOrigin||0,w=n.yOrigin||0,g!==Co&&(I=g[0],N=g[1],V=g[2],L=g[3],u=B=g[4],h=q=g[5],g.length===6?(d=Math.sqrt(I*I+N*N),_=Math.sqrt(L*L+V*V),x=I||N?Fs(N,I)*ss:0,v=V||L?Fs(V,L)*ss+x:0,v&&(_*=Math.abs(Math.cos(v*oa))),n.svg&&(u-=b-(b*I+w*V),h-=w-(b*N+w*L))):(fe=g[6],Fe=g[7],C=g[8],te=g[9],ye=g[10],Z=g[11],u=g[12],h=g[13],f=g[14],y=Fs(fe,ye),p=y*ss,y&&(P=Math.cos(-y),A=Math.sin(-y),O=B*P+C*A,Y=q*P+te*A,k=fe*P+ye*A,C=B*-A+C*P,te=q*-A+te*P,ye=fe*-A+ye*P,Z=Fe*-A+Z*P,B=O,q=Y,fe=k),y=Fs(-V,ye),m=y*ss,y&&(P=Math.cos(-y),A=Math.sin(-y),O=I*P-C*A,Y=N*P-te*A,k=V*P-ye*A,Z=L*A+Z*P,I=O,N=Y,V=k),y=Fs(N,I),x=y*ss,y&&(P=Math.cos(y),A=Math.sin(y),O=I*P+N*A,Y=B*P+q*A,N=N*P-I*A,q=q*P-B*A,I=O,B=Y),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,m=180-m),d=Gt(Math.sqrt(I*I+N*N+V*V)),_=Gt(Math.sqrt(q*q+fe*fe)),y=Fs(B,q),v=Math.abs(y)>2e-4?y*ss:0,S=Z?1/(Z<0?-Z:Z):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!I0(li(e,It)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=Gt(d),n.scaleY=Gt(_),n.rotation=Gt(x)+o,n.rotationX=Gt(p)+o,n.rotationY=Gt(m)+o,n.skewX=v+o,n.skewY=M+o,n.transformPerspective=S+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[$n]=Sc(c)),n.xOffset=n.yOffset=0,n.force3D=ui.force3D,n.renderTransform=n.svg?jE:C0?N0:QE,n.uncache=0,n},Sc=function(e){return(e=e.split(" "))[0]+" "+e[1]},pu=function(e,t,n){var r=wn(t);return Gt(parseFloat(t)+parseFloat(Wr(e,"x",n+"px",r)))+r},QE=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,N0(e,t)},Qr="0deg",ka="0px",jr=") ",N0=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,_=n.scaleX,x=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,M=n.zOrigin,S="",b=m==="auto"&&e&&e!==1||m===!0;if(M&&(h!==Qr||u!==Qr)){var w=parseFloat(u)*oa,g=Math.sin(w),y=Math.cos(w),P;w=parseFloat(h)*oa,P=Math.cos(w),a=pu(v,a,g*P*-M),o=pu(v,o,-Math.sin(w)*-M),l=pu(v,l,y*P*-M+M)}p!==ka&&(S+="perspective("+p+jr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(b||a!==ka||o!==ka||l!==ka)&&(S+=l!==ka||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+jr),c!==Qr&&(S+="rotate("+c+jr),u!==Qr&&(S+="rotateY("+u+jr),h!==Qr&&(S+="rotateX("+h+jr),(f!==Qr||d!==Qr)&&(S+="skew("+f+", "+d+jr),(_!==1||x!==1)&&(S+="scale("+_+", "+x+jr),v.style[It]=S||"translate(0, 0)"},jE=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,_=n.xOrigin,x=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,M=parseFloat(a),S=parseFloat(o),b,w,g,y,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=oa,c*=oa,b=Math.cos(l)*h,w=Math.sin(l)*h,g=Math.sin(l-c)*-f,y=Math.cos(l-c)*f,c&&(u*=oa,P=Math.tan(c-u),P=Math.sqrt(1+P*P),g*=P,y*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),b*=P,w*=P)),b=Gt(b),w=Gt(w),g=Gt(g),y=Gt(y)):(b=h,y=f,w=g=0),(M&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(M=Wr(d,"x",a,"px"),S=Wr(d,"y",o,"px")),(_||x||p||m)&&(M=Gt(M+_-(_*b+x*g)+p),S=Gt(S+x-(_*w+x*y)+m)),(r||s)&&(P=d.getBBox(),M=Gt(M+r/100*P.width),S=Gt(S+s/100*P.height)),P="matrix("+b+","+w+","+g+","+y+","+M+","+S+")",d.setAttribute("transform",P),v&&(d.style[It]=P)},eb=function(e,t,n,r,s){var a=360,o=dn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ss:1),c=l-r,u=r+c+"deg",h,f;return o&&(h=s.split("_")[1],h==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-360)),h==="cw"&&c<0?c=(c+a*Np)%a-~~(c/a)*a:h==="ccw"&&c>0&&(c=(c-a*Np)%a-~~(c/a)*a)),e._pt=f=new Yn(e._pt,t,n,r,c,OE),f.e=u,f.u="deg",e._props.push(n),f},Hp=function(e,t){for(var n in t)e[n]=t[n];return e},tb=function(e,t,n){var r=Hp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,h,f,d,_;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[It]=t,o=Po(n,1),Vr(n,It),n.setAttribute("transform",c)):(c=getComputedStyle(n)[It],a[It]=t,o=Po(n,1),a[It]=c);for(l in gr)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(d=wn(c),_=wn(u),h=d!==_?Wr(n,l,c,_):parseFloat(c),f=parseFloat(u),e._pt=new Yn(e._pt,o,l,h,f-h,Cf),e._pt.u=_||0,e._props.push(l));Hp(o,r)};qn("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",a=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(o){return e<2?i+o:"border"+o+i});vc[e>1?"border"+i:i]=function(o,l,c,u,h){var f,d;if(arguments.length<4)return f=a.map(function(_){return or(o,_,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},a.forEach(function(_,x){return d[_]=f[x]=f[x]||f[(x-1)/2|0]}),o.init(l,d,h)}});var U0={name:"css",register:Df,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,h,f,d,_,x,p,m,v,M,S,b,w,g,y,P;gh||Df(),this.styles=this.styles||R0(e),y=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(ii[x]&&x0(x,t,n,r,e,s)))){if(d=typeof u,_=vc[x],d==="function"&&(u=u.call(n,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=To(u)),_)_(this,e,x,u,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",Fr.lastIndex=0,Fr.test(c)||(p=wn(c),m=wn(u),m?p!==m&&(c=Wr(e,x,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,r,s,0,0,x),a.push(x),y.push(x,0,o[x]);else if(d!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,r,e,s):l[x],dn(c)&&~c.indexOf("random(")&&(c=To(c)),wn(c+"")||c==="auto"||(c+=ui.units[x]||wn(or(e,x))||""),(c+"").charAt(1)==="="&&(c=or(e,x))):c=or(e,x),f=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),x in Vi&&(x==="autoAlpha"&&(f===1&&or(e,"visibility")==="hidden"&&h&&(f=0),y.push("visibility",0,o.visibility),Dr(this,o,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),x!=="scale"&&x!=="transform"&&(x=Vi[x],~x.indexOf(",")&&(x=x.split(",")[0]))),M=x in gr,M){if(this.styles.save(x),P=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=li(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=li(e,"perspective"),A?e.style.perspective=A:Vr(e,"perspective")}h=parseFloat(u)}if(S||(b=e._gsap,b.renderTransform&&!t.parseTransform||Po(e,t.parseTransform),w=t.smoothOrigin!==!1&&b.smooth,S=this._pt=new Yn(this._pt,o,It,0,1,b.renderTransform,b,0,-1),S.dep=1),x==="scale")this._pt=new Yn(this._pt,b,"scaleY",b.scaleY,(v?sa(b.scaleY,v+h):h)-b.scaleY||0,Cf),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){y.push($n,0,o[$n]),u=ZE(u),b.svg?Lf(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==b.zOrigin&&Dr(this,b,"zOrigin",b.zOrigin,m),Dr(this,o,x,Sc(c),Sc(u)));continue}else if(x==="svgOrigin"){Lf(e,u,1,w,0,this);continue}else if(x in L0){eb(this,b,x,f,v?sa(f,v+u):u);continue}else if(x==="smoothOrigin"){Dr(this,b,"smooth",b.smooth,u);continue}else if(x==="force3D"){b[x]=u;continue}else if(x==="transform"){tb(this,u,e);continue}}else x in o||(x=Sa(x)||x);if(M||(h||h===0)&&(f||f===0)&&!UE.test(u)&&x in o)p=(c+"").substr((f+"").length),h||(h=0),m=wn(u)||(x in ui.units?ui.units[x]:p),p!==m&&(f=Wr(e,x,c,m)),this._pt=new Yn(this._pt,M?b:o,x,f,(v?sa(f,v+h):h)-f,!M&&(m==="px"||x==="zIndex")&&t.autoRound!==!1?zE:Cf),this._pt.u=m||0,M&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=BE):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=FE);else if(x in o)KE.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,r,s);else if(x!=="parseTransform"){oh(x,u);continue}M||(x in o?y.push(x,0,o[x]):typeof e[x]=="function"?y.push(x,2,e[x]()):y.push(x,1,c||e[x])),a.push(x)}}g&&E0(this)},render:function(e,t){if(t.tween._time||!xh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:or,aliases:Vi,getSetter:function(e,t,n){var r=Vi[t];return r&&r.indexOf(",")<0&&(t=r),t in gr&&t!==$n&&(e._gsap.x||or(e,"x"))?n&&Ip===n?t==="scale"?VE:GE:(Ip=n||{})&&(t==="scale"?WE:XE):e.style&&!rh(e.style[t])?kE:~t.indexOf("-")?HE:mh(e,t)},core:{_removeProperty:Vr,_getMatrix:Sh}};Zn.utils.checkPrefix=Sa;Zn.core.getStyleSaver=R0;(function(i,e,t,n){var r=qn(i+","+e+","+t,function(s){gr[s]=1});qn(e,function(s){ui.units[s]="deg",L0[s]=1}),Vi[r[13]]=i+","+e,qn(n,function(s){var a=s.split(":");Vi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){ui.units[i]="px"});Zn.registerPlugin(U0);var Gi=Zn.registerPlugin(U0)||Zn;Gi.core.Tween;function nb(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function ib(i,e,t){return e&&nb(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var mn,Yl,Gn,Lr,Ir,la,O0,as,ca,F0,ur,Ai,B0,z0=function(){return mn||typeof window<"u"&&(mn=window.gsap)&&mn.registerPlugin&&mn},k0=1,ra=[],Ke=[],$i=[],uo=Date.now,If=function(e,t){return t},rb=function(){var e=ca.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,Ke),r.push.apply(r,$i),Ke=n,$i=r,If=function(a,o){return t[a](o)}},Br=function(e,t){return~$i.indexOf(e)&&$i[$i.indexOf(e)+1][t]},fo=function(e){return!!~F0.indexOf(e)},Ln=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Dn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},il="scrollLeft",rl="scrollTop",Nf=function(){return ur&&ur.isPressed||Ke.cache++},Mc=function(e,t){var n=function r(s){if(s||s===0){k0&&Gn.history.scrollRestoration!=="manual"&&(Gn.history.scrollRestoration="manual");var a=ur&&ur.isPressed;s=r.v=Math.round(s)||(ur&&ur.iOS?1:0),e(s),r.cacheID=Ke.cache,a&&If("ss",s)}else(t||Ke.cache!==r.cacheID||If("ref"))&&(r.cacheID=Ke.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Fn={s:il,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Mc(function(i){return arguments.length?Gn.scrollTo(i,rn.sc()):Gn.pageXOffset||Lr[il]||Ir[il]||la[il]||0})},rn={s:rl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fn,sc:Mc(function(i){return arguments.length?Gn.scrollTo(Fn.sc(),i):Gn.pageYOffset||Lr[rl]||Ir[rl]||la[rl]||0})},kn=function(e,t){return(t&&t._ctx&&t._ctx.selector||mn.utils.toArray)(e)[0]||(typeof e=="string"&&mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},sb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Xr=function(e,t){var n=t.s,r=t.sc;fo(e)&&(e=Lr.scrollingElement||Ir);var s=Ke.indexOf(e),a=r===rn.sc?1:2;!~s&&(s=Ke.push(e)-1),Ke[s+a]||Ln(e,"scroll",Nf);var o=Ke[s+a],l=o||(Ke[s+a]=Mc(Br(e,n),!0)||(fo(e)?r:Mc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=mn.getProperty(e,"scrollBehavior")==="smooth"),l},Uf=function(e,t,n){var r=e,s=e,a=uo(),o=a,l=t||50,c=Math.max(500,l*3),u=function(_,x){var p=uo();x||p-a>l?(s=r,r=_,o=a,a=p):n?r+=_:r=s+(_-s)/(p-o)*(a-o)},h=function(){s=r=n?0:r,o=a=0},f=function(_){var x=o,p=s,m=uo();return(_||_===0)&&_!==r&&u(_),a===o||m-o>c?0:(r+(n?p:-p))/((n?m:a)-x)*1e3};return{update:u,reset:h,getVelocity:f}},Ha=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Gp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},H0=function(){ca=mn.core.globals().ScrollTrigger,ca&&ca.core&&rb()},G0=function(e){return mn=e||z0(),!Yl&&mn&&typeof document<"u"&&document.body&&(Gn=window,Lr=document,Ir=Lr.documentElement,la=Lr.body,F0=[Gn,Lr,Ir,la],mn.utils.clamp,B0=mn.core.context||function(){},as="onpointerenter"in la?"pointer":"mouse",O0=Vt.isTouch=Gn.matchMedia&&Gn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Gn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ai=Vt.eventTypes=("ontouchstart"in Ir?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Ir?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return k0=0},500),Yl=1),ca||H0(),Yl};Fn.op=rn;Ke.cache=0;var Vt=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Yl||G0(mn)||console.warn("Please gsap.registerPlugin(Observer)"),ca||H0();var r=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,_=n.wheelSpeed,x=n.event,p=n.onDragStart,m=n.onDragEnd,v=n.onDrag,M=n.onPress,S=n.onRelease,b=n.onRight,w=n.onLeft,g=n.onUp,y=n.onDown,P=n.onChangeX,A=n.onChangeY,I=n.onChange,N=n.onToggleX,V=n.onToggleY,L=n.onHover,B=n.onHoverEnd,q=n.onMove,O=n.ignoreCheck,Y=n.isNormalizer,k=n.onGestureStart,C=n.onGestureEnd,te=n.onWheel,ye=n.onEnable,Fe=n.onDisable,Z=n.onClick,fe=n.scrollSpeed,Me=n.capture,be=n.allowClicks,_e=n.lockAxis,Ne=n.onLockAxis;this.target=o=kn(o)||Ir,this.vars=n,d&&(d=mn.utils.toArray(d)),r=r||1e-9,s=s||0,_=_||1,fe=fe||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Gn.getComputedStyle(la).lineHeight)||22);var gt,Ae,He,Le,Oe,ut,at,K=this,Ze=0,Xt=0,St=n.passive||!u&&n.passive!==!1,nt=Xr(o,Fn),Ft=Xr(o,rn),Ht=nt(),F=Ft(),dt=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Ai[0]==="pointerdown",ot=fo(o),ze=o.ownerDocument||Lr,de=[0,0,0],ft=[0,0,0],Ie=0,Be=function(){return Ie=uo()},R=function(me,se){return(K.event=me)&&d&&sb(me.target,d)||se&&dt&&me.pointerType!=="touch"||O&&O(me,se)},E=function(){K._vx.reset(),K._vy.reset(),Ae.pause(),h&&h(K)},H=function(){var me=K.deltaX=Gp(de),se=K.deltaY=Gp(ft),ne=Math.abs(me)>=r,xe=Math.abs(se)>=r;I&&(ne||xe)&&I(K,me,se,de,ft),ne&&(b&&K.deltaX>0&&b(K),w&&K.deltaX<0&&w(K),P&&P(K),N&&K.deltaX<0!=Ze<0&&N(K),Ze=K.deltaX,de[0]=de[1]=de[2]=0),xe&&(y&&K.deltaY>0&&y(K),g&&K.deltaY<0&&g(K),A&&A(K),V&&K.deltaY<0!=Xt<0&&V(K),Xt=K.deltaY,ft[0]=ft[1]=ft[2]=0),(Le||He)&&(q&&q(K),He&&(p&&He===1&&p(K),v&&v(K),He=0),Le=!1),ut&&!(ut=!1)&&Ne&&Ne(K),Oe&&(te(K),Oe=!1),gt=0},ae=function(me,se,ne){de[ne]+=me,ft[ne]+=se,K._vx.update(me),K._vy.update(se),c?gt||(gt=requestAnimationFrame(H)):H()},re=function(me,se){_e&&!at&&(K.axis=at=Math.abs(me)>Math.abs(se)?"x":"y",ut=!0),at!=="y"&&(de[2]+=me,K._vx.update(me,!0)),at!=="x"&&(ft[2]+=se,K._vy.update(se,!0)),c?gt||(gt=requestAnimationFrame(H)):H()},ue=function(me){if(!R(me,1)){me=Ha(me,u);var se=me.clientX,ne=me.clientY,xe=se-K.x,ie=ne-K.y,Te=K.isDragging;K.x=se,K.y=ne,(Te||(xe||ie)&&(Math.abs(K.startX-se)>=s||Math.abs(K.startY-ne)>=s))&&(He||(He=Te?2:1),Te||(K.isDragging=!0),re(xe,ie))}},ge=K.onPress=function(oe){R(oe,1)||oe&&oe.button||(K.axis=at=null,Ae.pause(),K.isPressed=!0,oe=Ha(oe),Ze=Xt=0,K.startX=K.x=oe.clientX,K.startY=K.y=oe.clientY,K._vx.reset(),K._vy.reset(),Ln(Y?o:ze,Ai[1],ue,St,!0),K.deltaX=K.deltaY=0,M&&M(K))},G=K.onRelease=function(oe){if(!R(oe,1)){Dn(Y?o:ze,Ai[1],ue,!0);var me=!isNaN(K.y-K.startY),se=K.isDragging,ne=se&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),xe=Ha(oe);!ne&&me&&(K._vx.reset(),K._vy.reset(),u&&be&&mn.delayedCall(.08,function(){if(uo()-Ie>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if(ze.createEvent){var ie=ze.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,Gn,1,xe.screenX,xe.screenY,xe.clientX,xe.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ie)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,h&&se&&!Y&&Ae.restart(!0),He&&H(),m&&se&&m(K),S&&S(K,ne)}},ee=function(me){return me.touches&&me.touches.length>1&&(K.isGesturing=!0)&&k(me,K.isDragging)},ce=function(){return(K.isGesturing=!1)||C(K)},D=function(me){if(!R(me)){var se=nt(),ne=Ft();ae((se-Ht)*fe,(ne-F)*fe,1),Ht=se,F=ne,h&&Ae.restart(!0)}},Q=function(me){if(!R(me)){me=Ha(me,u),te&&(Oe=!0);var se=(me.deltaMode===1?l:me.deltaMode===2?Gn.innerHeight:1)*_;ae(me.deltaX*se,me.deltaY*se,0),h&&!Y&&Ae.restart(!0)}},J=function(me){if(!R(me)){var se=me.clientX,ne=me.clientY,xe=se-K.x,ie=ne-K.y;K.x=se,K.y=ne,Le=!0,h&&Ae.restart(!0),(xe||ie)&&re(xe,ie)}},he=function(me){K.event=me,L(K)},le=function(me){K.event=me,B(K)},pe=function(me){return R(me)||Ha(me,u)&&Z(K)};Ae=K._dc=mn.delayedCall(f||.25,E).pause(),K.deltaX=K.deltaY=0,K._vx=Uf(0,50,!0),K._vy=Uf(0,50,!0),K.scrollX=nt,K.scrollY=Ft,K.isDragging=K.isGesturing=K.isPressed=!1,B0(this),K.enable=function(oe){return K.isEnabled||(Ln(ot?ze:o,"scroll",Nf),a.indexOf("scroll")>=0&&Ln(ot?ze:o,"scroll",D,St,Me),a.indexOf("wheel")>=0&&Ln(o,"wheel",Q,St,Me),(a.indexOf("touch")>=0&&O0||a.indexOf("pointer")>=0)&&(Ln(o,Ai[0],ge,St,Me),Ln(ze,Ai[2],G),Ln(ze,Ai[3],G),be&&Ln(o,"click",Be,!0,!0),Z&&Ln(o,"click",pe),k&&Ln(ze,"gesturestart",ee),C&&Ln(ze,"gestureend",ce),L&&Ln(o,as+"enter",he),B&&Ln(o,as+"leave",le),q&&Ln(o,as+"move",J)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Le=He=!1,K._vx.reset(),K._vy.reset(),Ht=nt(),F=Ft(),oe&&oe.type&&ge(oe),ye&&ye(K)),K},K.disable=function(){K.isEnabled&&(ra.filter(function(oe){return oe!==K&&fo(oe.target)}).length||Dn(ot?ze:o,"scroll",Nf),K.isPressed&&(K._vx.reset(),K._vy.reset(),Dn(Y?o:ze,Ai[1],ue,!0)),Dn(ot?ze:o,"scroll",D,Me),Dn(o,"wheel",Q,Me),Dn(o,Ai[0],ge,Me),Dn(ze,Ai[2],G),Dn(ze,Ai[3],G),Dn(o,"click",Be,!0),Dn(o,"click",pe),Dn(ze,"gesturestart",ee),Dn(ze,"gestureend",ce),Dn(o,as+"enter",he),Dn(o,as+"leave",le),Dn(o,as+"move",J),K.isEnabled=K.isPressed=K.isDragging=!1,Fe&&Fe(K))},K.kill=K.revert=function(){K.disable();var oe=ra.indexOf(K);oe>=0&&ra.splice(oe,1),ur===K&&(ur=0)},ra.push(K),Y&&fo(o)&&(ur=K),K.enable(x)},ib(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();Vt.version="3.15.1";Vt.create=function(i){return new Vt(i)};Vt.register=G0;Vt.getAll=function(){return ra.slice()};Vt.getById=function(i){return ra.filter(function(e){return e.vars.id===i})[0]};z0()&&mn.registerPlugin(Vt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Re,js,$e,xt,ri,_t,Mh,yc,Do,ho,Ja,sl,En,Kc,Of,Un,Vp,Wp,ea,V0,mu,W0,Nn,Ff,X0,q0,wr,Bf,yh,ua,Eh,zr,zf,_u,al=1,bn=Date.now,gu=bn(),yi=0,Qa=0,Xp=function(e,t,n){var r=ni(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},qp=function(e,t){return t&&(!ni(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},ab=function i(){return Qa&&requestAnimationFrame(i)},Yp=function(){return Kc=1},$p=function(){return Kc=0},zi=function(e){return e},ja=function(e){return Math.round(e*1e5)/1e5||0},Y0=function(){return typeof window<"u"},$0=function(){return Re||Y0()&&(Re=window.gsap)&&Re.registerPlugin&&Re},As=function(e){return!!~Mh.indexOf(e)},K0=function(e){return(e==="Height"?Eh:$e["inner"+e])||ri["client"+e]||_t["client"+e]},Z0=function(e){return Br(e,"getBoundingClientRect")||(As(e)?function(){return Ql.width=$e.innerWidth,Ql.height=Eh,Ql}:function(){return lr(e)})},ob=function(e,t,n){var r=n.d,s=n.d2,a=n.a;return(a=Br(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?K0(s):e["client"+s])||0}},lb=function(e,t){return!t||~$i.indexOf(e)?Z0(e):function(){return Ql}},Wi=function(e,t){var n=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=Br(e,n))?a()-Z0(e)()[s]:As(e)?(ri[n]||_t[n])-K0(r):e[n]-e["offset"+r])},ol=function(e,t){for(var n=0;n<ea.length;n+=3)(!t||~t.indexOf(ea[n+1]))&&e(ea[n],ea[n+1],ea[n+2])},ni=function(e){return typeof e=="string"},An=function(e){return typeof e=="function"},eo=function(e){return typeof e=="number"},os=function(e){return typeof e=="object"},Ga=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Bs=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},zs=Math.abs,J0="left",Q0="top",bh="right",Th="bottom",Ms="width",ys="height",po="Right",mo="Left",_o="Top",go="Bottom",Zt="padding",gi="margin",Ma="Width",wh="Height",nn="px",xi=function(e){return $e.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},cb=function(e){var t=xi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Kp=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},lr=function(e,t){var n=t&&xi(e)[Of]!=="matrix(1, 0, 0, 1, 0, 0)"&&Re.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Ec=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},j0=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},ub=function(e){return function(t){return Re.utils.snap(j0(e),t)}},Ah=function(e){var t=Re.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<n.length;o++)if(n[o]>=r)return n[o];return n[o-1]}else for(o=n.length,r+=a;o--;)if(n[o]<=r)return n[o];return n[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},fb=function(e){return function(t,n){return Ah(j0(e))(t,n.direction)}},ll=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},un=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},cn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},cl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Zp={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ul={toggleActions:"play",anticipatePin:0},bc={top:0,left:0,center:.5,bottom:1,right:1},$l=function(e,t){if(ni(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in bc?bc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},fl=function(e,t,n,r,s,a,o,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,_=xt.createElement("div"),x=As(n)||Br(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=x?_t:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,M=v?c:u,S="border-color:"+M+";font-size:"+h+";color:"+M+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(S+=(r===rn?bh:Th)+":"+(a+parseFloat(f))+"px;"),o&&(S+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=v,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=S,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+r.op.d2],Kl(_,0,r,v),_},Kl=function(e,t,n,r){var s={display:"block"},a=n[r?"os2":"p2"],o=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+a+Ma]=1,s["border"+o+Ma]=0,s[n.p]=t+"px",Re.set(e,s)},Ye=[],kf={},Lo,Jp=function(){return bn()-yi>34&&(Lo||(Lo=requestAnimationFrame(dr)))},ks=function(){(!Nn||!Nn.isPressed||Nn.startX>_t.clientWidth)&&(Ke.cache++,Nn?Lo||(Lo=requestAnimationFrame(dr)):dr(),yi||Cs("scrollStart"),yi=bn())},xu=function(){q0=$e.innerWidth,X0=$e.innerHeight},to=function(e){Ke.cache++,(e===!0||!En&&!W0&&!xt.fullscreenElement&&!xt.webkitFullscreenElement&&(!Ff||q0!==$e.innerWidth||Math.abs($e.innerHeight-X0)>$e.innerHeight*.25))&&yc.restart(!0)},Rs={},db=[],ex=function i(){return cn(Qe,"scrollEnd",i)||fs(!0)},Cs=function(e){return Rs[e]&&Rs[e].map(function(t){return t()})||db},ti=[],tx=function(e){for(var t=0;t<ti.length;t+=5)(!e||ti[t+4]&&ti[t+4].query===e)&&(ti[t].style.cssText=ti[t+1],ti[t].getBBox&&ti[t].setAttribute("transform",ti[t+2]||""),ti[t+3].uncache=1)},nx=function(){Ke.cache++,Ke.forEach(function(e){return An(e)&&(e.rec=e())})},Rh=function(e,t){var n;for(Un=0;Un<Ye.length;Un++)n=Ye[Un],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));zr=!0,t&&tx(t),t||Cs("revert")},ix=function(e,t){Ke.cache++,(t||!On)&&Ke.forEach(function(n){return An(n)&&n.cacheID++&&(n.rec=0)}),ni(e)&&(yh=e,$e.history.scrollRestoration!==e&&($e.history.scrollRestoration=e))},On,Es=0,Qp,hb=function(){if(Qp!==Es){var e=Qp=Es;requestAnimationFrame(function(){return e===Es&&fs(!0)})}},rx=function(){_t.appendChild(ua),Eh=!Nn&&ua.offsetHeight||$e.innerHeight,_t.removeChild(ua)},jp=function(e){return Do(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},fs=function(e,t){if(ri=xt.documentElement,_t=xt.body,Mh=[$e,xt,ri,_t],yi&&!e&&!zr){un(Qe,"scrollEnd",ex);return}rx(),On=Qe.isRefreshing=!0,zr||nx();var n=Cs("refreshInit");V0&&Qe.sort(),t||Rh(),Ke.forEach(function(r){An(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),Ye.slice(0).forEach(function(r){return r.refresh()}),zr=!1,Ye.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),zf=1,jp(!0),Ye.forEach(function(r){var s=Wi(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),jp(!1),zf=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),Ke.forEach(function(r){An(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),ix(yh,1),yc.pause(),Es++,On=2,dr(2),Ye.forEach(function(r){return An(r.vars.onRefresh)&&r.vars.onRefresh(r)}),On=Qe.isRefreshing=!1,Cs("refresh")},Hf=0,Zl=1,xo,dr=function(e){if(e===2||!On&&!zr){Qe.isUpdating=!0,xo&&xo.update(0);var t=Ye.length,n=bn(),r=n-gu>=50,s=t&&Ye[0].scroll();if(Zl=Hf>s?-1:1,On||(Hf=s),r&&(yi&&!Kc&&n-yi>200&&(yi=0,Cs("scrollEnd")),Ja=gu,gu=n),Zl<0){for(Un=t;Un-- >0;)Ye[Un]&&Ye[Un].update(0,r);Zl=1}else for(Un=0;Un<t;Un++)Ye[Un]&&Ye[Un].update(0,r);Qe.isUpdating=!1}Lo=0},Gf=[J0,Q0,Th,bh,gi+go,gi+po,gi+_o,gi+mo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Jl=Gf.concat([Ms,ys,"boxSizing","max"+Ma,"max"+wh,"position",gi,Zt,Zt+_o,Zt+po,Zt+go,Zt+mo]),pb=function(e,t,n){fa(n);var r=e._gsap;if(r.spacerIsNative)fa(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},vu=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Gf.length,a=t.style,o=e.style,l;s--;)l=Gf[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Th]=o[bh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Ms]=Ec(e,Fn)+nn,a[ys]=Ec(e,rn)+nn,a[Zt]=o[gi]=o[Q0]=o[J0]="0",fa(r),o[Ms]=o["max"+Ma]=n[Ms],o[ys]=o["max"+wh]=n[ys],o[Zt]=n[Zt],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},mb=/([A-Z])/g,fa=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,a;for((e.t._gsap||Re.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(mb,"-$1").toLowerCase())}},dl=function(e){for(var t=Jl.length,n=e.style,r=[],s=0;s<t;s++)r.push(Jl[s],n[Jl[s]]);return r.t=e,r},_b=function(e,t,n){for(var r=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},Ql={left:0,top:0},em=function(e,t,n,r,s,a,o,l,c,u,h,f,d,_){An(e)&&(e=e(l)),ni(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?$l("0"+e.substr(3),n):0));var x=d?d.time():0,p,m,v;if(d&&d.seek(0),isNaN(e)||(e=+e),eo(e))d&&(e=Re.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),o&&Kl(o,n,r,!0);else{An(t)&&(t=t(l));var M=(e||"0").split(" "),S,b,w,g;v=kn(t,l)||_t,S=lr(v)||{},(!S||!S.left&&!S.top)&&xi(v).display==="none"&&(g=v.style.display,v.style.display="block",S=lr(v),g?v.style.display=g:v.style.removeProperty("display")),b=$l(M[0],S[r.d]),w=$l(M[1]||"0",n),e=S[r.p]-c[r.p]-u+b+s-w,o&&Kl(o,w,r,n-w<20||o._isStart&&w>20),n-=n-w}if(_&&(l[_]=e||-.001,e<0&&(e=0)),a){var y=e+n,P=a._isStart;p="scroll"+r.d2,Kl(a,y,r,P&&y>20||!P&&(h?Math.max(_t[p],ri[p]):a.parentNode[p])<=y+1),h&&(c=lr(o),h&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+nn))}return d&&v&&(p=lr(v),d.seek(f),m=lr(v),d._caScrollDist=p[r.p]-m[r.p],e=e/d._caScrollDist*f),d&&d.seek(x),d?e:Math.round(e)},gb=/(webkit|moz|length|cssText|inset)/i,tm=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===_t){e._stOrig=s.cssText,o=xi(e);for(a in o)!+a&&!gb.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=r}else s.cssText=e._stOrig;Re.core.getCache(e).uncache=1,t.appendChild(e)}},sx=function(e,t,n){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=r,r=Math.round(a),r}},hl=function(e,t,n){var r={};r[t.p]="+="+n,Re.set(e,r)},nm=function(e,t){var n=Xr(e,t),r="_scroll"+t.p2,s=function a(o,l,c,u,h){var f=a.tween,d=l.onComplete,_={};c=c||n();var x=sx(n,c,function(){f.kill(),a.tween=0});return h=u&&h||0,u=u||o-c,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=_,_[r]=function(){return x(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){Ke.cache++,a.tween&&dr()},l.onComplete=function(){a.tween=0,d&&d.call(f)},f=a.tween=Re.to(e,l),f};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},un(e,"wheel",n.wheelHandler),Qe.isTouch&&un(e,"touchmove",n.wheelHandler),s},Qe=function(){function i(t,n){js||i.register(Re)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Bf(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Qa){this.update=this.refresh=this.kill=zi;return}n=Kp(ni(n)||eo(n)||n.nodeType?{trigger:n}:n,ul);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,_=s.pinSpacing,x=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,v=s.onSnapComplete,M=s.once,S=s.snap,b=s.pinReparent,w=s.pinSpacer,g=s.containerAnimation,y=s.fastScrollEnd,P=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Fn:rn,I=!h&&h!==0,N=kn(n.scroller||$e),V=Re.core.getCache(N),L=As(N),B=("pinType"in n?n.pinType:Br(N,"pinType")||L&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=I&&n.toggleActions.split(" "),Y="markers"in n?n.markers:ul.markers,k=L?0:parseFloat(xi(N)["border"+A.p2+Ma])||0,C=this,te=n.onRefreshInit&&function(){return n.onRefreshInit(C)},ye=ob(N,L,A),Fe=lb(N,L),Z=0,fe=0,Me=0,be=Xr(N,A),_e,Ne,gt,Ae,He,Le,Oe,ut,at,K,Ze,Xt,St,nt,Ft,Ht,F,dt,ot,ze,de,ft,Ie,Be,R,E,H,ae,re,ue,ge,G,ee,ce,D,Q,J,he,le;if(C._startClamp=C._endClamp=!1,C._dir=A,p*=45,C.scroller=N,C.scroll=g?g.time.bind(g):be,Ae=be(),zr&&be.rec==null&&(be.rec=Ae),C.vars=n,r=r||n.animation,"refreshPriority"in n&&(V0=1,n.refreshPriority===-9999&&(xo=C)),V.tweenScroll=V.tweenScroll||{top:nm(N,rn),left:nm(N,Fn)},C.tweenTo=_e=V.tweenScroll[A.p],C.scrubDuration=function(ne){ee=eo(ne)&&ne,ee?G?G.duration(ne):G=Re.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ee,paused:!0,onComplete:function(){return m&&m(C)}}):(G&&G.progress(1).kill(),G=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(h),ue=0,l||(l=r.vars.id)),S&&((!os(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in _t.style&&Re.set(L?[_t,ri]:N,{scrollBehavior:"auto"}),Ke.forEach(function(ne){return An(ne)&&ne.target===(L?xt.scrollingElement||ri:N)&&(ne.smooth=!1)}),gt=An(S.snapTo)?S.snapTo:S.snapTo==="labels"?ub(r):S.snapTo==="labelsDirectional"?fb(r):S.directional!==!1?function(ne,xe){return Ah(S.snapTo)(ne,bn()-fe<500?0:xe.direction)}:Re.utils.snap(S.snapTo),ce=S.duration||{min:.1,max:2},ce=os(ce)?ho(ce.min,ce.max):ho(ce,ce),D=Re.delayedCall(S.delay||ee/2||.1,function(){var ne=be(),xe=bn()-fe<500,ie=_e.tween;if((xe||Math.abs(C.getVelocity())<10)&&!ie&&!Kc&&Z!==ne){var Te=(ne-Le)/nt,Je=r&&!I?r.totalProgress():Te,Ve=xe?0:(Je-ge)/(bn()-Ja)*1e3||0,At=Re.utils.clamp(-Te,1-Te,zs(Ve/2)*Ve/.185),qt=Te+(S.inertia===!1?0:At),Rt,Mt,mt=S,jt=mt.onStart,yt=mt.onInterrupt,xn=mt.onComplete;if(Rt=gt(qt,C),eo(Rt)||(Rt=qt),Mt=Math.max(0,Math.round(Le+Rt*nt)),ne<=Oe&&ne>=Le&&Mt!==ne){if(ie&&!ie._initted&&ie.data<=zs(Mt-ne))return;S.inertia===!1&&(At=Rt-Te),_e(Mt,{duration:ce(zs(Math.max(zs(qt-Je),zs(Rt-Je))*.185/Ve/.05||0)),ease:S.ease||"power3",data:zs(Mt-ne),onInterrupt:function(){return D.restart(!0)&&yt&&Bs(C,yt)},onComplete:function(){C.update(),Z=be(),r&&!I&&(G?G.resetTo("totalProgress",Rt,r._tTime/r._tDur):r.progress(Rt)),ue=ge=r&&!I?r.totalProgress():C.progress,v&&v(C),xn&&Bs(C,xn)}},ne,At*nt,Mt-ne-At*nt),jt&&Bs(C,jt,_e.tween)}}else C.isActive&&Z!==ne&&D.restart(!0)}).pause()),l&&(kf[l]=C),f=C.trigger=kn(f||d!==!0&&d),le=f&&f._gsap&&f._gsap.stRevert,le&&(le=le(C)),d=d===!0?f:kn(d),ni(o)&&(o={targets:f,className:o}),d&&(_===!1||_===gi||(_=!_&&d.parentNode&&d.parentNode.style&&xi(d.parentNode).display==="flex"?!1:Zt),C.pin=d,Ne=Re.core.getCache(d),Ne.spacer?Ft=Ne.pinState:(w&&(w=kn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ne.spacerIsNative=!!w,w&&(Ne.spacerState=dl(w))),Ne.spacer=dt=w||xt.createElement("div"),dt.classList.add("pin-spacer"),l&&dt.classList.add("pin-spacer-"+l),Ne.pinState=Ft=dl(d)),n.force3D!==!1&&Re.set(d,{force3D:!0}),C.spacer=dt=Ne.spacer,re=xi(d),Be=re[_+A.os2],ze=Re.getProperty(d),de=Re.quickSetter(d,A.a,nn),vu(d,dt,re),F=dl(d)),Y){Xt=os(Y)?Kp(Y,Zp):Zp,K=fl("scroller-start",l,N,A,Xt,0),Ze=fl("scroller-end",l,N,A,Xt,0,K),ot=K["offset"+A.op.d2];var pe=kn(Br(N,"content")||N);ut=this.markerStart=fl("start",l,pe,A,Xt,ot,0,g),at=this.markerEnd=fl("end",l,pe,A,Xt,ot,0,g),g&&(he=Re.quickSetter([ut,at],A.a,nn)),!B&&!($i.length&&Br(N,"fixedMarkers")===!0)&&(cb(L?_t:N),Re.set([K,Ze],{force3D:!0}),E=Re.quickSetter(K,A.a,nn),ae=Re.quickSetter(Ze,A.a,nn))}if(g){var oe=g.vars.onUpdate,me=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){C.update(0,0,1),oe&&oe.apply(g,me||[])})}if(C.previous=function(){return Ye[Ye.indexOf(C)-1]},C.next=function(){return Ye[Ye.indexOf(C)+1]},C.revert=function(ne,xe){if(!xe)return C.kill(!0);var ie=ne!==!1||!C.enabled,Te=En;ie!==C.isReverted&&(ie&&(Q=Math.max(be(),C.scroll.rec||0),Me=C.progress,J=r&&r.progress()),ut&&[ut,at,K,Ze].forEach(function(Je){return Je.style.display=ie?"none":"block"}),ie&&(En=C,C.update(ie)),d&&(!b||!C.isActive)&&(ie?pb(d,dt,Ft):vu(d,dt,xi(d),R)),ie||C.update(ie),En=Te,C.isReverted=ie)},C.refresh=function(ne,xe,ie,Te){if(!((En||!C.enabled)&&!xe)){if(d&&ne&&yi){un(i,"scrollEnd",ex);return}!On&&te&&te(C),En=C,_e.tween&&!ie&&(_e.tween.kill(),_e.tween=0),G&&G.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(z){return z.vars.immediateRender&&z.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var Je=ye(),Ve=Fe(),At=g?g.duration():Wi(N,A),qt=nt<=.01||!nt,Rt=0,Mt=Te||0,mt=os(ie)?ie.end:n.end,jt=n.endTrigger||f,yt=os(ie)?ie.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),xn=C.pinnedContainer=n.pinnedContainer&&kn(n.pinnedContainer,C),Jn=f&&Math.max(0,Ye.indexOf(C))||0,Bt=Jn,Yt,en,Qn,Os,tn,zt,hi,Ua,Ko,xr,T,U,$;for(Y&&os(ie)&&(U=Re.getProperty(K,A.p),$=Re.getProperty(Ze,A.p));Bt-- >0;)zt=Ye[Bt],zt.end||zt.refresh(0,1)||(En=C),hi=zt.pin,hi&&(hi===f||hi===d||hi===xn)&&!zt.isReverted&&(xr||(xr=[]),xr.unshift(zt),zt.revert(!0,!0)),zt!==Ye[Bt]&&(Jn--,Bt--);for(An(yt)&&(yt=yt(C)),yt=Xp(yt,"start",C),Le=em(yt,f,Je,A,be(),ut,K,C,Ve,k,B,At,g,C._startClamp&&"_startClamp")||(d?-.001:0),An(mt)&&(mt=mt(C)),ni(mt)&&!mt.indexOf("+=")&&(~mt.indexOf(" ")?mt=(ni(yt)?yt.split(" ")[0]:"")+mt:(Rt=$l(mt.substr(2),Je),mt=ni(yt)?yt:(g?Re.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,Le):Le)+Rt,jt=f)),mt=Xp(mt,"end",C),Oe=Math.max(Le,em(mt||(jt?"100% 0":At),jt,Je,A,be()+Rt,at,Ze,C,Ve,k,B,At,g,C._endClamp&&"_endClamp"))||-.001,Rt=0,Bt=Jn;Bt--;)zt=Ye[Bt]||{},hi=zt.pin,hi&&zt.start-zt._pinPush<=Le&&!g&&zt.end>0&&(Yt=zt.end-(C._startClamp?Math.max(0,zt.start):zt.start),(hi===f&&zt.start-zt._pinPush<Le||hi===xn)&&isNaN(yt)&&(Rt+=Yt*(1-zt.progress)),hi===d&&(Mt+=Yt));if(Le+=Rt,Oe+=Rt,C._startClamp&&(C._startClamp+=Rt),C._endClamp&&!On&&(C._endClamp=Oe||-.001,Oe=Math.min(Oe,Wi(N,A))),nt=Oe-Le||(Le-=.01)&&.001,qt&&(Me=Re.utils.clamp(0,1,Re.utils.normalize(Le,Oe,Q))),C._pinPush=Mt,ut&&Rt&&(Yt={},Yt[A.a]="+="+Rt,xn&&(Yt[A.p]="-="+be()),Re.set([ut,at],Yt)),d&&!(zf&&C.end>=Wi(N,A)))Yt=xi(d),Os=A===rn,Qn=be(),ft=parseFloat(ze(A.a))+Mt,!At&&Oe>1&&(T=(L?xt.scrollingElement||ri:N).style,T={style:T,value:T["overflow"+A.a.toUpperCase()]},L&&xi(_t)["overflow"+A.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+A.a.toUpperCase()]="scroll")),vu(d,dt,Yt),F=dl(d),en=lr(d,!0),Ua=B&&Xr(N,Os?Fn:rn)(),_?(R=[_+A.os2,nt+Mt+nn],R.t=dt,Bt=_===Zt?Ec(d,A)+nt+Mt:0,Bt&&(R.push(A.d,Bt+nn),dt.style.flexBasis!=="auto"&&(dt.style.flexBasis=Bt+nn)),fa(R),xn&&Ye.forEach(function(z){z.pin===xn&&z.vars.pinSpacing!==!1&&(z._subPinOffset=!0)}),B&&be(Q)):(Bt=Ec(d,A),Bt&&dt.style.flexBasis!=="auto"&&(dt.style.flexBasis=Bt+nn)),B&&(tn={top:en.top+(Os?Qn-Le:Ua)+nn,left:en.left+(Os?Ua:Qn-Le)+nn,boxSizing:"border-box",position:"fixed"},tn[Ms]=tn["max"+Ma]=Math.ceil(en.width)+nn,tn[ys]=tn["max"+wh]=Math.ceil(en.height)+nn,tn[gi]=tn[gi+_o]=tn[gi+po]=tn[gi+go]=tn[gi+mo]="0",tn[Zt]=Yt[Zt],tn[Zt+_o]=Yt[Zt+_o],tn[Zt+po]=Yt[Zt+po],tn[Zt+go]=Yt[Zt+go],tn[Zt+mo]=Yt[Zt+mo],Ht=_b(Ft,tn,b),On&&be(0)),r?(Ko=r._initted,mu(1),r.render(r.duration(),!0,!0),Ie=ze(A.a)-ft+nt+Mt,H=Math.abs(nt-Ie)>1,B&&H&&Ht.splice(Ht.length-2,2),r.render(0,!0,!0),Ko||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),mu(0)):Ie=nt,T&&(T.value?T.style["overflow"+A.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+A.a));else if(f&&be()&&!g)for(en=f.parentNode;en&&en!==_t;)en._pinOffset&&(Le-=en._pinOffset,Oe-=en._pinOffset),en=en.parentNode;xr&&xr.forEach(function(z){return z.revert(!1,!0)}),C.start=Le,C.end=Oe,Ae=He=On?Q:be(),!g&&!On&&!zr&&(Ae<Q&&be(Q),C.scroll.rec=0),C.revert(!1,!0),fe=bn(),D&&(Z=-1,D.restart(!0)),En=0,r&&I&&(r._initted||J)&&r.progress()!==J&&r.progress(J||0,!0).render(r.time(),!0,!0),(qt||Me!==C.progress||g||x||r&&!r._initted)&&(r&&!I&&(r._initted||Me||r.vars.immediateRender!==!1)&&r.totalProgress(g&&Le<-.001&&!Me?Re.utils.normalize(Le,Oe,0):Me,!0),C.progress=qt||(Ae-Le)/nt===Me?0:Me),d&&_&&(dt._pinOffset=Math.round(C.progress*Ie)),G&&G.invalidate(),isNaN(U)||(U-=Re.getProperty(K,A.p),$-=Re.getProperty(Ze,A.p),hl(K,A,U),hl(ut,A,U-(Te||0)),hl(Ze,A,$),hl(at,A,$-(Te||0))),qt&&!On&&C.update(),u&&!On&&!St&&(St=!0,u(C),St=!1)}},C.getVelocity=function(){return(be()-He)/(bn()-Ja)*1e3||0},C.endAnimation=function(){Ga(C.callbackAnimation),r&&(G?G.progress(1):r.paused()?I||Ga(r,C.direction<0,1):Ga(r,r.reversed()))},C.labelToScroll=function(ne){return r&&r.labels&&(Le||C.refresh()||Le)+r.labels[ne]/r.duration()*nt||0},C.getTrailing=function(ne){var xe=Ye.indexOf(C),ie=C.direction>0?Ye.slice(0,xe).reverse():Ye.slice(xe+1);return(ni(ne)?ie.filter(function(Te){return Te.vars.preventOverlaps===ne}):ie).filter(function(Te){return C.direction>0?Te.end<=Le:Te.start>=Oe})},C.update=function(ne,xe,ie){if(!(g&&!ie&&!ne)){var Te=On===!0?Q:C.scroll(),Je=ne?0:(Te-Le)/nt,Ve=Je<0?0:Je>1?1:Je||0,At=C.progress,qt,Rt,Mt,mt,jt,yt,xn,Jn;if(xe&&(He=Ae,Ae=g?be():Te,S&&(ge=ue,ue=r&&!I?r.totalProgress():Ve)),p&&d&&!En&&!al&&yi&&(!Ve&&Le<Te+(Te-He)/(bn()-Ja)*p?Ve=1e-4:Ve===1&&Oe>Te+(Te-He)/(bn()-Ja)*p&&(Ve=.9999)),Ve!==At&&C.enabled){if(qt=C.isActive=!!Ve&&Ve<1,Rt=!!At&&At<1,yt=qt!==Rt,jt=yt||!!Ve!=!!At,C.direction=Ve>At?1:-1,C.progress=Ve,jt&&!En&&(Mt=Ve&&!At?0:Ve===1?1:At===1?2:3,I&&(mt=!yt&&O[Mt+1]!=="none"&&O[Mt+1]||O[Mt],Jn=r&&(mt==="complete"||mt==="reset"||mt in r))),P&&(yt||Jn)&&(Jn||h||!r)&&(An(P)?P(C):C.getTrailing(P).forEach(function(Qn){return Qn.endAnimation()})),I||(G&&!En&&!al?(G._dp._time-G._start!==G._time&&G.render(G._dp._time-G._start),G.resetTo?G.resetTo("totalProgress",Ve,r._tTime/r._tDur):(G.vars.totalProgress=Ve,G.invalidate().restart())):r&&r.totalProgress(Ve,!!(En&&(fe||ne)))),d){if(ne&&_&&(dt.style[_+A.os2]=Be),!B)de(ja(ft+Ie*Ve));else if(jt){if(xn=!ne&&Ve>At&&Oe+1>Te&&Te+1>=Wi(N,A),b)if(!ne&&(qt||xn)){var Bt=lr(d,!0),Yt=Te-Le;tm(d,_t,Bt.top+(A===rn?Yt:0)+nn,Bt.left+(A===rn?0:Yt)+nn)}else tm(d,dt);fa(qt||xn?Ht:F),H&&Ve<1&&qt||de(ft+(Ve===1&&!xn?Ie:0))}}S&&!_e.tween&&!En&&!al&&D.restart(!0),o&&(yt||M&&Ve&&(Ve<1||!_u))&&Do(o.targets).forEach(function(Qn){return Qn.classList[qt||M?"add":"remove"](o.className)}),a&&!I&&!ne&&a(C),jt&&!En?(I&&(Jn&&(mt==="complete"?r.pause().totalProgress(1):mt==="reset"?r.restart(!0).pause():mt==="restart"?r.restart(!0):r[mt]()),a&&a(C)),(yt||!_u)&&(c&&yt&&Bs(C,c),q[Mt]&&Bs(C,q[Mt]),M&&(Ve===1?C.kill(!1,1):q[Mt]=0),yt||(Mt=Ve===1?1:3,q[Mt]&&Bs(C,q[Mt]))),y&&!qt&&Math.abs(C.getVelocity())>(eo(y)?y:2500)&&(Ga(C.callbackAnimation),G?G.progress(1):Ga(r,mt==="reverse"?1:!Ve,1))):I&&a&&!En&&a(C)}if(ae){var en=g?Te/g.duration()*(g._caScrollDist||0):Te;E(en+(K._isFlipped?1:0)),ae(en)}he&&he(-Te/g.duration()*(g._caScrollDist||0))}},C.enable=function(ne,xe){C.enabled||(C.enabled=!0,un(N,"resize",to),L||un(N,"scroll",ks),te&&un(i,"refreshInit",te),ne!==!1&&(C.progress=Me=0,Ae=He=Z=be()),xe!==!1&&C.refresh())},C.getTween=function(ne){return ne&&_e?_e.tween:G},C.setPositions=function(ne,xe,ie,Te){if(g){var Je=g.scrollTrigger,Ve=g.duration(),At=Je.end-Je.start;ne=Je.start+At*ne/Ve,xe=Je.start+At*xe/Ve}C.refresh(!1,!1,{start:qp(ne,ie&&!!C._startClamp),end:qp(xe,ie&&!!C._endClamp)},Te),C.update()},C.adjustPinSpacing=function(ne){if(R&&ne){var xe=R.indexOf(A.d)+1;R[xe]=parseFloat(R[xe])+ne+nn,R[1]=parseFloat(R[1])+ne+nn,fa(R)}},C.disable=function(ne,xe){if(ne!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,xe||G&&G.pause(),Q=0,Ne&&(Ne.uncache=1),te&&cn(i,"refreshInit",te),D&&(D.pause(),_e.tween&&_e.tween.kill()&&(_e.tween=0)),!L)){for(var ie=Ye.length;ie--;)if(Ye[ie].scroller===N&&Ye[ie]!==C)return;cn(N,"resize",to),L||cn(N,"scroll",ks)}},C.kill=function(ne,xe){C.disable(ne,xe),G&&!xe&&G.kill(),l&&delete kf[l];var ie=Ye.indexOf(C);ie>=0&&Ye.splice(ie,1),ie===Un&&Zl>0&&Un--,ie=0,Ye.forEach(function(Te){return Te.scroller===C.scroller&&(ie=1)}),ie||On||zr||(C.scroll.rec=0),r&&(r.scrollTrigger=null,ne&&r.revert({kill:!1}),xe||r.kill()),ut&&[ut,at,K,Ze].forEach(function(Te){return Te.parentNode&&Te.parentNode.removeChild(Te)}),xo===C&&(xo=0),d&&(Ne&&(Ne.uncache=1),ie=0,Ye.forEach(function(Te){return Te.pin===d&&ie++}),ie||(Ne.spacer=0)),n.onKill&&n.onKill(C)},Ye.push(C),C.enable(!1,!1),le&&le(C),r&&r.add&&!nt){var se=C.update;C.update=function(){C.update=se,Ke.cache++,Le||Oe||C.refresh()},Re.delayedCall(.01,C.update),nt=.01,Le=Oe=0}else C.refresh();d&&hb()},i.register=function(n){return js||(Re=n||$0(),Y0()&&window.document&&i.enable(),js=Qa),js},i.defaults=function(n){if(n)for(var r in n)ul[r]=n[r];return ul},i.disable=function(n,r){Qa=0,Ye.forEach(function(a){return a[r?"kill":"disable"](n)}),cn($e,"wheel",ks),cn(xt,"scroll",ks),clearInterval(sl),cn(xt,"touchcancel",zi),cn(_t,"touchstart",zi),ll(cn,xt,"pointerdown,touchstart,mousedown",Yp),ll(cn,xt,"pointerup,touchend,mouseup",$p),yc.kill(),ol(cn);for(var s=0;s<Ke.length;s+=3)cl(cn,Ke[s],Ke[s+1]),cl(cn,Ke[s],Ke[s+2])},i.enable=function(){if($e=window,xt=document,ri=xt.documentElement,_t=xt.body,Re){if(Do=Re.utils.toArray,ho=Re.utils.clamp,Bf=Re.core.context||zi,mu=Re.core.suppressOverwrites||zi,yh=$e.history.scrollRestoration||"auto",Hf=$e.pageYOffset||0,Re.core.globals("ScrollTrigger",i),_t){Qa=1,ua=document.createElement("div"),ua.style.height="100vh",ua.style.position="absolute",rx(),ab(),Vt.register(Re),i.isTouch=Vt.isTouch,wr=Vt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ff=Vt.isTouch===1,un($e,"wheel",ks),Mh=[$e,xt,ri,_t],Re.matchMedia?(i.matchMedia=function(u){var h=Re.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},Re.addEventListener("matchMediaInit",function(){nx(),Rh()}),Re.addEventListener("matchMediaRevert",function(){return tx()}),Re.addEventListener("matchMedia",function(){fs(0,1),Cs("matchMedia")}),Re.matchMedia().add("(orientation: portrait)",function(){return xu(),xu})):console.warn("Requires GSAP 3.11.0 or later"),xu(),un(xt,"scroll",ks);var n=_t.hasAttribute("style"),r=_t.style,s=r.borderTopStyle,a=Re.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=lr(_t),rn.m=Math.round(o.top+rn.sc())||0,Fn.m=Math.round(o.left+Fn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(_t.setAttribute("style",""),_t.removeAttribute("style")),sl=setInterval(Jp,250),Re.delayedCall(.5,function(){return al=0}),un(xt,"touchcancel",zi),un(_t,"touchstart",zi),ll(un,xt,"pointerdown,touchstart,mousedown",Yp),ll(un,xt,"pointerup,touchend,mouseup",$p),Of=Re.utils.checkPrefix("transform"),Jl.push(Of),js=bn(),yc=Re.delayedCall(.2,fs).pause(),ea=[xt,"visibilitychange",function(){var u=$e.innerWidth,h=$e.innerHeight;xt.hidden?(Vp=u,Wp=h):(Vp!==u||Wp!==h)&&to()},xt,"DOMContentLoaded",fs,$e,"load",fs,$e,"resize",to],ol(un),Ye.forEach(function(u){return u.enable(0,1)}),l=0;l<Ke.length;l+=3)cl(cn,Ke[l],Ke[l+1]),cl(cn,Ke[l],Ke[l+2])}else if(xt){var c=function u(){i.enable(),xt.removeEventListener("DOMContentLoaded",u)};xt.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(_u=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(sl)||(sl=r)&&setInterval(Jp,r),"ignoreMobileResize"in n&&(Ff=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ol(cn)||ol(un,n.autoRefreshEvents||"none"),W0=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=kn(n),a=Ke.indexOf(s),o=As(s);~a&&Ke.splice(a,o?6:2),r&&(o?$i.unshift($e,r,_t,r,ri,r):$i.unshift(s,r))},i.clearMatchMedia=function(n){Ye.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var a=(ni(n)?kn(n):n).getBoundingClientRect(),o=a[s?Ms:ys]*r||0;return s?a.right-o>0&&a.left+o<$e.innerWidth:a.bottom-o>0&&a.top+o<$e.innerHeight},i.positionInViewport=function(n,r,s){ni(n)&&(n=kn(n));var a=n.getBoundingClientRect(),o=a[s?Ms:ys],l=r==null?o/2:r in bc?bc[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/$e.innerWidth:(a.top+l)/$e.innerHeight},i.killAll=function(n){if(Ye.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Rs.killAll||[];Rs={},r.forEach(function(s){return s()})}},i}();Qe.version="3.15.1";Qe.saveStyles=function(i){return i?Do(i).forEach(function(e){if(e&&e.style){var t=ti.indexOf(e);t>=0&&ti.splice(t,5),ti.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Re.core.getCache(e),Bf())}}):ti};Qe.revert=function(i,e){return Rh(!i,e)};Qe.create=function(i,e){return new Qe(i,e)};Qe.refresh=function(i){return i?to(!0):(js||Qe.register())&&fs(!0)};Qe.update=function(i){return++Ke.cache&&dr(i===!0?2:0)};Qe.clearScrollMemory=ix;Qe.maxScroll=function(i,e){return Wi(i,e?Fn:rn)};Qe.getScrollFunc=function(i,e){return Xr(kn(i),e?Fn:rn)};Qe.getById=function(i){return kf[i]};Qe.getAll=function(){return Ye.filter(function(i){return i.vars.id!=="ScrollSmoother"})};Qe.isScrolling=function(){return!!yi};Qe.snapDirectional=Ah;Qe.addEventListener=function(i,e){var t=Rs[i]||(Rs[i]=[]);~t.indexOf(e)||t.push(e)};Qe.removeEventListener=function(i,e){var t=Rs[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Qe.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var h=[],f=[],d=Re.delayedCall(r,function(){u(h,f),h=[],f=[]}).pause();return function(_){h.length||d.restart(!0),h.push(_.trigger),f.push(_),s<=h.length&&d.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&An(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return An(s)&&(s=s(),un(Qe,"refresh",function(){return s=e.batchMax()})),Do(i).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(Qe.create(c))}),t};var im=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Su=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(Vt.isTouch?" pinch-zoom":""):"none",e===ri&&i(_t,t)},pl={auto:1,scroll:1},xb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Re.core.getCache(s),o=bn(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==_t&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(pl[(l=xi(s)).overflowY]||pl[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!As(s)&&(pl[(l=xi(s)).overflowY]||pl[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},ax=function(e,t,n,r){return Vt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&xb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&un(xt,Vt.eventTypes[0],sm,!1,!0)},onDisable:function(){return cn(xt,Vt.eventTypes[0],sm,!0)}})},vb=/(input|label|select|textarea)/i,rm,sm=function(e){var t=vb.test(e.target.tagName);(t||rm)&&(e._gsapAllow=!0,rm=t)},Sb=function(e){os(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=kn(e.target)||ri,u=Re.core.globals().ScrollSmoother,h=u&&u.get(),f=wr&&(e.content&&kn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=Xr(c,rn),_=Xr(c,Fn),x=1,p=(Vt.isTouch&&$e.visualViewport?$e.visualViewport.scale*$e.visualViewport.width:$e.outerWidth)/$e.innerWidth,m=0,v=An(r)?function(){return r(o)}:function(){return r||2.8},M,S,b=ax(c,e.type,!0,s),w=function(){return S=!1},g=zi,y=zi,P=function(){l=Wi(c,rn),y=ho(wr?1:0,l),n&&(g=ho(0,Wi(c,Fn))),M=Es},A=function(){f._gsap.y=ja(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var Y=ja(o.deltaY/2),k=y(d.v-Y);if(f&&k!==d.v+d.offset){d.offset=k-d.v;var C=ja((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",d.cacheID=Ke.cache,dr()}return!0}d.offset&&A(),S=!0},N,V,L,B,q=function(){P(),N.isActive()&&N.vars.scrollY>l&&(d()>l?N.progress(1)&&d(l):N.resetTo("scrollY",l))};return f&&Re.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return wr&&O.type==="touchmove"&&I()||x>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=x;x=ja(($e.visualViewport&&$e.visualViewport.scale||1)/p),N.pause(),O!==x&&Su(c,x>1.01?!0:n?!1:"x"),V=_(),L=d(),P(),M=Es},e.onRelease=e.onGestureStart=function(O,Y){if(d.offset&&A(),!Y)B.restart(!0);else{Ke.cache++;var k=v(),C,te;n&&(C=_(),te=C+k*.05*-O.velocityX/.227,k*=im(_,C,te,Wi(c,Fn)),N.vars.scrollX=g(te)),C=d(),te=C+k*.05*-O.velocityY/.227,k*=im(d,C,te,Wi(c,rn)),N.vars.scrollY=y(te),N.invalidate().duration(k).play(.01),(wr&&N.vars.scrollY>=l||C>=l-1)&&Re.to({},{onUpdate:q,duration:k})}a&&a(O)},e.onWheel=function(){N._ts&&N.pause(),bn()-m>1e3&&(M=0,m=bn())},e.onChange=function(O,Y,k,C,te){if(Es!==M&&P(),Y&&n&&_(g(C[2]===Y?V+(O.startX-O.x):_()+Y-C[1])),k){d.offset&&A();var ye=te[2]===k,Fe=ye?L+O.startY-O.y:d()+k-te[1],Z=y(Fe);ye&&Fe!==Z&&(L+=Z-Fe),d(Z)}(k||Y)&&dr()},e.onEnable=function(){Su(c,n?!1:"x"),Qe.addEventListener("refresh",q),un($e,"resize",q),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=_.smooth=!1),b.enable()},e.onDisable=function(){Su(c,!0),cn($e,"resize",q),Qe.removeEventListener("refresh",q),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new Vt(e),o.iOS=wr,wr&&!d()&&d(1),wr&&Re.ticker.add(zi),B=o._dc,N=Re.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:sx(d,d(),function(){return N.pause()})},onUpdate:dr,onComplete:B.vars.onComplete}),o};Qe.sort=function(i){if(An(i))return Ye.sort(i);var e=$e.pageYOffset||0;return Qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+$e.innerHeight}),Ye.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Qe.observe=function(i){return new Vt(i)};Qe.normalizeScroll=function(i){if(typeof i>"u")return Nn;if(i===!0&&Nn)return Nn.enable();if(i===!1){Nn&&Nn.kill(),Nn=i;return}var e=i instanceof Vt?i:Sb(i);return Nn&&Nn.target===e.target&&Nn.kill(),As(e.target)&&(Nn=e),e};Qe.core={_getVelocityProp:Uf,_inputObserver:ax,_scrollers:Ke,_proxies:$i,bridge:{ss:function(){yi||Cs("scrollStart"),yi=bn()},ref:function(){return En}}};$0()&&Re.registerPlugin(Qe);Gi.registerPlugin(Qe);function am(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function om(i,e){const t=i||[],n=t.some(o=>o.color_id!==null&&o.color_id!==void 0),r=t.filter(o=>e?o.color_id===e:!n||o.color_id===null),s=new Set,a=[];return r.forEach(o=>{o.size_id&&!s.has(o.size_id)&&(s.add(o.size_id),a.push({id:o.size_id,name:o.size_name||"مقاس",stock_quantity:Number(o.stock_quantity||0),variant_id:o.id}))}),a}function lm(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(o=>o.color_id!==null&&o.color_id!==void 0),s=n.filter(o=>e?o.color_id===e:!r||o.color_id===null),a=s.some(o=>o.size_id!==null&&o.size_id!==void 0);return s.find(o=>t?o.size_id===t:!a||o.size_id===null)||null}function ml(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function Mu(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function Mb(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,adding:!1,addUrl:e.addUrl,selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){!this.addUrl||this.adding||(this.adding=!0,Mu(this.addUrl,{quantity:1}).then(({ok:t,data:n})=>{var r,s;if(!t){(r=window.toastr)==null||r.error(n.message||"تعذر إضافة القطعة للسلة");return}(s=window.toastr)==null||s.success(n.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:n.cart_count??n.count}}))}).catch(()=>{var t;(t=window.toastr)==null||t.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1}))}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=ml(this.images,this.selectedColorId,this.defaultImage))},colors(){return am(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return om(this.variants,this.selectedColorId)},activeVariant(){return lm(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,a=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:a}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=ml(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,Mu(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:a,data:o})=>{var l,c;if(!a){(l=window.toastr)==null||l.error(o.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(o.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:o.cart_count??o.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var a;(a=window.toastr)==null||a.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const n=e.replace("__ID__",String(t));fetch(n,{headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok)throw new Error("Failed to load product");const s=await r.json();this.product=s;const a=Array.isArray(s.variants)?s.variants:[],o=a.find(l=>l.stock_quantity>0)||a[0];this.selectedColorId=o?o.color_id:null,this.selectedSizeId=o?o.size_id:null,this.activeImage=ml(s.images,this.selectedColorId,s.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return am((t=this.product)==null?void 0:t.variants)},sizesForColor(){var t;return om((t=this.product)==null?void 0:t.variants,this.selectedColorId)},activeVariant(){var t;return lm((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=ml((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(a=>a.id===this.selectedSizeId&&a.stock_quantity>0)){const a=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=a?a.id:null}},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,Mu(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,a;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(a=window.toastr)==null||a.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function yb(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&Gi.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{Gi.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const a=s.querySelectorAll("[data-fashion-card]");a.length>0&&Gi.from(a,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&Gi.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const a=s.parentElement;if(!a)return;const o=s.scrollWidth-a.clientWidth;if(o>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(o,s.scrollWidth*.35);Gi.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ch="187",Eb=0,cm=1,bb=2,jl=1,Tb=2,no=3,Ps=0,Kn=1,cr=2,da=0,vo=1,um=2,fm=3,dm=4,wb=5,ta=100,Ab=101,Rb=102,Cb=103,Pb=104,Db=200,Lb=201,Ib=202,Nb=203,ox=204,lx=205,Ub=206,Ob=207,Fb=208,Bb=209,zb=210,kb=211,Hb=212,Gb=213,Vb=214,Vf=0,Wf=1,Xf=2,Io=3,qf=4,Yf=5,$f=6,Kf=7,cx=0,Wb=1,Xb=2,hr=0,ux=1,fx=2,dx=3,hx=4,px=5,mx=6,_x=7,gx=300,ya=301,No=302,yu=303,Eu=304,Zf=1e3,fr=1001,Jf=1002,_n=1003,qb=1004,_l=1005,Vn=1006,bu=1007,Nr=1008,ai=1009,xx=1010,vx=1011,Uo=1012,Ph=1013,Ji=1014,Xi=1015,Qi=1016,Dh=1017,Lh=1018,Ea=1020,Sx=35902,Mx=35899,yx=1021,Ex=1022,qi=1023,qr=1026,Ur=1027,bx=1028,Ih=1029,Ds=1030,Nh=1031,Uh=1033,ec=33776,tc=33777,nc=33778,ic=33779,Qf=35840,jf=35841,ed=35842,td=35843,nd=36196,id=37492,rd=37496,sd=37488,ad=37489,Tc=37490,od=37491,ld=37808,cd=37809,ud=37810,fd=37811,dd=37812,hd=37813,pd=37814,md=37815,_d=37816,gd=37817,xd=37818,vd=37819,Sd=37820,Md=37821,yd=36492,Ed=36494,bd=36495,Td=36283,wd=36284,wc=36285,Ad=36286,Yb=3200,Rd=0,$b=1,Rr="",_i="srgb",Ac="srgb-linear",Rc="linear",vt="srgb",Tu=7680,Kb=519,Zb=512,Jb=513,Qb=514,Tx=515,jb=516,eT=517,wx=518,Ax=519,tT=35044,hm="300 es",Ci=2e3,Oo=2001;function nT(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iT(){const i=Cc("canvas");return i.style.display="block",i}const pm={};function mm(...i){const e="THREE."+i.shift();console.log(e,...i)}function Rx(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Rx(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Rx(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function rc(...i){const e=i.join(" ");e in pm||(pm[e]=!0,ke(...i))}function rT(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const sT={[Vf]:Vf,[Xf]:$f,[qf]:qf,[Io]:Yf,[Wf]:Wf,[$f]:Xf,[Kf]:Kf,[Yf]:Io};class Us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=Math.PI/180,Cd=180/Math.PI;function Wo(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function aT(i,e){return(i%e+e)%e}function Au(i,e,t){return(1-t)*i+t*e}function oT(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lT(i,e){if(e.constructor===Float32Array)return i;const t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cT(i,e){if(e.constructor===Float32Array)return i;const t=Oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Xh=class Xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xh.prototype.isVector2=!0;let je=Xh;class Ia{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[a+0],d=s[a+1],_=s[a+2],x=s[a+3];if(h!==x||l!==f||c!==d||u!==_){let p=l*f+c*d+u*_+h*x;p<0&&(f=-f,d=-d,_=-_,x=-x,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,o=Math.sin(o*v)/M,l=l*m+f*o,c=c*m+d*o,u=u*m+_*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+_*o,h=h*m+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[a],f=s[a+1],d=s[a+2],_=s[a+3];return e[t]=o*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-o*d,e[t+2]=c*_+u*d+o*f-l*h,e[t+3]=u*_-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),h=o(s/2),f=l(n/2),d=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(a-r)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qh=class qh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_m.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_m.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),h=2*(s*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qh.prototype.isVector3=!0;let W=qh;const Ru=new W,_m=new Ia,Yh=class Yh{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],x=r[0],p=r[3],m=r[6],v=r[1],M=r[4],S=r[7],b=r[2],w=r[5],g=r[8];return s[0]=a*x+o*v+l*b,s[3]=a*p+o*M+l*w,s[6]=a*m+o*S+l*g,s[1]=c*x+u*v+h*b,s[4]=c*p+u*M+h*w,s[7]=c*m+u*S+h*g,s[2]=f*x+d*v+_*b,s[5]=f*p+d*M+_*w,s[8]=f*m+d*S+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,d=c*s-a*l,_=t*h+n*f+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return rc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return rc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return rc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yh.prototype.isMatrix3=!0;let Ge=Yh;const Cu=new Ge,gm=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xm=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uT(){const i={enabled:!0,workingColorSpace:Ac,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===vt&&(r.r=pr(r.r),r.g=pr(r.g),r.b=pr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(r.r=ha(r.r),r.g=ha(r.g),r.b=ha(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?Rc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ac]:{primaries:e,whitePoint:n,transfer:Rc,toXYZ:gm,fromXYZ:xm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:gm,fromXYZ:xm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}const it=uT();function pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ha(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hs;class fT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=Cc("canvas")),Hs.width=e.width,Hs.height=e.height;const r=Hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Cc("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=pr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pr(t[n]/255)*255):t[n]=pr(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dT=0;class Fh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dT++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Pu(r[a].image)):s.push(Pu(r[a]))}else s=Pu(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Pu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fT.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let hT=0;const Du=new W;class zn extends Us{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,n=fr,r=fr,s=Vn,a=Nr,o=qi,l=ai,c=zn.DEFAULT_ANISOTROPY,u=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hT++}),this.uuid=Wo(),this.name="",this.source=new Fh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zf:e.x=e.x-Math.floor(e.x);break;case fr:e.x=e.x<0?0:1;break;case Jf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zf:e.y=e.y-Math.floor(e.y);break;case fr:e.y=e.y<0?0:1;break;case Jf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=gx;zn.DEFAULT_ANISOTROPY=1;const $h=class $h{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(d+1)/2,b=(m+1)/2,w=(u+f)/4,g=(h+x)/4,y=(_+p)/4;return M>S&&M>b?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=g/n):S>b?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=y/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=g/s,r=y/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-_)*(p-_)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;let Nt=$h;class pT extends Us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ki extends pT{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Cx extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mT extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Lc=class Lc{constructor(e,t,n,r,s,a,o,l,c,u,h,f,d,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,h,f,d,_,x,p)}set(e,t,n,r,s,a,o,l,c,u,h,f,d,_,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),a=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,d=a*h,_=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,_=c*u,x=c*h;t[0]=f+x*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-_,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,_=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,d=a*h,_=o*u,x=o*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=_*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-x*h}else if(e.order==="XZY"){const f=a*l,d=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_T,e,gT)}lookAt(e,t,n){const r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Mr.crossVectors(n,jn),Mr.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Mr.crossVectors(n,jn)),Mr.normalize(),gl.crossVectors(jn,Mr),r[0]=Mr.x,r[4]=gl.x,r[8]=jn.x,r[1]=Mr.y,r[5]=gl.y,r[9]=jn.y,r[2]=Mr.z,r[6]=gl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],S=n[11],b=n[15],w=r[0],g=r[4],y=r[8],P=r[12],A=r[1],I=r[5],N=r[9],V=r[13],L=r[2],B=r[6],q=r[10],O=r[14],Y=r[3],k=r[7],C=r[11],te=r[15];return s[0]=a*w+o*A+l*L+c*Y,s[4]=a*g+o*I+l*B+c*k,s[8]=a*y+o*N+l*q+c*C,s[12]=a*P+o*V+l*O+c*te,s[1]=u*w+h*A+f*L+d*Y,s[5]=u*g+h*I+f*B+d*k,s[9]=u*y+h*N+f*q+d*C,s[13]=u*P+h*V+f*O+d*te,s[2]=_*w+x*A+p*L+m*Y,s[6]=_*g+x*I+p*B+m*k,s[10]=_*y+x*N+p*q+m*C,s[14]=_*P+x*V+p*O+m*te,s[3]=v*w+M*A+S*L+b*Y,s[7]=v*g+M*I+S*B+b*k,s[11]=v*y+M*N+S*q+b*C,s[15]=v*P+M*V+S*O+b*te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],x=e[7],p=e[11],m=e[15],v=l*d-c*f,M=o*d-c*h,S=o*f-l*h,b=a*d-c*u,w=a*f-l*u,g=a*h-o*u;return t*(x*v-p*M+m*S)-n*(_*v-p*b+m*w)+r*(_*M-x*b+m*g)-s*(_*S-x*w+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,M=t*l-r*a,S=t*c-s*a,b=n*l-r*o,w=n*c-s*o,g=r*c-s*l,y=u*x-h*_,P=u*p-f*_,A=u*m-d*_,I=h*p-f*x,N=h*m-d*x,V=f*m-d*p,L=v*V-M*N+S*I+b*A-w*P+g*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(o*V-l*N+c*I)*B,e[1]=(r*N-n*V-s*I)*B,e[2]=(x*g-p*w+m*b)*B,e[3]=(f*w-h*g-d*b)*B,e[4]=(l*A-a*V-c*P)*B,e[5]=(t*V-r*A+s*P)*B,e[6]=(p*S-_*g-m*M)*B,e[7]=(u*g-f*S+d*M)*B,e[8]=(a*N-o*A+c*y)*B,e[9]=(n*A-t*N-s*y)*B,e[10]=(_*w-x*S+m*v)*B,e[11]=(h*S-u*w-d*v)*B,e[12]=(o*P-a*I-l*y)*B,e[13]=(t*I-n*P+r*y)*B,e[14]=(x*M-_*b-p*v)*B,e[15]=(u*b-h*M+f*v)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,d=s*u,_=s*h,x=a*u,p=a*h,m=o*h,v=l*c,M=l*u,S=l*h,b=n.x,w=n.y,g=n.z;return r[0]=(1-(x+m))*b,r[1]=(d+S)*b,r[2]=(_-M)*b,r[3]=0,r[4]=(d-S)*w,r[5]=(1-(f+m))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(_+M)*g,r[9]=(p-v)*g,r[10]=(1-(f+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Gs.set(r[0],r[1],r[2]).length();const o=Gs.set(r[4],r[5],r[6]).length(),l=Gs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),bi.copy(this);const c=1/a,u=1/o,h=1/l;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Ci,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===Ci)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Oo)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ci,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===Ci)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===Oo)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Lc.prototype.isMatrix4=!0;let Ot=Lc;const Gs=new W,bi=new Ot,_T=new W(0,0,0),gT=new W(1,1,1),Mr=new W,gl=new W,jn=new W,vm=new Ot,Sm=new Ia;class Yr{constructor(e=0,t=0,n=0,r=Yr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sm.setFromEuler(this),this.setFromQuaternion(Sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yr.DEFAULT_ORDER="XYZ";class Px{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xT=0;const Mm=new W,Vs=new Ia,tr=new Ot,xl=new W,Va=new W,vT=new W,ST=new Ia,ym=new W(1,0,0),Em=new W(0,1,0),bm=new W(0,0,1),Tm={type:"added"},MT={type:"removed"},Ws={type:"childadded",child:null},Lu={type:"childremoved",child:null};class Cn extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new W,t=new Yr,n=new Ia,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Ge}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Px,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(ym,e)}rotateY(e){return this.rotateOnAxis(Em,e)}rotateZ(e){return this.rotateOnAxis(bm,e)}translateOnAxis(e,t){return Mm.copy(e).applyQuaternion(this.quaternion),this.position.add(Mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ym,e)}translateY(e){return this.translateOnAxis(Em,e)}translateZ(e){return this.translateOnAxis(bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xl.copy(e):xl.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Va,xl,this.up):tr.lookAt(xl,Va,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(tr),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(MT),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,e,vT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,ST,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Cn.DEFAULT_UP=new W(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class io extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yT={type:"move"};class Iu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yT)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new io;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function Nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ct{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=aT(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Nu(a,s,e+1/3),this.g=Nu(a,s,e),this.b=Nu(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=_i){function n(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){const n=Dx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return it.workingToColorSpace(yn.copy(this),e),Math.round(rt(yn.r*255,0,255))*65536+Math.round(rt(yn.g*255,0,255))*256+Math.round(rt(yn.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(yn.copy(this),t);const n=yn.r,r=yn.g,s=yn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=_i){it.workingToColorSpace(yn.copy(this),e);const t=yn.r,n=yn.g,r=yn.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(vl);const n=Au(yr.h,vl.h,t),r=Au(yr.s,vl.s,t),s=Au(yr.l,vl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ct;ct.NAMES=Dx;class ET extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yr,this.environmentIntensity=1,this.environmentRotation=new Yr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new W,nr=new W,Uu=new W,ir=new W,Xs=new W,qs=new W,wm=new W,Ou=new W,Fu=new W,Bu=new W,zu=new Nt,ku=new Nt,Hu=new Nt;class Ri{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ti.subVectors(r,t),nr.subVectors(n,t),Uu.subVectors(e,t);const a=Ti.dot(Ti),o=Ti.dot(nr),l=Ti.dot(Uu),c=nr.dot(nr),u=nr.dot(Uu),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,_=(a*u-o*l)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(a,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return zu.setScalar(0),ku.setScalar(0),Hu.setScalar(0),zu.fromBufferAttribute(e,t),ku.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zu,s.x),a.addScaledVector(ku,s.y),a.addScaledVector(Hu,s.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),nr.subVectors(e,t),Ti.cross(nr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Ti.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Ri.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Xs.subVectors(r,n),qs.subVectors(s,n),Ou.subVectors(e,n);const l=Xs.dot(Ou),c=qs.dot(Ou);if(l<=0&&c<=0)return t.copy(n);Fu.subVectors(e,r);const u=Xs.dot(Fu),h=qs.dot(Fu);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Xs,a);Bu.subVectors(e,s);const d=Xs.dot(Bu),_=qs.dot(Bu);if(_>=0&&d<=_)return t.copy(s);const x=d*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(qs,o);const p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return wm.subVectors(s,r),o=(h-u)/(h-u+(d-_)),t.copy(r).addScaledVector(wm,o);const m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Xo{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(s,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wa),Ml.subVectors(this.max,Wa),Ys.subVectors(e.a,Wa),$s.subVectors(e.b,Wa),Ks.subVectors(e.c,Wa),Er.subVectors($s,Ys),br.subVectors(Ks,$s),es.subVectors(Ys,Ks);let t=[0,-Er.z,Er.y,0,-br.z,br.y,0,-es.z,es.y,Er.z,0,-Er.x,br.z,0,-br.x,es.z,0,-es.x,-Er.y,Er.x,0,-br.y,br.x,0,-es.y,es.x,0];return!Gu(t,Ys,$s,Ks,Ml)||(t=[1,0,0,0,1,0,0,0,1],!Gu(t,Ys,$s,Ks,Ml))?!1:(yl.crossVectors(Er,br),t=[yl.x,yl.y,yl.z],Gu(t,Ys,$s,Ks,Ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new W,new W,new W,new W,new W,new W,new W,new W],wi=new W,Sl=new Xo,Ys=new W,$s=new W,Ks=new W,Er=new W,br=new W,es=new W,Wa=new W,Ml=new W,yl=new W,ts=new W;function Gu(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){ts.fromArray(i,s);const o=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=n.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kt=new W,El=new je;let bT=0;class bs extends Us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tT,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lT(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):cT(e,this.array)}}class Lx extends bs{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ix extends bs{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class fn extends bs{constructor(e,t,n){super(new Float32Array(e),t,n)}}const TT=new Xo,Xa=new W,Vu=new W;class Bh{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):TT.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const t=Xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Vu)),this.expandByPoint(Xa.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let wT=0;const pi=new Ot,Wu=new Cn,Zs=new W,ei=new Xo,qa=new Xo,ln=new W;class ji extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nT(e)?Ix:Lx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ge().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bh);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(ei.min,qa.min),ei.expandByPoint(ln),ln.addVectors(ei.max,qa.max),ei.expandByPoint(ln)):(ei.expandByPoint(qa.min),ei.expandByPoint(qa.max))}ei.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(ln));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),ln.add(Zs)),r=Math.max(r,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bs(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new W,l[P]=new W;const u=new W,h=new W,f=new W,d=new je,_=new je,x=new je,p=new W,m=new W;function v(P,A,I){c[P]=c[A]=c[I]=1,u.fromBufferAttribute(n,P),h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),d.fromBufferAttribute(s,P),_.fromBufferAttribute(s,A),x.fromBufferAttribute(s,I),h.sub(u),f.sub(u),_.sub(d),x.sub(d);const N=1/(_.x*x.y-x.x*_.y);isFinite(N)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(N),m.copy(f).multiplyScalar(_.x).addScaledVector(h,-x.x).multiplyScalar(N),o[P].add(p),o[A].add(p),o[I].add(p),l[P].add(m),l[A].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,A=M.length;P<A;++P){const I=M[P],N=I.start,V=I.count;for(let L=N,B=N+V;L<B;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new W,b=new W,w=new W,g=new W;function y(P){w.fromBufferAttribute(r,P),g.copy(w);const A=o[P];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),b.crossVectors(g,A);const N=b.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,N)}for(let P=0,A=n.count;P<A;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bs(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[_++]=c[d++]}return new bs(f,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ji,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Xu=new W,AT=new W,RT=new Ge;class Ar{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Xu.subVectors(n,t).cross(AT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Xu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||RT.getNormalMatrix(e),r=this.coplanarPoint(Xu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let CT=0;class qo extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=vo,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ox,this.blendDst=lx,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tu,this.stencilZFail=Tu,this.stencilZPass=Tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ar().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const sr=new W,qu=new W,bl=new W,Tl=new W;class PT{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){qu.copy(e).add(t).multiplyScalar(.5),bl.copy(t).sub(e).normalize(),Tl.copy(this.origin).sub(qu);const s=e.distanceTo(t)*.5,a=-this.direction.dot(bl),o=Tl.dot(this.direction),l=-Tl.dot(bl),c=Tl.lengthSq(),u=Math.abs(1-a*a);let h,f,d,_;if(u>0)if(h=a*l-o,f=a*o-l,_=s*u,h>=0)if(f>=-_)if(f<=_){const x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(qu).addScaledVector(bl,f),d}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,M=n.z-a.z,S=Math.abs(l),b=Math.abs(c),w=Math.abs(u);let g,y,P,A,I,N,V,L,B,q,O,Y;if(S>=b&&S>=w?(P=l,N=h,B=_,Y=m,l>=0?(g=c,y=u,A=f,I=d,V=x,L=p,q=v,O=M):(g=u,y=c,A=d,I=f,V=p,L=x,q=M,O=v)):b>=w?(P=c,N=f,B=x,Y=v,c>=0?(g=u,y=l,A=d,I=h,V=p,L=_,q=M,O=m):(g=l,y=u,A=h,I=d,V=_,L=p,q=m,O=M)):(P=u,N=d,B=p,Y=M,u>=0?(g=l,y=c,A=h,I=f,V=_,L=x,q=m,O=v):(g=c,y=l,A=f,I=h,V=x,L=_,q=v,O=m)),P===0)return null;const k=g/P,C=y/P,te=1/P,ye=A-k*N,Fe=I-C*N,Z=V-k*B,fe=L-C*B,Me=q-k*Y,be=O-C*Y,_e=Me*fe-be*Z,Ne=ye*be-Fe*Me,gt=Z*Fe-fe*ye;if(r){if(_e<0||Ne<0||gt<0)return null}else if((_e<0||Ne<0||gt<0)&&(_e>0||Ne>0||gt>0))return null;const Ae=_e+Ne+gt;if(Ae===0)return null;const He=te*(_e*N+Ne*B+gt*Y);return(Ae>0?He<0:He>0)?null:this.at(He/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class DT extends qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.combine=cx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Am=new Ot,ns=new PT,wl=new Bh,Rm=new W,Al=new W,Rl=new W,Cl=new W,Yu=new W,Pl=new W,Cm=new W,Dl=new W;class Pi extends Cn{constructor(e=new ji,t=new DT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Pl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Yu.fromBufferAttribute(h,e),a?Pl.addScaledVector(Yu,u):Pl.addScaledVector(Yu.sub(t),u))}t.add(Pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(wl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(wl,Rm)===null||ns.origin.distanceToSquared(Rm)>(e.far-e.near)**2))&&(Am.copy(s).invert(),ns.copy(e.ray).applyMatrix4(Am),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,b=M;S<b;S+=3){const w=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);r=Ll(this,m,e,n,c,u,h,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){const v=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);r=Ll(this,a,e,n,c,u,h,v,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=f.length;_<x;_++){const p=f[_],m=a[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,b=M;S<b;S+=3){const w=S,g=S+1,y=S+2;r=Ll(this,m,e,n,c,u,h,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){const v=p,M=p+1,S=p+2;r=Ll(this,a,e,n,c,u,h,v,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function LT(i,e,t,n,r,s,a,o){let l;if(e.side===Kn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Ps,o),l===null)return null;Dl.copy(o),Dl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Dl);return c<t.near||c>t.far?null:{distance:c,point:Dl.clone(),object:i}}function Ll(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Al),i.getVertexPosition(l,Rl),i.getVertexPosition(c,Cl);const u=LT(i,e,t,n,Al,Rl,Cl,Cm);if(u){const h=new W;Ri.getBarycoord(Cm,Al,Rl,Cl,h),r&&(u.uv=Ri.getInterpolatedAttribute(r,o,l,c,h,new je)),s&&(u.uv1=Ri.getInterpolatedAttribute(s,o,l,c,h,new je)),a&&(u.normal=Ri.getInterpolatedAttribute(a,o,l,c,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new W,materialIndex:0};Ri.getNormal(Al,Rl,Cl,f.normal),u.face=f,u.barycoord=h}return u}class IT extends zn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=_n,u=_n,h,f){super(null,a,o,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const is=new Bh,NT=new je(.5,.5),Il=new W;class Fo{constructor(e=new Ar,t=new Ar,n=new Ar,r=new Ar,s=new Ar,a=new Ar){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],_=s[8],x=s[9],p=s[10],m=s[11],v=s[12],M=s[13],S=s[14],b=s[15];if(r[0].setComponents(c-a,d-u,m-_,b-v).normalize(),r[1].setComponents(c+a,d+u,m+_,b+v).normalize(),r[2].setComponents(c+o,d+h,m+x,b+M).normalize(),r[3].setComponents(c-o,d-h,m-x,b-M).normalize(),n)r[4].setComponents(l,f,p,S).normalize(),r[5].setComponents(c-l,d-f,m-p,b-S).normalize();else if(r[4].setComponents(c-l,d-f,m-p,b-S).normalize(),t===Ci)r[5].setComponents(c+l,d+f,m+p,b+S).normalize();else if(t===Oo)r[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const t=NT.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Il.x=r.normal.x>0?e.max.x:e.min.x,Il.y=r.normal.y>0?e.max.y:e.min.y,Il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Pm=new Ot;class zh{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Pm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Fo),n[r].setFromProjectionMatrix(Pm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fo),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new zh().copy(this)}}class Nx extends zn{constructor(e=[],t=ya,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ba extends zn{constructor(e,t,n=Ji,r,s,a,o=_n,l=_n,c,u=qr,h=1){if(u!==qr&&u!==Ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ux extends ba{constructor(e,t=Ji,n=ya,r,s,a=_n,o=_n,l,c=qr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ox extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yo extends ji{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(h,2));function _(x,p,m,v,M,S,b,w,g,y,P){const A=S/g,I=b/y,N=S/2,V=b/2,L=w/2,B=g+1,q=y+1;let O=0,Y=0;const k=new W;for(let C=0;C<q;C++){const te=C*I-V;for(let ye=0;ye<B;ye++){const Fe=ye*A-N;k[x]=Fe*v,k[p]=te*M,k[m]=L,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(ye/g),h.push(1-C/y),O+=1}}for(let C=0;C<y;C++)for(let te=0;te<g;te++){const ye=f+te+B*C,Fe=f+te+B*(C+1),Z=f+(te+1)+B*(C+1),fe=f+(te+1)+B*C;l.push(ye,Fe,fe),l.push(Fe,Z,fe),Y+=6}o.addGroup(d,Y,P),d+=Y,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class kh extends ji{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],a=[];o(r),c(n),u(),this.setAttribute("position",new fn(s,3)),this.setAttribute("normal",new fn(s.slice(),3)),this.setAttribute("uv",new fn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const M=new W,S=new W,b=new W;for(let w=0;w<t.length;w+=3)d(t[w+0],M),d(t[w+1],S),d(t[w+2],b),l(M,S,b,v)}function l(v,M,S,b){const w=b+1,g=[];for(let y=0;y<=w;y++){g[y]=[];const P=v.clone().lerp(S,y/w),A=M.clone().lerp(S,y/w),I=w-y;for(let N=0;N<=I;N++)N===0&&y===w?g[y][N]=P:g[y][N]=P.clone().lerp(A,N/I)}for(let y=0;y<w;y++)for(let P=0;P<2*(w-y)-1;P++){const A=Math.floor(P/2);P%2===0?(f(g[y][A+1]),f(g[y+1][A]),f(g[y][A])):(f(g[y][A+1]),f(g[y+1][A+1]),f(g[y+1][A]))}}function c(v){const M=new W;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(v),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function u(){const v=new W;for(let M=0;M<s.length;M+=3){v.x=s[M+0],v.y=s[M+1],v.z=s[M+2];const S=p(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;a.push(S,1-b)}_(),h()}function h(){for(let v=0;v<a.length;v+=6){const M=a[v+0],S=a[v+2],b=a[v+4],w=Math.max(M,S,b),g=Math.min(M,S,b);w>.9&&g<.1&&(M<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,M){const S=v*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function _(){const v=new W,M=new W,S=new W,b=new W,w=new je,g=new je,y=new je;for(let P=0,A=0;P<s.length;P+=9,A+=6){v.set(s[P+0],s[P+1],s[P+2]),M.set(s[P+3],s[P+4],s[P+5]),S.set(s[P+6],s[P+7],s[P+8]),w.set(a[A+0],a[A+1]),g.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),b.copy(v).add(M).add(S).divideScalar(3);const I=p(b);x(w,A+0,v,I),x(g,A+2,M,I),x(y,A+4,S,I)}}function x(v,M,S,b){b<0&&v.x===1&&(a[M]=v.x-1),S.x===0&&S.z===0&&(a[M]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kh(e.vertices,e.indices,e.radius,e.detail)}}class Hh extends kh{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hh(e.radius,e.detail)}}class Zc extends ji{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,d=[],_=[],x=[],p=[];for(let m=0;m<u;m++){const v=m*f-a;for(let M=0;M<c;M++){const S=M*h-s;_.push(S,-v,0),x.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const M=v+c*m,S=v+c*(m+1),b=v+1+c*(m+1),w=v+1+c*m;d.push(M,S,w),d.push(S,b,w)}this.setIndex(d),this.setAttribute("position",new fn(_,3)),this.setAttribute("normal",new fn(x,3)),this.setAttribute("uv",new fn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pc extends ji{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new W,d=new W,_=new W;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let m=0;m<=r;m++){const v=m/r*s;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),_.subVectors(d,f).normalize(),u.push(_.x,_.y,_.z),h.push(m/r),h.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=r;p++){const m=(r+1)*x+p-1,v=(r+1)*(x-1)+p-1,M=(r+1)*(x-1)+p,S=(r+1)*x+p;l.push(m,v,S),l.push(v,M,S)}this.setIndex(l),this.setAttribute("position",new fn(c,3)),this.setAttribute("normal",new fn(u,3)),this.setAttribute("uv",new fn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Gh extends ji{constructor(e=1,t=.4,n=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:r,p:s,q:a},n=Math.floor(n),r=Math.floor(r);const o=[],l=[],c=[],u=[],h=new W,f=new W,d=new W,_=new W,x=new W,p=new W,m=new W;for(let M=0;M<=n;++M){const S=M/n*s*Math.PI*2;v(S,s,a,e,d),v(S+.01,s,a,e,_),p.subVectors(_,d),m.addVectors(_,d),x.crossVectors(p,m),m.crossVectors(x,p),x.normalize(),m.normalize();for(let b=0;b<=r;++b){const w=b/r*Math.PI*2,g=-t*Math.cos(w),y=t*Math.sin(w);h.x=d.x+(g*m.x+y*x.x),h.y=d.y+(g*m.y+y*x.y),h.z=d.z+(g*m.z+y*x.z),l.push(h.x,h.y,h.z),f.subVectors(h,d).normalize(),c.push(f.x,f.y,f.z),u.push(M/n),u.push(b/r)}}for(let M=1;M<=n;M++)for(let S=1;S<=r;S++){const b=(r+1)*(M-1)+(S-1),w=(r+1)*M+(S-1),g=(r+1)*M+S,y=(r+1)*(M-1)+S;o.push(b,w,y),o.push(w,g,y)}this.setIndex(o),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(c,3)),this.setAttribute("uv",new fn(u,2));function v(M,S,b,w,g){const y=Math.cos(M),P=Math.sin(M),A=b/S*M,I=Math.cos(A);g.x=w*(2+I)*.5*y,g.y=w*(2+I)*P*.5,g.z=w*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gh(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Ta(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Dm(r))r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Dm(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=Ta(i[t]);for(const r in n)e[r]=n[r]}return e}function Dm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function UT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fx(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const OT={clone:Ta,merge:In};var FT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ls extends qo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FT,this.fragmentShader=BT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=UT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new ct().setHex(r.value);break;case"v2":this.uniforms[n].value=new je().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class zT extends Ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nl extends qo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kT extends qo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class HT extends qo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Vh extends Cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const $u=new Ot,Lm=new W,Im=new W;class Bx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lm),Im.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Im),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){$u.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix($u,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Oo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ul=new W,Ol=new Ia,Ui=new W;class zx extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Ol,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ul,Ol,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Tr=new W,Nm=new je,Um=new je;class vi extends zx{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cd*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,Nm,Um),t.subVectors(Um,Nm)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class GT extends Bx{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0}}class Om extends Vh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new GT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class kx extends zx{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class VT extends Bx{constructor(){super(new kx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class WT extends Vh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new VT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class XT extends Vh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Js=-90,Qs=1;class Pd extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vi(Js,Qs,e,t);r.layers=this.layers,this.add(r);const s=new vi(Js,Qs,e,t);s.layers=this.layers,this.add(s);const a=new vi(Js,Qs,e,t);a.layers=this.layers,this.add(a);const o=new vi(Js,Qs,e,t);o.layers=this.layers,this.add(o);const l=new vi(Js,Qs,e,t);l.layers=this.layers,this.add(l);const c=new vi(Js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class qT extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Kh=class Kh{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Kh.prototype.isMatrix2=!0;let Fm=Kh;function Bm(i,e,t,n){const r=YT(n);switch(t){case yx:return i*e;case bx:return i*e/r.components*r.byteLength;case Ih:return i*e/r.components*r.byteLength;case Ds:return i*e*2/r.components*r.byteLength;case Nh:return i*e*2/r.components*r.byteLength;case Ex:return i*e*3/r.components*r.byteLength;case qi:return i*e*4/r.components*r.byteLength;case Uh:return i*e*4/r.components*r.byteLength;case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jf:case td:return Math.max(i,16)*Math.max(e,8)/4;case Qf:case ed:return Math.max(i,8)*Math.max(e,8)/2;case nd:case id:case sd:case ad:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rd:case Tc:case od:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ud:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case md:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case _d:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Md:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yd:case Ed:case bd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Td:case wd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wc:case Ad:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YT(i){switch(i){case ai:case xx:return{byteLength:1,components:1};case Uo:case vx:case Qi:return{byteLength:2,components:1};case Dh:case Lh:return{byteLength:2,components:4};case Ji:case Ph:case Xi:return{byteLength:4,components:1};case Sx:case Mx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ch}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ch);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Hx(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function $T(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){const _=h[f],x=h[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){const x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var KT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,JT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ew=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tw=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iw=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,rw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ow=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lw=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cw=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uw=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,xw=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vw=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ew=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ww=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Aw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rw=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Cw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pw=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uw=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ow=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bw=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zw=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,kw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gw=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ww=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xw=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qw=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yw=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$w=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zw=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Jw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rA=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lA=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hA=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_A=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,EA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,DA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,LA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,IA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,NA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,OA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,BA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,GA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,VA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,YA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,t1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,n1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,i1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,l1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,c1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,h1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,m1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,g1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:KT,alphahash_pars_fragment:ZT,alphamap_fragment:JT,alphamap_pars_fragment:QT,alphatest_fragment:jT,alphatest_pars_fragment:ew,aomap_fragment:tw,aomap_pars_fragment:nw,batching_pars_vertex:iw,batching_vertex:rw,begin_vertex:sw,beginnormal_vertex:aw,bsdfs:ow,iridescence_fragment:lw,bumpmap_pars_fragment:cw,clipping_planes_fragment:uw,clipping_planes_pars_fragment:fw,clipping_planes_pars_vertex:dw,clipping_planes_vertex:hw,color_fragment:pw,color_pars_fragment:mw,color_pars_vertex:_w,color_vertex:gw,common:xw,defaultnormal_vertex:vw,displacementmap_pars_vertex:Sw,displacementmap_vertex:Mw,emissivemap_fragment:yw,emissivemap_pars_fragment:Ew,colorspace_fragment:bw,colorspace_pars_fragment:Tw,envmap_fragment:ww,envmap_common_pars_fragment:Aw,envmap_pars_fragment:Rw,envmap_pars_vertex:Cw,envmap_physical_pars_fragment:kw,envmap_vertex:Pw,fog_vertex:Dw,fog_pars_vertex:Lw,fog_fragment:Iw,fog_pars_fragment:Nw,gradientmap_pars_fragment:Uw,lightmap_pars_fragment:Ow,lights_lambert_fragment:Fw,lights_lambert_pars_fragment:Bw,lights_pars_begin:zw,lights_toon_fragment:Hw,lights_toon_pars_fragment:Gw,lights_phong_fragment:Vw,lights_phong_pars_fragment:Ww,lights_physical_fragment:Xw,lights_physical_pars_fragment:qw,lights_fragment_begin:Yw,lights_fragment_maps:$w,lights_fragment_end:Kw,lightprobes_pars_fragment:Zw,logdepthbuf_fragment:Jw,logdepthbuf_pars_fragment:Qw,logdepthbuf_pars_vertex:jw,logdepthbuf_vertex:eA,map_fragment:tA,map_pars_fragment:nA,map_particle_fragment:iA,map_particle_pars_fragment:rA,metalnessmap_fragment:sA,metalnessmap_pars_fragment:aA,morphinstance_vertex:oA,morphcolor_vertex:lA,morphnormal_vertex:cA,morphtarget_pars_vertex:uA,morphtarget_vertex:fA,normal_fragment_begin:dA,normal_fragment_maps:hA,normal_pars_fragment:pA,normal_pars_vertex:mA,normal_vertex:_A,normalmap_pars_fragment:gA,clearcoat_normal_fragment_begin:xA,clearcoat_normal_fragment_maps:vA,clearcoat_pars_fragment:SA,iridescence_pars_fragment:MA,opaque_fragment:yA,packing:EA,premultiplied_alpha_fragment:bA,project_vertex:TA,dithering_fragment:wA,dithering_pars_fragment:AA,roughnessmap_fragment:RA,roughnessmap_pars_fragment:CA,shadowmap_pars_fragment:PA,shadowmap_pars_vertex:DA,shadowmap_vertex:LA,shadowmask_pars_fragment:IA,skinbase_vertex:NA,skinning_pars_vertex:UA,skinning_vertex:OA,skinnormal_vertex:FA,specularmap_fragment:BA,specularmap_pars_fragment:zA,tonemapping_fragment:kA,tonemapping_pars_fragment:HA,transmission_fragment:GA,transmission_pars_fragment:VA,uv_pars_fragment:WA,uv_pars_vertex:XA,uv_vertex:qA,worldpos_vertex:YA,background_vert:$A,background_frag:KA,backgroundCube_vert:ZA,backgroundCube_frag:JA,cube_vert:QA,cube_frag:jA,depth_vert:e1,depth_frag:t1,distance_vert:n1,distance_frag:i1,equirect_vert:r1,equirect_frag:s1,linedashed_vert:a1,linedashed_frag:o1,meshbasic_vert:l1,meshbasic_frag:c1,meshlambert_vert:u1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:h1,meshnormal_vert:p1,meshnormal_frag:m1,meshphong_vert:_1,meshphong_frag:g1,meshphysical_vert:x1,meshphysical_frag:v1,meshtoon_vert:S1,meshtoon_frag:M1,points_vert:y1,points_frag:E1,shadow_vert:b1,shadow_frag:T1,sprite_vert:w1,sprite_frag:A1},Ee={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},ki={basic:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:In([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:In([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:In([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:In([Ee.points,Ee.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:In([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:In([Ee.common,Ee.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:In([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:In([Ee.sprite,Ee.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:In([Ee.common,Ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:In([Ee.lights,Ee.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ki.physical={uniforms:In([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const Fl={r:0,b:0,g:0},R1=new Ot,Gx=new Ge;Gx.set(-1,0,0,0,1,0,0,0,1);function C1(i,e,t,n,r,s){const a=new ct(0);let o=r===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){const S=v.backgroundBlurriness>0;M=e.get(M,S)}return M}function _(v){let M=!1;const S=d(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),M=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){const S=d(M);S&&S.isCubeTexture?(c===void 0&&(c=new Pi(new Yo(1,1,1),new Ls({name:"BackgroundCubeMaterial",uniforms:Ta(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R1.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gx),c.material.toneMapped=it.getTransfer(S.colorSpace)!==vt,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Pi(new Zc(2,2),new Ls({name:"BackgroundMaterial",uniforms:Ta(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=it.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(Fl,Fx(i)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,M,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:x,dispose:m}}function P1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(I,N,V,L,B){let q=!1;const O=h(I,L,V,N);s!==O&&(s=O,c(s.object)),q=d(I,L,V,B),q&&_(I,L,V,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,S(I,N,V,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,N,V,L){const B=L.wireframe===!0;let q=n[N.id];q===void 0&&(q={},n[N.id]=q);const O=I.isInstancedMesh===!0?I.id:0;let Y=q[O];Y===void 0&&(Y={},q[O]=Y);let k=Y[V.id];k===void 0&&(k={},Y[V.id]=k);let C=k[B];return C===void 0&&(C=f(l()),k[B]=C),C}function f(I){const N=[],V=[],L=[];for(let B=0;B<t;B++)N[B]=0,V[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,N,V,L){const B=s.attributes,q=N.attributes;let O=0;const Y=V.getAttributes();for(const k in Y)if(Y[k].location>=0){const te=B[k];let ye=q[k];if(ye===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),te===void 0||te.attribute!==ye||ye&&te.data!==ye.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function _(I,N,V,L){const B={},q=N.attributes;let O=0;const Y=V.getAttributes();for(const k in Y)if(Y[k].location>=0){let te=q[k];te===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));const ye={};ye.attribute=te,te&&te.data&&(ye.data=te.data),B[k]=ye,O++}s.attributes=B,s.attributesNum=O,s.index=L}function x(){const I=s.newAttributes;for(let N=0,V=I.length;N<V;N++)I[N]=0}function p(I){m(I,0)}function m(I,N){const V=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;V[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),B[I]!==N&&(i.vertexAttribDivisor(I,N),B[I]=N)}function v(){const I=s.newAttributes,N=s.enabledAttributes;for(let V=0,L=N.length;V<L;V++)N[V]!==I[V]&&(i.disableVertexAttribArray(V),N[V]=0)}function M(I,N,V,L,B,q,O){O===!0?i.vertexAttribIPointer(I,N,V,B,q):i.vertexAttribPointer(I,N,V,L,B,q)}function S(I,N,V,L){x();const B=L.attributes,q=V.getAttributes(),O=N.defaultAttributeValues;for(const Y in q){const k=q[Y];if(k.location>=0){let C=B[Y];if(C===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const te=C.normalized,ye=C.itemSize,Fe=e.get(C);if(Fe===void 0)continue;const Z=Fe.buffer,fe=Fe.type,Me=Fe.bytesPerElement,be=fe===i.INT||fe===i.UNSIGNED_INT||C.gpuType===Ph;if(C.isInterleavedBufferAttribute){const _e=C.data,Ne=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,gt=C.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ae=0;Ae<k.locationSize;Ae++)m(k.location+Ae,_e.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ae=0;Ae<k.locationSize;Ae++)p(k.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ae=0;Ae<k.locationSize;Ae++)M(k.location+Ae,ye/k.locationSize,fe,te,Ne*Me,(gt+ye/k.locationSize*Ae)*Me,be)}else{if(C.isInstancedBufferAttribute){for(let _e=0;_e<k.locationSize;_e++)m(k.location+_e,C.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let _e=0;_e<k.locationSize;_e++)p(k.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let _e=0;_e<k.locationSize;_e++)M(k.location+_e,ye/k.locationSize,fe,te,ye*Me,ye/k.locationSize*_e*Me,be)}}else if(O!==void 0){const te=O[Y];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(k.location,te);break;case 3:i.vertexAttrib3fv(k.location,te);break;case 4:i.vertexAttrib4fv(k.location,te);break;default:i.vertexAttrib1fv(k.location,te)}}}}v()}function b(){P();for(const I in n){const N=n[I];for(const V in N){const L=N[V];for(const B in L){const q=L[B];for(const O in q)u(q[O].object),delete q[O];delete L[B]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const V in N){const L=N[V];for(const B in L){const q=L[B];for(const O in q)u(q[O].object),delete q[O];delete L[B]}}delete n[I.id]}function g(I){for(const N in n){const V=n[N];for(const L in V){const B=V[L];if(B[I.id]===void 0)continue;const q=B[I.id];for(const O in q)u(q[O].object),delete q[O];delete B[I.id]}}}function y(I){for(const N in n){const V=n[N],L=I.isInstancedMesh===!0?I.id:0,B=V[L];if(B!==void 0){for(const q in B){const O=B[q];for(const Y in O)u(O[Y].object),delete O[Y];delete B[q]}delete V[L],Object.keys(V).length===0&&delete n[N]}}}function P(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function D1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function L1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==qi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==ai&&g!==Xi&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:S,maxSamples:b,samples:w}}function I1(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ar,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,M=v*4;let S=m.clippingState||null;l.value=S,S=u(_,f,M,d);for(let b=0;b!==M;++b)S[b]=t[b];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const m=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,S=d;M!==x;++M,S+=4)a.copy(h[M]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class Wh extends Ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Nx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Yo(5,5,5),s=new Ls({name:"CubemapFromEquirect",uniforms:Ta(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kn,blending:da});s.uniforms.tEquirect.value=t;const a=new Pi(r,s),o=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Vn),new Pd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const zm=256,N1=3,U1=20,Vx=256,Wx=16,O1=3,F1=new W,B1=new ct;class Dc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pd(1,10,null),this._boxMesh=new Pi(new Yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=F1}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(B1));const p=new Pd(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zm,oT(e))}_fromTexture(e,t){e.mapping===ya||e.mapping===No?this._setSize(e.image.length===0?zm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=km(e,!1,!1),n=Math.log2(e)-N1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=km(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ya||e.mapping===No?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z1(),this._integrationMaterial=k1());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Wx);for(let a=0;a<=n;a++){const o=Dc.lodToRoughness(a,n);if(a>n-O1)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Vx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H1());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function km(i,e,t){return new Wh(i,{minFilter:Nr,generateMipmaps:e,type:Qi,colorSpace:Ac,depthBuffer:t})}function $o(i,e,t){return new Ls({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Kn,blending:da,depthTest:!1,depthWrite:!1})}function z1(){return $o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function k1(){return $o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H1(){return $o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hm(){return $o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gm(){return $o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function G1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?a(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===yu||d===Eu)if(e.has(f)){const _=e.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const x=new Wh(_.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===yu||d===Eu,x=d===ya||d===No;if(_||x){let p=t.get(f);const m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new Dc(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Dc(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===yu?f.mapping=ya:d===Eu&&(f.mapping=No),f}function l(f){let d=0;const _=6;for(let x=0;x<_;x++)f[x]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function V1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&rc("WebGLRenderer: "+n+" extension not supported."),r}}}function W1(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(_){const x=_.attributes;for(const p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(_){const x=_.index,p=_.attributes.position;let m=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Ix:Lx,S=new M(Math.ceil(v/3)*6,1),b=S.array;if(x!==null){const g=x.array;m=x.version;for(let y=0,P=0;y<v;y+=3){const A=g[y+0],I=g[y+1],N=g[y+2];b[P++]=A,b[P++]=I,b[P++]=I,b[P++]=N,b[P++]=N,b[P++]=A}}else{m=p.version;for(let g=0,y=0;g<v;g+=3){const P=g+0,A=g+1,I=g+2;b[y++]=P,b[y++]=A,b[y++]=A,b[y++]=I,b[y++]=I,b[y++]=P}}S.version=m;const w=s.get(_);w&&e.remove(w),s.set(_,S)}function f(_){const x=s.get(_);if(x){const p=_.index;p!==null&&x.version<p.version&&h(_)}else h(_);return s.get(_)}function d(){for(const _ in r){const x=r[_].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function X1(i,e,t){let n;function r(h){n=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function q1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Y1(i,e,t){const n=new WeakMap,r=new Nt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let A=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var d=A;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let b=o.attributes.position.count*S,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const g=new Float32Array(b*w*4*h),y=new Cx(g,b,w,h);y.type=Xi,y.needsUpdate=!0;const P=S*4;for(let I=0;I<h;I++){const N=m[I],V=v[I],L=M[I],B=b*w*4*I;for(let q=0;q<N.count;q++){const O=q*P;_===!0&&(r.fromBufferAttribute(N,q),g[B+O+0]=r.x,g[B+O+1]=r.y,g[B+O+2]=r.z,g[B+O+3]=0),x===!0&&(r.fromBufferAttribute(V,q),g[B+O+4]=r.x,g[B+O+5]=r.y,g[B+O+6]=r.z,g[B+O+7]=0),p===!0&&(r.fromBufferAttribute(L,q),g[B+O+8]=r.x,g[B+O+9]=r.y,g[B+O+10]=r.z,g[B+O+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:y,size:new je(b,w)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function $1(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const K1={[ux]:"LINEAR_TONE_MAPPING",[fx]:"REINHARD_TONE_MAPPING",[dx]:"CINEON_TONE_MAPPING",[hx]:"ACES_FILMIC_TONE_MAPPING",[mx]:"AGX_TONE_MAPPING",[_x]:"NEUTRAL_TONE_MAPPING",[px]:"CUSTOM_TONE_MAPPING"};function Z1(i,e,t,n,r,s){const a=new Ki(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new ji;u.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new fn([0,2,0,0,2,0],2));const h=new zT({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Pi(u,h),d=new kx(-1,1,1,-1,0,1);let _=null,x=null,p=!1,m,v=null,M=[],S=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let g=0;g<M.length;g++){const y=M[g];y.setSize&&y.setSize(b,w)}},this.setEffects=function(b){M=b,S=M.length>0&&M[0].isRenderPass===!0;const w=a.width,g=a.height;M.length>0&&o===null&&(o=new Ki(w,g,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new Ki(w,g,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&M.some(P=>P.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new ba(w,g),s===!0&&(c.format=Ur,c.type=Ea)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let P=0;P<M.length;P++){const A=M[P];A.setSize&&A.setSize(w,g),y&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,w){if(p||b.toneMapping===hr&&M.length===0)return!1;if(v=w,w!==null){const g=w.width,y=w.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return S===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=hr,!0},this.hasRenderPass=function(){return S},this.end=function(b,w){b.toneMapping=m,p=!0;let g=a,y=o;for(let P=0;P<M.length;P++){const A=M[P];A.enabled!==!1&&(A.render(b,y,g,w),A.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(_!==b.outputColorSpace||x!==b.toneMapping){_=b.outputColorSpace,x=b.toneMapping,h.defines={},it.getTransfer(_)===vt&&(h.defines.SRGB_TRANSFER="");const P=K1[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(v),b.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Xx=new zn,qx=new ba(1,1),Yx=new Ux(1),$x=new Cx,Kx=new mT,Zx=new Nx,Vm=[],Wm=[],Xm=new Float32Array(16),qm=new Float32Array(9),Ym=new Float32Array(4);function Na(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Vm[r];if(s===void 0&&(s=new Float32Array(r),Vm[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jc(i,e){let t=Wm[e];t===void 0&&(t=new Int32Array(e),Wm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function eR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function tR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;Ym.set(n),i.uniformMatrix2fv(this.addr,!1,Ym),an(t,n)}}function nR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;qm.set(n),i.uniformMatrix3fv(this.addr,!1,qm),an(t,n)}}function iR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,n))return;Xm.set(n),i.uniformMatrix4fv(this.addr,!1,Xm),an(t,n)}}function rR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function sR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function aR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function oR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function lR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function cR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function uR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function fR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Qc(i){return i.version===0&&(i.compareFunction=Ax,i.needsUpdate=!0),i}function dR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Qc(qx):s=Xx,t.setTexture2D(e||s,r)}function hR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Kx,r)}function pR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Qc(Yx):s=Zx,t.setTextureCube(e||s,r)}function mR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||$x,r)}function _R(i){switch(i){case 5126:return J1;case 35664:return Q1;case 35665:return j1;case 35666:return eR;case 35674:return tR;case 35675:return nR;case 35676:return iR;case 5124:case 35670:return rR;case 35667:case 35671:return sR;case 35668:case 35672:return aR;case 35669:case 35673:return oR;case 5125:return lR;case 36294:return cR;case 36295:return uR;case 36296:return fR;case 35678:case 36198:case 36298:case 36306:case 35682:return dR;case 35679:case 36299:case 36307:return hR;case 35680:case 36300:case 36308:case 36293:return pR;case 36289:case 36303:case 36311:case 36292:return mR}}function gR(i,e){i.uniform1fv(this.addr,e)}function xR(i,e){const t=Na(e,this.size,2);i.uniform2fv(this.addr,t)}function vR(i,e){const t=Na(e,this.size,3);i.uniform3fv(this.addr,t)}function SR(i,e){const t=Na(e,this.size,4);i.uniform4fv(this.addr,t)}function MR(i,e){const t=Na(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yR(i,e){const t=Na(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ER(i,e){const t=Na(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bR(i,e){i.uniform1iv(this.addr,e)}function TR(i,e){i.uniform2iv(this.addr,e)}function wR(i,e){i.uniform3iv(this.addr,e)}function AR(i,e){i.uniform4iv(this.addr,e)}function RR(i,e){i.uniform1uiv(this.addr,e)}function CR(i,e){i.uniform2uiv(this.addr,e)}function PR(i,e){i.uniform3uiv(this.addr,e)}function DR(i,e){i.uniform4uiv(this.addr,e)}function LR(i,e,t){const n=this.cache,r=e.length,s=Jc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qc(qx):a=Xx;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function IR(i,e,t){const n=this.cache,r=e.length,s=Jc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Kx,s[a])}function NR(i,e,t){const n=this.cache,r=e.length,s=Jc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qc(Yx):a=Zx;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function UR(i,e,t){const n=this.cache,r=e.length,s=Jc(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),an(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||$x,s[a])}function OR(i){switch(i){case 5126:return gR;case 35664:return xR;case 35665:return vR;case 35666:return SR;case 35674:return MR;case 35675:return yR;case 35676:return ER;case 5124:case 35670:return bR;case 35667:case 35671:return TR;case 35668:case 35672:return wR;case 35669:case 35673:return AR;case 5125:return RR;case 36294:return CR;case 36295:return PR;case 36296:return DR;case 35678:case 36198:case 36298:case 36306:case 35682:return LR;case 35679:case 36299:case 36307:return IR;case 35680:case 36300:case 36308:case 36293:return NR;case 36289:case 36303:case 36311:case 36292:return UR}}class FR{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_R(t.type)}}class BR{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=OR(t.type)}}class zR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ku=/(\w+)(\])?(\[|\.)?/g;function $m(i,e){i.seq.push(e),i.map[e.id]=e}function kR(i,e,t){const n=i.name,r=n.length;for(Ku.lastIndex=0;;){const s=Ku.exec(n),a=Ku.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){$m(t,c===void 0?new FR(o,i,e):new BR(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new zR(o),$m(t,h)),t=h}}}class sc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);kR(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Km(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const HR=37297;let GR=0;function VR(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Zm=new Ge;function WR(i){it._getMatrix(Zm,it.workingColorSpace,i);const e=`mat3( ${Zm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Rc:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jm(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+VR(i.getShaderSource(e),o)}else return s}function XR(i,e){const t=WR(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qR={[ux]:"Linear",[fx]:"Reinhard",[dx]:"Cineon",[hx]:"ACESFilmic",[mx]:"AgX",[_x]:"Neutral",[px]:"Custom"};function YR(i,e){const t=qR[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bl=new W;function $R(){it.getLuminanceCoefficients(Bl);const i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KR(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function ZR(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function JR(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ro(i){return i!==""}function Qm(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dd(i){return i.replace(QR,jR)}function jR(i,e){const t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Dd(t)}const eC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(i){return i.replace(eC,tC)}function tC(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function t_(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const nC={[jl]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function iC(i){return nC[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const rC={[No]:"ENVMAP_MODE_REFRACTION"};function sC(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rC[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const aC={[cx]:"ENVMAP_BLENDING_MULTIPLY",[Wb]:"ENVMAP_BLENDING_MIX",[Xb]:"ENVMAP_BLENDING_ADD"};function oC(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":aC[i.combine]||"ENVMAP_BLENDING_NONE"}function lC(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=iC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=sC(t),h=oC(t),f=KR(t),d=ZR(s),_=r.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ro).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(x=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[t_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?qe.tonemapping_pars_fragment:"",t.toneMapping!==hr?YR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,XR("linearToOutputTexel",t.outputColorSpace),$R(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),a=Dd(a),a=Qm(a,t),a=jm(a,t),o=Dd(o),o=Qm(o,t),o=jm(o,t),a=e_(a),o=e_(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=m+x+a,M=m+p+o,S=Km(r,r.VERTEX_SHADER,v),b=Km(r,r.FRAGMENT_SHADER,M);r.attachShader(_,S),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(A){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",N=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(b)||"",L=I.trim(),B=N.trim(),q=V.trim();let O=!0,Y=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,b);else{const k=Jm(r,S,"vertex"),C=Jm(r,b,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+k+`
`+C)}else L!==""?ke("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(Y=!1);Y&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:B,prefix:x},fragmentShader:{log:q,prefix:p}})}r.deleteShader(S),r.deleteShader(b),g=new sc(r,_),y=JR(r,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(_,HR)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GR++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=b,this}let cC=0;class uC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fC(e),t.set(e,n)),n}}class fC{constructor(e){this.id=cC++,this.code=e,this.usedTimes=0}}function dC(i){return i===Ds||i===Tc||i===wc}function hC(i,e,t,n,r,s){const a=new Px,o=new uC,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,P,A,I,N){const V=A.fog,L=I.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||B,q),Y=f[g.type];let k=n.precision;g.precision!==null&&(k=n.getMaxPrecision(g.precision),k!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));const C=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=C!==void 0?C.length:0;let ye=0;L.morphAttributes.position!==void 0&&(ye=1),L.morphAttributes.normal!==void 0&&(ye=2),L.morphAttributes.color!==void 0&&(ye=3);let Fe,Z,fe,Me;if(Y){const ie=ki[Y];Fe=ie.vertexShader,Z=ie.fragmentShader}else{Fe=g.vertexShader,Z=g.fragmentShader;const ie=o.getVertexShaderStage(g),Te=o.getFragmentShaderStage(g);o.update(g,ie,Te),fe=ie.id,Me=Te.id}const be=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,gt=I.isBatchedMesh===!0,Ae=!!g.map,He=!!g.matcap,Le=!!O,Oe=Le&&O.isPMREMTexture===!0,ut=!!g.aoMap,at=!!g.lightMap,K=!!g.bumpMap&&g.wireframe===!1,Ze=!!g.normalMap,Xt=!!g.displacementMap,St=!!g.emissiveMap,nt=!!g.metalnessMap,Ft=!!g.roughnessMap,Ht=g.anisotropy>0,F=g.clearcoat>0,dt=g.diffuseRoughness>0,ot=g.dispersion>0,ze=g.retroreflectivity>0,de=g.iridescence>0,ft=g.sheen>0,Ie=g.transmission>0,Be=Ht&&!!g.anisotropyMap,R=F&&!!g.clearcoatMap,E=F&&!!g.clearcoatNormalMap,H=F&&!!g.clearcoatRoughnessMap,ae=dt&&!!g.diffuseRoughnessMap,re=de&&!!g.iridescenceMap,ue=de&&!!g.iridescenceThicknessMap,ge=ft&&!!g.sheenColorMap,G=ft&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ce=!!g.specularColorMap,D=!!g.specularIntensityMap,Q=Ie&&!!g.transmissionMap,J=Ie&&!!g.thicknessMap,he=!!g.gradientMap,le=!!g.alphaMap,pe=g.alphaTest>0,oe=!!g.alphaHash,me=!!g.extensions;let se=hr;g.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(se=i.toneMapping);const ne=Oe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,xe={shaderID:Y,shaderType:g.type,shaderName:g.name,vertexShader:Fe,fragmentShader:Z,defines:g.defines,customVertexShaderID:fe,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:gt,batchingColor:gt&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ae,matcap:He,envMap:Le,envMapMode:Le&&O.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?ne.length-1:null,envMapSize:Oe?ne[0].width:null,aoMap:ut,lightMap:at,bumpMap:K,normalMap:Ze,displacementMap:Xt,emissiveMap:St,normalMapObjectSpace:Ze&&g.normalMapType===$b,normalMapTangentSpace:Ze&&g.normalMapType===Rd,packedNormalMap:Ze&&g.normalMapType===Rd&&dC(g.normalMap.format),metalnessMap:nt,roughnessMap:Ft,anisotropy:Ht,anisotropyMap:Be,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:dt,diffuseRoughnessMap:ae,dispersion:ot,retroreflection:ze,iridescence:de,iridescenceMap:re,iridescenceThicknessMap:ue,sheen:ft,sheenColorMap:ge,sheenRoughnessMap:G,specularMap:ee,specularColorMap:ce,specularIntensityMap:D,transmission:Ie,transmissionMap:Q,thicknessMap:J,gradientMap:he,opaque:g.transparent===!1&&g.blending===vo&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:pe,alphaHash:oe,combine:g.combine,mapUv:Ae&&d(g.map.channel),aoMapUv:ut&&d(g.aoMap.channel),lightMapUv:at&&d(g.lightMap.channel),bumpMapUv:K&&d(g.bumpMap.channel),normalMapUv:Ze&&d(g.normalMap.channel),displacementMapUv:Xt&&d(g.displacementMap.channel),emissiveMapUv:St&&d(g.emissiveMap.channel),metalnessMapUv:nt&&d(g.metalnessMap.channel),roughnessMapUv:Ft&&d(g.roughnessMap.channel),anisotropyMapUv:Be&&d(g.anisotropyMap.channel),clearcoatMapUv:R&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:G&&d(g.sheenRoughnessMap.channel),specularMapUv:ee&&d(g.specularMap.channel),specularColorMapUv:ce&&d(g.specularColorMap.channel),specularIntensityMapUv:D&&d(g.specularIntensityMap.channel),transmissionMapUv:Q&&d(g.transmissionMap.channel),thicknessMapUv:J&&d(g.thicknessMap.channel),alphaMapUv:le&&d(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ze||Ht),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Ae||le),fog:!!V,useFog:g.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Ze===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===vt,decodeVideoTextureEmissive:St&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===vt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cr,flipSided:g.side===Kn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:me&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&g.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function x(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)y.push(P),y.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(p(y,g),m(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const y=f[g.type];let P;if(y){const A=ki[y];P=OT.clone(A.uniforms)}else P=g.uniforms;return P}function M(g,y){let P=u.get(y);return P!==void 0?++P.usedTimes:(P=new lC(i,y,g,r),c.push(P),u.set(y,P)),P}function S(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function pC(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function mC(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function n_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function i_(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,x,p,m){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=_,v.materialVariant=a(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=p,v.group=m),e++,v}function l(f,d,_,x,p,m,v){v.reversedDepth===!0&&(p=-p);const M=o(f,d,_,x,p,m);_.transmission>0?n.push(M):_.transparent===!0?r.push(M):t.push(M)}function c(f,d,_,x,p,m){const v=o(f,d,_,x,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||mC),n.length>1&&n.sort(d||n_),r.length>1&&r.sort(d||n_)}function h(){for(let f=e,d=i.length;f<d;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function _C(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new i_,i.set(n,[a])):r>=s.length?(a=new i_,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new ct};break;case"SpotLight":t={position:new W,direction:new W,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function xC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vC=0;function SC(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function MC(i){const e=new gC,t=xC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const r=new W,s=new Ot,a=new Ot;function o(c){let u=0,h=0,f=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,_=0,x=0,p=0,m=0,v=0,M=0,S=0,b=0,w=0,g=0,y=0,P=0,A=0;c.sort(SC);for(let N=0,V=c.length;N<V;N++){const L=c[N],B=L.color,q=L.intensity,O=L.distance;let Y=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ds?Y=L.shadow.map.texture:Y=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*q,h+=B.g*q,f+=B.b*q;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],q);A++}else if(L.isSunLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,te=t.get(L);te.shadowIntensity=C.intensity,te.shadowBias=C.bias,te.shadowNormalBias=C.normalBias,te.shadowRadius=C.radius,te.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[_]=te,n.sunShadowMap[_]=Y;const ye=C.getViewportCount();for(let Fe=0;Fe<ye;Fe++)n.sunShadowMatrix[x+Fe]=C.getMatrix(Fe),n.sunShadowCascade[x+Fe]=C._cascadeData[Fe];x+=ye,_++}n.sun[d]=k,d++}else if(L.isDirectionalLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const C=L.shadow,te=t.get(L);te.shadowIntensity=C.intensity,te.shadowBias=C.bias,te.shadowNormalBias=C.normalBias,te.shadowRadius=C.radius,te.shadowMapSize=C.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=k,p++}else if(L.isSpotLight){const k=e.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(B).multiplyScalar(q),k.distance=O,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[v]=k;const C=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,C.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=C.matrix,L.castShadow){const te=t.get(L);te.shadowIntensity=C.intensity,te.shadowBias=C.bias,te.shadowNormalBias=C.normalBias,te.shadowRadius=C.radius,te.shadowMapSize=C.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=Y,g++}v++}else if(L.isRectAreaLight){const k=e.get(L);k.color.copy(B).multiplyScalar(q),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=k,M++}else if(L.isPointLight){const k=e.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){const C=L.shadow,te=t.get(L);te.shadowIntensity=C.intensity,te.shadowBias=C.bias,te.shadowNormalBias=C.normalBias,te.shadowRadius=C.radius,te.shadowMapSize=C.mapSize,te.shadowCameraNear=C.camera.near,te.shadowCameraFar=C.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=k,m++}else if(L.isHemisphereLight){const k=e.get(L);k.skyColor.copy(L.color).multiplyScalar(q),k.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[S]=k,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==S||I.numSunShadows!==_||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==y||I.numLightProbes!==A)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=S,I.numSunShadows=_,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=y,I.numLightProbes=A,n.version=vC++)}function l(c,u){let h=0,f=0,d=0,_=0,x=0,p=0;const m=u.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){const S=c[v];if(S.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),h++}else if(S.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(S.isSpotLight){const b=n.spot[_];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),_++}else if(S.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const b=n.hemi[p];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function r_(i){const e=new MC(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yC(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new r_(i),e.set(r,[o])):s>=a.length?(o=new r_(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const EC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,TC=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],wC=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],s_=new Ot,Ya=new W,Zu=new W;function AC(i,e,t){let n=new Fo;const r=new je,s=new je,a=new Nt,o=new kT,l=new HT,c={},u=t.maxTextureSize,h={[Ps]:Kn,[Kn]:Ps,[cr]:cr},f=new Ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:EC,fragmentShader:bC}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new ji;_.setAttribute("position",new bs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Pi(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let m=this.type;this.render=function(w,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Tb&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jl);const P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(da),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const V=m!==this.type;V&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=w.length;L<B;L++){const q=w[L],O=q.shadow;if(O===void 0){ke("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const Y=O.getFrameExtents();r.multiply(Y),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,O.mapSize.y=s.y));const k=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===no){if(q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ki(r.x,r.y,{format:Ds,type:Qi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new ba(r.x,r.y,Xi),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=qr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=_n,O.map.depthTexture.magFilter=_n}else q.isPointLight?(O.map=new Wh(r.x),O.map.depthTexture=new Ux(r.x,Ji)):(O.map=new Ki(r.x,r.y),O.map.depthTexture=new ba(r.x,r.y,Ji)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=qr,this.type===jl?(O.map.depthTexture.compareFunction=k?wx:Tx,O.map.depthTexture.minFilter=Vn,O.map.depthTexture.magFilter=Vn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=_n,O.map.depthTexture.magFilter=_n);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const C=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,y);const te=O.camera.layers.mask&4294967294?O.camera.layers:y.layers;for(let ye=0;ye<C;ye++){const Fe=O.getCamera(ye);if(q.isPointLight){const Z=O.camera,fe=O.matrix,Me=q.distance||Z.far;Me!==Z.far&&(Z.far=Me,Z.updateProjectionMatrix()),Ya.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Ya),Zu.copy(Z.position),Zu.add(TC[ye]),Z.up.copy(wC[ye]),Z.lookAt(Zu),Z.updateMatrixWorld(),fe.makeTranslation(-Ya.x,-Ya.y,-Ya.z),s_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(s_,Z.coordinateSystem,Z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(O.map),i.clear());const Z=O.getViewport(ye);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),N.viewport(a)}n=O.getFrustum(ye),S(g,y,Fe,q,te,this.type)}O.isPointLightShadow!==!0&&this.type===no&&v(O,y),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,I)};function v(w,g){const y=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ki(r.x,r.y,{format:Ds,type:Qi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,d,x,null)}function M(w,g,y,P){let A=null;const I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const N=A.uuid,V=g.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let B=L[V];B===void 0&&(B=A.clone(),L[V]=B,g.addEventListener("dispose",b)),A=B}if(A.visible=g.visible,A.wireframe=g.wireframe,P===no?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:h[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=i.properties.get(A);N.light=y}return A}function S(w,g,y,P,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===no)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const L=e.update(w),B=w.material;if(Array.isArray(B)){const q=L.groups;for(let O=0,Y=q.length;O<Y;O++){const k=q[O],C=B[k.materialIndex];if(C&&C.visible){const te=M(w,C,P,I);w.onBeforeShadow(i,w,g,y,L,te,k),i.renderBufferDirect(y,null,L,te,w,k),w.onAfterShadow(i,w,g,y,L,te,k)}}}else if(B.visible){const q=M(w,B,P,I);w.onBeforeShadow(i,w,g,y,L,q,null),i.renderBufferDirect(y,null,L,q,w,null),w.onAfterShadow(i,w,g,y,L,q,null)}}const V=w.children;for(let L=0,B=V.length;L<B;L++)S(V[L],g,y,P,A,I)}function b(w){w.target.removeEventListener("dispose",b);for(const y in c){const P=c[y],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function RC(i,e){function t(){let D=!1;const Q=new Nt;let J=null;const he=new Nt(0,0,0,0);return{setMask:function(le){J!==le&&!D&&(i.colorMask(le,le,le,le),J=le)},setLocked:function(le){D=le},setClear:function(le,pe,oe,me,se){se===!0&&(le*=me,pe*=me,oe*=me),Q.set(le,pe,oe,me),he.equals(Q)===!1&&(i.clearColor(le,pe,oe,me),he.copy(Q))},reset:function(){D=!1,J=null,he.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,J=null,he=null,le=null;return{setReversed:function(pe){if(Q!==pe){const oe=e.get("EXT_clip_control");pe?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Q=pe;const me=le;le=null,this.setClear(me)}},getReversed:function(){return Q},setTest:function(pe){pe?_e(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(pe){J!==pe&&!D&&(i.depthMask(pe),J=pe)},setFunc:function(pe){if(Q&&(pe=sT[pe]),he!==pe){switch(pe){case Vf:i.depthFunc(i.NEVER);break;case Wf:i.depthFunc(i.ALWAYS);break;case Xf:i.depthFunc(i.LESS);break;case Io:i.depthFunc(i.LEQUAL);break;case qf:i.depthFunc(i.EQUAL);break;case Yf:i.depthFunc(i.GEQUAL);break;case $f:i.depthFunc(i.GREATER);break;case Kf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=pe}},setLocked:function(pe){D=pe},setClear:function(pe){le!==pe&&(le=pe,Q&&(pe=1-pe),i.clearDepth(pe))},reset:function(){D=!1,J=null,he=null,le=null,Q=!1}}}function r(){let D=!1,Q=null,J=null,he=null,le=null,pe=null,oe=null,me=null,se=null;return{setTest:function(ne){D||(ne?_e(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ne){Q!==ne&&!D&&(i.stencilMask(ne),Q=ne)},setFunc:function(ne,xe,ie){(J!==ne||he!==xe||le!==ie)&&(i.stencilFunc(ne,xe,ie),J=ne,he=xe,le=ie)},setOp:function(ne,xe,ie){(pe!==ne||oe!==xe||me!==ie)&&(i.stencilOp(ne,xe,ie),pe=ne,oe=xe,me=ie)},setLocked:function(ne){D=ne},setClear:function(ne){se!==ne&&(i.clearStencil(ne),se=ne)},reset:function(){D=!1,Q=null,J=null,he=null,le=null,pe=null,oe=null,me=null,se=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,_=[],x=null,p=!1,m=null,v=null,M=null,S=null,b=null,w=null,g=null,y=new ct(0,0,0),P=0,A=!1,I=null,N=null,V=null,L=null,B=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Y=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=Y>=1):k.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=Y>=2);let C=null,te={};const ye=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Z=new Nt().fromArray(ye),fe=new Nt().fromArray(Fe);function Me(D,Q,J,he){const le=new Uint8Array(4),pe=i.createTexture();i.bindTexture(D,pe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<J;oe++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Q+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return pe}const be={};be[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Io),K(!1),Ze(cm),_e(i.CULL_FACE),ut(da);function _e(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ne(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function gt(D,Q){return f[D]!==Q?(i.bindFramebuffer(D,Q),f[D]=Q,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(D,Q){let J=_,he=!1;if(D){J=d.get(Q),J===void 0&&(J=[],d.set(Q,J));const le=D.textures;if(J.length!==le.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,oe=le.length;pe<oe;pe++)J[pe]=i.COLOR_ATTACHMENT0+pe;J.length=le.length,he=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,he=!0);he&&i.drawBuffers(J)}function He(D){return x!==D?(i.useProgram(D),x=D,!0):!1}const Le={[ta]:i.FUNC_ADD,[Ab]:i.FUNC_SUBTRACT,[Rb]:i.FUNC_REVERSE_SUBTRACT};Le[Cb]=i.MIN,Le[Pb]=i.MAX;const Oe={[Db]:i.ZERO,[Lb]:i.ONE,[Ib]:i.SRC_COLOR,[ox]:i.SRC_ALPHA,[zb]:i.SRC_ALPHA_SATURATE,[Fb]:i.DST_COLOR,[Ub]:i.DST_ALPHA,[Nb]:i.ONE_MINUS_SRC_COLOR,[lx]:i.ONE_MINUS_SRC_ALPHA,[Bb]:i.ONE_MINUS_DST_COLOR,[Ob]:i.ONE_MINUS_DST_ALPHA,[kb]:i.CONSTANT_COLOR,[Hb]:i.ONE_MINUS_CONSTANT_COLOR,[Gb]:i.CONSTANT_ALPHA,[Vb]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(D,Q,J,he,le,pe,oe,me,se,ne){if(D===da){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),D!==wb){if(D!==m||ne!==A){if((v!==ta||b!==ta)&&(i.blendEquation(i.FUNC_ADD),v=ta,b=ta),ne)switch(D){case vo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case um:i.blendFunc(i.ONE,i.ONE);break;case fm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dm:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",D);break}else switch(D){case vo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case um:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fm:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dm:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",D);break}M=null,S=null,w=null,g=null,y.set(0,0,0),P=0,m=D,A=ne}return}le=le||Q,pe=pe||J,oe=oe||he,(Q!==v||le!==b)&&(i.blendEquationSeparate(Le[Q],Le[le]),v=Q,b=le),(J!==M||he!==S||pe!==w||oe!==g)&&(i.blendFuncSeparate(Oe[J],Oe[he],Oe[pe],Oe[oe]),M=J,S=he,w=pe,g=oe),(me.equals(y)===!1||se!==P)&&(i.blendColor(me.r,me.g,me.b,se),y.copy(me),P=se),m=D,A=!1}function at(D,Q){D.side===cr?Ne(i.CULL_FACE):_e(i.CULL_FACE);let J=D.side===Kn;Q&&(J=!J),K(J),D.blending===vo&&D.transparent===!1?ut(da):ut(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),St(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Ze(D){D!==Eb?(_e(i.CULL_FACE),D!==N&&(D===cm?i.cullFace(i.BACK):D===bb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),N=D}function Xt(D){D!==V&&(O&&i.lineWidth(D),V=D)}function St(D,Q,J){D?(_e(i.POLYGON_OFFSET_FILL),(L!==Q||B!==J)&&(L=Q,B=J,a.getReversed()&&(Q=-Q,J=-J),i.polygonOffset(Q,J))):Ne(i.POLYGON_OFFSET_FILL)}function nt(D){D?_e(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Ft(D){D===void 0&&(D=i.TEXTURE0+q-1),C!==D&&(i.activeTexture(D),C=D)}function Ht(D,Q,J){J===void 0&&(C===null?J=i.TEXTURE0+q-1:J=C);let he=te[J];he===void 0&&(he={type:void 0,texture:void 0},te[J]=he),(he.type!==D||he.texture!==Q)&&(C!==J&&(i.activeTexture(J),C=J),i.bindTexture(D,Q||be[D]),he.type=D,he.texture=Q)}function F(){const D=te[C];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function ze(){try{i.texSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function de(){try{i.texSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function Be(){try{i.texStorage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function R(){try{i.texStorage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function E(){try{i.texImage2D(...arguments)}catch(D){pt("WebGLState:",D)}}function H(){try{i.texImage3D(...arguments)}catch(D){pt("WebGLState:",D)}}function ae(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function re(D,Q){h[D]!==Q&&(i.pixelStorei(D,Q),h[D]=Q)}function ue(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function ge(D){fe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),fe.copy(D))}function G(D,Q){let J=c.get(Q);J===void 0&&(J=new WeakMap,c.set(Q,J));let he=J.get(D);he===void 0&&(he=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,he,he),J.set(D,he))}function ee(D,Q,J){const le=c.get(Q).get(D);l[le]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,le,J),l[le]=J)}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,te={},f={},l={},d=new WeakMap,_=[],x=null,p=!1,m=null,v=null,M=null,S=null,b=null,w=null,g=null,y=new ct(0,0,0),P=0,A=!1,I=null,N=null,V=null,L=null,B=null,Z.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_e,disable:Ne,bindFramebuffer:gt,drawBuffers:Ae,useProgram:He,setBlending:ut,setMaterial:at,setFlipSided:K,setCullFace:Ze,setLineWidth:Xt,setPolygonOffset:St,setScissorTest:nt,activeTexture:Ft,bindTexture:Ht,unbindTexture:F,compressedTexImage2D:dt,compressedTexImage3D:ot,texImage2D:E,texImage3D:H,pixelStorei:re,getParameter:ae,updateUBOMapping:G,uniformBlockBinding:ee,texStorage2D:Be,texStorage3D:R,texSubImage2D:ze,texSubImage3D:de,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ie,scissor:ue,viewport:ge,reset:ce}}function CC(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,u=new WeakMap,h=new Set;let f;const d=new WeakMap,_=new Set,x=new FinalizationRegistry(R=>_.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,E){return p?new OffscreenCanvas(R,E):Cc("canvas")}function v(R,E,H){let ae=1;const re=Be(R);if((re.width>H||re.height>H)&&(ae=H/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ue=Math.floor(ae*re.width),ge=Math.floor(ae*re.height);f===void 0&&(f=m(ue,ge));const G=E?m(ue,ge):f;return G.width=ue,G.height=ge,G.getContext("2d").drawImage(R,0,0,ue,ge),ke("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ue+"x"+ge+")."),G}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),R;return R}function M(R){return R.generateMipmaps}function S(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,E,H,ae,re,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;ae&&(ge=e.get("EXT_texture_norm16"),ge||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=E;if(E===i.RED&&(H===i.FLOAT&&(G=i.R32F),H===i.HALF_FLOAT&&(G=i.R16F),H===i.UNSIGNED_BYTE&&(G=i.R8),H===i.UNSIGNED_SHORT&&ge&&(G=ge.R16_EXT),H===i.SHORT&&ge&&(G=ge.R16_SNORM_EXT)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.R8UI),H===i.UNSIGNED_SHORT&&(G=i.R16UI),H===i.UNSIGNED_INT&&(G=i.R32UI),H===i.BYTE&&(G=i.R8I),H===i.SHORT&&(G=i.R16I),H===i.INT&&(G=i.R32I)),E===i.RG&&(H===i.FLOAT&&(G=i.RG32F),H===i.HALF_FLOAT&&(G=i.RG16F),H===i.UNSIGNED_BYTE&&(G=i.RG8),H===i.UNSIGNED_SHORT&&ge&&(G=ge.RG16_EXT),H===i.SHORT&&ge&&(G=ge.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RG8UI),H===i.UNSIGNED_SHORT&&(G=i.RG16UI),H===i.UNSIGNED_INT&&(G=i.RG32UI),H===i.BYTE&&(G=i.RG8I),H===i.SHORT&&(G=i.RG16I),H===i.INT&&(G=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RGB8UI),H===i.UNSIGNED_SHORT&&(G=i.RGB16UI),H===i.UNSIGNED_INT&&(G=i.RGB32UI),H===i.BYTE&&(G=i.RGB8I),H===i.SHORT&&(G=i.RGB16I),H===i.INT&&(G=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),H===i.UNSIGNED_INT&&(G=i.RGBA32UI),H===i.BYTE&&(G=i.RGBA8I),H===i.SHORT&&(G=i.RGBA16I),H===i.INT&&(G=i.RGBA32I)),E===i.RGB&&(H===i.UNSIGNED_SHORT&&ge&&(G=ge.RGB16_EXT),H===i.SHORT&&ge&&(G=ge.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),E===i.RGBA){const ee=ue?Rc:it.getTransfer(re);H===i.FLOAT&&(G=i.RGBA32F),H===i.HALF_FLOAT&&(G=i.RGBA16F),H===i.UNSIGNED_BYTE&&(G=ee===vt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ge&&(G=ge.RGBA16_EXT),H===i.SHORT&&ge&&(G=ge.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function g(R,E){let H;return R?E===null||E===Ji||E===Ea?H=i.DEPTH24_STENCIL8:E===Xi?H=i.DEPTH32F_STENCIL8:E===Uo&&(H=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ji||E===Ea?H=i.DEPTH_COMPONENT24:E===Xi?H=i.DEPTH_COMPONENT32F:E===Uo&&(H=i.DEPTH_COMPONENT16),H}function y(R,E){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==Vn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function P(R){const E=new WeakRef(R);n.get(R).__ref=E,_.add(E),x.register(R,E,E)}function A(R){const E=n.get(R).__ref;E!==void 0&&(_.delete(E),x.unregister(E))}function I(R){V(R.target)}function N(R){L(R.target)}function V(R){R.removeEventListener("dispose",I),A(R),q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function L(R){R.removeEventListener("dispose",N),A(R),Y(R)}function B(){for(const R of _){const E=R.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):V(E))}_.clear(),h.clear()}function q(R){const E=n.get(R);if(E.__webglInit===void 0)return;const H=R.source,ae=d.get(H);if(ae){const re=ae[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(R),Object.keys(ae).length===0&&d.delete(H)}n.remove(R)}function O(R){const E=n.get(R);i.deleteTexture(E.__webglTexture);const H=R.source,ae=d.get(H);delete ae[E.__cacheKey],a.memory.textures--}function Y(R){const E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();const H=R.depthTexture;if(H&&H.renderTarget===R&&V(H),R.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let ue=0;ue<E.__webglFramebuffer[re].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[re][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)i.deleteFramebuffer(E.__webglFramebuffer[re]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ae=R.textures;for(let re=0,ue=ae.length;re<ue;re++){const ge=n.get(ae[re]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ae[re])}n.remove(R)}let k=0;function C(){k=0}function te(){return k}function ye(R){k=R}function Fe(){const R=k;return R>=r.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,R}function Z(R){const E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function fe(R,E){const H=n.get(R);if(R.isVideoTexture&&ft(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){const ae=R.image;if(ae===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{at(H,R,E);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function Me(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){at(H,R,E);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function be(R,E){const H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){at(H,R,E);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function _e(R,E){const H=n.get(R);if(R.version>0&&H.__version!==R.version){K(H,R,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const Ne={[Zf]:i.REPEAT,[fr]:i.CLAMP_TO_EDGE,[Jf]:i.MIRRORED_REPEAT},gt={[_n]:i.NEAREST,[qb]:i.NEAREST_MIPMAP_NEAREST,[_l]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[bu]:i.LINEAR_MIPMAP_NEAREST,[Nr]:i.LINEAR_MIPMAP_LINEAR},Ae={[Zb]:i.NEVER,[Ax]:i.ALWAYS,[Jb]:i.LESS,[Tx]:i.LEQUAL,[Qb]:i.EQUAL,[wx]:i.GEQUAL,[jb]:i.GREATER,[eT]:i.NOTEQUAL};function He(R,E){if(E.type===Xi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Vn||E.magFilter===bu||E.magFilter===_l||E.magFilter===Nr||E.minFilter===Vn||E.minFilter===bu||E.minFilter===_l||E.minFilter===Nr)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ne[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ne[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ne[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,gt[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,gt[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ae[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==_l&&E.minFilter!==Nr||E.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Le(R,E){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",I),P(E));const ae=E.source;let re=d.get(ae);re===void 0&&(re={},d.set(ae,re));const ue=Z(E);if(ue!==R.__cacheKey){re[ue]===void 0&&(re[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),re[ue].usedTimes++;const ge=re[R.__cacheKey];ge!==void 0&&(re[R.__cacheKey].usedTimes--,ge.usedTimes===0&&O(E)),R.__cacheKey=ue,R.__webglTexture=re[ue].texture}return H}function Oe(R,E,H){return Math.floor(Math.floor(R/H)/E)}function ut(R,E,H,ae){const ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,H,ae,E.data);else{ue.sort((D,Q)=>D.start-Q.start);let ge=0;for(let D=1;D<ue.length;D++){const Q=ue[ge],J=ue[D],he=Q.start+Q.count,le=Oe(J.start,E.width,4),pe=Oe(Q.start,E.width,4);J.start<=he+1&&le===pe&&Oe(J.start+J.count-1,E.width,4)===le?Q.count=Math.max(Q.count,J.start+J.count-Q.start):(++ge,ue[ge]=J)}ue.length=ge+1;const G=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let D=0,Q=ue.length;D<Q;D++){const J=ue[D],he=Math.floor(J.start/4),le=Math.ceil(J.count/4),pe=he%E.width,oe=Math.floor(he/E.width),me=le,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,pe,oe,me,se,H,ae,E.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function at(R,E,H){let ae=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ae=i.TEXTURE_3D);const re=Le(R,E),ue=E.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+H);const ge=n.get(ue);if(ue.version!==ge.__version||re===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const se=it.getPrimaries(it.workingColorSpace),ne=E.colorSpace===Rr?null:it.getPrimaries(E.colorSpace),xe=E.colorSpace===Rr||se===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,r.maxTextureSize);ee=Ie(E,ee);const ce=s.convert(E.format,E.colorSpace),D=s.convert(E.type);let Q=w(E.internalFormat,ce,D,E.normalized,E.colorSpace,E.isVideoTexture);He(ae,E);let J;const he=E.mipmaps,le=E.isVideoTexture!==!0,pe=ge.__version===void 0||re===!0,oe=ue.dataReady,me=y(E,ee);if(E.isDepthTexture)Q=g(E.format===Ur,E.type),pe&&(le?t.texStorage2D(i.TEXTURE_2D,1,Q,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Q,ee.width,ee.height,0,ce,D,null));else if(E.isDataTexture)if(he.length>0){le&&pe&&t.texStorage2D(i.TEXTURE_2D,me,Q,he[0].width,he[0].height);for(let se=0,ne=he.length;se<ne;se++)J=he[se],le?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,D,J.data):t.texImage2D(i.TEXTURE_2D,se,Q,J.width,J.height,0,ce,D,J.data);E.generateMipmaps=!1}else le?(pe&&t.texStorage2D(i.TEXTURE_2D,me,Q,ee.width,ee.height),oe&&ut(E,ee,ce,D)):t.texImage2D(i.TEXTURE_2D,0,Q,ee.width,ee.height,0,ce,D,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Q,he[0].width,he[0].height,ee.depth);for(let se=0,ne=he.length;se<ne;se++)if(J=he[se],E.format!==qi)if(ce!==null)if(le){if(oe)if(E.layerUpdates.size>0){const xe=Bm(J.width,J.height,E.format,E.type);for(const ie of E.layerUpdates){const Te=J.data.subarray(ie*xe/J.data.BYTES_PER_ELEMENT,(ie+1)*xe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ie,J.width,J.height,1,ce,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,ee.depth,ce,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Q,J.width,J.height,ee.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,J.width,J.height,ee.depth,ce,D,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Q,J.width,J.height,ee.depth,0,ce,D,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&pe&&t.texStorage2D(i.TEXTURE_2D,me,Q,he[0].width,he[0].height);for(let se=0,ne=he.length;se<ne;se++)J=he[se],E.format!==qi?ce!==null?le?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,J.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Q,J.width,J.height,0,J.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,J.width,J.height,ce,D,J.data):t.texImage2D(i.TEXTURE_2D,se,Q,J.width,J.height,0,ce,D,J.data)}else if(E.isDataArrayTexture)if(le){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Q,ee.width,ee.height,ee.depth),oe)if(E.layerUpdates.size>0){const se=Bm(ee.width,ee.height,E.format,E.type);for(const ne of E.layerUpdates){const xe=ee.data.subarray(ne*se/ee.data.BYTES_PER_ELEMENT,(ne+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ee.width,ee.height,1,ce,D,xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,D,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,ee.width,ee.height,ee.depth,0,ce,D,ee.data);else if(E.isData3DTexture)le?(pe&&t.texStorage3D(i.TEXTURE_3D,me,Q,ee.width,ee.height,ee.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,D,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Q,ee.width,ee.height,ee.depth,0,ce,D,ee.data);else if(E.isFramebufferTexture){if(pe)if(le)t.texStorage2D(i.TEXTURE_2D,me,Q,ee.width,ee.height);else{let se=ee.width,ne=ee.height;for(let xe=0;xe<me;xe++)t.texImage2D(i.TEXTURE_2D,xe,Q,se,ne,0,ce,D,null),se>>=1,ne>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),ee.parentNode!==se){se.appendChild(ee),h.add(E),se.onpaint=ne=>{const xe=ne.changedElements;for(const ie of h)xe.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const xe=i.RGBA,ie=i.RGBA,Te=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xe,ie,Te,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(le&&pe){const se=Be(he[0]);t.texStorage2D(i.TEXTURE_2D,me,Q,se.width,se.height)}for(let se=0,ne=he.length;se<ne;se++)J=he[se],le?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ce,D,J):t.texImage2D(i.TEXTURE_2D,se,Q,ce,D,J);E.generateMipmaps=!1}else if(le){if(pe){const se=Be(ee);t.texStorage2D(i.TEXTURE_2D,me,Q,se.width,se.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,D,ee)}else t.texImage2D(i.TEXTURE_2D,0,Q,ce,D,ee);M(E)&&E.mipmapsAutoUpdate===!0&&S(ae),ge.__version=ue.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function K(R,E,H){if(E.image.length!==6)return;const ae=Le(R,E),re=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);const ue=n.get(re);if(re.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);const ge=it.getPrimaries(it.workingColorSpace),G=E.colorSpace===Rr?null:it.getPrimaries(E.colorSpace),ee=E.colorSpace===Rr||ge===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const ce=E.isCompressedTexture||E.image[0].isCompressedTexture,D=E.image[0]&&E.image[0].isDataTexture,Q=[];for(let ie=0;ie<6;ie++)!ce&&!D?Q[ie]=v(E.image[ie],!0,r.maxCubemapSize):Q[ie]=D?E.image[ie].image:E.image[ie],Q[ie]=Ie(E,Q[ie]);const J=Q[0],he=s.convert(E.format,E.colorSpace),le=s.convert(E.type);let pe=w(E.internalFormat,he,le,E.normalized,E.colorSpace);const oe=E.isVideoTexture!==!0,me=ue.__version===void 0||ae===!0,se=re.dataReady;let ne=y(E,J);He(i.TEXTURE_CUBE_MAP,E);let xe;if(E.isDepthTexture){if(pe=g(E.format===Ur,E.type),me)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let ie=0;ie<6;ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,J.width,J.height,0,he,le,null)}else if(ce){oe&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,pe,J.width,J.height);for(let ie=0;ie<6;ie++){xe=Q[ie].mipmaps;for(let Te=0;Te<xe.length;Te++){const Je=xe[Te];E.format!==qi?he!==null?oe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Je.width,Je.height,he,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,pe,Je.width,Je.height,0,Je.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,0,0,Je.width,Je.height,he,le,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te,pe,Je.width,Je.height,0,he,le,Je.data)}}}else{if(xe=E.mipmaps,oe&&me){xe.length>0&&ne++;const ie=Be(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ne,pe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(D){oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Q[ie].width,Q[ie].height,he,le,Q[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,Q[ie].width,Q[ie].height,0,he,le,Q[ie].data);for(let Te=0;Te<xe.length;Te++){const Ve=xe[Te].image[ie].image;oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,Ve.width,Ve.height,he,le,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,pe,Ve.width,Ve.height,0,he,le,Ve.data)}}else{oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,he,le,Q[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,pe,he,le,Q[ie]);for(let Te=0;Te<xe.length;Te++){const Je=xe[Te];oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,0,0,he,le,Je.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Te+1,pe,he,le,Je.image[ie])}}}M(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ue.__version=re.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Ze(R,E,H,ae,re,ue){const ge=s.convert(H.format,H.colorSpace),G=s.convert(H.type),ee=w(H.internalFormat,ge,G,H.normalized,H.colorSpace),ce=n.get(E),D=n.get(H);if(D.__renderTarget=E,!ce.__hasExternalTextures){const Q=Math.max(1,E.width>>ue),J=Math.max(1,E.height>>ue);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ue,ee,Q,J,E.depth,0,ge,G,null):t.texImage2D(re,ue,ee,Q,J,0,ge,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,D.__webglTexture,0,ze(E)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,D.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(R,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){const ae=E.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,ue=g(E.stencilBuffer,re),ge=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(E),ue,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,R)}else{const ae=E.textures;for(let re=0;re<ae.length;re++){const ue=ae[re],ge=s.convert(ue.format,ue.colorSpace),G=s.convert(ue.type),ee=w(ue.internalFormat,ge,G,ue.normalized,ue.colorSpace);de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(E),ee,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(R,E,H){const ae=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(E.depthTexture);re.__renderTarget=E;const ue=ae?E.depthTexture.image[0]:E.depthTexture.image;(!re.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),ae?_e(E.depthTexture,0):fe(E.depthTexture,0);const ge=re.__webglTexture,G=ze(E),ee=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ce=E.depthTexture.format===Ur?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===qr)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,ge,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,ge,0);else if(E.depthTexture.format===Ur)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ee,ge,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ce,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(R){const E=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){const ae=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ae){const re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=ae}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)St(E.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?St(E.__webglFramebuffer[0],R,0):St(E.__webglFramebuffer,R,0);else if(H){E.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ae]),E.__webglDepthbuffer[ae]===void 0)E.__webglDepthbuffer[ae]=i.createRenderbuffer(),Xt(E.__webglDepthbuffer[ae],R,!1);else{const re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Xt(E.__webglDepthbuffer,R,!1);else{const re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,E,H){const ae=n.get(R);E!==void 0&&Ze(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&nt(R)}function Ht(R){const E=R.texture,H=n.get(R),ae=n.get(E);R.addEventListener("dispose",N),P(R);const re=R.textures,ue=R.isWebGLCubeRenderTarget===!0,ge=re.length>1;if(ge||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=E.version,a.memory.textures++),ue){H.__webglFramebuffer=[];for(let G=0;G<6;G++)if(E.mipmaps.length>0){H.__webglFramebuffer[G]=[];for(let ee=0;ee<E.mipmaps.length;ee++)H.__webglFramebuffer[G][ee]=i.createFramebuffer()}else H.__webglFramebuffer[G]=i.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let G=0;G<E.mipmaps.length;G++)H.__webglFramebuffer[G]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ge)for(let G=0,ee=re.length;G<ee;G++){const ce=n.get(re[G]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&de(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let G=0;G<re.length;G++){const ee=re[G];H.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);const ce=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),Q=w(ee.internalFormat,ce,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=ze(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,Q,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,H.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),He(i.TEXTURE_CUBE_MAP,E);for(let G=0;G<6;G++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Ze(H.__webglFramebuffer[G][ee],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ee);else Ze(H.__webglFramebuffer[G],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);M(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let G=0,ee=re.length;G<ee;G++){const ce=re[G],D=n.get(ce);let Q=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),He(Q,ce),Ze(H.__webglFramebuffer,R,ce,i.COLOR_ATTACHMENT0+G,Q,0),M(ce)&&S(Q)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(G=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,ae.__webglTexture),He(G,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)Ze(H.__webglFramebuffer[ee],R,E,i.COLOR_ATTACHMENT0,G,ee);else Ze(H.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,G,0);M(E)?S(G):E.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&nt(R)}function F(R){const E=R.textures;for(let H=0,ae=E.length;H<ae;H++){const re=E[H];if(M(re)&&re.mipmapsAutoUpdate===!0){const ue=b(R),ge=n.get(re).__webglTexture;t.bindTexture(ue,ge),S(ue),t.unbindTexture()}}}const dt=[];function ot(R){if(R.samples>0){if(de(R)===!1){const E=R.textures,H=R.width,ae=R.height;let re=i.COLOR_BUFFER_BIT;const ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(R),G=E.length>1;if(G)for(let ce=0;ce<E.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ce]);const D=n.get(E[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,re,i.NEAREST),l===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&dt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let ce=0;ce<E.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ce]);const D=n.get(E[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ze(R){return Math.min(r.maxSamples,R.samples)}function de(R){const E=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ft(R){const E=a.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Ie(R,E){const H=R.colorSpace,ae=R.format,re=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ac&&H!==Rr&&(it.getTransfer(H)===vt?(ae!==qi||re!==ai)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",H)),E}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=C,this.getTextureUnits=te,this.setTextureUnits=ye,this.setTexture2D=fe,this.setTexture2DArray=Me,this.setTexture3D=be,this.setTextureCube=_e,this.rebindTextures=Ft,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=de,this.dispose=B}function PC(i,e){function t(n,r=Rr){let s;const a=it.getTransfer(r);if(n===ai)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mx)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xx)return i.BYTE;if(n===vx)return i.SHORT;if(n===Uo)return i.UNSIGNED_SHORT;if(n===Ph)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Xi)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===yx)return i.ALPHA;if(n===Ex)return i.RGB;if(n===qi)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===Ur)return i.DEPTH_STENCIL;if(n===bx)return i.RED;if(n===Ih)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Nh)return i.RG_INTEGER;if(n===Uh)return i.RGBA_INTEGER;if(n===ec||n===tc||n===nc||n===ic)if(a===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ec)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qf||n===jf||n===ed||n===td)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Qf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ed)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===td)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nd||n===id||n===rd||n===sd||n===ad||n===Tc||n===od)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nd||n===id)return a===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===rd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sd)return s.COMPRESSED_R11_EAC;if(n===ad)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Tc)return s.COMPRESSED_RG11_EAC;if(n===od)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ld||n===cd||n===ud||n===fd||n===dd||n===hd||n===pd||n===md||n===_d||n===gd||n===xd||n===vd||n===Sd||n===Md)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ld)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ud)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===md)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_d)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sd)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Md)return a===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yd||n===Ed||n===bd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yd)return a===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Td||n===wd||n===wc||n===Ad)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Td)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ad)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ea?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const DC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,LC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class IC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ox(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ls({vertexShader:DC,fragmentShader:LC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pi(new Zc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NC extends Us{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const x=typeof XRWebGLBinding<"u",p=new IC,m={},v=t.getContextAttributes();let M=null,S=null;const b=[],w=[],g=new je;let y=null,P=null;const A=new vi;A.viewport=new Nt;const I=new vi;I.viewport=new Nt;const N=[A,I],V=new qT;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Iu,b[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Iu,b[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=b[Z];return fe===void 0&&(fe=new Iu,b[Z]=fe),fe.getHandSpace()};function q(Z){const fe=w.indexOf(Z.inputSource);if(fe===-1)return;const Me=b[fe];Me!==void 0&&(Me.update(Z.inputSource,Z.frame,c||a),Me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<b.length;Z++){const fe=w[Z];fe!==null&&(w[Z]=null,b[Z].disconnect(fe))}L=null,B=null,p.reset();for(const Z in m)delete m[Z];if(e.setRenderTarget(M),d=null,f=null,h=null,r=null,S=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),P!==null){const Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,be=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=v.stencil?Ur:qr,be=v.stencil?Ea:Ji);const Ne={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ki(f.textureWidth,f.textureHeight,{format:qi,type:ai,depthTexture:new ba(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ki(d.framebufferWidth,d.framebufferHeight,{format:qi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Fe.setContext(r),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(Z){for(let fe=0;fe<Z.removed.length;fe++){const Me=Z.removed[fe],be=w.indexOf(Me);be>=0&&(w[be]=null,b[be].disconnect(Me))}for(let fe=0;fe<Z.added.length;fe++){const Me=Z.added[fe];let be=w.indexOf(Me);if(be===-1){for(let Ne=0;Ne<b.length;Ne++)if(Ne>=w.length){w.push(Me),be=Ne;break}else if(w[Ne]===null){w[Ne]=Me,be=Ne;break}if(be===-1)break}const _e=b[be];_e&&_e.connect(Me)}}function k(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let fe=Z.near,Me=Z.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(Me=p.depthFar)),V.near=I.near=A.near=fe,V.far=I.far=A.far=Me,(L!==V.near||B!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,B=V.far),V.layers.mask=Z.layers.mask|6,A.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;const be=Z.parent,_e=V.cameras;k(V,be);for(let Ne=0;Ne<_e.length;Ne++)k(_e[Ne],be);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),C(Z,V,be)};function C(Z,fe,Me){Me===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Cd*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(Z){return m[Z]};let te=null;function ye(Z,fe){if(u=fe.getViewerPose(c||a),_=fe,u!==null){const Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let be=!1;Me.length!==V.cameras.length&&(V.cameras.length=0,be=!0);for(let Ae=0;Ae<Me.length;Ae++){const He=Me[Ae];let Le=null;if(d!==null)Le=d.getViewport(He);else{const ut=h.getViewSubImage(f,He);Le=ut.viewport,Ae===0&&(e.setRenderTargetTextures(S,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(S))}let Oe=N[Ae];Oe===void 0&&(Oe=new vi,Oe.layers.enable(Ae),Oe.viewport=new Nt,N[Ae]=Oe),Oe.matrix.fromArray(He.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(He.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(Le.x,Le.y,Le.width,Le.height),Ae===0&&(V.matrix.copy(Oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),be===!0&&V.cameras.push(Oe)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const Ae=h.getDepthInformation(Me[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,r.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ae=0;Ae<Me.length;Ae++){const He=Me[Ae].camera;if(He){let Le=m[He];Le||(Le=new Ox,m[He]=Le);const Oe=h.getCameraImage(He);Le.sourceTexture=Oe}}}}for(let Me=0;Me<b.length;Me++){const be=w[Me],_e=b[Me];be!==null&&_e!==void 0&&_e.update(be,fe,c||a)}te&&te(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}const Fe=new Hx;Fe.setAnimationLoop(ye),this.setAnimationLoop=function(Z){te=Z},this.dispose=function(){}}}const UC=new Ot,Jx=new Ge;Jx.set(-1,0,0,0,1,0,0,0,1);function OC(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fx(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,M,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),M=v.envMap,S=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(UC.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Jx),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function FC(i,e,t,n){let r={},s={};function a(v,M){const S=M.program;n.uniformBlockBinding(v,S,r[v.id])}function o(v,M){let S=r[v.id];S===void 0&&(_(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",p));const b=M.program;n.updateUBOMapping(v,b);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const M=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){const M=r[v.id],S=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,g=S.length;w<g;w++){const y=S[w];if(Array.isArray(y))for(let P=0,A=y.length;P<A;P++)u(y[P],w,P,b);else u(y,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,M,S,b){if(f(v,M,S,b)===!0){const w=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let P=0;P<g.length;P++){const A=g[P],I=x(A,!0);h(A,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function h(v,M,S){typeof v=="number"||typeof v=="boolean"?M[S]=v:v.isMatrix3?(M[S]=v.elements[0],M[S+1]=v.elements[1],M[S+2]=v.elements[2],M[S+3]=0,M[S+4]=v.elements[3],M[S+5]=v.elements[4],M[S+6]=v.elements[5],M[S+7]=0,M[S+8]=v.elements[6],M[S+9]=v.elements[7],M[S+10]=v.elements[8],M[S+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-S),S):v.toArray(M,S)}function f(v,M,S,b){const w=v.value,g=M+"_"+S;if(Array.isArray(w)){b[g]===void 0&&(b[g]=[]);const y=b[g];let P=!1;for(let A=0;A<w.length;A++)d(w[A],y,A)===!0&&(P=!0);return P}return d(w,b,g)}function d(v,M,S){if(M[S]===void 0)return typeof v=="number"||typeof v=="boolean"?M[S]=v:ArrayBuffer.isView(v)?M[S]=v.slice():M[S]=v.clone(),!0;{const b=M[S];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function _(v){const M=v.uniforms;let S=0;const b=16;for(let g=0,y=M.length;g<y;g++){const P=Array.isArray(M[g])?M[g]:[M[g]];for(let A=0,I=P.length;A<I;A++){const N=P[A],V=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[g])||Array.isArray(N.value);let B=S;for(let O=0,Y=V.length;O<Y;O++){const k=V[O],C=x(k,L),te=S%b,ye=te%C.boundary,Fe=te+ye;S+=ye,Fe!==0&&b-Fe<C.storage&&(S+=b-Fe),O===0&&(B=S),S+=C.storage}const q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((S-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}const w=S%b;return w>0&&(S+=b-w),v.__size=S,v.__cache={},this}function x(v,M){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:m}}const BC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Oi=null;function zC(){return Oi===null&&(Oi=new IT(BC,16,16,Ds,Qi),Oi.name="DFG_LUT",Oi.minFilter=Vn,Oi.magFilter=Vn,Oi.wrapS=fr,Oi.wrapT=fr,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}class kC{constructor(e={}){const{canvas:t=iT(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ai}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=d,p=new Set([Uh,Nh,Ih]),m=new Set([ai,Ji,Uo,Ea,Dh,Lh]),v=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const g=[],y=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,N=null,V=null,L=null,B=null;this._outputColorSpace=_i;let q=0,O=0,Y=null,k=-1,C=null;const te=new Nt,ye=new Nt;let Fe=null;const Z=new ct(0);let fe=0,Me=t.width,be=t.height,_e=1,Ne=null,gt=null;const Ae=new Nt(0,0,Me,be),He=new Nt(0,0,Me,be);let Le=!1;const Oe=new Fo,ut=new zh;let at=!1,K=!1;const Ze=new Ot,Xt=new W,St=new Nt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Ht(){return Y===null?_e:1}let F=n;function dt(T,U){return t.getContext(T,U)}let ot,ze,de,ft,Ie,Be,R,E,H,ae,re,ue,ge,G,ee,ce,D,Q,J,he,le,pe,oe;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ch}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ie,!1),F===null){const U="webgl2";if(F=dt(U,T),F===null)throw dt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(T){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),pt("WebGLRenderer: "+T.message),T}function me(){ot=new V1(F),ot.init(),le=new PC(F,ot),ze=new L1(F,ot,e,le),de=new RC(F,ot),ze.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),V=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),ft=new q1(F),Ie=new pC,Be=new CC(F,ot,de,Ie,ze,le,ft),R=new G1(A),E=new $T(F),pe=new P1(F,E),H=new W1(F,E,ft,pe),ae=new $1(F,H,E,pe,ft),Q=new Y1(F,ze,Be),ee=new I1(Ie),re=new hC(A,R,ot,ze,pe,ee),ue=new OC(A,Ie),ge=new _C,G=new yC(ot),D=new C1(A,R,de,ae,_,l),ce=new AC(A,ae,ze),oe=new FC(F,ft,ze,de),J=new D1(F,ot,ft),he=new X1(F,ot,ft),ft.programs=re.programs,A.capabilities=ze,A.extensions=ot,A.properties=Ie,A.renderLists=ge,A.shadowMap=ce,A.state=de,A.info=ft}x!==ai&&(P=new Z1(x,t.width,t.height,o,r,s));const se=new NC(A,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(Me,be,!1))},this.getSize=function(T){return T.set(Me,be)},this.setSize=function(T,U,$=!0){if(se.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=T,be=U,t.width=Math.floor(T*_e),t.height=Math.floor(U*_e),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Me*_e,be*_e).floor()},this.setDrawingBufferSize=function(T,U,$){Me=T,be=U,_e=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(x===ai){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,U,$,z){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,U,$,z),de.viewport(te.copy(Ae).multiplyScalar(Ht()).round())},this.getScissor=function(T){return T.copy(He)},this.setScissor=function(T,U,$,z){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,U,$,z),de.scissor(ye.copy(He).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){de.setScissorTest(Le=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){gt=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let z=0;if(T){let X=!1;if(Y!==null){const Se=Y.texture.format;X=p.has(Se)}if(X){const Se=Y.texture.type,Ce=m.has(Se),ve=D.getClearColor(),we=D.getClearAlpha(),Ue=ve.r,We=ve.g,et=ve.b;Ce?(v[0]=Ue,v[1]=We,v[2]=et,v[3]=we,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Ue,M[1]=We,M[2]=et,M[3]=we,F.clearBufferiv(F.COLOR,0,M))}else z|=F.COLOR_BUFFER_BIT}U&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),D.dispose(),ge.dispose(),G.dispose(),Be.dispose(),Ie.dispose(),R.dispose(),ae.dispose(),H.dispose(),pe.dispose(),oe.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Mt),se.removeEventListener("sessionend",mt),jt.stop()};function ne(T){T.preventDefault(),mm("WebGLRenderer: Context Lost."),I=!0}function xe(){mm("WebGLRenderer: Context Restored."),I=!1;const T=ft.autoReset,U=ce.enabled,$=ce.autoUpdate,z=ce.needsUpdate,X=ce.type;me(),ft.autoReset=T,ce.enabled=U,ce.autoUpdate=$,ce.needsUpdate=z,ce.type=X}function ie(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Te(T){const U=T.target;U.removeEventListener("dispose",Te),Je(U)}function Je(T){Ve(T),Ie.remove(T)}function Ve(T){const U=Ie.get(T).programs;U!==void 0&&(U.forEach(function($){re.releaseProgram($)}),T.isShaderMaterial&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,z,X,Se){U===null&&(U=nt);const Ce=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=hi(T,U,$,z,X);de.setMaterial(z,Ce);let we=$.index,Ue=1;if(z.wireframe===!0){if(we=H.getWireframeAttribute($),we===void 0)return;Ue=2}const We=$.drawRange,et=$.attributes.position;let Pe=We.start*Ue,tt=(We.start+We.count)*Ue;Se!==null&&(Pe=Math.max(Pe,Se.start*Ue),tt=Math.min(tt,(Se.start+Se.count)*Ue)),we!==null?(Pe=Math.max(Pe,0),tt=Math.min(tt,we.count)):et!=null&&(Pe=Math.max(Pe,0),tt=Math.min(tt,et.count));const $t=tt-Pe;if($t<0||$t===1/0)return;pe.setup(X,z,ve,$,we);let Tt,Et=J;if(we!==null&&(Tt=E.get(we),Et=he,Et.setIndex(Tt)),X.isMesh)z.wireframe===!0?(de.setLineWidth(z.wireframeLinewidth*Ht()),Et.setMode(F.LINES)):Et.setMode(F.TRIANGLES);else if(X.isLine){let vn=z.linewidth;vn===void 0&&(vn=1),de.setLineWidth(vn*Ht()),X.isLineSegments?Et.setMode(F.LINES):X.isLineLoop?Et.setMode(F.LINE_LOOP):Et.setMode(F.LINE_STRIP)}else X.isPoints?Et.setMode(F.POINTS):X.isSprite&&Et.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const vn=X._multiDrawStarts,De=X._multiDrawCounts,Pn=X._multiDrawCount,ht=we?E.get(we).bytesPerElement:1,Zr=Ie.get(z).currentProgram.getUniforms();for(let Sn=0;Sn<Pn;Sn++)Zr.setValue(F,"_gl_DrawID",Sn),Et.render(vn[Sn]/ht,De[Sn])}else if(X.isInstancedMesh)Et.renderInstances(Pe,$t,X.count);else if($.isInstancedBufferGeometry){const vn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,De=Math.min($.instanceCount,vn);Et.renderInstances(Pe,$t,De)}else Et.render(Pe,$t)};function At(T,U,$,z){N!==null&&T.isNodeMaterial&&N.setObject(z,T),at===!0&&ee.setState(T,$,!1),T.transparent===!0&&T.side===cr&&T.forceSinglePass===!1?(T.side=Kn,T.needsUpdate=!0,Qn(T,U,z),T.side=Ps,T.needsUpdate=!0,Qn(T,U,z),T.side=cr):Qn(T,U,z)}this.compile=function(T,U,$=null){$===null&&($=T),N!==null&&N.renderStart(T,U,$),w=G.get($),w.init(U),y.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),T!==$&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),K=this.localClippingEnabled,at=ee.init(this.clippingPlanes,K),at===!0&&ee.setGlobalState(this.clippingPlanes,U),N!==null&&ce.render(w.state.shadowsArray,$,U);const z=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Se=X.material;if(Se)if(Array.isArray(Se))for(let Ce=0;Ce<Se.length;Ce++){const ve=Se[Ce];At(ve,$,U,X),z.add(ve)}else At(Se,$,U,X),z.add(Se)}),w=y.pop(),N!==null&&N.renderEnd(),z},this.compileAsync=function(T,U,$=null){const z=this.compile(T,U,$);return new Promise(X=>{function Se(){if(z.forEach(function(Ce){const we=Ie.get(Ce).currentProgram;(we===void 0||we.isReady())&&z.delete(Ce)}),z.size===0){X(T);return}setTimeout(Se,10)}ot.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let qt=null;function Rt(T){qt&&qt(T)}function Mt(){jt.stop()}function mt(){jt.start()}const jt=new Hx;jt.setAnimationLoop(Rt),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(T){qt=T,se.setAnimationLoop(T),T===null?jt.stop():jt.start()},se.addEventListener("sessionstart",Mt),se.addEventListener("sessionend",mt),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(T,U);const $=se.enabled===!0&&se.isPresenting===!0,z=P!==null&&(Y===null||$)&&P.begin(A,Y);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,U,Y),w=G.get(T,y.length),w.init(U),w.state.textureUnits=Be.getTextureUnits(),y.push(w),Ze.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):Oe.setFromProjectionMatrix(Ze,Ci,U.reversedDepth),K=this.localClippingEnabled,at=ee.init(this.clippingPlanes,K),b=ge.get(T,g.length),b.init(),g.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ce=A.xr.getDepthSensingMesh();Ce!==null&&yt(Ce,U,-1/0,A.sortObjects)}yt(T,U,0,A.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),A.sortObjects===!0&&b.sort(Ne,gt),Ft=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ft&&D.addToRenderList(b,T),this.info.autoReset===!0&&this.info.reset(),at===!0&&ee.beginShadows();const X=w.state.shadowsArray;if(ce.render(X,T,U),at===!0&&ee.endShadows(),(z&&P.hasRenderPass())===!1){const Ce=b.opaque,ve=b.transmissive;if(w.setupLights(),U.isArrayCamera){const we=U.cameras;if(ve.length>0)for(let Ue=0,We=we.length;Ue<We;Ue++){const et=we[Ue];Jn(Ce,ve,T,et)}Ft&&D.render(T);for(let Ue=0,We=we.length;Ue<We;Ue++){const et=we[Ue];xn(b,T,et,et.viewport)}}else ve.length>0&&Jn(Ce,ve,T,U),Ft&&D.render(T),xn(b,T,U)}Y!==null&&O===0&&(Be.updateMultisampleRenderTarget(Y),Be.updateRenderTargetMipmap(Y)),z&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,U),pe.resetDefaultState(),k=-1,C=null,y.pop(),y.length>0?(w=y[y.length-1],Be.setTextureUnits(w.state.textureUnits),at===!0&&ee.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,N!==null&&N.renderEnd()};function yt(T,U,$,z){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Ce=U.isArrayCamera?ut:Oe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){z&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ze);const ve=ae.update(T),we=T.material;we.visible&&b.push(T,ve,we,$,St.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Ce=U.isArrayCamera?ut:Oe;if(!T.frustumCulled||T.intersectsFrustum(Ce)){const ve=ae.update(T),we=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),St.copy(ve.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(Ze)),Array.isArray(we)){const Ue=ve.groups;for(let We=0,et=Ue.length;We<et;We++){const Pe=Ue[We],tt=we[Pe.materialIndex];tt&&tt.visible&&b.push(T,ve,tt,$,St.z,Pe,U)}}else we.visible&&b.push(T,ve,we,$,St.z,null,U)}}}const Se=T.children;for(let Ce=0,ve=Se.length;Ce<ve;Ce++)yt(Se[Ce],U,$,z)}function xn(T,U,$,z){const{opaque:X,transmissive:Se,transparent:Ce}=T;w.setupLightsView($),at===!0&&ee.setGlobalState(A.clippingPlanes,$),z&&de.viewport(te.copy(z)),X.length>0&&Bt(X,U,$),Se.length>0&&Bt(Se,U,$),Ce.length>0&&Bt(Ce,U,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Jn(T,U,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){const Pe=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Ki(1,1,{generateMipmaps:!0,type:Pe?Qi:ai,minFilter:Nr,samples:Math.max(4,ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const Se=w.state.transmissionRenderTarget[z.id],Ce=z.viewport||te;Se.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);const ve=A.getRenderTarget(),we=A.getActiveCubeFace(),Ue=A.getActiveMipmapLevel();A.setRenderTarget(Se),A.getClearColor(Z),fe=A.getClearAlpha(),fe<1&&A.setClearColor(16777215,.5),A.clear(),Ft&&D.render($);const We=A.toneMapping;A.toneMapping=hr;const et=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),at===!0&&ee.setGlobalState(A.clippingPlanes,z),Bt(T,$,z),Be.updateMultisampleRenderTarget(Se),Be.updateRenderTargetMipmap(Se),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let tt=0,$t=U.length;tt<$t;tt++){const Tt=U[tt],{object:Et,geometry:vn,material:De,group:Pn}=Tt;if(De.side===cr&&Et.layers.test(z.layers)){const ht=De.side;De.side=Kn,De.needsUpdate=!0,Yt(Et,$,z,vn,De,Pn),De.side=ht,De.needsUpdate=!0,Pe=!0}}Pe===!0&&(Be.updateMultisampleRenderTarget(Se),Be.updateRenderTargetMipmap(Se))}A.setRenderTarget(ve,we,Ue),A.setClearColor(Z,fe),et!==void 0&&(z.viewport=et),A.toneMapping=We}function Bt(T,U,$){const z=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Se=T.length;X<Se;X++){const Ce=T[X],{object:ve,geometry:we,group:Ue}=Ce;let We=Ce.material;We.allowOverride===!0&&z!==null&&(We=z),ve.layers.test($.layers)&&Yt(ve,U,$,we,We,Ue)}}function Yt(T,U,$,z,X,Se){N!==null&&X.isNodeMaterial&&N.setObject(T,X),T.onBeforeRender(A,U,$,z,X,Se),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,U,$,z,T,Se),X.transparent===!0&&X.side===cr&&X.forceSinglePass===!1?(X.side=Kn,X.needsUpdate=!0,A.renderBufferDirect($,U,z,X,T,Se),X.side=Ps,X.needsUpdate=!0,A.renderBufferDirect($,U,z,X,T,Se),X.side=cr):A.renderBufferDirect($,U,z,X,T,Se),T.onAfterRender(A,U,$,z,X,Se)}function en(T){let U=0;for(const $ of T)$.texture!==null&&U++;return U}function Qn(T,U,$){U.isScene!==!0&&(U=nt);const z=Ie.get(T),X=w.state.lights,Se=w.state.shadowsArray,Ce=X.state.version,ve=re.getParameters(T,X.state,Se,U,$,w.state.lightProbeGridArray),we=re.getProgramCacheKey(ve);let Ue=z.programs;z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;const We=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;z.envMap=R.get(T.envMap||z.environment,We),z.envMapRotation=z.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ue===void 0&&(T.addEventListener("dispose",Te),Ue=new Map,z.programs=Ue,z.programVariants=new Map);let et=Ue.get(we);if(et!==void 0){if(z.currentProgram===et&&z.lightsStateVersion===Ce)return zt(T,ve),et}else ve.uniforms=re.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,$,ve),T.onBeforeCompile(ve,A),et=re.acquireProgram(ve,we),Ue.set(we,et),z.uniforms=ve.uniforms;const Pe=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=ee.uniform),zt(T,ve),z.needsLights=Ko(T),z.lightsStateVersion=Ce,z.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.lightProbe.value=X.state.probe,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),z.numLightProbeGrids=en(w.state.lightProbeGridArray),z.currentProgram=et,z.uniformsList=null,et}function Os(T,U,$,z,X){const Se=Ie.get(T),Ce=Se.currentProgram.id+","+z+","+X;let ve=Se.programVariants.get(Ce);return ve===void 0?(ve=Qn(T,U,$),Se.programVariants.set(Ce,ve)):(Se.currentProgram=ve,Se.uniformsList=null,Se.outputColorSpace=z,Se.toneMapping=X),ve}function tn(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=sc.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function zt(T,U){const $=Ie.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function hi(T,U,$,z,X){U.isScene!==!0&&(U=nt),Be.resetTextureUnits();const Se=U.fog,Ce=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,ve=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:it.workingColorSpace,we=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ue=R.get(z.envMap||Ce,we),We=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,et=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,$t=!!$.morphAttributes.color;let Tt=hr;z.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Tt=A.toneMapping);const Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vn=Et!==void 0?Et.length:0,De=Ie.get(z),Pn=w.state.lights;if(at===!0&&(K===!0||T!==C)){const Pt=T===C&&z.id===k;ee.setState(z,T,Pt)}let ht=!1,Zr=!1;z.version===De.__version?De.needsLights&&De.lightsStateVersion!==Pn.state.version||X.isBatchedMesh&&De.batching===!1||!X.isBatchedMesh&&De.batching===!0||X.isBatchedMesh&&De.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&De.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&De.instancing===!1||!X.isInstancedMesh&&De.instancing===!0||X.isSkinnedMesh&&De.skinning===!1||!X.isSkinnedMesh&&De.skinning===!0||X.isInstancedMesh&&De.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&De.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&De.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&De.instancingMorph===!1&&X.morphTexture!==null||De.envMap!==Ue||z.fog===!0&&De.fog!==Se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ee.numPlanes||De.numIntersection!==ee.numIntersection)||De.vertexAlphas!==We||De.vertexTangents!==et||De.morphTargets!==Pe||De.morphNormals!==tt||De.morphColors!==$t||De.morphTargetsCount!==vn||De.numLightProbeGrids!==en(w.state.lightProbeGridArray)?ht=!0:(De.outputColorSpace!==ve||De.toneMapping!==Tt)&&(Zr=!0):(ht=!0,De.__version=z.version);let Sn=De.currentProgram;(ht===!0||Zr===!0)&&(Sn=Zr===!0?Os(z,U,X,ve,Tt):Qn(z,U,X),N&&z.isNodeMaterial&&N.onUpdateProgram(z,Sn,De));let Zo=!1,vr=!1,Jr=!1;const lt=Sn.getUniforms(),hn=De.uniforms;if(de.useProgram(Sn.program)&&(Zo=!0,vr=!0,Jr=!0),z.id!==k&&(k=z.id,vr=!0),Zo||C!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",T.projectionMatrix),lt.setValue(F,"viewMatrix",T.matrixWorldInverse);const on=lt.map.cameraPosition;on!==void 0&&on.setValue(F,Xt.setFromMatrixPosition(T.matrixWorld)),ze.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,vr=!0,Jr=!0)}if(De.needsLights&&(Pn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",Pn.state.sunShadowMap,Be),Pn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",Pn.state.directionalShadowMap,Be),Pn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",Pn.state.spotShadowMap,Be),Pn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",Pn.state.pointShadowMap,Be)),X.isSkinnedMesh){lt.setOptional(F,X,"bindMatrix"),lt.setOptional(F,X,"bindMatrixInverse");const Pt=X.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(F,"boneTexture",Pt.boneTexture,Be))}X.isBatchedMesh&&(lt.setOptional(F,X,"batchingTexture"),lt.setValue(F,"batchingTexture",X._matricesTexture,Be),lt.setOptional(F,X,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",X._indirectTexture,Be),lt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",X._colorsTexture,Be));const Ei=$.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Q.update(X,$,Sn),(vr||De.receiveShadow!==X.receiveShadow)&&(De.receiveShadow=X.receiveShadow,lt.setValue(F,"receiveShadow",X.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=zC()),vr){if(lt.setValue(F,"toneMappingExposure",A.toneMappingExposure),De.needsLights&&Ua(hn,Jr),Se&&z.fog===!0&&ue.refreshFogUniforms(hn,Se),ue.refreshMaterialUniforms(hn,z,_e,be,w.state.transmissionRenderTarget[T.id]),De.needsLights&&De.numLightProbeGrids>0){const Pt=S;let on=0;for(const er of w.state.lightProbeGridArray)er.texture!==null&&(Pt.textures[on]=er.texture,Pt.min[on]=er.boundingBox.min,Pt.max[on]=er.boundingBox.max,Pt.resolution[on]=er.resolution,on++);for(const er in Pt)Pt[er].length=on;hn.probesSH.value=Pt.textures,hn.probesMin.value=Pt.min,hn.probesMax.value=Pt.max,hn.probesResolution.value=Pt.resolution}sc.upload(F,tn(De),hn,Be)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(sc.upload(F,tn(De),hn,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(F,"center",X.center),lt.setValue(F,"modelViewMatrix",X.modelViewMatrix),lt.setValue(F,"normalMatrix",X.normalMatrix),lt.setValue(F,"modelMatrix",X.matrixWorld),z.uniformsGroups!==void 0){const Pt=z.uniformsGroups;for(let on=0,er=Pt.length;on<er;on++){const Zh=Pt[on];oe.update(Zh,Sn),oe.bind(Zh,Sn)}}return Sn}function Ua(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Ko(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(T,U,$){const z=Ie.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ie.get(T.texture).__webglTexture=U,Ie.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const $=Ie.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){Y=T,q=U,O=$;let z=null,X=!1,Se=!1;if(T){const ve=Ie.get(T);if(ve.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,ve.__webglFramebuffer),te.copy(T.viewport),ye.copy(T.scissor),Fe=T.scissorTest,de.viewport(te),de.scissor(ye),de.setScissorTest(Fe),k=-1;return}else if(ve.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(ve.__hasExternalTextures)Be.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const We=T.depthTexture;if(ve.__boundDepthTexture!==We){if(We!==null&&Ie.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}const we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(Se=!0);const Ue=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?z=Ue[U][$]:z=Ue[U],X=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?z=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[$]:z=Ue,te.copy(T.viewport),ye.copy(T.scissor),Fe=T.scissorTest}else te.copy(Ae).multiplyScalar(_e).floor(),ye.copy(He).multiplyScalar(_e).floor(),Fe=Le;if($!==0&&(z=V),de.bindFramebuffer(F.FRAMEBUFFER,z)&&de.drawBuffers(T,z),de.viewport(te),de.scissor(ye),de.setScissorTest(Fe),X){const ve=Ie.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,$)}else if(Se){const ve=U;for(let we=0;we<T.textures.length;we++){const Ue=Ie.get(T.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ue.__webglTexture,$,ve)}}else if(T!==null&&$!==0){const ve=Ie.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ve.__webglTexture,$)}k=-1};function xr(T){const U=Ie.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=ze.textureFormatReadable(T.format),U.__typeReadable=ze.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,z,X,Se,Ce,ve=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we){de.bindFramebuffer(F.FRAMEBUFFER,we);try{const Ue=T.textures[ve],We=Ue.format,et=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);const Pe=xr(Ue);if(Pe.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-z&&$>=0&&$<=T.height-X&&F.readPixels(U,$,z,X,le.convert(We),le.convert(et),Se)}finally{const Ue=Y!==null?Ie.get(Y).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,z,X,Se,Ce,ve=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(we=we[Ce],Array.isArray(we)&&(we=we[0])),we)if(U>=0&&U<=T.width-z&&$>=0&&$<=T.height-X){de.bindFramebuffer(F.FRAMEBUFFER,we);const Ue=T.textures[ve],We=Ue.format,et=Ue.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ve);const Pe=xr(Ue);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),F.readPixels(U,$,z,X,le.convert(We),le.convert(et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const $t=Y!==null?Ie.get(Y).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,$t);const Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await rT(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tt),F.deleteSync(Tt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){const z=Math.pow(2,-$),X=Math.floor(T.image.width*z),Se=Math.floor(T.image.height*z),Ce=U!==null?U.x:0,ve=U!==null?U.y:0;Be.setTexture2D(T,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Ce,ve,X,Se),de.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,z=null,X=0,Se=0){let Ce,ve,we,Ue,We,et,Pe,tt,$t;const Tt=T.isCompressedTexture?T.mipmaps[Se]:T.image;if($!==null)Ce=$.max.x-$.min.x,ve=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,We=$.min.y,et=$.isBox3?$.min.z:0;else{const lt=Math.pow(2,-X);Ce=Math.floor(Tt.width*lt),ve=Math.floor(Tt.height*lt),T.isDataArrayTexture?we=Tt.depth:T.isData3DTexture?we=Math.floor(Tt.depth*lt):we=1,Ue=0,We=0,et=0}z!==null?(Pe=z.x,tt=z.y,$t=z.z):(Pe=0,tt=0,$t=0);const Et=le.convert(U.format),vn=le.convert(U.type);let De;U.isData3DTexture?(Be.setTexture3D(U,0),De=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),De=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),De=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Pn=de.getParameter(F.UNPACK_ROW_LENGTH),ht=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Zr=de.getParameter(F.UNPACK_SKIP_PIXELS),Sn=de.getParameter(F.UNPACK_SKIP_ROWS),Zo=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,Tt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Tt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),de.pixelStorei(F.UNPACK_SKIP_ROWS,We),de.pixelStorei(F.UNPACK_SKIP_IMAGES,et);const vr=T.isDataArrayTexture||T.isData3DTexture,Jr=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const lt=Ie.get(T),hn=Ie.get(U),Ei=Ie.get(lt.__renderTarget),Pt=Ie.get(hn.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,Ei.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let on=0;on<we;on++)vr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,X,et+on),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.get(U).__webglTexture,Se,$t+on)),F.blitFramebuffer(Ue,We,Ue+Ce,We+ve,Pe,tt,Pe+Ce,tt+ve,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Ie.has(T)){const lt=Ie.get(T),hn=Ie.get(U);de.bindFramebuffer(F.READ_FRAMEBUFFER,L),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ei=0;Ei<we;Ei++)vr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,X,et+Ei):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,X),Jr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hn.__webglTexture,Se,$t+Ei):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hn.__webglTexture,Se),X!==0?F.blitFramebuffer(Ue,We,Ue+Ce,We+ve,Pe,tt,Pe+Ce,tt+ve,F.COLOR_BUFFER_BIT,F.NEAREST):Jr?F.copyTexSubImage3D(De,Se,Pe,tt,$t+Ei,Ue,We,Ce,ve):F.copyTexSubImage2D(De,Se,Pe,tt,Ue,We,Ce,ve);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Jr?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(De,Se,Pe,tt,$t,Ce,ve,we,Et,vn,Tt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(De,Se,Pe,tt,$t,Ce,ve,we,Et,Tt.data):F.texSubImage3D(De,Se,Pe,tt,$t,Ce,ve,we,Et,vn,Tt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,Pe,tt,Ce,ve,Et,vn,Tt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,Pe,tt,Tt.width,Tt.height,Et,Tt.data):F.texSubImage2D(F.TEXTURE_2D,Se,Pe,tt,Ce,ve,Et,vn,Tt);de.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Zr),de.pixelStorei(F.UNPACK_SKIP_ROWS,Sn),de.pixelStorei(F.UNPACK_SKIP_IMAGES,Zo),Se===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(De),de.unbindTexture()},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){q=0,O=0,Y=null,de.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function Qx(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function HC(){const i=document.querySelector("[data-hero-canvas-3d]");if(!i||Qx()||i.dataset.canvasBound==="1"||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new kC({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.canvasBound="1";const n=new ET,r=Math.max(i.clientWidth,320),s=Math.max(i.clientHeight,320),a=new vi(42,r/s,.1,100);a.position.set(0,.1,6.4),e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e.setSize(r,s),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement);const o=new io;o.position.set(-.6,.1,0),n.add(o),n.add(new XT(16183526,1.45));const l=new WT(16773600,2);l.position.set(4,5,5),n.add(l);const c=new Om(11882543,2.4,18);c.position.set(-4,-2,3),n.add(c);const u=new Om(6187834,1.5,16);u.position.set(3,-3,-2),n.add(u);const h=new Gh(1.18,.24,150,28,2,3),f=new Nl({color:11882543,roughness:.34,metalness:.18,emissive:3872008,emissiveIntensity:.22}),d=new Pi(h,f);o.add(d);const _=new Pc(2.05,.028,16,100),x=new Nl({color:14268812,roughness:.28,metalness:.45}),p=new Pi(_,x);p.rotation.x=Math.PI*.32,p.rotation.y=Math.PI*.14,o.add(p);const m=new Pc(1.68,.018,14,90),v=new Nl({color:6187834,roughness:.4,metalness:.25}),M=new Pi(m,v);M.rotation.x=-Math.PI*.28,M.rotation.z=Math.PI*.2,o.add(M);const S=[],b=new Hh(.085,1),w=[14268812,11882543,6187834,15722458];for(let Y=0;Y<16;Y+=1){const k=new Nl({color:w[Y%w.length],roughness:.35,metalness:.2}),C=new Pi(b,k),te=Y/16*Math.PI*2,ye=2.1+Y%3*.48;C.position.set(Math.cos(te)*ye,Math.sin(te*1.4)*1.35,(Y%4-1.5)*.55),C.userData={baseY:C.position.y,speed:.5+Y%5*.15,phase:Y*.7},o.add(C),S.push(C)}let g=0,y=0,P=0,A=0,I=!0;const N=performance.now(),V=Y=>{I&&(g=(Y.clientX/window.innerWidth-.5)*2,y=(Y.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",V,{passive:!0});const L=()=>{if(getComputedStyle(i).display==="none")return;const Y=Math.max(i.clientWidth,320),k=Math.max(i.clientHeight,320);a.aspect=Y/k,a.updateProjectionMatrix(),e.setSize(Y,k)};window.addEventListener("resize",L,{passive:!0});const B=new IntersectionObserver(Y=>{var k;I=!!((k=Y[0])!=null&&k.isIntersecting),I&&t===null&&O()},{threshold:.05});B.observe(i);const q=()=>{t!==null&&(cancelAnimationFrame(t),t=null),B.disconnect(),window.removeEventListener("pointermove",V),window.removeEventListener("resize",L),h.dispose(),f.dispose(),_.dispose(),x.dispose(),m.dispose(),v.dispose(),b.dispose(),S.forEach(Y=>Y.material.dispose()),e.dispose()};window.addEventListener("pagehide",q,{once:!0});function O(){if(!I){t=null;return}const Y=(performance.now()-N)*.001;P+=(g-P)*.06,A+=(y-A)*.06;const k=Math.min(window.scrollY/900,1);d.rotation.y=Y*.22+P*.45+k*.6,d.rotation.x=Y*.12-A*.35,p.rotation.z=Y*.14-P*.2,M.rotation.y=-Y*.18+A*.25,o.position.y=Math.sin(Y*.7)*.08-k*.25,S.forEach(C=>{C.position.y=C.userData.baseY+Math.sin(Y*C.userData.speed+C.userData.phase)*.12,C.rotation.x+=.008,C.rotation.y+=.01}),e.render(n,a),t=requestAnimationFrame(O)}O()}function GC(){if(Qx()||window.matchMedia("(pointer: coarse)").matches)return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;e.addEventListener("pointerenter",()=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting")}),e.addEventListener("pointermove",a=>{r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{e.classList.remove("is-tilt-resetting");const o=e.getBoundingClientRect();if(!o.width||!o.height)return;const l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height,u=(l-.5)*(t*2),h=(.5-c)*(t*2);e.style.transform=`perspective(1100px) rotateX(${h.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(l*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(c*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(f=>{const d=Number(f.dataset.depthZ||24),_=(l-.5)*(d*.25),x=(c-.5)*(d*.25);f.style.transform=`translate3d(${_.toFixed(1)}px, ${x.toFixed(1)}px, ${d}px)`})})}),e.addEventListener("pointerleave",()=>{r!==null&&cancelAnimationFrame(r),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(a=>{const o=Number(a.dataset.depthZ||24);a.style.transform=`translate3d(0px, 0px, ${o}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)})})}function VC(){HC(),GC()}window.Alpine=nh;window.gsap=Gi;Mb(nh);nh.start();document.addEventListener("DOMContentLoaded",()=>{if(yb(),VC(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&Gi.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&Gi.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})});
