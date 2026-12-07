function E0(i,e){return function(){return i.apply(e,arguments)}}const{toString:TS}=Object.prototype,{getPrototypeOf:bd}=Object,gu=(i=>e=>{const t=TS.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Gi=i=>(i=i.toLowerCase(),e=>gu(e)===i),_u=i=>e=>typeof e===i,{isArray:Jo}=Array,Ja=_u("undefined");function AS(i){return i!==null&&!Ja(i)&&i.constructor!==null&&!Ja(i.constructor)&&Si(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const w0=Gi("ArrayBuffer");function RS(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&w0(i.buffer),e}const CS=_u("string"),Si=_u("function"),b0=_u("number"),xu=i=>i!==null&&typeof i=="object",PS=i=>i===!0||i===!1,Mc=i=>{if(gu(i)!=="object")return!1;const e=bd(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},LS=Gi("Date"),DS=Gi("File"),IS=Gi("Blob"),NS=Gi("FileList"),OS=i=>xu(i)&&Si(i.pipe),US=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||Si(i.append)&&((e=gu(i))==="formdata"||e==="object"&&Si(i.toString)&&i.toString()==="[object FormData]"))},FS=Gi("URLSearchParams"),[BS,zS,kS,HS]=["ReadableStream","Request","Response","Headers"].map(Gi),GS=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Sl(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),Jo(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),o=s.length;let a;for(n=0;n<o;n++)a=s[n],e.call(null,i[a],a,i)}}function T0(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const Es=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,A0=i=>!Ja(i)&&i!==Es;function Gf(){const{caseless:i}=A0(this)&&this||{},e={},t=(n,r)=>{const s=i&&T0(e,r)||r;Mc(e[s])&&Mc(n)?e[s]=Gf(e[s],n):Mc(n)?e[s]=Gf({},n):Jo(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&Sl(arguments[n],t);return e}const VS=(i,e,t,{allOwnKeys:n}={})=>(Sl(e,(r,s)=>{t&&Si(r)?i[s]=E0(r,t):i[s]=r},{allOwnKeys:n}),i),WS=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),XS=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},qS=(i,e,t,n)=>{let r,s,o;const a={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)o=r[s],(!n||n(o,i,e))&&!a[o]&&(e[o]=i[o],a[o]=!0);i=t!==!1&&bd(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},YS=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},$S=i=>{if(!i)return null;if(Jo(i))return i;let e=i.length;if(!b0(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},KS=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&bd(Uint8Array)),JS=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},ZS=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},QS=Gi("HTMLFormElement"),jS=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),em=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),ey=Gi("RegExp"),R0=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};Sl(t,(r,s)=>{let o;(o=e(r,s,i))!==!1&&(n[s]=o||r)}),Object.defineProperties(i,n)},ty=i=>{R0(i,(e,t)=>{if(Si(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(Si(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},ny=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return Jo(i)?n(i):n(String(i).split(e)),t},iy=()=>{},ry=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function sy(i){return!!(i&&Si(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const oy=i=>{const e=new Array(10),t=(n,r)=>{if(xu(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=Jo(n)?[]:{};return Sl(n,(o,a)=>{const l=t(o,r+1);!Ja(l)&&(s[a]=l)}),e[r]=void 0,s}}return n};return t(i,0)},ay=Gi("AsyncFunction"),ly=i=>i&&(xu(i)||Si(i))&&Si(i.then)&&Si(i.catch),C0=((i,e)=>i?setImmediate:e?((t,n)=>(Es.addEventListener("message",({source:r,data:s})=>{r===Es&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),Es.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Si(Es.postMessage)),cy=typeof queueMicrotask<"u"?queueMicrotask.bind(Es):typeof process<"u"&&process.nextTick||C0,ae={isArray:Jo,isArrayBuffer:w0,isBuffer:AS,isFormData:US,isArrayBufferView:RS,isString:CS,isNumber:b0,isBoolean:PS,isObject:xu,isPlainObject:Mc,isReadableStream:BS,isRequest:zS,isResponse:kS,isHeaders:HS,isUndefined:Ja,isDate:LS,isFile:DS,isBlob:IS,isRegExp:ey,isFunction:Si,isStream:OS,isURLSearchParams:FS,isTypedArray:KS,isFileList:NS,forEach:Sl,merge:Gf,extend:VS,trim:GS,stripBOM:WS,inherits:XS,toFlatObject:qS,kindOf:gu,kindOfTest:Gi,endsWith:YS,toArray:$S,forEachEntry:JS,matchAll:ZS,isHTMLForm:QS,hasOwnProperty:em,hasOwnProp:em,reduceDescriptors:R0,freezeMethods:ty,toObjectSet:ny,toCamelCase:jS,noop:iy,toFiniteNumber:ry,findKey:T0,global:Es,isContextDefined:A0,isSpecCompliantForm:sy,toJSONObject:oy,isAsyncFn:ay,isThenable:ly,setImmediate:C0,asap:cy};function ct(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}ae.inherits(ct,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:ae.toJSONObject(this.config),code:this.code,status:this.status}}});const P0=ct.prototype,L0={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{L0[i]={value:i}});Object.defineProperties(ct,L0);Object.defineProperty(P0,"isAxiosError",{value:!0});ct.from=(i,e,t,n,r,s)=>{const o=Object.create(P0);return ae.toFlatObject(i,o,function(l){return l!==Error.prototype},a=>a!=="isAxiosError"),ct.call(o,i.message,e,t,n,r),o.cause=i,o.name=i.name,s&&Object.assign(o,s),o};const uy=null;function Vf(i){return ae.isPlainObject(i)||ae.isArray(i)}function D0(i){return ae.endsWith(i,"[]")?i.slice(0,-2):i}function tm(i,e,t){return i?i.concat(e).map(function(r,s){return r=D0(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function fy(i){return ae.isArray(i)&&!i.some(Vf)}const hy=ae.toFlatObject(ae,{},null,function(e){return/^is[A-Z]/.test(e)});function vu(i,e,t){if(!ae.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=ae.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(_,p){return!ae.isUndefined(p[_])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,o=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&ae.isSpecCompliantForm(e);if(!ae.isFunction(r))throw new TypeError("visitor must be a function");function c(m){if(m===null)return"";if(ae.isDate(m))return m.toISOString();if(!l&&ae.isBlob(m))throw new ct("Blob is not supported. Use a Buffer instead.");return ae.isArrayBuffer(m)||ae.isTypedArray(m)?l&&typeof Blob=="function"?new Blob([m]):Buffer.from(m):m}function u(m,_,p){let g=m;if(m&&!p&&typeof m=="object"){if(ae.endsWith(_,"{}"))_=n?_:_.slice(0,-2),m=JSON.stringify(m);else if(ae.isArray(m)&&fy(m)||(ae.isFileList(m)||ae.endsWith(_,"[]"))&&(g=ae.toArray(m)))return _=D0(_),g.forEach(function(y,S){!(ae.isUndefined(y)||y===null)&&e.append(o===!0?tm([_],S,s):o===null?_:_+"[]",c(y))}),!1}return Vf(m)?!0:(e.append(tm(p,_,s),c(m)),!1)}const f=[],d=Object.assign(hy,{defaultVisitor:u,convertValue:c,isVisitable:Vf});function h(m,_){if(!ae.isUndefined(m)){if(f.indexOf(m)!==-1)throw Error("Circular reference detected in "+_.join("."));f.push(m),ae.forEach(m,function(g,v){(!(ae.isUndefined(g)||g===null)&&r.call(e,g,ae.isString(v)?v.trim():v,_,d))===!0&&h(g,_?_.concat(v):[v])}),f.pop()}}if(!ae.isObject(i))throw new TypeError("data must be an object");return h(i),e}function nm(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Td(i,e){this._pairs=[],i&&vu(i,this,e)}const I0=Td.prototype;I0.append=function(e,t){this._pairs.push([e,t])};I0.toString=function(e){const t=e?function(n){return e.call(this,n,nm)}:nm;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function dy(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function N0(i,e,t){if(!e)return i;const n=t&&t.encode||dy;ae.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=ae.isURLSearchParams(e)?e.toString():new Td(e,t).toString(n),s){const o=i.indexOf("#");o!==-1&&(i=i.slice(0,o)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class im{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){ae.forEach(this.handlers,function(n){n!==null&&e(n)})}}const O0={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},py=typeof URLSearchParams<"u"?URLSearchParams:Td,my=typeof FormData<"u"?FormData:null,gy=typeof Blob<"u"?Blob:null,_y={isBrowser:!0,classes:{URLSearchParams:py,FormData:my,Blob:gy},protocols:["http","https","file","blob","url","data"]},Ad=typeof window<"u"&&typeof document<"u",Wf=typeof navigator=="object"&&navigator||void 0,xy=Ad&&(!Wf||["ReactNative","NativeScript","NS"].indexOf(Wf.product)<0),vy=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Sy=Ad&&window.location.href||"http://localhost",yy=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Ad,hasStandardBrowserEnv:xy,hasStandardBrowserWebWorkerEnv:vy,navigator:Wf,origin:Sy},Symbol.toStringTag,{value:"Module"})),Fn={...yy,..._y};function My(i,e){return vu(i,new Fn.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return Fn.isNode&&ae.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function Ey(i){return ae.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function wy(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function U0(i){function e(t,n,r,s){let o=t[s++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=s>=t.length;return o=!o&&ae.isArray(r)?r.length:o,l?(ae.hasOwnProp(r,o)?r[o]=[r[o],n]:r[o]=n,!a):((!r[o]||!ae.isObject(r[o]))&&(r[o]=[]),e(t,n,r[o],s)&&ae.isArray(r[o])&&(r[o]=wy(r[o])),!a)}if(ae.isFormData(i)&&ae.isFunction(i.entries)){const t={};return ae.forEachEntry(i,(n,r)=>{e(Ey(n),r,t,0)}),t}return null}function by(i,e,t){if(ae.isString(i))try{return(e||JSON.parse)(i),ae.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const yl={transitional:O0,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=ae.isObject(e);if(s&&ae.isHTMLForm(e)&&(e=new FormData(e)),ae.isFormData(e))return r?JSON.stringify(U0(e)):e;if(ae.isArrayBuffer(e)||ae.isBuffer(e)||ae.isStream(e)||ae.isFile(e)||ae.isBlob(e)||ae.isReadableStream(e))return e;if(ae.isArrayBufferView(e))return e.buffer;if(ae.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return My(e,this.formSerializer).toString();if((a=ae.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return vu(a?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),by(e)):e}],transformResponse:[function(e){const t=this.transitional||yl.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(ae.isResponse(e)||ae.isReadableStream(e))return e;if(e&&ae.isString(e)&&(n&&!this.responseType||r)){const o=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(a){if(o)throw a.name==="SyntaxError"?ct.from(a,ct.ERR_BAD_RESPONSE,this,null,this.response):a}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Fn.classes.FormData,Blob:Fn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};ae.forEach(["delete","get","head","post","put","patch"],i=>{yl.headers[i]={}});const Ty=ae.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Ay=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(o){r=o.indexOf(":"),t=o.substring(0,r).trim().toLowerCase(),n=o.substring(r+1).trim(),!(!t||e[t]&&Ty[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},rm=Symbol("internals");function aa(i){return i&&String(i).trim().toLowerCase()}function Ec(i){return i===!1||i==null?i:ae.isArray(i)?i.map(Ec):String(i)}function Ry(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const Cy=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function zu(i,e,t,n,r){if(ae.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!ae.isString(e)){if(ae.isString(n))return e.indexOf(n)!==-1;if(ae.isRegExp(n))return n.test(e)}}function Py(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function Ly(i,e){const t=ae.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,o){return this[n].call(this,e,r,s,o)},configurable:!0})})}let ri=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(a,l,c){const u=aa(l);if(!u)throw new Error("header name must be a non-empty string");const f=ae.findKey(r,u);(!f||r[f]===void 0||c===!0||c===void 0&&r[f]!==!1)&&(r[f||l]=Ec(a))}const o=(a,l)=>ae.forEach(a,(c,u)=>s(c,u,l));if(ae.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(ae.isString(e)&&(e=e.trim())&&!Cy(e))o(Ay(e),t);else if(ae.isHeaders(e))for(const[a,l]of e.entries())s(l,a,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=aa(e),e){const n=ae.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return Ry(r);if(ae.isFunction(t))return t.call(this,r,n);if(ae.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=aa(e),e){const n=ae.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||zu(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(o){if(o=aa(o),o){const a=ae.findKey(n,o);a&&(!t||zu(n,n[a],a,t))&&(delete n[a],r=!0)}}return ae.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||zu(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return ae.forEach(this,(r,s)=>{const o=ae.findKey(n,s);if(o){t[o]=Ec(r),delete t[s];return}const a=e?Py(s):String(s).trim();a!==s&&delete t[s],t[a]=Ec(r),n[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return ae.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&ae.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[rm]=this[rm]={accessors:{}}).accessors,r=this.prototype;function s(o){const a=aa(o);n[a]||(Ly(r,o),n[a]=!0)}return ae.isArray(e)?e.forEach(s):s(e),this}};ri.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);ae.reduceDescriptors(ri.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});ae.freezeMethods(ri);function ku(i,e){const t=this||yl,n=e||t,r=ri.from(n.headers);let s=n.data;return ae.forEach(i,function(a){s=a.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function F0(i){return!!(i&&i.__CANCEL__)}function Zo(i,e,t){ct.call(this,i??"canceled",ct.ERR_CANCELED,e,t),this.name="CanceledError"}ae.inherits(Zo,ct,{__CANCEL__:!0});function B0(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new ct("Request failed with status code "+t.status,[ct.ERR_BAD_REQUEST,ct.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function Dy(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function Iy(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];o||(o=c),t[r]=l,n[r]=c;let f=s,d=0;for(;f!==r;)d+=t[f++],f=f%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-o<e)return;const h=u&&c-u;return h?Math.round(d*1e3/h):void 0}}function Ny(i,e){let t=0,n=1e3/e,r,s;const o=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),f=u-t;f>=n?o(c,u):(r=c,s||(s=setTimeout(()=>{s=null,o(r)},n-f)))},()=>r&&o(r)]}const Wc=(i,e,t=3)=>{let n=0;const r=Iy(50,250);return Ny(s=>{const o=s.loaded,a=s.lengthComputable?s.total:void 0,l=o-n,c=r(l),u=o<=a;n=o;const f={loaded:o,total:a,progress:a?o/a:void 0,bytes:l,rate:c||void 0,estimated:c&&a&&u?(a-o)/c:void 0,event:s,lengthComputable:a!=null,[e?"download":"upload"]:!0};i(f)},t)},sm=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},om=i=>(...e)=>ae.asap(()=>i(...e)),Oy=Fn.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,Fn.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(Fn.origin),Fn.navigator&&/(msie|trident)/i.test(Fn.navigator.userAgent)):()=>!0,Uy=Fn.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const o=[i+"="+encodeURIComponent(e)];ae.isNumber(t)&&o.push("expires="+new Date(t).toGMTString()),ae.isString(n)&&o.push("path="+n),ae.isString(r)&&o.push("domain="+r),s===!0&&o.push("secure"),document.cookie=o.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function Fy(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function By(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function z0(i,e,t){let n=!Fy(e);return i&&n||t==!1?By(i,e):e}const am=i=>i instanceof ri?{...i}:i;function zs(i,e){e=e||{};const t={};function n(c,u,f,d){return ae.isPlainObject(c)&&ae.isPlainObject(u)?ae.merge.call({caseless:d},c,u):ae.isPlainObject(u)?ae.merge({},u):ae.isArray(u)?u.slice():u}function r(c,u,f,d){if(ae.isUndefined(u)){if(!ae.isUndefined(c))return n(void 0,c,f,d)}else return n(c,u,f,d)}function s(c,u){if(!ae.isUndefined(u))return n(void 0,u)}function o(c,u){if(ae.isUndefined(u)){if(!ae.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function a(c,u,f){if(f in e)return n(c,u);if(f in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:a,headers:(c,u,f)=>r(am(c),am(u),f,!0)};return ae.forEach(Object.keys(Object.assign({},i,e)),function(u){const f=l[u]||r,d=f(i[u],e[u],u);ae.isUndefined(d)&&f!==a||(t[u]=d)}),t}const k0=i=>{const e=zs({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:o,auth:a}=e;e.headers=o=ri.from(o),e.url=N0(z0(e.baseURL,e.url),i.params,i.paramsSerializer),a&&o.set("Authorization","Basic "+btoa((a.username||"")+":"+(a.password?unescape(encodeURIComponent(a.password)):"")));let l;if(ae.isFormData(t)){if(Fn.hasStandardBrowserEnv||Fn.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if((l=o.getContentType())!==!1){const[c,...u]=l?l.split(";").map(f=>f.trim()).filter(Boolean):[];o.setContentType([c||"multipart/form-data",...u].join("; "))}}if(Fn.hasStandardBrowserEnv&&(n&&ae.isFunction(n)&&(n=n(e)),n||n!==!1&&Oy(e.url))){const c=r&&s&&Uy.read(s);c&&o.set(r,c)}return e},zy=typeof XMLHttpRequest<"u",ky=zy&&function(i){return new Promise(function(t,n){const r=k0(i);let s=r.data;const o=ri.from(r.headers).normalize();let{responseType:a,onUploadProgress:l,onDownloadProgress:c}=r,u,f,d,h,m;function _(){h&&h(),m&&m(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function g(){if(!p)return;const y=ri.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),E={data:!a||a==="text"||a==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:y,config:i,request:p};B0(function(x){t(x),_()},function(x){n(x),_()},E),p=null}"onloadend"in p?p.onloadend=g:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(g)},p.onabort=function(){p&&(n(new ct("Request aborted",ct.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new ct("Network Error",ct.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const E=r.transitional||O0;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new ct(S,E.clarifyTimeoutError?ct.ETIMEDOUT:ct.ECONNABORTED,i,p)),p=null},s===void 0&&o.setContentType(null),"setRequestHeader"in p&&ae.forEach(o.toJSON(),function(S,E){p.setRequestHeader(E,S)}),ae.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),a&&a!=="json"&&(p.responseType=r.responseType),c&&([d,m]=Wc(c,!0),p.addEventListener("progress",d)),l&&p.upload&&([f,h]=Wc(l),p.upload.addEventListener("progress",f),p.upload.addEventListener("loadend",h)),(r.cancelToken||r.signal)&&(u=y=>{p&&(n(!y||y.type?new Zo(null,i,p):y),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const v=Dy(r.url);if(v&&Fn.protocols.indexOf(v)===-1){n(new ct("Unsupported protocol "+v+":",ct.ERR_BAD_REQUEST,i));return}p.send(s||null)})},Hy=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,a();const u=c instanceof Error?c:this.reason;n.abort(u instanceof ct?u:new Zo(u instanceof Error?u.message:u))}};let o=e&&setTimeout(()=>{o=null,s(new ct(`timeout ${e} of ms exceeded`,ct.ETIMEDOUT))},e);const a=()=>{i&&(o&&clearTimeout(o),o=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>ae.asap(a),l}},Gy=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},Vy=async function*(i,e){for await(const t of Wy(i))yield*Gy(t,e)},Wy=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},lm=(i,e,t,n)=>{const r=Vy(i,e);let s=0,o,a=l=>{o||(o=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){a(),l.close();return}let f=u.byteLength;if(t){let d=s+=f;t(d)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),r.return()}},{highWaterMark:2})},Su=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",H0=Su&&typeof ReadableStream=="function",Xy=Su&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),G0=(i,...e)=>{try{return!!i(...e)}catch{return!1}},qy=H0&&G0(()=>{let i=!1;const e=new Request(Fn.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),cm=64*1024,Xf=H0&&G0(()=>ae.isReadableStream(new Response("").body)),Xc={stream:Xf&&(i=>i.body)};Su&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!Xc[e]&&(Xc[e]=ae.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new ct(`Response type '${e}' is not supported`,ct.ERR_NOT_SUPPORT,n)})})})(new Response);const Yy=async i=>{if(i==null)return 0;if(ae.isBlob(i))return i.size;if(ae.isSpecCompliantForm(i))return(await new Request(Fn.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(ae.isArrayBufferView(i)||ae.isArrayBuffer(i))return i.byteLength;if(ae.isURLSearchParams(i)&&(i=i+""),ae.isString(i))return(await Xy(i)).byteLength},$y=async(i,e)=>{const t=ae.toFiniteNumber(i.getContentLength());return t??Yy(e)},Ky=Su&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:o,onDownloadProgress:a,onUploadProgress:l,responseType:c,headers:u,withCredentials:f="same-origin",fetchOptions:d}=k0(i);c=c?(c+"").toLowerCase():"text";let h=Hy([r,s&&s.toAbortSignal()],o),m;const _=h&&h.unsubscribe&&(()=>{h.unsubscribe()});let p;try{if(l&&qy&&t!=="get"&&t!=="head"&&(p=await $y(u,n))!==0){let E=new Request(e,{method:"POST",body:n,duplex:"half"}),w;if(ae.isFormData(n)&&(w=E.headers.get("content-type"))&&u.setContentType(w),E.body){const[x,M]=sm(p,Wc(om(l)));n=lm(E.body,cm,x,M)}}ae.isString(f)||(f=f?"include":"omit");const g="credentials"in Request.prototype;m=new Request(e,{...d,signal:h,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:g?f:void 0});let v=await fetch(m);const y=Xf&&(c==="stream"||c==="response");if(Xf&&(a||y&&_)){const E={};["status","statusText","headers"].forEach(R=>{E[R]=v[R]});const w=ae.toFiniteNumber(v.headers.get("content-length")),[x,M]=a&&sm(w,Wc(om(a),!0))||[];v=new Response(lm(v.body,cm,x,()=>{M&&M(),_&&_()}),E)}c=c||"text";let S=await Xc[ae.findKey(Xc,c)||"text"](v,i);return!y&&_&&_(),await new Promise((E,w)=>{B0(E,w,{data:S,headers:ri.from(v.headers),status:v.status,statusText:v.statusText,config:i,request:m})})}catch(g){throw _&&_(),g&&g.name==="TypeError"&&/fetch/i.test(g.message)?Object.assign(new ct("Network Error",ct.ERR_NETWORK,i,m),{cause:g.cause||g}):ct.from(g,g&&g.code,i,m)}}),qf={http:uy,xhr:ky,fetch:Ky};ae.forEach(qf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const um=i=>`- ${i}`,Jy=i=>ae.isFunction(i)||i===null||i===!1,V0={getAdapter:i=>{i=ae.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let o;if(n=t,!Jy(t)&&(n=qf[(o=String(t)).toLowerCase()],n===void 0))throw new ct(`Unknown adapter '${o}'`);if(n)break;r[o||"#"+s]=n}if(!n){const s=Object.entries(r).map(([a,l])=>`adapter ${a} `+(l===!1?"is not supported by the environment":"is not available in the build"));let o=e?s.length>1?`since :
`+s.map(um).join(`
`):" "+um(s[0]):"as no adapter specified";throw new ct("There is no suitable adapter to dispatch the request "+o,"ERR_NOT_SUPPORT")}return n},adapters:qf};function Hu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Zo(null,i)}function fm(i){return Hu(i),i.headers=ri.from(i.headers),i.data=ku.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),V0.getAdapter(i.adapter||yl.adapter)(i).then(function(n){return Hu(i),n.data=ku.call(i,i.transformResponse,n),n.headers=ri.from(n.headers),n},function(n){return F0(n)||(Hu(i),n&&n.response&&(n.response.data=ku.call(i,i.transformResponse,n.response),n.response.headers=ri.from(n.response.headers))),Promise.reject(n)})}const W0="1.8.1",yu={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{yu[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const hm={};yu.transitional=function(e,t,n){function r(s,o){return"[Axios v"+W0+"] Transitional option '"+s+"'"+o+(n?". "+n:"")}return(s,o,a)=>{if(e===!1)throw new ct(r(o," has been removed"+(t?" in "+t:"")),ct.ERR_DEPRECATED);return t&&!hm[o]&&(hm[o]=!0,console.warn(r(o," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,o,a):!0}};yu.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function Zy(i,e,t){if(typeof i!="object")throw new ct("options must be an object",ct.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],o=e[s];if(o){const a=i[s],l=a===void 0||o(a,s,i);if(l!==!0)throw new ct("option "+s+" must be "+l,ct.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new ct("Unknown option "+s,ct.ERR_BAD_OPTION)}}const wc={assertOptions:Zy,validators:yu},Xi=wc.validators;let As=class{constructor(e){this.defaults=e,this.interceptors={request:new im,response:new im}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=zs(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&wc.assertOptions(n,{silentJSONParsing:Xi.transitional(Xi.boolean),forcedJSONParsing:Xi.transitional(Xi.boolean),clarifyTimeoutError:Xi.transitional(Xi.boolean)},!1),r!=null&&(ae.isFunction(r)?t.paramsSerializer={serialize:r}:wc.assertOptions(r,{encode:Xi.function,serialize:Xi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),wc.assertOptions(t,{baseUrl:Xi.spelling("baseURL"),withXsrfToken:Xi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let o=s&&ae.merge(s.common,s[t.method]);s&&ae.forEach(["delete","get","head","post","put","patch","common"],m=>{delete s[m]}),t.headers=ri.concat(o,s);const a=[];let l=!0;this.interceptors.request.forEach(function(_){typeof _.runWhen=="function"&&_.runWhen(t)===!1||(l=l&&_.synchronous,a.unshift(_.fulfilled,_.rejected))});const c=[];this.interceptors.response.forEach(function(_){c.push(_.fulfilled,_.rejected)});let u,f=0,d;if(!l){const m=[fm.bind(this),void 0];for(m.unshift.apply(m,a),m.push.apply(m,c),d=m.length,u=Promise.resolve(t);f<d;)u=u.then(m[f++],m[f++]);return u}d=a.length;let h=t;for(f=0;f<d;){const m=a[f++],_=a[f++];try{h=m(h)}catch(p){_.call(this,p);break}}try{u=fm.call(this,h)}catch(m){return Promise.reject(m)}for(f=0,d=c.length;f<d;)u=u.then(c[f++],c[f++]);return u}getUri(e){e=zs(this.defaults,e);const t=z0(e.baseURL,e.url,e.allowAbsoluteUrls);return N0(t,e.params,e.paramsSerializer)}};ae.forEach(["delete","get","head","options"],function(e){As.prototype[e]=function(t,n){return this.request(zs(n||{},{method:e,url:t,data:(n||{}).data}))}});ae.forEach(["post","put","patch"],function(e){function t(n){return function(s,o,a){return this.request(zs(a||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}As.prototype[e]=t(),As.prototype[e+"Form"]=t(!0)});let Qy=class X0{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const o=new Promise(a=>{n.subscribe(a),s=a}).then(r);return o.cancel=function(){n.unsubscribe(s)},o},e(function(s,o,a){n.reason||(n.reason=new Zo(s,o,a),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new X0(function(r){e=r}),cancel:e}}};function jy(i){return function(t){return i.apply(null,t)}}function eM(i){return ae.isObject(i)&&i.isAxiosError===!0}const Yf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(Yf).forEach(([i,e])=>{Yf[e]=i});function q0(i){const e=new As(i),t=E0(As.prototype.request,e);return ae.extend(t,As.prototype,e,{allOwnKeys:!0}),ae.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return q0(zs(i,r))},t}const tn=q0(yl);tn.Axios=As;tn.CanceledError=Zo;tn.CancelToken=Qy;tn.isCancel=F0;tn.VERSION=W0;tn.toFormData=vu;tn.AxiosError=ct;tn.Cancel=tn.CanceledError;tn.all=function(e){return Promise.all(e)};tn.spread=jy;tn.isAxiosError=eM;tn.mergeConfig=zs;tn.AxiosHeaders=ri;tn.formToJSON=i=>U0(ae.isHTMLForm(i)?new FormData(i):i);tn.getAdapter=V0.getAdapter;tn.HttpStatusCode=Yf;tn.default=tn;const{Axios:aL,AxiosError:lL,CanceledError:cL,isCancel:uL,CancelToken:fL,VERSION:hL,all:dL,Cancel:pL,isAxiosError:mL,spread:gL,toFormData:_L,AxiosHeaders:xL,HttpStatusCode:vL,formToJSON:SL,getAdapter:yL,mergeConfig:ML}=tn;window.axios=tn;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var $f=!1,Kf=!1,Rs=[],Jf=-1;function tM(i){nM(i)}function nM(i){Rs.includes(i)||Rs.push(i),rM()}function iM(i){let e=Rs.indexOf(i);e!==-1&&e>Jf&&Rs.splice(e,1)}function rM(){!Kf&&!$f&&($f=!0,queueMicrotask(sM))}function sM(){$f=!1,Kf=!0;for(let i=0;i<Rs.length;i++)Rs[i](),Jf=i;Rs.length=0,Jf=-1,Kf=!1}var Qo,$s,jo,Y0,Zf=!0;function oM(i){Zf=!1,i(),Zf=!0}function aM(i){Qo=i.reactive,jo=i.release,$s=e=>i.effect(e,{scheduler:t=>{Zf?tM(t):t()}}),Y0=i.raw}function dm(i){$s=i}function lM(i){let e=()=>{};return[n=>{let r=$s(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),jo(r))},r},()=>{e()}]}function $0(i,e){let t=!0,n,r=$s(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>jo(r)}var K0=[],J0=[],Z0=[];function cM(i){Z0.push(i)}function Rd(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,J0.push(e))}function Q0(i){K0.push(i)}function j0(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function e_(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function uM(i){var e,t;for((e=i._x_effects)==null||e.forEach(iM);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var Cd=new MutationObserver(Id),Pd=!1;function Ld(){Cd.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Pd=!0}function t_(){fM(),Cd.disconnect(),Pd=!1}var la=[];function fM(){let i=Cd.takeRecords();la.push(()=>i.length>0&&Id(i));let e=la.length;queueMicrotask(()=>{if(la.length===e)for(;la.length>0;)la.shift()()})}function $t(i){if(!Pd)return i();t_();let e=i();return Ld(),e}var Dd=!1,qc=[];function hM(){Dd=!0}function dM(){Dd=!1,Id(qc),qc=[]}function Id(i){if(Dd){qc=qc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(o=>{o.nodeType===1&&o._x_marker&&t.add(o)}),i[s].addedNodes.forEach(o=>{if(o.nodeType===1){if(t.has(o)){t.delete(o);return}o._x_marker||e.push(o)}})),i[s].type==="attributes")){let o=i[s].target,a=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(o)||n.set(o,[]),n.get(o).push({name:a,value:o.getAttribute(a)})},u=()=>{r.has(o)||r.set(o,[]),r.get(o).push(a)};o.hasAttribute(a)&&l===null?c():o.hasAttribute(a)?(u(),c()):u()}r.forEach((s,o)=>{e_(o,s)}),n.forEach((s,o)=>{K0.forEach(a=>a(o,s))});for(let s of t)e.some(o=>o.contains(s))||J0.forEach(o=>o(s));for(let s of e)s.isConnected&&Z0.forEach(o=>o(s));e=null,t=null,n=null,r=null}function n_(i){return El(Uo(i))}function Ml(i,e,t){return i._x_dataStack=[e,...Uo(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function Uo(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?Uo(i.host):i.parentNode?Uo(i.parentNode):[]}function El(i){return new Proxy({objects:i},pM)}var pM={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?mM:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(o=>Object.prototype.hasOwnProperty.call(o,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function mM(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function i_(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:o,enumerable:a}])=>{if(a===!1||o===void 0||typeof o=="object"&&o!==null&&o.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof o=="object"&&o!==null&&o._x_interceptor?n[s]=o.initialize(i,l,s):e(o)&&o!==n&&!(o instanceof Element)&&t(o,l)})};return t(i)}function r_(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>gM(n,r),o=>Qf(n,r,o),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,o,a)=>{let l=n.initialize(s,o,a);return t.initialValue=l,r(s,o,a)}}else t.initialValue=n;return t}}function gM(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function Qf(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),Qf(i[e[0]],e.slice(1),t)}}var s_={};function Vi(i,e){s_[i]=e}function jf(i,e){let t=_M(e);return Object.entries(s_).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function _M(i){let[e,t]=f_(i),n={interceptor:r_,...e};return Rd(i,t),n}function xM(i,e,t,...n){try{return t(...n)}catch(r){Za(r,i,e)}}function Za(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var bc=!0;function o_(i){let e=bc;bc=!1;let t=i();return bc=e,t}function Cs(i,e,t={}){let n;return Jn(i,e)(r=>n=r,t),n}function Jn(...i){return a_(...i)}var a_=l_;function vM(i){a_=i}function l_(i,e){let t={};jf(t,i);let n=[t,...Uo(i)],r=typeof e=="function"?SM(n,e):MM(n,e,i);return xM.bind(null,i,e,r)}function SM(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(El([n,...i]),r);Yc(t,s)}}var Gu={};function yM(i,e){if(Gu[i])return Gu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let o=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(o,"name",{value:`[Alpine] ${i}`}),o}catch(o){return Za(o,e,i),Promise.resolve()}})();return Gu[i]=s,s}function MM(i,e,t){let n=yM(e,t);return(r=()=>{},{scope:s={},params:o=[]}={})=>{n.result=void 0,n.finished=!1;let a=El([s,...i]);if(typeof n=="function"){let l=n(n,a).catch(c=>Za(c,t,e));n.finished?(Yc(r,n.result,a,o,t),n.result=void 0):l.then(c=>{Yc(r,c,a,o,t)}).catch(c=>Za(c,t,e)).finally(()=>n.result=void 0)}}}function Yc(i,e,t,n,r){if(bc&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(o=>Yc(i,o,t,n)).catch(o=>Za(o,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var Nd="x-";function ea(i=""){return Nd+i}function EM(i){Nd=i}var $c={};function an(i,e){return $c[i]=e,{before(t){if(!$c[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=ws.indexOf(t);ws.splice(n>=0?n:ws.indexOf("DEFAULT"),0,i)}}}function wM(i){return Object.keys($c).includes(i)}function Od(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([a,l])=>({name:a,value:l})),o=c_(s);s=s.map(a=>o.find(l=>l.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),e=e.concat(s)}let n={};return e.map(p_((s,o)=>n[s]=o)).filter(g_).map(AM(n,t)).sort(RM).map(s=>TM(i,s))}function c_(i){return Array.from(i).map(p_()).filter(e=>!g_(e))}var eh=!1,ya=new Map,u_=Symbol();function bM(i){eh=!0;let e=Symbol();u_=e,ya.set(e,[]);let t=()=>{for(;ya.get(e).length;)ya.get(e).shift()();ya.delete(e)},n=()=>{eh=!1,t()};i(t),n()}function f_(i){let e=[],t=a=>e.push(a),[n,r]=lM(i);return e.push(r),[{Alpine:wl,effect:n,cleanup:t,evaluateLater:Jn.bind(Jn,i),evaluate:Cs.bind(Cs,i)},()=>e.forEach(a=>a())]}function TM(i,e){let t=()=>{},n=$c[e.type]||t,[r,s]=f_(i);j0(i,e.original,s);let o=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),eh?ya.get(u_).push(n):n())};return o.runCleanups=s,o}var h_=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),d_=i=>i;function p_(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=m_.reduce((s,o)=>o(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var m_=[];function Ud(i){m_.push(i)}function g_({name:i}){return __().test(i)}var __=()=>new RegExp(`^${Nd}([^:^.]+)\\b`);function AM(i,e){return({name:t,value:n})=>{let r=t.match(__()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),o=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],a=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:o.map(l=>l.replace(".","")),expression:n,original:a}}}var th="DEFAULT",ws=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",th,"teleport"];function RM(i,e){let t=ws.indexOf(i.type)===-1?th:i.type,n=ws.indexOf(e.type)===-1?th:e.type;return ws.indexOf(t)-ws.indexOf(n)}function Da(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function ks(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>ks(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)ks(n,e),n=n.nextElementSibling}function Ri(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var pm=!1;function CM(){pm&&Ri("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),pm=!0,document.body||Ri("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Da(document,"alpine:init"),Da(document,"alpine:initializing"),Ld(),cM(e=>Ar(e,ks)),Rd(e=>na(e)),Q0((e,t)=>{Od(e,t).forEach(n=>n())});let i=e=>!Mu(e.parentElement,!0);Array.from(document.querySelectorAll(S_().join(","))).filter(i).forEach(e=>{Ar(e)}),Da(document,"alpine:initialized"),setTimeout(()=>{IM()})}var Fd=[],x_=[];function v_(){return Fd.map(i=>i())}function S_(){return Fd.concat(x_).map(i=>i())}function y_(i){Fd.push(i)}function M_(i){x_.push(i)}function Mu(i,e=!1){return ta(i,t=>{if((e?S_():v_()).some(r=>t.matches(r)))return!0})}function ta(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return ta(i.parentElement,e)}}function PM(i){return v_().some(e=>i.matches(e))}var E_=[];function LM(i){E_.push(i)}var DM=1;function Ar(i,e=ks,t=()=>{}){ta(i,n=>n._x_ignore)||bM(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),E_.forEach(s=>s(n,r)),Od(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=DM++),n._x_ignore&&r())})})}function na(i,e=ks){e(i,t=>{uM(t),e_(t),delete t._x_marker})}function IM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{wM(t)||n.some(r=>{if(document.querySelector(r))return Ri(`found "${r}", but missing ${e} plugin`),!0})})}var nh=[],Bd=!1;function zd(i=()=>{}){return queueMicrotask(()=>{Bd||setTimeout(()=>{ih()})}),new Promise(e=>{nh.push(()=>{i(),e()})})}function ih(){for(Bd=!1;nh.length;)nh.shift()()}function NM(){Bd=!0}function kd(i,e){return Array.isArray(e)?mm(i,e.join(" ")):typeof e=="object"&&e!==null?OM(i,e):typeof e=="function"?kd(i,e()):mm(i,e)}function mm(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function OM(i,e){let t=a=>a.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([a,l])=>l?t(a):!1).filter(Boolean),r=Object.entries(e).flatMap(([a,l])=>l?!1:t(a)).filter(Boolean),s=[],o=[];return r.forEach(a=>{i.classList.contains(a)&&(i.classList.remove(a),o.push(a))}),n.forEach(a=>{i.classList.contains(a)||(i.classList.add(a),s.push(a))}),()=>{o.forEach(a=>i.classList.add(a)),s.forEach(a=>i.classList.remove(a))}}function Eu(i,e){return typeof e=="object"&&e!==null?UM(i,e):FM(i,e)}function UM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=BM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{Eu(i,t)}}function FM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function BM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function rh(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}an("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?kM(i,t,e):zM(i,n,e))});function zM(i,e,t){w_(i,kd,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function kM(i,e,t){w_(i,Eu);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((g,v)=>v<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((g,v)=>v>e.indexOf("out")));let o=!e.includes("opacity")&&!e.includes("scale"),a=o||e.includes("opacity"),l=o||e.includes("scale"),c=a?0:1,u=l?ca(e,"scale",95)/100:1,f=ca(e,"delay",0)/1e3,d=ca(e,"origin","center"),h="opacity, transform",m=ca(e,"duration",150)/1e3,_=ca(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${m}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${_}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function w_(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){sh(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){sh(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((o,a)=>{i._x_transition.out(()=>{},()=>o(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>a({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let o=b_(i);o?(o._x_hideChildren||(o._x_hideChildren=[]),o._x_hideChildren.push(i)):r(()=>{let a=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(a)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};a(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function b_(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:b_(e)}function sh(i,e,{during:t,start:n,end:r}={},s=()=>{},o=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),o();return}let a,l,c;HM(i,{start(){a=e(i,n)},during(){l=e(i,t)},before:s,end(){a(),c=e(i,r)},after:o,cleanup(){l(),c()}})}function HM(i,e){let t,n,r,s=rh(()=>{$t(()=>{t=!0,n||e.before(),r||(e.end(),ih()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(o){this.beforeCancels.push(o)},cancel:rh(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},$t(()=>{e.start(),e.during()}),NM(),requestAnimationFrame(()=>{if(t)return;let o=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,a=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;o===0&&(o=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),$t(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||($t(()=>{e.end()}),ih(),setTimeout(i._x_transitioning.finish,o+a),r=!0)})})}function ca(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var es=!1;function as(i,e=()=>{}){return(...t)=>es?e(...t):i(...t)}function GM(i){return(...e)=>es&&i(...e)}var T_=[];function wu(i){T_.push(i)}function VM(i,e){T_.forEach(t=>t(i,e)),es=!0,A_(()=>{Ar(e,(t,n)=>{n(t,()=>{})})}),es=!1}var oh=!1;function WM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),es=!0,oh=!0,A_(()=>{XM(e)}),es=!1,oh=!1}function XM(i){let e=!1;Ar(i,(n,r)=>{ks(n,(s,o)=>{if(e&&PM(s))return o();e=!0,r(s,o)})})}function A_(i){let e=$s;dm((t,n)=>{let r=e(t);return jo(r),()=>{}}),i(),dm(e)}function R_(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=Qo({})),i._x_bindings[e]=t,e=n.includes("camel")?jM(e):e,e){case"value":qM(i,t);break;case"style":$M(i,t);break;case"class":YM(i,t);break;case"selected":case"checked":KM(i,e,t);break;default:C_(i,e,t);break}}function qM(i,e){if(D_(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=Tc(i.value)===e:i.checked=gm(i.value,e));else if(Hd(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>gm(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")QM(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function YM(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=kd(i,e)}function $M(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=Eu(i,e)}function KM(i,e,t){C_(i,e,t),ZM(i,e,t)}function C_(i,e,t){[null,void 0,!1].includes(t)&&tE(e)?i.removeAttribute(e):(P_(e)&&(t=e),JM(i,e,t))}function JM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function ZM(i,e,t){i[e]!==t&&(i[e]=t)}function QM(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function jM(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function gm(i,e){return i==e}function Tc(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var eE=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function P_(i){return eE.has(i)}function tE(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function nE(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:L_(i,e,t)}function iE(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,o_(()=>Cs(i,r.expression))}return L_(i,e,t)}function L_(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:P_(e)?!![e,"true"].includes(n):n}function Hd(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function D_(i){return i.type==="radio"||i.localName==="ui-radio"}function I_(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function N_(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function O_({get:i,set:e},{get:t,set:n}){let r=!0,s,o=$s(()=>{let a=i(),l=t();if(r)n(Vu(a)),r=!1;else{let c=JSON.stringify(a),u=JSON.stringify(l);c!==s?n(Vu(a)):c!==u&&e(Vu(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{jo(o)}}function Vu(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function rE(i){(Array.isArray(i)?i:[i]).forEach(t=>t(wl))}var vs={},_m=!1;function sE(i,e){if(_m||(vs=Qo(vs),_m=!0),e===void 0)return vs[i];vs[i]=e,i_(vs[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&vs[i].init()}function oE(){return vs}var U_={};function aE(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?F_(i,t()):(U_[i]=t,()=>{})}function lE(i){return Object.entries(U_).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function F_(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([o,a])=>({name:o,value:a})),s=c_(r);return r=r.map(o=>s.find(a=>a.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),Od(i,r,t).map(o=>{n.push(o.runCleanups),o()}),()=>{for(;n.length;)n.pop()()}}var B_={};function cE(i,e){B_[i]=e}function uE(i,e){return Object.entries(B_).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var fE={get reactive(){return Qo},get release(){return jo},get effect(){return $s},get raw(){return Y0},version:"3.14.8",flushAndStopDeferringMutations:dM,dontAutoEvaluateFunctions:o_,disableEffectScheduling:oM,startObservingMutations:Ld,stopObservingMutations:t_,setReactivityEngine:aM,onAttributeRemoved:j0,onAttributesAdded:Q0,closestDataStack:Uo,skipDuringClone:as,onlyDuringClone:GM,addRootSelector:y_,addInitSelector:M_,interceptClone:wu,addScopeToNode:Ml,deferMutations:hM,mapAttributes:Ud,evaluateLater:Jn,interceptInit:LM,setEvaluator:vM,mergeProxies:El,extractProp:iE,findClosest:ta,onElRemoved:Rd,closestRoot:Mu,destroyTree:na,interceptor:r_,transition:sh,setStyles:Eu,mutateDom:$t,directive:an,entangle:O_,throttle:N_,debounce:I_,evaluate:Cs,initTree:Ar,nextTick:zd,prefixed:ea,prefix:EM,plugin:rE,magic:Vi,store:sE,start:CM,clone:WM,cloneNode:VM,bound:nE,$data:n_,watch:$0,walk:ks,data:cE,bind:aE},wl=fE;function hE(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var dE=Object.freeze({}),pE=Object.prototype.hasOwnProperty,bu=(i,e)=>pE.call(i,e),Ps=Array.isArray,Ia=i=>z_(i)==="[object Map]",mE=i=>typeof i=="string",Gd=i=>typeof i=="symbol",Tu=i=>i!==null&&typeof i=="object",gE=Object.prototype.toString,z_=i=>gE.call(i),k_=i=>z_(i).slice(8,-1),Vd=i=>mE(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,_E=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},xE=_E(i=>i.charAt(0).toUpperCase()+i.slice(1)),H_=(i,e)=>i!==e&&(i===i||e===e),ah=new WeakMap,ua=[],$i,Ls=Symbol("iterate"),lh=Symbol("Map key iterate");function vE(i){return i&&i._isEffect===!0}function SE(i,e=dE){vE(i)&&(i=i.raw);const t=EE(i,e);return e.lazy||t(),t}function yE(i){i.active&&(G_(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var ME=0;function EE(i,e){const t=function(){if(!t.active)return i();if(!ua.includes(t)){G_(t);try{return bE(),ua.push(t),$i=t,i()}finally{ua.pop(),V_(),$i=ua[ua.length-1]}}};return t.id=ME++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function G_(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var Fo=!0,Wd=[];function wE(){Wd.push(Fo),Fo=!1}function bE(){Wd.push(Fo),Fo=!0}function V_(){const i=Wd.pop();Fo=i===void 0?!0:i}function Hi(i,e,t){if(!Fo||$i===void 0)return;let n=ah.get(i);n||ah.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has($i)||(r.add($i),$i.deps.push(r),$i.options.onTrack&&$i.options.onTrack({effect:$i,target:i,type:e,key:t}))}function ts(i,e,t,n,r,s){const o=ah.get(i);if(!o)return;const a=new Set,l=u=>{u&&u.forEach(f=>{(f!==$i||f.allowRecurse)&&a.add(f)})};if(e==="clear")o.forEach(l);else if(t==="length"&&Ps(i))o.forEach((u,f)=>{(f==="length"||f>=n)&&l(u)});else switch(t!==void 0&&l(o.get(t)),e){case"add":Ps(i)?Vd(t)&&l(o.get("length")):(l(o.get(Ls)),Ia(i)&&l(o.get(lh)));break;case"delete":Ps(i)||(l(o.get(Ls)),Ia(i)&&l(o.get(lh)));break;case"set":Ia(i)&&l(o.get(Ls));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};a.forEach(c)}var TE=hE("__proto__,__v_isRef,__isVue"),W_=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(Gd)),AE=X_(),RE=X_(!0),xm=CE();function CE(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=Ut(this);for(let s=0,o=this.length;s<o;s++)Hi(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(Ut)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){wE();const n=Ut(this)[e].apply(this,t);return V_(),n}}),i}function X_(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?VE:K_:e?GE:$_).get(n))return n;const o=Ps(n);if(!i&&o&&bu(xm,r))return Reflect.get(xm,r,s);const a=Reflect.get(n,r,s);return(Gd(r)?W_.has(r):TE(r))||(i||Hi(n,"get",r),e)?a:ch(a)?!o||!Vd(r)?a.value:a:Tu(a)?i?J_(a):$d(a):a}}var PE=LE();function LE(i=!1){return function(t,n,r,s){let o=t[n];if(!i&&(r=Ut(r),o=Ut(o),!Ps(t)&&ch(o)&&!ch(r)))return o.value=r,!0;const a=Ps(t)&&Vd(n)?Number(n)<t.length:bu(t,n),l=Reflect.set(t,n,r,s);return t===Ut(s)&&(a?H_(r,o)&&ts(t,"set",n,r,o):ts(t,"add",n,r)),l}}function DE(i,e){const t=bu(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&ts(i,"delete",e,void 0,n),r}function IE(i,e){const t=Reflect.has(i,e);return(!Gd(e)||!W_.has(e))&&Hi(i,"has",e),t}function NE(i){return Hi(i,"iterate",Ps(i)?"length":Ls),Reflect.ownKeys(i)}var OE={get:AE,set:PE,deleteProperty:DE,has:IE,ownKeys:NE},UE={get:RE,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},Xd=i=>Tu(i)?$d(i):i,qd=i=>Tu(i)?J_(i):i,Yd=i=>i,Au=i=>Reflect.getPrototypeOf(i);function Pl(i,e,t=!1,n=!1){i=i.__v_raw;const r=Ut(i),s=Ut(e);e!==s&&!t&&Hi(r,"get",e),!t&&Hi(r,"get",s);const{has:o}=Au(r),a=n?Yd:t?qd:Xd;if(o.call(r,e))return a(i.get(e));if(o.call(r,s))return a(i.get(s));i!==r&&i.get(e)}function Ll(i,e=!1){const t=this.__v_raw,n=Ut(t),r=Ut(i);return i!==r&&!e&&Hi(n,"has",i),!e&&Hi(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function Dl(i,e=!1){return i=i.__v_raw,!e&&Hi(Ut(i),"iterate",Ls),Reflect.get(i,"size",i)}function vm(i){i=Ut(i);const e=Ut(this);return Au(e).has.call(e,i)||(e.add(i),ts(e,"add",i,i)),this}function Sm(i,e){e=Ut(e);const t=Ut(this),{has:n,get:r}=Au(t);let s=n.call(t,i);s?Y_(t,n,i):(i=Ut(i),s=n.call(t,i));const o=r.call(t,i);return t.set(i,e),s?H_(e,o)&&ts(t,"set",i,e,o):ts(t,"add",i,e),this}function ym(i){const e=Ut(this),{has:t,get:n}=Au(e);let r=t.call(e,i);r?Y_(e,t,i):(i=Ut(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,o=e.delete(i);return r&&ts(e,"delete",i,void 0,s),o}function Mm(){const i=Ut(this),e=i.size!==0,t=Ia(i)?new Map(i):new Set(i),n=i.clear();return e&&ts(i,"clear",void 0,void 0,t),n}function Il(i,e){return function(n,r){const s=this,o=s.__v_raw,a=Ut(o),l=e?Yd:i?qd:Xd;return!i&&Hi(a,"iterate",Ls),o.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function Nl(i,e,t){return function(...n){const r=this.__v_raw,s=Ut(r),o=Ia(s),a=i==="entries"||i===Symbol.iterator&&o,l=i==="keys"&&o,c=r[i](...n),u=t?Yd:e?qd:Xd;return!e&&Hi(s,"iterate",l?lh:Ls),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function Ir(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${xE(i)} operation ${t}failed: target is readonly.`,Ut(this))}return i==="delete"?!1:this}}function FE(){const i={get(s){return Pl(this,s)},get size(){return Dl(this)},has:Ll,add:vm,set:Sm,delete:ym,clear:Mm,forEach:Il(!1,!1)},e={get(s){return Pl(this,s,!1,!0)},get size(){return Dl(this)},has:Ll,add:vm,set:Sm,delete:ym,clear:Mm,forEach:Il(!1,!0)},t={get(s){return Pl(this,s,!0)},get size(){return Dl(this,!0)},has(s){return Ll.call(this,s,!0)},add:Ir("add"),set:Ir("set"),delete:Ir("delete"),clear:Ir("clear"),forEach:Il(!0,!1)},n={get(s){return Pl(this,s,!0,!0)},get size(){return Dl(this,!0)},has(s){return Ll.call(this,s,!0)},add:Ir("add"),set:Ir("set"),delete:Ir("delete"),clear:Ir("clear"),forEach:Il(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=Nl(s,!1,!1),t[s]=Nl(s,!0,!1),e[s]=Nl(s,!1,!0),n[s]=Nl(s,!0,!0)}),[i,t,e,n]}var[BE,zE,EL,wL]=FE();function q_(i,e){const t=i?zE:BE;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(bu(t,r)&&r in n?t:n,r,s)}var kE={get:q_(!1)},HE={get:q_(!0)};function Y_(i,e,t){const n=Ut(t);if(n!==t&&e.call(i,n)){const r=k_(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var $_=new WeakMap,GE=new WeakMap,K_=new WeakMap,VE=new WeakMap;function WE(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function XE(i){return i.__v_skip||!Object.isExtensible(i)?0:WE(k_(i))}function $d(i){return i&&i.__v_isReadonly?i:Z_(i,!1,OE,kE,$_)}function J_(i){return Z_(i,!0,UE,HE,K_)}function Z_(i,e,t,n,r){if(!Tu(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const o=XE(i);if(o===0)return i;const a=new Proxy(i,o===2?n:t);return r.set(i,a),a}function Ut(i){return i&&Ut(i.__v_raw)||i}function ch(i){return!!(i&&i.__v_isRef===!0)}Vi("nextTick",()=>zd);Vi("dispatch",i=>Da.bind(Da,i));Vi("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),a=$0(()=>{let l;return s(c=>l=c),l},r);t(a)});Vi("store",oE);Vi("data",i=>n_(i));Vi("root",i=>Mu(i));Vi("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=El(qE(i))),i._x_refs_proxy));function qE(i){let e=[];return ta(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var Wu={};function Q_(i){return Wu[i]||(Wu[i]=0),++Wu[i]}function YE(i,e){return ta(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function $E(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=Q_(e))}Vi("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return KE(i,r,e,()=>{let s=YE(i,t),o=s?s._x_ids[t]:Q_(t);return n?`${t}-${o}-${n}`:`${t}-${o}`})});wu((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function KE(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Vi("el",i=>i);j_("Focus","focus","focus");j_("Persist","persist","persist");function j_(i,e,t){Vi(e,n=>Ri(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}an("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),o=()=>{let u;return s(f=>u=f),u},a=n(`${e} = __placeholder`),l=u=>a(()=>{},{scope:{__placeholder:u}}),c=o();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,f=i._x_model.set,d=O_({get(){return u()},set(h){f(h)}},{get(){return o()},set(h){l(h)}});r(d)})});an("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ri("x-teleport can only be used on a <template> tag",i);let r=Em(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(a=>{s.addEventListener(a,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),Ml(s,{},i);let o=(a,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(a,l):c.includes("append")?l.parentNode.insertBefore(a,l.nextSibling):l.appendChild(a)};$t(()=>{o(s,r,e),as(()=>{Ar(s)})()}),i._x_teleportPutBack=()=>{let a=Em(t);$t(()=>{o(i._x_teleport,a,e)})},n(()=>$t(()=>{s.remove(),na(s)}))});var JE=document.createElement("div");function Em(i){let e=as(()=>document.querySelector(i),()=>JE)();return e||Ri(`Cannot find x-teleport element for selector: "${i}"`),e}var ex=()=>{};ex.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};an("ignore",ex);an("effect",as((i,{expression:e},{effect:t})=>{t(Jn(i,e))}));function uh(i,e,t,n){let r=i,s=l=>n(l),o={},a=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=ZE(e)),t.includes("camel")&&(e=QE(e)),t.includes("passive")&&(o.passive=!0),t.includes("capture")&&(o.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=Kc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=I_(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=Kc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=N_(s,c)}return t.includes("prevent")&&(s=a(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=a(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=a(s,(l,c)=>{l(c),r.removeEventListener(e,s,o)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=a(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=a(s,(l,c)=>{c.target===i&&l(c)})),(ew(e)||tx(e))&&(s=a(s,(l,c)=>{tw(c,t)||l(c)})),r.addEventListener(e,s,o),()=>{r.removeEventListener(e,s,o)}}function ZE(i){return i.replace(/-/g,".")}function QE(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Kc(i){return!Array.isArray(i)&&!isNaN(i)}function jE(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function ew(i){return["keydown","keyup"].includes(i)}function tx(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function tw(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,Kc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,Kc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&wm(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(o=>((o==="cmd"||o==="super")&&(o="meta"),i[`${o}Key`])).length===r.length&&(tx(i.type)||wm(i.key).includes(t[0])))}function wm(i){if(!i)return[];i=jE(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}an("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let o=Jn(s,t),a;typeof t=="string"?a=Jn(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?a=Jn(s,`${t()} = __placeholder`):a=()=>{};let l=()=>{let d;return o(h=>d=h),bm(d)?d.get():d},c=d=>{let h;o(m=>h=m),bm(h)?h.set(d):a(()=>{},{scope:{__placeholder:d}})};typeof t=="string"&&i.type==="radio"&&$t(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let f=es?()=>{}:uh(i,u,e,d=>{c(Xu(i,e,d,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||Hd(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(Xu(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=f,r(()=>i._x_removeModelListeners.default()),i.form){let d=uh(i.form,"reset",[],h=>{zd(()=>i._x_model&&i._x_model.set(Xu(i,e,{target:i},l())))});r(()=>d())}i._x_model={get(){return l()},set(d){c(d)}},i._x_forceModelUpdate=d=>{d===void 0&&typeof t=="string"&&t.match(/\./)&&(d=""),window.fromModel=!0,$t(()=>R_(i,"value",d)),delete window.fromModel},n(()=>{let d=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(d)})});function Xu(i,e,t,n){return $t(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if(Hd(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=qu(t.target.value):e.includes("boolean")?r=Tc(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!nw(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return qu(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Tc(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return D_(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?qu(r):e.includes("boolean")?Tc(r):e.includes("trim")?r.trim():r}}})}function qu(i){let e=i?parseFloat(i):null;return iw(e)?e:i}function nw(i,e){return i==e}function iw(i){return!Array.isArray(i)&&!isNaN(i)}function bm(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}an("cloak",i=>queueMicrotask(()=>$t(()=>i.removeAttribute(ea("cloak")))));M_(()=>`[${ea("init")}]`);an("init",as((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));an("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{$t(()=>{i.textContent=s})})})});an("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{$t(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,Ar(i),delete i._x_ignoreSelf})})})});Ud(h_(":",d_(ea("bind:"))));var nx=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:o})=>{if(!e){let l={};lE(l),Jn(i,n)(u=>{F_(i,u,r)},{scope:l});return}if(e==="key")return rw(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let a=Jn(i,n);s(()=>a(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),$t(()=>R_(i,e,l,t))})),o(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};nx.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};an("bind",nx);function rw(i,e){i._x_keyExpression=e}y_(()=>`[${ea("data")}]`);an("data",(i,{expression:e},{cleanup:t})=>{if(sw(i))return;e=e===""?"{}":e;let n={};jf(n,i);let r={};uE(r,n);let s=Cs(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),jf(s,i);let o=Qo(s);i_(o);let a=Ml(i,o);o.init&&Cs(i,o.init),t(()=>{o.destroy&&Cs(i,o.destroy),a()})});wu((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function sw(i){return es?oh?!0:i.hasAttribute("data-has-alpine-state"):!1}an("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=Jn(i,t);i._x_doHide||(i._x_doHide=()=>{$t(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{$t(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},o=()=>{i._x_doShow(),i._x_isShown=!0},a=()=>setTimeout(o),l=rh(f=>f?o():s(),f=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,f,o,s):f?a():s()}),c,u=!0;n(()=>r(f=>{!u&&f===c||(e.includes("immediate")&&(f?a():s()),l(f),c=f,u=!1)}))});an("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=aw(e),s=Jn(i,r.items),o=Jn(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>ow(i,r,s,o)),n(()=>{Object.values(i._x_lookup).forEach(a=>$t(()=>{na(a),a.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function ow(i,e,t,n){let r=o=>typeof o=="object"&&!Array.isArray(o),s=i;t(o=>{lw(o)&&o>=0&&(o=Array.from(Array(o).keys(),p=>p+1)),o===void 0&&(o=[]);let a=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(o))o=Object.entries(o).map(([p,g])=>{let v=Tm(e,g,p,o);n(y=>{u.includes(y)&&Ri("Duplicate key on x-for",i),u.push(y)},{scope:{index:p,...v}}),c.push(v)});else for(let p=0;p<o.length;p++){let g=Tm(e,o[p],p,o);n(v=>{u.includes(v)&&Ri("Duplicate key on x-for",i),u.push(v)},{scope:{index:p,...g}}),c.push(g)}let f=[],d=[],h=[],m=[];for(let p=0;p<l.length;p++){let g=l[p];u.indexOf(g)===-1&&h.push(g)}l=l.filter(p=>!h.includes(p));let _="template";for(let p=0;p<u.length;p++){let g=u[p],v=l.indexOf(g);if(v===-1)l.splice(p,0,g),f.push([_,p]);else if(v!==p){let y=l.splice(p,1)[0],S=l.splice(v-1,1)[0];l.splice(p,0,S),l.splice(v,0,y),d.push([y,S])}else m.push(g);_=g}for(let p=0;p<h.length;p++){let g=h[p];g in a&&($t(()=>{na(a[g]),a[g].remove()}),delete a[g])}for(let p=0;p<d.length;p++){let[g,v]=d[p],y=a[g],S=a[v],E=document.createElement("div");$t(()=>{S||Ri('x-for ":key" is undefined or invalid',s,v,a),S.after(E),y.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),E.before(y),y._x_currentIfEl&&y.after(y._x_currentIfEl),E.remove()}),S._x_refreshXForScope(c[u.indexOf(v)])}for(let p=0;p<f.length;p++){let[g,v]=f[p],y=g==="template"?s:a[g];y._x_currentIfEl&&(y=y._x_currentIfEl);let S=c[v],E=u[v],w=document.importNode(s.content,!0).firstElementChild,x=Qo(S);Ml(w,x,s),w._x_refreshXForScope=M=>{Object.entries(M).forEach(([R,A])=>{x[R]=A})},$t(()=>{y.after(w),as(()=>Ar(w))()}),typeof E=="object"&&Ri("x-for key cannot be an object, it must be a string or an integer",s),a[E]=w}for(let p=0;p<m.length;p++)a[m[p]]._x_refreshXForScope(c[u.indexOf(m[p])]);s._x_prevKeys=u})}function aw(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let o=r[1].replace(t,"").trim(),a=o.match(e);return a?(s.item=o.replace(e,"").trim(),s.index=a[1].trim(),a[2]&&(s.collection=a[2].trim())):s.item=o,s}function Tm(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(o=>o.trim()).forEach((o,a)=>{r[o]=e[a]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(o=>o.trim()).forEach(o=>{r[o]=e[o]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function lw(i){return!Array.isArray(i)&&!isNaN(i)}function ix(){}ix.inline=(i,{expression:e},{cleanup:t})=>{let n=Mu(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};an("ref",ix);an("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ri("x-if can only be used on a <template> tag",i);let r=Jn(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let a=i.content.cloneNode(!0).firstElementChild;return Ml(a,{},i),$t(()=>{i.after(a),as(()=>Ar(a))()}),i._x_currentIfEl=a,i._x_undoIf=()=>{$t(()=>{na(a),a.remove()}),delete i._x_currentIfEl},a},o=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(a=>{a?s():o()})),n(()=>i._x_undoIf&&i._x_undoIf())});an("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>$E(i,r))});wu((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});Ud(h_("@",d_(ea("on:"))));an("on",as((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?Jn(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let o=uh(i,e,t,a=>{s(()=>{},{scope:{$event:a},params:[a]})});r(()=>o())}));Ru("Collapse","collapse","collapse");Ru("Intersect","intersect","intersect");Ru("Focus","trap","focus");Ru("Mask","mask","mask");function Ru(i,e,t){an(e,n=>Ri(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}wl.setEvaluator(l_);wl.setReactivityEngine({reactive:$d,effect:SE,release:yE,raw:Ut});var cw=wl,Kd=cw;function _r(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function rx(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var yi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Qa={duration:.5,overwrite:!1,delay:0},Jd,An,Bt,nr=1e8,Mn=1/nr,fh=Math.PI*2,uw=fh/4,fw=0,sx=Math.sqrt,hw=Math.cos,dw=Math.sin,Sn=function(e){return typeof e=="string"},Zt=function(e){return typeof e=="function"},Rr=function(e){return typeof e=="number"},Zd=function(e){return typeof e>"u"},ar=function(e){return typeof e=="object"},si=function(e){return e!==!1},Qd=function(){return typeof window<"u"},Ol=function(e){return Zt(e)||Sn(e)},ox=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},kn=Array.isArray,pw=/random\([^)]+\)/g,mw=/,\s*/g,Am=/(?:-?\.?\d|\.)+/gi,ax=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Mo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Yu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,lx=/[+-]=-?[.\d]+/,gw=/[^,'"\[\]\s]+/gi,_w=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Vt,Ki,hh,jd,Mi={},Jc={},cx,ux=function(e){return(Jc=Bo(e,Mi))&&ci},ep=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ja=function(e,t){return!t&&console.warn(e)},fx=function(e,t){return e&&(Mi[e]=t)&&Jc&&(Jc[e]=t)||Mi},el=function(){return 0},xw={suppressEvents:!0,isStart:!0,kill:!1},Ac={suppressEvents:!0,kill:!1},vw={suppressEvents:!0},tp={},Kr=[],dh={},hx,pi={},$u={},Rm=30,Rc=[],np="",ip=function(e){var t=e[0],n,r;if(ar(t)||Zt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Rc.length;r--&&!Rc[r].targetTest(t););n=Rc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Nx(e[r],n)))||e.splice(r,1);return e},Ds=function(e){return e._gsap||ip(Ci(e))[0]._gsap},dx=function(e,t,n){return(n=e[t])&&Zt(n)?e[t]():Zd(n)&&e.getAttribute&&e.getAttribute(t)||n},oi=function(e,t){return(e=e.split(",")).forEach(t)||e},Qt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},To=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Sw=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Zc=function(){var e=Kr.length,t=Kr.slice(0),n,r;for(dh={},Kr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},rp=function(e){return!!(e._initted||e._startAt||e.add)},px=function(e,t,n,r){Kr.length&&!An&&Zc(),e.render(t,n,!!(An&&t<0&&rp(e))),Kr.length&&!An&&Zc()},mx=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(gw).length<2?t:Sn(e)?e.trim():e},gx=function(e){return e},Ei=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yw=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},Bo=function(e,t){for(var n in t)e[n]=t[n];return e},Cm=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ar(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Qc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Na=function(e){var t=e.parent||Vt,n=e.keyframes?yw(kn(e.keyframes)):Ei;if(si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Mw=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},_x=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Cu=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ns=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Is=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Ew=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ph=function(e,t,n,r){return e._startAt&&(An?e._startAt.revert(Ac):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},ww=function i(e){return!e||e._ts&&i(e.parent)},Pm=function(e){return e._repeat?zo(e._tTime,e=e.duration()+e._rDelay)*e:0},zo=function(e,t){var n=Math.floor(e=Gt(e/t));return e&&n===e?n-1:n},jc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Pu=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Mn)||0))},Lu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Pu(e),n._dirty||Is(n,e)),e},xx=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=jc(e.rawTime(),t),(!t._dur||bl(0,t.totalDuration(),n)-t._tTime>Mn)&&t.render(n,!0)),Is(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},Qi=function(e,t,n,r){return t.parent&&ns(t),t._start=Gt((Rr(n)?n:!n&&eu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Vt?bi(e,n,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),_x(e,t,"_first","_last",e._sort?"_start":0),eu(t)||(e._recent=t),r||xx(e,t),e._ts<0&&Lu(e,e._tTime),e},vx=function(e,t){return(Mi.ScrollTrigger||ep("scrollTrigger",t))&&Mi.ScrollTrigger.create(t,e)},Sx=function(e,t,n,r,s){if(op(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!An&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&hx!==gi.frame)return Kr.push(e),e._lazy=[s,r],1},bw=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},eu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Tw=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&bw(e)&&!(!e._initted&&eu(e))||(e._ts<0||e._dp._ts<0)&&!eu(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=bl(0,e._tDur,t),u=zo(l,a),e._yoyo&&u&1&&(o=1-o),u!==zo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||An||r||e._zTime===Mn||!t&&e._zTime){if(!e._initted&&Sx(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?Mn:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ph(e,t,n,!0),e._onUpdate&&!n&&xi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ns(e,1),!n&&!An&&(xi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Aw=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ko=function(e,t,n,r){var s=e._repeat,o=Gt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Gt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Lu(e,e._tTime=e._tDur*a),e.parent&&Pu(e),n||Is(e.parent,e),e},Lm=function(e){return e instanceof ti?Is(e):ko(e,e._dur)},Rw={_start:0,endTime:el,totalDuration:el},bi=function i(e,t,n){var r=e.labels,s=e._recent||Rw,o=e.duration()>=nr?s.endTime(!1):e._dur,a,l,c;return Sn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(kn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Oa=function(e,t,n){var r=Rr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new on(t[0],o,t[s+1])},ls=function(e,t){return e||e===0?t(e):t},bl=function(e,t,n){return n<e?e:n>t?t:n},Bn=function(e,t){return!Sn(e)||!(t=_w.exec(e))?"":t[1]},Cw=function(e,t,n){return ls(n,function(r){return bl(e,t,r)})},mh=[].slice,yx=function(e,t){return e&&ar(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ar(e[0]))&&!e.nodeType&&e!==Ki},Pw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Sn(r)&&!t||yx(r,1)?(s=n).push.apply(s,Ci(r)):n.push(r)})||n},Ci=function(e,t,n){return Bt&&!t&&Bt.selector?Bt.selector(e):Sn(e)&&!n&&(hh||!Ho())?mh.call((t||jd).querySelectorAll(e),0):kn(e)?Pw(e,n):yx(e)?mh.call(e,0):e?[e]:[]},gh=function(e){return e=Ci(e)[0]||ja("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ci(t,n.querySelectorAll?n:n===e?ja("Invalid scope")||jd.createElement("div"):e)}},Mx=function(e){return e.sort(function(){return .5-Math.random()})},Ex=function(e){if(Zt(e))return e;var t=ar(e)?e:{each:e},n=Ns(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Sn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,m){var _=(m||t).length,p=o[_],g,v,y,S,E,w,x,M,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,nr])[1],!R){for(x=-1e8;x<(x=m[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=o[_]=[],g=l?Math.min(R,_)*u-.5:r%R,v=R===nr?0:l?_*f/R-.5:r/R|0,x=0,M=nr,w=0;w<_;w++)y=w%R-g,S=v-(w/R|0),p[w]=E=c?Math.abs(c==="y"?S:y):sx(y*y+S*S),E>x&&(x=E),E<M&&(M=E);r==="random"&&Mx(p),p.max=x-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(r==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Bn(t.amount||t.each)||0,n=n&&_<0?Vw(n):n}return _=(p[d]-p.min)/p.max||0,Gt(p.b+(n?n(_):_)*p.v)+p.u}},_h=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Gt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Rr(n)?0:Bn(n))}},wx=function(e,t){var n=kn(e),r,s;return!n&&ar(e)&&(r=n=e.radius||nr,e.values?(e=Ci(e.values),(s=!Rr(e[0]))&&(r*=r)):e=_h(e.increment)),ls(t,n?Zt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=nr,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||Rr(o)?u:u+Bn(o)}:_h(e))},bx=function(e,t,n,r){return ls(kn(e)?!t:n===!0?!!(n=0):!r,function(){return kn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Lw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},Dw=function(e,t){return function(n){return e(parseFloat(n))+(t||Bn(n))}},Iw=function(e,t,n){return Ax(e,t,0,1,n)},Tx=function(e,t,n){return ls(n,function(r){return e[~~t(r)]})},Nw=function i(e,t,n){var r=t-e;return kn(e)?Tx(e,i(0,e.length),t):ls(n,function(s){return(r+(s-e)%r)%r+e})},Ow=function i(e,t,n){var r=t-e,s=r*2;return kn(e)?Tx(e,i(0,e.length-1),t):ls(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},tl=function(e){return e.replace(pw,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(mw);return bx(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Ax=function(e,t,n,r,s){var o=t-e,a=r-n;return ls(s,function(l){return n+((l-e)/o*a||0)})},Uw=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Sn(e),a={},l,c,u,f,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(kn(e)&&!kn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(m){m*=f;var _=Math.min(d,~~m);return u[_](m-_)},n=t}else r||(e=Bo(kn(e)?[]:{},e));if(!u){for(l in t)sp.call(a,e,l,"get",t[l]);s=function(m){return cp(m,a)||(o?e.p:e)}}}return ls(n,s)},Dm=function(e,t,n){var r=e.labels,s=nr,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(e,t,n){var r=e.vars,s=r[t],o=Bt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Kr.length&&Zc(),a&&(Bt=a),u=l?s.apply(c,l):s.call(c),Bt=o,u},Ma=function(e){return ns(e),e.scrollTrigger&&e.scrollTrigger.kill(!!An),e.progress()<1&&xi(e,"onInterrupt"),e},Eo,Rx=[],Cx=function(e){if(e)if(e=!e.name&&e.default||e,Qd()||e.headless){var t=e.name,n=Zt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:el,render:cp,add:sp,kill:jw,modifier:Qw,rawVars:0},o={targetTest:0,get:0,getSetter:lp,aliases:{},register:0};if(Ho(),e!==r){if(pi[t])return;Ei(r,Ei(Qc(e,s),o)),Bo(r.prototype,Bo(s,Qc(e,o))),pi[r.prop=t]=r,e.targetTest&&(Rc.push(r),tp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}fx(t,r),e.register&&e.register(ci,r,ai)}else Rx.push(e)},Lt=255,Ea={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},Ku=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},Px=function(e,t,n){var r=e?Rr(e)?[e>>16,e>>8&Lt,e&Lt]:0:Ea.black,s,o,a,l,c,u,f,d,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ea[e])r=Ea[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Lt,r&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Am),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=Ku(l+1/3,s,o),r[1]=Ku(l,s,o),r[2]=Ku(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(ax),n&&r.length<4&&(r[3]=1),r}else r=e.match(Am)||Ea.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Lt,o=r[1]/Lt,a=r[2]/Lt,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Lx=function(e){var t=[],n=[],r=-1;return e.split(Jr).forEach(function(s){var o=s.match(Mo)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},Im=function(e,t,n){var r="",s=(e+r).match(Jr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=Px(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Lx(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Jr,"1").split(Mo),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Jr),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},Jr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ea)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),Fw=/hsl[a]?\(/,Dx=function(e){var t=e.join(" "),n;if(Jr.lastIndex=0,Jr.test(t))return n=Fw.test(t),e[1]=Im(e[1],n),e[0]=Im(e[0],n,Lx(e[1])),!0},nl,gi=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,m=function _(p){var g=i()-r,v=p===!0,y,S,E,w;if((g>e||g<0)&&(n+=g-t),r+=g,E=r-n,y=E-o,(y>0||v)&&(w=++f.frame,d=E-f.time*1e3,f.time=E=E/1e3,o+=y+(y>=s?0:s-y),S=1),v||(l=c(_)),S)for(h=0;h<a.length;h++)a[h](E,d,w,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){cx&&(!hh&&Qd()&&(Ki=hh=window,jd=Ki.document||{},Mi.gsap=ci,(Ki.gsapVersions||(Ki.gsapVersions=[])).push(ci.version),ux(Jc||Ki.GreenSockGlobals||!Ki.gsap&&Ki||{}),Rx.forEach(Cx)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},nl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),nl=0,c=el},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,g,v){var y=g?function(S,E,w,x){p(S,E,w,x),f.remove(y)}:p;return f.remove(p),a[v?"unshift":"push"](y),Ho(),y},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&h>=g&&h--},_listeners:a},f}(),Ho=function(){return!nl&&gi.wake()},xt={},Bw=/^[\d.\-M][\d.\-,\s]/,zw=/["']/g,kw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(zw,"").trim():+c,r=l.substr(a+1).trim();return t},Hw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},Gw=function(e){var t=(e+"").split("("),n=xt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[kw(t[1])]:Hw(e).split(",").map(mx)):xt._CE&&Bw.test(e)?xt._CE("",e):n},Vw=function(e){return function(t){return 1-e(1-t)}},Ns=function(e,t){return e&&(Zt(e)?e:xt[e]||Gw(e))||t},Ks=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return oi(e,function(a){xt[a]=Mi[a]=s,xt[o=a.toLowerCase()]=n;for(var l in s)xt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=xt[a+"."+l]=s[l]}),s},Ix=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ju=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/fh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*dw((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Ix(a);return s=fh/s,l.config=function(c,u){return i(e,c,u)},l},Zu=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Ix(n);return r.config=function(s){return i(e,s)},r};oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ks(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});xt.Linear.easeNone=xt.none=xt.Linear.easeIn;Ks("Elastic",Ju("in"),Ju("out"),Ju());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Ks("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ks("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ks("Circ",function(i){return-(sx(1-i*i)-1)});Ks("Sine",function(i){return i===1?1:-hw(i*uw)+1});Ks("Back",Zu("in"),Zu("out"),Zu());xt.SteppedEase=xt.steps=Mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-Mn;return function(a){return((r*bl(0,o,a)|0)+s)*n}}};Qa.ease=xt["quad.out"];oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return np+=i+","+i+"Params,"});var Nx=function(e,t){this.id=fw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:dx,this.set=t?t.getSetter:lp},il=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ko(this,+t.duration,1,1),this.data=t.data,Bt&&(this._ctx=Bt,Bt.data.push(this)),nl||gi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ko(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Ho(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Lu(this,n),!s._dp||s.parent||xx(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Mn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),px(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Pm(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Pm(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?zo(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?jc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(bl(-Math.abs(this._delay),a,s),r!==!1),Pu(this),Ew(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ho(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Mn,o;if(s)for(this._tTime-=Mn,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+Mn){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Gt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Qi(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?jc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=vw);var r=An;return An=n,rp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Lm(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Lm(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(bi(this,n),si(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,si(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Mn)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Zt(n)?n:gx,l=function(){var u=r.then;r.then=null,s&&s(),Zt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ma(this)},i}();Ei(il.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var ti=function(i){rx(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Vt&&Qi(n.parent||Vt,_r(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&vx(_r(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Oa(0,arguments,this),this},t.from=function(r,s,o){return Oa(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Oa(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Na(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(r,s,bi(this,o),1),this},t.call=function(r,s,o){return Qi(this,on.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new on(r,o,bi(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Na(o).immediateRender=si(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Na(a).immediateRender=si(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Gt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,m,_,p,g,v,y,S,E,w,x;if(this!==Vt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,S=this._start,y=this._ts,g=!y,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(d=Gt(u%p),u===l?(_=this._repeat,d=c):(E=Gt(u/p),_=~~E,_&&_===E&&(d=c,_--),d>c&&(d=c)),E=zo(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),w&&_&1&&(d=c-d,x=1),_!==E&&!this._lock){var M=w&&E&1,R=M===(w&&_&1);if(_<E&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:Gt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Aw(this,Gt(a),Gt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!E&&(xi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||d>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-1e-8);break}}h=m}else{h=this._last;for(var A=r<0?r:d;h;){if(m=h._prev,(h._act||A<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,o||An&&rp(h)),d!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=A?-1e-8:Mn);break}}h=m}}if(v&&!s&&(this.pause(),v.render(d>=a?0:-1e-8)._zTime=d>=a?1:-1,this._ts))return this._start=S,Pu(this),this.render(r,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ns(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(xi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Rr(s)||(s=bi(this,s,r)),!(r instanceof il)){if(kn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Sn(r))return this.addLabel(r,s);if(Zt(r))r=on.delayedCall(0,r);else return this}return this!==r?Qi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-1e8);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof on?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Sn(r)?this.removeLabel(r):Zt(r)?this.killTweensOf(r):(r.parent===this&&Cu(this,r),r===this._recent&&(this._recent=this._last),Is(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(gi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=bi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=on.delayedCall(0,s||el,o);return a.data="isPause",this._hasPause=1,Qi(this,a,bi(this,r))},t.removePause=function(r){var s=this._first;for(r=bi(this,r);s;)s._start===r&&s.data==="isPause"&&ns(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Gr!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Ci(r),l=this._first,c=Rr(s),u;l;)l instanceof on?Sw(l._targets,a)&&(c?(!Gr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=bi(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,m=on.to(o,Ei({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Mn,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&ko(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,f||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,Ei({startAt:{time:bi(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Dm(this,bi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Dm(this,bi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Mn)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Gt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Is(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Is(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=nr,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Qi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Gt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ko(o,o===Vt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Vt._ts&&(px(Vt,jc(r,Vt)),hx=gi.frame),gi.frame>=Rm){Rm+=yi.autoSleep||120;var s=Vt._first;if((!s||!s._ts)&&yi.autoSleep&&gi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||gi.sleep()}}},e}(il);Ei(ti.prototype,{_lock:0,_hasPause:0,_forcing:0});var Ww=function(e,t,n,r,s,o,a){var l=new ai(this._pt,e,t,0,1,zx,null,s),c=0,u=0,f,d,h,m,_,p,g,v;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=tl(r)),o&&(v=[n,r],o(v,e,t),n=v[0],r=v[1]),d=n.match(Yu)||[];f=Yu.exec(r);)m=f[0],_=r.substring(c,f.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?To(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=Yu.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(lx.test(r)||g)&&(l.e=0),this._pt=l,l},sp=function(e,t,n,r,s,o,a,l,c,u){Zt(r)&&(r=r(s||0,e,o));var f=e[t],d=n!=="get"?n:Zt(f)?c?e[t.indexOf("set")||!Zt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Zt(f)?c?Kw:Fx:ap,m;if(Sn(r)&&(~r.indexOf("random(")&&(r=tl(r)),r.charAt(1)==="="&&(m=To(d,r)+(Bn(d)||0),(m||m===0)&&(r=m))),!u||d!==r||xh)return!isNaN(d*r)&&r!==""?(m=new ai(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?Zw:Bx,0,h),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&ep(t,r),Ww.call(this,e,t,d,r,h,l||yi.stringFilter,c))},Xw=function(e,t,n,r,s){if(Zt(e)&&(e=Ua(e,s,t,n,r)),!ar(e)||e.style&&e.nodeType||kn(e)||ox(e))return Sn(e)?Ua(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Ua(e[a],s,t,n,r);return o},Ox=function(e,t,n,r,s,o){var a,l,c,u;if(pi[e]&&(a=new pi[e]).init(s,a.rawVars?t[e]:Xw(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new ai(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Eo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Gr,xh,op=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,y=e._overwrite==="auto"&&!Jd,S=e.timeline,E=r.easeReverse||f,w,x,M,R,A,N,I,V,D,z,q,O,Z;if(S&&(!d||!s)&&(s="none"),e._ease=Ns(s,Qa.ease),e._rEase=E&&(Ns(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||d&&!r.stagger){if(V=p[0]?Ds(p[0]).harness:0,O=V&&r[V.prop],w=Qc(r,tp),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&m?Ac:xw),_._lazy=0),o){if(ns(e._startAt=on.set(p,Ei({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An||!a&&!h)&&e._startAt.revert(Ac),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(a=!1),M=Ei({overwrite:!1,data:"isFromStart",lazy:a&&!_&&si(l),immediateRender:a,stagger:0,parent:g},w),O&&(M[V.prop]=O),ns(e._startAt=on.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An?e._startAt.revert(Ac):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,Mn,Mn);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&si(l)||l&&!m,x=0;x<p.length;x++){if(A=p[x],I=A._gsap||ip(p)[x]._gsap,e._ptLookup[x]=z={},dh[I.id]&&Kr.length&&Zc(),q=v===p?x:v.indexOf(A),V&&(D=new V).init(A,O||w,e,q,v)!==!1&&(e._pt=R=new ai(e._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(Y){z[Y]=R}),D.priority&&(N=1)),!V||O)for(M in w)pi[M]&&(D=Ox(M,w,e,q,A,v))?D.priority&&(N=1):z[M]=R=sp.call(e,A,M,"get",w[M],q,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),y&&e._pt&&(Gr=e,Vt.killTweensOf(A,z,e.globalTime(t)),Z=!e.parent,Gr=0),e._pt&&l&&(dh[I.id]=1)}N&&kx(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Z,d&&t<=0&&S.render(nr,!0,!0)},qw=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return xh=1,e.vars[t]="+=0",op(e,a),xh=0,l?ja(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=Qt(n)+Bn(f.e)),f.b&&(f.b=u.s+Bn(f.b))},Yw=function(e,t){var n=e[0]?Ds(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=Bo({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},$w=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(kn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ua=function(e,t,n,r,s){return Zt(e)?e.call(t,n,r,s):Sn(e)&&~e.indexOf("random(")?tl(e):e},tu=np+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Ux={};oi(tu+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Ux[i]=1});tu=tu.split(",");var on=function(i){rx(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Na(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=r.parent||Vt,v=(kn(n)||ox(n)?Rr(n[0]):"length"in r)?[n]:Ci(n),y,S,E,w,x,M,R,A;if(a._targets=v.length?ip(v):ja("GSAP target "+n+" not found. https://gsap.com",!yi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,m||d||Ol(c)||Ol(u)){r=a.vars;var N=r.easeReverse||r.yoyoEase;if(y=a.timeline=new ti({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),y.kill(),y.parent=y._dp=_r(a),y._start=0,d||Ol(c)||Ol(u)){if(w=v.length,R=d&&Ex(d),ar(d))for(x in d)~tu.indexOf(x)&&(A||(A={}),A[x]=d[x]);for(S=0;S<w;S++)E=Qc(r,Ux),E.stagger=0,N&&(E.easeReverse=N),A&&Bo(E,A),M=v[S],E.duration=+Ua(c,_r(a),S,M,v),E.delay=(+Ua(u,_r(a),S,M,v)||0)-a._delay,!d&&w===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),y.to(M,E,R?R(S,M,v):0),y._ease=xt.none;y.duration()?c=u=0:a.timeline=0}else if(m){Na(Ei(y.vars.defaults,{ease:"none"})),y._ease=Ns(m.ease||r.ease||"none");var I=0,V,D,z;if(kn(m))m.forEach(function(q){return y.to(v,q,">")}),y.duration();else{E={};for(x in m)x==="ease"||x==="easeEach"||$w(x,m[x],E,m.easeEach);for(x in E)for(V=E[x].sort(function(q,O){return q.t-O.t}),I=0,S=0;S<V.length;S++)D=V[S],z={ease:D.e,duration:(D.t-(S?V[S-1].t:0))/100*c},z[x]=D.v,y.to(v,z,I),I+=z.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return h===!0&&!Jd&&(Gr=_r(a),Vt.killTweensOf(v),Gr=0),Qi(g,_r(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!m&&a._start===Gt(g._time)&&si(f)&&ww(_r(a))&&g.data!=="nested")&&(a._tTime=-1e-8,a.render(Math.max(0,-u)||0)),p&&vx(_r(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-Mn&&!u?l:r<Mn?0:r,d,h,m,_,p,g,v,y;if(!c)Tw(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(d=Gt(f%_),f===l?(m=this._repeat,d=c):(p=Gt(f/_),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=zo(this._tTime,_),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Gt(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Sx(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=d<a;if(S!==this._inv){var E=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!p&&(xi(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;y&&y.render(r<0?r:y._dur*y._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&ph(this,r,s,o),xi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&ph(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&ns(this,1),!s&&!(u&&!a)&&(f||a||g)&&(xi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){nl||gi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||op(this,c),u=this._ease(c/this._dur),qw(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Lu(this,0),this.parent||_x(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ma(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Gr&&Gr.vars.overwrite!==!0)._first||Ma(this),this.parent&&o!==this.timeline.totalDuration()&&ko(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Ci(r):a,c=this._ptLookup,u=this._pt,f,d,h,m,_,p,g;if((!s||s==="all")&&Mw(a,l))return s==="all"&&(this._pt=0),Ma(this);for(f=this._op=this._op||[],s!=="all"&&(Sn(s)&&(_={},oi(s,function(v){return _[v]=1}),s=_),s=Yw(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],s==="all"?(f[g]=s,m=d,h={}):(h=f[g]=f[g]||{},m=s);for(_ in m)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Cu(this,p,"_pt"),delete d[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&Ma(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Oa(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Oa(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Vt.killTweensOf(r,s,o)},e}(il);Ei(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});oi("staggerTo,staggerFrom,staggerFromTo",function(i){on[i]=function(){var e=new ti,t=mh.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var ap=function(e,t,n){return e[t]=n},Fx=function(e,t,n){return e[t](n)},Kw=function(e,t,n,r){return e[t](r.fp,n)},Jw=function(e,t,n){return e.setAttribute(t,n)},lp=function(e,t){return Zt(e[t])?Fx:Zd(e[t])&&e.setAttribute?Jw:ap},Bx=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Zw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},zx=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},cp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Qw=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},jw=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Cu(this,t,"_pt"):t.dep||(n=1),t=r;return!n},eb=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},kx=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},ai=function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||Bx,this.d=l||this,this.set=c||ap,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=eb,this.m=n,this.mt=s,this.tween=r},i}();oi(np+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return tp[i]=1});Mi.TweenMax=Mi.TweenLite=on;Mi.TimelineLite=Mi.TimelineMax=ti;Vt=new ti({sortChildren:!1,defaults:Qa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yi.stringFilter=Dx;var Os=[],Cc={},tb=[],Nm=0,nb=0,Qu=function(e){return(Cc[e]||tb).map(function(t){return t()})},rl=function(){var e=Date.now(),t=[];e-Nm>2&&(Qu("matchMediaInit"),Os.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Ki.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Qu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Nm=e,Qu("matchMedia"))},Hx=function(){function i(t,n){this.selector=n&&gh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=nb++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Zt(n)&&(s=r,r=n,n=Zt);var o=this,a=function(){var c=Bt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=gh(s)),Bt=o,f=r.apply(o,arguments),Zt(f)&&o._r.push(f),Bt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===Zt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=Bt;Bt=null,n(this),Bt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof on&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof ti?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Os.length;o--;)Os[o].id===this.id&&Os.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(rl):a.removeEventListener("change",rl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),ib=function(){function i(t){this.contexts=[],this.scope=t,Bt&&Bt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ar(n)||(n={matches:n});var o=new Hx(0,s||this.scope),a=o.conditions={},l,c,u;Bt&&!o.selector&&(o.selector=Bt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Ki.matchMedia(n[c]),l&&(Os.indexOf(o)<0&&Os.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(rl):l.addEventListener("change",rl),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),nu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return Cx(r)})},timeline:function(e){return new ti(e)},getTweensOf:function(e,t){return Vt.getTweensOf(e,t)},getProperty:function(e,t,n,r){Sn(e)&&(e=Ci(e)[0]);var s=Ds(e||{}).get,o=n?gx:mx;return n==="native"&&(n=""),e&&(t?o((pi[t]&&pi[t].get||s)(e,t,n,r)):function(a,l,c){return o((pi[a]&&pi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ci(e),e.length>1){var r=e.map(function(u){return ci.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=pi[t],a=Ds(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Eo._pt=0,f.init(e,n?u+n:u,Eo,0,[e]),f.render(1,f),Eo._pt&&cp(1,Eo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=ci.to(e,Ei((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Vt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ns(e.ease,Qa.ease)),Cm(Qa,e||{})},config:function(e){return Cm(yi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!pi[a]&&!Mi[a]&&ja(t+" effect requires "+a+" plugin.")}),$u[t]=function(a,l,c){return n(Ci(a),Ei(l||{},s),c)},o&&(ti.prototype[t]=function(a,l,c){return this.add($u[t](a,ar(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){xt[e]=Ns(t)},parseEase:function(e,t){return arguments.length?Ns(e,t):xt},getById:function(e){return Vt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ti(e),r,s;for(n.smoothChildTiming=si(e.smoothChildTiming),Vt.remove(n),n._dp=0,n._time=n._tTime=Vt._time,r=Vt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof on&&r.vars.onComplete===r._targets[0]))&&Qi(n,r,r._start-r._delay),r=s;return Qi(Vt,n,0),n},context:function(e,t){return e?new Hx(e,t):Bt},matchMedia:function(e){return new ib(e)},matchMediaRefresh:function(){return Os.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||rl()},addEventListener:function(e,t){var n=Cc[e]||(Cc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Cc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Nw,wrapYoyo:Ow,distribute:Ex,random:bx,snap:wx,normalize:Iw,getUnit:Bn,clamp:Cw,splitColor:Px,toArray:Ci,selector:gh,mapRange:Ax,pipe:Lw,unitize:Dw,interpolate:Uw,shuffle:Mx},install:ux,effects:$u,ticker:gi,updateRoot:ti.updateRoot,plugins:pi,globalTimeline:Vt,core:{PropTween:ai,globals:fx,Tween:on,Timeline:ti,Animation:il,getCache:Ds,_removeLinkedListItem:Cu,reverting:function(){return An},context:function(e){return e&&Bt&&(Bt.data.push(e),e._ctx=Bt),Bt},suppressOverwrites:function(e){return Jd=e}}};oi("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return nu[i]=on[i]});gi.add(ti.updateRoot);Eo=nu.to({},{duration:0});var rb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},sb=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=rb(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},ju=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Sn(s)&&(l={},oi(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}sb(a,s)}}}},ci=nu.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ju("roundProps",_h),ju("modifiers"),ju("snap",wx))||nu;on.version=ti.version=ci.version="3.15.1";cx=1;Qd()&&Ho();xt.Power0;xt.Power1;xt.Power2;xt.Power3;xt.Power4;xt.Linear;xt.Quad;xt.Cubic;xt.Quart;xt.Quint;xt.Strong;xt.Elastic;xt.Back;xt.SteppedEase;xt.Bounce;xt.Sine;xt.Expo;xt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Om,Vr,Ao,up,bs,Um,fp,ob=function(){return typeof window<"u"},Cr={},Ss=180/Math.PI,Ro=Math.PI/180,js=Math.atan2,Fm=1e8,hp=/([A-Z])/g,ab=/(left|right|width|margin|padding|x)/i,lb=/[\s,\(]\S/,ji={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},vh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},cb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ub=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},fb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Gx=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Vx=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},db=function(e,t,n){return e.style[t]=n},pb=function(e,t,n){return e.style.setProperty(t,n)},mb=function(e,t,n){return e._gsap[t]=n},gb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},_b=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},xb=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Wt="transform",li=Wt+"Origin",vb=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in Cr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ji[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=xr(r,a)}):this.tfm[e]=o.x?o[e]:xr(r,e),e===li&&(this.tfm.zOrigin=o.zOrigin);else return ji.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Wt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(li,t,"")),e=Wt}(s||t)&&this.props.push(e,t,s[e])},Wx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Sb=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(hp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=fp(),(!s||!s.isStart)&&!n[Wt]&&(Wx(n),r.zOrigin&&n[li]&&(n[li]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},Xx=function(e,t){var n={target:e,props:[],revert:Sb,save:vb};return e._gsap||ci.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},qx,Sh=function(e,t){var n=Vr.createElementNS?Vr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Vr.createElement(e);return n&&n.style?n:Vr.createElement(e)},vi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(hp,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Go(t)||t,1)||""},Bm="O,Moz,ms,Ms,Webkit".split(","),Go=function(e,t,n){var r=t||bs,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Bm[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Bm[o]:"")+e},yh=function(){ob()&&window.document&&(Om=window,Vr=Om.document,Ao=Vr.documentElement,bs=Sh("div")||{style:{}},Sh("div"),Wt=Go(Wt),li=Wt+"Origin",bs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",qx=!!Go("perspective"),fp=ci.core.reverting,up=1)},zm=function(e){var t=e.ownerSVGElement,n=Sh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),Ao.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),Ao.removeChild(n),s},km=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Yx=function(e){var t,n;try{t=e.getBBox()}catch{t=zm(e),n=1}return t&&(t.width||t.height)||n||(t=zm(e)),t&&!t.width&&!t.x&&!t.y?{x:+km(e,["x","cx","x1"])||0,y:+km(e,["y","cy","y1"])||0,width:0,height:0}:t},$x=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Yx(e))},is=function(e,t){if(t){var n=e.style,r;t in Cr&&t!==li&&(t=Wt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(hp,"-$1").toLowerCase())):n.removeAttribute(t)}},Wr=function(e,t,n,r,s,o){var a=new ai(e._pt,t,n,0,1,o?Vx:Gx);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Hm={deg:1,rad:1,turn:1},yb={grid:1,flex:1},rs=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=bs.style,l=ab.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",m,_,p,g;if(r===o||!s||Hm[r]||Hm[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),g=e.getCTM&&$x(e),(h||o==="%")&&(Cr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Qt(h?s/m*f:s/100*m);if(a[l?"width":"height"]=f+(d?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Vr||!_.appendChild)&&(_=Vr.body),p=_._gsap,p&&h&&p.width&&l&&p.time===gi.time&&!p.uncache)return Qt(s/p.width*f);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,m=e[u],v?e.style[t]=v:is(e,t)}else(h||o==="%")&&!yb[vi(_,"display")]&&(a.position=vi(e,"position")),_===e&&(a.position="static"),_.appendChild(bs),m=bs[u],_.removeChild(bs),a.position="absolute";return l&&h&&(p=Ds(_),p.time=gi.time,p.width=_[u]),Qt(d?m*s/f:m&&s?f/m*s:0)},xr=function(e,t,n,r){var s;return up||yh(),t in ji&&t!=="transform"&&(t=ji[t],~t.indexOf(",")&&(t=t.split(",")[0])),Cr[t]&&t!=="transform"?(s=ol(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:ru(vi(e,li))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=iu[t]&&iu[t](e,t,n)||vi(e,t)||dx(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?rs(e,t,s,n)+n:s},Mb=function(e,t,n,r){if(!n||n==="none"){var s=Go(t,e,1),o=s&&vi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=vi(e,"borderTopColor"))}var a=new ai(this._pt,e.style,t,0,1,zx),l=0,c=0,u,f,d,h,m,_,p,g,v,y,S,E;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=vi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=vi(e,t)||r,_?e.style[t]=_:is(e,t)),u=[n,r],Dx(u),n=u[0],r=u[1],d=n.match(Mo)||[],E=r.match(Mo)||[],E.length){for(;f=Mo.exec(r);)p=f[0],v=r.substring(l,f.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(_=d[c++]||"")&&(h=parseFloat(_)||0,S=_.substr((h+"").length),p.charAt(1)==="="&&(p=To(h,p)+S),g=parseFloat(p),y=p.substr((g+"").length),l=Mo.lastIndex-y.length,y||(y=y||yi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(h=rs(e,t,_,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:h,c:g-h,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Vx:Gx;return lx.test(r)&&(a.e=0),this._pt=a,a},Gm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Eb=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Gm[n]||n,t[1]=Gm[r]||r,t.join(" ")},wb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Cr[a]&&(l=1,a=a==="transformOrigin"?li:Wt),is(n,a);l&&(is(n,Wt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ol(n,1),o.uncache=1,Wx(r)))}},iu={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ai(e._pt,t,n,0,0,wb);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},sl=[1,0,0,1,0,0],Kx={},Jx=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Vm=function(e){var t=vi(e,Wt);return Jx(t)?sl:t.substr(7).match(ax).map(Qt)},dp=function(e,t){var n=e._gsap||Ds(e),r=e.style,s=Vm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?sl:s):(s===sl&&!e.offsetParent&&e!==Ao&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ao.appendChild(e)),s=Vm(e),l?r.display=l:is(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ao.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Mh=function(e,t,n,r,s,o){var a=e._gsap,l=s||dp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],m=l[1],_=l[2],p=l[3],g=l[4],v=l[5],y=t.split(" "),S=parseFloat(y[0])||0,E=parseFloat(y[1])||0,w,x,M,R;n?l!==sl&&(x=h*p-m*_)&&(M=S*(p/x)+E*(-_/x)+(_*v-p*g)/x,R=S*(-m/x)+E*(h/x)-(h*v-m*g)/x,S=M,E=R):(w=Yx(e),S=w.x+(~y[0].indexOf("%")?S/100*w.width:S),E=w.y+(~(y[1]||y[0]).indexOf("%")?E/100*w.height:E)),r||r!==!1&&a.smooth?(g=S-c,v=E-u,a.xOffset=f+(g*h+v*_)-g,a.yOffset=d+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[li]="0px 0px",o&&(Wr(o,a,"xOrigin",c,S),Wr(o,a,"yOrigin",u,E),Wr(o,a,"xOffset",f,a.xOffset),Wr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ol=function(e,t){var n=e._gsap||new Nx(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=vi(e,li)||"0",u,f,d,h,m,_,p,g,v,y,S,E,w,x,M,R,A,N,I,V,D,z,q,O,Z,Y,L,ee,le,Pe,te,me;return u=f=d=_=p=g=v=y=S=0,h=m=1,n.svg=!!(e.getCTM&&$x(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Wt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Wt]!=="none"?l[Wt]:"")),r.scale=r.rotate=r.translate="none"),x=dp(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Mh(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),E=n.xOrigin||0,w=n.yOrigin||0,x!==sl&&(N=x[0],I=x[1],V=x[2],D=x[3],u=z=x[4],f=q=x[5],x.length===6?(h=Math.sqrt(N*N+I*I),m=Math.sqrt(D*D+V*V),_=N||I?js(I,N)*Ss:0,v=V||D?js(V,D)*Ss+_:0,v&&(m*=Math.abs(Math.cos(v*Ro))),n.svg&&(u-=E-(E*N+w*V),f-=w-(E*I+w*D))):(me=x[6],Pe=x[7],L=x[8],ee=x[9],le=x[10],te=x[11],u=x[12],f=x[13],d=x[14],M=js(me,le),p=M*Ss,M&&(R=Math.cos(-M),A=Math.sin(-M),O=z*R+L*A,Z=q*R+ee*A,Y=me*R+le*A,L=z*-A+L*R,ee=q*-A+ee*R,le=me*-A+le*R,te=Pe*-A+te*R,z=O,q=Z,me=Y),M=js(-V,le),g=M*Ss,M&&(R=Math.cos(-M),A=Math.sin(-M),O=N*R-L*A,Z=I*R-ee*A,Y=V*R-le*A,te=D*A+te*R,N=O,I=Z,V=Y),M=js(I,N),_=M*Ss,M&&(R=Math.cos(M),A=Math.sin(M),O=N*R+I*A,Z=z*R+q*A,I=I*R-N*A,q=q*R-z*A,N=O,z=Z),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),h=Qt(Math.sqrt(N*N+I*I+V*V)),m=Qt(Math.sqrt(q*q+me*me)),M=js(z,q),v=Math.abs(M)>2e-4?M*Ss:0,S=te?1/(te<0?-te:te):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Jx(vi(e,Wt)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Qt(h),n.scaleY=Qt(m),n.rotation=Qt(_)+a,n.rotationX=Qt(p)+a,n.rotationY=Qt(g)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[li]=ru(c)),n.xOffset=n.yOffset=0,n.force3D=yi.force3D,n.renderTransform=n.svg?Tb:qx?Zx:bb,n.uncache=0,n},ru=function(e){return(e=e.split(" "))[0]+" "+e[1]},ef=function(e,t,n){var r=Bn(t);return Qt(parseFloat(t)+parseFloat(rs(e,"x",n+"px",r)))+r},bb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Zx(e,t)},ds="0deg",fa="0px",ps=") ",Zx=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,y=n.zOrigin,S="",E=g==="auto"&&e&&e!==1||g===!0;if(y&&(f!==ds||u!==ds)){var w=parseFloat(u)*Ro,x=Math.sin(w),M=Math.cos(w),R;w=parseFloat(f)*Ro,R=Math.cos(w),o=ef(v,o,x*R*-y),a=ef(v,a,-Math.sin(w)*-y),l=ef(v,l,M*R*-y+y)}p!==fa&&(S+="perspective("+p+ps),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||o!==fa||a!==fa||l!==fa)&&(S+=l!==fa||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ps),c!==ds&&(S+="rotate("+c+ps),u!==ds&&(S+="rotateY("+u+ps),f!==ds&&(S+="rotateX("+f+ps),(d!==ds||h!==ds)&&(S+="skew("+d+", "+h+ps),(m!==1||_!==1)&&(S+="scale("+m+", "+_+ps),v.style[Wt]=S||"translate(0, 0)"},Tb=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,y=parseFloat(o),S=parseFloat(a),E,w,x,M,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ro,c*=Ro,E=Math.cos(l)*f,w=Math.sin(l)*f,x=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(u*=Ro,R=Math.tan(c-u),R=Math.sqrt(1+R*R),x*=R,M*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),E*=R,w*=R)),E=Qt(E),w=Qt(w),x=Qt(x),M=Qt(M)):(E=f,M=d,w=x=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=rs(h,"x",o,"px"),S=rs(h,"y",a,"px")),(m||_||p||g)&&(y=Qt(y+m-(m*E+_*x)+p),S=Qt(S+_-(m*w+_*M)+g)),(r||s)&&(R=h.getBBox(),y=Qt(y+r/100*R.width),S=Qt(S+s/100*R.height)),R="matrix("+E+","+w+","+x+","+M+","+y+","+S+")",h.setAttribute("transform",R),v&&(h.style[Wt]=R)},Ab=function(e,t,n,r,s){var o=360,a=Sn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ss:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-360)),f==="cw"&&c<0?c=(c+o*Fm)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Fm)%o-~~(c/o)*o)),e._pt=d=new ai(e._pt,t,n,r,c,cb),d.e=u,d.u="deg",e._props.push(n),d},Wm=function(e,t){for(var n in t)e[n]=t[n];return e},Rb=function(e,t,n){var r=Wm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Wt]=t,a=ol(n,1),is(n,Wt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Wt],o[Wt]=t,a=ol(n,1),o[Wt]=c);for(l in Cr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=Bn(c),m=Bn(u),f=h!==m?rs(n,l,c,m):parseFloat(c),d=parseFloat(u),e._pt=new ai(e._pt,a,l,f,d-f,vh),e._pt.u=m||0,e._props.push(l));Wm(a,r)};oi("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});iu[e>1?"border"+i:i]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(m){return xr(a,m,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(m,_){return h[m]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,h,f)}});var Qx={name:"css",register:yh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,d,h,m,_,p,g,v,y,S,E,w,x,M,R;up||yh(),this.styles=this.styles||Xx(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(pi[_]&&Ox(_,t,n,r,e,s)))){if(h=typeof u,m=iu[_],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=tl(u)),m)m(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Jr.lastIndex=0,Jr.test(c)||(p=Bn(c),g=Bn(u),g?p!==g&&(c=rs(e,_,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],Sn(c)&&~c.indexOf("random(")&&(c=tl(c)),Bn(c+"")||c==="auto"||(c+=yi.units[_]||Bn(xr(e,_))||""),(c+"").charAt(1)==="="&&(c=xr(e,_))):c=xr(e,_),d=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),_ in ji&&(_==="autoAlpha"&&(d===1&&xr(e,"visibility")==="hidden"&&f&&(d=0),M.push("visibility",0,a.visibility),Wr(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=ji[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in Cr,y){if(this.styles.save(_),R=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=vi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=vi(e,"perspective"),A?e.style.perspective=A:is(e,"perspective")}f=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ol(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new ai(this._pt,a,Wt,0,1,E.renderTransform,E,0,-1),S.dep=1),_==="scale")this._pt=new ai(this._pt,E,"scaleY",E.scaleY,(v?To(E.scaleY,v+f):f)-E.scaleY||0,vh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(li,0,a[li]),u=Eb(u),E.svg?Mh(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Wr(this,E,"zOrigin",E.zOrigin,g),Wr(this,a,_,ru(c),ru(u)));continue}else if(_==="svgOrigin"){Mh(e,u,1,w,0,this);continue}else if(_ in Kx){Ab(this,E,_,d,v?To(d,v+u):u);continue}else if(_==="smoothOrigin"){Wr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){Rb(this,u,e);continue}}else _ in a||(_=Go(_)||_);if(y||(f||f===0)&&(d||d===0)&&!lb.test(u)&&_ in a)p=(c+"").substr((d+"").length),f||(f=0),g=Bn(u)||(_ in yi.units?yi.units[_]:p),p!==g&&(d=rs(e,_,c,g)),this._pt=new ai(this._pt,y?E:a,_,d,(v?To(d,v+f):f)-d,!y&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?hb:vh),this._pt.u=g||0,y&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=fb):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=ub);else if(_ in a)Mb.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,r,s);else if(_!=="parseTransform"){ep(_,u);continue}y||(_ in a?M.push(_,0,a[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),o.push(_)}}x&&kx(this)},render:function(e,t){if(t.tween._time||!fp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:xr,aliases:ji,getSetter:function(e,t,n){var r=ji[t];return r&&r.indexOf(",")<0&&(t=r),t in Cr&&t!==li&&(e._gsap.x||xr(e,"x"))?n&&Um===n?t==="scale"?gb:mb:(Um=n||{})&&(t==="scale"?_b:xb):e.style&&!Zd(e.style[t])?db:~t.indexOf("-")?pb:lp(e,t)},core:{_removeProperty:is,_getMatrix:dp}};ci.utils.checkPrefix=Go;ci.core.getStyleSaver=Xx;(function(i,e,t,n){var r=oi(i+","+e+","+t,function(s){Cr[s]=1});oi(e,function(s){yi.units[s]="deg",Kx[s]=1}),ji[r[13]]=i+","+e,oi(n,function(s){var o=s.split(":");ji[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){yi.units[i]="px"});ci.registerPlugin(Qx);var Xt=ci.registerPlugin(Qx)||ci;Xt.core.Tween;function Cb(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Pb(i,e,t){return e&&Cb(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var wn,Pc,ni,Xr,qr,Co,jx,ys,Po,ev,Sr,Ui,tv,nv=function(){return wn||typeof window<"u"&&(wn=window.gsap)&&wn.registerPlugin&&wn},iv=1,wo=[],pt=[],ir=[],Fa=Date.now,Eh=function(e,t){return t},Lb=function(){var e=Po.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,pt),r.push.apply(r,ir),pt=n,ir=r,Eh=function(o,a){return t[o](a)}},Zr=function(e,t){return~ir.indexOf(e)&&ir[ir.indexOf(e)+1][t]},Ba=function(e){return!!~ev.indexOf(e)},Vn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Gn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ul="scrollLeft",Fl="scrollTop",wh=function(){return Sr&&Sr.isPressed||pt.cache++},su=function(e,t){var n=function r(s){if(s||s===0){iv&&ni.history.scrollRestoration!=="manual"&&(ni.history.scrollRestoration="manual");var o=Sr&&Sr.isPressed;s=r.v=Math.round(s)||(Sr&&Sr.iOS?1:0),e(s),r.cacheID=pt.cache,o&&Eh("ss",s)}else(t||pt.cache!==r.cacheID||Eh("ref"))&&(r.cacheID=pt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Kn={s:Ul,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:su(function(i){return arguments.length?ni.scrollTo(i,un.sc()):ni.pageXOffset||Xr[Ul]||qr[Ul]||Co[Ul]||0})},un={s:Fl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Kn,sc:su(function(i){return arguments.length?ni.scrollTo(Kn.sc(),i):ni.pageYOffset||Xr[Fl]||qr[Fl]||Co[Fl]||0})},ei=function(e,t){return(t&&t._ctx&&t._ctx.selector||wn.utils.toArray)(e)[0]||(typeof e=="string"&&wn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Db=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ss=function(e,t){var n=t.s,r=t.sc;Ba(e)&&(e=Xr.scrollingElement||qr);var s=pt.indexOf(e),o=r===un.sc?1:2;!~s&&(s=pt.push(e)-1),pt[s+o]||Vn(e,"scroll",wh);var a=pt[s+o],l=a||(pt[s+o]=su(Zr(e,n),!0)||(Ba(e)?r:su(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=wn.getProperty(e,"scrollBehavior")==="smooth"),l},bh=function(e,t,n){var r=e,s=e,o=Fa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=Fa();_||p-o>l?(s=r,r=m,a=o,o=p):n?r+=m:r=s+(m-s)/(p-a)*(o-a)},f=function(){s=r=n?0:r,a=o=0},d=function(m){var _=a,p=s,g=Fa();return(m||m===0)&&m!==r&&u(m),o===a||g-a>c?0:(r+(n?p:-p))/((n?g:o)-_)*1e3};return{update:u,reset:f,getVelocity:d}},ha=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Xm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},rv=function(){Po=wn.core.globals().ScrollTrigger,Po&&Po.core&&Lb()},sv=function(e){return wn=e||nv(),!Pc&&wn&&typeof document<"u"&&document.body&&(ni=window,Xr=document,qr=Xr.documentElement,Co=Xr.body,ev=[ni,Xr,qr,Co],wn.utils.clamp,tv=wn.core.context||function(){},ys="onpointerenter"in Co?"pointer":"mouse",jx=en.isTouch=ni.matchMedia&&ni.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ni||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ui=en.eventTypes=("ontouchstart"in qr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in qr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return iv=0},500),Pc=1),Po||rv(),Pc};Kn.op=un;pt.cache=0;var en=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Pc||sv(wn)||console.warn("Please gsap.registerPlugin(Observer)"),Po||rv();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,v=n.onDrag,y=n.onPress,S=n.onRelease,E=n.onRight,w=n.onLeft,x=n.onUp,M=n.onDown,R=n.onChangeX,A=n.onChangeY,N=n.onChange,I=n.onToggleX,V=n.onToggleY,D=n.onHover,z=n.onHoverEnd,q=n.onMove,O=n.ignoreCheck,Z=n.isNormalizer,Y=n.onGestureStart,L=n.onGestureEnd,ee=n.onWheel,le=n.onEnable,Pe=n.onDisable,te=n.onClick,me=n.scrollSpeed,Ae=n.capture,be=n.allowClicks,_e=n.lockAxis,Ce=n.onLockAxis;this.target=a=ei(a)||qr,this.vars=n,h&&(h=wn.utils.toArray(h)),r=r||1e-9,s=s||0,m=m||1,me=me||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ni.getComputedStyle(Co).lineHeight)||22);var $e,Le,ke,Ne,ne,pe,he,H=this,ye=0,We=0,Oe=n.passive||!u&&n.passive!==!1,Fe=ss(a,Kn),Xe=ss(a,un),Ze=Fe(),B=Xe(),et=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ui[0]==="pointerdown",Qe=Ba(a),Ke=a.ownerDocument||Xr,Me=[0,0,0],at=[0,0,0],ze=0,Je=function(){return ze=Fa()},P=function(xe,se){return(H.event=xe)&&h&&Db(xe.target,h)||se&&et&&xe.pointerType!=="touch"||O&&O(xe,se)},b=function(){H._vx.reset(),H._vy.reset(),Le.pause(),f&&f(H)},J=function(){var xe=H.deltaX=Xm(Me),se=H.deltaY=Xm(at),G=Math.abs(xe)>=r,oe=Math.abs(se)>=r;N&&(G||oe)&&N(H,xe,se,Me,at),G&&(E&&H.deltaX>0&&E(H),w&&H.deltaX<0&&w(H),R&&R(H),I&&H.deltaX<0!=ye<0&&I(H),ye=H.deltaX,Me[0]=Me[1]=Me[2]=0),oe&&(M&&H.deltaY>0&&M(H),x&&H.deltaY<0&&x(H),A&&A(H),V&&H.deltaY<0!=We<0&&V(H),We=H.deltaY,at[0]=at[1]=at[2]=0),(Ne||ke)&&(q&&q(H),ke&&(p&&ke===1&&p(H),v&&v(H),ke=0),Ne=!1),pe&&!(pe=!1)&&Ce&&Ce(H),ne&&(ee(H),ne=!1),$e=0},ge=function(xe,se,G){Me[G]+=xe,at[G]+=se,H._vx.update(xe),H._vy.update(se),c?$e||($e=requestAnimationFrame(J)):J()},ie=function(xe,se){_e&&!he&&(H.axis=he=Math.abs(xe)>Math.abs(se)?"x":"y",pe=!0),he!=="y"&&(Me[2]+=xe,H._vx.update(xe,!0)),he!=="x"&&(at[2]+=se,H._vy.update(se,!0)),c?$e||($e=requestAnimationFrame(J)):J()},ve=function(xe){if(!P(xe,1)){xe=ha(xe,u);var se=xe.clientX,G=xe.clientY,oe=se-H.x,j=G-H.y,Re=H.isDragging;H.x=se,H.y=G,(Re||(oe||j)&&(Math.abs(H.startX-se)>=s||Math.abs(H.startY-G)>=s))&&(ke||(ke=Re?2:1),Re||(H.isDragging=!0),ie(oe,j))}},Ee=H.onPress=function(fe){P(fe,1)||fe&&fe.button||(H.axis=he=null,Le.pause(),H.isPressed=!0,fe=ha(fe),ye=We=0,H.startX=H.x=fe.clientX,H.startY=H.y=fe.clientY,H._vx.reset(),H._vy.reset(),Vn(Z?a:Ke,Ui[1],ve,Oe,!0),H.deltaX=H.deltaY=0,y&&y(H))},Q=H.onRelease=function(fe){if(!P(fe,1)){Gn(Z?a:Ke,Ui[1],ve,!0);var xe=!isNaN(H.y-H.startY),se=H.isDragging,G=se&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),oe=ha(fe);!G&&xe&&(H._vx.reset(),H._vy.reset(),u&&be&&wn.delayedCall(.08,function(){if(Fa()-ze>300&&!fe.defaultPrevented){if(fe.target.click)fe.target.click();else if(Ke.createEvent){var j=Ke.createEvent("MouseEvents");j.initMouseEvent("click",!0,!0,ni,1,oe.screenX,oe.screenY,oe.clientX,oe.clientY,!1,!1,!1,!1,0,null),fe.target.dispatchEvent(j)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,f&&se&&!Z&&Le.restart(!0),ke&&J(),g&&se&&g(H),S&&S(H,G)}},re=function(xe){return xe.touches&&xe.touches.length>1&&(H.isGesturing=!0)&&Y(xe,H.isDragging)},Se=function(){return(H.isGesturing=!1)||L(H)},U=function(xe){if(!P(xe)){var se=Fe(),G=Xe();ge((se-Ze)*me,(G-B)*me,1),Ze=se,B=G,f&&Le.restart(!0)}},X=function(xe){if(!P(xe)){xe=ha(xe,u),ee&&(ne=!0);var se=(xe.deltaMode===1?l:xe.deltaMode===2?ni.innerHeight:1)*m;ge(xe.deltaX*se,xe.deltaY*se,0),f&&!Z&&Le.restart(!0)}},K=function(xe){if(!P(xe)){var se=xe.clientX,G=xe.clientY,oe=se-H.x,j=G-H.y;H.x=se,H.y=G,Ne=!0,f&&Le.restart(!0),(oe||j)&&ie(oe,j)}},ue=function(xe){H.event=xe,D(H)},ce=function(xe){H.event=xe,z(H)},de=function(xe){return P(xe)||ha(xe,u)&&te(H)};Le=H._dc=wn.delayedCall(d||.25,b).pause(),H.deltaX=H.deltaY=0,H._vx=bh(0,50,!0),H._vy=bh(0,50,!0),H.scrollX=Fe,H.scrollY=Xe,H.isDragging=H.isGesturing=H.isPressed=!1,tv(this),H.enable=function(fe){return H.isEnabled||(Vn(Qe?Ke:a,"scroll",wh),o.indexOf("scroll")>=0&&Vn(Qe?Ke:a,"scroll",U,Oe,Ae),o.indexOf("wheel")>=0&&Vn(a,"wheel",X,Oe,Ae),(o.indexOf("touch")>=0&&jx||o.indexOf("pointer")>=0)&&(Vn(a,Ui[0],Ee,Oe,Ae),Vn(Ke,Ui[2],Q),Vn(Ke,Ui[3],Q),be&&Vn(a,"click",Je,!0,!0),te&&Vn(a,"click",de),Y&&Vn(Ke,"gesturestart",re),L&&Vn(Ke,"gestureend",Se),D&&Vn(a,ys+"enter",ue),z&&Vn(a,ys+"leave",ce),q&&Vn(a,ys+"move",K)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=Ne=ke=!1,H._vx.reset(),H._vy.reset(),Ze=Fe(),B=Xe(),fe&&fe.type&&Ee(fe),le&&le(H)),H},H.disable=function(){H.isEnabled&&(wo.filter(function(fe){return fe!==H&&Ba(fe.target)}).length||Gn(Qe?Ke:a,"scroll",wh),H.isPressed&&(H._vx.reset(),H._vy.reset(),Gn(Z?a:Ke,Ui[1],ve,!0)),Gn(Qe?Ke:a,"scroll",U,Ae),Gn(a,"wheel",X,Ae),Gn(a,Ui[0],Ee,Ae),Gn(Ke,Ui[2],Q),Gn(Ke,Ui[3],Q),Gn(a,"click",Je,!0),Gn(a,"click",de),Gn(Ke,"gesturestart",re),Gn(Ke,"gestureend",Se),Gn(a,ys+"enter",ue),Gn(a,ys+"leave",ce),Gn(a,ys+"move",K),H.isEnabled=H.isPressed=H.isDragging=!1,Pe&&Pe(H))},H.kill=H.revert=function(){H.disable();var fe=wo.indexOf(H);fe>=0&&wo.splice(fe,1),Sr===H&&(Sr=0)},wo.push(H),Z&&Ba(a)&&(Sr=H),H.enable(_)},Pb(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();en.version="3.15.1";en.create=function(i){return new en(i)};en.register=sv;en.getAll=function(){return wo.slice()};en.getById=function(i){return wo.filter(function(e){return e.vars.id===i})[0]};nv()&&wn.registerPlugin(en);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ve,vo,dt,At,mi,bt,pp,ou,al,za,wa,Bl,On,Du,Th,qn,qm,Ym,So,ov,tf,av,Xn,Ah,lv,cv,zr,Rh,mp,Lo,gp,Qr,Ch,nf,zl=1,Un=Date.now,rf=Un(),Pi=0,ba=0,$m=function(e,t,n){var r=di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Km=function(e,t){return t&&(!di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ib=function i(){return ba&&requestAnimationFrame(i)},Jm=function(){return Du=1},Zm=function(){return Du=0},Ji=function(e){return e},Ta=function(e){return Math.round(e*1e5)/1e5||0},uv=function(){return typeof window<"u"},fv=function(){return Ve||uv()&&(Ve=window.gsap)&&Ve.registerPlugin&&Ve},Hs=function(e){return!!~pp.indexOf(e)},hv=function(e){return(e==="Height"?gp:dt["inner"+e])||mi["client"+e]||bt["client"+e]},dv=function(e){return Zr(e,"getBoundingClientRect")||(Hs(e)?function(){return Oc.width=dt.innerWidth,Oc.height=gp,Oc}:function(){return vr(e)})},Nb=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Zr(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?hv(s):e["client"+s])||0}},Ob=function(e,t){return!t||~ir.indexOf(e)?dv(e):function(){return Oc}},er=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Zr(e,n))?o()-dv(e)()[s]:Hs(e)?(mi[n]||bt[n])-hv(r):e[n]-e["offset"+r])},kl=function(e,t){for(var n=0;n<So.length;n+=3)(!t||~t.indexOf(So[n+1]))&&e(So[n],So[n+1],So[n+2])},di=function(e){return typeof e=="string"},zn=function(e){return typeof e=="function"},Aa=function(e){return typeof e=="number"},Ms=function(e){return typeof e=="object"},da=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},eo=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},to=Math.abs,pv="left",mv="top",_p="right",xp="bottom",Us="width",Fs="height",ka="Right",Ha="Left",Ga="Top",Va="Bottom",sn="padding",Ti="margin",Vo="Width",vp="Height",cn="px",Ai=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Ub=function(e){var t=Ai(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Qm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},vr=function(e,t){var n=t&&Ai(e)[Th]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ve.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},au=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},gv=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},Fb=function(e){return function(t){return Ve.utils.snap(gv(e),t)}},Sp=function(e){var t=Ve.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},Bb=function(e){return function(t,n){return Sp(gv(e))(t,n.direction)}},Hl=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},_n=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},gn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Gl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},jm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Vl={toggleActions:"play",anticipatePin:0},lu={top:0,left:0,center:.5,bottom:1,right:1},Lc=function(e,t){if(di(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in lu?lu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Wl=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,m=At.createElement("div"),_=Hs(n)||Zr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?bt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,y=v?c:u,S="border-color:"+y+";font-size:"+f+";color:"+y+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(S+=(r===un?_p:xp)+":"+(o+parseFloat(d))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=S,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+r.op.d2],Dc(m,0,r,v),m},Dc=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+Vo]=1,s["border"+a+Vo]=0,s[n.p]=t+"px",Ve.set(e,s)},ht=[],Ph={},ll,eg=function(){return Un()-Pi>34&&(ll||(ll=requestAnimationFrame(Mr)))},no=function(){(!Xn||!Xn.isPressed||Xn.startX>bt.clientWidth)&&(pt.cache++,Xn?ll||(ll=requestAnimationFrame(Mr)):Mr(),Pi||Vs("scrollStart"),Pi=Un())},sf=function(){cv=dt.innerWidth,lv=dt.innerHeight},Ra=function(e){pt.cache++,(e===!0||!On&&!av&&!At.fullscreenElement&&!At.webkitFullscreenElement&&(!Ah||cv!==dt.innerWidth||Math.abs(dt.innerHeight-lv)>dt.innerHeight*.25))&&ou.restart(!0)},Gs={},zb=[],_v=function i(){return gn(ot,"scrollEnd",i)||Ts(!0)},Vs=function(e){return Gs[e]&&Gs[e].map(function(t){return t()})||zb},hi=[],xv=function(e){for(var t=0;t<hi.length;t+=5)(!e||hi[t+4]&&hi[t+4].query===e)&&(hi[t].style.cssText=hi[t+1],hi[t].getBBox&&hi[t].setAttribute("transform",hi[t+2]||""),hi[t+3].uncache=1)},vv=function(){pt.cache++,pt.forEach(function(e){return zn(e)&&(e.rec=e())})},yp=function(e,t){var n;for(qn=0;qn<ht.length;qn++)n=ht[qn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Qr=!0,t&&xv(t),t||Vs("revert")},Sv=function(e,t){pt.cache++,(t||!Yn)&&pt.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),di(e)&&(mp=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},Yn,Bs=0,tg,kb=function(){if(tg!==Bs){var e=tg=Bs;requestAnimationFrame(function(){return e===Bs&&Ts(!0)})}},yv=function(){bt.appendChild(Lo),gp=!Xn&&Lo.offsetHeight||dt.innerHeight,bt.removeChild(Lo)},ng=function(e){return al(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ts=function(e,t){if(mi=At.documentElement,bt=At.body,pp=[dt,At,mi,bt],Pi&&!e&&!Qr){_n(ot,"scrollEnd",_v);return}yv(),Yn=ot.isRefreshing=!0,Qr||vv();var n=Vs("refreshInit");ov&&ot.sort(),t||yp(),pt.forEach(function(r){zn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ht.slice(0).forEach(function(r){return r.refresh()}),Qr=!1,ht.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Ch=1,ng(!0),ht.forEach(function(r){var s=er(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),ng(!1),Ch=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),pt.forEach(function(r){zn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Sv(mp,1),ou.pause(),Bs++,Yn=2,Mr(2),ht.forEach(function(r){return zn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Yn=ot.isRefreshing=!1,Vs("refresh")},Lh=0,Ic=1,Wa,Mr=function(e){if(e===2||!Yn&&!Qr){ot.isUpdating=!0,Wa&&Wa.update(0);var t=ht.length,n=Un(),r=n-rf>=50,s=t&&ht[0].scroll();if(Ic=Lh>s?-1:1,Yn||(Lh=s),r&&(Pi&&!Du&&n-Pi>200&&(Pi=0,Vs("scrollEnd")),wa=rf,rf=n),Ic<0){for(qn=t;qn-- >0;)ht[qn]&&ht[qn].update(0,r);Ic=1}else for(qn=0;qn<t;qn++)ht[qn]&&ht[qn].update(0,r);ot.isUpdating=!1}ll=0},Dh=[pv,mv,xp,_p,Ti+Va,Ti+ka,Ti+Ga,Ti+Ha,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nc=Dh.concat([Us,Fs,"boxSizing","max"+Vo,"max"+vp,"position",Ti,sn,sn+Ga,sn+ka,sn+Va,sn+Ha]),Hb=function(e,t,n){Do(n);var r=e._gsap;if(r.spacerIsNative)Do(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},of=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Dh.length,o=t.style,a=e.style,l;s--;)l=Dh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[xp]=a[_p]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Us]=au(e,Kn)+cn,o[Fs]=au(e,un)+cn,o[sn]=a[Ti]=a[mv]=a[pv]="0",Do(r),a[Us]=a["max"+Vo]=n[Us],a[Fs]=a["max"+vp]=n[Fs],a[sn]=n[sn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Gb=/([A-Z])/g,Do=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Ve.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Gb,"-$1").toLowerCase())}},Xl=function(e){for(var t=Nc.length,n=e.style,r=[],s=0;s<t;s++)r.push(Nc[s],n[Nc[s]]);return r.t=e,r},Vb=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Oc={left:0,top:0},ig=function(e,t,n,r,s,o,a,l,c,u,f,d,h,m){zn(e)&&(e=e(l)),di(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Lc("0"+e.substr(3),n):0));var _=h?h.time():0,p,g,v;if(h&&h.seek(0),isNaN(e)||(e=+e),Aa(e))h&&(e=Ve.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Dc(a,n,r,!0);else{zn(t)&&(t=t(l));var y=(e||"0").split(" "),S,E,w,x;v=ei(t,l)||bt,S=vr(v)||{},(!S||!S.left&&!S.top)&&Ai(v).display==="none"&&(x=v.style.display,v.style.display="block",S=vr(v),x?v.style.display=x:v.style.removeProperty("display")),E=Lc(y[0],S[r.d]),w=Lc(y[1]||"0",n),e=S[r.p]-c[r.p]-u+E+s-w,a&&Dc(a,w,r,n-w<20||a._isStart&&w>20),n-=n-w}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var M=e+n,R=o._isStart;p="scroll"+r.d2,Dc(o,M,r,R&&M>20||!R&&(f?Math.max(bt[p],mi[p]):o.parentNode[p])<=M+1),f&&(c=vr(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+cn))}return h&&v&&(p=vr(v),h.seek(d),g=vr(v),h._caScrollDist=p[r.p]-g[r.p],e=e/h._caScrollDist*d),h&&h.seek(_),h?e:Math.round(e)},Wb=/(webkit|moz|length|cssText|inset)/i,rg=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===bt){e._stOrig=s.cssText,a=Ai(e);for(o in a)!+o&&!Wb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Ve.core.getCache(e).uncache=1,t.appendChild(e)}},Mv=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},ql=function(e,t,n){var r={};r[t.p]="+="+n,Ve.set(e,r)},sg=function(e,t){var n=ss(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,m={};c=c||n();var _=Mv(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=m,m[r]=function(){return _(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){pt.cache++,o.tween&&Mr()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=Ve.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},_n(e,"wheel",n.wheelHandler),ot.isTouch&&_n(e,"touchmove",n.wheelHandler),s},ot=function(){function i(t,n){vo||i.register(Ve)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Rh(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ba){this.update=this.refresh=this.kill=Ji;return}n=Qm(di(n)||Aa(n)||n.nodeType?{trigger:n}:n,Vl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,y=s.once,S=s.snap,E=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,R=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Kn:un,N=!f&&f!==0,I=ei(n.scroller||dt),V=Ve.core.getCache(I),D=Hs(I),z=("pinType"in n?n.pinType:Zr(I,"pinType")||D&&"fixed")==="fixed",q=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=N&&n.toggleActions.split(" "),Z="markers"in n?n.markers:Vl.markers,Y=D?0:parseFloat(Ai(I)["border"+A.p2+Vo])||0,L=this,ee=n.onRefreshInit&&function(){return n.onRefreshInit(L)},le=Nb(I,D,A),Pe=Ob(I,D),te=0,me=0,Ae=0,be=ss(I,A),_e,Ce,$e,Le,ke,Ne,ne,pe,he,H,ye,We,Oe,Fe,Xe,Ze,B,et,Qe,Ke,Me,at,ze,Je,P,b,J,ge,ie,ve,Ee,Q,re,Se,U,X,K,ue,ce;if(L._startClamp=L._endClamp=!1,L._dir=A,p*=45,L.scroller=I,L.scroll=x?x.time.bind(x):be,Le=be(),Qr&&be.rec==null&&(be.rec=Le),L.vars=n,r=r||n.animation,"refreshPriority"in n&&(ov=1,n.refreshPriority===-9999&&(Wa=L)),V.tweenScroll=V.tweenScroll||{top:sg(I,un),left:sg(I,Kn)},L.tweenTo=_e=V.tweenScroll[A.p],L.scrubDuration=function(G){re=Aa(G)&&G,re?Q?Q.duration(G):Q=Ve.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:re,paused:!0,onComplete:function(){return g&&g(L)}}):(Q&&Q.progress(1).kill(),Q=0)},r&&(r.vars.lazy=!1,r._initted&&!L.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),L.animation=r.pause(),r.scrollTrigger=L,L.scrubDuration(f),ve=0,l||(l=r.vars.id)),S&&((!Ms(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in bt.style&&Ve.set(D?[bt,mi]:I,{scrollBehavior:"auto"}),pt.forEach(function(G){return zn(G)&&G.target===(D?At.scrollingElement||mi:I)&&(G.smooth=!1)}),$e=zn(S.snapTo)?S.snapTo:S.snapTo==="labels"?Fb(r):S.snapTo==="labelsDirectional"?Bb(r):S.directional!==!1?function(G,oe){return Sp(S.snapTo)(G,Un()-me<500?0:oe.direction)}:Ve.utils.snap(S.snapTo),Se=S.duration||{min:.1,max:2},Se=Ms(Se)?za(Se.min,Se.max):za(Se,Se),U=Ve.delayedCall(S.delay||re/2||.1,function(){var G=be(),oe=Un()-me<500,j=_e.tween;if((oe||Math.abs(L.getVelocity())<10)&&!j&&!Du&&te!==G){var Re=(G-Ne)/Fe,tt=r&&!N?r.totalProgress():Re,nt=oe?0:(tt-Ee)/(Un()-wa)*1e3||0,Et=Ve.utils.clamp(-Re,1-Re,to(nt/2)*nt/.185),Dt=Re+(S.inertia===!1?0:Et),Tt,Mt,gt=S,Ft=gt.onStart,vt=gt.onInterrupt,ln=gt.onComplete;if(Tt=$e(Dt,L),Aa(Tt)||(Tt=Dt),Mt=Math.max(0,Math.round(Ne+Tt*Fe)),G<=ne&&G>=Ne&&Mt!==G){if(j&&!j._initted&&j.data<=to(Mt-G))return;S.inertia===!1&&(Et=Tt-Re),_e(Mt,{duration:Se(to(Math.max(to(Dt-tt),to(Tt-tt))*.185/nt/.05||0)),ease:S.ease||"power3",data:to(Mt-G),onInterrupt:function(){return U.restart(!0)&&vt&&eo(L,vt)},onComplete:function(){L.update(),te=be(),r&&!N&&(Q?Q.resetTo("totalProgress",Tt,r._tTime/r._tDur):r.progress(Tt)),ve=Ee=r&&!N?r.totalProgress():L.progress,v&&v(L),ln&&eo(L,ln)}},G,Et*Fe,Mt-G-Et*Fe),Ft&&eo(L,Ft,_e.tween)}}else L.isActive&&te!==G&&U.restart(!0)}).pause()),l&&(Ph[l]=L),d=L.trigger=ei(d||h!==!0&&h),ce=d&&d._gsap&&d._gsap.stRevert,ce&&(ce=ce(L)),h=h===!0?d:ei(h),di(a)&&(a={targets:d,className:a}),h&&(m===!1||m===Ti||(m=!m&&h.parentNode&&h.parentNode.style&&Ai(h.parentNode).display==="flex"?!1:sn),L.pin=h,Ce=Ve.core.getCache(h),Ce.spacer?Xe=Ce.pinState:(w&&(w=ei(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ce.spacerIsNative=!!w,w&&(Ce.spacerState=Xl(w))),Ce.spacer=et=w||At.createElement("div"),et.classList.add("pin-spacer"),l&&et.classList.add("pin-spacer-"+l),Ce.pinState=Xe=Xl(h)),n.force3D!==!1&&Ve.set(h,{force3D:!0}),L.spacer=et=Ce.spacer,ie=Ai(h),Je=ie[m+A.os2],Ke=Ve.getProperty(h),Me=Ve.quickSetter(h,A.a,cn),of(h,et,ie),B=Xl(h)),Z){We=Ms(Z)?Qm(Z,jm):jm,H=Wl("scroller-start",l,I,A,We,0),ye=Wl("scroller-end",l,I,A,We,0,H),Qe=H["offset"+A.op.d2];var de=ei(Zr(I,"content")||I);pe=this.markerStart=Wl("start",l,de,A,We,Qe,0,x),he=this.markerEnd=Wl("end",l,de,A,We,Qe,0,x),x&&(ue=Ve.quickSetter([pe,he],A.a,cn)),!z&&!(ir.length&&Zr(I,"fixedMarkers")===!0)&&(Ub(D?bt:I),Ve.set([H,ye],{force3D:!0}),b=Ve.quickSetter(H,A.a,cn),ge=Ve.quickSetter(ye,A.a,cn))}if(x){var fe=x.vars.onUpdate,xe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){L.update(0,0,1),fe&&fe.apply(x,xe||[])})}if(L.previous=function(){return ht[ht.indexOf(L)-1]},L.next=function(){return ht[ht.indexOf(L)+1]},L.revert=function(G,oe){if(!oe)return L.kill(!0);var j=G!==!1||!L.enabled,Re=On;j!==L.isReverted&&(j&&(X=Math.max(be(),L.scroll.rec||0),Ae=L.progress,K=r&&r.progress()),pe&&[pe,he,H,ye].forEach(function(tt){return tt.style.display=j?"none":"block"}),j&&(On=L,L.update(j)),h&&(!E||!L.isActive)&&(j?Hb(h,et,Xe):of(h,et,Ai(h),P)),j||L.update(j),On=Re,L.isReverted=j)},L.refresh=function(G,oe,j,Re){if(!((On||!L.enabled)&&!oe)){if(h&&G&&Pi){_n(i,"scrollEnd",_v);return}!Yn&&ee&&ee(L),On=L,_e.tween&&!j&&(_e.tween.kill(),_e.tween=0),Q&&Q.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(F){return F.vars.immediateRender&&F.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var tt=le(),nt=Pe(),Et=x?x.duration():er(I,A),Dt=Fe<=.01||!Fe,Tt=0,Mt=Re||0,gt=Ms(j)?j.end:n.end,Ft=n.endTrigger||d,vt=Ms(j)?j.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),ln=L.pinnedContainer=n.pinnedContainer&&ei(n.pinnedContainer,L),Cn=d&&Math.max(0,ht.indexOf(L))||0,Nt=Cn,zt,Jt,Pn,Wi,kt,Ot,jn,Lr,us,Li,T,C,k;for(Z&&Ms(j)&&(C=Ve.getProperty(H,A.p),k=Ve.getProperty(ye,A.p));Nt-- >0;)Ot=ht[Nt],Ot.end||Ot.refresh(0,1)||(On=L),jn=Ot.pin,jn&&(jn===d||jn===h||jn===ln)&&!Ot.isReverted&&(Li||(Li=[]),Li.unshift(Ot),Ot.revert(!0,!0)),Ot!==ht[Nt]&&(Cn--,Nt--);for(zn(vt)&&(vt=vt(L)),vt=$m(vt,"start",L),Ne=ig(vt,d,tt,A,be(),pe,H,L,nt,Y,z,Et,x,L._startClamp&&"_startClamp")||(h?-.001:0),zn(gt)&&(gt=gt(L)),di(gt)&&!gt.indexOf("+=")&&(~gt.indexOf(" ")?gt=(di(vt)?vt.split(" ")[0]:"")+gt:(Tt=Lc(gt.substr(2),tt),gt=di(vt)?vt:(x?Ve.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ne):Ne)+Tt,Ft=d)),gt=$m(gt,"end",L),ne=Math.max(Ne,ig(gt||(Ft?"100% 0":Et),Ft,tt,A,be()+Tt,he,ye,L,nt,Y,z,Et,x,L._endClamp&&"_endClamp"))||-.001,Tt=0,Nt=Cn;Nt--;)Ot=ht[Nt]||{},jn=Ot.pin,jn&&Ot.start-Ot._pinPush<=Ne&&!x&&Ot.end>0&&(zt=Ot.end-(L._startClamp?Math.max(0,Ot.start):Ot.start),(jn===d&&Ot.start-Ot._pinPush<Ne||jn===ln)&&isNaN(vt)&&(Tt+=zt*(1-Ot.progress)),jn===h&&(Mt+=zt));if(Ne+=Tt,ne+=Tt,L._startClamp&&(L._startClamp+=Tt),L._endClamp&&!Yn&&(L._endClamp=ne||-.001,ne=Math.min(ne,er(I,A))),Fe=ne-Ne||(Ne-=.01)&&.001,Dt&&(Ae=Ve.utils.clamp(0,1,Ve.utils.normalize(Ne,ne,X))),L._pinPush=Mt,pe&&Tt&&(zt={},zt[A.a]="+="+Tt,ln&&(zt[A.p]="-="+be()),Ve.set([pe,he],zt)),h&&!(Ch&&L.end>=er(I,A)))zt=Ai(h),Wi=A===un,Pn=be(),at=parseFloat(Ke(A.a))+Mt,!Et&&ne>1&&(T=(D?At.scrollingElement||mi:I).style,T={style:T,value:T["overflow"+A.a.toUpperCase()]},D&&Ai(bt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+A.a.toUpperCase()]="scroll")),of(h,et,zt),B=Xl(h),Jt=vr(h,!0),Lr=z&&ss(I,Wi?Kn:un)(),m?(P=[m+A.os2,Fe+Mt+cn],P.t=et,Nt=m===sn?au(h,A)+Fe+Mt:0,Nt&&(P.push(A.d,Nt+cn),et.style.flexBasis!=="auto"&&(et.style.flexBasis=Nt+cn)),Do(P),ln&&ht.forEach(function(F){F.pin===ln&&F.vars.pinSpacing!==!1&&(F._subPinOffset=!0)}),z&&be(X)):(Nt=au(h,A),Nt&&et.style.flexBasis!=="auto"&&(et.style.flexBasis=Nt+cn)),z&&(kt={top:Jt.top+(Wi?Pn-Ne:Lr)+cn,left:Jt.left+(Wi?Lr:Pn-Ne)+cn,boxSizing:"border-box",position:"fixed"},kt[Us]=kt["max"+Vo]=Math.ceil(Jt.width)+cn,kt[Fs]=kt["max"+vp]=Math.ceil(Jt.height)+cn,kt[Ti]=kt[Ti+Ga]=kt[Ti+ka]=kt[Ti+Va]=kt[Ti+Ha]="0",kt[sn]=zt[sn],kt[sn+Ga]=zt[sn+Ga],kt[sn+ka]=zt[sn+ka],kt[sn+Va]=zt[sn+Va],kt[sn+Ha]=zt[sn+Ha],Ze=Vb(Xe,kt,E),Yn&&be(0)),r?(us=r._initted,tf(1),r.render(r.duration(),!0,!0),ze=Ke(A.a)-at+Fe+Mt,J=Math.abs(Fe-ze)>1,z&&J&&Ze.splice(Ze.length-2,2),r.render(0,!0,!0),us||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),tf(0)):ze=Fe,T&&(T.value?T.style["overflow"+A.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+A.a));else if(d&&be()&&!x)for(Jt=d.parentNode;Jt&&Jt!==bt;)Jt._pinOffset&&(Ne-=Jt._pinOffset,ne-=Jt._pinOffset),Jt=Jt.parentNode;Li&&Li.forEach(function(F){return F.revert(!1,!0)}),L.start=Ne,L.end=ne,Le=ke=Yn?X:be(),!x&&!Yn&&!Qr&&(Le<X&&be(X),L.scroll.rec=0),L.revert(!1,!0),me=Un(),U&&(te=-1,U.restart(!0)),On=0,r&&N&&(r._initted||K)&&r.progress()!==K&&r.progress(K||0,!0).render(r.time(),!0,!0),(Dt||Ae!==L.progress||x||_||r&&!r._initted)&&(r&&!N&&(r._initted||Ae||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Ne<-.001&&!Ae?Ve.utils.normalize(Ne,ne,0):Ae,!0),L.progress=Dt||(Le-Ne)/Fe===Ae?0:Ae),h&&m&&(et._pinOffset=Math.round(L.progress*ze)),Q&&Q.invalidate(),isNaN(C)||(C-=Ve.getProperty(H,A.p),k-=Ve.getProperty(ye,A.p),ql(H,A,C),ql(pe,A,C-(Re||0)),ql(ye,A,k),ql(he,A,k-(Re||0))),Dt&&!Yn&&L.update(),u&&!Yn&&!Oe&&(Oe=!0,u(L),Oe=!1)}},L.getVelocity=function(){return(be()-ke)/(Un()-wa)*1e3||0},L.endAnimation=function(){da(L.callbackAnimation),r&&(Q?Q.progress(1):r.paused()?N||da(r,L.direction<0,1):da(r,r.reversed()))},L.labelToScroll=function(G){return r&&r.labels&&(Ne||L.refresh()||Ne)+r.labels[G]/r.duration()*Fe||0},L.getTrailing=function(G){var oe=ht.indexOf(L),j=L.direction>0?ht.slice(0,oe).reverse():ht.slice(oe+1);return(di(G)?j.filter(function(Re){return Re.vars.preventOverlaps===G}):j).filter(function(Re){return L.direction>0?Re.end<=Ne:Re.start>=ne})},L.update=function(G,oe,j){if(!(x&&!j&&!G)){var Re=Yn===!0?X:L.scroll(),tt=G?0:(Re-Ne)/Fe,nt=tt<0?0:tt>1?1:tt||0,Et=L.progress,Dt,Tt,Mt,gt,Ft,vt,ln,Cn;if(oe&&(ke=Le,Le=x?be():Re,S&&(Ee=ve,ve=r&&!N?r.totalProgress():nt)),p&&h&&!On&&!zl&&Pi&&(!nt&&Ne<Re+(Re-ke)/(Un()-wa)*p?nt=1e-4:nt===1&&ne>Re+(Re-ke)/(Un()-wa)*p&&(nt=.9999)),nt!==Et&&L.enabled){if(Dt=L.isActive=!!nt&&nt<1,Tt=!!Et&&Et<1,vt=Dt!==Tt,Ft=vt||!!nt!=!!Et,L.direction=nt>Et?1:-1,L.progress=nt,Ft&&!On&&(Mt=nt&&!Et?0:nt===1?1:Et===1?2:3,N&&(gt=!vt&&O[Mt+1]!=="none"&&O[Mt+1]||O[Mt],Cn=r&&(gt==="complete"||gt==="reset"||gt in r))),R&&(vt||Cn)&&(Cn||f||!r)&&(zn(R)?R(L):L.getTrailing(R).forEach(function(Pn){return Pn.endAnimation()})),N||(Q&&!On&&!zl?(Q._dp._time-Q._start!==Q._time&&Q.render(Q._dp._time-Q._start),Q.resetTo?Q.resetTo("totalProgress",nt,r._tTime/r._tDur):(Q.vars.totalProgress=nt,Q.invalidate().restart())):r&&r.totalProgress(nt,!!(On&&(me||G)))),h){if(G&&m&&(et.style[m+A.os2]=Je),!z)Me(Ta(at+ze*nt));else if(Ft){if(ln=!G&&nt>Et&&ne+1>Re&&Re+1>=er(I,A),E)if(!G&&(Dt||ln)){var Nt=vr(h,!0),zt=Re-Ne;rg(h,bt,Nt.top+(A===un?zt:0)+cn,Nt.left+(A===un?0:zt)+cn)}else rg(h,et);Do(Dt||ln?Ze:B),J&&nt<1&&Dt||Me(at+(nt===1&&!ln?ze:0))}}S&&!_e.tween&&!On&&!zl&&U.restart(!0),a&&(vt||y&&nt&&(nt<1||!nf))&&al(a.targets).forEach(function(Pn){return Pn.classList[Dt||y?"add":"remove"](a.className)}),o&&!N&&!G&&o(L),Ft&&!On?(N&&(Cn&&(gt==="complete"?r.pause().totalProgress(1):gt==="reset"?r.restart(!0).pause():gt==="restart"?r.restart(!0):r[gt]()),o&&o(L)),(vt||!nf)&&(c&&vt&&eo(L,c),q[Mt]&&eo(L,q[Mt]),y&&(nt===1?L.kill(!1,1):q[Mt]=0),vt||(Mt=nt===1?1:3,q[Mt]&&eo(L,q[Mt]))),M&&!Dt&&Math.abs(L.getVelocity())>(Aa(M)?M:2500)&&(da(L.callbackAnimation),Q?Q.progress(1):da(r,gt==="reverse"?1:!nt,1))):N&&o&&!On&&o(L)}if(ge){var Jt=x?Re/x.duration()*(x._caScrollDist||0):Re;b(Jt+(H._isFlipped?1:0)),ge(Jt)}ue&&ue(-Re/x.duration()*(x._caScrollDist||0))}},L.enable=function(G,oe){L.enabled||(L.enabled=!0,_n(I,"resize",Ra),D||_n(I,"scroll",no),ee&&_n(i,"refreshInit",ee),G!==!1&&(L.progress=Ae=0,Le=ke=te=be()),oe!==!1&&L.refresh())},L.getTween=function(G){return G&&_e?_e.tween:Q},L.setPositions=function(G,oe,j,Re){if(x){var tt=x.scrollTrigger,nt=x.duration(),Et=tt.end-tt.start;G=tt.start+Et*G/nt,oe=tt.start+Et*oe/nt}L.refresh(!1,!1,{start:Km(G,j&&!!L._startClamp),end:Km(oe,j&&!!L._endClamp)},Re),L.update()},L.adjustPinSpacing=function(G){if(P&&G){var oe=P.indexOf(A.d)+1;P[oe]=parseFloat(P[oe])+G+cn,P[1]=parseFloat(P[1])+G+cn,Do(P)}},L.disable=function(G,oe){if(G!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,oe||Q&&Q.pause(),X=0,Ce&&(Ce.uncache=1),ee&&gn(i,"refreshInit",ee),U&&(U.pause(),_e.tween&&_e.tween.kill()&&(_e.tween=0)),!D)){for(var j=ht.length;j--;)if(ht[j].scroller===I&&ht[j]!==L)return;gn(I,"resize",Ra),D||gn(I,"scroll",no)}},L.kill=function(G,oe){L.disable(G,oe),Q&&!oe&&Q.kill(),l&&delete Ph[l];var j=ht.indexOf(L);j>=0&&ht.splice(j,1),j===qn&&Ic>0&&qn--,j=0,ht.forEach(function(Re){return Re.scroller===L.scroller&&(j=1)}),j||Yn||Qr||(L.scroll.rec=0),r&&(r.scrollTrigger=null,G&&r.revert({kill:!1}),oe||r.kill()),pe&&[pe,he,H,ye].forEach(function(Re){return Re.parentNode&&Re.parentNode.removeChild(Re)}),Wa===L&&(Wa=0),h&&(Ce&&(Ce.uncache=1),j=0,ht.forEach(function(Re){return Re.pin===h&&j++}),j||(Ce.spacer=0)),n.onKill&&n.onKill(L)},ht.push(L),L.enable(!1,!1),ce&&ce(L),r&&r.add&&!Fe){var se=L.update;L.update=function(){L.update=se,pt.cache++,Ne||ne||L.refresh()},Ve.delayedCall(.01,L.update),Fe=.01,Ne=ne=0}else L.refresh();h&&kb()},i.register=function(n){return vo||(Ve=n||fv(),uv()&&window.document&&i.enable(),vo=ba),vo},i.defaults=function(n){if(n)for(var r in n)Vl[r]=n[r];return Vl},i.disable=function(n,r){ba=0,ht.forEach(function(o){return o[r?"kill":"disable"](n)}),gn(dt,"wheel",no),gn(At,"scroll",no),clearInterval(Bl),gn(At,"touchcancel",Ji),gn(bt,"touchstart",Ji),Hl(gn,At,"pointerdown,touchstart,mousedown",Jm),Hl(gn,At,"pointerup,touchend,mouseup",Zm),ou.kill(),kl(gn);for(var s=0;s<pt.length;s+=3)Gl(gn,pt[s],pt[s+1]),Gl(gn,pt[s],pt[s+2])},i.enable=function(){if(dt=window,At=document,mi=At.documentElement,bt=At.body,Ve){if(al=Ve.utils.toArray,za=Ve.utils.clamp,Rh=Ve.core.context||Ji,tf=Ve.core.suppressOverwrites||Ji,mp=dt.history.scrollRestoration||"auto",Lh=dt.pageYOffset||0,Ve.core.globals("ScrollTrigger",i),bt){ba=1,Lo=document.createElement("div"),Lo.style.height="100vh",Lo.style.position="absolute",yv(),Ib(),en.register(Ve),i.isTouch=en.isTouch,zr=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Ah=en.isTouch===1,_n(dt,"wheel",no),pp=[dt,At,mi,bt],Ve.matchMedia?(i.matchMedia=function(u){var f=Ve.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Ve.addEventListener("matchMediaInit",function(){vv(),yp()}),Ve.addEventListener("matchMediaRevert",function(){return xv()}),Ve.addEventListener("matchMedia",function(){Ts(0,1),Vs("matchMedia")}),Ve.matchMedia().add("(orientation: portrait)",function(){return sf(),sf})):console.warn("Requires GSAP 3.11.0 or later"),sf(),_n(At,"scroll",no);var n=bt.hasAttribute("style"),r=bt.style,s=r.borderTopStyle,o=Ve.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=vr(bt),un.m=Math.round(a.top+un.sc())||0,Kn.m=Math.round(a.left+Kn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(bt.setAttribute("style",""),bt.removeAttribute("style")),Bl=setInterval(eg,250),Ve.delayedCall(.5,function(){return zl=0}),_n(At,"touchcancel",Ji),_n(bt,"touchstart",Ji),Hl(_n,At,"pointerdown,touchstart,mousedown",Jm),Hl(_n,At,"pointerup,touchend,mouseup",Zm),Th=Ve.utils.checkPrefix("transform"),Nc.push(Th),vo=Un(),ou=Ve.delayedCall(.2,Ts).pause(),So=[At,"visibilitychange",function(){var u=dt.innerWidth,f=dt.innerHeight;At.hidden?(qm=u,Ym=f):(qm!==u||Ym!==f)&&Ra()},At,"DOMContentLoaded",Ts,dt,"load",Ts,dt,"resize",Ra],kl(_n),ht.forEach(function(u){return u.enable(0,1)}),l=0;l<pt.length;l+=3)Gl(gn,pt[l],pt[l+1]),Gl(gn,pt[l],pt[l+2])}else if(At){var c=function u(){i.enable(),At.removeEventListener("DOMContentLoaded",u)};At.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(nf=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Bl)||(Bl=r)&&setInterval(eg,r),"ignoreMobileResize"in n&&(Ah=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(kl(gn)||kl(_n,n.autoRefreshEvents||"none"),av=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=ei(n),o=pt.indexOf(s),a=Hs(s);~o&&pt.splice(o,a?6:2),r&&(a?ir.unshift(dt,r,bt,r,mi,r):ir.unshift(s,r))},i.clearMatchMedia=function(n){ht.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(di(n)?ei(n):n).getBoundingClientRect(),a=o[s?Us:Fs]*r||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},i.positionInViewport=function(n,r,s){di(n)&&(n=ei(n));var o=n.getBoundingClientRect(),a=o[s?Us:Fs],l=r==null?a/2:r in lu?lu[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},i.killAll=function(n){if(ht.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Gs.killAll||[];Gs={},r.forEach(function(s){return s()})}},i}();ot.version="3.15.1";ot.saveStyles=function(i){return i?al(i).forEach(function(e){if(e&&e.style){var t=hi.indexOf(e);t>=0&&hi.splice(t,5),hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ve.core.getCache(e),Rh())}}):hi};ot.revert=function(i,e){return yp(!i,e)};ot.create=function(i,e){return new ot(i,e)};ot.refresh=function(i){return i?Ra(!0):(vo||ot.register())&&Ts(!0)};ot.update=function(i){return++pt.cache&&Mr(i===!0?2:0)};ot.clearScrollMemory=Sv;ot.maxScroll=function(i,e){return er(i,e?Kn:un)};ot.getScrollFunc=function(i,e){return ss(ei(i),e?Kn:un)};ot.getById=function(i){return Ph[i]};ot.getAll=function(){return ht.filter(function(i){return i.vars.id!=="ScrollSmoother"})};ot.isScrolling=function(){return!!Pi};ot.snapDirectional=Sp;ot.addEventListener=function(i,e){var t=Gs[i]||(Gs[i]=[]);~t.indexOf(e)||t.push(e)};ot.removeEventListener=function(i,e){var t=Gs[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ot.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=Ve.delayedCall(r,function(){u(f,d),f=[],d=[]}).pause();return function(m){f.length||h.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&zn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return zn(s)&&(s=s(),_n(ot,"refresh",function(){return s=e.batchMax()})),al(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ot.create(c))}),t};var og=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},af=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===mi&&i(bt,t)},Yl={auto:1,scroll:1},Xb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Ve.core.getCache(s),a=Un(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==bt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Yl[(l=Ai(s)).overflowY]||Yl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Hs(s)&&(Yl[(l=Ai(s)).overflowY]||Yl[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Ev=function(e,t,n,r){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Xb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&_n(At,en.eventTypes[0],lg,!1,!0)},onDisable:function(){return gn(At,en.eventTypes[0],lg,!0)}})},qb=/(input|label|select|textarea)/i,ag,lg=function(e){var t=qb.test(e.target.tagName);(t||ag)&&(e._gsapAllow=!0,ag=t)},Yb=function(e){Ms(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=ei(e.target)||mi,u=Ve.core.globals().ScrollSmoother,f=u&&u.get(),d=zr&&(e.content&&ei(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=ss(c,un),m=ss(c,Kn),_=1,p=(en.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,g=0,v=zn(r)?function(){return r(a)}:function(){return r||2.8},y,S,E=Ev(c,e.type,!0,s),w=function(){return S=!1},x=Ji,M=Ji,R=function(){l=er(c,un),M=za(zr?1:0,l),n&&(x=za(0,er(c,Kn))),y=Bs},A=function(){d._gsap.y=Ta(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(S){requestAnimationFrame(w);var Z=Ta(a.deltaY/2),Y=M(h.v-Z);if(d&&Y!==h.v+h.offset){h.offset=Y-h.v;var L=Ta((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",d._gsap.y=L+"px",h.cacheID=pt.cache,Mr()}return!0}h.offset&&A(),S=!0},I,V,D,z,q=function(){R(),I.isActive()&&I.vars.scrollY>l&&(h()>l?I.progress(1)&&h(l):I.resetTo("scrollY",l))};return d&&Ve.set(d,{y:"+=0"}),e.ignoreCheck=function(O){return zr&&O.type==="touchmove"&&N()||_>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=_;_=Ta((dt.visualViewport&&dt.visualViewport.scale||1)/p),I.pause(),O!==_&&af(c,_>1.01?!0:n?!1:"x"),V=m(),D=h(),R(),y=Bs},e.onRelease=e.onGestureStart=function(O,Z){if(h.offset&&A(),!Z)z.restart(!0);else{pt.cache++;var Y=v(),L,ee;n&&(L=m(),ee=L+Y*.05*-O.velocityX/.227,Y*=og(m,L,ee,er(c,Kn)),I.vars.scrollX=x(ee)),L=h(),ee=L+Y*.05*-O.velocityY/.227,Y*=og(h,L,ee,er(c,un)),I.vars.scrollY=M(ee),I.invalidate().duration(Y).play(.01),(zr&&I.vars.scrollY>=l||L>=l-1)&&Ve.to({},{onUpdate:q,duration:Y})}o&&o(O)},e.onWheel=function(){I._ts&&I.pause(),Un()-g>1e3&&(y=0,g=Un())},e.onChange=function(O,Z,Y,L,ee){if(Bs!==y&&R(),Z&&n&&m(x(L[2]===Z?V+(O.startX-O.x):m()+Z-L[1])),Y){h.offset&&A();var le=ee[2]===Y,Pe=le?D+O.startY-O.y:h()+Y-ee[1],te=M(Pe);le&&Pe!==te&&(D+=te-Pe),h(te)}(Y||Z)&&Mr()},e.onEnable=function(){af(c,n?!1:"x"),ot.addEventListener("refresh",q),_n(dt,"resize",q),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){af(c,!0),gn(dt,"resize",q),ot.removeEventListener("refresh",q),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new en(e),a.iOS=zr,zr&&!h()&&h(1),zr&&Ve.ticker.add(Ji),z=a._dc,I=Ve.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Mv(h,h(),function(){return I.pause()})},onUpdate:Mr,onComplete:z.vars.onComplete}),a};ot.sort=function(i){if(zn(i))return ht.sort(i);var e=dt.pageYOffset||0;return ot.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ht.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ot.observe=function(i){return new en(i)};ot.normalizeScroll=function(i){if(typeof i>"u")return Xn;if(i===!0&&Xn)return Xn.enable();if(i===!1){Xn&&Xn.kill(),Xn=i;return}var e=i instanceof en?i:Yb(i);return Xn&&Xn.target===e.target&&Xn.kill(),Hs(e.target)&&(Xn=e),e};ot.core={_getVelocityProp:bh,_inputObserver:Ev,_scrollers:pt,_proxies:ir,bridge:{ss:function(){Pi||Vs("scrollStart"),Pi=Un()},ref:function(){return On}}};fv()&&Ve.registerPlugin(ot);Xt.registerPlugin(ot);function cg(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function ug(i,e){const t=i||[],n=t.some(a=>a.color_id!==null&&a.color_id!==void 0),r=t.filter(a=>e?a.color_id===e:!n||a.color_id===null),s=new Set,o=[];return r.forEach(a=>{a.size_id&&!s.has(a.size_id)&&(s.add(a.size_id),o.push({id:a.size_id,name:a.size_name||"مقاس",stock_quantity:Number(a.stock_quantity||0),variant_id:a.id}))}),o}function fg(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(a=>a.color_id!==null&&a.color_id!==void 0),s=n.filter(a=>e?a.color_id===e:!r||a.color_id===null),o=s.some(a=>a.size_id!==null&&a.size_id!==void 0);return s.find(a=>t?a.size_id===t:!o||a.size_id===null)||null}function $l(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function lf(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function $b(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,adding:!1,addUrl:e.addUrl,selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){!this.addUrl||this.adding||(this.adding=!0,lf(this.addUrl,{quantity:1}).then(({ok:t,data:n})=>{var r,s;if(!t){(r=window.toastr)==null||r.error(n.message||"تعذر إضافة القطعة للسلة");return}(s=window.toastr)==null||s.success(n.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:n.cart_count??n.count}}))}).catch(()=>{var t;(t=window.toastr)==null||t.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1}))}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=$l(this.images,this.selectedColorId,this.defaultImage))},colors(){return cg(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return ug(this.variants,this.selectedColorId)},activeVariant(){return fg(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,o=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:o}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=$l(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,lf(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:o,data:a})=>{var l,c;if(!o){(l=window.toastr)==null||l.error(a.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(a.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:a.cart_count??a.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var o;(o=window.toastr)==null||o.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const n=e.replace("__ID__",String(t));fetch(n,{headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok)throw new Error("Failed to load product");const s=await r.json();this.product=s;const o=Array.isArray(s.variants)?s.variants:[],a=o.find(l=>l.stock_quantity>0)||o[0];this.selectedColorId=a?a.color_id:null,this.selectedSizeId=a?a.size_id:null,this.activeImage=$l(s.images,this.selectedColorId,s.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return cg((t=this.product)==null?void 0:t.variants)},sizesForColor(){var t;return ug((t=this.product)==null?void 0:t.variants,this.selectedColorId)},activeVariant(){var t;return fg((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=$l((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(o=>o.id===this.selectedSizeId&&o.stock_quantity>0)){const o=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=o?o.id:null}},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,lf(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,o;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(o=window.toastr)==null||o.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function Kb(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&Xt.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{Xt.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const o=s.querySelectorAll("[data-fashion-card]");o.length>0&&Xt.from(o,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&Xt.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const o=s.parentElement;if(!o)return;const a=s.scrollWidth-o.clientWidth;if(a>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(a,s.scrollWidth*.35);Xt.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}}),window.addEventListener("load",()=>{ot.sort(),ot.refresh()},{once:!0})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mp="187",Jb=0,hg=1,Zb=2,Uc=1,Qb=2,Ca=3,Ws=0,Zn=1,Fi=2,Io=0,Xa=1,Ih=2,dg=3,pg=4,jb=5,yo=100,e1=101,t1=102,n1=103,i1=104,r1=200,s1=201,o1=202,a1=203,wv=204,bv=205,l1=206,c1=207,u1=208,f1=209,h1=210,d1=211,p1=212,m1=213,g1=214,Nh=0,Oh=1,Uh=2,cl=3,Fh=4,Bh=5,zh=6,kh=7,Ep=0,_1=1,x1=2,Er=0,Tv=1,Av=2,Rv=3,Tl=4,Cv=5,Pv=6,Lv=7,Dv=300,Wo=301,ul=302,cf=303,uf=304,fl=1e3,yr=1001,Hh=1002,bn=1003,v1=1004,Kl=1005,ii=1006,ff=1007,Yr=1008,_i=1009,Iv=1010,Nv=1011,hl=1012,wp=1013,lr=1014,zi=1015,cr=1016,bp=1017,Tp=1018,Xo=1020,Ov=35902,Uv=35899,Fv=1021,Bv=1022,tr=1023,os=1026,$r=1027,Ap=1028,Rp=1029,Xs=1030,Cp=1031,Pp=1033,Fc=33776,Bc=33777,zc=33778,kc=33779,Gh=35840,Vh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,$h=37496,Kh=37488,Jh=37489,cu=37490,Zh=37491,Qh=37808,jh=37809,ed=37810,td=37811,nd=37812,id=37813,rd=37814,sd=37815,od=37816,ad=37817,ld=37818,cd=37819,ud=37820,fd=37821,hd=36492,dd=36494,pd=36495,md=36283,gd=36284,uu=36285,_d=36286,S1=3200,fu=0,y1=1,Hr="",fn="srgb",hu="srgb-linear",du="linear",Rt="srgb",hf=7680,M1=519,E1=512,w1=513,b1=514,zv=515,T1=516,A1=517,kv=518,Hv=519,R1=35044,mg="300 es",ki=2e3,dl=2001;function C1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function P1(){const i=pl("canvas");return i.style.display="block",i}const gg={};function _g(...i){const e="THREE."+i.shift();console.log(e,...i)}function Gv(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Gv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=Gv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function No(...i){const e=i.join(" ");e in gg||(gg[e]=!0,rt(...i))}function L1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const D1={[Nh]:Nh,[Uh]:zh,[Fh]:Fh,[cl]:Bh,[Oh]:Oh,[zh]:Uh,[kh]:kh,[Bh]:cl};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],df=Math.PI/180,xd=180/Math.PI;function ia(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function I1(i,e){return(i%e+e)%e}function pf(i,e,t){return(1-t)*i+t*e}function N1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O1(i,e){if(e.constructor===Float32Array)return i;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function U1(i,e){if(e.constructor===Float32Array)return i;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const $p=class $p{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$p.prototype.isVector2=!0;let Ie=$p;class ra{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],h=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==d||c!==h||u!==m){let p=l*d+c*h+u*m+f*_;p<0&&(d=-d,h=-h,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+_*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+_*a;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*h-c*d,e[t+1]=l*m+u*d+c*f-a*h,e[t+2]=c*m+u*h+a*d-l*f,e[t+3]=u*m-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),h=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Kp=class Kp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mf.copy(this).projectOnVector(e),this.sub(mf)}reflect(e){return this.sub(mf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Kp.prototype.isVector3=!0;let W=Kp;const mf=new W,xg=new ra,Jp=class Jp{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],_=r[0],p=r[3],g=r[6],v=r[1],y=r[4],S=r[7],E=r[2],w=r[5],x=r[8];return s[0]=o*_+a*v+l*E,s[3]=o*p+a*y+l*w,s[6]=o*g+a*S+l*x,s[1]=c*_+u*v+f*E,s[4]=c*p+u*y+f*w,s[7]=c*g+u*S+f*x,s[2]=d*_+h*v+m*E,s[5]=d*p+h*y+m*w,s[8]=d*g+h*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,m=t*f+n*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return No("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gf.makeScale(e,t)),this}rotate(e){return No("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gf.makeRotation(-e)),this}translate(e,t){return No("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jp.prototype.isMatrix3=!0;let st=Jp;const gf=new st,vg=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sg=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function F1(){const i={enabled:!0,workingColorSpace:hu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hr?du:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hu]:{primaries:e,whitePoint:n,transfer:du,toXYZ:vg,fromXYZ:Sg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:vg,fromXYZ:Sg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}const _t=F1();function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let io;class B1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{io===void 0&&(io=pl("canvas")),io.width=e.width,io.height=e.height;const r=io.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=wr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wr(t[n]/255)*255):t[n]=wr(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z1=0;class Dp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_f(r[o].image)):s.push(_f(r[o]))}else s=_f(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function _f(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?B1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let k1=0;const xf=new W;class Rn extends Js{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=yr,r=yr,s=ii,o=Yr,a=tr,l=_i,c=Rn.DEFAULT_ANISOTROPY,u=Hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=ia(),this.name="",this.source=new Dp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xf).x}get height(){return this.source.getSize(xf).y}get depth(){return this.source.getSize(xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case yr:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case yr:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Dv;Rn.DEFAULT_ANISOTROPY=1;const Zp=class Zp{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(h+1)/2,E=(g+1)/2,w=(u+d)/4,x=(f+_)/4,M=(m+p)/4;return y>S&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=w/n,s=x/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=M/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=x/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(f-_)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zp.prototype.isVector4=!0;let qt=Zp;class H1 extends Js{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr extends H1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vv extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class G1 extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const mu=class mu{constructor(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p)}set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mu().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,m=c*u,_=c*f;t[0]=d+_*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,m=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=m*c-h,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=m*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+m,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(V1,e,W1)}lookAt(e,t,n){const r=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Nr.crossVectors(n,ui),Nr.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Nr.crossVectors(n,ui)),Nr.normalize(),Jl.crossVectors(ui,Nr),r[0]=Nr.x,r[4]=Jl.x,r[8]=ui.x,r[1]=Nr.y,r[5]=Jl.y,r[9]=ui.y,r[2]=Nr.z,r[6]=Jl.z,r[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],y=n[7],S=n[11],E=n[15],w=r[0],x=r[4],M=r[8],R=r[12],A=r[1],N=r[5],I=r[9],V=r[13],D=r[2],z=r[6],q=r[10],O=r[14],Z=r[3],Y=r[7],L=r[11],ee=r[15];return s[0]=o*w+a*A+l*D+c*Z,s[4]=o*x+a*N+l*z+c*Y,s[8]=o*M+a*I+l*q+c*L,s[12]=o*R+a*V+l*O+c*ee,s[1]=u*w+f*A+d*D+h*Z,s[5]=u*x+f*N+d*z+h*Y,s[9]=u*M+f*I+d*q+h*L,s[13]=u*R+f*V+d*O+h*ee,s[2]=m*w+_*A+p*D+g*Z,s[6]=m*x+_*N+p*z+g*Y,s[10]=m*M+_*I+p*q+g*L,s[14]=m*R+_*V+p*O+g*ee,s[3]=v*w+y*A+S*D+E*Z,s[7]=v*x+y*N+S*z+E*Y,s[11]=v*M+y*I+S*q+E*L,s[15]=v*R+y*V+S*O+E*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*h-c*d,y=a*h-c*f,S=a*d-l*f,E=o*h-c*u,w=o*d-l*u,x=o*f-a*u;return t*(_*v-p*y+g*S)-n*(m*v-p*E+g*w)+r*(m*y-_*E+g*x)-s*(m*S-_*w+p*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,y=t*l-r*o,S=t*c-s*o,E=n*l-r*a,w=n*c-s*a,x=r*c-s*l,M=u*_-f*m,R=u*p-d*m,A=u*g-h*m,N=f*p-d*_,I=f*g-h*_,V=d*g-h*p,D=v*V-y*I+S*N+E*A-w*R+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/D;return e[0]=(a*V-l*I+c*N)*z,e[1]=(r*I-n*V-s*N)*z,e[2]=(_*x-p*w+g*E)*z,e[3]=(d*w-f*x-h*E)*z,e[4]=(l*A-o*V-c*R)*z,e[5]=(t*V-r*A+s*R)*z,e[6]=(p*S-m*x-g*y)*z,e[7]=(u*x-d*S+h*y)*z,e[8]=(o*I-a*A+c*M)*z,e[9]=(n*A-t*I-s*M)*z,e[10]=(m*w-_*S+g*v)*z,e[11]=(f*S-u*w-h*v)*z,e[12]=(a*R-o*N-l*M)*z,e[13]=(t*N-n*R+r*M)*z,e[14]=(_*y-m*E-p*v)*z,e[15]=(u*E-f*y+d*v)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,m=s*f,_=o*u,p=o*f,g=a*f,v=l*c,y=l*u,S=l*f,E=n.x,w=n.y,x=n.z;return r[0]=(1-(_+g))*E,r[1]=(h+S)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(h-S)*w,r[5]=(1-(d+g))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(m+y)*x,r[9]=(p-v)*x,r[10]=(1-(d+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ro.set(r[0],r[1],r[2]).length();const a=ro.set(r[4],r[5],r[6]).length(),l=ro.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ii.copy(this);const c=1/o,u=1/a,f=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=ki,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ki)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===dl)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ki,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ki)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===dl)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};mu.prototype.isMatrix4=!0;let Ct=mu;const ro=new W,Ii=new Ct,V1=new W(0,0,0),W1=new W(1,1,1),Nr=new W,Jl=new W,ui=new W,yg=new Ct,Mg=new ra;class Pr{constructor(e=0,t=0,n=0,r=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class Ip{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let X1=0;const Eg=new W,so=new ra,hr=new Ct,Zl=new W,pa=new W,q1=new W,Y1=new ra,wg=new W(1,0,0),bg=new W(0,1,0),Tg=new W(0,0,1),Ag={type:"added"},$1={type:"removed"},oo={type:"childadded",child:null},vf={type:"childremoved",child:null};class vn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vn.DEFAULT_UP.clone();const e=new W,t=new Pr,n=new ra,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new st}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=vn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(bg,e)}rotateZ(e){return this.rotateOnAxis(Tg,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(bg,e)}translateZ(e){return this.translateOnAxis(Tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(pa,Zl,this.up):hr.lookAt(Zl,pa,this.up),this.quaternion.setFromRotationMatrix(hr),r&&(hr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(hr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),oo.child=e,this.dispatchEvent(oo),oo.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($1),vf.child=e,this.dispatchEvent(vf),vf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hr.multiply(e.parent.matrixWorld)),e.applyMatrix4(hr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,Y1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}vn.DEFAULT_UP=new W(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Tn extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K1={type:"move"};class Sf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Wv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function yf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=I1(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yf(o,s,e+1/3),this.g=yf(o,s,e),this.b=yf(o,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=fn){function n(s){s!==void 0&&parseFloat(s)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){const n=Wv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return _t.workingToColorSpace(Nn.copy(this),e),Math.round(mt(Nn.r*255,0,255))*65536+Math.round(mt(Nn.g*255,0,255))*256+Math.round(mt(Nn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Nn.copy(this),t);const n=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=fn){_t.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,n=Nn.g,r=Nn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Ql);const n=pf(Or.h,Ql.h,t),r=pf(Or.s,Ql.s,t),s=pf(Or.l,Ql.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new it;it.NAMES=Wv;class Np{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new Np(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Al extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pr,this.environmentIntensity=1,this.environmentRotation=new Pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new W,dr=new W,Mf=new W,pr=new W,ao=new W,lo=new W,Rg=new W,Ef=new W,wf=new W,bf=new W,Tf=new qt,Af=new qt,Rf=new qt;class Bi{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ni.subVectors(e,t),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ni.subVectors(r,t),dr.subVectors(n,t),Mf.subVectors(e,t);const o=Ni.dot(Ni),a=Ni.dot(dr),l=Ni.dot(Mf),c=dr.dot(dr),u=dr.dot(Mf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,pr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pr.x),l.addScaledVector(o,pr.y),l.addScaledVector(a,pr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Tf.setScalar(0),Af.setScalar(0),Rf.setScalar(0),Tf.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,n),Rf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tf,s.x),o.addScaledVector(Af,s.y),o.addScaledVector(Rf,s.z),o}static isFrontFacing(e,t,n,r){return Ni.subVectors(n,t),dr.subVectors(e,t),Ni.cross(dr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ni.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;ao.subVectors(r,n),lo.subVectors(s,n),Ef.subVectors(e,n);const l=ao.dot(Ef),c=lo.dot(Ef);if(l<=0&&c<=0)return t.copy(n);wf.subVectors(e,r);const u=ao.dot(wf),f=lo.dot(wf);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ao,o);bf.subVectors(e,s);const h=ao.dot(bf),m=lo.dot(bf);if(m>=0&&h<=m)return t.copy(s);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(lo,a);const p=u*m-h*f;if(p<=0&&f-u>=0&&h-m>=0)return Rg.subVectors(s,r),a=(f-u)/(f-u+(h-m)),t.copy(r).addScaledVector(Rg,a);const g=1/(p+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zs{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(s,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),ec.subVectors(this.max,ma),co.subVectors(e.a,ma),uo.subVectors(e.b,ma),fo.subVectors(e.c,ma),Ur.subVectors(uo,co),Fr.subVectors(fo,uo),ms.subVectors(co,fo);let t=[0,-Ur.z,Ur.y,0,-Fr.z,Fr.y,0,-ms.z,ms.y,Ur.z,0,-Ur.x,Fr.z,0,-Fr.x,ms.z,0,-ms.x,-Ur.y,Ur.x,0,-Fr.y,Fr.x,0,-ms.y,ms.x,0];return!Cf(t,co,uo,fo,ec)||(t=[1,0,0,0,1,0,0,0,1],!Cf(t,co,uo,fo,ec))?!1:(tc.crossVectors(Ur,Fr),t=[tc.x,tc.y,tc.z],Cf(t,co,uo,fo,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mr=[new W,new W,new W,new W,new W,new W,new W,new W],Oi=new W,jl=new Zs,co=new W,uo=new W,fo=new W,Ur=new W,Fr=new W,ms=new W,ma=new W,ec=new W,tc=new W,gs=new W;function Cf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){gs.fromArray(i,s);const a=r.x*Math.abs(gs.x)+r.y*Math.abs(gs.y)+r.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const rn=new W,nc=new Ie;let J1=0;class sr extends Js{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=R1,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?Lp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):O1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):U1(e,this.array)}}class Xv extends sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class qv extends sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kt extends sr{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Z1=new Zs,ga=new W,Pf=new W;class sa{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Z1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);const t=ga.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ga,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Pf)),this.expandByPoint(ga.copy(e.center).sub(Pf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Q1=0;const wi=new Ct,Lf=new vn,ho=new W,fi=new Zs,_a=new Zs,mn=new W;class Qn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C1(e)?qv:Xv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(fi.min,_a.min),fi.expandByPoint(mn),mn.addVectors(fi.max,_a.max),fi.expandByPoint(mn)):(fi.expandByPoint(_a.min),fi.expandByPoint(_a.max))}fi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(e,c),mn.add(ho)),r=Math.max(r,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sr(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;const u=new W,f=new W,d=new W,h=new Ie,m=new Ie,_=new Ie,p=new W,g=new W;function v(R,A,N){c[R]=c[A]=c[N]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),h.fromBufferAttribute(s,R),m.fromBufferAttribute(s,A),_.fromBufferAttribute(s,N),f.sub(u),d.sub(u),m.sub(h),_.sub(h);const I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(I),a[R].add(p),a[A].add(p),a[N].add(p),l[R].add(g),l[A].add(g),l[N].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,A=y.length;R<A;++R){const N=y[R],I=N.start,V=N.count;for(let D=I,z=I+V;D<z;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new W,E=new W,w=new W,x=new W;function M(R){w.fromBufferAttribute(r,R),x.copy(w);const A=a[R];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(x,A);const I=E.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,A=n.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sr(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[h++]}return new sr(d,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Df=new W,j1=new W,eT=new st;class kr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Df.subVectors(n,t).cross(j1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Df),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||eT.getNormalMatrix(e),r=this.coplanarPoint(Df).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let tT=0;class Qs extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Xa,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wv,this.blendDst=bv,this.blendEquation=yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hf,this.stencilZFail=hf,this.stencilZPass=hf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const gr=new W,If=new W,ic=new W,rc=new W;class Op{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){If.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(If);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=rc.dot(this.direction),l=-rc.dot(ic),c=rc.lengthSq(),u=Math.abs(1-o*o);let f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=s*u,f>=0)if(d>=-m)if(d<=m){const _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(If).addScaledVector(ic,d),h}intersectSphere(e,t){if(e.radius<0)return null;gr.subVectors(e.center,this.origin);const n=gr.dot(this.direction),r=gr.dot(gr)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,y=n.z-o.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let x,M,R,A,N,I,V,D,z,q,O,Z;if(S>=E&&S>=w?(R=l,I=f,z=m,Z=g,l>=0?(x=c,M=u,A=d,N=h,V=_,D=p,q=v,O=y):(x=u,M=c,A=h,N=d,V=p,D=_,q=y,O=v)):E>=w?(R=c,I=d,z=_,Z=v,c>=0?(x=u,M=l,A=h,N=f,V=p,D=m,q=y,O=g):(x=l,M=u,A=f,N=h,V=m,D=p,q=g,O=y)):(R=u,I=h,z=p,Z=y,u>=0?(x=l,M=c,A=f,N=d,V=m,D=_,q=g,O=v):(x=c,M=l,A=d,N=f,V=_,D=m,q=v,O=g)),R===0)return null;const Y=x/R,L=M/R,ee=1/R,le=A-Y*I,Pe=N-L*I,te=V-Y*z,me=D-L*z,Ae=q-Y*Z,be=O-L*Z,_e=Ae*me-be*te,Ce=le*be-Pe*Ae,$e=te*Pe-me*le;if(r){if(_e<0||Ce<0||$e<0)return null}else if((_e<0||Ce<0||$e<0)&&(_e>0||Ce>0||$e>0))return null;const Le=_e+Ce+$e;if(Le===0)return null;const ke=ee*(_e*I+Ce*z+$e*Z);return(Le>0?ke<0:ke>0)?null:this.at(ke/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yv extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Cg=new Ct,_s=new Op,sc=new sa,Pg=new W,oc=new W,ac=new W,lc=new W,Nf=new W,cc=new W,Lg=new W,uc=new W;class Ye extends vn{constructor(e=new Qn,t=new Yv){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Nf.fromBufferAttribute(f,e),o?cc.addScaledVector(Nf,u):cc.addScaledVector(Nf.sub(t),u))}t.add(cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(sc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(sc,Pg)===null||_s.origin.distanceToSquared(Pg)>(e.far-e.near)**2))&&(Cg.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Cg),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=o[p.materialIndex],v=Math.max(p.start,h.start),y=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=y;S<E;S+=3){const w=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=fc(this,g,e,n,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const v=a.getX(p),y=a.getX(p+1),S=a.getX(p+2);r=fc(this,o,e,n,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=o[p.materialIndex],v=Math.max(p.start,h.start),y=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=y;S<E;S+=3){const w=S,x=S+1,M=S+2;r=fc(this,g,e,n,c,u,f,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const v=p,y=p+1,S=p+2;r=fc(this,o,e,n,c,u,f,v,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function nT(i,e,t,n,r,s,o,a){let l;if(e.side===Zn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ws,a),l===null)return null;uc.copy(a),uc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(uc);return c<t.near||c>t.far?null:{distance:c,point:uc.clone(),object:i}}function fc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,oc),i.getVertexPosition(l,ac),i.getVertexPosition(c,lc);const u=nT(i,e,t,n,oc,ac,lc,Lg);if(u){const f=new W;Bi.getBarycoord(Lg,oc,ac,lc,f),r&&(u.uv=Bi.getInterpolatedAttribute(r,a,l,c,f,new Ie)),s&&(u.uv1=Bi.getInterpolatedAttribute(s,a,l,c,f,new Ie)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new W,materialIndex:0};Bi.getNormal(oc,ac,lc,d.normal),u.face=d,u.barycoord=f}return u}class $v extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=bn,u=bn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dg extends sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const po=new Ct,Ig=new Ct,hc=[],Ng=new Zs,iT=new Ct,xa=new Ye,va=new sa;class rT extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dg(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,iT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),Ng.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union(Ng)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),va.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,po),Ig.multiplyMatrices(n,po),xa.matrixWorld=Ig,xa.raycast(e,hc);for(let o=0,a=hc.length;o<a;o++){const l=hc[o];l.instanceId=s,l.object=this,t.push(l)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $v(new Float32Array(r*this.count),r,this.count,Ap,zi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new sa,sT=new Ie(.5,.5),dc=new W;class ml{constructor(e=new kr,t=new kr,n=new kr,r=new kr,s=new kr,o=new kr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],_=s[9],p=s[10],g=s[11],v=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-o,h-u,g-m,E-v).normalize(),r[1].setComponents(c+o,h+u,g+m,E+v).normalize(),r[2].setComponents(c+a,h+f,g+_,E+y).normalize(),r[3].setComponents(c-a,h-f,g-_,E-y).normalize(),n)r[4].setComponents(l,d,p,S).normalize(),r[5].setComponents(c-l,h-d,g-p,E-S).normalize();else if(r[4].setComponents(c-l,h-d,g-p,E-S).normalize(),t===ki)r[5].setComponents(c+l,h+d,g+p,E+S).normalize();else if(t===dl)r[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=sT.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Og=new Ct;class Up{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Og.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ml),n[r].setFromProjectionMatrix(Og,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ml),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Up().copy(this)}}class Fp extends Qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ug=new Ct,vd=new Op,pc=new sa,mc=new W;class Kv extends vn{constructor(e=new Qn,t=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,e.ray.intersectsSphere(pc)===!1)return;Ug.copy(r).invert(),vd.copy(e.ray).applyMatrix4(Ug);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,_=h;m<_;m++){const p=c.getX(m);mc.fromBufferAttribute(f,p),Fg(mc,p,l,r,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let m=d,_=h;m<_;m++)mc.fromBufferAttribute(f,m),Fg(mc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Fg(i,e,t,n,r,s,o){const a=vd.distanceSqToPoint(i);if(a<t){const l=new W;vd.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jv extends Rn{constructor(e=[],t=Wo,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zv extends Rn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qo extends Rn{constructor(e,t,n=lr,r,s,o,a=bn,l=bn,c,u=os,f=1){if(u!==os&&u!==$r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qv extends qo{constructor(e,t=lr,n=Wo,r,s,o=bn,a=bn,l,c=os){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jv extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class En extends Qn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2));function m(_,p,g,v,y,S,E,w,x,M,R){const A=S/x,N=E/M,I=S/2,V=E/2,D=w/2,z=x+1,q=M+1;let O=0,Z=0;const Y=new W;for(let L=0;L<q;L++){const ee=L*N-V;for(let le=0;le<z;le++){const Pe=le*A-I;Y[_]=Pe*v,Y[p]=ee*y,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[g]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(le/x),f.push(1-L/M),O+=1}}for(let L=0;L<M;L++)for(let ee=0;ee<x;ee++){const le=d+ee+z*L,Pe=d+ee+z*(L+1),te=d+(ee+1)+z*(L+1),me=d+(ee+1)+z*L;l.push(le,Pe,me),l.push(Pe,te,me),Z+=6}a.addGroup(h,Z,R),h+=Z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new En(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class br extends Qn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let m=0;const _=[],p=n/2;let g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(h,2));function v(){const S=new W,E=new W;let w=0;const x=(t-e)/n;for(let M=0;M<=s;M++){const R=[],A=M/s,N=A*(t-e)+e;for(let I=0;I<=r;I++){const V=I/r,D=V*l+a,z=Math.sin(D),q=Math.cos(D);E.x=N*z,E.y=-A*n+p,E.z=N*q,f.push(E.x,E.y,E.z),S.set(z,x,q).normalize(),d.push(S.x,S.y,S.z),h.push(V,1-A),R.push(m++)}_.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const A=_[R][M],N=_[R+1][M],I=_[R+1][M+1],V=_[R][M+1];(e>0||R!==0)&&(u.push(A,N,V),w+=3),(t>0||R!==s-1)&&(u.push(N,I,V),w+=3)}c.addGroup(g,w,0),g+=w}function y(S){const E=m,w=new Ie,x=new W;let M=0;const R=S===!0?e:t,A=S===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,p*A,0),d.push(0,A,0),h.push(.5,.5),m++;const N=m;for(let I=0;I<=r;I++){const D=I/r*l+a,z=Math.cos(D),q=Math.sin(D);x.x=R*q,x.y=p*A,x.z=R*z,f.push(x.x,x.y,x.z),d.push(0,A,0),w.x=z*.5+.5,w.y=q*.5*A+.5,h.push(w.x,w.y),m++}for(let I=0;I<r;I++){const V=E+I,D=N+I;S===!0?u.push(D,D+1,V):u.push(D+1,D,V),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bp extends br{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Bp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zp extends Qn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(s.slice(),3)),this.setAttribute("uv",new Kt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new W,S=new W,E=new W;for(let w=0;w<t.length;w+=3)h(t[w+0],y),h(t[w+1],S),h(t[w+2],E),l(y,S,E,v)}function l(v,y,S,E){const w=E+1,x=[];for(let M=0;M<=w;M++){x[M]=[];const R=v.clone().lerp(S,M/w),A=y.clone().lerp(S,M/w),N=w-M;for(let I=0;I<=N;I++)I===0&&M===w?x[M][I]=R:x[M][I]=R.clone().lerp(A,I/N)}for(let M=0;M<w;M++)for(let R=0;R<2*(w-M)-1;R++){const A=Math.floor(R/2);R%2===0?(d(x[M][A+1]),d(x[M+1][A]),d(x[M][A])):(d(x[M][A+1]),d(x[M+1][A+1]),d(x[M+1][A]))}}function c(v){const y=new W;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(v),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function u(){const v=new W;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const S=p(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(S,1-E)}m(),f()}function f(){for(let v=0;v<o.length;v+=6){const y=o[v+0],S=o[v+2],E=o[v+4],w=Math.max(y,S,E),x=Math.min(y,S,E);w>.9&&x<.1&&(y<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function h(v,y){const S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const v=new W,y=new W,S=new W,E=new W,w=new Ie,x=new Ie,M=new Ie;for(let R=0,A=0;R<s.length;R+=9,A+=6){v.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),S.set(s[R+6],s[R+7],s[R+8]),w.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),E.copy(v).add(y).add(S).divideScalar(3);const N=p(E);_(w,A+0,v,N),_(x,A+2,y,N),_(M,A+4,S,N)}}function _(v,y,S,E){E<0&&v.x===1&&(o[y]=v.x-1),S.x===0&&S.z===0&&(o[y]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zp(e.vertices,e.indices,e.radius,e.detail)}}class ur{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ie:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,r=[],s=[],o=[],a=new W,l=new Ct;for(let h=0;h<=e;h++){const m=h/e;r[h]=this.getTangentAt(m,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(mt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(mt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class kp extends ur{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ie){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class oT extends kp{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hp(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Bg=new W,zg=new W,Of=new Hp,Uf=new Hp,Ff=new Hp;class Hc extends ur{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(zg.subVectors(r[0],r[1]).add(r[0]),c=zg);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Bg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Bg),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Of.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,_,p),Uf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,_,p),Ff.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Of.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Uf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Ff.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Of.calc(l),Uf.calc(l),Ff.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kg(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function aT(i,e){const t=1-i;return t*t*e}function lT(i,e){return 2*(1-i)*i*e}function cT(i,e){return i*i*e}function qa(i,e,t,n){return aT(i,e)+lT(i,t)+cT(i,n)}function uT(i,e){const t=1-i;return t*t*t*e}function fT(i,e){const t=1-i;return 3*t*t*i*e}function hT(i,e){return 3*(1-i)*i*i*e}function dT(i,e){return i*i*i*e}function Ya(i,e,t,n,r){return uT(i,e)+fT(i,t)+hT(i,n)+dT(i,r)}class eS extends ur{constructor(e=new Ie,t=new Ie,n=new Ie,r=new Ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ie){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ya(e,r.x,s.x,o.x,a.x),Ya(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pT extends ur{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ya(e,r.x,s.x,o.x,a.x),Ya(e,r.y,s.y,o.y,a.y),Ya(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tS extends ur{constructor(e=new Ie,t=new Ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mT extends ur{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nS extends ur{constructor(e=new Ie,t=new Ie,n=new Ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ie){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iS extends ur{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y),qa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rS extends ur{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ie){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(kg(a,l.x,c.x,u.x,f.x),kg(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Ie().fromArray(r))}return this}}var pu=Object.freeze({__proto__:null,ArcCurve:oT,CatmullRomCurve3:Hc,CubicBezierCurve:eS,CubicBezierCurve3:pT,EllipseCurve:kp,LineCurve:tS,LineCurve3:mT,QuadraticBezierCurve:nS,QuadraticBezierCurve3:iS,SplineCurve:rS});class gT extends ur{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new pu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Hg extends gT{constructor(e){super(),this.type="Path",this.currentPoint=new Ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tS(this.currentPoint.clone(),new Ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new nS(this.currentPoint.clone(),new Ie(e,t),new Ie(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new eS(this.currentPoint.clone(),new Ie(e,t),new Ie(n,r),new Ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new rS(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new kp(e,t,n,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gc extends Hg{constructor(e){super(e),this.uuid=ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Hg().fromJSON(r))}return this}}function _T(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=sS(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=MT(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let d=t;d<r;d+=t){const h=i[d],m=i[d+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return gl(s,o,t,a,l,c,0),o}function sS(i,e,t,n,r){let s;if(r===IT(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Gg(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Gg(o/n|0,i[o],i[o+1],s);return s&&Yo(s,s.next)&&(xl(s),s=s.next),s}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(xl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gl(i,e,t,n,r,s,o){if(!i)return;!o&&s&&AT(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?vT(i,n,r,s):xT(i)){e.push(l.i,i.i,c.i),xl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=ST(qs(i),e),gl(i,e,t,n,r,s,2)):o===2&&yT(i,e,t,n,r,s):gl(qs(i),e,t,n,r,s,1);break}}}function xT(i){const e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Pa(r,a,s,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function vT(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Yt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),m=Math.min(u,f,d),_=Math.max(a,l,c),p=Math.max(u,f,d),g=Sd(h,m,e,t,n),v=Sd(_,p,e,t,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=g&&S&&S.z<=v;){if(y.x>=h&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&Pa(a,u,l,f,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Pa(a,u,l,f,c,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=h&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&Pa(a,u,l,f,c,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Pa(a,u,l,f,c,d,S.x,S.y)&&Yt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ST(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Yo(n,r)&&aS(n,t,t.next,r)&&_l(n,r)&&_l(r,n)&&(e.push(n.i,t.i,r.i),xl(t),xl(t.next),t=i=r),t=t.next}while(t!==i);return qs(t)}function yT(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PT(o,a)){let l=lS(o,a);o=qs(o,o.next),l=qs(l,l.next),gl(o,e,t,n,r,s,0),gl(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function MT(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=sS(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(CT(c))}r.sort(ET);for(let s=0;s<r.length;s++)t=wT(r[s],t);return t}function ET(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function wT(i,e){const t=bT(i,e);if(!t)return e;const n=lS(t,i);return qs(n,n.next),qs(t,t.next)}function bT(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Yo(i,t))return t;do{if(Yo(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&oS(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);_l(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&TT(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function TT(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function AT(i,e,t,n){let r=i;do r.z===0&&(r.z=Sd(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,RT(r)}function RT(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Sd(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function CT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function oS(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Pa(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&oS(i,e,t,n,r,s,o,a)}function PT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!LT(i,e)&&(_l(i,e)&&_l(e,i)&&DT(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Yo(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yo(i,e){return i.x===e.x&&i.y===e.y}function aS(i,e,t,n){const r=_c(Yt(i,e,t)),s=_c(Yt(i,e,n)),o=_c(Yt(t,n,i)),a=_c(Yt(t,n,e));return!!(r!==s&&o!==a||r===0&&gc(i,t,e)||s===0&&gc(i,n,e)||o===0&&gc(t,i,n)||a===0&&gc(t,e,n))}function gc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _c(i){return i>0?1:i<0?-1:0}function LT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&aS(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _l(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function DT(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lS(i,e){const t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Gg(i,e,t,n){const r=yd(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function IT(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class NT{static triangulate(e,t,n=2){return _T(e,t,n)}}class bo{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return bo.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Vg(e),Wg(n,e);let o=e.length;t.forEach(Vg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Wg(n,t[l]);const a=NT.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Vg(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class $a extends Qn{constructor(e=new Gc([new Ie(.5,.5),new Ie(-.5,.5),new Ie(-.5,-.5),new Ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Kt(r,3)),this.setAttribute("uv",new Kt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:OT;let y,S=!1,E,w,x,M;if(g){y=g.getSpacedPoints(u),S=!0,d=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,ne),w=new W,x=new W,M=new W}d||(p=0,h=0,m=0,_=0);const R=a.extractPoints(c);let A=R.shape;const N=R.holes;if(!bo.isClockWise(A)){A=A.reverse();for(let ne=0,pe=N.length;ne<pe;ne++){const he=N[ne];bo.isClockWise(he)&&(N[ne]=he.reverse())}}function V(ne){const he=10000000000000001e-36;let H=ne[0];for(let ye=1;ye<=ne.length;ye++){const We=ye%ne.length,Oe=ne[We],Fe=Oe.x-H.x,Xe=Oe.y-H.y,Ze=Fe*Fe+Xe*Xe,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(H.x),Math.abs(H.y)),et=he*B*B;if(Ze<=et){ne.splice(We,1),ye--;continue}H=Oe}}V(A),N.forEach(V);const D=N.length,z=A;for(let ne=0;ne<D;ne++){const pe=N[ne];A=A.concat(pe)}function q(ne,pe,he){return pe||yt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,he)}const O=A.length;function Z(ne,pe,he){let H,ye,We;const Oe=ne.x-pe.x,Fe=ne.y-pe.y,Xe=he.x-ne.x,Ze=he.y-ne.y,B=Oe*Oe+Fe*Fe,et=Oe*Ze-Fe*Xe;if(Math.abs(et)>Number.EPSILON){const Qe=Math.sqrt(B),Ke=Math.sqrt(Xe*Xe+Ze*Ze),Me=pe.x-Fe/Qe,at=pe.y+Oe/Qe,ze=he.x-Ze/Ke,Je=he.y+Xe/Ke,P=((ze-Me)*Ze-(Je-at)*Xe)/(Oe*Ze-Fe*Xe);H=Me+Oe*P-ne.x,ye=at+Fe*P-ne.y;const b=H*H+ye*ye;if(b<=2)return new Ie(H,ye);We=Math.sqrt(b/2)}else{let Qe=!1;Oe>Number.EPSILON?Xe>Number.EPSILON&&(Qe=!0):Oe<-Number.EPSILON?Xe<-Number.EPSILON&&(Qe=!0):Math.sign(Fe)===Math.sign(Ze)&&(Qe=!0),Qe?(H=-Fe,ye=Oe,We=Math.sqrt(B)):(H=Oe,ye=Fe,We=Math.sqrt(B/2))}return new Ie(H/We,ye/We)}const Y=[];for(let ne=0,pe=z.length,he=pe-1,H=ne+1;ne<pe;ne++,he++,H++)he===pe&&(he=0),H===pe&&(H=0),Y[ne]=Z(z[ne],z[he],z[H]);const L=[];let ee,le=Y.concat();for(let ne=0,pe=D;ne<pe;ne++){const he=N[ne];ee=[];for(let H=0,ye=he.length,We=ye-1,Oe=H+1;H<ye;H++,We++,Oe++)We===ye&&(We=0),Oe===ye&&(Oe=0),ee[H]=Z(he[H],he[We],he[Oe]);L.push(ee),le=le.concat(ee)}let Pe;if(p===0)Pe=bo.triangulateShape(z,N);else{const ne=[],pe=[];for(let he=0;he<p;he++){const H=he/p,ye=h*Math.cos(H*Math.PI/2),We=m*Math.sin(H*Math.PI/2)+_;for(let Oe=0,Fe=z.length;Oe<Fe;Oe++){const Xe=q(z[Oe],Y[Oe],We);Ce(Xe.x,Xe.y,-ye),H===0&&ne.push(Xe)}for(let Oe=0,Fe=D;Oe<Fe;Oe++){const Xe=N[Oe];ee=L[Oe];const Ze=[];for(let B=0,et=Xe.length;B<et;B++){const Qe=q(Xe[B],ee[B],We);Ce(Qe.x,Qe.y,-ye),H===0&&Ze.push(Qe)}H===0&&pe.push(Ze)}}Pe=bo.triangulateShape(ne,pe)}const te=Pe.length,me=m+_;for(let ne=0;ne<O;ne++){const pe=d?q(A[ne],le[ne],me):A[ne];S?(x.copy(E.normals[0]).multiplyScalar(pe.x),w.copy(E.binormals[0]).multiplyScalar(pe.y),M.copy(y[0]).add(x).add(w),Ce(M.x,M.y,M.z)):Ce(pe.x,pe.y,0)}for(let ne=1;ne<=u;ne++)for(let pe=0;pe<O;pe++){const he=d?q(A[pe],le[pe],me):A[pe];S?(x.copy(E.normals[ne]).multiplyScalar(he.x),w.copy(E.binormals[ne]).multiplyScalar(he.y),M.copy(y[ne]).add(x).add(w),Ce(M.x,M.y,M.z)):Ce(he.x,he.y,f/u*ne)}for(let ne=p-1;ne>=0;ne--){const pe=ne/p,he=h*Math.cos(pe*Math.PI/2),H=m*Math.sin(pe*Math.PI/2)+_;for(let ye=0,We=z.length;ye<We;ye++){const Oe=q(z[ye],Y[ye],H);Ce(Oe.x,Oe.y,f+he)}for(let ye=0,We=N.length;ye<We;ye++){const Oe=N[ye];ee=L[ye];for(let Fe=0,Xe=Oe.length;Fe<Xe;Fe++){const Ze=q(Oe[Fe],ee[Fe],H);S?Ce(Ze.x,Ze.y+y[u-1].y,y[u-1].x+he):Ce(Ze.x,Ze.y,f+he)}}}Ae(),be();function Ae(){const ne=r.length/3;if(d){let pe=0,he=O*pe;for(let H=0;H<te;H++){const ye=Pe[H];$e(ye[2]+he,ye[1]+he,ye[0]+he)}pe=u+p*2,he=O*pe;for(let H=0;H<te;H++){const ye=Pe[H];$e(ye[0]+he,ye[1]+he,ye[2]+he)}}else{for(let pe=0;pe<te;pe++){const he=Pe[pe];$e(he[2],he[1],he[0])}for(let pe=0;pe<te;pe++){const he=Pe[pe];$e(he[0]+O*u,he[1]+O*u,he[2]+O*u)}}n.addGroup(ne,r.length/3-ne,0)}function be(){const ne=r.length/3;let pe=0;_e(z,pe),pe+=z.length;for(let he=0,H=N.length;he<H;he++){const ye=N[he];_e(ye,pe),pe+=ye.length}n.addGroup(ne,r.length/3-ne,1)}function _e(ne,pe){let he=ne.length;for(;--he>=0;){const H=he;let ye=he-1;ye<0&&(ye=ne.length-1);for(let We=0,Oe=u+p*2;We<Oe;We++){const Fe=O*We,Xe=O*(We+1),Ze=pe+H+Fe,B=pe+ye+Fe,et=pe+ye+Xe,Qe=pe+H+Xe;Le(Ze,B,et,Qe)}}}function Ce(ne,pe,he){l.push(ne),l.push(pe),l.push(he)}function $e(ne,pe,he){ke(ne),ke(pe),ke(he);const H=r.length/3,ye=v.generateTopUV(n,r,H-3,H-2,H-1);Ne(ye[0]),Ne(ye[1]),Ne(ye[2])}function Le(ne,pe,he,H){ke(ne),ke(pe),ke(H),ke(pe),ke(he),ke(H);const ye=r.length/3,We=v.generateSideWallUV(n,r,ye-6,ye-3,ye-2,ye-1);Ne(We[0]),Ne(We[1]),Ne(We[3]),Ne(We[1]),Ne(We[2]),Ne(We[3])}function ke(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function Ne(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return UT(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pu[r.type]().fromJSON(r)),new $a(n,e.options)}}const OT={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Ie(s,o),new Ie(a,l),new Ie(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],m=e[r*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ie(o,1-l),new Ie(c,1-f),new Ie(d,1-m),new Ie(_,1-g)]:[new Ie(a,1-l),new Ie(u,1-f),new Ie(h,1-m),new Ie(p,1-g)]}};function UT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Iu extends zp{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Iu(e.radius,e.detail)}}class Tr extends Qn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const v=g*d-o;for(let y=0;y<c;y++){const S=y*f-s;m.push(S,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,S=v+c*(g+1),E=v+1+c*(g+1),w=v+1+c*g;h.push(y,S,w),h.push(S,E,w)}this.setIndex(h),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class xn extends Qn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],f=[],d=new W,h=new W,m=new W;for(let _=0;_<=n;_++){const p=o+_/n*a;for(let g=0;g<=r;g++){const v=g/r*s;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),m.subVectors(h,d).normalize(),u.push(m.x,m.y,m.z),f.push(g/r),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=r;p++){const g=(r+1)*_+p-1,v=(r+1)*(_-1)+p-1,y=(r+1)*(_-1)+p,S=(r+1)*_+p;l.push(g,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ka extends Qn{constructor(e=new iS(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,l=new W,c=new Ie;let u=new W;const f=[],d=[],h=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(h,2));function _(){for(let y=0;y<t;y++)p(y);p(s===!1?t:0),v(),g()}function p(y){u=e.getPointAt(y/t,u);const S=o.normals[y],E=o.binormals[y];for(let w=0;w<=r;w++){const x=w/r*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*S.x+M*E.x,l.y=R*S.y+M*E.y,l.z=R*S.z+M*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const E=(r+1)*(y-1)+(S-1),w=(r+1)*y+(S-1),x=(r+1)*y+S,M=(r+1)*(y-1)+S;m.push(E,w,M),m.push(w,x,M)}}function v(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)c.x=y/t,c.y=S/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ka(new pu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function $o(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Xg(r))r.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Xg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Wn(i){const e={};for(let t=0;t<i.length;t++){const n=$o(i[t]);for(const r in n)e[r]=n[r]}return e}function Xg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function FT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cS(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const BT={clone:$o,merge:Wn};var zT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ys extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zT,this.fragmentShader=kT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=FT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ie().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class HT extends Ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jt extends Qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class or extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return No('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){No('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class GT extends Qs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Ep,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class VT extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class WT extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Bf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qg(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class XT{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const qT=new XT;class Gp{constructor(e){this.manager=e!==void 0?e:qT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Gp.DEFAULT_MATERIAL_NAME="__DEFAULT";const mo=new WeakMap;class YT extends Gp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Bf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=mo.get(o);f===void 0&&(f=[],mo.set(o,f)),f.push({onLoad:t,onError:r})}return o}const a=pl("img");function l(){u(),t&&t(this);const f=mo.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}mo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Bf.remove(`image:${e}`);const d=mo.get(this)||[];for(let h=0;h<d.length;h++){const m=d[h];m.onError&&m.onError(f)}mo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bf.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Vp extends Gp{constructor(e){super(e)}load(e,t,n,r){const s=new Rn,o=new YT(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Wp extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const zf=new Ct,Yg=new W,$g=new W;class uS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Yg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yg),$g.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($g),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){zf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===dl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(zf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xc=new W,vc=new ra,qi=new W;class fS extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xc,vc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xc,vc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Br=new W,Kg=new Ie,Jg=new Ie;class $n extends fS{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(df*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xd*2*Math.atan(Math.tan(df*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Br.x,Br.y).multiplyScalar(-e/Br.z),Br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Br.x,Br.y).multiplyScalar(-e/Br.z)}getViewSize(e,t){return this.getViewBounds(e,Kg,Jg),t.subVectors(Jg,Kg)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(df*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class $T extends uS{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class jr extends Wp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new $T}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hS extends fS{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class KT extends uS{constructor(){super(new hS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nu extends Wp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new KT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Ou extends Wp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const go=-90,_o=1;class Md extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(go,_o,e,t);r.layers=this.layers,this.add(r);const s=new $n(go,_o,e,t);s.layers=this.layers,this.add(s);const o=new $n(go,_o,e,t);o.layers=this.layers,this.add(o);const a=new $n(go,_o,e,t);a.layers=this.layers,this.add(a);const l=new $n(go,_o,e,t);l.layers=this.layers,this.add(l);const c=new $n(go,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class JT extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Zg=new Ct;class dS{constructor(e,t,n=0,r=1/0){this.ray=new Op(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ip,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zg),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(Qg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ed(e[r],this,n,t);return n.sort(Qg),n}}function Qg(i,e){return i.distance-e.distance}function Ed(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ed(s[o],e,t,!0)}}const Qp=class Qp{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};Qp.prototype.isMatrix2=!0;let jg=Qp;function e0(i,e,t,n){const r=ZT(n);switch(t){case Fv:return i*e;case Ap:return i*e/r.components*r.byteLength;case Rp:return i*e/r.components*r.byteLength;case Xs:return i*e*2/r.components*r.byteLength;case Cp:return i*e*2/r.components*r.byteLength;case Bv:return i*e*3/r.components*r.byteLength;case tr:return i*e*4/r.components*r.byteLength;case Pp:return i*e*4/r.components*r.byteLength;case Fc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Xh:return Math.max(i,16)*Math.max(e,8)/4;case Gh:case Wh:return Math.max(i,8)*Math.max(e,8)/2;case qh:case Yh:case Kh:case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $h:case cu:case Zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ed:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case id:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case od:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ud:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hd:case dd:case pd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case md:case gd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uu:case _d:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ZT(i){switch(i){case _i:case Iv:return{byteLength:1,components:1};case hl:case Nv:case cr:return{byteLength:2,components:1};case bp:case Tp:return{byteLength:2,components:4};case lr:case wp:case zi:return{byteLength:4,components:1};case Ov:case Uv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mp}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pS(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function QT(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){const m=f[d],_=f[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){const _=f[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var jT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eA=`#ifdef USE_ALPHAHASH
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
#endif`,tA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sA=`#ifdef USE_AOMAP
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
#endif`,oA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aA=`#ifdef USE_BATCHING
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
#endif`,lA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hA=`#ifdef USE_IRIDESCENCE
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
#endif`,dA=`#ifdef USE_BUMPMAP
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
#endif`,pA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_A=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,SA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,MA=`#define PI 3.141592653589793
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
} // validated`,EA=`vec3 transformedNormal = objectNormal;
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
#endif`,wA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,RA="gl_FragColor = linearToOutputTexel( gl_FragColor );",CA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PA=`#ifdef USE_ENVMAP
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
#endif`,LA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,DA=`#ifdef USE_ENVMAP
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
#endif`,IA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NA=`#ifdef USE_ENVMAP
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
#endif`,OA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zA=`#ifdef USE_GRADIENTMAP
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
}`,kA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WA=`#ifdef USE_ENVMAP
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
#endif`,XA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$A=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KA=`PhysicalMaterial material;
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
#endif`,JA=`uniform sampler2D dfgLUT;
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
}`,ZA=`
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
#endif`,QA=`#if defined( RE_IndirectDiffuse )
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
#endif`,jA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lR=`#if defined( USE_POINTS_UV )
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
#endif`,cR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hR=`#if defined( USE_MORPHCOLORS )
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
#endif`,dR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pR=`#ifdef USE_MORPHTARGETS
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
#endif`,mR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_R=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yR=`#ifdef USE_NORMALMAP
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
#endif`,MR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ER=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,RR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,LR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FR=`float getShadowMask() {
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
}`,BR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zR=`#ifdef USE_SKINNING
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
#endif`,kR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HR=`#ifdef USE_SKINNING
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
#endif`,GR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qR=`#ifdef USE_TRANSMISSION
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
#endif`,YR=`#ifdef USE_TRANSMISSION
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
#endif`,$R=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const QR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jR=`uniform sampler2D t2D;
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
}`,eC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tC=`uniform float backgroundBlurriness;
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
}`,nC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rC=`#include <common>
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
}`,sC=`#if DEPTH_PACKING == 3200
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
}`,oC=`#define DISTANCE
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
}`,aC=`#define DISTANCE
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
}`,lC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uC=`uniform float scale;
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
}`,fC=`uniform vec3 diffuse;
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
}`,hC=`#include <common>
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
}`,dC=`uniform vec3 diffuse;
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
}`,pC=`#define LAMBERT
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
}`,mC=`#define LAMBERT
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
}`,gC=`#define MATCAP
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
}`,_C=`#define MATCAP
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
}`,xC=`#define NORMAL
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
}`,vC=`#define NORMAL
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
}`,SC=`#define PHONG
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
}`,yC=`#define PHONG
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
}`,MC=`#define STANDARD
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
}`,EC=`#define STANDARD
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
}`,wC=`#define TOON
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
}`,bC=`#define TOON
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
}`,TC=`uniform float size;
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
}`,AC=`uniform vec3 diffuse;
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
}`,RC=`#include <common>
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
}`,CC=`uniform vec3 color;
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
}`,PC=`uniform float rotation;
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
}`,LC=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:jT,alphahash_pars_fragment:eA,alphamap_fragment:tA,alphamap_pars_fragment:nA,alphatest_fragment:iA,alphatest_pars_fragment:rA,aomap_fragment:sA,aomap_pars_fragment:oA,batching_pars_vertex:aA,batching_vertex:lA,begin_vertex:cA,beginnormal_vertex:uA,bsdfs:fA,iridescence_fragment:hA,bumpmap_pars_fragment:dA,clipping_planes_fragment:pA,clipping_planes_pars_fragment:mA,clipping_planes_pars_vertex:gA,clipping_planes_vertex:_A,color_fragment:xA,color_pars_fragment:vA,color_pars_vertex:SA,color_vertex:yA,common:MA,defaultnormal_vertex:EA,displacementmap_pars_vertex:wA,displacementmap_vertex:bA,emissivemap_fragment:TA,emissivemap_pars_fragment:AA,colorspace_fragment:RA,colorspace_pars_fragment:CA,envmap_fragment:PA,envmap_common_pars_fragment:LA,envmap_pars_fragment:DA,envmap_pars_vertex:IA,envmap_physical_pars_fragment:WA,envmap_vertex:NA,fog_vertex:OA,fog_pars_vertex:UA,fog_fragment:FA,fog_pars_fragment:BA,gradientmap_pars_fragment:zA,lightmap_pars_fragment:kA,lights_lambert_fragment:HA,lights_lambert_pars_fragment:GA,lights_pars_begin:VA,lights_toon_fragment:XA,lights_toon_pars_fragment:qA,lights_phong_fragment:YA,lights_phong_pars_fragment:$A,lights_physical_fragment:KA,lights_physical_pars_fragment:JA,lights_fragment_begin:ZA,lights_fragment_maps:QA,lights_fragment_end:jA,lightprobes_pars_fragment:eR,logdepthbuf_fragment:tR,logdepthbuf_pars_fragment:nR,logdepthbuf_pars_vertex:iR,logdepthbuf_vertex:rR,map_fragment:sR,map_pars_fragment:oR,map_particle_fragment:aR,map_particle_pars_fragment:lR,metalnessmap_fragment:cR,metalnessmap_pars_fragment:uR,morphinstance_vertex:fR,morphcolor_vertex:hR,morphnormal_vertex:dR,morphtarget_pars_vertex:pR,morphtarget_vertex:mR,normal_fragment_begin:gR,normal_fragment_maps:_R,normal_pars_fragment:xR,normal_pars_vertex:vR,normal_vertex:SR,normalmap_pars_fragment:yR,clearcoat_normal_fragment_begin:MR,clearcoat_normal_fragment_maps:ER,clearcoat_pars_fragment:wR,iridescence_pars_fragment:bR,opaque_fragment:TR,packing:AR,premultiplied_alpha_fragment:RR,project_vertex:CR,dithering_fragment:PR,dithering_pars_fragment:LR,roughnessmap_fragment:DR,roughnessmap_pars_fragment:IR,shadowmap_pars_fragment:NR,shadowmap_pars_vertex:OR,shadowmap_vertex:UR,shadowmask_pars_fragment:FR,skinbase_vertex:BR,skinning_pars_vertex:zR,skinning_vertex:kR,skinnormal_vertex:HR,specularmap_fragment:GR,specularmap_pars_fragment:VR,tonemapping_fragment:WR,tonemapping_pars_fragment:XR,transmission_fragment:qR,transmission_pars_fragment:YR,uv_pars_fragment:$R,uv_pars_vertex:KR,uv_vertex:JR,worldpos_vertex:ZR,background_vert:QR,background_frag:jR,backgroundCube_vert:eC,backgroundCube_frag:tC,cube_vert:nC,cube_frag:iC,depth_vert:rC,depth_frag:sC,distance_vert:oC,distance_frag:aC,equirect_vert:lC,equirect_frag:cC,linedashed_vert:uC,linedashed_frag:fC,meshbasic_vert:hC,meshbasic_frag:dC,meshlambert_vert:pC,meshlambert_frag:mC,meshmatcap_vert:gC,meshmatcap_frag:_C,meshnormal_vert:xC,meshnormal_frag:vC,meshphong_vert:SC,meshphong_frag:yC,meshphysical_vert:MC,meshphysical_frag:EC,meshtoon_vert:wC,meshtoon_frag:bC,points_vert:TC,points_frag:AC,shadow_vert:RC,shadow_frag:CC,sprite_vert:PC,sprite_frag:LC},Be={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Wn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Wn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Wn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new it(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Wn([Be.points,Be.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Wn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Wn([Be.common,Be.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Wn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Wn([Be.sprite,Be.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Wn([Be.common,Be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Wn([Be.lights,Be.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Sc={r:0,b:0,g:0},DC=new Ct,mS=new st;mS.set(-1,0,0,0,1,0,0,0,1);function IC(i,e,t,n,r,s){const o=new it(0);let a=r===!0?0:1,l,c,u=null,f=0,d=null;function h(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(v){let y=!1;const S=h(v);S===null?p(o,a):S&&S.isColor&&(p(S,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){const S=h(y);S&&S.isCubeTexture?(c===void 0&&(c=new Ye(new En(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:$o(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(DC.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mS),c.material.toneMapped=_t.getTransfer(S.colorSpace)!==Rt,(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Ye(new Tr(2,2),new Ys({name:"BackgroundMaterial",uniforms:$o(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_t.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Sc,cS(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:_,dispose:g}}function NC(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(N,I,V,D,z){let q=!1;const O=f(N,D,V,I);s!==O&&(s=O,c(s.object)),q=h(N,D,V,z),q&&m(N,D,V,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(N,I,V,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function f(N,I,V,D){const z=D.wireframe===!0;let q=n[I.id];q===void 0&&(q={},n[I.id]=q);const O=N.isInstancedMesh===!0?N.id:0;let Z=q[O];Z===void 0&&(Z={},q[O]=Z);let Y=Z[V.id];Y===void 0&&(Y={},Z[V.id]=Y);let L=Y[z];return L===void 0&&(L=d(l()),Y[z]=L),L}function d(N){const I=[],V=[],D=[];for(let z=0;z<t;z++)I[z]=0,V[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:D,object:N,attributes:{},index:null}}function h(N,I,V,D){const z=s.attributes,q=I.attributes;let O=0;const Z=V.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const ee=z[Y];let le=q[Y];if(le===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),ee===void 0||ee.attribute!==le||le&&ee.data!==le.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function m(N,I,V,D){const z={},q=I.attributes;let O=0;const Z=V.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let ee=q[Y];ee===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor));const le={};le.attribute=ee,ee&&ee.data&&(le.data=ee.data),z[Y]=le,O++}s.attributes=z,s.attributesNum=O,s.index=D}function _(){const N=s.newAttributes;for(let I=0,V=N.length;I<V;I++)N[I]=0}function p(N){g(N,0)}function g(N,I){const V=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;V[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),z[N]!==I&&(i.vertexAttribDivisor(N,I),z[N]=I)}function v(){const N=s.newAttributes,I=s.enabledAttributes;for(let V=0,D=I.length;V<D;V++)I[V]!==N[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function y(N,I,V,D,z,q,O){O===!0?i.vertexAttribIPointer(N,I,V,z,q):i.vertexAttribPointer(N,I,V,D,z,q)}function S(N,I,V,D){_();const z=D.attributes,q=V.getAttributes(),O=I.defaultAttributeValues;for(const Z in q){const Y=q[Z];if(Y.location>=0){let L=z[Z];if(L===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(L=N.instanceColor)),L!==void 0){const ee=L.normalized,le=L.itemSize,Pe=e.get(L);if(Pe===void 0)continue;const te=Pe.buffer,me=Pe.type,Ae=Pe.bytesPerElement,be=me===i.INT||me===i.UNSIGNED_INT||L.gpuType===wp;if(L.isInterleavedBufferAttribute){const _e=L.data,Ce=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,$e=L.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Le=0;Le<Y.locationSize;Le++)g(Y.location+Le,_e.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Le=0;Le<Y.locationSize;Le++)p(Y.location+Le);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Le=0;Le<Y.locationSize;Le++)y(Y.location+Le,le/Y.locationSize,me,ee,Ce*Ae,($e+le/Y.locationSize*Le)*Ae,be)}else{if(L.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)g(Y.location+_e,L.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let _e=0;_e<Y.locationSize;_e++)p(Y.location+_e);i.bindBuffer(i.ARRAY_BUFFER,te);for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e,le/Y.locationSize,me,ee,le*Ae,le/Y.locationSize*_e*Ae,be)}}else if(O!==void 0){const ee=O[Z];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(Y.location,ee);break;case 3:i.vertexAttrib3fv(Y.location,ee);break;case 4:i.vertexAttrib4fv(Y.location,ee);break;default:i.vertexAttrib1fv(Y.location,ee)}}}}v()}function E(){R();for(const N in n){const I=n[N];for(const V in I){const D=I[V];for(const z in D){const q=D[z];for(const O in q)u(q[O].object),delete q[O];delete D[z]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const I=n[N.id];for(const V in I){const D=I[V];for(const z in D){const q=D[z];for(const O in q)u(q[O].object),delete q[O];delete D[z]}}delete n[N.id]}function x(N){for(const I in n){const V=n[I];for(const D in V){const z=V[D];if(z[N.id]===void 0)continue;const q=z[N.id];for(const O in q)u(q[O].object),delete q[O];delete z[N.id]}}}function M(N){for(const I in n){const V=n[I],D=N.isInstancedMesh===!0?N.id:0,z=V[D];if(z!==void 0){for(const q in z){const O=z[q];for(const Z in O)u(O[Z].object),delete O[Z];delete z[q]}delete V[D],Object.keys(V).length===0&&delete n[I]}}}function R(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function OC(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function UC(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==tr&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==zi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:w}}function FC(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new kr,a=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,y=v*4;let S=g.clippingState||null;l.value=S,S=u(m,d,y,h);for(let E=0;E!==y;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,m){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=h+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,S=h;y!==_;++y,S+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class Xp extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jv(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new En(5,5,5),s=new Ys({name:"CubemapFromEquirect",uniforms:$o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Io});s.uniforms.tEquirect.value=t;const o=new Ye(r,s),a=t.minFilter;return t.minFilter===Yr&&(t.minFilter=ii),new Md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const t0=256,BC=3,zC=20,gS=256,_S=16,kC=3,HC=new W,GC=new it;class vl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Md(1,10,null),this._boxMesh=new Ye(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=HC}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(GC));const p=new Md(n,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t0,N1(e))}_fromTexture(e,t){e.mapping===Wo||e.mapping===ul?this._setSize(e.image.length===0?t0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=n0(e,!1,!1),n=Math.log2(e)-BC;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=n0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wo||e.mapping===ul?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VC(),this._integrationMaterial=WC());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_S);for(let o=0;o<=n;o++){const a=vl.lodToRoughness(o,n);if(o>n-kC)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(gS*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=XC());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function n0(i,e,t){return new Xp(i,{minFilter:Yr,generateMipmaps:e,type:cr,colorSpace:hu,depthBuffer:t})}function Rl(i,e,t){return new Ys({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Zn,blending:Io,depthTest:!1,depthWrite:!1})}function VC(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gS}u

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
	`)}function WC(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_S}},`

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
	`)}function XC(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zC}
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
	`)}function i0(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function r0(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qC(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===cf||h===uf)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Xp(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===cf||h===uf,_=h===Wo||h===ul;if(m||_){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new vl(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new vl(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,h){return h===cf?d.mapping=Wo:h===uf&&(d.mapping=ul),d}function l(d){let h=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function YC(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&No("WebGLRenderer: "+n+" extension not supported."),r}}}function $C(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?qv:Xv,S=new y(Math.ceil(v/3)*6,1),E=S.array;if(_!==null){const x=_.array;g=_.version;for(let M=0,R=0;M<v;M+=3){const A=x[M+0],N=x[M+1],I=x[M+2];E[R++]=A,E[R++]=N,E[R++]=N,E[R++]=I,E[R++]=I,E[R++]=A}}else{g=p.version;for(let x=0,M=0;x<v;x+=3){const R=x+0,A=x+1,N=x+2;E[M++]=R,E[M++]=A,E[M++]=A,E[M++]=N,E[M++]=N,E[M++]=R}}S.version=g;const w=s.get(m);w&&e.remove(w),s.set(m,S)}function d(m){const _=s.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return s.get(m)}function h(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function KC(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,s,f*o,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,h);let _=0;for(let p=0;p<h;p++)_+=d[p];t.update(_,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function JC(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:yt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ZC(i,e,t){const n=new WeakMap,r=new qt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let A=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",A)};var h=A;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let E=a.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*w*4*f),M=new Vv(x,E,w,f);M.type=zi,M.needsUpdate=!0;const R=S*4;for(let N=0;N<f;N++){const I=g[N],V=v[N],D=y[N],z=E*w*4*N;for(let q=0;q<I.count;q++){const O=q*R;m===!0&&(r.fromBufferAttribute(I,q),x[z+O+0]=r.x,x[z+O+1]=r.y,x[z+O+2]=r.z,x[z+O+3]=0),_===!0&&(r.fromBufferAttribute(V,q),x[z+O+4]=r.x,x[z+O+5]=r.y,x[z+O+6]=r.z,x[z+O+7]=0),p===!0&&(r.fromBufferAttribute(D,q),x[z+O+8]=r.x,x[z+O+9]=r.y,x[z+O+10]=r.z,x[z+O+11]=D.itemSize===4?r.w:1)}}d={count:f,texture:M,size:new Ie(E,w)},n.set(a,d),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function QC(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const jC={[Tv]:"LINEAR_TONE_MAPPING",[Av]:"REINHARD_TONE_MAPPING",[Rv]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Pv]:"AGX_TONE_MAPPING",[Lv]:"NEUTRAL_TONE_MAPPING",[Cv]:"CUSTOM_TONE_MAPPING"};function eP(i,e,t,n,r,s){const o=new rr(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Qn;u.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kt([0,2,0,0,2,0],2));const f=new HT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ye(u,f),h=new hS(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,v=null,y=[],S=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<y.length;x++){const M=y[x];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const w=o.width,x=o.height;y.length>0&&a===null&&(a=new rr(w,x,{type:cr,depthBuffer:!1,stencilBuffer:!1}),l=new rr(w,x,{type:cr,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new qo(w,x),s===!0&&(c.format=$r,c.type=Xo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){const A=y[R];A.setSize&&A.setSize(w,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,w){if(p||E.toneMapping===Er&&y.length===0)return!1;if(v=w,w!==null){const x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=Er,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=g,p=!0;let x=o,M=a;for(let R=0;R<y.length;R++){const A=y[R];A.enabled!==!1&&(A.render(E,M,x,w),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,f.defines={},_t.getTransfer(m)===Rt&&(f.defines.SRGB_TRANSFER="");const R=jC[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(d,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const xS=new Rn,vS=new qo(1,1),SS=new Qv(1),yS=new Vv,MS=new G1,ES=new Jv,s0=[],o0=[],a0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function oa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=s0[r];if(s===void 0&&(s=new Float32Array(r),s0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uu(i,e){let t=o0[e];t===void 0&&(t=new Int32Array(e),o0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function iP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function rP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function sP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;c0.set(n),i.uniformMatrix2fv(this.addr,!1,c0),dn(t,n)}}function oP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;l0.set(n),i.uniformMatrix3fv(this.addr,!1,l0),dn(t,n)}}function aP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;a0.set(n),i.uniformMatrix4fv(this.addr,!1,a0),dn(t,n)}}function lP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function uP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function fP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function hP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function pP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function mP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function Fu(i){return i.version===0&&(i.compareFunction=Hv,i.needsUpdate=!0),i}function gP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Fu(vS):s=xS,t.setTexture2D(e||s,r)}function _P(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||MS,r)}function xP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Fu(SS):s=ES,t.setTextureCube(e||s,r)}function vP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yS,r)}function SP(i){switch(i){case 5126:return tP;case 35664:return nP;case 35665:return iP;case 35666:return rP;case 35674:return sP;case 35675:return oP;case 35676:return aP;case 5124:case 35670:return lP;case 35667:case 35671:return cP;case 35668:case 35672:return uP;case 35669:case 35673:return fP;case 5125:return hP;case 36294:return dP;case 36295:return pP;case 36296:return mP;case 35678:case 36198:case 36298:case 36306:case 35682:return gP;case 35679:case 36299:case 36307:return _P;case 35680:case 36300:case 36308:case 36293:return xP;case 36289:case 36303:case 36311:case 36292:return vP}}function yP(i,e){i.uniform1fv(this.addr,e)}function MP(i,e){const t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function EP(i,e){const t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function wP(i,e){const t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function bP(i,e){const t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function TP(i,e){const t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function AP(i,e){const t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function RP(i,e){i.uniform1iv(this.addr,e)}function CP(i,e){i.uniform2iv(this.addr,e)}function PP(i,e){i.uniform3iv(this.addr,e)}function LP(i,e){i.uniform4iv(this.addr,e)}function DP(i,e){i.uniform1uiv(this.addr,e)}function IP(i,e){i.uniform2uiv(this.addr,e)}function NP(i,e){i.uniform3uiv(this.addr,e)}function OP(i,e){i.uniform4uiv(this.addr,e)}function UP(i,e,t){const n=this.cache,r=e.length,s=Uu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fu(vS):o=xS;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function FP(i,e,t){const n=this.cache,r=e.length,s=Uu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||MS,s[o])}function BP(i,e,t){const n=this.cache,r=e.length,s=Uu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fu(SS):o=ES;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function zP(i,e,t){const n=this.cache,r=e.length,s=Uu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yS,s[o])}function kP(i){switch(i){case 5126:return yP;case 35664:return MP;case 35665:return EP;case 35666:return wP;case 35674:return bP;case 35675:return TP;case 35676:return AP;case 5124:case 35670:return RP;case 35667:case 35671:return CP;case 35668:case 35672:return PP;case 35669:case 35673:return LP;case 5125:return DP;case 36294:return IP;case 36295:return NP;case 36296:return OP;case 35678:case 36198:case 36298:case 36306:case 35682:return UP;case 35679:case 36299:case 36307:return FP;case 35680:case 36300:case 36308:case 36293:return BP;case 36289:case 36303:case 36311:case 36292:return zP}}class HP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=SP(t.type)}}class GP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kP(t.type)}}class VP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const kf=/(\w+)(\])?(\[|\.)?/g;function u0(i,e){i.seq.push(e),i.map[e.id]=e}function WP(i,e,t){const n=i.name,r=n.length;for(kf.lastIndex=0;;){const s=kf.exec(n),o=kf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){u0(t,c===void 0?new HP(a,i,e):new GP(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new VP(a),u0(t,f)),t=f}}}class Vc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);WP(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function f0(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const XP=37297;let qP=0;function YP(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const h0=new st;function $P(i){_t._getMatrix(h0,_t.workingColorSpace,i);const e=`mat3( ${h0.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case du:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function d0(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+YP(i.getShaderSource(e),a)}else return s}function KP(i,e){const t=$P(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const JP={[Tv]:"Linear",[Av]:"Reinhard",[Rv]:"Cineon",[Tl]:"ACESFilmic",[Pv]:"AgX",[Lv]:"Neutral",[Cv]:"Custom"};function ZP(i,e){const t=JP[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yc=new W;function QP(){_t.getLuminanceCoefficients(yc);const i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jP(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function e2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function La(i){return i!==""}function p0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function m0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const n2=/^[ \t]*#include +<([\w\d./]+)>/gm;function wd(i){return i.replace(n2,i2)}function i2(i,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wd(t)}const r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(i){return i.replace(r2,s2)}function s2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const o2={[Uc]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function a2(i){return o2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const l2={[ul]:"ENVMAP_MODE_REFRACTION"};function c2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":l2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const u2={[Ep]:"ENVMAP_BLENDING_MULTIPLY",[_1]:"ENVMAP_BLENDING_MIX",[x1]:"ENVMAP_BLENDING_ADD"};function f2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u2[i.combine]||"ENVMAP_BLENDING_NONE"}function h2(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=a2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=c2(t),f=f2(t),d=jP(t),h=e2(s),m=r.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(La).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(La).join(`
`),p.length>0&&(p+=`
`)):(_=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?ft.tonemapping_pars_fragment:"",t.toneMapping!==Er?ZP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,KP("linearToOutputTexel",t.outputColorSpace),QP(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=wd(o),o=p0(o,t),o=m0(o,t),a=wd(a),a=p0(a,t),a=m0(a,t),o=g0(o),a=g0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===mg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+_+o,y=g+p+a,S=f0(r,r.VERTEX_SHADER,v),E=f0(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(S)||"",V=r.getShaderInfoLog(E)||"",D=N.trim(),z=I.trim(),q=V.trim();let O=!0,Z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const Y=d0(r,S,"vertex"),L=d0(r,E,"fragment");yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Y+`
`+L)}else D!==""?rt("WebGLProgram: Program Info Log:",D):(z===""||q==="")&&(Z=!1);Z&&(A.diagnostics={runnable:O,programLog:D,vertexShader:{log:z,prefix:_},fragmentShader:{log:q,prefix:p}})}r.deleteShader(S),r.deleteShader(E),x=new Vc(r,m),M=t2(r,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,XP)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qP++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let d2=0;class p2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new m2(e),t.set(e,n)),n}}class m2{constructor(e){this.id=d2++,this.code=e,this.usedTimes=0}}function g2(i){return i===Xs||i===cu||i===uu}function _2(i,e,t,n,r,s){const o=new Ip,a=new p2,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,R,A,N,I){const V=A.fog,D=N.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||z,q),Z=d[x.type];let Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ee=L!==void 0?L.length:0;let le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let Pe,te,me,Ae;if(Z){const j=Zi[Z];Pe=j.vertexShader,te=j.fragmentShader}else{Pe=x.vertexShader,te=x.fragmentShader;const j=a.getVertexShaderStage(x),Re=a.getFragmentShaderStage(x);a.update(x,j,Re),me=j.id,Ae=Re.id}const be=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,Le=!!x.map,ke=!!x.matcap,Ne=!!O,ne=Ne&&O.isPMREMTexture===!0,pe=!!x.aoMap,he=!!x.lightMap,H=!!x.bumpMap&&x.wireframe===!1,ye=!!x.normalMap,We=!!x.displacementMap,Oe=!!x.emissiveMap,Fe=!!x.metalnessMap,Xe=!!x.roughnessMap,Ze=x.anisotropy>0,B=x.clearcoat>0,et=x.diffuseRoughness>0,Qe=x.dispersion>0,Ke=x.retroreflectivity>0,Me=x.iridescence>0,at=x.sheen>0,ze=x.transmission>0,Je=Ze&&!!x.anisotropyMap,P=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,J=B&&!!x.clearcoatRoughnessMap,ge=et&&!!x.diffuseRoughnessMap,ie=Me&&!!x.iridescenceMap,ve=Me&&!!x.iridescenceThicknessMap,Ee=at&&!!x.sheenColorMap,Q=at&&!!x.sheenRoughnessMap,re=!!x.specularMap,Se=!!x.specularColorMap,U=!!x.specularIntensityMap,X=ze&&!!x.transmissionMap,K=ze&&!!x.thicknessMap,ue=!!x.gradientMap,ce=!!x.alphaMap,de=x.alphaTest>0,fe=!!x.alphaHash,xe=!!x.extensions;let se=Er;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(se=i.toneMapping);const G=ne?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,oe={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:te,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:ke,envMap:Ne,envMapMode:Ne&&O.mapping,envMapPMREM:ne,envMapMaxLod:ne?G.length-1:null,envMapSize:ne?G[0].width:null,aoMap:pe,lightMap:he,bumpMap:H,normalMap:ye,displacementMap:We,emissiveMap:Oe,normalMapObjectSpace:ye&&x.normalMapType===y1,normalMapTangentSpace:ye&&x.normalMapType===fu,packedNormalMap:ye&&x.normalMapType===fu&&g2(x.normalMap.format),metalnessMap:Fe,roughnessMap:Xe,anisotropy:Ze,anisotropyMap:Je,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:et,diffuseRoughnessMap:ge,dispersion:Qe,retroreflection:Ke,iridescence:Me,iridescenceMap:ie,iridescenceThicknessMap:ve,sheen:at,sheenColorMap:Ee,sheenRoughnessMap:Q,specularMap:re,specularColorMap:Se,specularIntensityMap:U,transmission:ze,transmissionMap:X,thicknessMap:K,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Xa&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:de,alphaHash:fe,combine:x.combine,mapUv:Le&&h(x.map.channel),aoMapUv:pe&&h(x.aoMap.channel),lightMapUv:he&&h(x.lightMap.channel),bumpMapUv:H&&h(x.bumpMap.channel),normalMapUv:ye&&h(x.normalMap.channel),displacementMapUv:We&&h(x.displacementMap.channel),emissiveMapUv:Oe&&h(x.emissiveMap.channel),metalnessMapUv:Fe&&h(x.metalnessMap.channel),roughnessMapUv:Xe&&h(x.roughnessMap.channel),anisotropyMapUv:Je&&h(x.anisotropyMap.channel),clearcoatMapUv:P&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(x.sheenRoughnessMap.channel),specularMapUv:re&&h(x.specularMap.channel),specularColorMapUv:Se&&h(x.specularColorMap.channel),specularIntensityMapUv:U&&h(x.specularIntensityMap.channel),transmissionMapUv:X&&h(x.transmissionMap.channel),thicknessMapUv:K&&h(x.thicknessMap.channel),alphaMapUv:ce&&h(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ye||Ze),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Le||ce),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(j=>j.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fi,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const M=d[x.type];let R;if(M){const A=Zi[M];R=BT.clone(A.uniforms)}else R=x.uniforms;return R}function y(x,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new h2(i,M,x,r),c.push(R),u.set(M,R)),R}function S(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function x2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function v2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function x0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function v0(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,_,p,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=m,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=p,v.group=g),e++,v}function l(d,h,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);const y=a(d,h,m,_,p,g);m.transmission>0?n.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(d,h,m,_,p,g){const v=a(d,h,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||v2),n.length>1&&n.sort(h||x0),r.length>1&&r.sort(h||x0)}function f(){for(let d=e,h=i.length;d<h;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function S2(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new v0,i.set(n,[o])):r>=s.length?(o=new v0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function y2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new it};break;case"SpotLight":t={position:new W,direction:new W,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function M2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let E2=0;function w2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function b2(i){const e=new y2,t=M2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const r=new W,s=new Ct,o=new Ct;function a(c){let u=0,f=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let h=0,m=0,_=0,p=0,g=0,v=0,y=0,S=0,E=0,w=0,x=0,M=0,R=0,A=0;c.sort(w2);for(let I=0,V=c.length;I<V;I++){const D=c[I],z=D.color,q=D.intensity,O=D.distance;let Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=z.r*q,f+=z.g*q,d+=z.b*q;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],q);A++}else if(D.isSunLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,ee=t.get(D);ee.shadowIntensity=L.intensity,ee.shadowBias=L.bias,ee.shadowNormalBias=L.normalBias,ee.shadowRadius=L.radius,ee.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=Z;const le=L.getViewportCount();for(let Pe=0;Pe<le;Pe++)n.sunShadowMatrix[_+Pe]=L.getMatrix(Pe),n.sunShadowCascade[_+Pe]=L._cascadeData[Pe];_+=le,m++}n.sun[h]=Y,h++}else if(D.isDirectionalLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,ee=t.get(D);ee.shadowIntensity=L.intensity,ee.shadowBias=L.bias,ee.shadowNormalBias=L.normalBias,ee.shadowRadius=L.radius,ee.shadowMapSize=L.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=Y,p++}else if(D.isSpotLight){const Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(z).multiplyScalar(q),Y.distance=O,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[v]=Y;const L=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,L.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=L.matrix,D.castShadow){const ee=t.get(D);ee.shadowIntensity=L.intensity,ee.shadowBias=L.bias,ee.shadowNormalBias=L.normalBias,ee.shadowRadius=L.radius,ee.shadowMapSize=L.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=Z,x++}v++}else if(D.isRectAreaLight){const Y=e.get(D);Y.color.copy(z).multiplyScalar(q),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=Y,y++}else if(D.isPointLight){const Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){const L=D.shadow,ee=t.get(D);ee.shadowIntensity=L.intensity,ee.shadowBias=L.bias,ee.shadowNormalBias=L.normalBias,ee.shadowRadius=L.radius,ee.shadowMapSize=L.mapSize,ee.shadowCameraNear=L.camera.near,ee.shadowCameraFar=L.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=Y,g++}else if(D.isHemisphereLight){const Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(q),Y.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[S]=Y,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const N=n.hash;(N.sunLength!==h||N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==y||N.hemiLength!==S||N.numSunShadows!==m||N.numDirectionalShadows!==E||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,N.sunLength=h,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=y,N.hemiLength=S,N.numSunShadows=m,N.numDirectionalShadows=E,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=A,n.version=E2++)}function l(c,u){let f=0,d=0,h=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const S=c[v];if(S.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),f++}else if(S.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function S0(i){const e=new b2(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T2(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new S0(i),e.set(r,[a])):s>=o.length?(a=new S0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`,C2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],P2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],y0=new Ct,Sa=new W,Hf=new W;function L2(i,e,t){let n=new ml;const r=new Ie,s=new Ie,o=new qt,a=new VT,l=new WT,c={},u=t.maxTextureSize,f={[Ws]:Zn,[Zn]:Ws,[Fi]:Fi},d=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new Qn;m.setAttribute("position",new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ye(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let g=this.type;this.render=function(w,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Qb&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uc);const R=i.getRenderTarget(),A=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Io),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=g!==this.type;V&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(z=>z.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,z=w.length;D<z;D++){const q=w[D],O=q.shadow;if(O===void 0){rt("WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const Z=O.getFrameExtents();r.multiply(Z),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y));const Y=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=Y,O.map===null||V===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ca){if(q.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new rr(r.x,r.y,{format:Xs,type:cr,minFilter:ii,magFilter:ii,generateMipmaps:!1}),O.map.texture.name=q.name+".shadowMap",O.map.depthTexture=new qo(r.x,r.y,zi),O.map.depthTexture.name=q.name+".shadowMapDepth",O.map.depthTexture.format=os,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bn,O.map.depthTexture.magFilter=bn}else q.isPointLight?(O.map=new Xp(r.x),O.map.depthTexture=new Qv(r.x,lr)):(O.map=new rr(r.x,r.y),O.map.depthTexture=new qo(r.x,r.y,lr)),O.map.depthTexture.name=q.name+".shadowMap",O.map.depthTexture.format=os,this.type===Uc?(O.map.depthTexture.compareFunction=Y?kv:zv,O.map.depthTexture.minFilter=ii,O.map.depthTexture.magFilter=ii):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=bn,O.map.depthTexture.magFilter=bn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const L=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();q.isPointLight!==!0&&O.updateMatrices(q,M);const ee=O.camera.layers.mask&4294967294?O.camera.layers:M.layers;for(let le=0;le<L;le++){const Pe=O.getCamera(le);if(q.isPointLight){const te=O.camera,me=O.matrix,Ae=q.distance||te.far;Ae!==te.far&&(te.far=Ae,te.updateProjectionMatrix()),Sa.setFromMatrixPosition(q.matrixWorld),te.position.copy(Sa),Hf.copy(te.position),Hf.add(C2[le]),te.up.copy(P2[le]),te.lookAt(Hf),te.updateMatrixWorld(),me.makeTranslation(-Sa.x,-Sa.y,-Sa.z),y0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),O._frustum.setFromProjectionMatrix(y0,te.coordinateSystem,te.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,le),i.clear();else{le===0&&(i.setRenderTarget(O.map),i.clear());const te=O.getViewport(le);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),I.viewport(o)}n=O.getFrustum(le),S(x,M,Pe,q,ee,this.type)}O.isPointLightShadow!==!0&&this.type===Ca&&v(O,M),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,A,N)};function v(w,x){const M=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new rr(r.x,r.y,{format:Xs,type:cr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,d,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,h,_,null)}function y(w,x,M,R){let A=null;const N=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=A.uuid,V=x.uuid;let D=c[I];D===void 0&&(D={},c[I]=D);let z=D[V];z===void 0&&(z=A.clone(),D[V]=z,x.addEventListener("dispose",E)),A=z}if(A.visible=x.visible,A.wireframe=x.wireframe,R===Ca?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const I=i.properties.get(A);I.light=M}return A}function S(w,x,M,R,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Ca)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const D=e.update(w),z=w.material;if(Array.isArray(z)){const q=D.groups;for(let O=0,Z=q.length;O<Z;O++){const Y=q[O],L=z[Y.materialIndex];if(L&&L.visible){const ee=y(w,L,R,N);w.onBeforeShadow(i,w,x,M,D,ee,Y),i.renderBufferDirect(M,null,D,ee,w,Y),w.onAfterShadow(i,w,x,M,D,ee,Y)}}}else if(z.visible){const q=y(w,z,R,N);w.onBeforeShadow(i,w,x,M,D,q,null),i.renderBufferDirect(M,null,D,q,w,null),w.onAfterShadow(i,w,x,M,D,q,null)}}const V=w.children;for(let D=0,z=V.length;D<z;D++)S(V[D],x,M,R,A,N)}function E(w){w.target.removeEventListener("dispose",E);for(const M in c){const R=c[M],A=w.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function D2(i,e){function t(){let U=!1;const X=new qt;let K=null;const ue=new qt(0,0,0,0);return{setMask:function(ce){K!==ce&&!U&&(i.colorMask(ce,ce,ce,ce),K=ce)},setLocked:function(ce){U=ce},setClear:function(ce,de,fe,xe,se){se===!0&&(ce*=xe,de*=xe,fe*=xe),X.set(ce,de,fe,xe),ue.equals(X)===!1&&(i.clearColor(ce,de,fe,xe),ue.copy(X))},reset:function(){U=!1,K=null,ue.set(-1,0,0,0)}}}function n(){let U=!1,X=!1,K=null,ue=null,ce=null;return{setReversed:function(de){if(X!==de){const fe=e.get("EXT_clip_control");de?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),X=de;const xe=ce;ce=null,this.setClear(xe)}},getReversed:function(){return X},setTest:function(de){de?_e(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(de){K!==de&&!U&&(i.depthMask(de),K=de)},setFunc:function(de){if(X&&(de=D1[de]),ue!==de){switch(de){case Nh:i.depthFunc(i.NEVER);break;case Oh:i.depthFunc(i.ALWAYS);break;case Uh:i.depthFunc(i.LESS);break;case cl:i.depthFunc(i.LEQUAL);break;case Fh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case zh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=de}},setLocked:function(de){U=de},setClear:function(de){ce!==de&&(ce=de,X&&(de=1-de),i.clearDepth(de))},reset:function(){U=!1,K=null,ue=null,ce=null,X=!1}}}function r(){let U=!1,X=null,K=null,ue=null,ce=null,de=null,fe=null,xe=null,se=null;return{setTest:function(G){U||(G?_e(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(G){X!==G&&!U&&(i.stencilMask(G),X=G)},setFunc:function(G,oe,j){(K!==G||ue!==oe||ce!==j)&&(i.stencilFunc(G,oe,j),K=G,ue=oe,ce=j)},setOp:function(G,oe,j){(de!==G||fe!==oe||xe!==j)&&(i.stencilOp(G,oe,j),de=G,fe=oe,xe=j)},setLocked:function(G){U=G},setClear:function(G){se!==G&&(i.clearStencil(G),se=G)},reset:function(){U=!1,X=null,K=null,ue=null,ce=null,de=null,fe=null,xe=null,se=null}}}const s=new t,o=new n,a=new r;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,S=null,E=null,w=null,x=null,M=new it(0,0,0),R=0,A=!1,N=null,I=null,V=null,D=null,z=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),O=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),O=Z>=2);let L=null,ee={};const le=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),te=new qt().fromArray(le),me=new qt().fromArray(Pe);function Ae(U,X,K,ue){const ce=new Uint8Array(4),de=i.createTexture();i.bindTexture(U,de),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<K;fe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(X+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return de}const be={};be[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(cl),H(!1),ye(hg),_e(i.CULL_FACE),pe(Io);function _e(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ce(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function $e(U,X){return d[U]!==X?(i.bindFramebuffer(U,X),d[U]=X,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=X),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Le(U,X){let K=m,ue=!1;if(U){K=h.get(X),K===void 0&&(K=[],h.set(X,K));const ce=U.textures;if(K.length!==ce.length||K[0]!==i.COLOR_ATTACHMENT0){for(let de=0,fe=ce.length;de<fe;de++)K[de]=i.COLOR_ATTACHMENT0+de;K.length=ce.length,ue=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ue=!0);ue&&i.drawBuffers(K)}function ke(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const Ne={[yo]:i.FUNC_ADD,[e1]:i.FUNC_SUBTRACT,[t1]:i.FUNC_REVERSE_SUBTRACT};Ne[n1]=i.MIN,Ne[i1]=i.MAX;const ne={[r1]:i.ZERO,[s1]:i.ONE,[o1]:i.SRC_COLOR,[wv]:i.SRC_ALPHA,[h1]:i.SRC_ALPHA_SATURATE,[u1]:i.DST_COLOR,[l1]:i.DST_ALPHA,[a1]:i.ONE_MINUS_SRC_COLOR,[bv]:i.ONE_MINUS_SRC_ALPHA,[f1]:i.ONE_MINUS_DST_COLOR,[c1]:i.ONE_MINUS_DST_ALPHA,[d1]:i.CONSTANT_COLOR,[p1]:i.ONE_MINUS_CONSTANT_COLOR,[m1]:i.CONSTANT_ALPHA,[g1]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,X,K,ue,ce,de,fe,xe,se,G){if(U===Io){p===!0&&(Ce(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),U!==jb){if(U!==g||G!==A){if((v!==yo||E!==yo)&&(i.blendEquation(i.FUNC_ADD),v=yo,E=yo),G)switch(U){case Xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFunc(i.ONE,i.ONE);break;case dg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pg:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",U);break}else switch(U){case Xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ih:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dg:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pg:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",U);break}y=null,S=null,w=null,x=null,M.set(0,0,0),R=0,g=U,A=G}return}ce=ce||X,de=de||K,fe=fe||ue,(X!==v||ce!==E)&&(i.blendEquationSeparate(Ne[X],Ne[ce]),v=X,E=ce),(K!==y||ue!==S||de!==w||fe!==x)&&(i.blendFuncSeparate(ne[K],ne[ue],ne[de],ne[fe]),y=K,S=ue,w=de,x=fe),(xe.equals(M)===!1||se!==R)&&(i.blendColor(xe.r,xe.g,xe.b,se),M.copy(xe),R=se),g=U,A=!1}function he(U,X){U.side===Fi?Ce(i.CULL_FACE):_e(i.CULL_FACE);let K=U.side===Zn;X&&(K=!K),H(K),U.blending===Xa&&U.transparent===!1?pe(Io):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const ue=U.stencilWrite;a.setTest(ue),ue&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function ye(U){U!==Jb?(_e(i.CULL_FACE),U!==I&&(U===hg?i.cullFace(i.BACK):U===Zb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),I=U}function We(U){U!==V&&(O&&i.lineWidth(U),V=U)}function Oe(U,X,K){U?(_e(i.POLYGON_OFFSET_FILL),(D!==X||z!==K)&&(D=X,z=K,o.getReversed()&&(X=-X,K=-K),i.polygonOffset(X,K))):Ce(i.POLYGON_OFFSET_FILL)}function Fe(U){U?_e(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Xe(U){U===void 0&&(U=i.TEXTURE0+q-1),L!==U&&(i.activeTexture(U),L=U)}function Ze(U,X,K){K===void 0&&(L===null?K=i.TEXTURE0+q-1:K=L);let ue=ee[K];ue===void 0&&(ue={type:void 0,texture:void 0},ee[K]=ue),(ue.type!==U||ue.texture!==X)&&(L!==K&&(i.activeTexture(K),L=K),i.bindTexture(U,X||be[U]),ue.type=U,ue.texture=X)}function B(){const U=ee[L];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(U){yt("WebGLState:",U)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(U){yt("WebGLState:",U)}}function Ke(){try{i.texSubImage2D(...arguments)}catch(U){yt("WebGLState:",U)}}function Me(){try{i.texSubImage3D(...arguments)}catch(U){yt("WebGLState:",U)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(U){yt("WebGLState:",U)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(U){yt("WebGLState:",U)}}function Je(){try{i.texStorage2D(...arguments)}catch(U){yt("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){yt("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){yt("WebGLState:",U)}}function J(){try{i.texImage3D(...arguments)}catch(U){yt("WebGLState:",U)}}function ge(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function ie(U,X){f[U]!==X&&(i.pixelStorei(U,X),f[U]=X)}function ve(U){te.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function Ee(U){me.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function Q(U,X){let K=c.get(X);K===void 0&&(K=new WeakMap,c.set(X,K));let ue=K.get(U);ue===void 0&&(ue=i.getUniformBlockIndex(X,U.name),i.uniformBlockBinding(X,ue,ue),K.set(U,ue))}function re(U,X,K){const ce=c.get(X).get(U);l[ce]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,K),l[ce]=K)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},L=null,ee={},d={},l={},h=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,S=null,E=null,w=null,x=null,M=new it(0,0,0),R=0,A=!1,N=null,I=null,V=null,D=null,z=null,te.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Ce,bindFramebuffer:$e,drawBuffers:Le,useProgram:ke,setBlending:pe,setMaterial:he,setFlipSided:H,setCullFace:ye,setLineWidth:We,setPolygonOffset:Oe,setScissorTest:Fe,activeTexture:Xe,bindTexture:Ze,unbindTexture:B,compressedTexImage2D:et,compressedTexImage3D:Qe,texImage2D:b,texImage3D:J,pixelStorei:ie,getParameter:ge,updateUBOMapping:Q,uniformBlockBinding:re,texStorage2D:Je,texStorage3D:P,texSubImage2D:Ke,texSubImage3D:Me,compressedTexSubImage2D:at,compressedTexSubImage3D:ze,scissor:ve,viewport:Ee,reset:Se}}function I2(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,u=new WeakMap,f=new Set;let d;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return p?new OffscreenCanvas(P,b):pl("canvas")}function v(P,b,J){let ge=1;const ie=Je(P);if((ie.width>J||ie.height>J)&&(ge=J/Math.max(ie.width,ie.height)),ge<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ve=Math.floor(ge*ie.width),Ee=Math.floor(ge*ie.height);d===void 0&&(d=g(ve,Ee));const Q=b?g(ve,Ee):d;return Q.width=ve,Q.height=Ee,Q.getContext("2d").drawImage(P,0,0,ve,Ee),rt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ve+"x"+Ee+")."),Q}else return"data"in P&&rt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function y(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,b,J,ge,ie,ve=!1){if(P!==null){if(i[P]!==void 0)return i[P];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;ge&&(Ee=e.get("EXT_texture_norm16"),Ee||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===i.RED&&(J===i.FLOAT&&(Q=i.R32F),J===i.HALF_FLOAT&&(Q=i.R16F),J===i.UNSIGNED_BYTE&&(Q=i.R8),J===i.UNSIGNED_SHORT&&Ee&&(Q=Ee.R16_EXT),J===i.SHORT&&Ee&&(Q=Ee.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.R8UI),J===i.UNSIGNED_SHORT&&(Q=i.R16UI),J===i.UNSIGNED_INT&&(Q=i.R32UI),J===i.BYTE&&(Q=i.R8I),J===i.SHORT&&(Q=i.R16I),J===i.INT&&(Q=i.R32I)),b===i.RG&&(J===i.FLOAT&&(Q=i.RG32F),J===i.HALF_FLOAT&&(Q=i.RG16F),J===i.UNSIGNED_BYTE&&(Q=i.RG8),J===i.UNSIGNED_SHORT&&Ee&&(Q=Ee.RG16_EXT),J===i.SHORT&&Ee&&(Q=Ee.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RG8UI),J===i.UNSIGNED_SHORT&&(Q=i.RG16UI),J===i.UNSIGNED_INT&&(Q=i.RG32UI),J===i.BYTE&&(Q=i.RG8I),J===i.SHORT&&(Q=i.RG16I),J===i.INT&&(Q=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),J===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),J===i.UNSIGNED_INT&&(Q=i.RGB32UI),J===i.BYTE&&(Q=i.RGB8I),J===i.SHORT&&(Q=i.RGB16I),J===i.INT&&(Q=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),J===i.UNSIGNED_INT&&(Q=i.RGBA32UI),J===i.BYTE&&(Q=i.RGBA8I),J===i.SHORT&&(Q=i.RGBA16I),J===i.INT&&(Q=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&Ee&&(Q=Ee.RGB16_EXT),J===i.SHORT&&Ee&&(Q=Ee.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),b===i.RGBA){const re=ve?du:_t.getTransfer(ie);J===i.FLOAT&&(Q=i.RGBA32F),J===i.HALF_FLOAT&&(Q=i.RGBA16F),J===i.UNSIGNED_BYTE&&(Q=re===Rt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ee&&(Q=Ee.RGBA16_EXT),J===i.SHORT&&Ee&&(Q=Ee.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,b){let J;return P?b===null||b===lr||b===Xo?J=i.DEPTH24_STENCIL8:b===zi?J=i.DEPTH32F_STENCIL8:b===hl&&(J=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===lr||b===Xo?J=i.DEPTH_COMPONENT24:b===zi?J=i.DEPTH_COMPONENT32F:b===hl&&(J=i.DEPTH_COMPONENT16),J}function M(P,b){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==bn&&P.minFilter!==ii?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function R(P){const b=new WeakRef(P);n.get(P).__ref=b,m.add(b),_.register(P,b,b)}function A(P){const b=n.get(P).__ref;b!==void 0&&(m.delete(b),_.unregister(b))}function N(P){V(P.target)}function I(P){D(P.target)}function V(P){P.removeEventListener("dispose",N),A(P),q(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function D(P){P.removeEventListener("dispose",I),A(P),Z(P)}function z(){for(const P of m){const b=P.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):V(b))}m.clear(),f.clear()}function q(P){const b=n.get(P);if(b.__webglInit===void 0)return;const J=P.source,ge=h.get(J);if(ge){const ie=ge[b.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(P),Object.keys(ge).length===0&&h.delete(J)}n.remove(P)}function O(P){const b=n.get(P);i.deleteTexture(b.__webglTexture);const J=P.source,ge=h.get(J);delete ge[b.__cacheKey],o.memory.textures--}function Z(P){const b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();const J=P.depthTexture;if(J&&J.renderTarget===P&&V(J),P.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(b.__webglFramebuffer[ie]))for(let ve=0;ve<b.__webglFramebuffer[ie].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[ie][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[ie]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ie])}else{if(Array.isArray(b.__webglFramebuffer))for(let ie=0;ie<b.__webglFramebuffer.length;ie++)i.deleteFramebuffer(b.__webglFramebuffer[ie]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ie=0;ie<b.__webglColorRenderbuffer.length;ie++)b.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ie]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ge=P.textures;for(let ie=0,ve=ge.length;ie<ve;ie++){const Ee=n.get(ge[ie]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(ge[ie])}n.remove(P)}let Y=0;function L(){Y=0}function ee(){return Y}function le(P){Y=P}function Pe(){const P=Y;return P>=r.maxTextures&&rt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,P}function te(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function me(P,b){const J=n.get(P);if(P.isVideoTexture&&at(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&J.__version!==P.version){const ge=P.image;if(ge===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{he(J,P,b);return}}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function Ae(P,b){const J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){he(J,P,b);return}else P.isExternalTexture&&(J.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function be(P,b){const J=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){he(J,P,b);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function _e(P,b){const J=n.get(P);if(P.version>0&&J.__version!==P.version){H(J,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}const Ce={[fl]:i.REPEAT,[yr]:i.CLAMP_TO_EDGE,[Hh]:i.MIRRORED_REPEAT},$e={[bn]:i.NEAREST,[v1]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[Yr]:i.LINEAR_MIPMAP_LINEAR},Le={[E1]:i.NEVER,[Hv]:i.ALWAYS,[w1]:i.LESS,[zv]:i.LEQUAL,[b1]:i.EQUAL,[kv]:i.GEQUAL,[T1]:i.GREATER,[A1]:i.NOTEQUAL};function ke(P,b){if(b.type===zi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ii||b.magFilter===ff||b.magFilter===Kl||b.magFilter===Yr||b.minFilter===ii||b.minFilter===ff||b.minFilter===Kl||b.minFilter===Yr)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Ce[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Ce[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Ce[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,$e[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,$e[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bn||b.minFilter!==Kl&&b.minFilter!==Yr||b.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ne(P,b){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",N),R(b));const ge=b.source;let ie=h.get(ge);ie===void 0&&(ie={},h.set(ge,ie));const ve=te(b);if(ve!==P.__cacheKey){ie[ve]===void 0&&(ie[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ie[ve].usedTimes++;const Ee=ie[P.__cacheKey];Ee!==void 0&&(ie[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&O(b)),P.__cacheKey=ve,P.__webglTexture=ie[ve].texture}return J}function ne(P,b,J){return Math.floor(Math.floor(P/J)/b)}function pe(P,b,J,ge){const ve=P.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,ge,b.data);else{ve.sort((U,X)=>U.start-X.start);let Ee=0;for(let U=1;U<ve.length;U++){const X=ve[Ee],K=ve[U],ue=X.start+X.count,ce=ne(K.start,b.width,4),de=ne(X.start,b.width,4);K.start<=ue+1&&ce===de&&ne(K.start+K.count-1,b.width,4)===ce?X.count=Math.max(X.count,K.start+K.count-X.start):(++Ee,ve[Ee]=K)}ve.length=Ee+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,X=ve.length;U<X;U++){const K=ve[U],ue=Math.floor(K.start/4),ce=Math.ceil(K.count/4),de=ue%b.width,fe=Math.floor(ue/b.width),xe=ce,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,de,fe,xe,se,J,ge,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function he(P,b,J){let ge=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=i.TEXTURE_3D);const ie=Ne(P,b),ve=b.source;t.bindTexture(ge,P.__webglTexture,i.TEXTURE0+J);const Ee=n.get(ve);if(ve.version!==Ee.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const se=_t.getPrimaries(_t.workingColorSpace),G=b.colorSpace===Hr?null:_t.getPrimaries(b.colorSpace),oe=b.colorSpace===Hr||se===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let re=v(b.image,!1,r.maxTextureSize);re=ze(b,re);const Se=s.convert(b.format,b.colorSpace),U=s.convert(b.type);let X=w(b.internalFormat,Se,U,b.normalized,b.colorSpace,b.isVideoTexture);ke(ge,b);let K;const ue=b.mipmaps,ce=b.isVideoTexture!==!0,de=Ee.__version===void 0||ie===!0,fe=ve.dataReady,xe=M(b,re);if(b.isDepthTexture)X=x(b.format===$r,b.type),de&&(ce?t.texStorage2D(i.TEXTURE_2D,1,X,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,X,re.width,re.height,0,Se,U,null));else if(b.isDataTexture)if(ue.length>0){ce&&de&&t.texStorage2D(i.TEXTURE_2D,xe,X,ue[0].width,ue[0].height);for(let se=0,G=ue.length;se<G;se++)K=ue[se],ce?fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,Se,U,K.data):t.texImage2D(i.TEXTURE_2D,se,X,K.width,K.height,0,Se,U,K.data);b.generateMipmaps=!1}else ce?(de&&t.texStorage2D(i.TEXTURE_2D,xe,X,re.width,re.height),fe&&pe(b,re,Se,U)):t.texImage2D(i.TEXTURE_2D,0,X,re.width,re.height,0,Se,U,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ce&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,X,ue[0].width,ue[0].height,re.depth);for(let se=0,G=ue.length;se<G;se++)if(K=ue[se],b.format!==tr)if(Se!==null)if(ce){if(fe)if(b.layerUpdates.size>0){const oe=e0(K.width,K.height,b.format,b.type);for(const j of b.layerUpdates){const Re=K.data.subarray(j*oe/K.data.BYTES_PER_ELEMENT,(j+1)*oe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,j,K.width,K.height,1,Se,Re)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,re.depth,Se,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,X,K.width,K.height,re.depth,0,K.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,K.width,K.height,re.depth,Se,U,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,X,K.width,K.height,re.depth,0,Se,U,K.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ce&&de&&t.texStorage2D(i.TEXTURE_2D,xe,X,ue[0].width,ue[0].height);for(let se=0,G=ue.length;se<G;se++)K=ue[se],b.format!==tr?Se!==null?ce?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,Se,K.data):t.compressedTexImage2D(i.TEXTURE_2D,se,X,K.width,K.height,0,K.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,K.width,K.height,Se,U,K.data):t.texImage2D(i.TEXTURE_2D,se,X,K.width,K.height,0,Se,U,K.data)}else if(b.isDataArrayTexture)if(ce){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,X,re.width,re.height,re.depth),fe)if(b.layerUpdates.size>0){const se=e0(re.width,re.height,b.format,b.type);for(const G of b.layerUpdates){const oe=re.data.subarray(G*se/re.data.BYTES_PER_ELEMENT,(G+1)*se/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,G,re.width,re.height,1,Se,U,oe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,U,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,re.width,re.height,re.depth,0,Se,U,re.data);else if(b.isData3DTexture)ce?(de&&t.texStorage3D(i.TEXTURE_3D,xe,X,re.width,re.height,re.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,U,re.data)):t.texImage3D(i.TEXTURE_3D,0,X,re.width,re.height,re.depth,0,Se,U,re.data);else if(b.isFramebufferTexture){if(de)if(ce)t.texStorage2D(i.TEXTURE_2D,xe,X,re.width,re.height);else{let se=re.width,G=re.height;for(let oe=0;oe<xe;oe++)t.texImage2D(i.TEXTURE_2D,oe,X,se,G,0,Se,U,null),se>>=1,G>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),re.parentNode!==se){se.appendChild(re),f.add(b),se.onpaint=G=>{const oe=G.changedElements;for(const j of f)oe.includes(j.image)&&(j.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const oe=i.RGBA,j=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,oe,j,Re,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ce&&de){const se=Je(ue[0]);t.texStorage2D(i.TEXTURE_2D,xe,X,se.width,se.height)}for(let se=0,G=ue.length;se<G;se++)K=ue[se],ce?fe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se,U,K):t.texImage2D(i.TEXTURE_2D,se,X,Se,U,K);b.generateMipmaps=!1}else if(ce){if(de){const se=Je(re);t.texStorage2D(i.TEXTURE_2D,xe,X,se.width,se.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,U,re)}else t.texImage2D(i.TEXTURE_2D,0,X,Se,U,re);y(b)&&b.mipmapsAutoUpdate===!0&&S(ge),Ee.__version=ve.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function H(P,b,J){if(b.image.length!==6)return;const ge=Ne(P,b),ie=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);const ve=n.get(ie);if(ie.version!==ve.__version||ge===!0){t.activeTexture(i.TEXTURE0+J);const Ee=_t.getPrimaries(_t.workingColorSpace),Q=b.colorSpace===Hr?null:_t.getPrimaries(b.colorSpace),re=b.colorSpace===Hr||Ee===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Se=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,X=[];for(let j=0;j<6;j++)!Se&&!U?X[j]=v(b.image[j],!0,r.maxCubemapSize):X[j]=U?b.image[j].image:b.image[j],X[j]=ze(b,X[j]);const K=X[0],ue=s.convert(b.format,b.colorSpace),ce=s.convert(b.type);let de=w(b.internalFormat,ue,ce,b.normalized,b.colorSpace);const fe=b.isVideoTexture!==!0,xe=ve.__version===void 0||ge===!0,se=ie.dataReady;let G=M(b,K);ke(i.TEXTURE_CUBE_MAP,b);let oe;if(b.isDepthTexture){if(de=x(b.format===$r,b.type),xe)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,K.width,K.height);else for(let j=0;j<6;j++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,de,K.width,K.height,0,ue,ce,null)}else if(Se){fe&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,G,de,K.width,K.height);for(let j=0;j<6;j++){oe=X[j].mipmaps;for(let Re=0;Re<oe.length;Re++){const tt=oe[Re];b.format!==tr?ue!==null?fe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,tt.width,tt.height,ue,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,de,tt.width,tt.height,0,tt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,0,0,tt.width,tt.height,ue,ce,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re,de,tt.width,tt.height,0,ue,ce,tt.data)}}}else{if(oe=b.mipmaps,fe&&xe){oe.length>0&&G++;const j=Je(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,G,de,j.width,j.height)}for(let j=0;j<6;j++)if(U){fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,X[j].width,X[j].height,ue,ce,X[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,de,X[j].width,X[j].height,0,ue,ce,X[j].data);for(let Re=0;Re<oe.length;Re++){const nt=oe[Re].image[j].image;fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,nt.width,nt.height,ue,ce,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,de,nt.width,nt.height,0,ue,ce,nt.data)}}else{fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ue,ce,X[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,de,ue,ce,X[j]);for(let Re=0;Re<oe.length;Re++){const tt=oe[Re];fe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,0,0,ue,ce,tt.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Re+1,de,ue,ce,tt.image[j])}}}y(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ve.__version=ie.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ye(P,b,J,ge,ie,ve){const Ee=s.convert(J.format,J.colorSpace),Q=s.convert(J.type),re=w(J.internalFormat,Ee,Q,J.normalized,J.colorSpace),Se=n.get(b),U=n.get(J);if(U.__renderTarget=b,!Se.__hasExternalTextures){const X=Math.max(1,b.width>>ve),K=Math.max(1,b.height>>ve);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ve,re,X,K,b.depth,0,Ee,Q,null):t.texImage2D(ie,ve,re,X,K,0,Ee,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,U.__webglTexture,0,Ke(b)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,U.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function We(P,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){const ge=b.depthTexture,ie=ge&&ge.isDepthTexture?ge.type:null,ve=x(b.stencilBuffer,ie),Ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(b),ve,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{const ge=b.textures;for(let ie=0;ie<ge.length;ie++){const ve=ge[ie],Ee=s.convert(ve.format,ve.colorSpace),Q=s.convert(ve.type),re=w(ve.internalFormat,Ee,Q,ve.normalized,ve.colorSpace);Me(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(b),re,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(P,b,J){const ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=n.get(b.depthTexture);ie.__renderTarget=b;const ve=ge?b.depthTexture.image[0]:b.depthTexture.image;(!ie.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),ge?_e(b.depthTexture,0):me(b.depthTexture,0);const Ee=ie.__webglTexture,Q=Ke(b),re=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Se=b.depthTexture.format===$r?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===os)Me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Ee,0);else if(b.depthTexture.format===$r)Me(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,Ee,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(P){const b=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const ge=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){const ie=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",ie)};ge.addEventListener("dispose",ie),b.__depthDisposeCallback=ie}b.__boundDepthTexture=ge}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let ge=0;ge<6;ge++)Oe(b.__webglFramebuffer[ge],P,ge);else P.texture.mipmaps.length>0?Oe(b.__webglFramebuffer[0],P,0):Oe(b.__webglFramebuffer,P,0);else if(J){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=i.createRenderbuffer(),We(b.__webglDepthbuffer[ge],P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),We(b.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(P,b,J){const ge=n.get(P);b!==void 0&&ye(ge.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Fe(P)}function Ze(P){const b=P.texture,J=n.get(P),ge=n.get(b);P.addEventListener("dispose",I),R(P);const ie=P.textures,ve=P.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(Ee||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=b.version,o.memory.textures++),ve){J.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){J.__webglFramebuffer[Q]=[];for(let re=0;re<b.mipmaps.length;re++)J.__webglFramebuffer[Q][re]=i.createFramebuffer()}else J.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)J.__webglFramebuffer[Q]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let Q=0,re=ie.length;Q<re;Q++){const Se=n.get(ie[Q]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Me(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){const re=ie[Q];J.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Q]);const Se=s.convert(re.format,re.colorSpace),U=s.convert(re.type),X=w(re.internalFormat,Se,U,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),K=Ke(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,X,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,J.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),We(J.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),ke(i.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)ye(J.__webglFramebuffer[Q][re],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else ye(J.__webglFramebuffer[Q],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let Q=0,re=ie.length;Q<re;Q++){const Se=ie[Q],U=n.get(Se);let X=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,U.__webglTexture),ke(X,Se),ye(J.__webglFramebuffer,P,Se,i.COLOR_ATTACHMENT0+Q,X,0),y(Se)&&S(X)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ge.__webglTexture),ke(Q,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)ye(J.__webglFramebuffer[re],P,b,i.COLOR_ATTACHMENT0,Q,re);else ye(J.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,Q,0);y(b)?S(Q):b.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Fe(P)}function B(P){const b=P.textures;for(let J=0,ge=b.length;J<ge;J++){const ie=b[J];if(y(ie)&&ie.mipmapsAutoUpdate===!0){const ve=E(P),Ee=n.get(ie).__webglTexture;t.bindTexture(ve,Ee),S(ve),t.unbindTexture()}}}const et=[];function Qe(P){if(P.samples>0){if(Me(P)===!1){const b=P.textures,J=P.width,ge=P.height;let ie=i.COLOR_BUFFER_BIT;const ve=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),Q=b.length>1;if(Q)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const U=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,J,ge,0,0,J,ge,ie,i.NEAREST),l===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+Se),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&et.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);const U=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ke(P){return Math.min(r.maxSamples,P.samples)}function Me(P){const b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function at(P){const b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function ze(P,b){const J=P.colorSpace,ge=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==hu&&J!==Hr&&(_t.getTransfer(J)===Rt?(ge!==tr||ie!==_i)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",J)),b}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=L,this.getTextureUnits=ee,this.setTextureUnits=le,this.setTexture2D=me,this.setTexture2DArray=Ae,this.setTexture3D=be,this.setTextureCube=_e,this.rebindTextures=Xe,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Me,this.dispose=z}function N2(i,e){function t(n,r=Hr){let s;const o=_t.getTransfer(r);if(n===_i)return i.UNSIGNED_BYTE;if(n===bp)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tp)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ov)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uv)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iv)return i.BYTE;if(n===Nv)return i.SHORT;if(n===hl)return i.UNSIGNED_SHORT;if(n===wp)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Fv)return i.ALPHA;if(n===Bv)return i.RGB;if(n===tr)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===Ap)return i.RED;if(n===Rp)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Cp)return i.RG_INTEGER;if(n===Pp)return i.RGBA_INTEGER;if(n===Fc||n===Bc||n===zc||n===kc)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gh||n===Vh||n===Wh||n===Xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Yh||n===$h||n===Kh||n===Jh||n===cu||n===Zh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qh||n===Yh)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$h)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kh)return s.COMPRESSED_R11_EAC;if(n===Jh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===cu)return s.COMPRESSED_RG11_EAC;if(n===Zh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qh||n===jh||n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===od||n===ad||n===ld||n===cd||n===ud||n===fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qh)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ed)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===td)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===id)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===od)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ad)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ld)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ud)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hd||n===dd||n===pd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hd)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===gd||n===uu||n===_d)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===md)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_d)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const O2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U2=`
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

}`;class F2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ys({vertexShader:O2,fragmentShader:U2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B2 extends Js{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",p=new F2,g={},v=t.getContextAttributes();let y=null,S=null;const E=[],w=[],x=new Ie;let M=null,R=null;const A=new $n;A.viewport=new qt;const N=new $n;N.viewport=new qt;const I=[A,N],V=new JT;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let me=E[te];return me===void 0&&(me=new Sf,E[te]=me),me.getTargetRaySpace()},this.getControllerGrip=function(te){let me=E[te];return me===void 0&&(me=new Sf,E[te]=me),me.getGripSpace()},this.getHand=function(te){let me=E[te];return me===void 0&&(me=new Sf,E[te]=me),me.getHandSpace()};function q(te){const me=w.indexOf(te.inputSource);if(me===-1)return;const Ae=E[me];Ae!==void 0&&(Ae.update(te.inputSource,te.frame,c||o),Ae.dispatchEvent({type:te.type,data:te.inputSource}))}function O(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let te=0;te<E.length;te++){const me=w[te];me!==null&&(w[te]=null,E[te].disconnect(me))}D=null,z=null,p.reset();for(const te in g)delete g[te];if(e.setRenderTarget(y),h=null,d=null,f=null,r=null,S=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){const te=R.camera;te.fov=R.fov,te.zoom=R.zoom,te.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,be=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?$r:os,be=v.stencil?Xo:lr);const Ce={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new rr(d.textureWidth,d.textureHeight,{format:tr,type:_i,depthTexture:new qo(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new rr(h.framebufferWidth,h.framebufferHeight,{format:tr,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(te){for(let me=0;me<te.removed.length;me++){const Ae=te.removed[me],be=w.indexOf(Ae);be>=0&&(w[be]=null,E[be].disconnect(Ae))}for(let me=0;me<te.added.length;me++){const Ae=te.added[me];let be=w.indexOf(Ae);if(be===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=w.length){w.push(Ae),be=Ce;break}else if(w[Ce]===null){w[Ce]=Ae,be=Ce;break}if(be===-1)break}const _e=E[be];_e&&_e.connect(Ae)}}function Y(te,me){me===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(me.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let me=te.near,Ae=te.far;p.texture!==null&&(p.depthNear>0&&(me=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),V.near=N.near=A.near=me,V.far=N.far=A.far=Ae,(D!==V.near||z!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),D=V.near,z=V.far),V.layers.mask=te.layers.mask|6,A.layers.mask=V.layers.mask&-5,N.layers.mask=V.layers.mask&-3;const be=te.parent,_e=V.cameras;Y(V,be);for(let Ce=0;Ce<_e.length;Ce++)Y(_e[Ce],be);V.projectionMatrix.copy(A.projectionMatrix),V.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&te.isPerspectiveCamera&&(R={camera:te,fov:te.fov,zoom:te.zoom}),L(te,V,be)};function L(te,me,Ae){Ae===null?te.matrix.copy(me.matrixWorld):(te.matrix.copy(Ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(me.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(me.projectionMatrix),te.projectionMatrixInverse.copy(me.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xd*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=te)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(te){return g[te]};let ee=null;function le(te,me){if(u=me.getViewerPose(c||o),m=me,u!==null){const Ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let be=!1;Ae.length!==V.cameras.length&&(V.cameras.length=0,be=!0);for(let Le=0;Le<Ae.length;Le++){const ke=Ae[Le];let Ne=null;if(h!==null)Ne=h.getViewport(ke);else{const pe=f.getViewSubImage(d,ke);Ne=pe.viewport,Le===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ne=I[Le];ne===void 0&&(ne=new $n,ne.layers.enable(Le),ne.viewport=new qt,I[Le]=ne),ne.matrix.fromArray(ke.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ke.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Le===0&&(V.matrix.copy(ne.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),be===!0&&V.cameras.push(ne)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Le=f.getDepthInformation(Ae[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,r.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<Ae.length;Le++){const ke=Ae[Le].camera;if(ke){let Ne=g[ke];Ne||(Ne=new jv,g[ke]=Ne);const ne=f.getCameraImage(ke);Ne.sourceTexture=ne}}}}for(let Ae=0;Ae<E.length;Ae++){const be=w[Ae],_e=E[Ae];be!==null&&_e!==void 0&&_e.update(be,me,c||o)}ee&&ee(te,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}const Pe=new pS;Pe.setAnimationLoop(le),this.setAnimationLoop=function(te){ee=te},this.dispose=function(){}}}const z2=new Ct,wS=new st;wS.set(-1,0,0,0,1,0,0,0,1);function k2(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cS(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,S)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,S=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wS),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function H2(i,e,t,n){let r={},s={};function o(v,y){const S=y.program;n.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(m(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const y=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=r[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,x=S.length;w<x;w++){const M=S[w];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)u(M[R],w,R,E);else u(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,S,E){if(d(v,y,S,E)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){const A=x[R],N=_(A,!0);f(A,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function d(v,y,S,E){const w=v.value,x=y+"_"+S;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const M=E[x];let R=!1;for(let A=0;A<w.length;A++)h(w[A],M,A)===!0&&(R=!0);return R}return h(w,E,x)}function h(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const E=y[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let S=0;const E=16;for(let x=0,M=y.length;x<M;x++){const R=Array.isArray(y[x])?y[x]:[y[x]];for(let A=0,N=R.length;A<N;A++){const I=R[A],V=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(y[x])||Array.isArray(I.value);let z=S;for(let O=0,Z=V.length;O<Z;O++){const Y=V[O],L=_(Y,D),ee=S%E,le=ee%L.boundary,Pe=ee+le;S+=le,Pe!==0&&E-Pe<L.storage&&(S+=E-Pe),O===0&&(z=S),S+=L.storage}const q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((S-z)/Float32Array.BYTES_PER_ELEMENT),I.__offset=z}}const w=S%E;return w>0&&(S+=E-w),v.__size=S,v.__cache={},this}function _(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}const G2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function V2(){return Yi===null&&(Yi=new $v(G2,16,16,Xs,cr),Yi.name="DFG_LUT",Yi.minFilter=ii,Yi.magFilter=ii,Yi.wrapS=yr,Yi.wrapT=yr,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class Bu{constructor(e={}){const{canvas:t=P1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=h,p=new Set([Pp,Cp,Rp]),g=new Set([_i,lr,hl,Xo,bp,Tp]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const x=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,I=null,V=null,D=null,z=null;this._outputColorSpace=fn;let q=0,O=0,Z=null,Y=-1,L=null;const ee=new qt,le=new qt;let Pe=null;const te=new it(0);let me=0,Ae=t.width,be=t.height,_e=1,Ce=null,$e=null;const Le=new qt(0,0,Ae,be),ke=new qt(0,0,Ae,be);let Ne=!1;const ne=new ml,pe=new Up;let he=!1,H=!1;const ye=new Ct,We=new W,Oe=new qt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Ze(){return Z===null?_e:1}let B=n;function et(T,C){return t.getContext(T,C)}let Qe,Ke,Me,at,ze,Je,P,b,J,ge,ie,ve,Ee,Q,re,Se,U,X,K,ue,ce,de,fe;try{const T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mp}`),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",j,!1),B===null){const C="webgl2";if(B=et(C,T),B===null)throw et(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(T){throw t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),yt("WebGLRenderer: "+T.message),T}function xe(){Qe=new YC(B),Qe.init(),ce=new N2(B,Qe),Ke=new UC(B,Qe,e,ce),Me=new D2(B,Qe),Ke.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),V=B.createFramebuffer(),D=B.createFramebuffer(),z=B.createFramebuffer(),at=new JC(B),ze=new x2,Je=new I2(B,Qe,Me,ze,Ke,ce,at),P=new qC(A),b=new QT(B),de=new NC(B,b),J=new $C(B,b,at,de),ge=new QC(B,J,b,de,at),X=new ZC(B,Ke,Je),re=new FC(ze),ie=new _2(A,P,Qe,Ke,de,re),ve=new k2(A,ze),Ee=new S2,Q=new T2(Qe),U=new IC(A,P,Me,ge,m,l),Se=new L2(A,ge,Ke),fe=new H2(B,at,Ke,Me),K=new OC(B,Qe,at),ue=new KC(B,Qe,at),at.programs=ie.programs,A.capabilities=Ke,A.extensions=Qe,A.properties=ze,A.renderLists=Ee,A.shadowMap=Se,A.state=Me,A.info=at}_!==_i&&(R=new eP(_,t.width,t.height,a,r,s));const se=new B2(A,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(Ae,be,!1))},this.getSize=function(T){return T.set(Ae,be)},this.setSize=function(T,C,k=!0){if(se.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=T,be=C,t.width=Math.floor(T*_e),t.height=Math.floor(C*_e),k===!0&&(t.style.width=T+"px",t.style.height=C+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,T,C)},this.getDrawingBufferSize=function(T){return T.set(Ae*_e,be*_e).floor()},this.setDrawingBufferSize=function(T,C,k){Ae=T,be=C,_e=k,t.width=Math.floor(T*k),t.height=Math.floor(C*k),this.setViewport(0,0,T,C)},this.setEffects=function(T){if(_===_i){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let C=0;C<T.length;C++)if(T[C].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ee)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,C,k,F){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,C,k,F),Me.viewport(ee.copy(Le).multiplyScalar(Ze()).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,C,k,F){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,C,k,F),Me.scissor(le.copy(ke).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(T){Me.setScissorTest(Ne=T)},this.setOpaqueSort=function(T){Ce=T},this.setTransparentSort=function(T){$e=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,C=!0,k=!0){let F=0;if(T){let $=!1;if(Z!==null){const we=Z.texture.format;$=p.has(we)}if($){const we=Z.texture.type,Ue=g.has(we),Te=U.getClearColor(),De=U.getClearAlpha(),Ge=Te.r,je=Te.g,lt=Te.b;Ue?(v[0]=Ge,v[1]=je,v[2]=lt,v[3]=De,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=Ge,y[1]=je,y[2]=lt,y[3]=De,B.clearBufferiv(B.COLOR,0,y))}else F|=B.COLOR_BUFFER_BIT}C&&(F|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&B.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),U.dispose(),Ee.dispose(),Q.dispose(),Je.dispose(),ze.dispose(),P.dispose(),ge.dispose(),J.dispose(),de.dispose(),fe.dispose(),ie.dispose(),se.dispose(),se.removeEventListener("sessionstart",Mt),se.removeEventListener("sessionend",gt),Ft.stop()};function G(T){T.preventDefault(),_g("WebGLRenderer: Context Lost."),N=!0}function oe(){_g("WebGLRenderer: Context Restored."),N=!1;const T=at.autoReset,C=Se.enabled,k=Se.autoUpdate,F=Se.needsUpdate,$=Se.type;xe(),at.autoReset=T,Se.enabled=C,Se.autoUpdate=k,Se.needsUpdate=F,Se.type=$}function j(T){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Re(T){const C=T.target;C.removeEventListener("dispose",Re),tt(C)}function tt(T){nt(T),ze.remove(T)}function nt(T){const C=ze.get(T).programs;C!==void 0&&(C.forEach(function(k){ie.releaseProgram(k)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,C,k,F,$,we){C===null&&(C=Fe);const Ue=$.isMesh&&$.matrixWorld.determinantAffine()<0,Te=jn(T,C,k,F,$);Me.setMaterial(F,Ue);let De=k.index,Ge=1;if(F.wireframe===!0){if(De=J.getWireframeAttribute(k),De===void 0)return;Ge=2}const je=k.drawRange,lt=k.attributes.position;let He=je.start*Ge,ut=(je.start+je.count)*Ge;we!==null&&(He=Math.max(He,we.start*Ge),ut=Math.min(ut,(we.start+we.count)*Ge)),De!==null?(He=Math.max(He,0),ut=Math.min(ut,De.count)):lt!=null&&(He=Math.max(He,0),ut=Math.min(ut,lt.count));const nn=ut-He;if(nn<0||nn===1/0)return;de.setup($,F,Te,k,De);let It,Pt=K;if(De!==null&&(It=b.get(De),Pt=ue,Pt.setIndex(It)),$.isMesh)F.wireframe===!0?(Me.setLineWidth(F.wireframeLinewidth*Ze()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if($.isLine){let Ln=F.linewidth;Ln===void 0&&(Ln=1),Me.setLineWidth(Ln*Ze()),$.isLineSegments?Pt.setMode(B.LINES):$.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else $.isPoints?Pt.setMode(B.POINTS):$.isSprite&&Pt.setMode(B.TRIANGLES);if($.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))Pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ln=$._multiDrawStarts,qe=$._multiDrawCounts,Hn=$._multiDrawCount,wt=De?b.get(De).bytesPerElement:1,fs=ze.get(F).currentProgram.getUniforms();for(let Dn=0;Dn<Hn;Dn++)fs.setValue(B,"_gl_DrawID",Dn),Pt.render(Ln[Dn]/wt,qe[Dn])}else if($.isInstancedMesh)Pt.renderInstances(He,nn,$.count);else if(k.isInstancedBufferGeometry){const Ln=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,qe=Math.min(k.instanceCount,Ln);Pt.renderInstances(He,nn,qe)}else Pt.render(He,nn)};function Et(T,C,k,F){I!==null&&T.isNodeMaterial&&I.setObject(F,T),he===!0&&re.setState(T,k,!1),T.transparent===!0&&T.side===Fi&&T.forceSinglePass===!1?(T.side=Zn,T.needsUpdate=!0,Pn(T,C,F),T.side=Ws,T.needsUpdate=!0,Pn(T,C,F),T.side=Fi):Pn(T,C,F)}this.compile=function(T,C,k=null){k===null&&(k=T),I!==null&&I.renderStart(T,C,k),w=Q.get(k),w.init(C),M.push(w),k.traverseVisible(function($){$.isLight&&$.layers.test(C.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),T!==k&&T.traverseVisible(function($){$.isLight&&$.layers.test(C.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),H=this.localClippingEnabled,he=re.init(this.clippingPlanes,H),he===!0&&re.setGlobalState(this.clippingPlanes,C),I!==null&&Se.render(w.state.shadowsArray,k,C);const F=new Set;return T.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const we=$.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){const Te=we[Ue];Et(Te,k,C,$),F.add(Te)}else Et(we,k,C,$),F.add(we)}),w=M.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(T,C,k=null){const F=this.compile(T,C,k);return new Promise($=>{function we(){if(F.forEach(function(Ue){const De=ze.get(Ue).currentProgram;(De===void 0||De.isReady())&&F.delete(Ue)}),F.size===0){$(T);return}setTimeout(we,10)}Qe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Dt=null;function Tt(T){Dt&&Dt(T)}function Mt(){Ft.stop()}function gt(){Ft.start()}const Ft=new pS;Ft.setAnimationLoop(Tt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(T){Dt=T,se.setAnimationLoop(T),T===null?Ft.stop():Ft.start()},se.addEventListener("sessionstart",Mt),se.addEventListener("sessionend",gt),this.render=function(T,C){if(C!==void 0&&C.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;I!==null&&I.renderStart(T,C);const k=se.enabled===!0&&se.isPresenting===!0,F=R!==null&&(Z===null||k)&&R.begin(A,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(C),C=se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,C,Z),w=Q.get(T,M.length),w.init(C),w.state.textureUnits=Je.getTextureUnits(),M.push(w),ye.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?pe.setFromArrayCamera(C):ne.setFromProjectionMatrix(ye,ki,C.reversedDepth),H=this.localClippingEnabled,he=re.init(this.clippingPlanes,H),E=Ee.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ue=A.xr.getDepthSensingMesh();Ue!==null&&vt(Ue,C,-1/0,A.sortObjects)}vt(T,C,0,A.sortObjects),E.finish(),I!==null&&I.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(Ce,$e),Xe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Xe&&U.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),he===!0&&re.beginShadows();const $=w.state.shadowsArray;if(Se.render($,T,C),he===!0&&re.endShadows(),(F&&R.hasRenderPass())===!1){const Ue=E.opaque,Te=E.transmissive;if(w.setupLights(),C.isArrayCamera){const De=C.cameras;if(Te.length>0)for(let Ge=0,je=De.length;Ge<je;Ge++){const lt=De[Ge];Cn(Ue,Te,T,lt)}Xe&&U.render(T);for(let Ge=0,je=De.length;Ge<je;Ge++){const lt=De[Ge];ln(E,T,lt,lt.viewport)}}else Te.length>0&&Cn(Ue,Te,T,C),Xe&&U.render(T),ln(E,T,C)}Z!==null&&O===0&&(Je.updateMultisampleRenderTarget(Z),Je.updateRenderTargetMipmap(Z)),F&&R.end(A),T.isScene===!0&&T.onAfterRender(A,T,C),de.resetDefaultState(),Y=-1,L=null,M.pop(),M.length>0?(w=M[M.length-1],Je.setTextureUnits(w.state.textureUnits),he===!0&&re.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,I!==null&&I.renderEnd()};function vt(T,C,k,F){if(T.visible===!1)return;if(T.layers.test(C.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(C);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Ue=C.isArrayCamera?pe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ue)){F&&Oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ye);const Te=ge.update(T),De=T.material;De.visible&&E.push(T,Te,De,k,Oe.z,null,C)}}else if(T.isMesh||T.isLine||T.isPoints){const Ue=C.isArrayCamera?pe:ne;if(!T.frustumCulled||T.intersectsFrustum(Ue)){const Te=ge.update(T),De=T.material;if(F&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Oe.copy(T.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Oe.copy(Te.boundingSphere.center)),Oe.applyMatrix4(T.matrixWorld).applyMatrix4(ye)),Array.isArray(De)){const Ge=Te.groups;for(let je=0,lt=Ge.length;je<lt;je++){const He=Ge[je],ut=De[He.materialIndex];ut&&ut.visible&&E.push(T,Te,ut,k,Oe.z,He,C)}}else De.visible&&E.push(T,Te,De,k,Oe.z,null,C)}}}const we=T.children;for(let Ue=0,Te=we.length;Ue<Te;Ue++)vt(we[Ue],C,k,F)}function ln(T,C,k,F){const{opaque:$,transmissive:we,transparent:Ue}=T;w.setupLightsView(k),he===!0&&re.setGlobalState(A.clippingPlanes,k),F&&Me.viewport(ee.copy(F)),$.length>0&&Nt($,C,k),we.length>0&&Nt(we,C,k),Ue.length>0&&Nt(Ue,C,k),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Cn(T,C,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){const He=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new rr(1,1,{generateMipmaps:!0,type:He?cr:_i,minFilter:Yr,samples:Math.max(4,Ke.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}const we=w.state.transmissionRenderTarget[F.id],Ue=F.viewport||ee;we.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);const Te=A.getRenderTarget(),De=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();A.setRenderTarget(we),A.getClearColor(te),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),Xe&&U.render(k);const je=A.toneMapping;A.toneMapping=Er;const lt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),he===!0&&re.setGlobalState(A.clippingPlanes,F),Nt(T,k,F),Je.updateMultisampleRenderTarget(we),Je.updateRenderTargetMipmap(we),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ut=0,nn=C.length;ut<nn;ut++){const It=C[ut],{object:Pt,geometry:Ln,material:qe,group:Hn}=It;if(qe.side===Fi&&Pt.layers.test(F.layers)){const wt=qe.side;qe.side=Zn,qe.needsUpdate=!0,zt(Pt,k,F,Ln,qe,Hn),qe.side=wt,qe.needsUpdate=!0,He=!0}}He===!0&&(Je.updateMultisampleRenderTarget(we),Je.updateRenderTargetMipmap(we))}A.setRenderTarget(Te,De,Ge),A.setClearColor(te,me),lt!==void 0&&(F.viewport=lt),A.toneMapping=je}function Nt(T,C,k){const F=C.isScene===!0?C.overrideMaterial:null;for(let $=0,we=T.length;$<we;$++){const Ue=T[$],{object:Te,geometry:De,group:Ge}=Ue;let je=Ue.material;je.allowOverride===!0&&F!==null&&(je=F),Te.layers.test(k.layers)&&zt(Te,C,k,De,je,Ge)}}function zt(T,C,k,F,$,we){I!==null&&$.isNodeMaterial&&I.setObject(T,$),T.onBeforeRender(A,C,k,F,$,we),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),$.onBeforeRender(A,C,k,F,T,we),$.transparent===!0&&$.side===Fi&&$.forceSinglePass===!1?($.side=Zn,$.needsUpdate=!0,A.renderBufferDirect(k,C,F,$,T,we),$.side=Ws,$.needsUpdate=!0,A.renderBufferDirect(k,C,F,$,T,we),$.side=Fi):A.renderBufferDirect(k,C,F,$,T,we),T.onAfterRender(A,C,k,F,$,we)}function Jt(T){let C=0;for(const k of T)k.texture!==null&&C++;return C}function Pn(T,C,k){C.isScene!==!0&&(C=Fe);const F=ze.get(T),$=w.state.lights,we=w.state.shadowsArray,Ue=$.state.version,Te=ie.getParameters(T,$.state,we,C,k,w.state.lightProbeGridArray),De=ie.getProgramCacheKey(Te);let Ge=F.programs;F.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?C.environment:null,F.fog=C.fog;const je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;F.envMap=P.get(T.envMap||F.environment,je),F.envMapRotation=F.environment!==null&&T.envMap===null?C.environmentRotation:T.envMapRotation,Ge===void 0&&(T.addEventListener("dispose",Re),Ge=new Map,F.programs=Ge,F.programVariants=new Map);let lt=Ge.get(De);if(lt!==void 0){if(F.currentProgram===lt&&F.lightsStateVersion===Ue)return Ot(T,Te),lt}else Te.uniforms=ie.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,k,Te),T.onBeforeCompile(Te,A),lt=ie.acquireProgram(Te,De),Ge.set(De,lt),F.uniforms=Te.uniforms;const He=F.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(He.clippingPlanes=re.uniform),Ot(T,Te),F.needsLights=us(T),F.lightsStateVersion=Ue,F.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.lightProbe.value=$.state.probe,He.sunLights.value=$.state.sun,He.sunLightShadows.value=$.state.sunShadow,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.sunShadowMatrix.value=$.state.sunShadowMatrix,He.sunShadowCascade.value=$.state.sunShadowCascade,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),F.numLightProbeGrids=Jt(w.state.lightProbeGridArray),F.currentProgram=lt,F.uniformsList=null,lt}function Wi(T,C,k,F,$){const we=ze.get(T),Ue=we.currentProgram.id+","+F+","+$;let Te=we.programVariants.get(Ue);return Te===void 0?(Te=Pn(T,C,k),we.programVariants.set(Ue,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=F,we.toneMapping=$),Te}function kt(T){if(T.uniformsList===null){const C=T.currentProgram.getUniforms();T.uniformsList=Vc.seqWithValue(C.seq,T.uniforms)}return T.uniformsList}function Ot(T,C){const k=ze.get(T);k.outputColorSpace=C.outputColorSpace,k.batching=C.batching,k.batchingColor=C.batchingColor,k.instancing=C.instancing,k.instancingColor=C.instancingColor,k.instancingMorph=C.instancingMorph,k.skinning=C.skinning,k.morphTargets=C.morphTargets,k.morphNormals=C.morphNormals,k.morphColors=C.morphColors,k.morphTargetsCount=C.morphTargetsCount,k.numClippingPlanes=C.numClippingPlanes,k.numIntersection=C.numClipIntersection,k.vertexAlphas=C.vertexAlphas,k.vertexTangents=C.vertexTangents,k.toneMapping=C.toneMapping}function jn(T,C,k,F,$){C.isScene!==!0&&(C=Fe),Je.resetTextureUnits();const we=C.fog,Ue=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?C.environment:null,Te=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:_t.workingColorSpace,De=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ge=P.get(F.envMap||Ue,De),je=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,lt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),He=!!k.morphAttributes.position,ut=!!k.morphAttributes.normal,nn=!!k.morphAttributes.color;let It=Er;F.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(It=A.toneMapping);const Pt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Ln=Pt!==void 0?Pt.length:0,qe=ze.get(F),Hn=w.state.lights;if(he===!0&&(H===!0||T!==L)){const Ht=T===L&&F.id===Y;re.setState(F,T,Ht)}let wt=!1,fs=!1;F.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Hn.state.version||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==Ge||F.fog===!0&&qe.fog!==we||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==re.numPlanes||qe.numIntersection!==re.numIntersection)||qe.vertexAlphas!==je||qe.vertexTangents!==lt||qe.morphTargets!==He||qe.morphNormals!==ut||qe.morphColors!==nn||qe.morphTargetsCount!==Ln||qe.numLightProbeGrids!==Jt(w.state.lightProbeGridArray)?wt=!0:(qe.outputColorSpace!==Te||qe.toneMapping!==It)&&(fs=!0):(wt=!0,qe.__version=F.version);let Dn=qe.currentProgram;(wt===!0||fs===!0)&&(Dn=fs===!0?Wi(F,C,$,Te,It):Pn(F,C,$),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Dn,qe));let Cl=!1,Dr=!1,hs=!1;const St=Dn.getUniforms(),yn=qe.uniforms;if(Me.useProgram(Dn.program)&&(Cl=!0,Dr=!0,hs=!0),F.id!==Y&&(Y=F.id,Dr=!0),Cl||L!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(B,"projectionMatrix",T.projectionMatrix),St.setValue(B,"viewMatrix",T.matrixWorldInverse);const pn=St.map.cameraPosition;pn!==void 0&&pn.setValue(B,We.setFromMatrixPosition(T.matrixWorld)),Ke.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&St.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,Dr=!0,hs=!0)}if(qe.needsLights&&(Hn.state.sunShadowMap.length>0&&St.setValue(B,"sunShadowMap",Hn.state.sunShadowMap,Je),Hn.state.directionalShadowMap.length>0&&St.setValue(B,"directionalShadowMap",Hn.state.directionalShadowMap,Je),Hn.state.spotShadowMap.length>0&&St.setValue(B,"spotShadowMap",Hn.state.spotShadowMap,Je),Hn.state.pointShadowMap.length>0&&St.setValue(B,"pointShadowMap",Hn.state.pointShadowMap,Je)),$.isSkinnedMesh){St.setOptional(B,$,"bindMatrix"),St.setOptional(B,$,"bindMatrixInverse");const Ht=$.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(B,"boneTexture",Ht.boneTexture,Je))}$.isBatchedMesh&&(St.setOptional(B,$,"batchingTexture"),St.setValue(B,"batchingTexture",$._matricesTexture,Je),St.setOptional(B,$,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",$._indirectTexture,Je),St.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",$._colorsTexture,Je));const Di=k.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&X.update($,k,Dn),(Dr||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,St.setValue(B,"receiveShadow",$.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&C.environment!==null&&(yn.envMapIntensity.value=C.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=V2()),Dr){if(St.setValue(B,"toneMappingExposure",A.toneMappingExposure),qe.needsLights&&Lr(yn,hs),we&&F.fog===!0&&ve.refreshFogUniforms(yn,we),ve.refreshMaterialUniforms(yn,F,_e,be,w.state.transmissionRenderTarget[T.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Ht=S;let pn=0;for(const fr of w.state.lightProbeGridArray)fr.texture!==null&&(Ht.textures[pn]=fr.texture,Ht.min[pn]=fr.boundingBox.min,Ht.max[pn]=fr.boundingBox.max,Ht.resolution[pn]=fr.resolution,pn++);for(const fr in Ht)Ht[fr].length=pn;yn.probesSH.value=Ht.textures,yn.probesMin.value=Ht.min,yn.probesMax.value=Ht.max,yn.probesResolution.value=Ht.resolution}Vc.upload(B,kt(qe),yn,Je)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Vc.upload(B,kt(qe),yn,Je),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&St.setValue(B,"center",$.center),St.setValue(B,"modelViewMatrix",$.modelViewMatrix),St.setValue(B,"normalMatrix",$.normalMatrix),St.setValue(B,"modelMatrix",$.matrixWorld),F.uniformsGroups!==void 0){const Ht=F.uniformsGroups;for(let pn=0,fr=Ht.length;pn<fr;pn++){const jp=Ht[pn];fe.update(jp,Dn),fe.bind(jp,Dn)}}return Dn}function Lr(T,C){T.ambientLightColor.needsUpdate=C,T.lightProbe.needsUpdate=C,T.sunLights.needsUpdate=C,T.sunLightShadows.needsUpdate=C,T.directionalLights.needsUpdate=C,T.directionalLightShadows.needsUpdate=C,T.pointLights.needsUpdate=C,T.pointLightShadows.needsUpdate=C,T.spotLights.needsUpdate=C,T.spotLightShadows.needsUpdate=C,T.rectAreaLights.needsUpdate=C,T.hemisphereLights.needsUpdate=C}function us(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,C,k){const F=ze.get(T);F.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=C,ze.get(T.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,C){const k=ze.get(T);k.__webglFramebuffer=C,k.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(T,C=0,k=0){Z=T,q=C,O=k;let F=null,$=!1,we=!1;if(T){const Te=ze.get(T);if(Te.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),ee.copy(T.viewport),le.copy(T.scissor),Pe=T.scissorTest,Me.viewport(ee),Me.scissor(le),Me.setScissorTest(Pe),Y=-1;return}else if(Te.__webglFramebuffer===void 0)Je.setupRenderTarget(T);else if(Te.__hasExternalTextures)Je.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const je=T.depthTexture;if(Te.__boundDepthTexture!==je){if(je!==null&&ze.has(je)&&(T.width!==je.image.width||T.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(T)}}const De=T.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);const Ge=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ge[C])?F=Ge[C][k]:F=Ge[C],$=!0):T.samples>0&&Je.useMultisampledRTT(T)===!1?F=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[k]:F=Ge,ee.copy(T.viewport),le.copy(T.scissor),Pe=T.scissorTest}else ee.copy(Le).multiplyScalar(_e).floor(),le.copy(ke).multiplyScalar(_e).floor(),Pe=Ne;if(k!==0&&(F=V),Me.bindFramebuffer(B.FRAMEBUFFER,F)&&Me.drawBuffers(T,F),Me.viewport(ee),Me.scissor(le),Me.setScissorTest(Pe),$){const Te=ze.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+C,Te.__webglTexture,k)}else if(we){const Te=C;for(let De=0;De<T.textures.length;De++){const Ge=ze.get(T.textures[De]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+De,Ge.__webglTexture,k,Te)}}else if(T!==null&&k!==0){const Te=ze.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,k)}Y=-1};function Li(T){const C=ze.get(T);return(C.__readFormat!==T.format||C.__readType!==T.type)&&(C.__readFormat=T.format,C.__readType=T.type,C.__formatReadable=Ke.textureFormatReadable(T.format),C.__typeReadable=Ke.textureTypeReadable(T.type)),C}this.readRenderTargetPixels=function(T,C,k,F,$,we,Ue,Te=0){if(!(T&&T.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De){Me.bindFramebuffer(B.FRAMEBUFFER,De);try{const Ge=T.textures[Te],je=Ge.format,lt=Ge.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);const He=Li(Ge);if(He.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=T.width-F&&k>=0&&k<=T.height-$&&B.readPixels(C,k,F,$,ce.convert(je),ce.convert(lt),we)}finally{const Ge=Z!==null?ze.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,C,k,F,$,we,Ue,Te=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue],Array.isArray(De)&&(De=De[0])),De)if(C>=0&&C<=T.width-F&&k>=0&&k<=T.height-$){Me.bindFramebuffer(B.FRAMEBUFFER,De);const Ge=T.textures[Te],je=Ge.format,lt=Ge.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);const He=Li(Ge);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,we.byteLength,B.STREAM_READ),B.readPixels(C,k,F,$,ce.convert(je),ce.convert(lt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const nn=Z!==null?ze.get(Z).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,nn);const It=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await L1(B,It,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,we),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(It),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,C=null,k=0){const F=Math.pow(2,-k),$=Math.floor(T.image.width*F),we=Math.floor(T.image.height*F),Ue=C!==null?C.x:0,Te=C!==null?C.y:0;Je.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,k,0,0,Ue,Te,$,we),Me.unbindTexture()},this.copyTextureToTexture=function(T,C,k=null,F=null,$=0,we=0){let Ue,Te,De,Ge,je,lt,He,ut,nn;const It=T.isCompressedTexture?T.mipmaps[we]:T.image;if(k!==null)Ue=k.max.x-k.min.x,Te=k.max.y-k.min.y,De=k.isBox3?k.max.z-k.min.z:1,Ge=k.min.x,je=k.min.y,lt=k.isBox3?k.min.z:0;else{const St=Math.pow(2,-$);Ue=Math.floor(It.width*St),Te=Math.floor(It.height*St),T.isDataArrayTexture?De=It.depth:T.isData3DTexture?De=Math.floor(It.depth*St):De=1,Ge=0,je=0,lt=0}F!==null?(He=F.x,ut=F.y,nn=F.z):(He=0,ut=0,nn=0);const Pt=ce.convert(C.format),Ln=ce.convert(C.type);let qe;C.isData3DTexture?(Je.setTexture3D(C,0),qe=B.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Je.setTexture2DArray(C,0),qe=B.TEXTURE_2D_ARRAY):(Je.setTexture2D(C,0),qe=B.TEXTURE_2D),Me.activeTexture(B.TEXTURE0),Me.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,C.flipY),Me.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),Me.pixelStorei(B.UNPACK_ALIGNMENT,C.unpackAlignment);const Hn=Me.getParameter(B.UNPACK_ROW_LENGTH),wt=Me.getParameter(B.UNPACK_IMAGE_HEIGHT),fs=Me.getParameter(B.UNPACK_SKIP_PIXELS),Dn=Me.getParameter(B.UNPACK_SKIP_ROWS),Cl=Me.getParameter(B.UNPACK_SKIP_IMAGES);Me.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),Me.pixelStorei(B.UNPACK_SKIP_ROWS,je),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,lt);const Dr=T.isDataArrayTexture||T.isData3DTexture,hs=C.isDataArrayTexture||C.isData3DTexture;if(T.isDepthTexture){const St=ze.get(T),yn=ze.get(C),Di=ze.get(St.__renderTarget),Ht=ze.get(yn.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,Di.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let pn=0;pn<De;pn++)Dr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,$,lt+pn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.get(C).__webglTexture,we,nn+pn)),B.blitFramebuffer(Ge,je,Ge+Ue,je+Te,He,ut,He+Ue,ut+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if($!==0||T.isRenderTargetTexture||ze.has(T)){const St=ze.get(T),yn=ze.get(C);Me.bindFramebuffer(B.READ_FRAMEBUFFER,D),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let Di=0;Di<De;Di++)Dr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.__webglTexture,$,lt+Di):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,St.__webglTexture,$),hs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,we,nn+Di):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,we),$!==0?B.blitFramebuffer(Ge,je,Ge+Ue,je+Te,He,ut,He+Ue,ut+Te,B.COLOR_BUFFER_BIT,B.NEAREST):hs?B.copyTexSubImage3D(qe,we,He,ut,nn+Di,Ge,je,Ue,Te):B.copyTexSubImage2D(qe,we,He,ut,Ge,je,Ue,Te);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else hs?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(qe,we,He,ut,nn,Ue,Te,De,Pt,Ln,It.data):C.isCompressedArrayTexture?B.compressedTexSubImage3D(qe,we,He,ut,nn,Ue,Te,De,Pt,It.data):B.texSubImage3D(qe,we,He,ut,nn,Ue,Te,De,Pt,Ln,It):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,we,He,ut,Ue,Te,Pt,Ln,It.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,we,He,ut,It.width,It.height,Pt,It.data):B.texSubImage2D(B.TEXTURE_2D,we,He,ut,Ue,Te,Pt,Ln,It);Me.pixelStorei(B.UNPACK_ROW_LENGTH,Hn),Me.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),Me.pixelStorei(B.UNPACK_SKIP_PIXELS,fs),Me.pixelStorei(B.UNPACK_SKIP_ROWS,Dn),Me.pixelStorei(B.UNPACK_SKIP_IMAGES,Cl),we===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&B.generateMipmap(qe),Me.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&Je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Je.setTextureCube(T,0):T.isData3DTexture?Je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Je.setTexture2DArray(T,0):Je.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){q=0,O=0,Z=null,Me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}class W2 extends Al{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new En;e.deleteAttribute("uv");const t=new jt({side:Zn}),n=new jt,r=new jr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Ye(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new rT(e,n,6),a=new vn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Ye(e,xo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Ye(e,xo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Ye(e,xo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new Ye(e,xo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new Ye(e,xo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new Ye(e,xo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function xo(i){return new GT({color:0,emissive:16777215,emissiveIntensity:i})}Xt.registerPlugin(ot);function cs(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function X2(i,e){let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ko(i){return typeof i=="string"&&/^(\/(?!\/)|https?:\/\/|#)/i.test(i)?i:"#"}function qp(i){try{const e=new vl(i),t=new W2,n=e.fromScene(t,.04);return t.dispose(),e.dispose(),n}catch{return null}}function bS(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.16)":"rgba(20,20,20,0.16)",e.fillRect(0,n,256,2);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.14)":"rgba(15,15,15,0.14)",e.fillRect(n,0,2,256);const t=new Zv(i);return t.wrapS=fl,t.wrapT=fl,t.repeat.set(7,7),t}function q2(i,e,t,n="#5E6B3A",r="linen"){const s=new Tn,o=new it(n||"#5E6B3A"),a=e(new or({color:o.clone(),roughness:.82,metalness:.02,sheen:.35,sheenRoughness:.72,sheenColor:new it(15722458),clearcoat:0,bumpMap:t||null,bumpScale:.036,roughnessMap:t||null})),l=e(new or({color:15722458,roughness:.72,metalness:.02,sheen:.4,bumpMap:t||null,bumpScale:.015})),c=e(new or({color:4928294,roughness:.32,metalness:.06,clearcoat:.48,clearcoatRoughness:.2})),u=e(new jt({color:14268812,roughness:.18,metalness:.9})),f=e(new jt({color:1841174,roughness:.28,metalness:.25})),d=new Tn;d.position.set(0,.95,0),s.add(d);const h=new Tn;h.position.set(0,-.95,0),d.add(h);const m=new Hc([new W(-.46,.56,0),new W(-.22,.68,.02),new W(0,.75,0),new W(.22,.68,.02),new W(.46,.56,0)]),_=new Ye(i(new Ka(m,28,.028,12,!1)),c);h.add(_);const p=new Hc([new W(0,.75,0),new W(0,.94,0),new W(.06,1.07,0),new W(-.04,1.15,0),new W(-.09,1.04,0)]),g=new Ye(i(new Ka(p,22,.017,10,!1)),u);h.add(g);const v=new Gc;v.moveTo(-.46,-.78),v.lineTo(.46,-.78),v.quadraticCurveTo(.41,-.42,.34,-.14),v.quadraticCurveTo(.41,.18,.48,.46),v.quadraticCurveTo(.46,.6,.2,.67),v.lineTo(.11,.72),v.lineTo(0,.54),v.lineTo(-.11,.72),v.lineTo(-.2,.67),v.quadraticCurveTo(-.46,.6,-.48,.46),v.quadraticCurveTo(-.41,.18,-.34,-.14),v.quadraticCurveTo(-.41,-.42,-.46,-.78);const y=i(new $a(v,{depth:.22,bevelEnabled:!0,bevelThickness:.055,bevelSize:.036,bevelSegments:4,curveSegments:16}));y.translate(0,0,-.11);const S=new Ye(y,a);h.add(S);const E=new Gc;E.moveTo(-.14,.2),E.lineTo(.14,.2),E.lineTo(.16,.68),E.quadraticCurveTo(0,.6,-.16,.68),E.closePath();const w=i(new $a(E,{depth:.05,bevelEnabled:!0,bevelThickness:.015,bevelSize:.01,bevelSegments:2}));w.translate(0,0,.125),h.add(new Ye(w,l)),[-1,1].forEach(O=>{const Z=new Gc;Z.moveTo(0,.16),Z.lineTo(O*.15,.69),Z.lineTo(O*.25,.56),Z.lineTo(O*.19,.45),Z.lineTo(O*.22,.36),Z.lineTo(O*.04,.14),Z.closePath();const Y=i(new $a(Z,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2}));Y.translate(0,0,.155),h.add(new Ye(Y,a))});const x=i(new xn(.165,.042,12,24,Math.PI*1.15)),M=new Ye(x,a);M.rotation.set(Math.PI*.52,0,-Math.PI*.075),M.position.set(0,.69,.01),h.add(M);const R=i(new br(.115,.11,.11,18)),A=i(new br(.018,.018,.012,12));[-1,1].forEach(O=>{const Z=new Hc([new W(O*.44,.52,0),new W(O*.58,.22,.03),new W(O*.62,-.08,.07),new W(O*.6,-.34,.11)]),Y=i(new Ka(Z,22,.112,14,!1)),L=new Ye(Y,a);L.scale.set(1,1,.88),h.add(L);const ee=new Ye(R,a);ee.position.set(O*.6,-.36,.115),ee.rotation.z=O*.06,ee.scale.set(1,1,.88),h.add(ee);const le=new Ye(A,u);le.rotation.x=Math.PI*.5,le.position.set(O*.6,-.36,.215),h.add(le)});const N=i(new En(.17,.18,.035)),I=i(new En(.185,.045,.042));[-.22,.22].forEach(O=>{const Z=new Ye(N,a);Z.position.set(O,.12,.155),h.add(Z);const Y=new Ye(I,a);Y.position.set(O,.21,.16),h.add(Y)});const V=i(new br(.028,.028,.02,16));[.06,-.18,-.42].forEach(O=>{const Z=new Ye(V,f);Z.rotation.x=Math.PI*.5,Z.position.set(0,O,.172),h.add(Z)});const D=O=>{O==="silk"?(a.roughness=.26,a.metalness=.14,a.sheen=.92,a.sheenRoughness=.22,a.clearcoat=.56,a.clearcoatRoughness=.16,a.bumpScale=.008):O==="velvet"?(a.roughness=.94,a.metalness=0,a.sheen=1,a.sheenRoughness=.44,a.clearcoat=0,a.bumpScale=.024):(a.roughness=.82,a.metalness=.02,a.sheen=.35,a.sheenRoughness=.72,a.clearcoat=0,a.bumpScale=.036),a.needsUpdate=!0};return D(r),{group:s,garmentMat:a,setColor:(O,Z=!1)=>{try{o.set(O||"#5E6B3A"),Z&&(a.color.copy(o),a.sheenColor.copy(o).lerp(new it(15722458),.55))}catch{o.set("#5E6B3A")}},setFabric:D,update:(O,Z=.1)=>{a.color.lerp(o,Z),a.sheenColor.copy(a.color).lerp(new it(15722458),.52),d.rotation.z=Math.sin(O*1.45)*.038,d.rotation.y=Math.sin(O*.9)*.14,s.position.y=Math.sin(O*1.55)*.03}}}function Y2(i,e,t,{width:n=9.5,height:r=5,segX:s=44,segY:o=20,initialHex:a="#B5502F"}={}){const l=i(new Tr(n,r,s,o)),c=new Float32Array(l.attributes.position.array),u=new it(a||"#B5502F"),f=e(new or({color:u.clone(),roughness:.3,metalness:.1,sheen:.95,sheenRoughness:.28,sheenColor:new it(14268812),clearcoat:.38,clearcoatRoughness:.22,bumpMap:t||null,bumpScale:.012,side:Fi,transparent:!0,opacity:.82}));return{mesh:new Ye(l,f),mat:f,setColor:(_,p=!1)=>{try{u.set(_||"#B5502F"),p&&f.color.copy(u)}catch{u.set("#B5502F")}},update:(_,p=0,g=0)=>{f.color.lerp(u,.05);const v=l.attributes.position,y=v.array,S=v.count;for(let E=0;E<S;E+=1){const w=E*3,x=c[w],M=c[w+1],R=Math.sin(x*.85+_*1.55)*.24,A=Math.cos(M*1.15-_*1.2)*.16,N=Math.sin((x+M)*.55+_*.95)*.12,I=Math.exp(-((x*.22-p)**2+(M*.32-g)**2))*.34;y[w+2]=c[w+2]+R+A+N+I}v.needsUpdate=!0,l.computeVertexNormals()}}}function Yp(i,e,{width:t=1.62,height:n=2.16,brassMat:r,espressoMat:s,photoMat:o,backPlaqueMat:a=null,modelIndex:l=0,withHook:c=!1}){const u=new Tn,f=[],d=e(new or({color:16777215,roughness:.05,metalness:.04,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.13,depthWrite:!1})),h=new Ye(i(new Tr(t-.12,n-.12)),o);h.position.z=.026,h.userData.modelIndex=l,u.add(h),f.push(h);const m=new Ye(i(new En(t-.06,n-.06,.07)),s);if(m.position.z=-.02,m.userData.modelIndex=l,u.add(m),f.push(m),a){const w=new Ye(i(new Tr(t-.18,n-.18)),a);w.rotation.y=Math.PI,w.position.z=-.062,w.userData.modelIndex=l,u.add(w),f.push(w)}const _=.055,p=.12,g=new Ye(i(new En(t,_,p)),r);g.position.set(0,(n-_)/2,.01),g.userData.modelIndex=l,u.add(g);const v=new Ye(i(new En(t,_,p)),r);v.position.set(0,-(n-_)/2,.01),v.userData.modelIndex=l,u.add(v);const y=new Ye(i(new En(_,n-_*2,p)),r);y.position.set(-(t-_)/2,0,.01),y.userData.modelIndex=l,u.add(y);const S=new Ye(i(new En(_,n-_*2,p)),r);S.position.set((t-_)/2,0,.01),S.userData.modelIndex=l,u.add(S),f.push(g,v,y,S);const E=new Ye(i(new Tr(t-.09,n-.09)),d);if(E.position.z=.068,u.add(E),c){const w=new Ye(i(new br(.018,.018,.22,10)),r);w.position.set(0,n/2+.11,.01),u.add(w);const x=new Ye(i(new xn(.075,.016,10,20,Math.PI*1.25)),r);x.position.set(0,n/2+.25,.01),x.rotation.z=-Math.PI*.12,u.add(x)}return{group:u,hitMeshes:f}}function $2(i,e,t){const n=document.createElement("canvas");n.width=512,n.height=680;const r=n.getContext("2d");if(!r)return null;r.fillStyle="#262220",r.fillRect(0,0,n.width,n.height),r.strokeStyle="#D9B98C",r.lineWidth=6,r.strokeRect(22,22,n.width-44,n.height-44),r.lineWidth=2,r.strokeRect(36,36,n.width-72,n.height-72),r.textAlign="center",r.fillStyle="#D9B98C",r.font="700 22px Cairo, sans-serif",r.fillText("SADEEM ATELIER",n.width/2,118),r.fillStyle="#B5502F",r.fillRect(n.width/2-58,146,116,4),r.fillStyle="#EFE7DA",r.font="600 20px Cairo, sans-serif",r.fillText((e||"سَديم للأزياء").slice(0,28),n.width/2,200);const o=(i||"قطعة أتيليه سَديم").trim().split(/\s+/),a=[];let l="";r.font="700 32px Cairo, sans-serif",o.forEach(u=>{const f=l?`${l} ${u}`:u;r.measureText(f).width>380&&l?(a.push(l),l=u):l=f}),l&&a.push(l),r.fillStyle="#FFFFFF",a.slice(0,2).forEach((u,f)=>{r.fillText(u,n.width/2,310+f*48)}),t&&(r.fillStyle="#B5502F",r.fillRect(n.width/2-120,456,240,62),r.fillStyle="#FFFFFF",r.font="800 26px Cairo, sans-serif",r.fillText(t,n.width/2,496)),r.fillStyle="rgba(217, 185, 140, 0.72)",r.font="600 18px Cairo, sans-serif",r.fillText("خامات طبيعية منتقاة · إصدار محدود",n.width/2,594);const c=new Zv(n);return c.colorSpace=fn,c}function K2(){const i=document.querySelector("[data-fashion-tunnel-stage]");if(!i||i.dataset.tunnelBound==="1")return;i.dataset.tunnelBound="1";const e=cs(),t=window.matchMedia("(pointer: coarse)").matches,n=i.querySelector("[data-tunnel-canvas]"),r=i.querySelector("[data-tunnel-fallback]"),s=(r==null?void 0:r.querySelector("img"))??null,o=i.querySelector("[data-tunnel-intro]"),a=Array.from(i.querySelectorAll("[data-tunnel-stop]")),l=i.querySelector("[data-tunnel-prev]"),c=i.querySelector("[data-tunnel-next]"),u=i.querySelector("[data-tunnel-counter]"),f=i.querySelector("[data-tunnel-progress]"),d=i.querySelector("[data-tunnel-tag]"),h=i.querySelector("[data-tunnel-title]"),m=i.querySelector("[data-tunnel-pieces]"),_=i.querySelector("[data-tunnel-price]"),p=i.querySelector("[data-tunnel-link]"),g=document.querySelector("[data-sticky-quick-buy]"),v=document.querySelector("[data-sticky-color-dot]"),y=document.querySelector("[data-sticky-title]"),S=document.querySelector("[data-sticky-color-name]"),E=document.querySelector("[data-sticky-price]"),w=document.querySelector("[data-sticky-buy-link]"),x=a.map(C=>({title:C.dataset.title||"",tag:C.dataset.tag||"",pieces:C.dataset.pieces||"",price:C.dataset.price||"",colorHex:C.dataset.colorHex||"#5E6B3A",colorName:C.dataset.colorName||"",image:C.dataset.image||"",url:C.dataset.url||"#"}));if(!x.length)return;const M=x.length;let R=0;const A=C=>{const k=Math.max(0,Math.min(M-1,C));R=k;const F=x[k],$=Ko(F.url);a.forEach((we,Ue)=>{const Te=Ue===k;we.dataset.active=Te?"1":"0",we.setAttribute("aria-pressed",Te?"true":"false")}),d&&(d.textContent=F.tag),h&&(h.textContent=F.title),m&&(m.textContent=F.pieces),_&&(_.textContent=F.price),p&&p.setAttribute("href",$),u&&(u.textContent=`${String(k+1).padStart(2,"0")} / ${String(M).padStart(2,"0")}`),v&&(v.style.backgroundColor=F.colorHex),y&&(y.textContent=F.title),S&&(S.textContent=F.colorName),E&&(E.textContent=F.price),w&&w.setAttribute("href",$),s&&r&&!r.classList.contains("hidden")&&(F.image&&(s.src=F.image),s.alt=F.title)};A(0);const N=()=>{n&&(n.classList.add("hidden"),n.classList.remove("showroom-3d-viewport"));const C=k=>{const F=Math.max(0,Math.min(M-1,k));A(F),f&&(f.style.transform=`scaleX(${((F+1)/M).toFixed(3)})`)};a.forEach((k,F)=>{k.addEventListener("click",()=>C(F))}),l==null||l.addEventListener("click",()=>C(R-1)),c==null||c.addEventListener("click",()=>C(R+1))};if(!n||n.dataset.canvasBound==="1"){N();return}let I,V=null;try{I=new Bu({alpha:!1,antialias:!0,powerPreference:"high-performance"})}catch{N();return}n.dataset.canvasBound="1",r&&r.classList.add("hidden");const D=new Al;D.background=new it(1775381),D.fog=new Np(1775381,.036);const z=qp(I);z&&(D.environment=z.texture,D.environmentIntensity=.85);const q=Math.max(n.clientWidth,1),O=Math.max(n.clientHeight,1),Z=new $n(48,q/O,.1,70);let Y=0,L=1;const ee=(C,k)=>{const F=C/Math.max(k,1),$=F<.88;Z.fov=$?Math.min(62,48+(.88-F)*30):48,Y=$?1.05:0,L=$?.6:1,Z.aspect=F,Z.updateProjectionMatrix()};ee(q,O),Z.position.set(.32,.25,3.6+Y),Z.lookAt(0,.08,-8),I.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),I.setSize(q,O),I.outputColorSpace=fn,I.toneMapping=Tl,I.toneMappingExposure=1.08,I.domElement.className="w-full h-full block",I.domElement.setAttribute("aria-label","نفق جاليري سَديم ثلاثي الأبعاد"),n.innerHTML="",n.appendChild(I.domElement),D.add(new Ou(16183526,.82));const le=new Nu(16774372,1.45);le.position.set(2,6,8),D.add(le);const Pe=new jr(16773336,3.2,18);Pe.position.set(0,1.4,2),D.add(Pe);const te=new jr(14268812,3.8,24);te.position.set(0,.6,-24.5),D.add(te);const me=new jr(11882543,2.2,24);me.position.set(0,-1,-12),D.add(me);const Ae=[],be=[],_e=[],Ce=C=>(Ae.push(C),C),$e=C=>(be.push(C),C),Le=$e(new jt({color:14268812,roughness:.2,metalness:.88})),ke=$e(new jt({color:2367004,roughness:.4,metalness:.24})),Ne=$e(new jt({color:14268812,emissive:14268812,emissiveIntensity:.62,roughness:.22,metalness:.6})),ne=new Ye(Ce(new Tr(14,44)),$e(new or({color:1512209,roughness:.14,metalness:.28,clearcoat:.82,clearcoatRoughness:.12})));ne.rotation.x=-Math.PI*.5,ne.position.set(0,-2.05,-12),D.add(ne);const pe=Ce(new En(.055,.02,38));[-1.78,1.78].forEach(C=>{const k=new Ye(pe,Ne);k.position.set(C,-2.03,-12),D.add(k)});const he=new Ye(Ce(new En(.08,.015,38)),$e(new jt({color:11882543,emissive:11882543,emissiveIntensity:.52,roughness:.3})));he.position.set(0,-2.035,-12),D.add(he);const H=Ce(new xn(3.5,.13,14,56,Math.PI)),ye=Ce(new xn(3.26,.036,12,56,Math.PI)),We=Ce(new En(.24,2.65,.24)),Oe=Ce(new En(7,.02,.045));for(let C=0;C<7;C+=1){const k=1.6-C*5,F=new Tn;F.position.set(0,0,k);const $=new Ye(H,ke);$.position.y=.55,F.add($);const we=new Ye(ye,Ne);we.position.y=.55,F.add(we),[-3.5,3.5].forEach(Te=>{const De=new Ye(We,ke);De.position.set(Te,-.75,0),F.add(De)});const Ue=new Ye(Oe,Le);Ue.position.set(0,-2.03,0),F.add(Ue),D.add(F)}const Fe=new Tn;Fe.position.set(0,.2,-24.5),D.add(Fe);const Xe=new Ye(Ce(new xn(1.35,.03,12,64)),Ne);Fe.add(Xe);const Ze=new Ye(Ce(new Iu(.42,0)),$e(new or({color:14268812,metalness:.9,roughness:.16,emissive:11882543,emissiveIntensity:.28})));Fe.add(Ze);const B=130,et=new Float32Array(B*3);for(let C=0;C<B;C+=1)et[C*3]=(C*73%100/100-.5)*6.4,et[C*3+1]=(C*41%100/100-.35)*4,et[C*3+2]=4-C/B*30;const Qe=Ce(new Qn);Qe.setAttribute("position",new sr(et,3));const Ke=new Kv(Qe,$e(new Fp({color:14268812,size:.052,transparent:!0,opacity:.68})));D.add(Ke);const Me=[3.6,-1.2,-6,-10.8,-16.8],at=[.35,-.35,.35,-.35,0],ze=[.95,-.95,.95,-.95,0],Je=[-2.4,-7.2,-12,-16.8,-21.2],P=new Vp,b=[],J=[],ge=[];let ie=!1,ve=!1,Ee=!0;const Q=()=>{ie||I.render(D,Z)};x.forEach((C,k)=>{const F=k===M-1,$=k%2===0?1:-1,we=F?0:$*1.72,Ue=F?.14:.08,Te=-1.4-k*4.8,De=F?0:-$*.28,Ge=$e(new jt({color:16183526,roughness:.28,metalness:.05}));C.image&&P.load(C.image,ut=>{if(ie){ut.dispose();return}ut.colorSpace=fn,_e.push(ut),Ge.map=ut,Ge.color.setHex(16777215),Ge.needsUpdate=!0,e&&Q()});const je=Yp(Ce,$e,{width:F?2.18:1.98,height:F?2.9:2.66,brassMat:Le,espressoMat:ke,photoMat:Ge,modelIndex:k});je.group.position.set(we,Ue,Te),je.group.rotation.y=De,D.add(je.group),ge.push({group:je.group,baseY:Ue}),b.push(...je.hitMeshes);const lt=$e(new jt({color:14268812,emissive:11882543,emissiveIntensity:k===0?.9:.15,roughness:.28}));J.push(lt);const He=new Ye(Ce(new xn(.95,.022,10,48)),lt);He.rotation.x=Math.PI*.5,He.position.set(we,-2.02,Te),D.add(He)});const re=C=>{J.forEach((k,F)=>{k.emissiveIntensity=F===C?.95:.15})};let Se=0,U=0,X=0,K=0,ue=0,ce=0,de=0,fe=!1,xe=!1;const se=performance.now(),G=new dS,oe=new Ie,j=(C,k)=>{const F=Math.max(0,Math.min(C.length-1,k*(C.length-1))),$=Math.floor(F),we=Math.min(C.length-1,$+1),Ue=F-$;return C[$]+(C[we]-C[$])*Ue},Re=C=>{const k=j(Me,C)+Y,F=j(at,C)*L+X*.48,$=.22+K*.26;Z.position.set(F,$,k);const we=j(ze,C)*L+X*.28,Ue=.05+K*.18,Te=Math.min(j(Je,C),k-3.5);if(Z.lookAt(we,Ue,Te),Pe.position.set(F*.5,1.4,k-2.6),o&&(o.style.opacity=C>.08||Se>.08?"0":"1"),f){const De=Math.max(.2,Math.min(1,(C*(M-1)+1)/M));f.style.transform=`scaleX(${De.toFixed(3)})`}},tt=C=>{const k=Math.max(0,Math.min(M-1,C)),F=M>1?k/(M-1):0;xe=!0,A(k),re(k),Se=F,o&&(o.style.opacity=F>.08?"0":"1"),e&&(U=F,Re(U),Q())},nt=a.map((C,k)=>{const F=()=>tt(k);return C.addEventListener("click",F),{btn:C,handler:F}}),Et=()=>tt(R-1),Dt=()=>tt(R+1);l==null||l.addEventListener("click",Et),c==null||c.addEventListener("click",Dt);const Tt=C=>{if(t)return;const k=n.getBoundingClientRect();!k.width||!k.height||(X=((C.clientX-k.left)/k.width-.5)*2,K=-((C.clientY-k.top)/k.height-.5)*2)};n.addEventListener("pointermove",Tt,{passive:!0});const Mt=C=>{fe=!0,ue=C.clientX,ce=C.clientY,de=0},gt=C=>{if(!fe)return;const k=C.clientX-ue,F=C.clientY-ce;de=Math.max(de,Math.hypot(k,F))},Ft=C=>{var $,we,Ue,Te;if(!fe)return;fe=!1;const k=C.clientX-ue,F=C.clientY-ce;if(Math.abs(k)>42&&Math.abs(k)>Math.abs(F)*1.4){tt(k<0?R+1:R-1);return}if(de<8){const De=I.domElement.getBoundingClientRect();if(De.width&&De.height){oe.x=(C.clientX-De.left)/De.width*2-1,oe.y=-((C.clientY-De.top)/De.height)*2+1,G.setFromCamera(oe,Z);const je=(Ue=(we=($=G.intersectObjects(b,!1)[0])==null?void 0:$.object)==null?void 0:we.userData)==null?void 0:Ue.modelIndex;if(typeof je=="number")if(je===R){const lt=Ko((Te=x[R])==null?void 0:Te.url);lt!=="#"&&(window.location.href=lt)}else tt(je)}}},vt=()=>{fe=!1};I.domElement.addEventListener("pointerdown",Mt),I.domElement.addEventListener("pointermove",gt),I.domElement.addEventListener("pointerup",Ft),I.domElement.addEventListener("pointercancel",vt);let ln=0,Cn=0;const Nt=()=>{xe=!1},zt=C=>{var F;const k=(F=C.touches)==null?void 0:F[0];k&&(ln=k.clientX,Cn=k.clientY)},Jt=C=>{var we;if(!xe)return;const k=(we=C.touches)==null?void 0:we[0];if(!k)return;const F=Math.abs(k.clientX-ln),$=Math.abs(k.clientY-Cn);$>18&&$>F*1.4&&(xe=!1)};window.addEventListener("wheel",Nt,{passive:!0}),window.addEventListener("touchstart",zt,{passive:!0}),window.addEventListener("touchmove",Jt,{passive:!0});const Pn=C=>{const k=ot.create({trigger:i,start:C,end:"bottom top",scrub:.5,invalidateOnRefresh:!0,onUpdate:F=>{if(xe)return;Se=F.progress;const $=Math.min(M-1,Math.round(F.progress*(M-1)));$!==R&&(A($),re($))}});return()=>{k.kill()}},Wi=Xt.matchMedia();Wi.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>Pn("top 140px")),Wi.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)",()=>Pn("top 100px"));const kt=()=>{if(ie)return;const C=Math.max(n.clientWidth,1),k=Math.max(n.clientHeight,1);ee(C,k),I.setSize(C,k),Re(U),e&&Q()};window.addEventListener("resize",kt,{passive:!0});const Ot=new IntersectionObserver(C=>{var k;Ee=!!((k=C[0])!=null&&k.isIntersecting),g&&(g.classList.toggle("opacity-0",Ee),g.classList.toggle("pointer-events-none",Ee),g.classList.toggle("translate-y-3",Ee)),Ee&&!ve&&!e&&!ie&&V===null&&T()},{threshold:.05});Ot.observe(i);const jn=()=>{ie||(ie=!0,V!==null&&(cancelAnimationFrame(V),V=null),Ot.disconnect(),Wi.revert(),nt.forEach(({btn:C,handler:k})=>C.removeEventListener("click",k)),l==null||l.removeEventListener("click",Et),c==null||c.removeEventListener("click",Dt),n.removeEventListener("pointermove",Tt),I.domElement.removeEventListener("pointerdown",Mt),I.domElement.removeEventListener("pointermove",gt),I.domElement.removeEventListener("pointerup",Ft),I.domElement.removeEventListener("pointercancel",vt),window.removeEventListener("wheel",Nt),window.removeEventListener("touchstart",zt),window.removeEventListener("touchmove",Jt),window.removeEventListener("resize",kt),window.removeEventListener("pagehide",Lr),window.removeEventListener("pageshow",us),Ae.forEach(C=>C.dispose()),be.forEach(C=>C.dispose()),_e.forEach(C=>C.dispose()),z==null||z.dispose(),I.dispose())},Lr=C=>{if(C.persisted){ve=!0,V!==null&&(cancelAnimationFrame(V),V=null);return}jn()},us=C=>{C.persisted&&!ie&&(ve=!1,kt(),Ee&&!e&&V===null&&T())};if(window.addEventListener("pagehide",Lr),window.addEventListener("pageshow",us),e){Re(0),Q();return}let Li=performance.now();function T(){if(!Ee||ve||ie){V=null;return}const C=performance.now(),k=Math.min(Math.max((C-Li)*.001,.008),.06);Li=C;const F=(C-se)*.001,$=1-Math.exp(-8.5*k);U+=(Se-U)*$,Re(U),ge.forEach(({group:we,baseY:Ue},Te)=>{we.position.y=Ue+Math.sin(F*1.45+Te*1.1)*.045}),Xe.rotation.z=F*.35,Ze.rotation.y=F*.85,Ze.rotation.x=Math.sin(F*.9)*.25,Ke.rotation.z=Math.sin(F*.22)*.04,I.render(D,Z),V=requestAnimationFrame(T)}T()}function J2(){const i=document.querySelector("[data-curtain-stage]");if(!i||i.dataset.curtainBound==="1")return;i.dataset.curtainBound="1";const e=i.querySelector("[data-curtain-left]"),t=i.querySelector("[data-curtain-right]"),n=i.querySelector("[data-curtain-overlay]"),r=i.querySelector("[data-curtain-content]"),s=document.querySelector("[data-curtain-toggle]");if(!e||!t||!n||!r)return;const o=c=>{n.style.pointerEvents=c?"none":"auto",i.classList.toggle("is-curtain-open",c),s==null||s.setAttribute("aria-expanded",c?"true":"false")};if(cs()){o(!0),n.style.opacity="0";return}Xt.timeline({scrollTrigger:{trigger:i,start:"top 78%",end:()=>window.innerWidth<768?"top 32%":"center 38%",scrub:.75,invalidateOnRefresh:!0,onUpdate:c=>{o(c.progress>.35)}}}).fromTo(e,{xPercent:0,scaleX:1,rotateY:0},{xPercent:-102,scaleX:.42,rotateY:22,ease:"power2.inOut",duration:1},0).fromTo(t,{xPercent:0,scaleX:1,rotateY:0},{xPercent:102,scaleX:.42,rotateY:-22,ease:"power2.inOut",duration:1},0).fromTo(n,{opacity:1},{opacity:.08,ease:"power2.out",duration:.9},.15).fromTo(r,{scale:.94,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.12);const l=c=>{o(c),Xt.to(e,{xPercent:c?-102:0,scaleX:c?.42:1,rotateY:c?22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(t,{xPercent:c?102:0,scaleX:c?.42:1,rotateY:c?-22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(n,{opacity:c?.08:1,duration:.35,ease:"power2.out",overwrite:"auto"}),Xt.to(r,{scale:c?1:.94,opacity:c?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"})};s==null||s.addEventListener("click",()=>{l(!i.classList.contains("is-curtain-open"))}),n.addEventListener("click",()=>{i.classList.contains("is-curtain-open")||l(!0)})}function Z2(){const i=document.querySelector("[data-dressing-stage]");if(!i||i.dataset.dressingBound==="1")return;i.dataset.dressingBound="1";const e=i.querySelector("[data-dressing-mirror]"),t=Array.from(i.querySelectorAll("[data-dressing-step]")),n=Array.from(i.querySelectorAll("[data-dressing-card]")),r=Array.from(i.querySelectorAll("[data-dressing-dot]")),s=i.querySelector("[data-dressing-progress]"),o=i.querySelector("[data-dressing-counter]");if(!t.length)return;let a=0,l=null,c=!1,u=window.scrollY;const f=h=>{const m=Math.max(0,Math.min(t.length-1,h));if(a=m,t.forEach((_,p)=>{const g=p===m,v=p<m;_.style.opacity=g?"1":"0",_.style.zIndex=g?"10":v?"4":"1",_.style.transform=g?"perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)":v?"perspective(1100px) translate3d(0, -16px, -48px) scale(0.94) rotateY(10deg)":"perspective(1100px) translate3d(0, 18px, 34px) scale(1.03) rotateY(-10deg)",_.setAttribute("aria-hidden",g?"false":"true")}),n.forEach((_,p)=>{_.dataset.active=p===m?"1":"0"}),r.forEach((_,p)=>{const g=p===m;_.dataset.active=g?"1":"0",_.setAttribute("aria-pressed",g?"true":"false")}),s){const _=(m+1)/t.length;s.style.transform=`scaleX(${_.toFixed(3)})`}if(o){const _=String(m+1).padStart(2,"0"),p=String(t.length).padStart(2,"0");o.textContent=`${_} / ${p}`}};if(f(0),r.forEach((h,m)=>{h.addEventListener("click",()=>{if(l){const _=l.start+(m+.08)/t.length*(l.end-l.start);window.scrollTo({top:_,behavior:"smooth"})}else c=!0,u=window.scrollY,f(m)})}),e){let h=0,m=0,_=!1;e.addEventListener("pointerdown",p=>{_=!0,h=p.clientX,m=p.clientY},{passive:!0}),e.addEventListener("pointerup",p=>{if(!_)return;_=!1;const g=p.clientX-h,v=p.clientY-m;Math.abs(g)>36&&Math.abs(g)>Math.abs(v)*1.25&&(c=!0,u=window.scrollY,f(a+(g<0?1:-1)))},{passive:!0}),e.addEventListener("pointercancel",()=>{_=!1},{passive:!0})}const d=Xt.matchMedia();d.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const h=ot.create({trigger:i,start:"top top",end:"+=210%",pin:!0,scrub:.55,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:m=>{const _=Math.min(t.length-1,Math.floor(m.progress*(t.length-.02)));_!==a&&f(_)}});return l=h,()=>{l=null,h.kill()}}),d.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)",()=>{const h=ot.create({trigger:i,start:"top 65%",end:"bottom 45%",scrub:.35,invalidateOnRefresh:!0,onUpdate:m=>{if(c)if(Math.abs(window.scrollY-u)>120)c=!1;else return;const _=Math.min(t.length-1,Math.floor(m.progress*(t.length-.02)));_!==a&&f(_)}});return()=>{h.kill()}})}function Q2(){const i=document.querySelector("[data-wardrobe-stage]");if(!i||i.dataset.wardrobeBound==="1")return;i.dataset.wardrobeBound="1";const e=i.querySelector("[data-wardrobe-door-left]"),t=i.querySelector("[data-wardrobe-door-right]"),n=i.querySelector("[data-wardrobe-doors-overlay]"),r=i.querySelector("[data-wardrobe-interior]"),s=Array.from(i.querySelectorAll("[data-wardrobe-rack-item]")),o=document.querySelector("[data-wardrobe-toggle]");if(!e||!t||!n||!r)return;if(cs()){i.classList.add("is-wardrobe-open"),n.style.pointerEvents="none",n.style.opacity="0",o==null||o.setAttribute("aria-expanded","true");return}const a=u=>{n.style.pointerEvents=u?"none":"auto",i.classList.toggle("is-wardrobe-open",u),o==null||o.setAttribute("aria-expanded",u?"true":"false")},l=Xt.timeline({scrollTrigger:{trigger:i,start:"top 76%",end:()=>window.innerWidth<768?"top 30%":"center 36%",scrub:.75,invalidateOnRefresh:!0,onUpdate:u=>{a(u.progress>.35)}}});l.fromTo(e,{rotateY:0},{rotateY:-106,ease:"power2.inOut",duration:1},0).fromTo(t,{rotateY:0},{rotateY:106,ease:"power2.inOut",duration:1},0).fromTo(r,{scale:.93,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.1),s.length>0&&l.fromTo(s,{y:28,opacity:.45},{y:0,opacity:1,stagger:.08,ease:"power2.out",duration:.7},.22);const c=u=>{a(u),Xt.to(e,{rotateY:u?-106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(t,{rotateY:u?106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(r,{scale:u?1:.94,opacity:u?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"}),s.length>0&&u&&Xt.to(s,{y:0,opacity:1,stagger:.04,duration:.35,ease:"power2.out",overwrite:"auto"})};o==null||o.addEventListener("click",()=>{c(!i.classList.contains("is-wardrobe-open"))}),n.addEventListener("click",()=>{i.classList.contains("is-wardrobe-open")||c(!0)})}function j2(){if(cs())return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;const o=(l,c,u=1)=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting");const f=Math.max(0,Math.min(1,l)),d=Math.max(0,Math.min(1,c)),h=(f-.5)*(t*2*u),m=(.5-d)*(t*2*u);e.style.transform=`perspective(1100px) rotateX(${m.toFixed(2)}deg) rotateY(${h.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(f*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(d*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(_=>{const p=Number(_.dataset.depthZ||24),g=(f-.5)*(p*.25*u),v=(d-.5)*(p*.25*u);_.style.transform=`translate3d(${g.toFixed(1)}px, ${v.toFixed(1)}px, ${p}px)`})},a=()=>{r!==null&&(cancelAnimationFrame(r),r=null),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(l=>{const c=Number(l.dataset.depthZ||24);l.style.transform=`translate3d(0px, 0px, ${c}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)};e.addEventListener("pointerenter",l=>{l.pointerType!=="touch"&&(s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting"))}),e.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&(r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{const c=e.getBoundingClientRect();!c.width||!c.height||o((l.clientX-c.left)/c.width,(l.clientY-c.top)/c.height,1)}))}),e.addEventListener("pointerleave",l=>{l.pointerType!=="touch"&&a()}),e.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch")return;const c=e.getBoundingClientRect();!c.width||!c.height||o((l.clientX-c.left)/c.width,(l.clientY-c.top)/c.height,.6)},{passive:!0}),e.addEventListener("pointerup",l=>{l.pointerType==="touch"&&a()},{passive:!0}),e.addEventListener("pointercancel",l=>{l.pointerType==="touch"&&a()},{passive:!0})})}function eL(){var se;const i=document.querySelector("[data-product-3d-viewer]");if(!i||i.dataset.viewerBound==="1")return;i.dataset.viewerBound="1";const e=Array.from(i.querySelectorAll("[data-product-3d-mode]")),t=Array.from(i.querySelectorAll("[data-product-3d-fabric]")),n=i.querySelector("[data-product-3d-toggle]"),r=i.querySelector("[data-product-2d-stage]"),s=i.querySelector("[data-product-3d-stage]"),o=i.querySelector("[data-product-3d-canvas]"),a=i.querySelector('[data-product-3d-zoom="in"]'),l=i.querySelector('[data-product-3d-zoom="out"]'),c=i.querySelector("[data-product-3d-spin]"),u=i.querySelector("[data-product-3d-light]"),f=u==null?void 0:u.querySelector("[data-product-3d-light-label]");if(!r||!s||!o)return;const d=cs(),h=((se=i.querySelector("[data-product-2d-stage] img"))==null?void 0:se.getAttribute("src"))||"";let m=Ko(h||i.dataset.initialImage||"");m==="#"&&(m="");let _=i.dataset.initialColor||"#5E6B3A",p="linen",g=0,v="2d",y=!1,S=!1,E=!0,w=!d,x="warm",M=null,R=null,A=null,N=null,I=null,V=null,D=null,z=null,q=null,O=null,Z=null,Y=null,L=null,ee=null,le=null,Pe=null,te=.25,me=.25,Ae=0,be=0,_e=4.85,Ce=4.85,$e=0,Le=4.85,ke=!1,Ne=0,ne=0,pe=null;const he=new Map;let H=null,ye=null;const We=performance.now(),Oe=[],Fe=[],Xe=G=>(Oe.push(G),G),Ze=G=>(Fe.push(G),G),B=()=>{R&&A&&V&&!y&&R.render(A,V)},et=G=>{x=G,L&&ee&&le&&Pe&&(G==="evening"?(L.color.setHex(15722458),L.intensity=.5,ee.intensity=1.25,le.intensity=3.8,Pe.intensity=3.1,A&&(A.environmentIntensity=.5)):(L.color.setHex(16183526),L.intensity=.9,ee.intensity=1.9,le.intensity=2.5,Pe.intensity=1.65,A&&(A.environmentIntensity=.84))),u&&(u.dataset.active=G==="evening"?"1":"0",u.setAttribute("aria-pressed",G==="evening"?"true":"false")),f&&(f.textContent=G==="evening"?"إضاءة سهرة":"إضاءة نهارية"),d&&v!=="2d"&&B()},Qe=G=>{if(!G||y||!H||!O)return;const oe=++g;H.load(G,j=>{if(y||!O||oe!==g){j.dispose();return}Z&&Z.dispose(),j.colorSpace=fn,Z=j,O.map=j,O.color.setHex(16777215),O.needsUpdate=!0,(d||v==="2d")&&B()})},Ke=(G,oe)=>{const j=G/Math.max(oe,1),Re=j<.8;Ce=Re?5.55:4.85,_e=Math.max(3.15,Math.min(6.5,Ce+$e)),V&&(V.fov=Re?44:38,V.aspect=j,V.updateProjectionMatrix())},Me=()=>{if(!R||!V||y||v==="2d")return;const G=Math.max(o.clientWidth,1),oe=Math.max(o.clientHeight,1);Ke(G,oe),R.setSize(G,oe),d&&(Le=_e,V.position.z=Le,B())},at=()=>{const G=Array.from(he.values());return G.length<2?null:Math.hypot(G[1].x-G[0].x,G[1].y-G[0].y)},ze=()=>{me=te,be=Ae,Le=_e,V&&(V.position.z=Le),D&&(D.rotation.y=me,D.rotation.x=be),z&&(z.rotation.y=me,z.rotation.x=be*.6),B()},Je=G=>{var oe,j;he.set(G.pointerId,{x:G.clientX,y:G.clientY}),he.size>=2?(ke=!1,pe=at()):(ke=!0,Ne=G.clientX,ne=G.clientY,pe=null);try{(j=R==null?void 0:(oe=R.domElement).setPointerCapture)==null||j.call(oe,G.pointerId)}catch{}},P=G=>{if(!he.has(G.pointerId))return;if(he.set(G.pointerId,{x:G.clientX,y:G.clientY}),he.size>=2){const Re=at();Re!==null&&pe!==null&&($e=Math.max(-2.1,Math.min(1.65,$e-(Re-pe)*.012)),_e=Math.max(3.15,Math.min(6.5,Ce+$e)),d&&ze()),pe=Re;return}if(!ke)return;const oe=G.clientX-Ne,j=G.clientY-ne;Ne=G.clientX,ne=G.clientY,te+=oe*.011,Ae=Math.max(-.38,Math.min(.38,Ae+j*.005)),d&&ze()},b=G=>{var oe,j;he.delete(G.pointerId),pe=null;try{(j=R==null?void 0:(oe=R.domElement).releasePointerCapture)==null||j.call(oe,G.pointerId)}catch{}if(he.size===1){const[Re]=he.values();ke=!0,Ne=Re.x,ne=Re.y}else ke=!1};function J(){if(!E||S||y||v==="2d"||d){M=null;return}const G=(performance.now()-We)*.001;!ke&&w&&(te+=v==="mannequin"?.0042:.0032),me+=(te-me)*.12,be+=(Ae-be)*.12,Le+=(_e-Le)*.12,V&&(V.position.z=Le),D&&D.visible&&(D.rotation.y=me,D.rotation.x=be),z&&z.visible&&(z.rotation.y=me,z.rotation.x=be*.6,q==null||q.update(G,.1)),B(),M=requestAnimationFrame(J)}const ge=()=>{if(R)return!0;try{R=new Bu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return!1}const G=Math.max(o.clientWidth,1),oe=Math.max(o.clientHeight,1);A=new Al,N=qp(R),N&&(A.environment=N.texture,A.environmentIntensity=.84),I=bS(),V=new $n(38,G/oe,.1,40),Ke(G,oe),Le=_e,V.position.set(0,.1,Le),R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),R.setSize(G,oe),R.outputColorSpace=fn,R.toneMapping=Tl,R.toneMappingExposure=1.06,R.domElement.className="w-full h-full block",o.innerHTML="",o.appendChild(R.domElement),L=new Ou(16183526,.9),A.add(L),ee=new Nu(16774372,1.9),ee.position.set(3,4.5,5),A.add(ee),le=new jr(14268812,2.5,14),le.position.set(3.5,2,-2.5),A.add(le),Pe=new jr(11882543,1.65,14),Pe.position.set(-3.5,-1.5,2.5),A.add(Pe);const j=Ze(new jt({color:14268812,roughness:.2,metalness:.88})),Re=Ze(new jt({color:2235675,roughness:.4,metalness:.22})),tt=new Ye(Xe(new br(1.65,1.82,.16,48)),Ze(new or({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));tt.position.set(0,-1.62,0),A.add(tt);const nt=new Ye(Xe(new xn(1.68,.03,12,72)),j);nt.rotation.x=Math.PI*.5,nt.position.set(0,-1.53,0),A.add(nt);const Et=new Ye(Xe(new xn(1.15,.018,10,60)),Ze(new jt({color:11882543,emissive:11882543,emissiveIntensity:.45})));Et.rotation.x=Math.PI*.5,Et.position.set(0,-1.52,0),A.add(Et);const Dt=new Ye(Xe(new Bp(1.5,3.6,28,1,!0)),Ze(new Yv({color:14268812,transparent:!0,opacity:.05,blending:Ih,depthWrite:!1,side:Fi})));Dt.position.set(0,.22,0),A.add(Dt),D=new Tn,D.position.set(0,.08,0),D.rotation.y=me,A.add(D),O=Ze(new jt({color:16183526,roughness:.3,metalness:.05})),Y=$2(i.dataset.productTitle||"",i.dataset.productBrand||"",i.dataset.productPrice||"");const Tt=Y?Ze(new jt({map:Y,roughness:.32,metalness:.16})):null,Mt=Yp(Xe,Ze,{width:1.98,height:2.58,brassMat:j,espressoMat:Re,photoMat:O,backPlaqueMat:Tt,modelIndex:0});D.add(Mt.group),z=new Tn,z.position.set(0,-.02,0),z.visible=!1,A.add(z),q=q2(Xe,Ze,I,_,p),q.group.scale.set(1.2,1.2,1.2),z.add(q.group);const gt=new Ye(Xe(new xn(1.12,.016,10,64)),j);return gt.rotation.set(Math.PI*.42,.25,0),gt.position.y=.05,z.add(gt),H=new Vp,Qe(m),et(x),R.domElement.addEventListener("pointerdown",Je),R.domElement.addEventListener("pointermove",P),R.domElement.addEventListener("pointerup",b),R.domElement.addEventListener("pointercancel",b),window.addEventListener("resize",Me,{passive:!0}),ye=new IntersectionObserver(Ft=>{var vt;E=!!((vt=Ft[0])!=null&&vt.isIntersecting),E&&v!=="2d"&&!S&&!d&&M===null&&J()},{threshold:.05}),ye.observe(s),!0},ie=n==null?void 0:n.querySelector("[data-product-3d-label]"),ve=G=>{const oe=G==="slab"||G==="mannequin"?G:"2d";if(oe!=="2d"){if(r.classList.add("hidden"),s.classList.remove("hidden"),!ge()){s.classList.add("hidden"),r.classList.remove("hidden"),v="2d";return}v=oe,D&&(D.visible=oe==="slab"),z&&(z.visible=oe==="mannequin"),requestAnimationFrame(()=>{Me(),d?B():M===null&&J()})}else v="2d",M!==null&&(cancelAnimationFrame(M),M=null),s.classList.add("hidden"),r.classList.remove("hidden");e.forEach(j=>{const tt=(j.getAttribute("data-product-3d-mode")||"")===v;j.dataset.active=tt?"1":"0",j.setAttribute("aria-pressed",tt?"true":"false")}),n&&e.length<=1&&(n.dataset.active=v!=="2d"?"1":"0",n.setAttribute("aria-pressed",v!=="2d"?"true":"false"),ie&&(ie.textContent=v!=="2d"?"العودة لعرض الصور":"معاينة 3D تفاعلية (360°)"))},Ee=e.map(G=>{const oe=()=>{const j=G.getAttribute("data-product-3d-mode")||"2d";ve(j)};return G.addEventListener("click",oe),{btn:G,handler:oe}}),Q=()=>{e.length>1||ve(v==="2d"?"slab":"2d")};n&&e.length<=1&&n.addEventListener("click",Q);const re=()=>{$e=Math.max(-2.1,$e-.55),_e=Math.max(3.15,Math.min(6.5,Ce+$e)),d&&V&&(Le=_e,V.position.z=Le,B())},Se=()=>{$e=Math.min(1.65,$e+.55),_e=Math.max(3.15,Math.min(6.5,Ce+$e)),d&&V&&(Le=_e,V.position.z=Le,B())},U=()=>{w=!w,c&&(c.dataset.active=w?"1":"0",c.setAttribute("aria-pressed",w?"true":"false"))};c&&(c.dataset.active=w?"1":"0",c.setAttribute("aria-pressed",w?"true":"false"));const X=()=>{et(x==="warm"?"evening":"warm")},K=t.map(G=>{const oe=()=>{const j=G.getAttribute("data-product-3d-fabric")||"linen";p=j,t.forEach(Re=>{const tt=Re===G;Re.dataset.active=tt?"1":"0",Re.setAttribute("aria-pressed",tt?"true":"false")}),q==null||q.setFabric(j),v!=="mannequin"?ve("mannequin"):d&&B()};return G.addEventListener("click",oe),{btn:G,handler:oe}});a==null||a.addEventListener("click",re),l==null||l.addEventListener("click",Se),c==null||c.addEventListener("click",U),u==null||u.addEventListener("click",X);const ue=G=>{var j;const oe=Ko(((j=G.detail)==null?void 0:j.url)||"");oe==="#"||oe===m||(m=oe,R&&Qe(m))},ce=G=>{var j;const oe=(j=G.detail)==null?void 0:j.hex;typeof oe=="string"&&oe.trim()&&(_=oe.trim(),q==null||q.setColor(_,d),d&&v==="mannequin"&&B())},de=()=>{y||(y=!0,M!==null&&(cancelAnimationFrame(M),M=null),ye==null||ye.disconnect(),Ee.forEach(({btn:G,handler:oe})=>G.removeEventListener("click",oe)),K.forEach(({btn:G,handler:oe})=>G.removeEventListener("click",oe)),n&&e.length<=1&&n.removeEventListener("click",Q),a==null||a.removeEventListener("click",re),l==null||l.removeEventListener("click",Se),c==null||c.removeEventListener("click",U),u==null||u.removeEventListener("click",X),window.removeEventListener("sadeem:product-image-change",ue),window.removeEventListener("sadeem:product-color-change",ce),window.removeEventListener("resize",Me),window.removeEventListener("pagehide",fe),window.removeEventListener("pageshow",xe),R&&(R.domElement.removeEventListener("pointerdown",Je),R.domElement.removeEventListener("pointermove",P),R.domElement.removeEventListener("pointerup",b),R.domElement.removeEventListener("pointercancel",b),Oe.forEach(G=>G.dispose()),Fe.forEach(G=>G.dispose()),Z==null||Z.dispose(),Y==null||Y.dispose(),I==null||I.dispose(),N==null||N.dispose(),R.dispose()))},fe=G=>{if(G.persisted){S=!0,M!==null&&(cancelAnimationFrame(M),M=null);return}de()},xe=G=>{G.persisted&&!y&&(S=!1,Me(),v!=="2d"&&E&&!d&&M===null&&J())};window.addEventListener("sadeem:product-image-change",ue),window.addEventListener("sadeem:product-color-change",ce),window.addEventListener("pagehide",fe),window.addEventListener("pageshow",xe),window.location.hash==="#stage-3d"&&ve("slab")}function tL(){const i=document.querySelector("[data-atelier-banner-3d]");if(!i||i.dataset.bannerBound==="1"||cs()||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new Bu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.bannerBound="1";const n=window.matchMedia("(pointer: coarse)").matches,r=new Al,s=Math.max(i.clientWidth,1),o=Math.max(i.clientHeight,1),a=new $n(40,s/o,.1,60);a.position.set(0,0,5.8),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(s,o),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement),r.add(new Ou(16183526,1.25));const l=new Nu(14268812,1.8);l.position.set(-2,4,4),r.add(l);const c=new Tn;r.add(c);const u=le=>{le<768?(c.position.set(0,0,0),c.scale.setScalar(.84),a.position.z=6.4):(c.position.set(-1.55,0,0),c.scale.setScalar(1),a.position.z=5.8)};u(s);const f=new xn(1.45,.028,14,80),d=new jt({color:14268812,roughness:.28,metalness:.55,transparent:!0,opacity:.72}),h=new Ye(f,d);h.rotation.set(Math.PI*.25,Math.PI*.18,0),c.add(h);const m=new xn(1.1,.018,12,68),_=new jt({color:11882543,roughness:.35,metalness:.3,transparent:!0,opacity:.65}),p=new Ye(m,_);p.rotation.set(-Math.PI*.3,-Math.PI*.2,0),c.add(p);const g=32,v=new Float32Array(g*3);for(let le=0;le<g;le+=1){const Pe=le/g*Math.PI*2,te=1.25+le%4*.45;v[le*3]=Math.cos(Pe)*te,v[le*3+1]=(le%7-3)*.35,v[le*3+2]=Math.sin(Pe)*.6}const y=new Qn;y.setAttribute("position",new sr(v,3));const S=new Fp({color:14268812,size:.048,transparent:!0,opacity:.6}),E=new Kv(y,S);c.add(E);let w=0,x=0,M=0,R=0,A=!0,N=!1,I=!1;const V=performance.now(),D=le=>{!A||n||N||(w=(le.clientX/window.innerWidth-.5)*2,x=(le.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",D,{passive:!0});const z=()=>{!A||!n||N||(x=Math.max(-.85,Math.min(.85,window.scrollY%600/300-.6)))};n&&window.addEventListener("scroll",z,{passive:!0});const q=()=>{if(I||getComputedStyle(i).display==="none")return;const le=Math.max(i.clientWidth,1),Pe=Math.max(i.clientHeight,1);a.aspect=le/Pe,a.updateProjectionMatrix(),u(le),e.setSize(le,Pe)};window.addEventListener("resize",q,{passive:!0});const O=new IntersectionObserver(le=>{var Pe;A=!!((Pe=le[0])!=null&&Pe.isIntersecting),A&&!N&&!I&&t===null&&ee()},{threshold:.05});O.observe(i);const Z=()=>{I||(I=!0,t!==null&&(cancelAnimationFrame(t),t=null),O.disconnect(),window.removeEventListener("pointermove",D),window.removeEventListener("scroll",z),window.removeEventListener("resize",q),window.removeEventListener("pagehide",Y),window.removeEventListener("pageshow",L),f.dispose(),d.dispose(),m.dispose(),_.dispose(),y.dispose(),S.dispose(),e.dispose())},Y=le=>{if(le.persisted){N=!0,t!==null&&(cancelAnimationFrame(t),t=null);return}Z()},L=le=>{le.persisted&&!I&&(N=!1,q(),A&&t===null&&ee())};window.addEventListener("pagehide",Y),window.addEventListener("pageshow",L);function ee(){if(!A||N||I){t=null;return}const le=(performance.now()-V)*.001;M+=(w-M)*.05,R+=(x-R)*.05,h.rotation.z=le*.14+M*.25,p.rotation.z=-le*.18-R*.2,c.rotation.y=M*.18,c.rotation.x=-R*.12,E.rotation.y=le*.08,e.render(r,a),t=requestAnimationFrame(ee)}ee()}function nL(){if(cs())return;const i=document.querySelector("[data-runway-coverflow]");if(!i||i.dataset.coverflowBound==="1")return;i.dataset.coverflowBound="1";const e=Array.from(i.querySelectorAll("[data-coverflow-item]"));if(!e.length)return;let t=null;const n=()=>{t=null;const s=i.getBoundingClientRect();if(!s.width)return;const o=s.width<640,a=s.left+s.width*.5,l=Math.max(s.width*.54,1);e.forEach(c=>{const u=c.getBoundingClientRect(),d=(u.left+u.width*.5-a)/l,h=Math.max(-1,Math.min(1,d)),m=Math.abs(h),_=-h*(o?8.5:12),p=(1-m)*(o?16:22)-8,g=1-m*.055;c.style.transform=`perspective(1200px) rotateY(${_.toFixed(2)}deg) translateZ(${p.toFixed(1)}px) scale(${g.toFixed(3)})`})},r=()=>{t===null&&(t=requestAnimationFrame(n))};i.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r,{passive:!0}),window.addEventListener("pagehide",s=>{s.persisted||(i.removeEventListener("scroll",r),window.removeEventListener("resize",r),t!==null&&cancelAnimationFrame(t))},{once:!0}),n()}function iL(){const i=document.querySelector("[data-shop-3d-stage]");if(!i||i.dataset.shopRunwayBound==="1")return;i.dataset.shopRunwayBound="1";const e=i.querySelector("[data-shop-3d-canvas]"),t=i.querySelector("[data-shop-3d-fallback]"),n=Array.from(i.querySelectorAll("[data-shop-3d-item]")),r=i.querySelector("[data-shop-3d-prev]"),s=i.querySelector("[data-shop-3d-next]"),o=i.querySelector("[data-shop-3d-title]"),a=i.querySelector("[data-shop-3d-price]"),l=i.querySelector("[data-shop-3d-link]"),c=i.querySelector("[data-shop-3d-counter]"),u=n.map(X=>({title:X.dataset.title||"",price:X.dataset.price||"",image:X.dataset.image||"",url:X.dataset.url||"#"}));if(!e||!u.length)return;const f=cs(),d=u.length,h=Math.PI*2/d;let m=0;const _=X=>{const K=(X%d+d)%d;m=K;const ue=u[K];n.forEach((de,fe)=>{const xe=fe===K;de.dataset.active=xe?"1":"0",de.setAttribute("aria-pressed",xe?"true":"false")}),o&&(o.textContent=ue.title),a&&(a.textContent=ue.price),l&&l.setAttribute("href",Ko(ue.url)),c&&(c.textContent=`${String(K+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`);const ce=t==null?void 0:t.querySelector("img");ce&&t&&!t.classList.contains("hidden")&&(ue.image&&(ce.src=ue.image),ce.alt=ue.title)};_(0);let p;try{p=new Bu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{n.forEach((X,K)=>X.addEventListener("click",()=>_(K))),r==null||r.addEventListener("click",()=>_(m-1)),s==null||s.addEventListener("click",()=>_(m+1));return}t&&t.classList.add("hidden");const g=new Al,v=qp(p);v&&(g.environment=v.texture,g.environmentIntensity=.8);const y=bS(),S=Math.max(e.clientWidth,1),E=Math.max(e.clientHeight,1),w=new $n(39,S/E,.1,45);let x=S<540?6.8:5.75;w.position.set(0,.42,x),w.lookAt(0,.04,0),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),p.setSize(S,E),p.outputColorSpace=fn,p.toneMapping=Tl,p.toneMappingExposure=1.06,p.domElement.className="w-full h-full block",e.innerHTML="",e.appendChild(p.domElement),g.add(new Ou(16183526,.88));const M=new Nu(16774372,1.85);M.position.set(2.5,5,5.5),g.add(M);const R=new jr(11882543,2.3,14);R.position.set(-3.8,1.2,2.2),g.add(R);const A=new jr(14268812,2.4,14);A.position.set(3.8,1.8,-1.5),g.add(A);const N=[],I=[],V=[],D=X=>(N.push(X),X),z=X=>(I.push(X),X),q=z(new jt({color:14268812,roughness:.2,metalness:.88})),O=z(new jt({color:2235675,roughness:.42,metalness:.2})),Z=new Ye(D(new br(3,3.2,.22,56)),z(new or({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));Z.position.y=-1.45,g.add(Z);const Y=new Ye(D(new xn(3.04,.036,14,84)),q);Y.rotation.x=Math.PI*.5,Y.position.y=-1.33,g.add(Y);const L=Y2(D,z,y,{width:8.8,height:4.2,segX:S<540?20:38,segY:S<540?10:16,initialHex:"#B5502F"});L.mesh.position.set(0,.15,-2.1),g.add(L.mesh);const ee=new Tn;ee.position.set(-1.32,0,1.48),g.add(ee);const le=z(new or({color:11882543,roughness:.24,metalness:.45,clearcoat:.85,clearcoatRoughness:.12,sheen:.6})),Pe=new Ye(D(new Iu(.46,0)),le);ee.add(Pe);const te=new Ye(D(new xn(.7,.02,12,56)),q);te.rotation.set(Math.PI*.32,Math.PI*.2,0),ee.add(te);const me=new Ye(D(new xn(.86,.015,10,56)),q);me.rotation.set(-Math.PI*.28,Math.PI*.4,0),ee.add(me);const Ae=new Ye(D(new xn(.62,.02,12,48)),q);Ae.rotation.x=Math.PI*.5,Ae.position.set(-1.32,-1.32,1.48),g.add(Ae);const be=new Tn;be.position.set(.34,.06,-.22),g.add(be);const _e=(X,K)=>{const ue=X/Math.max(K,1);X<640?(x=7.25,w.fov=44,w.position.set(0,.36,x),be.position.set(0,-.05,-.15),ee.position.set(-1.12,.82,.45),ee.scale.setScalar(.62),Ae.visible=!1,Z.scale.setScalar(.9)):(x=5.75,w.fov=39,w.position.set(0,.42,x),be.position.set(.34,.06,-.22),ee.position.set(-1.32,0,1.48),ee.scale.setScalar(1),Ae.visible=!0,Z.scale.setScalar(1)),w.aspect=ue,w.updateProjectionMatrix(),w.lookAt(0,.04,0)};_e(S,E);const Ce=2.12,$e=new Ye(D(new xn(Ce,.036,14,84)),q);$e.rotation.x=Math.PI*.5,$e.position.y=1.24,be.add($e);const Le=new Vp,ke=[],Ne=[];let ne=!1,pe=!1,he=!0,H=null;const ye=performance.now(),We=()=>{ne||p.render(g,w)};u.forEach((X,K)=>{const ue=K*h,ce=new Tn;ce.position.set(Math.sin(ue)*Ce,0,Math.cos(ue)*Ce),ce.rotation.y=ue;const de=new Tn;de.position.set(0,1.24,0),ce.add(de);const fe=z(new jt({color:16183526,roughness:.3,metalness:.05}));X.image&&Le.load(X.image,se=>{if(ne){se.dispose();return}se.colorSpace=fn,V.push(se),fe.map=se,fe.color.setHex(16777215),fe.needsUpdate=!0,f&&We()});const xe=Yp(D,z,{width:1.48,height:1.94,brassMat:q,espressoMat:O,photoMat:fe,modelIndex:K,withHook:!0});xe.group.position.set(0,-1.24,0),de.add(xe.group),Ne.push(de),ke.push(...xe.hitMeshes),be.add(ce)});let Oe=0,Fe=0,Xe=!1,Ze=0,B=0,et=!1;const Qe=["#B5502F","#5E6B3A","#D9B98C","#4A362C","#B5502F"];let Ke=new it("#B5502F");const Me=new dS,at=new Ie,ze=X=>{const K=(X%d+d)%d,ue=-K*h;Oe+=X2(ue,Oe),_(K);const ce=Qe[K%Qe.length];Ke.set(ce),L.setColor(ce,f),f&&(le.color.copy(Ke),Fe=Oe,be.rotation.y=Fe,We())},Je=n.map((X,K)=>{const ue=()=>{et=!0,ze(K)};return X.addEventListener("click",ue),{btn:X,handler:ue}}),P=()=>{et=!0,ze(m-1)},b=()=>{et=!0,ze(m+1)};r==null||r.addEventListener("click",P),s==null||s.addEventListener("click",b);const J=X=>{var K,ue;Xe=!0,et=!0,Ze=X.clientX,B=0,(ue=(K=p.domElement).setPointerCapture)==null||ue.call(K,X.pointerId)},ge=X=>{if(!Xe)return;const K=X.clientX-Ze;Ze=X.clientX,B+=Math.abs(K);const ue=X.pointerType==="touch"?.012:.009;Oe+=K*ue,f&&(Fe=Oe,be.rotation.y=Fe,We())},ie=X=>{var K,ue,ce,de,fe,xe;if(Xe){if(Xe=!1,(ue=(K=p.domElement).releasePointerCapture)==null||ue.call(K,X.pointerId),B<7){const se=p.domElement.getBoundingClientRect();if(se.width&&se.height){at.x=(X.clientX-se.left)/se.width*2-1,at.y=-((X.clientY-se.top)/se.height)*2+1,Me.setFromCamera(at,w);const oe=(fe=(de=(ce=Me.intersectObjects(ke,!1)[0])==null?void 0:ce.object)==null?void 0:de.userData)==null?void 0:fe.modelIndex;if(typeof oe=="number"){if(oe===m){const j=Ko((xe=u[m])==null?void 0:xe.url);j!=="#"&&(window.location.href=j)}else ze(oe);return}}}ze(Math.round(-Oe/h))}};p.domElement.addEventListener("pointerdown",J),p.domElement.addEventListener("pointermove",ge),p.domElement.addEventListener("pointerup",ie),p.domElement.addEventListener("pointercancel",ie);const ve=()=>{if(ne)return;const X=Math.max(e.clientWidth,1),K=Math.max(e.clientHeight,1);_e(X,K),p.setSize(X,K),f&&We()};window.addEventListener("resize",ve,{passive:!0});const Ee=new IntersectionObserver(X=>{var K;he=!!((K=X[0])!=null&&K.isIntersecting),he&&!pe&&!f&&!ne&&H===null&&U()},{threshold:.05});Ee.observe(i);const Q=()=>{ne||(ne=!0,H!==null&&(cancelAnimationFrame(H),H=null),Ee.disconnect(),Je.forEach(({btn:X,handler:K})=>X.removeEventListener("click",K)),r==null||r.removeEventListener("click",P),s==null||s.removeEventListener("click",b),p.domElement.removeEventListener("pointerdown",J),p.domElement.removeEventListener("pointermove",ge),p.domElement.removeEventListener("pointerup",ie),p.domElement.removeEventListener("pointercancel",ie),window.removeEventListener("resize",ve),window.removeEventListener("pagehide",re),window.removeEventListener("pageshow",Se),N.forEach(X=>X.dispose()),I.forEach(X=>X.dispose()),V.forEach(X=>X.dispose()),y==null||y.dispose(),v==null||v.dispose(),p.dispose())},re=X=>{if(X.persisted){pe=!0,H!==null&&(cancelAnimationFrame(H),H=null);return}Q()},Se=X=>{X.persisted&&!ne&&(pe=!1,ve(),he&&!f&&H===null&&U())};if(window.addEventListener("pagehide",re),window.addEventListener("pageshow",Se),f){We();return}function U(){if(!he||pe||ne){H=null;return}const X=(performance.now()-ye)*.001;if(!Xe&&!et){Oe-=.0024;const ce=(Math.round(-Oe/h)%d+d)%d;if(ce!==m){_(ce);const de=Qe[ce%Qe.length];Ke.set(de),L.setColor(de)}}const K=Fe;Fe+=(Oe-Fe)*.1;const ue=Math.max(-.08,Math.min(.08,Fe-K));be.rotation.y=Fe,Ne.forEach((ce,de)=>{ce.rotation.z=ue*4.5+Math.sin(X*1.9+de*1.2)*.032}),le.color.lerp(Ke,.06),Pe.rotation.y=X*.72,Pe.rotation.x=Math.sin(X*.85)*.25,ee.position.y=Math.sin(X*1.55)*.06,te.rotation.y=-X*.95,me.rotation.x=X*.78,L.update(X,0,0),p.render(g,w),H=requestAnimationFrame(U)}U()}function rL(){K2(),eL(),iL(),tL(),j2(),nL(),Z2(),Q2(),J2(),ot.sort(),ot.refresh()}window.Alpine=Kd;window.gsap=Xt;$b(Kd);Kd.start();function M0(){if(rL(),Kb(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&Xt.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&Xt.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})}document.readyState!=="loading"?M0():document.addEventListener("DOMContentLoaded",M0,{once:!0});
