function b_(i,e){return function(){return i.apply(e,arguments)}}const{toString:RS}=Object.prototype,{getPrototypeOf:wd}=Object,_u=(i=>e=>{const t=RS.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Gi=i=>(i=i.toLowerCase(),e=>_u(e)===i),xu=i=>e=>typeof e===i,{isArray:Jo}=Array,Ja=xu("undefined");function CS(i){return i!==null&&!Ja(i)&&i.constructor!==null&&!Ja(i.constructor)&&Si(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const w_=Gi("ArrayBuffer");function PS(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&w_(i.buffer),e}const LS=xu("string"),Si=xu("function"),T_=xu("number"),vu=i=>i!==null&&typeof i=="object",DS=i=>i===!0||i===!1,Mc=i=>{if(_u(i)!=="object")return!1;const e=wd(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},IS=Gi("Date"),NS=Gi("File"),OS=Gi("Blob"),US=Gi("FileList"),FS=i=>vu(i)&&Si(i.pipe),BS=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||Si(i.append)&&((e=_u(i))==="formdata"||e==="object"&&Si(i.toString)&&i.toString()==="[object FormData]"))},zS=Gi("URLSearchParams"),[kS,HS,GS,VS]=["ReadableStream","Request","Response","Headers"].map(Gi),WS=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Sl(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),Jo(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),o=s.length;let a;for(n=0;n<o;n++)a=s[n],e.call(null,i[a],a,i)}}function A_(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const Es=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,R_=i=>!Ja(i)&&i!==Es;function Vf(){const{caseless:i}=R_(this)&&this||{},e={},t=(n,r)=>{const s=i&&A_(e,r)||r;Mc(e[s])&&Mc(n)?e[s]=Vf(e[s],n):Mc(n)?e[s]=Vf({},n):Jo(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&Sl(arguments[n],t);return e}const XS=(i,e,t,{allOwnKeys:n}={})=>(Sl(e,(r,s)=>{t&&Si(r)?i[s]=b_(r,t):i[s]=r},{allOwnKeys:n}),i),qS=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),YS=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},$S=(i,e,t,n)=>{let r,s,o;const a={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)o=r[s],(!n||n(o,i,e))&&!a[o]&&(e[o]=i[o],a[o]=!0);i=t!==!1&&wd(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},KS=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},JS=i=>{if(!i)return null;if(Jo(i))return i;let e=i.length;if(!T_(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},ZS=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&wd(Uint8Array)),QS=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},jS=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},ey=Gi("HTMLFormElement"),ty=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),tm=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),ny=Gi("RegExp"),C_=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};Sl(t,(r,s)=>{let o;(o=e(r,s,i))!==!1&&(n[s]=o||r)}),Object.defineProperties(i,n)},iy=i=>{C_(i,(e,t)=>{if(Si(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(Si(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},ry=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return Jo(i)?n(i):n(String(i).split(e)),t},sy=()=>{},oy=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function ay(i){return!!(i&&Si(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const ly=i=>{const e=new Array(10),t=(n,r)=>{if(vu(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=Jo(n)?[]:{};return Sl(n,(o,a)=>{const l=t(o,r+1);!Ja(l)&&(s[a]=l)}),e[r]=void 0,s}}return n};return t(i,0)},cy=Gi("AsyncFunction"),uy=i=>i&&(vu(i)||Si(i))&&Si(i.then)&&Si(i.catch),P_=((i,e)=>i?setImmediate:e?((t,n)=>(Es.addEventListener("message",({source:r,data:s})=>{r===Es&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),Es.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",Si(Es.postMessage)),fy=typeof queueMicrotask<"u"?queueMicrotask.bind(Es):typeof process<"u"&&process.nextTick||P_,ce={isArray:Jo,isArrayBuffer:w_,isBuffer:CS,isFormData:BS,isArrayBufferView:PS,isString:LS,isNumber:T_,isBoolean:DS,isObject:vu,isPlainObject:Mc,isReadableStream:kS,isRequest:HS,isResponse:GS,isHeaders:VS,isUndefined:Ja,isDate:IS,isFile:NS,isBlob:OS,isRegExp:ny,isFunction:Si,isStream:FS,isURLSearchParams:zS,isTypedArray:ZS,isFileList:US,forEach:Sl,merge:Vf,extend:XS,trim:WS,stripBOM:qS,inherits:YS,toFlatObject:$S,kindOf:_u,kindOfTest:Gi,endsWith:KS,toArray:JS,forEachEntry:QS,matchAll:jS,isHTMLForm:ey,hasOwnProperty:tm,hasOwnProp:tm,reduceDescriptors:C_,freezeMethods:iy,toObjectSet:ry,toCamelCase:ty,noop:sy,toFiniteNumber:oy,findKey:A_,global:Es,isContextDefined:R_,isSpecCompliantForm:ay,toJSONObject:ly,isAsyncFn:cy,isThenable:uy,setImmediate:P_,asap:fy};function ut(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}ce.inherits(ut,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:ce.toJSONObject(this.config),code:this.code,status:this.status}}});const L_=ut.prototype,D_={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{D_[i]={value:i}});Object.defineProperties(ut,D_);Object.defineProperty(L_,"isAxiosError",{value:!0});ut.from=(i,e,t,n,r,s)=>{const o=Object.create(L_);return ce.toFlatObject(i,o,function(l){return l!==Error.prototype},a=>a!=="isAxiosError"),ut.call(o,i.message,e,t,n,r),o.cause=i,o.name=i.name,s&&Object.assign(o,s),o};const hy=null;function Wf(i){return ce.isPlainObject(i)||ce.isArray(i)}function I_(i){return ce.endsWith(i,"[]")?i.slice(0,-2):i}function nm(i,e,t){return i?i.concat(e).map(function(r,s){return r=I_(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function dy(i){return ce.isArray(i)&&!i.some(Wf)}const py=ce.toFlatObject(ce,{},null,function(e){return/^is[A-Z]/.test(e)});function Su(i,e,t){if(!ce.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=ce.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(_,p){return!ce.isUndefined(p[_])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,o=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&ce.isSpecCompliantForm(e);if(!ce.isFunction(r))throw new TypeError("visitor must be a function");function c(m){if(m===null)return"";if(ce.isDate(m))return m.toISOString();if(!l&&ce.isBlob(m))throw new ut("Blob is not supported. Use a Buffer instead.");return ce.isArrayBuffer(m)||ce.isTypedArray(m)?l&&typeof Blob=="function"?new Blob([m]):Buffer.from(m):m}function u(m,_,p){let g=m;if(m&&!p&&typeof m=="object"){if(ce.endsWith(_,"{}"))_=n?_:_.slice(0,-2),m=JSON.stringify(m);else if(ce.isArray(m)&&dy(m)||(ce.isFileList(m)||ce.endsWith(_,"[]"))&&(g=ce.toArray(m)))return _=I_(_),g.forEach(function(y,S){!(ce.isUndefined(y)||y===null)&&e.append(o===!0?nm([_],S,s):o===null?_:_+"[]",c(y))}),!1}return Wf(m)?!0:(e.append(nm(p,_,s),c(m)),!1)}const h=[],f=Object.assign(py,{defaultVisitor:u,convertValue:c,isVisitable:Wf});function d(m,_){if(!ce.isUndefined(m)){if(h.indexOf(m)!==-1)throw Error("Circular reference detected in "+_.join("."));h.push(m),ce.forEach(m,function(g,v){(!(ce.isUndefined(g)||g===null)&&r.call(e,g,ce.isString(v)?v.trim():v,_,f))===!0&&d(g,_?_.concat(v):[v])}),h.pop()}}if(!ce.isObject(i))throw new TypeError("data must be an object");return d(i),e}function im(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Td(i,e){this._pairs=[],i&&Su(i,this,e)}const N_=Td.prototype;N_.append=function(e,t){this._pairs.push([e,t])};N_.toString=function(e){const t=e?function(n){return e.call(this,n,im)}:im;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function my(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function O_(i,e,t){if(!e)return i;const n=t&&t.encode||my;ce.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=ce.isURLSearchParams(e)?e.toString():new Td(e,t).toString(n),s){const o=i.indexOf("#");o!==-1&&(i=i.slice(0,o)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class rm{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){ce.forEach(this.handlers,function(n){n!==null&&e(n)})}}const U_={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},gy=typeof URLSearchParams<"u"?URLSearchParams:Td,_y=typeof FormData<"u"?FormData:null,xy=typeof Blob<"u"?Blob:null,vy={isBrowser:!0,classes:{URLSearchParams:gy,FormData:_y,Blob:xy},protocols:["http","https","file","blob","url","data"]},Ad=typeof window<"u"&&typeof document<"u",Xf=typeof navigator=="object"&&navigator||void 0,Sy=Ad&&(!Xf||["ReactNative","NativeScript","NS"].indexOf(Xf.product)<0),yy=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",My=Ad&&window.location.href||"http://localhost",Ey=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Ad,hasStandardBrowserEnv:Sy,hasStandardBrowserWebWorkerEnv:yy,navigator:Xf,origin:My},Symbol.toStringTag,{value:"Module"})),Un={...Ey,...vy};function by(i,e){return Su(i,new Un.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return Un.isNode&&ce.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function wy(i){return ce.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function Ty(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function F_(i){function e(t,n,r,s){let o=t[s++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=s>=t.length;return o=!o&&ce.isArray(r)?r.length:o,l?(ce.hasOwnProp(r,o)?r[o]=[r[o],n]:r[o]=n,!a):((!r[o]||!ce.isObject(r[o]))&&(r[o]=[]),e(t,n,r[o],s)&&ce.isArray(r[o])&&(r[o]=Ty(r[o])),!a)}if(ce.isFormData(i)&&ce.isFunction(i.entries)){const t={};return ce.forEachEntry(i,(n,r)=>{e(wy(n),r,t,0)}),t}return null}function Ay(i,e,t){if(ce.isString(i))try{return(e||JSON.parse)(i),ce.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const yl={transitional:U_,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=ce.isObject(e);if(s&&ce.isHTMLForm(e)&&(e=new FormData(e)),ce.isFormData(e))return r?JSON.stringify(F_(e)):e;if(ce.isArrayBuffer(e)||ce.isBuffer(e)||ce.isStream(e)||ce.isFile(e)||ce.isBlob(e)||ce.isReadableStream(e))return e;if(ce.isArrayBufferView(e))return e.buffer;if(ce.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return by(e,this.formSerializer).toString();if((a=ce.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return Su(a?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),Ay(e)):e}],transformResponse:[function(e){const t=this.transitional||yl.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(ce.isResponse(e)||ce.isReadableStream(e))return e;if(e&&ce.isString(e)&&(n&&!this.responseType||r)){const o=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(a){if(o)throw a.name==="SyntaxError"?ut.from(a,ut.ERR_BAD_RESPONSE,this,null,this.response):a}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Un.classes.FormData,Blob:Un.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};ce.forEach(["delete","get","head","post","put","patch"],i=>{yl.headers[i]={}});const Ry=ce.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Cy=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(o){r=o.indexOf(":"),t=o.substring(0,r).trim().toLowerCase(),n=o.substring(r+1).trim(),!(!t||e[t]&&Ry[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},sm=Symbol("internals");function aa(i){return i&&String(i).trim().toLowerCase()}function Ec(i){return i===!1||i==null?i:ce.isArray(i)?i.map(Ec):String(i)}function Py(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const Ly=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function ku(i,e,t,n,r){if(ce.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!ce.isString(e)){if(ce.isString(n))return e.indexOf(n)!==-1;if(ce.isRegExp(n))return n.test(e)}}function Dy(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function Iy(i,e){const t=ce.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,o){return this[n].call(this,e,r,s,o)},configurable:!0})})}let ri=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(a,l,c){const u=aa(l);if(!u)throw new Error("header name must be a non-empty string");const h=ce.findKey(r,u);(!h||r[h]===void 0||c===!0||c===void 0&&r[h]!==!1)&&(r[h||l]=Ec(a))}const o=(a,l)=>ce.forEach(a,(c,u)=>s(c,u,l));if(ce.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(ce.isString(e)&&(e=e.trim())&&!Ly(e))o(Cy(e),t);else if(ce.isHeaders(e))for(const[a,l]of e.entries())s(l,a,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=aa(e),e){const n=ce.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return Py(r);if(ce.isFunction(t))return t.call(this,r,n);if(ce.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=aa(e),e){const n=ce.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||ku(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(o){if(o=aa(o),o){const a=ce.findKey(n,o);a&&(!t||ku(n,n[a],a,t))&&(delete n[a],r=!0)}}return ce.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||ku(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return ce.forEach(this,(r,s)=>{const o=ce.findKey(n,s);if(o){t[o]=Ec(r),delete t[s];return}const a=e?Dy(s):String(s).trim();a!==s&&delete t[s],t[a]=Ec(r),n[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return ce.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&ce.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[sm]=this[sm]={accessors:{}}).accessors,r=this.prototype;function s(o){const a=aa(o);n[a]||(Iy(r,o),n[a]=!0)}return ce.isArray(e)?e.forEach(s):s(e),this}};ri.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);ce.reduceDescriptors(ri.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});ce.freezeMethods(ri);function Hu(i,e){const t=this||yl,n=e||t,r=ri.from(n.headers);let s=n.data;return ce.forEach(i,function(a){s=a.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function B_(i){return!!(i&&i.__CANCEL__)}function Zo(i,e,t){ut.call(this,i??"canceled",ut.ERR_CANCELED,e,t),this.name="CanceledError"}ce.inherits(Zo,ut,{__CANCEL__:!0});function z_(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new ut("Request failed with status code "+t.status,[ut.ERR_BAD_REQUEST,ut.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function Ny(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function Oy(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];o||(o=c),t[r]=l,n[r]=c;let h=s,f=0;for(;h!==r;)f+=t[h++],h=h%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-o<e)return;const d=u&&c-u;return d?Math.round(f*1e3/d):void 0}}function Uy(i,e){let t=0,n=1e3/e,r,s;const o=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),h=u-t;h>=n?o(c,u):(r=c,s||(s=setTimeout(()=>{s=null,o(r)},n-h)))},()=>r&&o(r)]}const Wc=(i,e,t=3)=>{let n=0;const r=Oy(50,250);return Uy(s=>{const o=s.loaded,a=s.lengthComputable?s.total:void 0,l=o-n,c=r(l),u=o<=a;n=o;const h={loaded:o,total:a,progress:a?o/a:void 0,bytes:l,rate:c||void 0,estimated:c&&a&&u?(a-o)/c:void 0,event:s,lengthComputable:a!=null,[e?"download":"upload"]:!0};i(h)},t)},om=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},am=i=>(...e)=>ce.asap(()=>i(...e)),Fy=Un.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,Un.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(Un.origin),Un.navigator&&/(msie|trident)/i.test(Un.navigator.userAgent)):()=>!0,By=Un.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const o=[i+"="+encodeURIComponent(e)];ce.isNumber(t)&&o.push("expires="+new Date(t).toGMTString()),ce.isString(n)&&o.push("path="+n),ce.isString(r)&&o.push("domain="+r),s===!0&&o.push("secure"),document.cookie=o.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function zy(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function ky(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function k_(i,e,t){let n=!zy(e);return i&&n||t==!1?ky(i,e):e}const lm=i=>i instanceof ri?{...i}:i;function zs(i,e){e=e||{};const t={};function n(c,u,h,f){return ce.isPlainObject(c)&&ce.isPlainObject(u)?ce.merge.call({caseless:f},c,u):ce.isPlainObject(u)?ce.merge({},u):ce.isArray(u)?u.slice():u}function r(c,u,h,f){if(ce.isUndefined(u)){if(!ce.isUndefined(c))return n(void 0,c,h,f)}else return n(c,u,h,f)}function s(c,u){if(!ce.isUndefined(u))return n(void 0,u)}function o(c,u){if(ce.isUndefined(u)){if(!ce.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function a(c,u,h){if(h in e)return n(c,u);if(h in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:a,headers:(c,u,h)=>r(lm(c),lm(u),h,!0)};return ce.forEach(Object.keys(Object.assign({},i,e)),function(u){const h=l[u]||r,f=h(i[u],e[u],u);ce.isUndefined(f)&&h!==a||(t[u]=f)}),t}const H_=i=>{const e=zs({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:o,auth:a}=e;e.headers=o=ri.from(o),e.url=O_(k_(e.baseURL,e.url),i.params,i.paramsSerializer),a&&o.set("Authorization","Basic "+btoa((a.username||"")+":"+(a.password?unescape(encodeURIComponent(a.password)):"")));let l;if(ce.isFormData(t)){if(Un.hasStandardBrowserEnv||Un.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if((l=o.getContentType())!==!1){const[c,...u]=l?l.split(";").map(h=>h.trim()).filter(Boolean):[];o.setContentType([c||"multipart/form-data",...u].join("; "))}}if(Un.hasStandardBrowserEnv&&(n&&ce.isFunction(n)&&(n=n(e)),n||n!==!1&&Fy(e.url))){const c=r&&s&&By.read(s);c&&o.set(r,c)}return e},Hy=typeof XMLHttpRequest<"u",Gy=Hy&&function(i){return new Promise(function(t,n){const r=H_(i);let s=r.data;const o=ri.from(r.headers).normalize();let{responseType:a,onUploadProgress:l,onDownloadProgress:c}=r,u,h,f,d,m;function _(){d&&d(),m&&m(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function g(){if(!p)return;const y=ri.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),E={data:!a||a==="text"||a==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:y,config:i,request:p};z_(function(x){t(x),_()},function(x){n(x),_()},E),p=null}"onloadend"in p?p.onloadend=g:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(g)},p.onabort=function(){p&&(n(new ut("Request aborted",ut.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new ut("Network Error",ut.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const E=r.transitional||U_;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new ut(S,E.clarifyTimeoutError?ut.ETIMEDOUT:ut.ECONNABORTED,i,p)),p=null},s===void 0&&o.setContentType(null),"setRequestHeader"in p&&ce.forEach(o.toJSON(),function(S,E){p.setRequestHeader(E,S)}),ce.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),a&&a!=="json"&&(p.responseType=r.responseType),c&&([f,m]=Wc(c,!0),p.addEventListener("progress",f)),l&&p.upload&&([h,d]=Wc(l),p.upload.addEventListener("progress",h),p.upload.addEventListener("loadend",d)),(r.cancelToken||r.signal)&&(u=y=>{p&&(n(!y||y.type?new Zo(null,i,p):y),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const v=Ny(r.url);if(v&&Un.protocols.indexOf(v)===-1){n(new ut("Unsupported protocol "+v+":",ut.ERR_BAD_REQUEST,i));return}p.send(s||null)})},Vy=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,a();const u=c instanceof Error?c:this.reason;n.abort(u instanceof ut?u:new Zo(u instanceof Error?u.message:u))}};let o=e&&setTimeout(()=>{o=null,s(new ut(`timeout ${e} of ms exceeded`,ut.ETIMEDOUT))},e);const a=()=>{i&&(o&&clearTimeout(o),o=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>ce.asap(a),l}},Wy=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},Xy=async function*(i,e){for await(const t of qy(i))yield*Wy(t,e)},qy=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},cm=(i,e,t,n)=>{const r=Xy(i,e);let s=0,o,a=l=>{o||(o=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){a(),l.close();return}let h=u.byteLength;if(t){let f=s+=h;t(f)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),r.return()}},{highWaterMark:2})},yu=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",G_=yu&&typeof ReadableStream=="function",Yy=yu&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),V_=(i,...e)=>{try{return!!i(...e)}catch{return!1}},$y=G_&&V_(()=>{let i=!1;const e=new Request(Un.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),um=64*1024,qf=G_&&V_(()=>ce.isReadableStream(new Response("").body)),Xc={stream:qf&&(i=>i.body)};yu&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!Xc[e]&&(Xc[e]=ce.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new ut(`Response type '${e}' is not supported`,ut.ERR_NOT_SUPPORT,n)})})})(new Response);const Ky=async i=>{if(i==null)return 0;if(ce.isBlob(i))return i.size;if(ce.isSpecCompliantForm(i))return(await new Request(Un.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(ce.isArrayBufferView(i)||ce.isArrayBuffer(i))return i.byteLength;if(ce.isURLSearchParams(i)&&(i=i+""),ce.isString(i))return(await Yy(i)).byteLength},Jy=async(i,e)=>{const t=ce.toFiniteNumber(i.getContentLength());return t??Ky(e)},Zy=yu&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:o,onDownloadProgress:a,onUploadProgress:l,responseType:c,headers:u,withCredentials:h="same-origin",fetchOptions:f}=H_(i);c=c?(c+"").toLowerCase():"text";let d=Vy([r,s&&s.toAbortSignal()],o),m;const _=d&&d.unsubscribe&&(()=>{d.unsubscribe()});let p;try{if(l&&$y&&t!=="get"&&t!=="head"&&(p=await Jy(u,n))!==0){let E=new Request(e,{method:"POST",body:n,duplex:"half"}),b;if(ce.isFormData(n)&&(b=E.headers.get("content-type"))&&u.setContentType(b),E.body){const[x,M]=om(p,Wc(am(l)));n=cm(E.body,um,x,M)}}ce.isString(h)||(h=h?"include":"omit");const g="credentials"in Request.prototype;m=new Request(e,{...f,signal:d,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:g?h:void 0});let v=await fetch(m);const y=qf&&(c==="stream"||c==="response");if(qf&&(a||y&&_)){const E={};["status","statusText","headers"].forEach(R=>{E[R]=v[R]});const b=ce.toFiniteNumber(v.headers.get("content-length")),[x,M]=a&&om(b,Wc(am(a),!0))||[];v=new Response(cm(v.body,um,x,()=>{M&&M(),_&&_()}),E)}c=c||"text";let S=await Xc[ce.findKey(Xc,c)||"text"](v,i);return!y&&_&&_(),await new Promise((E,b)=>{z_(E,b,{data:S,headers:ri.from(v.headers),status:v.status,statusText:v.statusText,config:i,request:m})})}catch(g){throw _&&_(),g&&g.name==="TypeError"&&/fetch/i.test(g.message)?Object.assign(new ut("Network Error",ut.ERR_NETWORK,i,m),{cause:g.cause||g}):ut.from(g,g&&g.code,i,m)}}),Yf={http:hy,xhr:Gy,fetch:Zy};ce.forEach(Yf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const fm=i=>`- ${i}`,Qy=i=>ce.isFunction(i)||i===null||i===!1,W_={getAdapter:i=>{i=ce.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let o;if(n=t,!Qy(t)&&(n=Yf[(o=String(t)).toLowerCase()],n===void 0))throw new ut(`Unknown adapter '${o}'`);if(n)break;r[o||"#"+s]=n}if(!n){const s=Object.entries(r).map(([a,l])=>`adapter ${a} `+(l===!1?"is not supported by the environment":"is not available in the build"));let o=e?s.length>1?`since :
`+s.map(fm).join(`
`):" "+fm(s[0]):"as no adapter specified";throw new ut("There is no suitable adapter to dispatch the request "+o,"ERR_NOT_SUPPORT")}return n},adapters:Yf};function Gu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Zo(null,i)}function hm(i){return Gu(i),i.headers=ri.from(i.headers),i.data=Hu.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),W_.getAdapter(i.adapter||yl.adapter)(i).then(function(n){return Gu(i),n.data=Hu.call(i,i.transformResponse,n),n.headers=ri.from(n.headers),n},function(n){return B_(n)||(Gu(i),n&&n.response&&(n.response.data=Hu.call(i,i.transformResponse,n.response),n.response.headers=ri.from(n.response.headers))),Promise.reject(n)})}const X_="1.8.1",Mu={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{Mu[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const dm={};Mu.transitional=function(e,t,n){function r(s,o){return"[Axios v"+X_+"] Transitional option '"+s+"'"+o+(n?". "+n:"")}return(s,o,a)=>{if(e===!1)throw new ut(r(o," has been removed"+(t?" in "+t:"")),ut.ERR_DEPRECATED);return t&&!dm[o]&&(dm[o]=!0,console.warn(r(o," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,o,a):!0}};Mu.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function jy(i,e,t){if(typeof i!="object")throw new ut("options must be an object",ut.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],o=e[s];if(o){const a=i[s],l=a===void 0||o(a,s,i);if(l!==!0)throw new ut("option "+s+" must be "+l,ut.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new ut("Unknown option "+s,ut.ERR_BAD_OPTION)}}const bc={assertOptions:jy,validators:Mu},Xi=bc.validators;let As=class{constructor(e){this.defaults=e,this.interceptors={request:new rm,response:new rm}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=zs(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&bc.assertOptions(n,{silentJSONParsing:Xi.transitional(Xi.boolean),forcedJSONParsing:Xi.transitional(Xi.boolean),clarifyTimeoutError:Xi.transitional(Xi.boolean)},!1),r!=null&&(ce.isFunction(r)?t.paramsSerializer={serialize:r}:bc.assertOptions(r,{encode:Xi.function,serialize:Xi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),bc.assertOptions(t,{baseUrl:Xi.spelling("baseURL"),withXsrfToken:Xi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let o=s&&ce.merge(s.common,s[t.method]);s&&ce.forEach(["delete","get","head","post","put","patch","common"],m=>{delete s[m]}),t.headers=ri.concat(o,s);const a=[];let l=!0;this.interceptors.request.forEach(function(_){typeof _.runWhen=="function"&&_.runWhen(t)===!1||(l=l&&_.synchronous,a.unshift(_.fulfilled,_.rejected))});const c=[];this.interceptors.response.forEach(function(_){c.push(_.fulfilled,_.rejected)});let u,h=0,f;if(!l){const m=[hm.bind(this),void 0];for(m.unshift.apply(m,a),m.push.apply(m,c),f=m.length,u=Promise.resolve(t);h<f;)u=u.then(m[h++],m[h++]);return u}f=a.length;let d=t;for(h=0;h<f;){const m=a[h++],_=a[h++];try{d=m(d)}catch(p){_.call(this,p);break}}try{u=hm.call(this,d)}catch(m){return Promise.reject(m)}for(h=0,f=c.length;h<f;)u=u.then(c[h++],c[h++]);return u}getUri(e){e=zs(this.defaults,e);const t=k_(e.baseURL,e.url,e.allowAbsoluteUrls);return O_(t,e.params,e.paramsSerializer)}};ce.forEach(["delete","get","head","options"],function(e){As.prototype[e]=function(t,n){return this.request(zs(n||{},{method:e,url:t,data:(n||{}).data}))}});ce.forEach(["post","put","patch"],function(e){function t(n){return function(s,o,a){return this.request(zs(a||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}As.prototype[e]=t(),As.prototype[e+"Form"]=t(!0)});let eM=class q_{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const o=new Promise(a=>{n.subscribe(a),s=a}).then(r);return o.cancel=function(){n.unsubscribe(s)},o},e(function(s,o,a){n.reason||(n.reason=new Zo(s,o,a),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new q_(function(r){e=r}),cancel:e}}};function tM(i){return function(t){return i.apply(null,t)}}function nM(i){return ce.isObject(i)&&i.isAxiosError===!0}const $f={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries($f).forEach(([i,e])=>{$f[e]=i});function Y_(i){const e=new As(i),t=b_(As.prototype.request,e);return ce.extend(t,As.prototype,e,{allOwnKeys:!0}),ce.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return Y_(zs(i,r))},t}const tn=Y_(yl);tn.Axios=As;tn.CanceledError=Zo;tn.CancelToken=eM;tn.isCancel=B_;tn.VERSION=X_;tn.toFormData=Su;tn.AxiosError=ut;tn.Cancel=tn.CanceledError;tn.all=function(e){return Promise.all(e)};tn.spread=tM;tn.isAxiosError=nM;tn.mergeConfig=zs;tn.AxiosHeaders=ri;tn.formToJSON=i=>F_(ce.isHTMLForm(i)?new FormData(i):i);tn.getAdapter=W_.getAdapter;tn.HttpStatusCode=$f;tn.default=tn;const{Axios:aL,AxiosError:lL,CanceledError:cL,isCancel:uL,CancelToken:fL,VERSION:hL,all:dL,Cancel:pL,isAxiosError:mL,spread:gL,toFormData:_L,AxiosHeaders:xL,HttpStatusCode:vL,formToJSON:SL,getAdapter:yL,mergeConfig:ML}=tn;window.axios=tn;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var Kf=!1,Jf=!1,Rs=[],Zf=-1;function iM(i){rM(i)}function rM(i){Rs.includes(i)||Rs.push(i),oM()}function sM(i){let e=Rs.indexOf(i);e!==-1&&e>Zf&&Rs.splice(e,1)}function oM(){!Jf&&!Kf&&(Kf=!0,queueMicrotask(aM))}function aM(){Kf=!1,Jf=!0;for(let i=0;i<Rs.length;i++)Rs[i](),Zf=i;Rs.length=0,Zf=-1,Jf=!1}var Qo,$s,jo,$_,Qf=!0;function lM(i){Qf=!1,i(),Qf=!0}function cM(i){Qo=i.reactive,jo=i.release,$s=e=>i.effect(e,{scheduler:t=>{Qf?iM(t):t()}}),$_=i.raw}function pm(i){$s=i}function uM(i){let e=()=>{};return[n=>{let r=$s(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),jo(r))},r},()=>{e()}]}function K_(i,e){let t=!0,n,r=$s(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>jo(r)}var J_=[],Z_=[],Q_=[];function fM(i){Q_.push(i)}function Rd(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,Z_.push(e))}function j_(i){J_.push(i)}function e0(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function t0(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function hM(i){var e,t;for((e=i._x_effects)==null||e.forEach(sM);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var Cd=new MutationObserver(Id),Pd=!1;function Ld(){Cd.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Pd=!0}function n0(){dM(),Cd.disconnect(),Pd=!1}var la=[];function dM(){let i=Cd.takeRecords();la.push(()=>i.length>0&&Id(i));let e=la.length;queueMicrotask(()=>{if(la.length===e)for(;la.length>0;)la.shift()()})}function qt(i){if(!Pd)return i();n0();let e=i();return Ld(),e}var Dd=!1,qc=[];function pM(){Dd=!0}function mM(){Dd=!1,Id(qc),qc=[]}function Id(i){if(Dd){qc=qc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(o=>{o.nodeType===1&&o._x_marker&&t.add(o)}),i[s].addedNodes.forEach(o=>{if(o.nodeType===1){if(t.has(o)){t.delete(o);return}o._x_marker||e.push(o)}})),i[s].type==="attributes")){let o=i[s].target,a=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(o)||n.set(o,[]),n.get(o).push({name:a,value:o.getAttribute(a)})},u=()=>{r.has(o)||r.set(o,[]),r.get(o).push(a)};o.hasAttribute(a)&&l===null?c():o.hasAttribute(a)?(u(),c()):u()}r.forEach((s,o)=>{t0(o,s)}),n.forEach((s,o)=>{J_.forEach(a=>a(o,s))});for(let s of t)e.some(o=>o.contains(s))||Z_.forEach(o=>o(s));for(let s of e)s.isConnected&&Q_.forEach(o=>o(s));e=null,t=null,n=null,r=null}function i0(i){return El(Uo(i))}function Ml(i,e,t){return i._x_dataStack=[e,...Uo(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function Uo(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?Uo(i.host):i.parentNode?Uo(i.parentNode):[]}function El(i){return new Proxy({objects:i},gM)}var gM={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?_M:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(o=>Object.prototype.hasOwnProperty.call(o,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function _M(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function r0(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:o,enumerable:a}])=>{if(a===!1||o===void 0||typeof o=="object"&&o!==null&&o.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof o=="object"&&o!==null&&o._x_interceptor?n[s]=o.initialize(i,l,s):e(o)&&o!==n&&!(o instanceof Element)&&t(o,l)})};return t(i)}function s0(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>xM(n,r),o=>jf(n,r,o),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,o,a)=>{let l=n.initialize(s,o,a);return t.initialValue=l,r(s,o,a)}}else t.initialValue=n;return t}}function xM(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function jf(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),jf(i[e[0]],e.slice(1),t)}}var o0={};function Vi(i,e){o0[i]=e}function eh(i,e){let t=vM(e);return Object.entries(o0).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function vM(i){let[e,t]=h0(i),n={interceptor:s0,...e};return Rd(i,t),n}function SM(i,e,t,...n){try{return t(...n)}catch(r){Za(r,i,e)}}function Za(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var wc=!0;function a0(i){let e=wc;wc=!1;let t=i();return wc=e,t}function Cs(i,e,t={}){let n;return Jn(i,e)(r=>n=r,t),n}function Jn(...i){return l0(...i)}var l0=c0;function yM(i){l0=i}function c0(i,e){let t={};eh(t,i);let n=[t,...Uo(i)],r=typeof e=="function"?MM(n,e):bM(n,e,i);return SM.bind(null,i,e,r)}function MM(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(El([n,...i]),r);Yc(t,s)}}var Vu={};function EM(i,e){if(Vu[i])return Vu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let o=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(o,"name",{value:`[Alpine] ${i}`}),o}catch(o){return Za(o,e,i),Promise.resolve()}})();return Vu[i]=s,s}function bM(i,e,t){let n=EM(e,t);return(r=()=>{},{scope:s={},params:o=[]}={})=>{n.result=void 0,n.finished=!1;let a=El([s,...i]);if(typeof n=="function"){let l=n(n,a).catch(c=>Za(c,t,e));n.finished?(Yc(r,n.result,a,o,t),n.result=void 0):l.then(c=>{Yc(r,c,a,o,t)}).catch(c=>Za(c,t,e)).finally(()=>n.result=void 0)}}}function Yc(i,e,t,n,r){if(wc&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(o=>Yc(i,o,t,n)).catch(o=>Za(o,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var Nd="x-";function ea(i=""){return Nd+i}function wM(i){Nd=i}var $c={};function cn(i,e){return $c[i]=e,{before(t){if(!$c[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=bs.indexOf(t);bs.splice(n>=0?n:bs.indexOf("DEFAULT"),0,i)}}}function TM(i){return Object.keys($c).includes(i)}function Od(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([a,l])=>({name:a,value:l})),o=u0(s);s=s.map(a=>o.find(l=>l.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),e=e.concat(s)}let n={};return e.map(m0((s,o)=>n[s]=o)).filter(_0).map(CM(n,t)).sort(PM).map(s=>RM(i,s))}function u0(i){return Array.from(i).map(m0()).filter(e=>!_0(e))}var th=!1,ya=new Map,f0=Symbol();function AM(i){th=!0;let e=Symbol();f0=e,ya.set(e,[]);let t=()=>{for(;ya.get(e).length;)ya.get(e).shift()();ya.delete(e)},n=()=>{th=!1,t()};i(t),n()}function h0(i){let e=[],t=a=>e.push(a),[n,r]=uM(i);return e.push(r),[{Alpine:bl,effect:n,cleanup:t,evaluateLater:Jn.bind(Jn,i),evaluate:Cs.bind(Cs,i)},()=>e.forEach(a=>a())]}function RM(i,e){let t=()=>{},n=$c[e.type]||t,[r,s]=h0(i);e0(i,e.original,s);let o=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),th?ya.get(f0).push(n):n())};return o.runCleanups=s,o}var d0=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),p0=i=>i;function m0(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=g0.reduce((s,o)=>o(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var g0=[];function Ud(i){g0.push(i)}function _0({name:i}){return x0().test(i)}var x0=()=>new RegExp(`^${Nd}([^:^.]+)\\b`);function CM(i,e){return({name:t,value:n})=>{let r=t.match(x0()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),o=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],a=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:o.map(l=>l.replace(".","")),expression:n,original:a}}}var nh="DEFAULT",bs=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",nh,"teleport"];function PM(i,e){let t=bs.indexOf(i.type)===-1?nh:i.type,n=bs.indexOf(e.type)===-1?nh:e.type;return bs.indexOf(t)-bs.indexOf(n)}function Da(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function ks(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>ks(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)ks(n,e),n=n.nextElementSibling}function Pi(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var mm=!1;function LM(){mm&&Pi("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),mm=!0,document.body||Pi("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Da(document,"alpine:init"),Da(document,"alpine:initializing"),Ld(),fM(e=>Ar(e,ks)),Rd(e=>na(e)),j_((e,t)=>{Od(e,t).forEach(n=>n())});let i=e=>!Eu(e.parentElement,!0);Array.from(document.querySelectorAll(y0().join(","))).filter(i).forEach(e=>{Ar(e)}),Da(document,"alpine:initialized"),setTimeout(()=>{OM()})}var Fd=[],v0=[];function S0(){return Fd.map(i=>i())}function y0(){return Fd.concat(v0).map(i=>i())}function M0(i){Fd.push(i)}function E0(i){v0.push(i)}function Eu(i,e=!1){return ta(i,t=>{if((e?y0():S0()).some(r=>t.matches(r)))return!0})}function ta(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return ta(i.parentElement,e)}}function DM(i){return S0().some(e=>i.matches(e))}var b0=[];function IM(i){b0.push(i)}var NM=1;function Ar(i,e=ks,t=()=>{}){ta(i,n=>n._x_ignore)||AM(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),b0.forEach(s=>s(n,r)),Od(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=NM++),n._x_ignore&&r())})})}function na(i,e=ks){e(i,t=>{hM(t),t0(t),delete t._x_marker})}function OM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{TM(t)||n.some(r=>{if(document.querySelector(r))return Pi(`found "${r}", but missing ${e} plugin`),!0})})}var ih=[],Bd=!1;function zd(i=()=>{}){return queueMicrotask(()=>{Bd||setTimeout(()=>{rh()})}),new Promise(e=>{ih.push(()=>{i(),e()})})}function rh(){for(Bd=!1;ih.length;)ih.shift()()}function UM(){Bd=!0}function kd(i,e){return Array.isArray(e)?gm(i,e.join(" ")):typeof e=="object"&&e!==null?FM(i,e):typeof e=="function"?kd(i,e()):gm(i,e)}function gm(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function FM(i,e){let t=a=>a.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([a,l])=>l?t(a):!1).filter(Boolean),r=Object.entries(e).flatMap(([a,l])=>l?!1:t(a)).filter(Boolean),s=[],o=[];return r.forEach(a=>{i.classList.contains(a)&&(i.classList.remove(a),o.push(a))}),n.forEach(a=>{i.classList.contains(a)||(i.classList.add(a),s.push(a))}),()=>{o.forEach(a=>i.classList.add(a)),s.forEach(a=>i.classList.remove(a))}}function bu(i,e){return typeof e=="object"&&e!==null?BM(i,e):zM(i,e)}function BM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=kM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{bu(i,t)}}function zM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function kM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function sh(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}cn("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?GM(i,t,e):HM(i,n,e))});function HM(i,e,t){w0(i,kd,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function GM(i,e,t){w0(i,bu);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((g,v)=>v<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((g,v)=>v>e.indexOf("out")));let o=!e.includes("opacity")&&!e.includes("scale"),a=o||e.includes("opacity"),l=o||e.includes("scale"),c=a?0:1,u=l?ca(e,"scale",95)/100:1,h=ca(e,"delay",0)/1e3,f=ca(e,"origin","center"),d="opacity, transform",m=ca(e,"duration",150)/1e3,_=ca(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:f,transitionDelay:`${h}s`,transitionProperty:d,transitionDuration:`${m}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:f,transitionDelay:`${h}s`,transitionProperty:d,transitionDuration:`${_}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function w0(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){oh(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){oh(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((o,a)=>{i._x_transition.out(()=>{},()=>o(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>a({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let o=T0(i);o?(o._x_hideChildren||(o._x_hideChildren=[]),o._x_hideChildren.push(i)):r(()=>{let a=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(a)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};a(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function T0(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:T0(e)}function oh(i,e,{during:t,start:n,end:r}={},s=()=>{},o=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),o();return}let a,l,c;VM(i,{start(){a=e(i,n)},during(){l=e(i,t)},before:s,end(){a(),c=e(i,r)},after:o,cleanup(){l(),c()}})}function VM(i,e){let t,n,r,s=sh(()=>{qt(()=>{t=!0,n||e.before(),r||(e.end(),rh()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(o){this.beforeCancels.push(o)},cancel:sh(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},qt(()=>{e.start(),e.during()}),UM(),requestAnimationFrame(()=>{if(t)return;let o=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,a=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;o===0&&(o=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),qt(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||(qt(()=>{e.end()}),rh(),setTimeout(i._x_transitioning.finish,o+a),r=!0)})})}function ca(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var es=!1;function as(i,e=()=>{}){return(...t)=>es?e(...t):i(...t)}function WM(i){return(...e)=>es&&i(...e)}var A0=[];function wu(i){A0.push(i)}function XM(i,e){A0.forEach(t=>t(i,e)),es=!0,R0(()=>{Ar(e,(t,n)=>{n(t,()=>{})})}),es=!1}var ah=!1;function qM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),es=!0,ah=!0,R0(()=>{YM(e)}),es=!1,ah=!1}function YM(i){let e=!1;Ar(i,(n,r)=>{ks(n,(s,o)=>{if(e&&DM(s))return o();e=!0,r(s,o)})})}function R0(i){let e=$s;pm((t,n)=>{let r=e(t);return jo(r),()=>{}}),i(),pm(e)}function C0(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=Qo({})),i._x_bindings[e]=t,e=n.includes("camel")?tE(e):e,e){case"value":$M(i,t);break;case"style":JM(i,t);break;case"class":KM(i,t);break;case"selected":case"checked":ZM(i,e,t);break;default:P0(i,e,t);break}}function $M(i,e){if(I0(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=Tc(i.value)===e:i.checked=_m(i.value,e));else if(Hd(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>_m(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")eE(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function KM(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=kd(i,e)}function JM(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=bu(i,e)}function ZM(i,e,t){P0(i,e,t),jM(i,e,t)}function P0(i,e,t){[null,void 0,!1].includes(t)&&iE(e)?i.removeAttribute(e):(L0(e)&&(t=e),QM(i,e,t))}function QM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function jM(i,e,t){i[e]!==t&&(i[e]=t)}function eE(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function tE(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function _m(i,e){return i==e}function Tc(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var nE=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function L0(i){return nE.has(i)}function iE(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function rE(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:D0(i,e,t)}function sE(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,a0(()=>Cs(i,r.expression))}return D0(i,e,t)}function D0(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:L0(e)?!![e,"true"].includes(n):n}function Hd(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function I0(i){return i.type==="radio"||i.localName==="ui-radio"}function N0(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function O0(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function U0({get:i,set:e},{get:t,set:n}){let r=!0,s,o=$s(()=>{let a=i(),l=t();if(r)n(Wu(a)),r=!1;else{let c=JSON.stringify(a),u=JSON.stringify(l);c!==s?n(Wu(a)):c!==u&&e(Wu(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{jo(o)}}function Wu(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function oE(i){(Array.isArray(i)?i:[i]).forEach(t=>t(bl))}var vs={},xm=!1;function aE(i,e){if(xm||(vs=Qo(vs),xm=!0),e===void 0)return vs[i];vs[i]=e,r0(vs[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&vs[i].init()}function lE(){return vs}var F0={};function cE(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?B0(i,t()):(F0[i]=t,()=>{})}function uE(i){return Object.entries(F0).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function B0(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([o,a])=>({name:o,value:a})),s=u0(r);return r=r.map(o=>s.find(a=>a.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),Od(i,r,t).map(o=>{n.push(o.runCleanups),o()}),()=>{for(;n.length;)n.pop()()}}var z0={};function fE(i,e){z0[i]=e}function hE(i,e){return Object.entries(z0).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var dE={get reactive(){return Qo},get release(){return jo},get effect(){return $s},get raw(){return $_},version:"3.14.8",flushAndStopDeferringMutations:mM,dontAutoEvaluateFunctions:a0,disableEffectScheduling:lM,startObservingMutations:Ld,stopObservingMutations:n0,setReactivityEngine:cM,onAttributeRemoved:e0,onAttributesAdded:j_,closestDataStack:Uo,skipDuringClone:as,onlyDuringClone:WM,addRootSelector:M0,addInitSelector:E0,interceptClone:wu,addScopeToNode:Ml,deferMutations:pM,mapAttributes:Ud,evaluateLater:Jn,interceptInit:IM,setEvaluator:yM,mergeProxies:El,extractProp:sE,findClosest:ta,onElRemoved:Rd,closestRoot:Eu,destroyTree:na,interceptor:s0,transition:oh,setStyles:bu,mutateDom:qt,directive:cn,entangle:U0,throttle:O0,debounce:N0,evaluate:Cs,initTree:Ar,nextTick:zd,prefixed:ea,prefix:wM,plugin:oE,magic:Vi,store:aE,start:LM,clone:qM,cloneNode:XM,bound:rE,$data:i0,watch:K_,walk:ks,data:fE,bind:cE},bl=dE;function pE(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var mE=Object.freeze({}),gE=Object.prototype.hasOwnProperty,Tu=(i,e)=>gE.call(i,e),Ps=Array.isArray,Ia=i=>k0(i)==="[object Map]",_E=i=>typeof i=="string",Gd=i=>typeof i=="symbol",Au=i=>i!==null&&typeof i=="object",xE=Object.prototype.toString,k0=i=>xE.call(i),H0=i=>k0(i).slice(8,-1),Vd=i=>_E(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,vE=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},SE=vE(i=>i.charAt(0).toUpperCase()+i.slice(1)),G0=(i,e)=>i!==e&&(i===i||e===e),lh=new WeakMap,ua=[],$i,Ls=Symbol("iterate"),ch=Symbol("Map key iterate");function yE(i){return i&&i._isEffect===!0}function ME(i,e=mE){yE(i)&&(i=i.raw);const t=wE(i,e);return e.lazy||t(),t}function EE(i){i.active&&(V0(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var bE=0;function wE(i,e){const t=function(){if(!t.active)return i();if(!ua.includes(t)){V0(t);try{return AE(),ua.push(t),$i=t,i()}finally{ua.pop(),W0(),$i=ua[ua.length-1]}}};return t.id=bE++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function V0(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var Fo=!0,Wd=[];function TE(){Wd.push(Fo),Fo=!1}function AE(){Wd.push(Fo),Fo=!0}function W0(){const i=Wd.pop();Fo=i===void 0?!0:i}function Hi(i,e,t){if(!Fo||$i===void 0)return;let n=lh.get(i);n||lh.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has($i)||(r.add($i),$i.deps.push(r),$i.options.onTrack&&$i.options.onTrack({effect:$i,target:i,type:e,key:t}))}function ts(i,e,t,n,r,s){const o=lh.get(i);if(!o)return;const a=new Set,l=u=>{u&&u.forEach(h=>{(h!==$i||h.allowRecurse)&&a.add(h)})};if(e==="clear")o.forEach(l);else if(t==="length"&&Ps(i))o.forEach((u,h)=>{(h==="length"||h>=n)&&l(u)});else switch(t!==void 0&&l(o.get(t)),e){case"add":Ps(i)?Vd(t)&&l(o.get("length")):(l(o.get(Ls)),Ia(i)&&l(o.get(ch)));break;case"delete":Ps(i)||(l(o.get(Ls)),Ia(i)&&l(o.get(ch)));break;case"set":Ia(i)&&l(o.get(Ls));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};a.forEach(c)}var RE=pE("__proto__,__v_isRef,__isVue"),X0=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(Gd)),CE=q0(),PE=q0(!0),vm=LE();function LE(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=Nt(this);for(let s=0,o=this.length;s<o;s++)Hi(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(Nt)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){TE();const n=Nt(this)[e].apply(this,t);return W0(),n}}),i}function q0(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?XE:J0:e?WE:K0).get(n))return n;const o=Ps(n);if(!i&&o&&Tu(vm,r))return Reflect.get(vm,r,s);const a=Reflect.get(n,r,s);return(Gd(r)?X0.has(r):RE(r))||(i||Hi(n,"get",r),e)?a:uh(a)?!o||!Vd(r)?a.value:a:Au(a)?i?Z0(a):$d(a):a}}var DE=IE();function IE(i=!1){return function(t,n,r,s){let o=t[n];if(!i&&(r=Nt(r),o=Nt(o),!Ps(t)&&uh(o)&&!uh(r)))return o.value=r,!0;const a=Ps(t)&&Vd(n)?Number(n)<t.length:Tu(t,n),l=Reflect.set(t,n,r,s);return t===Nt(s)&&(a?G0(r,o)&&ts(t,"set",n,r,o):ts(t,"add",n,r)),l}}function NE(i,e){const t=Tu(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&ts(i,"delete",e,void 0,n),r}function OE(i,e){const t=Reflect.has(i,e);return(!Gd(e)||!X0.has(e))&&Hi(i,"has",e),t}function UE(i){return Hi(i,"iterate",Ps(i)?"length":Ls),Reflect.ownKeys(i)}var FE={get:CE,set:DE,deleteProperty:NE,has:OE,ownKeys:UE},BE={get:PE,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},Xd=i=>Au(i)?$d(i):i,qd=i=>Au(i)?Z0(i):i,Yd=i=>i,Ru=i=>Reflect.getPrototypeOf(i);function Pl(i,e,t=!1,n=!1){i=i.__v_raw;const r=Nt(i),s=Nt(e);e!==s&&!t&&Hi(r,"get",e),!t&&Hi(r,"get",s);const{has:o}=Ru(r),a=n?Yd:t?qd:Xd;if(o.call(r,e))return a(i.get(e));if(o.call(r,s))return a(i.get(s));i!==r&&i.get(e)}function Ll(i,e=!1){const t=this.__v_raw,n=Nt(t),r=Nt(i);return i!==r&&!e&&Hi(n,"has",i),!e&&Hi(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function Dl(i,e=!1){return i=i.__v_raw,!e&&Hi(Nt(i),"iterate",Ls),Reflect.get(i,"size",i)}function Sm(i){i=Nt(i);const e=Nt(this);return Ru(e).has.call(e,i)||(e.add(i),ts(e,"add",i,i)),this}function ym(i,e){e=Nt(e);const t=Nt(this),{has:n,get:r}=Ru(t);let s=n.call(t,i);s?$0(t,n,i):(i=Nt(i),s=n.call(t,i));const o=r.call(t,i);return t.set(i,e),s?G0(e,o)&&ts(t,"set",i,e,o):ts(t,"add",i,e),this}function Mm(i){const e=Nt(this),{has:t,get:n}=Ru(e);let r=t.call(e,i);r?$0(e,t,i):(i=Nt(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,o=e.delete(i);return r&&ts(e,"delete",i,void 0,s),o}function Em(){const i=Nt(this),e=i.size!==0,t=Ia(i)?new Map(i):new Set(i),n=i.clear();return e&&ts(i,"clear",void 0,void 0,t),n}function Il(i,e){return function(n,r){const s=this,o=s.__v_raw,a=Nt(o),l=e?Yd:i?qd:Xd;return!i&&Hi(a,"iterate",Ls),o.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function Nl(i,e,t){return function(...n){const r=this.__v_raw,s=Nt(r),o=Ia(s),a=i==="entries"||i===Symbol.iterator&&o,l=i==="keys"&&o,c=r[i](...n),u=t?Yd:e?qd:Xd;return!e&&Hi(s,"iterate",l?ch:Ls),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}},[Symbol.iterator](){return this}}}}function Dr(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${SE(i)} operation ${t}failed: target is readonly.`,Nt(this))}return i==="delete"?!1:this}}function zE(){const i={get(s){return Pl(this,s)},get size(){return Dl(this)},has:Ll,add:Sm,set:ym,delete:Mm,clear:Em,forEach:Il(!1,!1)},e={get(s){return Pl(this,s,!1,!0)},get size(){return Dl(this)},has:Ll,add:Sm,set:ym,delete:Mm,clear:Em,forEach:Il(!1,!0)},t={get(s){return Pl(this,s,!0)},get size(){return Dl(this,!0)},has(s){return Ll.call(this,s,!0)},add:Dr("add"),set:Dr("set"),delete:Dr("delete"),clear:Dr("clear"),forEach:Il(!0,!1)},n={get(s){return Pl(this,s,!0,!0)},get size(){return Dl(this,!0)},has(s){return Ll.call(this,s,!0)},add:Dr("add"),set:Dr("set"),delete:Dr("delete"),clear:Dr("clear"),forEach:Il(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=Nl(s,!1,!1),t[s]=Nl(s,!0,!1),e[s]=Nl(s,!1,!0),n[s]=Nl(s,!0,!0)}),[i,t,e,n]}var[kE,HE,EL,bL]=zE();function Y0(i,e){const t=i?HE:kE;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(Tu(t,r)&&r in n?t:n,r,s)}var GE={get:Y0(!1)},VE={get:Y0(!0)};function $0(i,e,t){const n=Nt(t);if(n!==t&&e.call(i,n)){const r=H0(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var K0=new WeakMap,WE=new WeakMap,J0=new WeakMap,XE=new WeakMap;function qE(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function YE(i){return i.__v_skip||!Object.isExtensible(i)?0:qE(H0(i))}function $d(i){return i&&i.__v_isReadonly?i:Q0(i,!1,FE,GE,K0)}function Z0(i){return Q0(i,!0,BE,VE,J0)}function Q0(i,e,t,n,r){if(!Au(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const o=YE(i);if(o===0)return i;const a=new Proxy(i,o===2?n:t);return r.set(i,a),a}function Nt(i){return i&&Nt(i.__v_raw)||i}function uh(i){return!!(i&&i.__v_isRef===!0)}Vi("nextTick",()=>zd);Vi("dispatch",i=>Da.bind(Da,i));Vi("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),a=K_(()=>{let l;return s(c=>l=c),l},r);t(a)});Vi("store",lE);Vi("data",i=>i0(i));Vi("root",i=>Eu(i));Vi("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=El($E(i))),i._x_refs_proxy));function $E(i){let e=[];return ta(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var Xu={};function j0(i){return Xu[i]||(Xu[i]=0),++Xu[i]}function KE(i,e){return ta(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function JE(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=j0(e))}Vi("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return ZE(i,r,e,()=>{let s=KE(i,t),o=s?s._x_ids[t]:j0(t);return n?`${t}-${o}-${n}`:`${t}-${o}`})});wu((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function ZE(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Vi("el",i=>i);ex("Focus","focus","focus");ex("Persist","persist","persist");function ex(i,e,t){Vi(e,n=>Pi(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}cn("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),o=()=>{let u;return s(h=>u=h),u},a=n(`${e} = __placeholder`),l=u=>a(()=>{},{scope:{__placeholder:u}}),c=o();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,h=i._x_model.set,f=U0({get(){return u()},set(d){h(d)}},{get(){return o()},set(d){l(d)}});r(f)})});cn("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Pi("x-teleport can only be used on a <template> tag",i);let r=bm(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(a=>{s.addEventListener(a,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),Ml(s,{},i);let o=(a,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(a,l):c.includes("append")?l.parentNode.insertBefore(a,l.nextSibling):l.appendChild(a)};qt(()=>{o(s,r,e),as(()=>{Ar(s)})()}),i._x_teleportPutBack=()=>{let a=bm(t);qt(()=>{o(i._x_teleport,a,e)})},n(()=>qt(()=>{s.remove(),na(s)}))});var QE=document.createElement("div");function bm(i){let e=as(()=>document.querySelector(i),()=>QE)();return e||Pi(`Cannot find x-teleport element for selector: "${i}"`),e}var tx=()=>{};tx.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};cn("ignore",tx);cn("effect",as((i,{expression:e},{effect:t})=>{t(Jn(i,e))}));function fh(i,e,t,n){let r=i,s=l=>n(l),o={},a=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=jE(e)),t.includes("camel")&&(e=eb(e)),t.includes("passive")&&(o.passive=!0),t.includes("capture")&&(o.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=Kc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=N0(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=Kc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=O0(s,c)}return t.includes("prevent")&&(s=a(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=a(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=a(s,(l,c)=>{l(c),r.removeEventListener(e,s,o)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=a(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=a(s,(l,c)=>{c.target===i&&l(c)})),(nb(e)||nx(e))&&(s=a(s,(l,c)=>{ib(c,t)||l(c)})),r.addEventListener(e,s,o),()=>{r.removeEventListener(e,s,o)}}function jE(i){return i.replace(/-/g,".")}function eb(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Kc(i){return!Array.isArray(i)&&!isNaN(i)}function tb(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function nb(i){return["keydown","keyup"].includes(i)}function nx(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function ib(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,Kc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,Kc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&wm(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(o=>((o==="cmd"||o==="super")&&(o="meta"),i[`${o}Key`])).length===r.length&&(nx(i.type)||wm(i.key).includes(t[0])))}function wm(i){if(!i)return[];i=tb(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}cn("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let o=Jn(s,t),a;typeof t=="string"?a=Jn(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?a=Jn(s,`${t()} = __placeholder`):a=()=>{};let l=()=>{let f;return o(d=>f=d),Tm(f)?f.get():f},c=f=>{let d;o(m=>d=m),Tm(d)?d.set(f):a(()=>{},{scope:{__placeholder:f}})};typeof t=="string"&&i.type==="radio"&&qt(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let h=es?()=>{}:fh(i,u,e,f=>{c(qu(i,e,f,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||Hd(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(qu(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=h,r(()=>i._x_removeModelListeners.default()),i.form){let f=fh(i.form,"reset",[],d=>{zd(()=>i._x_model&&i._x_model.set(qu(i,e,{target:i},l())))});r(()=>f())}i._x_model={get(){return l()},set(f){c(f)}},i._x_forceModelUpdate=f=>{f===void 0&&typeof t=="string"&&t.match(/\./)&&(f=""),window.fromModel=!0,qt(()=>C0(i,"value",f)),delete window.fromModel},n(()=>{let f=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(f)})});function qu(i,e,t,n){return qt(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if(Hd(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=Yu(t.target.value):e.includes("boolean")?r=Tc(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!rb(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Yu(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Tc(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return I0(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?Yu(r):e.includes("boolean")?Tc(r):e.includes("trim")?r.trim():r}}})}function Yu(i){let e=i?parseFloat(i):null;return sb(e)?e:i}function rb(i,e){return i==e}function sb(i){return!Array.isArray(i)&&!isNaN(i)}function Tm(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}cn("cloak",i=>queueMicrotask(()=>qt(()=>i.removeAttribute(ea("cloak")))));E0(()=>`[${ea("init")}]`);cn("init",as((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));cn("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{qt(()=>{i.textContent=s})})})});cn("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{qt(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,Ar(i),delete i._x_ignoreSelf})})})});Ud(d0(":",p0(ea("bind:"))));var ix=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:o})=>{if(!e){let l={};uE(l),Jn(i,n)(u=>{B0(i,u,r)},{scope:l});return}if(e==="key")return ob(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let a=Jn(i,n);s(()=>a(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),qt(()=>C0(i,e,l,t))})),o(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};ix.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};cn("bind",ix);function ob(i,e){i._x_keyExpression=e}M0(()=>`[${ea("data")}]`);cn("data",(i,{expression:e},{cleanup:t})=>{if(ab(i))return;e=e===""?"{}":e;let n={};eh(n,i);let r={};hE(r,n);let s=Cs(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),eh(s,i);let o=Qo(s);r0(o);let a=Ml(i,o);o.init&&Cs(i,o.init),t(()=>{o.destroy&&Cs(i,o.destroy),a()})});wu((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function ab(i){return es?ah?!0:i.hasAttribute("data-has-alpine-state"):!1}cn("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=Jn(i,t);i._x_doHide||(i._x_doHide=()=>{qt(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{qt(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},o=()=>{i._x_doShow(),i._x_isShown=!0},a=()=>setTimeout(o),l=sh(h=>h?o():s(),h=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,h,o,s):h?a():s()}),c,u=!0;n(()=>r(h=>{!u&&h===c||(e.includes("immediate")&&(h?a():s()),l(h),c=h,u=!1)}))});cn("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=cb(e),s=Jn(i,r.items),o=Jn(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>lb(i,r,s,o)),n(()=>{Object.values(i._x_lookup).forEach(a=>qt(()=>{na(a),a.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function lb(i,e,t,n){let r=o=>typeof o=="object"&&!Array.isArray(o),s=i;t(o=>{ub(o)&&o>=0&&(o=Array.from(Array(o).keys(),p=>p+1)),o===void 0&&(o=[]);let a=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(o))o=Object.entries(o).map(([p,g])=>{let v=Am(e,g,p,o);n(y=>{u.includes(y)&&Pi("Duplicate key on x-for",i),u.push(y)},{scope:{index:p,...v}}),c.push(v)});else for(let p=0;p<o.length;p++){let g=Am(e,o[p],p,o);n(v=>{u.includes(v)&&Pi("Duplicate key on x-for",i),u.push(v)},{scope:{index:p,...g}}),c.push(g)}let h=[],f=[],d=[],m=[];for(let p=0;p<l.length;p++){let g=l[p];u.indexOf(g)===-1&&d.push(g)}l=l.filter(p=>!d.includes(p));let _="template";for(let p=0;p<u.length;p++){let g=u[p],v=l.indexOf(g);if(v===-1)l.splice(p,0,g),h.push([_,p]);else if(v!==p){let y=l.splice(p,1)[0],S=l.splice(v-1,1)[0];l.splice(p,0,S),l.splice(v,0,y),f.push([y,S])}else m.push(g);_=g}for(let p=0;p<d.length;p++){let g=d[p];g in a&&(qt(()=>{na(a[g]),a[g].remove()}),delete a[g])}for(let p=0;p<f.length;p++){let[g,v]=f[p],y=a[g],S=a[v],E=document.createElement("div");qt(()=>{S||Pi('x-for ":key" is undefined or invalid',s,v,a),S.after(E),y.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),E.before(y),y._x_currentIfEl&&y.after(y._x_currentIfEl),E.remove()}),S._x_refreshXForScope(c[u.indexOf(v)])}for(let p=0;p<h.length;p++){let[g,v]=h[p],y=g==="template"?s:a[g];y._x_currentIfEl&&(y=y._x_currentIfEl);let S=c[v],E=u[v],b=document.importNode(s.content,!0).firstElementChild,x=Qo(S);Ml(b,x,s),b._x_refreshXForScope=M=>{Object.entries(M).forEach(([R,T])=>{x[R]=T})},qt(()=>{y.after(b),as(()=>Ar(b))()}),typeof E=="object"&&Pi("x-for key cannot be an object, it must be a string or an integer",s),a[E]=b}for(let p=0;p<m.length;p++)a[m[p]]._x_refreshXForScope(c[u.indexOf(m[p])]);s._x_prevKeys=u})}function cb(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let o=r[1].replace(t,"").trim(),a=o.match(e);return a?(s.item=o.replace(e,"").trim(),s.index=a[1].trim(),a[2]&&(s.collection=a[2].trim())):s.item=o,s}function Am(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(o=>o.trim()).forEach((o,a)=>{r[o]=e[a]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(o=>o.trim()).forEach(o=>{r[o]=e[o]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function ub(i){return!Array.isArray(i)&&!isNaN(i)}function rx(){}rx.inline=(i,{expression:e},{cleanup:t})=>{let n=Eu(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};cn("ref",rx);cn("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Pi("x-if can only be used on a <template> tag",i);let r=Jn(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let a=i.content.cloneNode(!0).firstElementChild;return Ml(a,{},i),qt(()=>{i.after(a),as(()=>Ar(a))()}),i._x_currentIfEl=a,i._x_undoIf=()=>{qt(()=>{na(a),a.remove()}),delete i._x_currentIfEl},a},o=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(a=>{a?s():o()})),n(()=>i._x_undoIf&&i._x_undoIf())});cn("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>JE(i,r))});wu((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});Ud(d0("@",p0(ea("on:"))));cn("on",as((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?Jn(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let o=fh(i,e,t,a=>{s(()=>{},{scope:{$event:a},params:[a]})});r(()=>o())}));Cu("Collapse","collapse","collapse");Cu("Intersect","intersect","intersect");Cu("Focus","trap","focus");Cu("Mask","mask","mask");function Cu(i,e,t){cn(e,n=>Pi(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}bl.setEvaluator(c0);bl.setReactivityEngine({reactive:$d,effect:ME,release:EE,raw:Nt});var fb=bl,Kd=fb;function vr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function sx(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var yi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Qa={duration:.5,overwrite:!1,delay:0},Jd,An,Ut,nr=1e8,bn=1/nr,hh=Math.PI*2,hb=hh/4,db=0,ox=Math.sqrt,pb=Math.cos,mb=Math.sin,Mn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},Rr=function(e){return typeof e=="number"},Zd=function(e){return typeof e>"u"},ar=function(e){return typeof e=="object"},si=function(e){return e!==!1},Qd=function(){return typeof window<"u"},Ol=function(e){return Jt(e)||Mn(e)},ax=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zn=Array.isArray,gb=/random\([^)]+\)/g,_b=/,\s*/g,Rm=/(?:-?\.?\d|\.)+/gi,lx=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Mo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,$u=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,cx=/[+-]=-?[.\d]+/,xb=/[^,'"\[\]\s]+/gi,vb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Ht,Ki,dh,jd,Ei={},Jc={},ux,fx=function(e){return(Jc=Bo(e,Ei))&&ci},ep=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ja=function(e,t){return!t&&console.warn(e)},hx=function(e,t){return e&&(Ei[e]=t)&&Jc&&(Jc[e]=t)||Ei},el=function(){return 0},Sb={suppressEvents:!0,isStart:!0,kill:!1},Ac={suppressEvents:!0,kill:!1},yb={suppressEvents:!0},tp={},$r=[],ph={},dx,pi={},Ku={},Cm=30,Rc=[],np="",ip=function(e){var t=e[0],n,r;if(ar(t)||Jt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Rc.length;r--&&!Rc[r].targetTest(t););n=Rc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Ox(e[r],n)))||e.splice(r,1);return e},Ds=function(e){return e._gsap||ip(Li(e))[0]._gsap},px=function(e,t,n){return(n=e[t])&&Jt(n)?e[t]():Zd(n)&&e.getAttribute&&e.getAttribute(t)||n},oi=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},kt=function(e){return Math.round(e*1e7)/1e7||0},To=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Mb=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},Zc=function(){var e=$r.length,t=$r.slice(0),n,r;for(ph={},$r.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},rp=function(e){return!!(e._initted||e._startAt||e.add)},mx=function(e,t,n,r){$r.length&&!An&&Zc(),e.render(t,n,!!(An&&t<0&&rp(e))),$r.length&&!An&&Zc()},gx=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(xb).length<2?t:Mn(e)?e.trim():e},_x=function(e){return e},bi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Eb=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},Bo=function(e,t){for(var n in t)e[n]=t[n];return e},Pm=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ar(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Qc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Na=function(e){var t=e.parent||Ht,n=e.keyframes?Eb(zn(e.keyframes)):bi;if(si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},bb=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},xx=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Pu=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},ns=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Is=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},wb=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},mh=function(e,t,n,r){return e._startAt&&(An?e._startAt.revert(Ac):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Tb=function i(e){return!e||e._ts&&i(e.parent)},Lm=function(e){return e._repeat?zo(e._tTime,e=e.duration()+e._rDelay)*e:0},zo=function(e,t){var n=Math.floor(e=kt(e/t));return e&&n===e?n-1:n},jc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Lu=function(e){return e._end=kt(e._start+(e._tDur/Math.abs(e._ts||e._rts||bn)||0))},Du=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=kt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Lu(e),n._dirty||Is(n,e)),e},vx=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=jc(e.rawTime(),t),(!t._dur||wl(0,t.totalDuration(),n)-t._tTime>bn)&&t.render(n,!0)),Is(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},Qi=function(e,t,n,r){return t.parent&&ns(t),t._start=kt((Rr(n)?n:!n&&eu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Ht?Ti(e,n,t):e._time)+t._delay),t._end=kt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),xx(e,t,"_first","_last",e._sort?"_start":0),eu(t)||(e._recent=t),r||vx(e,t),e._ts<0&&Du(e,e._tTime),e},Sx=function(e,t){return(Ei.ScrollTrigger||ep("scrollTrigger",t))&&Ei.ScrollTrigger.create(t,e)},yx=function(e,t,n,r,s){if(op(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!An&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&dx!==gi.frame)return $r.push(e),e._lazy=[s,r],1},Ab=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},eu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Rb=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&Ab(e)&&!(!e._initted&&eu(e))||(e._ts<0||e._dp._ts<0)&&!eu(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=wl(0,e._tDur,t),u=zo(l,a),e._yoyo&&u&1&&(o=1-o),u!==zo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||An||r||e._zTime===bn||!t&&e._zTime){if(!e._initted&&yx(e,t,r,n,l))return;for(h=e._zTime,e._zTime=t||(n?bn:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&mh(e,t,n,!0),e._onUpdate&&!n&&xi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&ns(e,1),!n&&!An&&(xi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Cb=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ko=function(e,t,n,r){var s=e._repeat,o=kt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:kt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Du(e,e._tTime=e._tDur*a),e.parent&&Lu(e),n||Is(e.parent,e),e},Dm=function(e){return e instanceof ei?Is(e):ko(e,e._dur)},Pb={_start:0,endTime:el,totalDuration:el},Ti=function i(e,t,n){var r=e.labels,s=e._recent||Pb,o=e.duration()>=nr?s.endTime(!1):e._dur,a,l,c;return Mn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(zn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Oa=function(e,t,n){var r=Rr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new on(t[0],o,t[s+1])},ls=function(e,t){return e||e===0?t(e):t},wl=function(e,t,n){return n<e?e:n>t?t:n},Fn=function(e,t){return!Mn(e)||!(t=vb.exec(e))?"":t[1]},Lb=function(e,t,n){return ls(n,function(r){return wl(e,t,r)})},gh=[].slice,Mx=function(e,t){return e&&ar(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ar(e[0]))&&!e.nodeType&&e!==Ki},Db=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Mn(r)&&!t||Mx(r,1)?(s=n).push.apply(s,Li(r)):n.push(r)})||n},Li=function(e,t,n){return Ut&&!t&&Ut.selector?Ut.selector(e):Mn(e)&&!n&&(dh||!Ho())?gh.call((t||jd).querySelectorAll(e),0):zn(e)?Db(e,n):Mx(e)?gh.call(e,0):e?[e]:[]},_h=function(e){return e=Li(e)[0]||ja("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Li(t,n.querySelectorAll?n:n===e?ja("Invalid scope")||jd.createElement("div"):e)}},Ex=function(e){return e.sort(function(){return .5-Math.random()})},bx=function(e){if(Jt(e))return e;var t=ar(e)?e:{each:e},n=Ns(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,h=r;return Mn(r)?u=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],h=r[1]),function(f,d,m){var _=(m||t).length,p=o[_],g,v,y,S,E,b,x,M,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,nr])[1],!R){for(x=-1e8;x<(x=m[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=o[_]=[],g=l?Math.min(R,_)*u-.5:r%R,v=R===nr?0:l?_*h/R-.5:r/R|0,x=0,M=nr,b=0;b<_;b++)y=b%R-g,S=v-(b/R|0),p[b]=E=c?Math.abs(c==="y"?S:y):ox(y*y+S*S),E>x&&(x=E),E<M&&(M=E);r==="random"&&Ex(p),p.max=x-M,p.min=M,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(r==="edges"?-1:1),p.b=_<0?s-_:s,p.u=Fn(t.amount||t.each)||0,n=n&&_<0?Xb(n):n}return _=(p[f]-p.min)/p.max||0,kt(p.b+(n?n(_):_)*p.v)+p.u}},xh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=kt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Rr(n)?0:Fn(n))}},wx=function(e,t){var n=zn(e),r,s;return!n&&ar(e)&&(r=n=e.radius||nr,e.values?(e=Li(e.values),(s=!Rr(e[0]))&&(r*=r)):e=xh(e.increment)),ls(t,n?Jt(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=nr,u=0,h=e.length,f,d;h--;)s?(f=e[h].x-a,d=e[h].y-l,f=f*f+d*d):f=Math.abs(e[h]-a),f<c&&(c=f,u=h);return u=!r||c<=r?e[u]:o,s||u===o||Rr(o)?u:u+Fn(o)}:xh(e))},Tx=function(e,t,n,r){return ls(zn(e)?!t:n===!0?!!(n=0):!r,function(){return zn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Ib=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},Nb=function(e,t){return function(n){return e(parseFloat(n))+(t||Fn(n))}},Ob=function(e,t,n){return Rx(e,t,0,1,n)},Ax=function(e,t,n){return ls(n,function(r){return e[~~t(r)]})},Ub=function i(e,t,n){var r=t-e;return zn(e)?Ax(e,i(0,e.length),t):ls(n,function(s){return(r+(s-e)%r)%r+e})},Fb=function i(e,t,n){var r=t-e,s=r*2;return zn(e)?Ax(e,i(0,e.length-1),t):ls(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},tl=function(e){return e.replace(gb,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(_b);return Tx(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Rx=function(e,t,n,r,s){var o=t-e,a=r-n;return ls(s,function(l){return n+((l-e)/o*a||0)})},Bb=function i(e,t,n,r){var s=isNaN(e+t)?0:function(d){return(1-d)*e+d*t};if(!s){var o=Mn(e),a={},l,c,u,h,f;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(zn(e)&&!zn(t)){for(u=[],h=e.length,f=h-2,c=1;c<h;c++)u.push(i(e[c-1],e[c]));h--,s=function(m){m*=h;var _=Math.min(f,~~m);return u[_](m-_)},n=t}else r||(e=Bo(zn(e)?[]:{},e));if(!u){for(l in t)sp.call(a,e,l,"get",t[l]);s=function(m){return cp(m,a)||(o?e.p:e)}}}return ls(n,s)},Im=function(e,t,n){var r=e.labels,s=nr,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(e,t,n){var r=e.vars,s=r[t],o=Ut,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&$r.length&&Zc(),a&&(Ut=a),u=l?s.apply(c,l):s.call(c),Ut=o,u},Ma=function(e){return ns(e),e.scrollTrigger&&e.scrollTrigger.kill(!!An),e.progress()<1&&xi(e,"onInterrupt"),e},Eo,Cx=[],Px=function(e){if(e)if(e=!e.name&&e.default||e,Qd()||e.headless){var t=e.name,n=Jt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:el,render:cp,add:sp,kill:tw,modifier:ew,rawVars:0},o={targetTest:0,get:0,getSetter:lp,aliases:{},register:0};if(Ho(),e!==r){if(pi[t])return;bi(r,bi(Qc(e,s),o)),Bo(r.prototype,Bo(s,Qc(e,o))),pi[r.prop=t]=r,e.targetTest&&(Rc.push(r),tp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}hx(t,r),e.register&&e.register(ci,r,ai)}else Cx.push(e)},Dt=255,Ea={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},Ju=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},Lx=function(e,t,n){var r=e?Rr(e)?[e>>16,e>>8&Dt,e&Dt]:0:Ea.black,s,o,a,l,c,u,h,f,d,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ea[e])r=Ea[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Dt,r&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Rm),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=Ju(l+1/3,s,o),r[1]=Ju(l,s,o),r[2]=Ju(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(lx),n&&r.length<4&&(r[3]=1),r}else r=e.match(Rm)||Ea.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Dt,o=r[1]/Dt,a=r[2]/Dt,h=Math.max(s,o,a),f=Math.min(s,o,a),u=(h+f)/2,h===f?l=c=0:(d=h-f,c=u>.5?d/(2-h-f):d/(h+f),l=h===s?(o-a)/d+(o<a?6:0):h===o?(a-s)/d+2:(s-o)/d+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Dx=function(e){var t=[],n=[],r=-1;return e.split(Kr).forEach(function(s){var o=s.match(Mo)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},Nm=function(e,t,n){var r="",s=(e+r).match(Kr),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(f){return(f=Lx(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Dx(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Kr,"1").split(Mo),h=c.length-1;a<h;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Kr),h=c.length-1;a<h;a++)r+=c[a]+s[a];return r+c[h]},Kr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ea)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),zb=/hsl[a]?\(/,Ix=function(e){var t=e.join(" "),n;if(Kr.lastIndex=0,Kr.test(t))return n=zb.test(t),e[1]=Nm(e[1],n),e[0]=Nm(e[0],n,Dx(e[1])),!0},nl,gi=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,h,f,d,m=function _(p){var g=i()-r,v=p===!0,y,S,E,b;if((g>e||g<0)&&(n+=g-t),r+=g,E=r-n,y=E-o,(y>0||v)&&(b=++h.frame,f=E-h.time*1e3,h.time=E=E/1e3,o+=y+(y>=s?0:s-y),S=1),v||(l=c(_)),S)for(d=0;d<a.length;d++)a[d](E,f,b,p)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){ux&&(!dh&&Qd()&&(Ki=dh=window,jd=Ki.document||{},Ei.gsap=ci,(Ki.gsapVersions||(Ki.gsapVersions=[])).push(ci.version),fx(Jc||Ki.GreenSockGlobals||!Ki.gsap&&Ki||{}),Cx.forEach(Px)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},nl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),nl=0,c=el},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,g,v){var y=g?function(S,E,b,x){p(S,E,b,x),h.remove(y)}:p;return h.remove(p),a[v?"unshift":"push"](y),Ho(),y},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&d>=g&&d--},_listeners:a},h}(),Ho=function(){return!nl&&gi.wake()},_t={},kb=/^[\d.\-M][\d.\-,\s]/,Hb=/["']/g,Gb=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(Hb,"").trim():+c,r=l.substr(a+1).trim();return t},Vb=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},Wb=function(e){var t=(e+"").split("("),n=_t[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Gb(t[1])]:Vb(e).split(",").map(gx)):_t._CE&&kb.test(e)?_t._CE("",e):n},Xb=function(e){return function(t){return 1-e(1-t)}},Ns=function(e,t){return e&&(Jt(e)?e:_t[e]||Wb(e))||t},Ks=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return oi(e,function(a){_t[a]=Ei[a]=s,_t[o=a.toLowerCase()]=n;for(var l in s)_t[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_t[a+"."+l]=s[l]}),s},Nx=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Zu=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/hh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*mb((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Nx(a);return s=hh/s,l.config=function(c,u){return i(e,c,u)},l},Qu=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Nx(n);return r.config=function(s){return i(e,s)},r};oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ks(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});_t.Linear.easeNone=_t.none=_t.Linear.easeIn;Ks("Elastic",Zu("in"),Zu("out"),Zu());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Ks("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ks("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ks("Circ",function(i){return-(ox(1-i*i)-1)});Ks("Sine",function(i){return i===1?1:-pb(i*hb)+1});Ks("Back",Qu("in"),Qu("out"),Qu());_t.SteppedEase=_t.steps=Ei.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-bn;return function(a){return((r*wl(0,o,a)|0)+s)*n}}};Qa.ease=_t["quad.out"];oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return np+=i+","+i+"Params,"});var Ox=function(e,t){this.id=db++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:px,this.set=t?t.getSetter:lp},il=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ko(this,+t.duration,1,1),this.data=t.data,Ut&&(this._ctx=Ut,Ut.data.push(this)),nl||gi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,ko(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Ho(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Du(this,n),!s._dp||s.parent||vx(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===bn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),mx(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Lm(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Lm(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?zo(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?jc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(wl(-Math.abs(this._delay),a,s),r!==!1),Lu(this),wb(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ho(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==bn,o;if(s)for(this._tTime-=bn,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+bn){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=kt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Qi(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?jc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=yb);var r=An;return An=n,rp(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Dm(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Dm(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Ti(this,n),si(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,si(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-bn)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Jt(n)?n:_x,l=function(){var u=r.then;r.then=null,s&&s(),Jt(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){Ma(this)},i}();bi(il.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var ei=function(i){sx(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Ht&&Qi(n.parent||Ht,vr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Sx(vr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Oa(0,arguments,this),this},t.from=function(r,s,o){return Oa(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Oa(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Na(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(r,s,Ti(this,o),1),this},t.call=function(r,s,o){return Qi(this,on.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new on(r,o,Ti(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Na(o).immediateRender=si(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,h){return a.startAt=o,Na(a).immediateRender=si(a.immediateRender),this.staggerTo(r,s,a,l,c,u,h)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:kt(r),h=this._zTime<0!=r<0&&(this._initted||!c),f,d,m,_,p,g,v,y,S,E,b,x;if(this!==Ht&&u>l&&r>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),f=u,S=this._start,y=this._ts,g=!y,h&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(b=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(f=kt(u%p),u===l?(_=this._repeat,f=c):(E=kt(u/p),_=~~E,_&&_===E&&(f=c,_--),f>c&&(f=c)),E=zo(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),b&&_&1&&(f=c-f,x=1),_!==E&&!this._lock){var M=b&&E&1,R=M===(b&&_&1);if(_<E&&(M=!M),a=M?0:u%c?c:u,this._lock=1,this.render(a||(x?0:kt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Cb(this,kt(a),kt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!E&&(xi(this,"onStart"),this._tTime!==u))return this;if(f>=a&&r>=0)for(d=this._first;d;){if(m=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,s,o),f!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=-1e-8);break}}d=m}else{d=this._last;for(var T=r<0?r:f;d;){if(m=d._prev,(d._act||T<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(r,s,o);if(d.render(d._ts>0?(T-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(T-d._start)*d._ts,s,o||An&&rp(d)),f!==this._time||!this._ts&&!g){v=0,m&&(u+=this._zTime=T?-1e-8:bn);break}}d=m}}if(v&&!s&&(this.pause(),v.render(f>=a?0:-1e-8)._zTime=f>=a?1:-1,this._ts))return this._start=S,Lu(this),this.render(r,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&ns(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(xi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Rr(s)||(s=Ti(this,s,r)),!(r instanceof il)){if(zn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Mn(r))return this.addLabel(r,s);if(Jt(r))r=on.delayedCall(0,r);else return this}return this!==r?Qi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-1e8);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof on?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Mn(r)?this.removeLabel(r):Jt(r)?this.killTweensOf(r):(r.parent===this&&Pu(this,r),r===this._recent&&(this._recent=this._last),Is(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=kt(gi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ti(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=on.delayedCall(0,s||el,o);return a.data="isPause",this._hasPause=1,Qi(this,a,Ti(this,r))},t.removePause=function(r){var s=this._first;for(r=Ti(this,r);s;)s._start===r&&s.data==="isPause"&&ns(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Hr!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Li(r),l=this._first,c=Rr(s),u;l;)l instanceof on?Mb(l._targets,a)&&(c?(!Hr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ti(o,r),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,f=l.immediateRender,d,m=on.to(o,bi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||bn,onStart:function(){if(o.pause(),!d){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&ko(m,p,0,1).render(m._time,!0,!0),d=1}u&&u.apply(m,h||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,bi({startAt:{time:Ti(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Im(this,Ti(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Im(this,Ti(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+bn)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=kt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Is(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Is(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=nr,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Qi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=kt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ko(o,o===Ht&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Ht._ts&&(mx(Ht,jc(r,Ht)),dx=gi.frame),gi.frame>=Cm){Cm+=yi.autoSleep||120;var s=Ht._first;if((!s||!s._ts)&&yi.autoSleep&&gi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||gi.sleep()}}},e}(il);bi(ei.prototype,{_lock:0,_hasPause:0,_forcing:0});var qb=function(e,t,n,r,s,o,a){var l=new ai(this._pt,e,t,0,1,kx,null,s),c=0,u=0,h,f,d,m,_,p,g,v;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=tl(r)),o&&(v=[n,r],o(v,e,t),n=v[0],r=v[1]),f=n.match($u)||[];h=$u.exec(r);)m=h[0],_=r.substring(c,h.index),d?d=(d+1)%5:_.substr(-5)==="rgba("&&(d=1),m!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?To(p,m)-p:parseFloat(m)-p,m:d&&d<4?Math.round:0},c=$u.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(cx.test(r)||g)&&(l.e=0),this._pt=l,l},sp=function(e,t,n,r,s,o,a,l,c,u){Jt(r)&&(r=r(s||0,e,o));var h=e[t],f=n!=="get"?n:Jt(h)?c?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,d=Jt(h)?c?Zb:Bx:ap,m;if(Mn(r)&&(~r.indexOf("random(")&&(r=tl(r)),r.charAt(1)==="="&&(m=To(f,r)+(Fn(f)||0),(m||m===0)&&(r=m))),!u||f!==r||vh)return!isNaN(f*r)&&r!==""?(m=new ai(this._pt,e,t,+f||0,r-(f||0),typeof h=="boolean"?jb:zx,0,d),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!h&&!(t in e)&&ep(t,r),qb.call(this,e,t,f,r,d,l||yi.stringFilter,c))},Yb=function(e,t,n,r,s){if(Jt(e)&&(e=Ua(e,s,t,n,r)),!ar(e)||e.style&&e.nodeType||zn(e)||ax(e))return Mn(e)?Ua(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Ua(e[a],s,t,n,r);return o},Ux=function(e,t,n,r,s,o){var a,l,c,u;if(pi[e]&&(a=new pi[e]).init(s,a.rawVars?t[e]:Yb(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new ai(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==Eo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Hr,vh,op=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,h=r.yoyoEase,f=r.keyframes,d=r.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,v=g&&g.data==="nested"?g.vars.targets:p,y=e._overwrite==="auto"&&!Jd,S=e.timeline,E=r.easeReverse||h,b,x,M,R,T,I,O,G,D,B,W,N,J;if(S&&(!f||!s)&&(s="none"),e._ease=Ns(s,Qa.ease),e._rEase=E&&(Ns(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(G=p[0]?Ds(p[0]).harness:0,N=G&&r[G.prop],b=Qc(r,tp),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!d?_.render(-1,!0):_.revert(u&&m?Ac:Sb),_._lazy=0),o){if(ns(e._startAt=on.set(p,bi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An||!a&&!d)&&e._startAt.revert(Ac),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(a=!1),M=bi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&si(l),immediateRender:a,stagger:0,parent:g},b),N&&(M[G.prop]=N),ns(e._startAt=on.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An?e._startAt.revert(Ac):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,bn,bn);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&si(l)||l&&!m,x=0;x<p.length;x++){if(T=p[x],O=T._gsap||ip(p)[x]._gsap,e._ptLookup[x]=B={},ph[O.id]&&$r.length&&Zc(),W=v===p?x:v.indexOf(T),G&&(D=new G).init(T,N||b,e,W,v)!==!1&&(e._pt=R=new ai(e._pt,T,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(V){B[V]=R}),D.priority&&(I=1)),!G||N)for(M in b)pi[M]&&(D=Ux(M,b,e,W,T,v))?D.priority&&(I=1):B[M]=R=sp.call(e,T,M,"get",b[M],W,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(T,e._op[x]),y&&e._pt&&(Hr=e,Ht.killTweensOf(T,B,e.globalTime(t)),J=!e.parent,Hr=0),e._pt&&l&&(ph[O.id]=1)}I&&Hx(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!J,f&&t<=0&&S.render(nr,!0,!0)},$b=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,f,d;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,d=e._targets.length;d--;){if(u=f[d][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return vh=1,e.vars[t]="+=0",op(e,a),vh=0,l?ja(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(d=c.length;d--;)h=c[d],u=h._pt||h,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=jt(n)+Fn(h.e)),h.b&&(h.b=u.s+Fn(h.b))},Kb=function(e,t){var n=e[0]?Ds(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=Bo({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Jb=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(zn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ua=function(e,t,n,r,s){return Jt(e)?e.call(t,n,r,s):Mn(e)&&~e.indexOf("random(")?tl(e):e},tu=np+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Fx={};oi(tu+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Fx[i]=1});tu=tu.split(",");var on=function(i){sx(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Na(r))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,f=l.stagger,d=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=r.parent||Ht,v=(zn(n)||ax(n)?Rr(n[0]):"length"in r)?[n]:Li(n),y,S,E,b,x,M,R,T;if(a._targets=v.length?ip(v):ja("GSAP target "+n+" not found. https://gsap.com",!yi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,m||f||Ol(c)||Ol(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(y=a.timeline=new ei({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:v}),y.kill(),y.parent=y._dp=vr(a),y._start=0,f||Ol(c)||Ol(u)){if(b=v.length,R=f&&bx(f),ar(f))for(x in f)~tu.indexOf(x)&&(T||(T={}),T[x]=f[x]);for(S=0;S<b;S++)E=Qc(r,Fx),E.stagger=0,I&&(E.easeReverse=I),T&&Bo(E,T),M=v[S],E.duration=+Ua(c,vr(a),S,M,v),E.delay=(+Ua(u,vr(a),S,M,v)||0)-a._delay,!f&&b===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),y.to(M,E,R?R(S,M,v):0),y._ease=_t.none;y.duration()?c=u=0:a.timeline=0}else if(m){Na(bi(y.vars.defaults,{ease:"none"})),y._ease=Ns(m.ease||r.ease||"none");var O=0,G,D,B;if(zn(m))m.forEach(function(W){return y.to(v,W,">")}),y.duration();else{E={};for(x in m)x==="ease"||x==="easeEach"||Jb(x,m[x],E,m.easeEach);for(x in E)for(G=E[x].sort(function(W,N){return W.t-N.t}),O=0,S=0;S<G.length;S++)D=G[S],B={ease:D.e,duration:(D.t-(S?G[S-1].t:0))/100*c},B[x]=D.v,y.to(v,B,O),O+=B.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return d===!0&&!Jd&&(Hr=vr(a),Ht.killTweensOf(v),Hr=0),Qi(g,vr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!c&&!m&&a._start===kt(g._time)&&si(h)&&Tb(vr(a))&&g.data!=="nested")&&(a._tTime=-1e-8,a.render(Math.max(0,-u)||0)),p&&Sx(vr(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,h=r>l-bn&&!u?l:r<bn?0:r,f,d,m,_,p,g,v,y;if(!c)Rb(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=h,y=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(f=kt(h%_),h===l?(m=this._repeat,f=c):(p=kt(h/_),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),g=this._yoyo&&m&1,g&&(f=c-f),p=zo(this._tTime,_),f===a&&!o&&this._initted&&m===p)return this._tTime=h,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(kt(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(yx(this,u?r:f,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=f<a;if(S!==this._inv){var E=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=h,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(xi(this,"onStart"),this._tTime!==h))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;y&&y.render(r<0?r:y._dur*y._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&mh(this,r,s,o),xi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&mh(this,r,!0,!0),(r||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&ns(this,1),!s&&!(u&&!a)&&(h||a||g)&&(xi(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){nl||gi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||op(this,c),u=this._ease(c/this._dur),$b(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Du(this,0),this.parent||xx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?Ma(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Hr&&Hr.vars.overwrite!==!0)._first||Ma(this),this.parent&&o!==this.timeline.totalDuration()&&ko(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Li(r):a,c=this._ptLookup,u=this._pt,h,f,d,m,_,p,g;if((!s||s==="all")&&bb(a,l))return s==="all"&&(this._pt=0),Ma(this);for(h=this._op=this._op||[],s!=="all"&&(Mn(s)&&(_={},oi(s,function(v){return _[v]=1}),s=_),s=Kb(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],s==="all"?(h[g]=s,m=f,d={}):(d=h[g]=h[g]||{},m=s);for(_ in m)p=f&&f[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Pu(this,p,"_pt"),delete f[_]),d!=="all"&&(d[_]=1)}return this._initted&&!this._pt&&u&&Ma(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Oa(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Oa(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Ht.killTweensOf(r,s,o)},e}(il);bi(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});oi("staggerTo,staggerFrom,staggerFromTo",function(i){on[i]=function(){var e=new ei,t=gh.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var ap=function(e,t,n){return e[t]=n},Bx=function(e,t,n){return e[t](n)},Zb=function(e,t,n,r){return e[t](r.fp,n)},Qb=function(e,t,n){return e.setAttribute(t,n)},lp=function(e,t){return Jt(e[t])?Bx:Zd(e[t])&&e.setAttribute?Qb:ap},zx=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},jb=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},kx=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},cp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},ew=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},tw=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Pu(this,t,"_pt"):t.dep||(n=1),t=r;return!n},nw=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Hx=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},ai=function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||zx,this.d=l||this,this.set=c||ap,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=nw,this.m=n,this.mt=s,this.tween=r},i}();oi(np+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return tp[i]=1});Ei.TweenMax=Ei.TweenLite=on;Ei.TimelineLite=Ei.TimelineMax=ei;Ht=new ei({sortChildren:!1,defaults:Qa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});yi.stringFilter=Ix;var Os=[],Cc={},iw=[],Om=0,rw=0,ju=function(e){return(Cc[e]||iw).map(function(t){return t()})},rl=function(){var e=Date.now(),t=[];e-Om>2&&(ju("matchMediaInit"),Os.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Ki.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ju("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Om=e,ju("matchMedia"))},Gx=function(){function i(t,n){this.selector=n&&_h(n),this.data=[],this._r=[],this.isReverted=!1,this.id=rw++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Jt(n)&&(s=r,r=n,n=Jt);var o=this,a=function(){var c=Ut,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=_h(s)),Ut=o,h=r.apply(o,arguments),Jt(h)&&o._r.push(h),Ut=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Jt?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=Ut;Ut=null,n(this),Ut=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof on&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof ei?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Os.length;o--;)Os[o].id===this.id&&Os.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(rl):a.removeEventListener("change",rl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),sw=function(){function i(t){this.contexts=[],this.scope=t,Ut&&Ut.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ar(n)||(n={matches:n});var o=new Gx(0,s||this.scope),a=o.conditions={},l,c,u;Ut&&!o.selector&&(o.selector=Ut.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Ki.matchMedia(n[c]),l&&(Os.indexOf(o)<0&&Os.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(rl):l.addEventListener("change",rl),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),nu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return Px(r)})},timeline:function(e){return new ei(e)},getTweensOf:function(e,t){return Ht.getTweensOf(e,t)},getProperty:function(e,t,n,r){Mn(e)&&(e=Li(e)[0]);var s=Ds(e||{}).get,o=n?_x:gx;return n==="native"&&(n=""),e&&(t?o((pi[t]&&pi[t].get||s)(e,t,n,r)):function(a,l,c){return o((pi[a]&&pi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Li(e),e.length>1){var r=e.map(function(u){return ci.quickSetter(u,t,n)}),s=r.length;return function(u){for(var h=s;h--;)r[h](u)}}e=e[0]||{};var o=pi[t],a=Ds(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;Eo._pt=0,h.init(e,n?u+n:u,Eo,0,[e]),h.render(1,h),Eo._pt&&cp(1,Eo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=ci.to(e,bi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Ht.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Ns(e.ease,Qa.ease)),Pm(Qa,e||{})},config:function(e){return Pm(yi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!pi[a]&&!Ei[a]&&ja(t+" effect requires "+a+" plugin.")}),Ku[t]=function(a,l,c){return n(Li(a),bi(l||{},s),c)},o&&(ei.prototype[t]=function(a,l,c){return this.add(Ku[t](a,ar(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){_t[e]=Ns(t)},parseEase:function(e,t){return arguments.length?Ns(e,t):_t},getById:function(e){return Ht.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ei(e),r,s;for(n.smoothChildTiming=si(e.smoothChildTiming),Ht.remove(n),n._dp=0,n._time=n._tTime=Ht._time,r=Ht._first;r;)s=r._next,(t||!(!r._dur&&r instanceof on&&r.vars.onComplete===r._targets[0]))&&Qi(n,r,r._start-r._delay),r=s;return Qi(Ht,n,0),n},context:function(e,t){return e?new Gx(e,t):Ut},matchMedia:function(e){return new sw(e)},matchMediaRefresh:function(){return Os.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||rl()},addEventListener:function(e,t){var n=Cc[e]||(Cc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Cc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Ub,wrapYoyo:Fb,distribute:bx,random:Tx,snap:wx,normalize:Ob,getUnit:Fn,clamp:Lb,splitColor:Lx,toArray:Li,selector:_h,mapRange:Rx,pipe:Ib,unitize:Nb,interpolate:Bb,shuffle:Ex},install:fx,effects:Ku,ticker:gi,updateRoot:ei.updateRoot,plugins:pi,globalTimeline:Ht,core:{PropTween:ai,globals:hx,Tween:on,Timeline:ei,Animation:il,getCache:Ds,_removeLinkedListItem:Pu,reverting:function(){return An},context:function(e){return e&&Ut&&(Ut.data.push(e),e._ctx=Ut),Ut},suppressOverwrites:function(e){return Jd=e}}};oi("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return nu[i]=on[i]});gi.add(ei.updateRoot);Eo=nu.to({},{duration:0});var ow=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},aw=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=ow(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},ef=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Mn(s)&&(l={},oi(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}aw(a,s)}}}},ci=nu.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ef("roundProps",xh),ef("modifiers"),ef("snap",wx))||nu;on.version=ei.version=ci.version="3.15.1";ux=1;Qd()&&Ho();_t.Power0;_t.Power1;_t.Power2;_t.Power3;_t.Power4;_t.Linear;_t.Quad;_t.Cubic;_t.Quart;_t.Quint;_t.Strong;_t.Elastic;_t.Back;_t.SteppedEase;_t.Bounce;_t.Sine;_t.Expo;_t.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Um,Gr,Ao,up,ws,Fm,fp,lw=function(){return typeof window<"u"},Cr={},Ss=180/Math.PI,Ro=Math.PI/180,js=Math.atan2,Bm=1e8,hp=/([A-Z])/g,cw=/(left|right|width|margin|padding|x)/i,uw=/[\s,\(]\S/,ji={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Sh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fw=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},hw=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},dw=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pw=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Vx=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Wx=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},mw=function(e,t,n){return e.style[t]=n},gw=function(e,t,n){return e.style.setProperty(t,n)},_w=function(e,t,n){return e._gsap[t]=n},xw=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},vw=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Sw=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Gt="transform",li=Gt+"Origin",yw=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in Cr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=ji[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Sr(r,a)}):this.tfm[e]=o.x?o[e]:Sr(r,e),e===li&&(this.tfm.zOrigin=o.zOrigin);else return ji.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Gt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(li,t,"")),e=Gt}(s||t)&&this.props.push(e,t,s[e])},Xx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Mw=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(hp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=fp(),(!s||!s.isStart)&&!n[Gt]&&(Xx(n),r.zOrigin&&n[li]&&(n[li]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},qx=function(e,t){var n={target:e,props:[],revert:Mw,save:yw};return e._gsap||ci.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},Yx,yh=function(e,t){var n=Gr.createElementNS?Gr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Gr.createElement(e);return n&&n.style?n:Gr.createElement(e)},vi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(hp,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Go(t)||t,1)||""},zm="O,Moz,ms,Ms,Webkit".split(","),Go=function(e,t,n){var r=t||ws,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(zm[o]+e in s););return o<0?null:(o===3?"ms":o>=0?zm[o]:"")+e},Mh=function(){lw()&&window.document&&(Um=window,Gr=Um.document,Ao=Gr.documentElement,ws=yh("div")||{style:{}},yh("div"),Gt=Go(Gt),li=Gt+"Origin",ws.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Yx=!!Go("perspective"),fp=ci.core.reverting,up=1)},km=function(e){var t=e.ownerSVGElement,n=yh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),Ao.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),Ao.removeChild(n),s},Hm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},$x=function(e){var t,n;try{t=e.getBBox()}catch{t=km(e),n=1}return t&&(t.width||t.height)||n||(t=km(e)),t&&!t.width&&!t.x&&!t.y?{x:+Hm(e,["x","cx","x1"])||0,y:+Hm(e,["y","cy","y1"])||0,width:0,height:0}:t},Kx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&$x(e))},is=function(e,t){if(t){var n=e.style,r;t in Cr&&t!==li&&(t=Gt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(hp,"-$1").toLowerCase())):n.removeAttribute(t)}},Vr=function(e,t,n,r,s,o){var a=new ai(e._pt,t,n,0,1,o?Wx:Vx);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Gm={deg:1,rad:1,turn:1},Ew={grid:1,flex:1},rs=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ws.style,l=cw.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,f=r==="px",d=r==="%",m,_,p,g;if(r===o||!s||Gm[r]||Gm[o])return s;if(o!=="px"&&!f&&(s=i(e,t,n,"px")),g=e.getCTM&&Kx(e),(d||o==="%")&&(Cr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],jt(d?s/m*h:s/100*m);if(a[l?"width":"height"]=h+(f?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Gr||!_.appendChild)&&(_=Gr.body),p=_._gsap,p&&d&&p.width&&l&&p.time===gi.time&&!p.uncache)return jt(s/p.width*h);if(d&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=h+r,m=e[u],v?e.style[t]=v:is(e,t)}else(d||o==="%")&&!Ew[vi(_,"display")]&&(a.position=vi(e,"position")),_===e&&(a.position="static"),_.appendChild(ws),m=ws[u],_.removeChild(ws),a.position="absolute";return l&&d&&(p=Ds(_),p.time=gi.time,p.width=_[u]),jt(f?m*s/h:m&&s?h/m*s:0)},Sr=function(e,t,n,r){var s;return up||Mh(),t in ji&&t!=="transform"&&(t=ji[t],~t.indexOf(",")&&(t=t.split(",")[0])),Cr[t]&&t!=="transform"?(s=ol(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:ru(vi(e,li))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=iu[t]&&iu[t](e,t,n)||vi(e,t)||px(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?rs(e,t,s,n)+n:s},bw=function(e,t,n,r){if(!n||n==="none"){var s=Go(t,e,1),o=s&&vi(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=vi(e,"borderTopColor"))}var a=new ai(this._pt,e.style,t,0,1,kx),l=0,c=0,u,h,f,d,m,_,p,g,v,y,S,E;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=vi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=vi(e,t)||r,_?e.style[t]=_:is(e,t)),u=[n,r],Ix(u),n=u[0],r=u[1],f=n.match(Mo)||[],E=r.match(Mo)||[],E.length){for(;h=Mo.exec(r);)p=h[0],v=r.substring(l,h.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(_=f[c++]||"")&&(d=parseFloat(_)||0,S=_.substr((d+"").length),p.charAt(1)==="="&&(p=To(d,p)+S),g=parseFloat(p),y=p.substr((g+"").length),l=Mo.lastIndex-y.length,y||(y=y||yi.units[t]||S,l===r.length&&(r+=y,a.e+=y)),S!==y&&(d=rs(e,t,_,y)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:g-d,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?Wx:Vx;return cx.test(r)&&(a.e=0),this._pt=a,a},Vm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ww=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Vm[n]||n,t[1]=Vm[r]||r,t.join(" ")},Tw=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Cr[a]&&(l=1,a=a==="transformOrigin"?li:Gt),is(n,a);l&&(is(n,Gt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ol(n,1),o.uncache=1,Xx(r)))}},iu={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ai(e._pt,t,n,0,0,Tw);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},sl=[1,0,0,1,0,0],Jx={},Zx=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Wm=function(e){var t=vi(e,Gt);return Zx(t)?sl:t.substr(7).match(lx).map(jt)},dp=function(e,t){var n=e._gsap||Ds(e),r=e.style,s=Wm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?sl:s):(s===sl&&!e.offsetParent&&e!==Ao&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ao.appendChild(e)),s=Wm(e),l?r.display=l:is(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ao.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Eh=function(e,t,n,r,s,o){var a=e._gsap,l=s||dp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,f=a.yOffset||0,d=l[0],m=l[1],_=l[2],p=l[3],g=l[4],v=l[5],y=t.split(" "),S=parseFloat(y[0])||0,E=parseFloat(y[1])||0,b,x,M,R;n?l!==sl&&(x=d*p-m*_)&&(M=S*(p/x)+E*(-_/x)+(_*v-p*g)/x,R=S*(-m/x)+E*(d/x)-(d*v-m*g)/x,S=M,E=R):(b=$x(e),S=b.x+(~y[0].indexOf("%")?S/100*b.width:S),E=b.y+(~(y[1]||y[0]).indexOf("%")?E/100*b.height:E)),r||r!==!1&&a.smooth?(g=S-c,v=E-u,a.xOffset=h+(g*d+v*_)-g,a.yOffset=f+(g*m+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[li]="0px 0px",o&&(Vr(o,a,"xOrigin",c,S),Vr(o,a,"yOrigin",u,E),Vr(o,a,"xOffset",h,a.xOffset),Vr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ol=function(e,t){var n=e._gsap||new Ox(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=vi(e,li)||"0",u,h,f,d,m,_,p,g,v,y,S,E,b,x,M,R,T,I,O,G,D,B,W,N,J,V,C,Z,Te,Ie,Q,_e;return u=h=f=_=p=g=v=y=S=0,d=m=1,n.svg=!!(e.getCTM&&Kx(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Gt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Gt]!=="none"?l[Gt]:"")),r.scale=r.rotate=r.translate="none"),x=dp(e,n.svg),n.svg&&(n.uncache?(J=e.getBBox(),c=n.xOrigin-J.x+"px "+(n.yOrigin-J.y)+"px",N=""):N=!t&&e.getAttribute("data-svg-origin"),Eh(e,N||c,!!N||n.originIsAbsolute,n.smooth!==!1,x)),E=n.xOrigin||0,b=n.yOrigin||0,x!==sl&&(I=x[0],O=x[1],G=x[2],D=x[3],u=B=x[4],h=W=x[5],x.length===6?(d=Math.sqrt(I*I+O*O),m=Math.sqrt(D*D+G*G),_=I||O?js(O,I)*Ss:0,v=G||D?js(G,D)*Ss+_:0,v&&(m*=Math.abs(Math.cos(v*Ro))),n.svg&&(u-=E-(E*I+b*G),h-=b-(E*O+b*D))):(_e=x[6],Ie=x[7],C=x[8],Z=x[9],Te=x[10],Q=x[11],u=x[12],h=x[13],f=x[14],M=js(_e,Te),p=M*Ss,M&&(R=Math.cos(-M),T=Math.sin(-M),N=B*R+C*T,J=W*R+Z*T,V=_e*R+Te*T,C=B*-T+C*R,Z=W*-T+Z*R,Te=_e*-T+Te*R,Q=Ie*-T+Q*R,B=N,W=J,_e=V),M=js(-G,Te),g=M*Ss,M&&(R=Math.cos(-M),T=Math.sin(-M),N=I*R-C*T,J=O*R-Z*T,V=G*R-Te*T,Q=D*T+Q*R,I=N,O=J,G=V),M=js(O,I),_=M*Ss,M&&(R=Math.cos(M),T=Math.sin(M),N=I*R+O*T,J=B*R+W*T,O=O*R-I*T,W=W*R-B*T,I=N,B=J),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),d=jt(Math.sqrt(I*I+O*O+G*G)),m=jt(Math.sqrt(W*W+_e*_e)),M=js(B,W),v=Math.abs(M)>2e-4?M*Ss:0,S=Q?1/(Q<0?-Q:Q):0),n.svg&&(N=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Zx(vi(e,Gt)),N&&e.setAttribute("transform",N))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(d*=-1,v+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=jt(d),n.scaleY=jt(m),n.rotation=jt(_)+a,n.rotationX=jt(p)+a,n.rotationY=jt(g)+a,n.skewX=v+a,n.skewY=y+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[li]=ru(c)),n.xOffset=n.yOffset=0,n.force3D=yi.force3D,n.renderTransform=n.svg?Rw:Yx?Qx:Aw,n.uncache=0,n},ru=function(e){return(e=e.split(" "))[0]+" "+e[1]},tf=function(e,t,n){var r=Fn(t);return jt(parseFloat(t)+parseFloat(rs(e,"x",n+"px",r)))+r},Aw=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Qx(e,t)},ds="0deg",fa="0px",ps=") ",Qx=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,f=n.skewX,d=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,v=n.target,y=n.zOrigin,S="",E=g==="auto"&&e&&e!==1||g===!0;if(y&&(h!==ds||u!==ds)){var b=parseFloat(u)*Ro,x=Math.sin(b),M=Math.cos(b),R;b=parseFloat(h)*Ro,R=Math.cos(b),o=tf(v,o,x*R*-y),a=tf(v,a,-Math.sin(b)*-y),l=tf(v,l,M*R*-y+y)}p!==fa&&(S+="perspective("+p+ps),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||o!==fa||a!==fa||l!==fa)&&(S+=l!==fa||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ps),c!==ds&&(S+="rotate("+c+ps),u!==ds&&(S+="rotateY("+u+ps),h!==ds&&(S+="rotateX("+h+ps),(f!==ds||d!==ds)&&(S+="skew("+f+", "+d+ps),(m!==1||_!==1)&&(S+="scale("+m+", "+_+ps),v.style[Gt]=S||"translate(0, 0)"},Rw=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,f=n.scaleY,d=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,v=n.forceCSS,y=parseFloat(o),S=parseFloat(a),E,b,x,M,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Ro,c*=Ro,E=Math.cos(l)*h,b=Math.sin(l)*h,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=Ro,R=Math.tan(c-u),R=Math.sqrt(1+R*R),x*=R,M*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),E*=R,b*=R)),E=jt(E),b=jt(b),x=jt(x),M=jt(M)):(E=h,M=f,b=x=0),(y&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(y=rs(d,"x",o,"px"),S=rs(d,"y",a,"px")),(m||_||p||g)&&(y=jt(y+m-(m*E+_*x)+p),S=jt(S+_-(m*b+_*M)+g)),(r||s)&&(R=d.getBBox(),y=jt(y+r/100*R.width),S=jt(S+s/100*R.height)),R="matrix("+E+","+b+","+x+","+M+","+y+","+S+")",d.setAttribute("transform",R),v&&(d.style[Gt]=R)},Cw=function(e,t,n,r,s){var o=360,a=Mn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ss:1),c=l-r,u=r+c+"deg",h,f;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-360)),h==="cw"&&c<0?c=(c+o*Bm)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*Bm)%o-~~(c/o)*o)),e._pt=f=new ai(e._pt,t,n,r,c,fw),f.e=u,f.u="deg",e._props.push(n),f},Xm=function(e,t){for(var n in t)e[n]=t[n];return e},Pw=function(e,t,n){var r=Xm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,f,d,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Gt]=t,a=ol(n,1),is(n,Gt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Gt],o[Gt]=t,a=ol(n,1),o[Gt]=c);for(l in Cr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(d=Fn(c),m=Fn(u),h=d!==m?rs(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new ai(e._pt,a,l,h,f-h,Sh),e._pt.u=m||0,e._props.push(l));Xm(a,r)};oi("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});iu[e>1?"border"+i:i]=function(a,l,c,u,h){var f,d;if(arguments.length<4)return f=o.map(function(m){return Sr(a,m,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(u+"").split(" "),d={},o.forEach(function(m,_){return d[m]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,d,h)}});var jx={name:"css",register:Mh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,f,d,m,_,p,g,v,y,S,E,b,x,M,R;up||Mh(),this.styles=this.styles||qx(e),M=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(pi[_]&&Ux(_,t,n,r,e,s)))){if(d=typeof u,m=iu[_],d==="function"&&(u=u.call(n,r,e,s),d=typeof u),d==="string"&&~u.indexOf("random(")&&(u=tl(u)),m)m(this,e,_,u,n)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Kr.lastIndex=0,Kr.test(c)||(p=Fn(c),g=Fn(u),g?p!==g&&(c=rs(e,_,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(d!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],Mn(c)&&~c.indexOf("random(")&&(c=tl(c)),Fn(c+"")||c==="auto"||(c+=yi.units[_]||Fn(Sr(e,_))||""),(c+"").charAt(1)==="="&&(c=Sr(e,_))):c=Sr(e,_),f=parseFloat(c),v=d==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),h=parseFloat(u),_ in ji&&(_==="autoAlpha"&&(f===1&&Sr(e,"visibility")==="hidden"&&h&&(f=0),M.push("visibility",0,a.visibility),Vr(this,a,"visibility",f?"inherit":"hidden",h?"inherit":"hidden",!h)),_!=="scale"&&_!=="transform"&&(_=ji[_],~_.indexOf(",")&&(_=_.split(",")[0]))),y=_ in Cr,y){if(this.styles.save(_),R=u,d==="string"&&u.substring(0,6)==="var(--"){if(u=vi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var T=e.style.perspective;e.style.perspective=u,u=vi(e,"perspective"),T?e.style.perspective=T:is(e,"perspective")}h=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ol(e,t.parseTransform),b=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new ai(this._pt,a,Gt,0,1,E.renderTransform,E,0,-1),S.dep=1),_==="scale")this._pt=new ai(this._pt,E,"scaleY",E.scaleY,(v?To(E.scaleY,v+h):h)-E.scaleY||0,Sh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(li,0,a[li]),u=ww(u),E.svg?Eh(e,u,0,b,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Vr(this,E,"zOrigin",E.zOrigin,g),Vr(this,a,_,ru(c),ru(u)));continue}else if(_==="svgOrigin"){Eh(e,u,1,b,0,this);continue}else if(_ in Jx){Cw(this,E,_,f,v?To(f,v+u):u);continue}else if(_==="smoothOrigin"){Vr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){Pw(this,u,e);continue}}else _ in a||(_=Go(_)||_);if(y||(h||h===0)&&(f||f===0)&&!uw.test(u)&&_ in a)p=(c+"").substr((f+"").length),h||(h=0),g=Fn(u)||(_ in yi.units?yi.units[_]:p),p!==g&&(f=rs(e,_,c,g)),this._pt=new ai(this._pt,y?E:a,_,f,(v?To(f,v+h):h)-f,!y&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?pw:Sh),this._pt.u=g||0,y&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=dw):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=hw);else if(_ in a)bw.call(this,e,_,c,v?v+u:u);else if(_ in e)this.add(e,_,c||e[_],v?v+u:u,r,s);else if(_!=="parseTransform"){ep(_,u);continue}y||(_ in a?M.push(_,0,a[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),o.push(_)}}x&&Hx(this)},render:function(e,t){if(t.tween._time||!fp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Sr,aliases:ji,getSetter:function(e,t,n){var r=ji[t];return r&&r.indexOf(",")<0&&(t=r),t in Cr&&t!==li&&(e._gsap.x||Sr(e,"x"))?n&&Fm===n?t==="scale"?xw:_w:(Fm=n||{})&&(t==="scale"?vw:Sw):e.style&&!Zd(e.style[t])?mw:~t.indexOf("-")?gw:lp(e,t)},core:{_removeProperty:is,_getMatrix:dp}};ci.utils.checkPrefix=Go;ci.core.getStyleSaver=qx;(function(i,e,t,n){var r=oi(i+","+e+","+t,function(s){Cr[s]=1});oi(e,function(s){yi.units[s]="deg",Jx[s]=1}),ji[r[13]]=i+","+e,oi(n,function(s){var o=s.split(":");ji[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){yi.units[i]="px"});ci.registerPlugin(jx);var Vt=ci.registerPlugin(jx)||ci;Vt.core.Tween;function Lw(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Dw(i,e,t){return e&&Lw(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var wn,Pc,ti,Wr,Xr,Co,ev,ys,Po,tv,Mr,Fi,nv,iv=function(){return wn||typeof window<"u"&&(wn=window.gsap)&&wn.registerPlugin&&wn},rv=1,bo=[],pt=[],ir=[],Fa=Date.now,bh=function(e,t){return t},Iw=function(){var e=Po.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,pt),r.push.apply(r,ir),pt=n,ir=r,bh=function(o,a){return t[o](a)}},Jr=function(e,t){return~ir.indexOf(e)&&ir[ir.indexOf(e)+1][t]},Ba=function(e){return!!~tv.indexOf(e)},Vn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Gn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Ul="scrollLeft",Fl="scrollTop",wh=function(){return Mr&&Mr.isPressed||pt.cache++},su=function(e,t){var n=function r(s){if(s||s===0){rv&&ti.history.scrollRestoration!=="manual"&&(ti.history.scrollRestoration="manual");var o=Mr&&Mr.isPressed;s=r.v=Math.round(s)||(Mr&&Mr.iOS?1:0),e(s),r.cacheID=pt.cache,o&&bh("ss",s)}else(t||pt.cache!==r.cacheID||bh("ref"))&&(r.cacheID=pt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Kn={s:Ul,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:su(function(i){return arguments.length?ti.scrollTo(i,hn.sc()):ti.pageXOffset||Wr[Ul]||Xr[Ul]||Co[Ul]||0})},hn={s:Fl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Kn,sc:su(function(i){return arguments.length?ti.scrollTo(Kn.sc(),i):ti.pageYOffset||Wr[Fl]||Xr[Fl]||Co[Fl]||0})},jn=function(e,t){return(t&&t._ctx&&t._ctx.selector||wn.utils.toArray)(e)[0]||(typeof e=="string"&&wn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Nw=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},ss=function(e,t){var n=t.s,r=t.sc;Ba(e)&&(e=Wr.scrollingElement||Xr);var s=pt.indexOf(e),o=r===hn.sc?1:2;!~s&&(s=pt.push(e)-1),pt[s+o]||Vn(e,"scroll",wh);var a=pt[s+o],l=a||(pt[s+o]=su(Jr(e,n),!0)||(Ba(e)?r:su(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=wn.getProperty(e,"scrollBehavior")==="smooth"),l},Th=function(e,t,n){var r=e,s=e,o=Fa(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=Fa();_||p-o>l?(s=r,r=m,a=o,o=p):n?r+=m:r=s+(m-s)/(p-a)*(o-a)},h=function(){s=r=n?0:r,a=o=0},f=function(m){var _=a,p=s,g=Fa();return(m||m===0)&&m!==r&&u(m),o===a||g-a>c?0:(r+(n?p:-p))/((n?g:o)-_)*1e3};return{update:u,reset:h,getVelocity:f}},ha=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},qm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},sv=function(){Po=wn.core.globals().ScrollTrigger,Po&&Po.core&&Iw()},ov=function(e){return wn=e||iv(),!Pc&&wn&&typeof document<"u"&&document.body&&(ti=window,Wr=document,Xr=Wr.documentElement,Co=Wr.body,tv=[ti,Wr,Xr,Co],wn.utils.clamp,nv=wn.core.context||function(){},ys="onpointerenter"in Co?"pointer":"mouse",ev=en.isTouch=ti.matchMedia&&ti.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ti||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Fi=en.eventTypes=("ontouchstart"in Xr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Xr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return rv=0},500),Pc=1),Po||sv(),Pc};Kn.op=hn;pt.cache=0;var en=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Pc||ov(wn)||console.warn("Please gsap.registerPlugin(Observer)"),Po||sv();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,f=n.onStopDelay,d=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,v=n.onDrag,y=n.onPress,S=n.onRelease,E=n.onRight,b=n.onLeft,x=n.onUp,M=n.onDown,R=n.onChangeX,T=n.onChangeY,I=n.onChange,O=n.onToggleX,G=n.onToggleY,D=n.onHover,B=n.onHoverEnd,W=n.onMove,N=n.ignoreCheck,J=n.isNormalizer,V=n.onGestureStart,C=n.onGestureEnd,Z=n.onWheel,Te=n.onEnable,Ie=n.onDisable,Q=n.onClick,_e=n.scrollSpeed,Ce=n.capture,be=n.allowClicks,me=n.lockAxis,Le=n.onLockAxis;this.target=a=jn(a)||Xr,this.vars=n,d&&(d=wn.utils.toArray(d)),r=r||1e-9,s=s||0,m=m||1,_e=_e||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ti.getComputedStyle(Co).lineHeight)||22);var lt,Fe,Ve,De,ne,Se,de,k=this,ge=0,Be=0,Pe=n.passive||!u&&n.passive!==!1,He=ss(a,Kn),Je=ss(a,hn),Qe=He(),F=Je(),et=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Fi[0]==="pointerdown",$e=Ba(a),qe=a.ownerDocument||Wr,Ae=[0,0,0],it=[0,0,0],ke=0,Ke=function(){return ke=Fa()},P=function(ve,ue){return(k.event=ve)&&d&&Nw(ve.target,d)||ue&&et&&ve.pointerType!=="touch"||N&&N(ve,ue)},w=function(){k._vx.reset(),k._vy.reset(),Fe.pause(),h&&h(k)},q=function(){var ve=k.deltaX=qm(Ae),ue=k.deltaY=qm(it),se=Math.abs(ve)>=r,Re=Math.abs(ue)>=r;I&&(se||Re)&&I(k,ve,ue,Ae,it),se&&(E&&k.deltaX>0&&E(k),b&&k.deltaX<0&&b(k),R&&R(k),O&&k.deltaX<0!=ge<0&&O(k),ge=k.deltaX,Ae[0]=Ae[1]=Ae[2]=0),Re&&(M&&k.deltaY>0&&M(k),x&&k.deltaY<0&&x(k),T&&T(k),G&&k.deltaY<0!=Be<0&&G(k),Be=k.deltaY,it[0]=it[1]=it[2]=0),(De||Ve)&&(W&&W(k),Ve&&(p&&Ve===1&&p(k),v&&v(k),Ve=0),De=!1),Se&&!(Se=!1)&&Le&&Le(k),ne&&(Z(k),ne=!1),lt=0},pe=function(ve,ue,se){Ae[se]+=ve,it[se]+=ue,k._vx.update(ve),k._vy.update(ue),c?lt||(lt=requestAnimationFrame(q)):q()},le=function(ve,ue){me&&!de&&(k.axis=de=Math.abs(ve)>Math.abs(ue)?"x":"y",Se=!0),de!=="y"&&(Ae[2]+=ve,k._vx.update(ve,!0)),de!=="x"&&(it[2]+=ue,k._vy.update(ue,!0)),c?lt||(lt=requestAnimationFrame(q)):q()},Me=function(ve){if(!P(ve,1)){ve=ha(ve,u);var ue=ve.clientX,se=ve.clientY,Re=ue-k.x,ae=se-k.y,Oe=k.isDragging;k.x=ue,k.y=se,(Oe||(Re||ae)&&(Math.abs(k.startX-ue)>=s||Math.abs(k.startY-se)>=s))&&(Ve||(Ve=Oe?2:1),Oe||(k.isDragging=!0),le(Re,ae))}},Ee=k.onPress=function(he){P(he,1)||he&&he.button||(k.axis=de=null,Fe.pause(),k.isPressed=!0,he=ha(he),ge=Be=0,k.startX=k.x=he.clientX,k.startY=k.y=he.clientY,k._vx.reset(),k._vy.reset(),Vn(J?a:qe,Fi[1],Me,Pe,!0),k.deltaX=k.deltaY=0,y&&y(k))},Y=k.onRelease=function(he){if(!P(he,1)){Gn(J?a:qe,Fi[1],Me,!0);var ve=!isNaN(k.y-k.startY),ue=k.isDragging,se=ue&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),Re=ha(he);!se&&ve&&(k._vx.reset(),k._vy.reset(),u&&be&&wn.delayedCall(.08,function(){if(Fa()-ke>300&&!he.defaultPrevented){if(he.target.click)he.target.click();else if(qe.createEvent){var ae=qe.createEvent("MouseEvents");ae.initMouseEvent("click",!0,!0,ti,1,Re.screenX,Re.screenY,Re.clientX,Re.clientY,!1,!1,!1,!1,0,null),he.target.dispatchEvent(ae)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,h&&ue&&!J&&Fe.restart(!0),Ve&&q(),g&&ue&&g(k),S&&S(k,se)}},re=function(ve){return ve.touches&&ve.touches.length>1&&(k.isGesturing=!0)&&V(ve,k.isDragging)},ye=function(){return(k.isGesturing=!1)||C(k)},L=function(ve){if(!P(ve)){var ue=He(),se=Je();pe((ue-Qe)*_e,(se-F)*_e,1),Qe=ue,F=se,h&&Fe.restart(!0)}},$=function(ve){if(!P(ve)){ve=ha(ve,u),Z&&(ne=!0);var ue=(ve.deltaMode===1?l:ve.deltaMode===2?ti.innerHeight:1)*m;pe(ve.deltaX*ue,ve.deltaY*ue,0),h&&!J&&Fe.restart(!0)}},U=function(ve){if(!P(ve)){var ue=ve.clientX,se=ve.clientY,Re=ue-k.x,ae=se-k.y;k.x=ue,k.y=se,De=!0,h&&Fe.restart(!0),(Re||ae)&&le(Re,ae)}},te=function(ve){k.event=ve,D(k)},ie=function(ve){k.event=ve,B(k)},xe=function(ve){return P(ve)||ha(ve,u)&&Q(k)};Fe=k._dc=wn.delayedCall(f||.25,w).pause(),k.deltaX=k.deltaY=0,k._vx=Th(0,50,!0),k._vy=Th(0,50,!0),k.scrollX=He,k.scrollY=Je,k.isDragging=k.isGesturing=k.isPressed=!1,nv(this),k.enable=function(he){return k.isEnabled||(Vn($e?qe:a,"scroll",wh),o.indexOf("scroll")>=0&&Vn($e?qe:a,"scroll",L,Pe,Ce),o.indexOf("wheel")>=0&&Vn(a,"wheel",$,Pe,Ce),(o.indexOf("touch")>=0&&ev||o.indexOf("pointer")>=0)&&(Vn(a,Fi[0],Ee,Pe,Ce),Vn(qe,Fi[2],Y),Vn(qe,Fi[3],Y),be&&Vn(a,"click",Ke,!0,!0),Q&&Vn(a,"click",xe),V&&Vn(qe,"gesturestart",re),C&&Vn(qe,"gestureend",ye),D&&Vn(a,ys+"enter",te),B&&Vn(a,ys+"leave",ie),W&&Vn(a,ys+"move",U)),k.isEnabled=!0,k.isDragging=k.isGesturing=k.isPressed=De=Ve=!1,k._vx.reset(),k._vy.reset(),Qe=He(),F=Je(),he&&he.type&&Ee(he),Te&&Te(k)),k},k.disable=function(){k.isEnabled&&(bo.filter(function(he){return he!==k&&Ba(he.target)}).length||Gn($e?qe:a,"scroll",wh),k.isPressed&&(k._vx.reset(),k._vy.reset(),Gn(J?a:qe,Fi[1],Me,!0)),Gn($e?qe:a,"scroll",L,Ce),Gn(a,"wheel",$,Ce),Gn(a,Fi[0],Ee,Ce),Gn(qe,Fi[2],Y),Gn(qe,Fi[3],Y),Gn(a,"click",Ke,!0),Gn(a,"click",xe),Gn(qe,"gesturestart",re),Gn(qe,"gestureend",ye),Gn(a,ys+"enter",te),Gn(a,ys+"leave",ie),Gn(a,ys+"move",U),k.isEnabled=k.isPressed=k.isDragging=!1,Ie&&Ie(k))},k.kill=k.revert=function(){k.disable();var he=bo.indexOf(k);he>=0&&bo.splice(he,1),Mr===k&&(Mr=0)},bo.push(k),J&&Ba(a)&&(Mr=k),k.enable(_)},Dw(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();en.version="3.15.1";en.create=function(i){return new en(i)};en.register=ov;en.getAll=function(){return bo.slice()};en.getById=function(i){return bo.filter(function(e){return e.vars.id===i})[0]};iv()&&wn.registerPlugin(en);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var We,vo,dt,Rt,mi,wt,pp,ou,al,za,ba,Bl,Nn,Iu,Ah,qn,Ym,$m,So,av,nf,lv,Xn,Rh,cv,uv,Br,Ch,mp,Lo,gp,Zr,Ph,rf,zl=1,On=Date.now,sf=On(),Di=0,wa=0,Km=function(e,t,n){var r=di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Jm=function(e,t){return t&&(!di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ow=function i(){return wa&&requestAnimationFrame(i)},Zm=function(){return Iu=1},Qm=function(){return Iu=0},Ji=function(e){return e},Ta=function(e){return Math.round(e*1e5)/1e5||0},fv=function(){return typeof window<"u"},hv=function(){return We||fv()&&(We=window.gsap)&&We.registerPlugin&&We},Hs=function(e){return!!~pp.indexOf(e)},dv=function(e){return(e==="Height"?gp:dt["inner"+e])||mi["client"+e]||wt["client"+e]},pv=function(e){return Jr(e,"getBoundingClientRect")||(Hs(e)?function(){return Oc.width=dt.innerWidth,Oc.height=gp,Oc}:function(){return yr(e)})},Uw=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Jr(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?dv(s):e["client"+s])||0}},Fw=function(e,t){return!t||~ir.indexOf(e)?pv(e):function(){return Oc}},er=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Jr(e,n))?o()-pv(e)()[s]:Hs(e)?(mi[n]||wt[n])-dv(r):e[n]-e["offset"+r])},kl=function(e,t){for(var n=0;n<So.length;n+=3)(!t||~t.indexOf(So[n+1]))&&e(So[n],So[n+1],So[n+2])},di=function(e){return typeof e=="string"},Bn=function(e){return typeof e=="function"},Aa=function(e){return typeof e=="number"},Ms=function(e){return typeof e=="object"},da=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},eo=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},to=Math.abs,mv="left",gv="top",_p="right",xp="bottom",Us="width",Fs="height",ka="Right",Ha="Left",Ga="Top",Va="Bottom",sn="padding",Ai="margin",Vo="Width",vp="Height",fn="px",Ri=function(e){return dt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Bw=function(e){var t=Ri(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},jm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yr=function(e,t){var n=t&&Ri(e)[Ah]!=="matrix(1, 0, 0, 1, 0, 0)"&&We.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},au=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},_v=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},zw=function(e){return function(t){return We.utils.snap(_v(e),t)}},Sp=function(e){var t=We.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},kw=function(e){return function(t,n){return Sp(_v(e))(t,n.direction)}},Hl=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},Sn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Gl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},eg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Vl={toggleActions:"play",anticipatePin:0},lu={top:0,left:0,center:.5,bottom:1,right:1},Lc=function(e,t){if(di(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in lu?lu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Wl=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,f=s.indent,d=s.fontWeight,m=Rt.createElement("div"),_=Hs(n)||Jr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?wt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,y=v?c:u,S="border-color:"+y+";font-size:"+h+";color:"+y+";font-weight:"+d+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(S+=(r===hn?_p:xp)+":"+(o+parseFloat(f))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=S,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+r.op.d2],Dc(m,0,r,v),m},Dc=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+Vo]=1,s["border"+a+Vo]=0,s[n.p]=t+"px",We.set(e,s)},ht=[],Lh={},ll,tg=function(){return On()-Di>34&&(ll||(ll=requestAnimationFrame(br)))},no=function(){(!Xn||!Xn.isPressed||Xn.startX>wt.clientWidth)&&(pt.cache++,Xn?ll||(ll=requestAnimationFrame(br)):br(),Di||Vs("scrollStart"),Di=On())},of=function(){uv=dt.innerWidth,cv=dt.innerHeight},Ra=function(e){pt.cache++,(e===!0||!Nn&&!lv&&!Rt.fullscreenElement&&!Rt.webkitFullscreenElement&&(!Rh||uv!==dt.innerWidth||Math.abs(dt.innerHeight-cv)>dt.innerHeight*.25))&&ou.restart(!0)},Gs={},Hw=[],xv=function i(){return vn(ct,"scrollEnd",i)||Ts(!0)},Vs=function(e){return Gs[e]&&Gs[e].map(function(t){return t()})||Hw},hi=[],vv=function(e){for(var t=0;t<hi.length;t+=5)(!e||hi[t+4]&&hi[t+4].query===e)&&(hi[t].style.cssText=hi[t+1],hi[t].getBBox&&hi[t].setAttribute("transform",hi[t+2]||""),hi[t+3].uncache=1)},Sv=function(){pt.cache++,pt.forEach(function(e){return Bn(e)&&(e.rec=e())})},yp=function(e,t){var n;for(qn=0;qn<ht.length;qn++)n=ht[qn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Zr=!0,t&&vv(t),t||Vs("revert")},yv=function(e,t){pt.cache++,(t||!Yn)&&pt.forEach(function(n){return Bn(n)&&n.cacheID++&&(n.rec=0)}),di(e)&&(mp=e,dt.history.scrollRestoration!==e&&(dt.history.scrollRestoration=e))},Yn,Bs=0,ng,Gw=function(){if(ng!==Bs){var e=ng=Bs;requestAnimationFrame(function(){return e===Bs&&Ts(!0)})}},Mv=function(){wt.appendChild(Lo),gp=!Xn&&Lo.offsetHeight||dt.innerHeight,wt.removeChild(Lo)},ig=function(e){return al(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ts=function(e,t){if(mi=Rt.documentElement,wt=Rt.body,pp=[dt,Rt,mi,wt],Di&&!e&&!Zr){Sn(ct,"scrollEnd",xv);return}Mv(),Yn=ct.isRefreshing=!0,Zr||Sv();var n=Vs("refreshInit");av&&ct.sort(),t||yp(),pt.forEach(function(r){Bn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ht.slice(0).forEach(function(r){return r.refresh()}),Zr=!1,ht.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Ph=1,ig(!0),ht.forEach(function(r){var s=er(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),ig(!1),Ph=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),pt.forEach(function(r){Bn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),yv(mp,1),ou.pause(),Bs++,Yn=2,br(2),ht.forEach(function(r){return Bn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Yn=ct.isRefreshing=!1,Vs("refresh")},Dh=0,Ic=1,Wa,br=function(e){if(e===2||!Yn&&!Zr){ct.isUpdating=!0,Wa&&Wa.update(0);var t=ht.length,n=On(),r=n-sf>=50,s=t&&ht[0].scroll();if(Ic=Dh>s?-1:1,Yn||(Dh=s),r&&(Di&&!Iu&&n-Di>200&&(Di=0,Vs("scrollEnd")),ba=sf,sf=n),Ic<0){for(qn=t;qn-- >0;)ht[qn]&&ht[qn].update(0,r);Ic=1}else for(qn=0;qn<t;qn++)ht[qn]&&ht[qn].update(0,r);ct.isUpdating=!1}ll=0},Ih=[mv,gv,xp,_p,Ai+Va,Ai+ka,Ai+Ga,Ai+Ha,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Nc=Ih.concat([Us,Fs,"boxSizing","max"+Vo,"max"+vp,"position",Ai,sn,sn+Ga,sn+ka,sn+Va,sn+Ha]),Vw=function(e,t,n){Do(n);var r=e._gsap;if(r.spacerIsNative)Do(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},af=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Ih.length,o=t.style,a=e.style,l;s--;)l=Ih[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[xp]=a[_p]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Us]=au(e,Kn)+fn,o[Fs]=au(e,hn)+fn,o[sn]=a[Ai]=a[gv]=a[mv]="0",Do(r),a[Us]=a["max"+Vo]=n[Us],a[Fs]=a["max"+vp]=n[Fs],a[sn]=n[sn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ww=/([A-Z])/g,Do=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||We.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Ww,"-$1").toLowerCase())}},Xl=function(e){for(var t=Nc.length,n=e.style,r=[],s=0;s<t;s++)r.push(Nc[s],n[Nc[s]]);return r.t=e,r},Xw=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Oc={left:0,top:0},rg=function(e,t,n,r,s,o,a,l,c,u,h,f,d,m){Bn(e)&&(e=e(l)),di(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Lc("0"+e.substr(3),n):0));var _=d?d.time():0,p,g,v;if(d&&d.seek(0),isNaN(e)||(e=+e),Aa(e))d&&(e=We.utils.mapRange(d.scrollTrigger.start,d.scrollTrigger.end,0,f,e)),a&&Dc(a,n,r,!0);else{Bn(t)&&(t=t(l));var y=(e||"0").split(" "),S,E,b,x;v=jn(t,l)||wt,S=yr(v)||{},(!S||!S.left&&!S.top)&&Ri(v).display==="none"&&(x=v.style.display,v.style.display="block",S=yr(v),x?v.style.display=x:v.style.removeProperty("display")),E=Lc(y[0],S[r.d]),b=Lc(y[1]||"0",n),e=S[r.p]-c[r.p]-u+E+s-b,a&&Dc(a,b,r,n-b<20||a._isStart&&b>20),n-=n-b}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var M=e+n,R=o._isStart;p="scroll"+r.d2,Dc(o,M,r,R&&M>20||!R&&(h?Math.max(wt[p],mi[p]):o.parentNode[p])<=M+1),h&&(c=yr(a),h&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+fn))}return d&&v&&(p=yr(v),d.seek(f),g=yr(v),d._caScrollDist=p[r.p]-g[r.p],e=e/d._caScrollDist*f),d&&d.seek(_),d?e:Math.round(e)},qw=/(webkit|moz|length|cssText|inset)/i,sg=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===wt){e._stOrig=s.cssText,a=Ri(e);for(o in a)!+o&&!qw.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;We.core.getCache(e).uncache=1,t.appendChild(e)}},Ev=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},ql=function(e,t,n){var r={};r[t.p]="+="+n,We.set(e,r)},og=function(e,t){var n=ss(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,h){var f=o.tween,d=l.onComplete,m={};c=c||n();var _=Ev(n,c,function(){f.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,f&&f.kill(),l[r]=a,l.inherit=!1,l.modifiers=m,m[r]=function(){return _(c+u*f.ratio+h*f.ratio*f.ratio)},l.onUpdate=function(){pt.cache++,o.tween&&br()},l.onComplete=function(){o.tween=0,d&&d.call(f)},f=o.tween=We.to(e,l),f};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Sn(e,"wheel",n.wheelHandler),ct.isTouch&&Sn(e,"touchmove",n.wheelHandler),s},ct=function(){function i(t,n){vo||i.register(We)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Ch(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!wa){this.update=this.refresh=this.kill=Ji;return}n=jm(di(n)||Aa(n)||n.nodeType?{trigger:n}:n,Vl);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,f=s.trigger,d=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,v=s.onSnapComplete,y=s.once,S=s.snap,E=s.pinReparent,b=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,R=s.preventOverlaps,T=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Kn:hn,I=!h&&h!==0,O=jn(n.scroller||dt),G=We.core.getCache(O),D=Hs(O),B=("pinType"in n?n.pinType:Jr(O,"pinType")||D&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],N=I&&n.toggleActions.split(" "),J="markers"in n?n.markers:Vl.markers,V=D?0:parseFloat(Ri(O)["border"+T.p2+Vo])||0,C=this,Z=n.onRefreshInit&&function(){return n.onRefreshInit(C)},Te=Uw(O,D,T),Ie=Fw(O,D),Q=0,_e=0,Ce=0,be=ss(O,T),me,Le,lt,Fe,Ve,De,ne,Se,de,k,ge,Be,Pe,He,Je,Qe,F,et,$e,qe,Ae,it,ke,Ke,P,w,q,pe,le,Me,Ee,Y,re,ye,L,$,U,te,ie;if(C._startClamp=C._endClamp=!1,C._dir=T,p*=45,C.scroller=O,C.scroll=x?x.time.bind(x):be,Fe=be(),Zr&&be.rec==null&&(be.rec=Fe),C.vars=n,r=r||n.animation,"refreshPriority"in n&&(av=1,n.refreshPriority===-9999&&(Wa=C)),G.tweenScroll=G.tweenScroll||{top:og(O,hn),left:og(O,Kn)},C.tweenTo=me=G.tweenScroll[T.p],C.scrubDuration=function(se){re=Aa(se)&&se,re?Y?Y.duration(se):Y=We.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:re,paused:!0,onComplete:function(){return g&&g(C)}}):(Y&&Y.progress(1).kill(),Y=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(h),Me=0,l||(l=r.vars.id)),S&&((!Ms(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in wt.style&&We.set(D?[wt,mi]:O,{scrollBehavior:"auto"}),pt.forEach(function(se){return Bn(se)&&se.target===(D?Rt.scrollingElement||mi:O)&&(se.smooth=!1)}),lt=Bn(S.snapTo)?S.snapTo:S.snapTo==="labels"?zw(r):S.snapTo==="labelsDirectional"?kw(r):S.directional!==!1?function(se,Re){return Sp(S.snapTo)(se,On()-_e<500?0:Re.direction)}:We.utils.snap(S.snapTo),ye=S.duration||{min:.1,max:2},ye=Ms(ye)?za(ye.min,ye.max):za(ye,ye),L=We.delayedCall(S.delay||re/2||.1,function(){var se=be(),Re=On()-_e<500,ae=me.tween;if((Re||Math.abs(C.getVelocity())<10)&&!ae&&!Iu&&Q!==se){var Oe=(se-De)/He,st=r&&!I?r.totalProgress():Oe,je=Re?0:(st-Ee)/(On()-ba)*1e3||0,Mt=We.utils.clamp(-Oe,1-Oe,to(je/2)*je/.185),Ft=Oe+(S.inertia===!1?0:Mt),Lt,Tt,St=S,Zt=St.onStart,At=St.onInterrupt,un=St.onComplete;if(Lt=lt(Ft,C),Aa(Lt)||(Lt=Ft),Tt=Math.max(0,Math.round(De+Lt*He)),se<=ne&&se>=De&&Tt!==se){if(ae&&!ae._initted&&ae.data<=to(Tt-se))return;S.inertia===!1&&(Mt=Lt-Oe),me(Tt,{duration:ye(to(Math.max(to(Ft-st),to(Lt-st))*.185/je/.05||0)),ease:S.ease||"power3",data:to(Tt-se),onInterrupt:function(){return L.restart(!0)&&At&&eo(C,At)},onComplete:function(){C.update(),Q=be(),r&&!I&&(Y?Y.resetTo("totalProgress",Lt,r._tTime/r._tDur):r.progress(Lt)),Me=Ee=r&&!I?r.totalProgress():C.progress,v&&v(C),un&&eo(C,un)}},se,Mt*He,Tt-se-Mt*He),Zt&&eo(C,Zt,me.tween)}}else C.isActive&&Q!==se&&L.restart(!0)}).pause()),l&&(Lh[l]=C),f=C.trigger=jn(f||d!==!0&&d),ie=f&&f._gsap&&f._gsap.stRevert,ie&&(ie=ie(C)),d=d===!0?f:jn(d),di(a)&&(a={targets:f,className:a}),d&&(m===!1||m===Ai||(m=!m&&d.parentNode&&d.parentNode.style&&Ri(d.parentNode).display==="flex"?!1:sn),C.pin=d,Le=We.core.getCache(d),Le.spacer?Je=Le.pinState:(b&&(b=jn(b),b&&!b.nodeType&&(b=b.current||b.nativeElement),Le.spacerIsNative=!!b,b&&(Le.spacerState=Xl(b))),Le.spacer=et=b||Rt.createElement("div"),et.classList.add("pin-spacer"),l&&et.classList.add("pin-spacer-"+l),Le.pinState=Je=Xl(d)),n.force3D!==!1&&We.set(d,{force3D:!0}),C.spacer=et=Le.spacer,le=Ri(d),Ke=le[m+T.os2],qe=We.getProperty(d),Ae=We.quickSetter(d,T.a,fn),af(d,et,le),F=Xl(d)),J){Be=Ms(J)?jm(J,eg):eg,k=Wl("scroller-start",l,O,T,Be,0),ge=Wl("scroller-end",l,O,T,Be,0,k),$e=k["offset"+T.op.d2];var xe=jn(Jr(O,"content")||O);Se=this.markerStart=Wl("start",l,xe,T,Be,$e,0,x),de=this.markerEnd=Wl("end",l,xe,T,Be,$e,0,x),x&&(te=We.quickSetter([Se,de],T.a,fn)),!B&&!(ir.length&&Jr(O,"fixedMarkers")===!0)&&(Bw(D?wt:O),We.set([k,ge],{force3D:!0}),w=We.quickSetter(k,T.a,fn),pe=We.quickSetter(ge,T.a,fn))}if(x){var he=x.vars.onUpdate,ve=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){C.update(0,0,1),he&&he.apply(x,ve||[])})}if(C.previous=function(){return ht[ht.indexOf(C)-1]},C.next=function(){return ht[ht.indexOf(C)+1]},C.revert=function(se,Re){if(!Re)return C.kill(!0);var ae=se!==!1||!C.enabled,Oe=Nn;ae!==C.isReverted&&(ae&&($=Math.max(be(),C.scroll.rec||0),Ce=C.progress,U=r&&r.progress()),Se&&[Se,de,k,ge].forEach(function(st){return st.style.display=ae?"none":"block"}),ae&&(Nn=C,C.update(ae)),d&&(!E||!C.isActive)&&(ae?Vw(d,et,Je):af(d,et,Ri(d),P)),ae||C.update(ae),Nn=Oe,C.isReverted=ae)},C.refresh=function(se,Re,ae,Oe){if(!((Nn||!C.enabled)&&!Re)){if(d&&se&&Di){Sn(i,"scrollEnd",xv);return}!Yn&&Z&&Z(C),Nn=C,me.tween&&!ae&&(me.tween.kill(),me.tween=0),Y&&Y.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(K){return K.vars.immediateRender&&K.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var st=Te(),je=Ie(),Mt=x?x.duration():er(O,T),Ft=He<=.01||!He,Lt=0,Tt=Oe||0,St=Ms(ae)?ae.end:n.end,Zt=n.endTrigger||f,At=Ms(ae)?ae.start:n.start||(n.start===0||!f?0:d?"0 0":"0 100%"),un=C.pinnedContainer=n.pinnedContainer&&jn(n.pinnedContainer,C),nn=f&&Math.max(0,ht.indexOf(C))||0,Ot=nn,Bt,$t,Cn,fr,Kt,It,kn,hr,us,Wi,A,z,ee;for(J&&Ms(ae)&&(z=We.getProperty(k,T.p),ee=We.getProperty(ge,T.p));Ot-- >0;)It=ht[Ot],It.end||It.refresh(0,1)||(Nn=C),kn=It.pin,kn&&(kn===f||kn===d||kn===un)&&!It.isReverted&&(Wi||(Wi=[]),Wi.unshift(It),It.revert(!0,!0)),It!==ht[Ot]&&(nn--,Ot--);for(Bn(At)&&(At=At(C)),At=Km(At,"start",C),De=rg(At,f,st,T,be(),Se,k,C,je,V,B,Mt,x,C._startClamp&&"_startClamp")||(d?-.001:0),Bn(St)&&(St=St(C)),di(St)&&!St.indexOf("+=")&&(~St.indexOf(" ")?St=(di(At)?At.split(" ")[0]:"")+St:(Lt=Lc(St.substr(2),st),St=di(At)?At:(x?We.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,De):De)+Lt,Zt=f)),St=Km(St,"end",C),ne=Math.max(De,rg(St||(Zt?"100% 0":Mt),Zt,st,T,be()+Lt,de,ge,C,je,V,B,Mt,x,C._endClamp&&"_endClamp"))||-.001,Lt=0,Ot=nn;Ot--;)It=ht[Ot]||{},kn=It.pin,kn&&It.start-It._pinPush<=De&&!x&&It.end>0&&(Bt=It.end-(C._startClamp?Math.max(0,It.start):It.start),(kn===f&&It.start-It._pinPush<De||kn===un)&&isNaN(At)&&(Lt+=Bt*(1-It.progress)),kn===d&&(Tt+=Bt));if(De+=Lt,ne+=Lt,C._startClamp&&(C._startClamp+=Lt),C._endClamp&&!Yn&&(C._endClamp=ne||-.001,ne=Math.min(ne,er(O,T))),He=ne-De||(De-=.01)&&.001,Ft&&(Ce=We.utils.clamp(0,1,We.utils.normalize(De,ne,$))),C._pinPush=Tt,Se&&Lt&&(Bt={},Bt[T.a]="+="+Lt,un&&(Bt[T.p]="-="+be()),We.set([Se,de],Bt)),d&&!(Ph&&C.end>=er(O,T)))Bt=Ri(d),fr=T===hn,Cn=be(),it=parseFloat(qe(T.a))+Tt,!Mt&&ne>1&&(A=(D?Rt.scrollingElement||mi:O).style,A={style:A,value:A["overflow"+T.a.toUpperCase()]},D&&Ri(wt)["overflow"+T.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+T.a.toUpperCase()]="scroll")),af(d,et,Bt),F=Xl(d),$t=yr(d,!0),hr=B&&ss(O,fr?Kn:hn)(),m?(P=[m+T.os2,He+Tt+fn],P.t=et,Ot=m===sn?au(d,T)+He+Tt:0,Ot&&(P.push(T.d,Ot+fn),et.style.flexBasis!=="auto"&&(et.style.flexBasis=Ot+fn)),Do(P),un&&ht.forEach(function(K){K.pin===un&&K.vars.pinSpacing!==!1&&(K._subPinOffset=!0)}),B&&be($)):(Ot=au(d,T),Ot&&et.style.flexBasis!=="auto"&&(et.style.flexBasis=Ot+fn)),B&&(Kt={top:$t.top+(fr?Cn-De:hr)+fn,left:$t.left+(fr?hr:Cn-De)+fn,boxSizing:"border-box",position:"fixed"},Kt[Us]=Kt["max"+Vo]=Math.ceil($t.width)+fn,Kt[Fs]=Kt["max"+vp]=Math.ceil($t.height)+fn,Kt[Ai]=Kt[Ai+Ga]=Kt[Ai+ka]=Kt[Ai+Va]=Kt[Ai+Ha]="0",Kt[sn]=Bt[sn],Kt[sn+Ga]=Bt[sn+Ga],Kt[sn+ka]=Bt[sn+ka],Kt[sn+Va]=Bt[sn+Va],Kt[sn+Ha]=Bt[sn+Ha],Qe=Xw(Je,Kt,E),Yn&&be(0)),r?(us=r._initted,nf(1),r.render(r.duration(),!0,!0),ke=qe(T.a)-it+He+Tt,q=Math.abs(He-ke)>1,B&&q&&Qe.splice(Qe.length-2,2),r.render(0,!0,!0),us||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),nf(0)):ke=He,A&&(A.value?A.style["overflow"+T.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+T.a));else if(f&&be()&&!x)for($t=f.parentNode;$t&&$t!==wt;)$t._pinOffset&&(De-=$t._pinOffset,ne-=$t._pinOffset),$t=$t.parentNode;Wi&&Wi.forEach(function(K){return K.revert(!1,!0)}),C.start=De,C.end=ne,Fe=Ve=Yn?$:be(),!x&&!Yn&&!Zr&&(Fe<$&&be($),C.scroll.rec=0),C.revert(!1,!0),_e=On(),L&&(Q=-1,L.restart(!0)),Nn=0,r&&I&&(r._initted||U)&&r.progress()!==U&&r.progress(U||0,!0).render(r.time(),!0,!0),(Ft||Ce!==C.progress||x||_||r&&!r._initted)&&(r&&!I&&(r._initted||Ce||r.vars.immediateRender!==!1)&&r.totalProgress(x&&De<-.001&&!Ce?We.utils.normalize(De,ne,0):Ce,!0),C.progress=Ft||(Fe-De)/He===Ce?0:Ce),d&&m&&(et._pinOffset=Math.round(C.progress*ke)),Y&&Y.invalidate(),isNaN(z)||(z-=We.getProperty(k,T.p),ee-=We.getProperty(ge,T.p),ql(k,T,z),ql(Se,T,z-(Oe||0)),ql(ge,T,ee),ql(de,T,ee-(Oe||0))),Ft&&!Yn&&C.update(),u&&!Yn&&!Pe&&(Pe=!0,u(C),Pe=!1)}},C.getVelocity=function(){return(be()-Ve)/(On()-ba)*1e3||0},C.endAnimation=function(){da(C.callbackAnimation),r&&(Y?Y.progress(1):r.paused()?I||da(r,C.direction<0,1):da(r,r.reversed()))},C.labelToScroll=function(se){return r&&r.labels&&(De||C.refresh()||De)+r.labels[se]/r.duration()*He||0},C.getTrailing=function(se){var Re=ht.indexOf(C),ae=C.direction>0?ht.slice(0,Re).reverse():ht.slice(Re+1);return(di(se)?ae.filter(function(Oe){return Oe.vars.preventOverlaps===se}):ae).filter(function(Oe){return C.direction>0?Oe.end<=De:Oe.start>=ne})},C.update=function(se,Re,ae){if(!(x&&!ae&&!se)){var Oe=Yn===!0?$:C.scroll(),st=se?0:(Oe-De)/He,je=st<0?0:st>1?1:st||0,Mt=C.progress,Ft,Lt,Tt,St,Zt,At,un,nn;if(Re&&(Ve=Fe,Fe=x?be():Oe,S&&(Ee=Me,Me=r&&!I?r.totalProgress():je)),p&&d&&!Nn&&!zl&&Di&&(!je&&De<Oe+(Oe-Ve)/(On()-ba)*p?je=1e-4:je===1&&ne>Oe+(Oe-Ve)/(On()-ba)*p&&(je=.9999)),je!==Mt&&C.enabled){if(Ft=C.isActive=!!je&&je<1,Lt=!!Mt&&Mt<1,At=Ft!==Lt,Zt=At||!!je!=!!Mt,C.direction=je>Mt?1:-1,C.progress=je,Zt&&!Nn&&(Tt=je&&!Mt?0:je===1?1:Mt===1?2:3,I&&(St=!At&&N[Tt+1]!=="none"&&N[Tt+1]||N[Tt],nn=r&&(St==="complete"||St==="reset"||St in r))),R&&(At||nn)&&(nn||h||!r)&&(Bn(R)?R(C):C.getTrailing(R).forEach(function(Cn){return Cn.endAnimation()})),I||(Y&&!Nn&&!zl?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",je,r._tTime/r._tDur):(Y.vars.totalProgress=je,Y.invalidate().restart())):r&&r.totalProgress(je,!!(Nn&&(_e||se)))),d){if(se&&m&&(et.style[m+T.os2]=Ke),!B)Ae(Ta(it+ke*je));else if(Zt){if(un=!se&&je>Mt&&ne+1>Oe&&Oe+1>=er(O,T),E)if(!se&&(Ft||un)){var Ot=yr(d,!0),Bt=Oe-De;sg(d,wt,Ot.top+(T===hn?Bt:0)+fn,Ot.left+(T===hn?0:Bt)+fn)}else sg(d,et);Do(Ft||un?Qe:F),q&&je<1&&Ft||Ae(it+(je===1&&!un?ke:0))}}S&&!me.tween&&!Nn&&!zl&&L.restart(!0),a&&(At||y&&je&&(je<1||!rf))&&al(a.targets).forEach(function(Cn){return Cn.classList[Ft||y?"add":"remove"](a.className)}),o&&!I&&!se&&o(C),Zt&&!Nn?(I&&(nn&&(St==="complete"?r.pause().totalProgress(1):St==="reset"?r.restart(!0).pause():St==="restart"?r.restart(!0):r[St]()),o&&o(C)),(At||!rf)&&(c&&At&&eo(C,c),W[Tt]&&eo(C,W[Tt]),y&&(je===1?C.kill(!1,1):W[Tt]=0),At||(Tt=je===1?1:3,W[Tt]&&eo(C,W[Tt]))),M&&!Ft&&Math.abs(C.getVelocity())>(Aa(M)?M:2500)&&(da(C.callbackAnimation),Y?Y.progress(1):da(r,St==="reverse"?1:!je,1))):I&&o&&!Nn&&o(C)}if(pe){var $t=x?Oe/x.duration()*(x._caScrollDist||0):Oe;w($t+(k._isFlipped?1:0)),pe($t)}te&&te(-Oe/x.duration()*(x._caScrollDist||0))}},C.enable=function(se,Re){C.enabled||(C.enabled=!0,Sn(O,"resize",Ra),D||Sn(O,"scroll",no),Z&&Sn(i,"refreshInit",Z),se!==!1&&(C.progress=Ce=0,Fe=Ve=Q=be()),Re!==!1&&C.refresh())},C.getTween=function(se){return se&&me?me.tween:Y},C.setPositions=function(se,Re,ae,Oe){if(x){var st=x.scrollTrigger,je=x.duration(),Mt=st.end-st.start;se=st.start+Mt*se/je,Re=st.start+Mt*Re/je}C.refresh(!1,!1,{start:Jm(se,ae&&!!C._startClamp),end:Jm(Re,ae&&!!C._endClamp)},Oe),C.update()},C.adjustPinSpacing=function(se){if(P&&se){var Re=P.indexOf(T.d)+1;P[Re]=parseFloat(P[Re])+se+fn,P[1]=parseFloat(P[1])+se+fn,Do(P)}},C.disable=function(se,Re){if(se!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Re||Y&&Y.pause(),$=0,Le&&(Le.uncache=1),Z&&vn(i,"refreshInit",Z),L&&(L.pause(),me.tween&&me.tween.kill()&&(me.tween=0)),!D)){for(var ae=ht.length;ae--;)if(ht[ae].scroller===O&&ht[ae]!==C)return;vn(O,"resize",Ra),D||vn(O,"scroll",no)}},C.kill=function(se,Re){C.disable(se,Re),Y&&!Re&&Y.kill(),l&&delete Lh[l];var ae=ht.indexOf(C);ae>=0&&ht.splice(ae,1),ae===qn&&Ic>0&&qn--,ae=0,ht.forEach(function(Oe){return Oe.scroller===C.scroller&&(ae=1)}),ae||Yn||Zr||(C.scroll.rec=0),r&&(r.scrollTrigger=null,se&&r.revert({kill:!1}),Re||r.kill()),Se&&[Se,de,k,ge].forEach(function(Oe){return Oe.parentNode&&Oe.parentNode.removeChild(Oe)}),Wa===C&&(Wa=0),d&&(Le&&(Le.uncache=1),ae=0,ht.forEach(function(Oe){return Oe.pin===d&&ae++}),ae||(Le.spacer=0)),n.onKill&&n.onKill(C)},ht.push(C),C.enable(!1,!1),ie&&ie(C),r&&r.add&&!He){var ue=C.update;C.update=function(){C.update=ue,pt.cache++,De||ne||C.refresh()},We.delayedCall(.01,C.update),He=.01,De=ne=0}else C.refresh();d&&Gw()},i.register=function(n){return vo||(We=n||hv(),fv()&&window.document&&i.enable(),vo=wa),vo},i.defaults=function(n){if(n)for(var r in n)Vl[r]=n[r];return Vl},i.disable=function(n,r){wa=0,ht.forEach(function(o){return o[r?"kill":"disable"](n)}),vn(dt,"wheel",no),vn(Rt,"scroll",no),clearInterval(Bl),vn(Rt,"touchcancel",Ji),vn(wt,"touchstart",Ji),Hl(vn,Rt,"pointerdown,touchstart,mousedown",Zm),Hl(vn,Rt,"pointerup,touchend,mouseup",Qm),ou.kill(),kl(vn);for(var s=0;s<pt.length;s+=3)Gl(vn,pt[s],pt[s+1]),Gl(vn,pt[s],pt[s+2])},i.enable=function(){if(dt=window,Rt=document,mi=Rt.documentElement,wt=Rt.body,We){if(al=We.utils.toArray,za=We.utils.clamp,Ch=We.core.context||Ji,nf=We.core.suppressOverwrites||Ji,mp=dt.history.scrollRestoration||"auto",Dh=dt.pageYOffset||0,We.core.globals("ScrollTrigger",i),wt){wa=1,Lo=document.createElement("div"),Lo.style.height="100vh",Lo.style.position="absolute",Mv(),Ow(),en.register(We),i.isTouch=en.isTouch,Br=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Rh=en.isTouch===1,Sn(dt,"wheel",no),pp=[dt,Rt,mi,wt],We.matchMedia?(i.matchMedia=function(u){var h=We.matchMedia(),f;for(f in u)h.add(f,u[f]);return h},We.addEventListener("matchMediaInit",function(){Sv(),yp()}),We.addEventListener("matchMediaRevert",function(){return vv()}),We.addEventListener("matchMedia",function(){Ts(0,1),Vs("matchMedia")}),We.matchMedia().add("(orientation: portrait)",function(){return of(),of})):console.warn("Requires GSAP 3.11.0 or later"),of(),Sn(Rt,"scroll",no);var n=wt.hasAttribute("style"),r=wt.style,s=r.borderTopStyle,o=We.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=yr(wt),hn.m=Math.round(a.top+hn.sc())||0,Kn.m=Math.round(a.left+Kn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(wt.setAttribute("style",""),wt.removeAttribute("style")),Bl=setInterval(tg,250),We.delayedCall(.5,function(){return zl=0}),Sn(Rt,"touchcancel",Ji),Sn(wt,"touchstart",Ji),Hl(Sn,Rt,"pointerdown,touchstart,mousedown",Zm),Hl(Sn,Rt,"pointerup,touchend,mouseup",Qm),Ah=We.utils.checkPrefix("transform"),Nc.push(Ah),vo=On(),ou=We.delayedCall(.2,Ts).pause(),So=[Rt,"visibilitychange",function(){var u=dt.innerWidth,h=dt.innerHeight;Rt.hidden?(Ym=u,$m=h):(Ym!==u||$m!==h)&&Ra()},Rt,"DOMContentLoaded",Ts,dt,"load",Ts,dt,"resize",Ra],kl(Sn),ht.forEach(function(u){return u.enable(0,1)}),l=0;l<pt.length;l+=3)Gl(vn,pt[l],pt[l+1]),Gl(vn,pt[l],pt[l+2])}else if(Rt){var c=function u(){i.enable(),Rt.removeEventListener("DOMContentLoaded",u)};Rt.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(rf=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Bl)||(Bl=r)&&setInterval(tg,r),"ignoreMobileResize"in n&&(Rh=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(kl(vn)||kl(Sn,n.autoRefreshEvents||"none"),lv=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=jn(n),o=pt.indexOf(s),a=Hs(s);~o&&pt.splice(o,a?6:2),r&&(a?ir.unshift(dt,r,wt,r,mi,r):ir.unshift(s,r))},i.clearMatchMedia=function(n){ht.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(di(n)?jn(n):n).getBoundingClientRect(),a=o[s?Us:Fs]*r||0;return s?o.right-a>0&&o.left+a<dt.innerWidth:o.bottom-a>0&&o.top+a<dt.innerHeight},i.positionInViewport=function(n,r,s){di(n)&&(n=jn(n));var o=n.getBoundingClientRect(),a=o[s?Us:Fs],l=r==null?a/2:r in lu?lu[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/dt.innerWidth:(o.top+l)/dt.innerHeight},i.killAll=function(n){if(ht.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Gs.killAll||[];Gs={},r.forEach(function(s){return s()})}},i}();ct.version="3.15.1";ct.saveStyles=function(i){return i?al(i).forEach(function(e){if(e&&e.style){var t=hi.indexOf(e);t>=0&&hi.splice(t,5),hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),We.core.getCache(e),Ch())}}):hi};ct.revert=function(i,e){return yp(!i,e)};ct.create=function(i,e){return new ct(i,e)};ct.refresh=function(i){return i?Ra(!0):(vo||ct.register())&&Ts(!0)};ct.update=function(i){return++pt.cache&&br(i===!0?2:0)};ct.clearScrollMemory=yv;ct.maxScroll=function(i,e){return er(i,e?Kn:hn)};ct.getScrollFunc=function(i,e){return ss(jn(i),e?Kn:hn)};ct.getById=function(i){return Lh[i]};ct.getAll=function(){return ht.filter(function(i){return i.vars.id!=="ScrollSmoother"})};ct.isScrolling=function(){return!!Di};ct.snapDirectional=Sp;ct.addEventListener=function(i,e){var t=Gs[i]||(Gs[i]=[]);~t.indexOf(e)||t.push(e)};ct.removeEventListener=function(i,e){var t=Gs[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ct.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],f=[],d=We.delayedCall(r,function(){u(h,f),h=[],f=[]}).pause();return function(m){h.length||d.restart(!0),h.push(m.trigger),f.push(m),s<=h.length&&d.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&Bn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Bn(s)&&(s=s(),Sn(ct,"refresh",function(){return s=e.batchMax()})),al(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ct.create(c))}),t};var ag=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},lf=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===mi&&i(wt,t)},Yl={auto:1,scroll:1},Yw=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||We.core.getCache(s),a=On(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==wt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Yl[(l=Ri(s)).overflowY]||Yl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Hs(s)&&(Yl[(l=Ri(s)).overflowY]||Yl[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},bv=function(e,t,n,r){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Yw,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&Sn(Rt,en.eventTypes[0],cg,!1,!0)},onDisable:function(){return vn(Rt,en.eventTypes[0],cg,!0)}})},$w=/(input|label|select|textarea)/i,lg,cg=function(e){var t=$w.test(e.target.tagName);(t||lg)&&(e._gsapAllow=!0,lg=t)},Kw=function(e){Ms(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=jn(e.target)||mi,u=We.core.globals().ScrollSmoother,h=u&&u.get(),f=Br&&(e.content&&jn(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),d=ss(c,hn),m=ss(c,Kn),_=1,p=(en.isTouch&&dt.visualViewport?dt.visualViewport.scale*dt.visualViewport.width:dt.outerWidth)/dt.innerWidth,g=0,v=Bn(r)?function(){return r(a)}:function(){return r||2.8},y,S,E=bv(c,e.type,!0,s),b=function(){return S=!1},x=Ji,M=Ji,R=function(){l=er(c,hn),M=za(Br?1:0,l),n&&(x=za(0,er(c,Kn))),y=Bs},T=function(){f._gsap.y=Ta(parseFloat(f._gsap.y)+d.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",d.offset=d.cacheID=0},I=function(){if(S){requestAnimationFrame(b);var J=Ta(a.deltaY/2),V=M(d.v-J);if(f&&V!==d.v+d.offset){d.offset=V-d.v;var C=Ta((parseFloat(f&&f._gsap.y)||0)-d.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",d.cacheID=pt.cache,br()}return!0}d.offset&&T(),S=!0},O,G,D,B,W=function(){R(),O.isActive()&&O.vars.scrollY>l&&(d()>l?O.progress(1)&&d(l):O.resetTo("scrollY",l))};return f&&We.set(f,{y:"+=0"}),e.ignoreCheck=function(N){return Br&&N.type==="touchmove"&&I()||_>1.05&&N.type!=="touchstart"||a.isGesturing||N.touches&&N.touches.length>1},e.onPress=function(){S=!1;var N=_;_=Ta((dt.visualViewport&&dt.visualViewport.scale||1)/p),O.pause(),N!==_&&lf(c,_>1.01?!0:n?!1:"x"),G=m(),D=d(),R(),y=Bs},e.onRelease=e.onGestureStart=function(N,J){if(d.offset&&T(),!J)B.restart(!0);else{pt.cache++;var V=v(),C,Z;n&&(C=m(),Z=C+V*.05*-N.velocityX/.227,V*=ag(m,C,Z,er(c,Kn)),O.vars.scrollX=x(Z)),C=d(),Z=C+V*.05*-N.velocityY/.227,V*=ag(d,C,Z,er(c,hn)),O.vars.scrollY=M(Z),O.invalidate().duration(V).play(.01),(Br&&O.vars.scrollY>=l||C>=l-1)&&We.to({},{onUpdate:W,duration:V})}o&&o(N)},e.onWheel=function(){O._ts&&O.pause(),On()-g>1e3&&(y=0,g=On())},e.onChange=function(N,J,V,C,Z){if(Bs!==y&&R(),J&&n&&m(x(C[2]===J?G+(N.startX-N.x):m()+J-C[1])),V){d.offset&&T();var Te=Z[2]===V,Ie=Te?D+N.startY-N.y:d()+V-Z[1],Q=M(Ie);Te&&Ie!==Q&&(D+=Q-Ie),d(Q)}(V||J)&&br()},e.onEnable=function(){lf(c,n?!1:"x"),ct.addEventListener("refresh",W),Sn(dt,"resize",W),d.smooth&&(d.target.style.scrollBehavior="auto",d.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){lf(c,!0),vn(dt,"resize",W),ct.removeEventListener("refresh",W),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new en(e),a.iOS=Br,Br&&!d()&&d(1),Br&&We.ticker.add(Ji),B=a._dc,O=We.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ev(d,d(),function(){return O.pause()})},onUpdate:br,onComplete:B.vars.onComplete}),a};ct.sort=function(i){if(Bn(i))return ht.sort(i);var e=dt.pageYOffset||0;return ct.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+dt.innerHeight}),ht.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ct.observe=function(i){return new en(i)};ct.normalizeScroll=function(i){if(typeof i>"u")return Xn;if(i===!0&&Xn)return Xn.enable();if(i===!1){Xn&&Xn.kill(),Xn=i;return}var e=i instanceof en?i:Kw(i);return Xn&&Xn.target===e.target&&Xn.kill(),Hs(e.target)&&(Xn=e),e};ct.core={_getVelocityProp:Th,_inputObserver:bv,_scrollers:pt,_proxies:ir,bridge:{ss:function(){Di||Vs("scrollStart"),Di=On()},ref:function(){return Nn}}};hv()&&We.registerPlugin(ct);Vt.registerPlugin(ct);function ug(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function fg(i,e){const t=i||[],n=t.some(a=>a.color_id!==null&&a.color_id!==void 0),r=t.filter(a=>e?a.color_id===e:!n||a.color_id===null),s=new Set,o=[];return r.forEach(a=>{a.size_id&&!s.has(a.size_id)&&(s.add(a.size_id),o.push({id:a.size_id,name:a.size_name||"مقاس",stock_quantity:Number(a.stock_quantity||0),variant_id:a.id}))}),o}function hg(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(a=>a.color_id!==null&&a.color_id!==void 0),s=n.filter(a=>e?a.color_id===e:!r||a.color_id===null),o=s.some(a=>a.size_id!==null&&a.size_id!==void 0);return s.find(a=>t?a.size_id===t:!o||a.size_id===null)||null}function $l(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function cf(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function Jw(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,adding:!1,addUrl:e.addUrl,selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){!this.addUrl||this.adding||(this.adding=!0,cf(this.addUrl,{quantity:1}).then(({ok:t,data:n})=>{var r,s;if(!t){(r=window.toastr)==null||r.error(n.message||"تعذر إضافة القطعة للسلة");return}(s=window.toastr)==null||s.success(n.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:n.cart_count??n.count}}))}).catch(()=>{var t;(t=window.toastr)==null||t.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1}))}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=$l(this.images,this.selectedColorId,this.defaultImage))},colors(){return ug(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return fg(this.variants,this.selectedColorId)},activeVariant(){return hg(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,o=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:o}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=$l(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,cf(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:o,data:a})=>{var l,c;if(!o){(l=window.toastr)==null||l.error(a.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(a.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:a.cart_count??a.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var o;(o=window.toastr)==null||o.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const n=e.replace("__ID__",String(t));fetch(n,{headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok)throw new Error("Failed to load product");const s=await r.json();this.product=s;const o=Array.isArray(s.variants)?s.variants:[],a=o.find(l=>l.stock_quantity>0)||o[0];this.selectedColorId=a?a.color_id:null,this.selectedSizeId=a?a.size_id:null,this.activeImage=$l(s.images,this.selectedColorId,s.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return ug((t=this.product)==null?void 0:t.variants)},sizesForColor(){var t;return fg((t=this.product)==null?void 0:t.variants,this.selectedColorId)},activeVariant(){var t;return hg((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=$l((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(o=>o.id===this.selectedSizeId&&o.stock_quantity>0)){const o=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=o?o.id:null}},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,cf(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,o;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(o=window.toastr)==null||o.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function Zw(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&Vt.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{Vt.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const o=s.querySelectorAll("[data-fashion-card]");o.length>0&&Vt.from(o,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&Vt.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const o=s.parentElement;if(!o)return;const a=s.scrollWidth-o.clientWidth;if(a>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(a,s.scrollWidth*.35);Vt.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}}),window.addEventListener("load",()=>{ct.sort(),ct.refresh()},{once:!0})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mp="187",Qw=0,dg=1,jw=2,Uc=1,e1=2,Ca=3,Ws=0,Zn=1,Ci=2,Io=0,Xa=1,cu=2,pg=3,mg=4,t1=5,yo=100,n1=101,i1=102,r1=103,s1=104,o1=200,a1=201,l1=202,c1=203,wv=204,Tv=205,u1=206,f1=207,h1=208,d1=209,p1=210,m1=211,g1=212,_1=213,x1=214,Nh=0,Oh=1,Uh=2,cl=3,Fh=4,Bh=5,zh=6,kh=7,Ep=0,v1=1,S1=2,wr=0,Av=1,Rv=2,Cv=3,Tl=4,Pv=5,Lv=6,Dv=7,Iv=300,Wo=301,ul=302,uf=303,ff=304,fl=1e3,Er=1001,Hh=1002,Tn=1003,y1=1004,Kl=1005,ii=1006,hf=1007,qr=1008,_i=1009,Nv=1010,Ov=1011,hl=1012,bp=1013,lr=1014,zi=1015,cr=1016,wp=1017,Tp=1018,Xo=1020,Uv=35902,Fv=35899,Bv=1021,zv=1022,tr=1023,os=1026,Yr=1027,Ap=1028,Rp=1029,Xs=1030,Cp=1031,Pp=1033,Fc=33776,Bc=33777,zc=33778,kc=33779,Gh=35840,Vh=35841,Wh=35842,Xh=35843,qh=36196,Yh=37492,$h=37496,Kh=37488,Jh=37489,uu=37490,Zh=37491,Qh=37808,jh=37809,ed=37810,td=37811,nd=37812,id=37813,rd=37814,sd=37815,od=37816,ad=37817,ld=37818,cd=37819,ud=37820,fd=37821,hd=36492,dd=36494,pd=36495,md=36283,gd=36284,fu=36285,_d=36286,M1=3200,hu=0,E1=1,kr="",dn="srgb",du="srgb-linear",pu="linear",Ct="srgb",df=7680,b1=519,w1=512,T1=513,A1=514,kv=515,R1=516,C1=517,Hv=518,Gv=519,P1=35044,gg="300 es",ki=2e3,dl=2001;function L1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D1(){const i=pl("canvas");return i.style.display="block",i}const _g={};function xg(...i){const e="THREE."+i.shift();console.log(e,...i)}function Vv(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Vv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function vt(...i){i=Vv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function No(...i){const e=i.join(" ");e in _g||(_g[e]=!0,nt(...i))}function I1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const N1={[Nh]:Nh,[Uh]:zh,[Fh]:Fh,[cl]:Bh,[Oh]:Oh,[zh]:Uh,[kh]:kh,[Bh]:cl};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pf=Math.PI/180,xd=180/Math.PI;function ia(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function O1(i,e){return(i%e+e)%e}function mf(i,e,t){return(1-t)*i+t*e}function U1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lp(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F1(i,e){if(e.constructor===Float32Array)return i;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function B1(i,e){if(e.constructor===Float32Array)return i;const t=Lp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Kp=class Kp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Kp.prototype.isVector2=!0;let Ne=Kp;class ra{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],_=s[o+3];if(h!==_||l!==f||c!==d||u!==m){let p=l*f+c*d+u*m+h*_;p<0&&(f=-f,d=-d,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const v=Math.acos(p),y=Math.sin(v);g=Math.sin(g*v)/y,a=Math.sin(a*v)/y,l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+_*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+m*a,h=h*g+_*a;const v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Jp=class Jp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jp.prototype.isVector3=!0;let H=Jp;const gf=new H,vg=new ra,Zp=class Zp{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=r[0],p=r[3],g=r[6],v=r[1],y=r[4],S=r[7],E=r[2],b=r[5],x=r[8];return s[0]=o*_+a*v+l*E,s[3]=o*p+a*y+l*b,s[6]=o*g+a*S+l*x,s[1]=c*_+u*v+h*E,s[4]=c*p+u*y+h*b,s[7]=c*g+u*S+h*x,s[2]=f*_+d*v+m*E,s[5]=f*p+d*y+m*b,s[8]=f*g+d*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return No("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_f.makeScale(e,t)),this}rotate(e){return No("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_f.makeRotation(-e)),this}translate(e,t){return No("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_f.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zp.prototype.isMatrix3=!0;let at=Zp;const _f=new at,Sg=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){const i={enabled:!0,workingColorSpace:du,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ct&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kr?pu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[du]:{primaries:e,whitePoint:n,transfer:pu,toXYZ:Sg,fromXYZ:yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Sg,fromXYZ:yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const gt=z1();function Tr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let io;class k1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{io===void 0&&(io=pl("canvas")),io.width=e.width,io.height=e.height;const r=io.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=io}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tr(t[n]/255)*255):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H1=0;class Dp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(xf(r[o].image)):s.push(xf(r[o]))}else s=xf(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function xf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?k1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let G1=0;const vf=new H;class Rn extends Js{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=Er,r=Er,s=ii,o=qr,a=tr,l=_i,c=Rn.DEFAULT_ANISOTROPY,u=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=ia(),this.name="",this.source=new Dp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fl:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fl:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Iv;Rn.DEFAULT_ANISOTROPY=1;const Qp=class Qp{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,S=(d+1)/2,E=(g+1)/2,b=(u+f)/4,x=(h+_)/4,M=(m+p)/4;return y>S&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=b/n,s=x/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=b/r,s=M/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=x/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Qp.prototype.isVector4=!0;let Wt=Qp;class V1 extends Js{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr extends V1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Wv extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W1 extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const gu=class gu{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,m,_,p)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gu().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ro.setFromMatrixColumn(e,0).length(),s=1/ro.setFromMatrixColumn(e,1).length(),o=1/ro.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,m=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*l,d=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,q1)}lookAt(e,t,n){const r=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ir.crossVectors(n,ui),Ir.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ir.crossVectors(n,ui)),Ir.normalize(),Jl.crossVectors(ui,Ir),r[0]=Ir.x,r[4]=Jl.x,r[8]=ui.x,r[1]=Ir.y,r[5]=Jl.y,r[9]=ui.y,r[2]=Ir.z,r[6]=Jl.z,r[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],p=n[10],g=n[14],v=n[3],y=n[7],S=n[11],E=n[15],b=r[0],x=r[4],M=r[8],R=r[12],T=r[1],I=r[5],O=r[9],G=r[13],D=r[2],B=r[6],W=r[10],N=r[14],J=r[3],V=r[7],C=r[11],Z=r[15];return s[0]=o*b+a*T+l*D+c*J,s[4]=o*x+a*I+l*B+c*V,s[8]=o*M+a*O+l*W+c*C,s[12]=o*R+a*G+l*N+c*Z,s[1]=u*b+h*T+f*D+d*J,s[5]=u*x+h*I+f*B+d*V,s[9]=u*M+h*O+f*W+d*C,s[13]=u*R+h*G+f*N+d*Z,s[2]=m*b+_*T+p*D+g*J,s[6]=m*x+_*I+p*B+g*V,s[10]=m*M+_*O+p*W+g*C,s[14]=m*R+_*G+p*N+g*Z,s[3]=v*b+y*T+S*D+E*J,s[7]=v*x+y*I+S*B+E*V,s[11]=v*M+y*O+S*W+E*C,s[15]=v*R+y*G+S*N+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],p=e[11],g=e[15],v=l*d-c*f,y=a*d-c*h,S=a*f-l*h,E=o*d-c*u,b=o*f-l*u,x=o*h-a*u;return t*(_*v-p*y+g*S)-n*(m*v-p*E+g*b)+r*(m*y-_*E+g*x)-s*(m*S-_*b+p*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],p=e[14],g=e[15],v=t*a-n*o,y=t*l-r*o,S=t*c-s*o,E=n*l-r*a,b=n*c-s*a,x=r*c-s*l,M=u*_-h*m,R=u*p-f*m,T=u*g-d*m,I=h*p-f*_,O=h*g-d*_,G=f*g-d*p,D=v*G-y*O+S*I+E*T-b*R+x*M;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/D;return e[0]=(a*G-l*O+c*I)*B,e[1]=(r*O-n*G-s*I)*B,e[2]=(_*x-p*b+g*E)*B,e[3]=(f*b-h*x-d*E)*B,e[4]=(l*T-o*G-c*R)*B,e[5]=(t*G-r*T+s*R)*B,e[6]=(p*S-m*x-g*y)*B,e[7]=(u*x-f*S+d*y)*B,e[8]=(o*O-a*T+c*M)*B,e[9]=(n*T-t*O-s*M)*B,e[10]=(m*b-_*S+g*v)*B,e[11]=(h*S-u*b-d*v)*B,e[12]=(a*R-o*I-l*M)*B,e[13]=(t*I-n*R+r*M)*B,e[14]=(_*y-m*E-p*v)*B,e[15]=(u*E-h*y+f*v)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,m=s*h,_=o*u,p=o*h,g=a*h,v=l*c,y=l*u,S=l*h,E=n.x,b=n.y,x=n.z;return r[0]=(1-(_+g))*E,r[1]=(d+S)*E,r[2]=(m-y)*E,r[3]=0,r[4]=(d-S)*b,r[5]=(1-(f+g))*b,r[6]=(p+v)*b,r[7]=0,r[8]=(m+y)*x,r[9]=(p-v)*x,r[10]=(1-(f+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=ro.set(r[0],r[1],r[2]).length();const a=ro.set(r[4],r[5],r[6]).length(),l=ro.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ni.copy(this);const c=1/o,u=1/a,h=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,t.setFromRotationMatrix(Ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=ki,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ki)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===dl)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ki,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ki)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===dl)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gu.prototype.isMatrix4=!0;let Pt=gu;const ro=new H,Ni=new Pt,X1=new H(0,0,0),q1=new H(1,1,1),Ir=new H,Jl=new H,ui=new H,Mg=new Pt,Eg=new ra;class Pr{constructor(e=0,t=0,n=0,r=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eg.setFromEuler(this),this.setFromQuaternion(Eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class Ip{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y1=0;const bg=new H,so=new ra,pr=new Pt,Zl=new H,pa=new H,$1=new H,K1=new ra,wg=new H(1,0,0),Tg=new H(0,1,0),Ag=new H(0,0,1),Rg={type:"added"},J1={type:"removed"},oo={type:"childadded",child:null},Sf={type:"childremoved",child:null};class yn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new H,t=new Pr,n=new ra,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new at}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(Ag,e)}translateOnAxis(e,t){return bg.copy(e).applyQuaternion(this.quaternion),this.position.add(bg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(Ag,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zl.copy(e):Zl.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(pa,Zl,this.up):pr.lookAt(Zl,pa,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),so.setFromRotationMatrix(pr),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rg),oo.child=e,this.dispatchEvent(oo),oo.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J1),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rg),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new H(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ln extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class yf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Xv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nr={h:0,s:0,l:0},Ql={h:0,s:0,l:0};function Mf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=O1(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Mf(o,s,e+1/3),this.g=Mf(o,s,e),this.b=Mf(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=dn){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=Xv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Oo(e.r),this.g=Oo(e.g),this.b=Oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return gt.workingToColorSpace(In.copy(this),e),Math.round(mt(In.r*255,0,255))*65536+Math.round(mt(In.g*255,0,255))*256+Math.round(mt(In.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(In.copy(this),t);const n=In.r,r=In.g,s=In.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=dn){gt.workingToColorSpace(In.copy(this),e);const t=In.r,n=In.g,r=In.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Nr),this.setHSL(Nr.h+e,Nr.s+t,Nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nr),e.getHSL(Ql);const n=mf(Nr.h,Ql.h,t),r=mf(Nr.s,Ql.s,t),s=mf(Nr.l,Ql.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new rt;rt.NAMES=Xv;class Al extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pr,this.environmentIntensity=1,this.environmentRotation=new Pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Oi=new H,mr=new H,Ef=new H,gr=new H,ao=new H,lo=new H,Cg=new H,bf=new H,wf=new H,Tf=new H,Af=new Wt,Rf=new Wt,Cf=new Wt;class Bi{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Oi.subVectors(e,t),r.cross(Oi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Oi.subVectors(r,t),mr.subVectors(n,t),Ef.subVectors(e,t);const o=Oi.dot(Oi),a=Oi.dot(mr),l=Oi.dot(Ef),c=mr.dot(mr),u=mr.dot(Ef),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Af.setScalar(0),Rf.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,n),Cf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Af,s.x),o.addScaledVector(Rf,s.y),o.addScaledVector(Cf,s.z),o}static isFrontFacing(e,t,n,r){return Oi.subVectors(n,t),mr.subVectors(e,t),Oi.cross(mr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Oi.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;ao.subVectors(r,n),lo.subVectors(s,n),bf.subVectors(e,n);const l=ao.dot(bf),c=lo.dot(bf);if(l<=0&&c<=0)return t.copy(n);wf.subVectors(e,r);const u=ao.dot(wf),h=lo.dot(wf);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(ao,o);Tf.subVectors(e,s);const d=ao.dot(Tf),m=lo.dot(Tf);if(m>=0&&d<=m)return t.copy(s);const _=d*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(lo,a);const p=u*m-d*h;if(p<=0&&h-u>=0&&d-m>=0)return Cg.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(Cg,a);const g=1/(p+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(ao,o).addScaledVector(lo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zs{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(e.matrixWorld),this.union(jl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),ec.subVectors(this.max,ma),co.subVectors(e.a,ma),uo.subVectors(e.b,ma),fo.subVectors(e.c,ma),Or.subVectors(uo,co),Ur.subVectors(fo,uo),ms.subVectors(co,fo);let t=[0,-Or.z,Or.y,0,-Ur.z,Ur.y,0,-ms.z,ms.y,Or.z,0,-Or.x,Ur.z,0,-Ur.x,ms.z,0,-ms.x,-Or.y,Or.x,0,-Ur.y,Ur.x,0,-ms.y,ms.x,0];return!Pf(t,co,uo,fo,ec)||(t=[1,0,0,0,1,0,0,0,1],!Pf(t,co,uo,fo,ec))?!1:(tc.crossVectors(Or,Ur),t=[tc.x,tc.y,tc.z],Pf(t,co,uo,fo,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _r=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,jl=new Zs,co=new H,uo=new H,fo=new H,Or=new H,Ur=new H,ms=new H,ma=new H,ec=new H,tc=new H,gs=new H;function Pf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){gs.fromArray(i,s);const a=r.x*Math.abs(gs.x)+r.y*Math.abs(gs.y)+r.z*Math.abs(gs.z),l=e.dot(gs),c=t.dot(gs),u=n.dot(gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const rn=new H,nc=new Ne;let Q1=0;class sr extends Js{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=P1,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?Lp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nc.fromBufferAttribute(this,t),nc.applyMatrix3(e),this.setXY(t,nc.x,nc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):B1(e,this.array)}}class qv extends sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Yv extends sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Yt extends sr{constructor(e,t,n){super(new Float32Array(e),t,n)}}const j1=new Zs,ga=new H,Lf=new H;class sa{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):j1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);const t=ga.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ga,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(Lf)),this.expandByPoint(ga.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eT=0;const wi=new Pt,Df=new yn,ho=new H,fi=new Zs,_a=new Zs,xn=new H;class Qn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L1(e)?Yv:qv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,t,n){return wi.makeTranslation(e,t,n),this.applyMatrix4(wi),this}scale(e,t,n){return wi.makeScale(e,t,n),this.applyMatrix4(wi),this}lookAt(e){return Df.lookAt(e),Df.updateMatrix(),this.applyMatrix4(Df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(fi.min,_a.min),fi.expandByPoint(xn),xn.addVectors(fi.max,_a.max),fi.expandByPoint(xn)):(fi.expandByPoint(_a.min),fi.expandByPoint(_a.max))}fi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(xn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(e,c),xn.add(ho)),r=Math.max(r,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sr(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new H,l[R]=new H;const u=new H,h=new H,f=new H,d=new Ne,m=new Ne,_=new Ne,p=new H,g=new H;function v(R,T,I){c[R]=c[T]=c[I]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,I),d.fromBufferAttribute(s,R),m.fromBufferAttribute(s,T),_.fromBufferAttribute(s,I),h.sub(u),f.sub(u),m.sub(d),_.sub(d);const O=1/(m.x*_.y-_.x*m.y);isFinite(O)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(O),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(O),a[R].add(p),a[T].add(p),a[I].add(p),l[R].add(g),l[T].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){const I=y[R],O=I.start,G=I.count;for(let D=O,B=O+G;D<B;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new H,E=new H,b=new H,x=new H;function M(R){b.fromBufferAttribute(r,R),x.copy(b);const T=a[R];S.copy(T),S.sub(b.multiplyScalar(b.dot(T))).normalize(),E.crossVectors(x,T);const O=E.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,O)}for(let R=0,T=n.count;R<T;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sr(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let g=0;g<u;g++)f[m++]=c[d++]}return new sr(f,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const If=new H,tT=new H,nT=new at;class zr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=If.subVectors(n,t).cross(tT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(If),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nT.getNormalMatrix(e),r=this.coplanarPoint(If).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iT=0;class Qs extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=Xa,this.side=Ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wv,this.blendDst=Tv,this.blendEquation=yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=cl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=df,this.stencilZFail=df,this.stencilZPass=df,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xr=new H,Nf=new H,ic=new H,rc=new H;class Np{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Nf.copy(e).add(t).multiplyScalar(.5),ic.copy(t).sub(e).normalize(),rc.copy(this.origin).sub(Nf);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ic),a=rc.dot(this.direction),l=-rc.dot(ic),c=rc.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Nf).addScaledVector(ic,f),d}intersectSphere(e,t){if(e.radius<0)return null;xr.subVectors(e.center,this.origin);const n=xr.dot(this.direction),r=xr.dot(xr)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,v=n.y-o.y,y=n.z-o.z,S=Math.abs(l),E=Math.abs(c),b=Math.abs(u);let x,M,R,T,I,O,G,D,B,W,N,J;if(S>=E&&S>=b?(R=l,O=h,B=m,J=g,l>=0?(x=c,M=u,T=f,I=d,G=_,D=p,W=v,N=y):(x=u,M=c,T=d,I=f,G=p,D=_,W=y,N=v)):E>=b?(R=c,O=f,B=_,J=v,c>=0?(x=u,M=l,T=d,I=h,G=p,D=m,W=y,N=g):(x=l,M=u,T=h,I=d,G=m,D=p,W=g,N=y)):(R=u,O=d,B=p,J=y,u>=0?(x=l,M=c,T=h,I=f,G=m,D=_,W=g,N=v):(x=c,M=l,T=f,I=h,G=_,D=m,W=v,N=g)),R===0)return null;const V=x/R,C=M/R,Z=1/R,Te=T-V*O,Ie=I-C*O,Q=G-V*B,_e=D-C*B,Ce=W-V*J,be=N-C*J,me=Ce*_e-be*Q,Le=Te*be-Ie*Ce,lt=Q*Ie-_e*Te;if(r){if(me<0||Le<0||lt<0)return null}else if((me<0||Le<0||lt<0)&&(me>0||Le>0||lt>0))return null;const Fe=me+Le+lt;if(Fe===0)return null;const Ve=Z*(me*O+Le*B+lt*J);return(Fe>0?Ve<0:Ve>0)?null:this.at(Ve/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Op extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Ep,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pg=new Pt,_s=new Np,sc=new sa,Lg=new H,oc=new H,ac=new H,lc=new H,Of=new H,cc=new H,Dg=new H,uc=new H;class Xe extends yn{constructor(e=new Qn,t=new Op){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){cc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Of.fromBufferAttribute(h,e),o?cc.addScaledVector(Of,u):cc.addScaledVector(Of.sub(t),u))}t.add(cc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(s),_s.copy(e.ray).recast(e.near),!(sc.containsPoint(_s.origin)===!1&&(_s.intersectSphere(sc,Lg)===null||_s.origin.distanceToSquared(Lg)>(e.far-e.near)**2))&&(Pg.copy(s).invert(),_s.copy(e.ray).applyMatrix4(Pg),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,E=y;S<E;S+=3){const b=a.getX(S),x=a.getX(S+1),M=a.getX(S+2);r=fc(this,g,e,n,c,u,h,b,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){const v=a.getX(p),y=a.getX(p+1),S=a.getX(p+2);r=fc(this,o,e,n,c,u,h,v,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const p=f[m],g=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=v,E=y;S<E;S+=3){const b=S,x=S+1,M=S+2;r=fc(this,g,e,n,c,u,h,b,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=m,g=_;p<g;p+=3){const v=p,y=p+1,S=p+2;r=fc(this,o,e,n,c,u,h,v,y,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function rT(i,e,t,n,r,s,o,a){let l;if(e.side===Zn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ws,a),l===null)return null;uc.copy(a),uc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(uc);return c<t.near||c>t.far?null:{distance:c,point:uc.clone(),object:i}}function fc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,oc),i.getVertexPosition(l,ac),i.getVertexPosition(c,lc);const u=rT(i,e,t,n,oc,ac,lc,Dg);if(u){const h=new H;Bi.getBarycoord(Dg,oc,ac,lc,h),r&&(u.uv=Bi.getInterpolatedAttribute(r,a,l,c,h,new Ne)),s&&(u.uv1=Bi.getInterpolatedAttribute(s,a,l,c,h,new Ne)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,h,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new H,materialIndex:0};Bi.getNormal(oc,ac,lc,f.normal),u.face=f,u.barycoord=h}return u}class $v extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Tn,u=Tn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ig extends sr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const po=new Pt,Ng=new Pt,hc=[],Og=new Zs,sT=new Pt,xa=new Xe,va=new sa;class oT extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ig(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),Og.copy(e.boundingBox).applyMatrix4(po),this.boundingBox.union(Og)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,po),va.copy(e.boundingSphere).applyMatrix4(po),this.boundingSphere.union(va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(n),e.ray.intersectsSphere(va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,po),Ng.multiplyMatrices(n,po),xa.matrixWorld=Ng,xa.raycast(e,hc);for(let o=0,a=hc.length;o<a;o++){const l=hc[o];l.instanceId=s,l.object=this,t.push(l)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ig(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new $v(new Float32Array(r*this.count),r,this.count,Ap,zi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xs=new sa,aT=new Ne(.5,.5),dc=new H;class ml{constructor(e=new zr,t=new zr,n=new zr,r=new zr,s=new zr,o=new zr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ki,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],_=s[9],p=s[10],g=s[11],v=s[12],y=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-o,d-u,g-m,E-v).normalize(),r[1].setComponents(c+o,d+u,g+m,E+v).normalize(),r[2].setComponents(c+a,d+h,g+_,E+y).normalize(),r[3].setComponents(c-a,d-h,g-_,E-y).normalize(),n)r[4].setComponents(l,f,p,S).normalize(),r[5].setComponents(c-l,d-f,g-p,E-S).normalize();else if(r[4].setComponents(c-l,d-f,g-p,E-S).normalize(),t===ki)r[5].setComponents(c+l,d+f,g+p,E+S).normalize();else if(t===dl)r[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=aT.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(dc.x=r.normal.x>0?e.max.x:e.min.x,dc.y=r.normal.y>0?e.max.y:e.min.y,dc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ug=new Pt;class Up{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Ug.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new ml),n[r].setFromProjectionMatrix(Ug,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ml),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Up().copy(this)}}class Fp extends Qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Fg=new Pt,vd=new Np,pc=new sa,mc=new H;class Kv extends yn{constructor(e=new Qn,t=new Fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=s,e.ray.intersectsSphere(pc)===!1)return;Fg.copy(r).invert(),vd.copy(e.ray).applyMatrix4(Fg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const p=c.getX(m);mc.fromBufferAttribute(h,p),Bg(mc,p,l,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)mc.fromBufferAttribute(h,m),Bg(mc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Bg(i,e,t,n,r,s,o){const a=vd.distanceSqToPoint(i);if(a<t){const l=new H;vd.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jv extends Rn{constructor(e=[],t=Wo,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zv extends Rn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qo extends Rn{constructor(e,t,n=lr,r,s,o,a=Tn,l=Tn,c,u=os,h=1){if(u!==os&&u!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qv extends qo{constructor(e,t=lr,n=Wo,r,s,o=Tn,a=Tn,l,c=os){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class jv extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ni extends Qn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function m(_,p,g,v,y,S,E,b,x,M,R){const T=S/x,I=E/M,O=S/2,G=E/2,D=b/2,B=x+1,W=M+1;let N=0,J=0;const V=new H;for(let C=0;C<W;C++){const Z=C*I-G;for(let Te=0;Te<B;Te++){const Ie=Te*T-O;V[_]=Ie*v,V[p]=Z*y,V[g]=D,c.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[g]=b>0?1:-1,u.push(V.x,V.y,V.z),h.push(Te/x),h.push(1-C/M),N+=1}}for(let C=0;C<M;C++)for(let Z=0;Z<x;Z++){const Te=f+Z+B*C,Ie=f+Z+B*(C+1),Q=f+(Z+1)+B*(C+1),_e=f+(Z+1)+B*C;l.push(Te,Ie,_e),l.push(Ie,Q,_e),J+=6}a.addGroup(d,J,R),d+=J,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mi extends Qn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let m=0;const _=[],p=n/2;let g=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function v(){const S=new H,E=new H;let b=0;const x=(t-e)/n;for(let M=0;M<=s;M++){const R=[],T=M/s,I=T*(t-e)+e;for(let O=0;O<=r;O++){const G=O/r,D=G*l+a,B=Math.sin(D),W=Math.cos(D);E.x=I*B,E.y=-T*n+p,E.z=I*W,h.push(E.x,E.y,E.z),S.set(B,x,W).normalize(),f.push(S.x,S.y,S.z),d.push(G,1-T),R.push(m++)}_.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){const T=_[R][M],I=_[R+1][M],O=_[R+1][M+1],G=_[R][M+1];(e>0||R!==0)&&(u.push(T,I,G),b+=3),(t>0||R!==s-1)&&(u.push(I,O,G),b+=3)}c.addGroup(g,b,0),g+=b}function y(S){const E=m,b=new Ne,x=new H;let M=0;const R=S===!0?e:t,T=S===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),m++;const I=m;for(let O=0;O<=r;O++){const D=O/r*l+a,B=Math.cos(D),W=Math.sin(D);x.x=R*W,x.y=p*T,x.z=R*B,h.push(x.x,x.y,x.z),f.push(0,T,0),b.x=B*.5+.5,b.y=W*.5*T+.5,d.push(b.x,b.y),m++}for(let O=0;O<r;O++){const G=E+O,D=I+O;S===!0?u.push(D,D+1,G):u.push(D+1,D,G),M+=3}c.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nu extends Mi{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Nu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bp extends Qn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const y=new H,S=new H,E=new H;for(let b=0;b<t.length;b+=3)d(t[b+0],y),d(t[b+1],S),d(t[b+2],E),l(y,S,E,v)}function l(v,y,S,E){const b=E+1,x=[];for(let M=0;M<=b;M++){x[M]=[];const R=v.clone().lerp(S,M/b),T=y.clone().lerp(S,M/b),I=b-M;for(let O=0;O<=I;O++)O===0&&M===b?x[M][O]=R:x[M][O]=R.clone().lerp(T,O/I)}for(let M=0;M<b;M++)for(let R=0;R<2*(b-M)-1;R++){const T=Math.floor(R/2);R%2===0?(f(x[M][T+1]),f(x[M+1][T]),f(x[M][T])):(f(x[M][T+1]),f(x[M+1][T+1]),f(x[M+1][T]))}}function c(v){const y=new H;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(v),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function u(){const v=new H;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const S=p(v)/2/Math.PI+.5,E=g(v)/Math.PI+.5;o.push(S,1-E)}m(),h()}function h(){for(let v=0;v<o.length;v+=6){const y=o[v+0],S=o[v+2],E=o[v+4],b=Math.max(y,S,E),x=Math.min(y,S,E);b>.9&&x<.1&&(y<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,y){const S=v*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function m(){const v=new H,y=new H,S=new H,E=new H,b=new Ne,x=new Ne,M=new Ne;for(let R=0,T=0;R<s.length;R+=9,T+=6){v.set(s[R+0],s[R+1],s[R+2]),y.set(s[R+3],s[R+4],s[R+5]),S.set(s[R+6],s[R+7],s[R+8]),b.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),M.set(o[T+4],o[T+5]),E.copy(v).add(y).add(S).divideScalar(3);const I=p(E);_(b,T+0,v,I),_(x,T+2,y,I),_(M,T+4,S,I)}}function _(v,y,S,E){E<0&&v.x===1&&(o[y]=v.x-1),S.x===0&&S.z===0&&(o[y]=E/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bp(e.vertices,e.indices,e.radius,e.detail)}}class ur{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,r=[],s=[],o=[],a=new H,l=new Pt;for(let d=0;d<=e;d++){const m=d/e;r[d]=this.getTangentAt(m,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(mt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(mt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class zp extends ur{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lT extends zp{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kp(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const zg=new H,kg=new H,Uf=new kp,Ff=new kp,Bf=new kp;class Hc extends ur{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(kg.subVectors(r[0],r[1]).add(r[0]),c=kg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(zg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zg),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Uf.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,_,p),Ff.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,_,p),Bf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Uf.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Ff.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Bf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Uf.calc(l),Ff.calc(l),Bf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hg(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function cT(i,e){const t=1-i;return t*t*e}function uT(i,e){return 2*(1-i)*i*e}function fT(i,e){return i*i*e}function qa(i,e,t,n){return cT(i,e)+uT(i,t)+fT(i,n)}function hT(i,e){const t=1-i;return t*t*t*e}function dT(i,e){const t=1-i;return 3*t*t*i*e}function pT(i,e){return 3*(1-i)*i*i*e}function mT(i,e){return i*i*i*e}function Ya(i,e,t,n,r){return hT(i,e)+dT(i,t)+pT(i,n)+mT(i,r)}class eS extends ur{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ya(e,r.x,s.x,o.x,a.x),Ya(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gT extends ur{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ya(e,r.x,s.x,o.x,a.x),Ya(e,r.y,s.y,o.y,a.y),Ya(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tS extends ur{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _T extends ur{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nS extends ur{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iS extends ur{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(qa(e,r.x,s.x,o.x),qa(e,r.y,s.y,o.y),qa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rS extends ur{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Hg(a,l.x,c.x,u.x,h.x),Hg(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}}var mu=Object.freeze({__proto__:null,ArcCurve:lT,CatmullRomCurve3:Hc,CubicBezierCurve:eS,CubicBezierCurve3:gT,EllipseCurve:zp,LineCurve:tS,LineCurve3:_T,QuadraticBezierCurve:nS,QuadraticBezierCurve3:iS,SplineCurve:rS});class xT extends ur{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new mu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Gg extends xT{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new tS(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new nS(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new eS(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r),new Ne(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new rS(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new zp(e,t,n,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gc extends Gg{constructor(e){super(e),this.uuid=ia(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Gg().fromJSON(r))}return this}}function vT(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=sS(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=bT(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,h=l;for(let f=t;f<r;f+=t){const d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>u&&(u=d),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return gl(s,o,t,a,l,c,0),o}function sS(i,e,t,n,r){let s;if(r===OT(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Vg(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Vg(o/n|0,i[o],i[o+1],s);return s&&Yo(s,s.next)&&(xl(s),s=s.next),s}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yo(t,t.next)||Xt(t.prev,t,t.next)===0)){if(xl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function gl(i,e,t,n,r,s,o){if(!i)return;!o&&s&&CT(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?yT(i,n,r,s):ST(i)){e.push(l.i,i.i,c.i),xl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=MT(qs(i),e),gl(i,e,t,n,r,s,2)):o===2&&ET(i,e,t,n,r,s):gl(qs(i),e,t,n,r,s,1);break}}}function ST(i){const e=i.prev,t=i,n=i.next;if(Xt(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Pa(r,a,s,l,o,c,m.x,m.y)&&Xt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yT(i,e,t,n){const r=i.prev,s=i,o=i.next;if(Xt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),m=Math.min(u,h,f),_=Math.max(a,l,c),p=Math.max(u,h,f),g=Sd(d,m,e,t,n),v=Sd(_,p,e,t,n);let y=i.prevZ,S=i.nextZ;for(;y&&y.z>=g&&S&&S.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&Pa(a,u,l,h,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Pa(a,u,l,h,c,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=p&&y!==r&&y!==o&&Pa(a,u,l,h,c,f,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Pa(a,u,l,h,c,f,S.x,S.y)&&Xt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function MT(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Yo(n,r)&&aS(n,t,t.next,r)&&_l(n,r)&&_l(r,n)&&(e.push(n.i,t.i,r.i),xl(t),xl(t.next),t=i=r),t=t.next}while(t!==i);return qs(t)}function ET(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&DT(o,a)){let l=lS(o,a);o=qs(o,o.next),l=qs(l,l.next),gl(o,e,t,n,r,s,0),gl(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function bT(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=sS(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(LT(c))}r.sort(wT);for(let s=0;s<r.length;s++)t=TT(r[s],t);return t}function wT(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function TT(i,e){const t=AT(i,e);if(!t)return e;const n=lS(t,i);return qs(n,n.next),qs(t,t.next)}function AT(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Yo(i,t))return t;do{if(Yo(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&oS(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);_l(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&RT(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function RT(i,e){return Xt(i.prev,i,e.prev)<0&&Xt(e.next,i,i.next)<0}function CT(i,e,t,n){let r=i;do r.z===0&&(r.z=Sd(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,PT(r)}function PT(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Sd(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function LT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function oS(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Pa(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&oS(i,e,t,n,r,s,o,a)}function DT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!IT(i,e)&&(_l(i,e)&&_l(e,i)&&NT(i,e)&&(Xt(i.prev,i,e.prev)||Xt(i,e.prev,e))||Yo(i,e)&&Xt(i.prev,i,i.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yo(i,e){return i.x===e.x&&i.y===e.y}function aS(i,e,t,n){const r=_c(Xt(i,e,t)),s=_c(Xt(i,e,n)),o=_c(Xt(t,n,i)),a=_c(Xt(t,n,e));return!!(r!==s&&o!==a||r===0&&gc(i,t,e)||s===0&&gc(i,n,e)||o===0&&gc(t,i,n)||a===0&&gc(t,e,n))}function gc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function _c(i){return i>0?1:i<0?-1:0}function IT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&aS(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function _l(i,e){return Xt(i.prev,i,i.next)<0?Xt(i,e,i.next)>=0&&Xt(i,i.prev,e)>=0:Xt(i,e,i.prev)<0||Xt(i,i.next,e)<0}function NT(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lS(i,e){const t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Vg(i,e,t,n){const r=yd(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function xl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OT(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class UT{static triangulate(e,t,n=2){return vT(e,t,n)}}class wo{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return wo.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Wg(e),Xg(n,e);let o=e.length;t.forEach(Wg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Xg(n,t[l]);const a=UT.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Wg(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class $a extends Qn{constructor(e=new Gc([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:FT;let y,S=!1,E,b,x,M;if(g){y=g.getSpacedPoints(u),S=!0,f=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,ne),b=new H,x=new H,M=new H}f||(p=0,d=0,m=0,_=0);const R=a.extractPoints(c);let T=R.shape;const I=R.holes;if(!wo.isClockWise(T)){T=T.reverse();for(let ne=0,Se=I.length;ne<Se;ne++){const de=I[ne];wo.isClockWise(de)&&(I[ne]=de.reverse())}}function G(ne){const de=10000000000000001e-36;let k=ne[0];for(let ge=1;ge<=ne.length;ge++){const Be=ge%ne.length,Pe=ne[Be],He=Pe.x-k.x,Je=Pe.y-k.y,Qe=He*He+Je*Je,F=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(k.x),Math.abs(k.y)),et=de*F*F;if(Qe<=et){ne.splice(Be,1),ge--;continue}k=Pe}}G(T),I.forEach(G);const D=I.length,B=T;for(let ne=0;ne<D;ne++){const Se=I[ne];T=T.concat(Se)}function W(ne,Se,de){return Se||vt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(Se,de)}const N=T.length;function J(ne,Se,de){let k,ge,Be;const Pe=ne.x-Se.x,He=ne.y-Se.y,Je=de.x-ne.x,Qe=de.y-ne.y,F=Pe*Pe+He*He,et=Pe*Qe-He*Je;if(Math.abs(et)>Number.EPSILON){const $e=Math.sqrt(F),qe=Math.sqrt(Je*Je+Qe*Qe),Ae=Se.x-He/$e,it=Se.y+Pe/$e,ke=de.x-Qe/qe,Ke=de.y+Je/qe,P=((ke-Ae)*Qe-(Ke-it)*Je)/(Pe*Qe-He*Je);k=Ae+Pe*P-ne.x,ge=it+He*P-ne.y;const w=k*k+ge*ge;if(w<=2)return new Ne(k,ge);Be=Math.sqrt(w/2)}else{let $e=!1;Pe>Number.EPSILON?Je>Number.EPSILON&&($e=!0):Pe<-Number.EPSILON?Je<-Number.EPSILON&&($e=!0):Math.sign(He)===Math.sign(Qe)&&($e=!0),$e?(k=-He,ge=Pe,Be=Math.sqrt(F)):(k=Pe,ge=He,Be=Math.sqrt(F/2))}return new Ne(k/Be,ge/Be)}const V=[];for(let ne=0,Se=B.length,de=Se-1,k=ne+1;ne<Se;ne++,de++,k++)de===Se&&(de=0),k===Se&&(k=0),V[ne]=J(B[ne],B[de],B[k]);const C=[];let Z,Te=V.concat();for(let ne=0,Se=D;ne<Se;ne++){const de=I[ne];Z=[];for(let k=0,ge=de.length,Be=ge-1,Pe=k+1;k<ge;k++,Be++,Pe++)Be===ge&&(Be=0),Pe===ge&&(Pe=0),Z[k]=J(de[k],de[Be],de[Pe]);C.push(Z),Te=Te.concat(Z)}let Ie;if(p===0)Ie=wo.triangulateShape(B,I);else{const ne=[],Se=[];for(let de=0;de<p;de++){const k=de/p,ge=d*Math.cos(k*Math.PI/2),Be=m*Math.sin(k*Math.PI/2)+_;for(let Pe=0,He=B.length;Pe<He;Pe++){const Je=W(B[Pe],V[Pe],Be);Le(Je.x,Je.y,-ge),k===0&&ne.push(Je)}for(let Pe=0,He=D;Pe<He;Pe++){const Je=I[Pe];Z=C[Pe];const Qe=[];for(let F=0,et=Je.length;F<et;F++){const $e=W(Je[F],Z[F],Be);Le($e.x,$e.y,-ge),k===0&&Qe.push($e)}k===0&&Se.push(Qe)}}Ie=wo.triangulateShape(ne,Se)}const Q=Ie.length,_e=m+_;for(let ne=0;ne<N;ne++){const Se=f?W(T[ne],Te[ne],_e):T[ne];S?(x.copy(E.normals[0]).multiplyScalar(Se.x),b.copy(E.binormals[0]).multiplyScalar(Se.y),M.copy(y[0]).add(x).add(b),Le(M.x,M.y,M.z)):Le(Se.x,Se.y,0)}for(let ne=1;ne<=u;ne++)for(let Se=0;Se<N;Se++){const de=f?W(T[Se],Te[Se],_e):T[Se];S?(x.copy(E.normals[ne]).multiplyScalar(de.x),b.copy(E.binormals[ne]).multiplyScalar(de.y),M.copy(y[ne]).add(x).add(b),Le(M.x,M.y,M.z)):Le(de.x,de.y,h/u*ne)}for(let ne=p-1;ne>=0;ne--){const Se=ne/p,de=d*Math.cos(Se*Math.PI/2),k=m*Math.sin(Se*Math.PI/2)+_;for(let ge=0,Be=B.length;ge<Be;ge++){const Pe=W(B[ge],V[ge],k);Le(Pe.x,Pe.y,h+de)}for(let ge=0,Be=I.length;ge<Be;ge++){const Pe=I[ge];Z=C[ge];for(let He=0,Je=Pe.length;He<Je;He++){const Qe=W(Pe[He],Z[He],k);S?Le(Qe.x,Qe.y+y[u-1].y,y[u-1].x+de):Le(Qe.x,Qe.y,h+de)}}}Ce(),be();function Ce(){const ne=r.length/3;if(f){let Se=0,de=N*Se;for(let k=0;k<Q;k++){const ge=Ie[k];lt(ge[2]+de,ge[1]+de,ge[0]+de)}Se=u+p*2,de=N*Se;for(let k=0;k<Q;k++){const ge=Ie[k];lt(ge[0]+de,ge[1]+de,ge[2]+de)}}else{for(let Se=0;Se<Q;Se++){const de=Ie[Se];lt(de[2],de[1],de[0])}for(let Se=0;Se<Q;Se++){const de=Ie[Se];lt(de[0]+N*u,de[1]+N*u,de[2]+N*u)}}n.addGroup(ne,r.length/3-ne,0)}function be(){const ne=r.length/3;let Se=0;me(B,Se),Se+=B.length;for(let de=0,k=I.length;de<k;de++){const ge=I[de];me(ge,Se),Se+=ge.length}n.addGroup(ne,r.length/3-ne,1)}function me(ne,Se){let de=ne.length;for(;--de>=0;){const k=de;let ge=de-1;ge<0&&(ge=ne.length-1);for(let Be=0,Pe=u+p*2;Be<Pe;Be++){const He=N*Be,Je=N*(Be+1),Qe=Se+k+He,F=Se+ge+He,et=Se+ge+Je,$e=Se+k+Je;Fe(Qe,F,et,$e)}}}function Le(ne,Se,de){l.push(ne),l.push(Se),l.push(de)}function lt(ne,Se,de){Ve(ne),Ve(Se),Ve(de);const k=r.length/3,ge=v.generateTopUV(n,r,k-3,k-2,k-1);De(ge[0]),De(ge[1]),De(ge[2])}function Fe(ne,Se,de,k){Ve(ne),Ve(Se),Ve(k),Ve(Se),Ve(de),Ve(k);const ge=r.length/3,Be=v.generateSideWallUV(n,r,ge-6,ge-3,ge-2,ge-1);De(Be[0]),De(Be[1]),De(Be[3]),De(Be[1]),De(Be[2]),De(Be[3])}function Ve(ne){r.push(l[ne*3+0]),r.push(l[ne*3+1]),r.push(l[ne*3+2])}function De(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return BT(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new mu[r.type]().fromJSON(r)),new $a(n,e.options)}}const FT={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Ne(s,o),new Ne(a,l),new Ne(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-h),new Ne(f,1-m),new Ne(_,1-g)]:[new Ne(a,1-l),new Ne(u,1-h),new Ne(d,1-m),new Ne(p,1-g)]}};function BT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Hp extends Bp{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Hp(e.radius,e.detail)}}class Qr extends Qn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const v=g*f-o;for(let y=0;y<c;y++){const S=y*h-s;m.push(S,-v,0),_.push(0,0,1),p.push(y/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){const y=v+c*g,S=v+c*(g+1),E=v+1+c*(g+1),b=v+1+c*g;d.push(y,S,b),d.push(S,E,b)}this.setIndex(d),this.setAttribute("position",new Yt(m,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.width,e.height,e.widthSegments,e.heightSegments)}}class pn extends Qn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new H,d=new H,m=new H;for(let _=0;_<=n;_++){const p=o+_/n*a;for(let g=0;g<=r;g++){const v=g/r*s;d.x=(e+t*Math.cos(p))*Math.cos(v),d.y=(e+t*Math.cos(p))*Math.sin(v),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(d,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/r),h.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=r;p++){const g=(r+1)*_+p-1,v=(r+1)*(_-1)+p-1,y=(r+1)*(_-1)+p,S=(r+1)*_+p;l.push(g,v,S),l.push(v,y,S)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Ka extends Qn{constructor(e=new iS(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new H,l=new H,c=new Ne;let u=new H;const h=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function _(){for(let y=0;y<t;y++)p(y);p(s===!1?t:0),v(),g()}function p(y){u=e.getPointAt(y/t,u);const S=o.normals[y],E=o.binormals[y];for(let b=0;b<=r;b++){const x=b/r*Math.PI*2,M=Math.sin(x),R=-Math.cos(x);l.x=R*S.x+M*E.x,l.y=R*S.y+M*E.y,l.z=R*S.z+M*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let y=1;y<=t;y++)for(let S=1;S<=r;S++){const E=(r+1)*(y-1)+(S-1),b=(r+1)*y+(S-1),x=(r+1)*y+S,M=(r+1)*(y-1)+S;m.push(E,b,M),m.push(b,x,M)}}function v(){for(let y=0;y<=t;y++)for(let S=0;S<=r;S++)c.x=y/t,c.y=S/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ka(new mu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function $o(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(qg(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(qg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Wn(i){const e={};for(let t=0;t<i.length;t++){const n=$o(i[t]);for(const r in n)e[r]=n[r]}return e}function qg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cS(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const kT={clone:$o,merge:Wn};var HT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ys extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HT,this.fragmentShader=GT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$o(e.uniforms),this.uniformsGroups=zT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class VT extends Ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class an extends Qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class or extends an{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return No('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){No('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class WT extends Qs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Ep,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class XT extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qT extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const zf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yg(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class YT{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const $T=new YT;class Gp{constructor(e){this.manager=e!==void 0?e:$T,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Gp.DEFAULT_MATERIAL_NAME="__DEFAULT";const mo=new WeakMap;class KT extends Gp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=zf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=mo.get(o);h===void 0&&(h=[],mo.set(o,h)),h.push({onLoad:t,onError:r})}return o}const a=pl("img");function l(){u(),t&&t(this);const h=mo.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}mo.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),zf.remove(`image:${e}`);const f=mo.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}mo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zf.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Vp extends Gp{constructor(e){super(e)}load(e,t,n,r){const s=new Rn,o=new KT(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Wp extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const kf=new Pt,$g=new H,Kg=new H;class uS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ml,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$g.setFromMatrixPosition(e.matrixWorld),t.position.copy($g),Kg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){kf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===dl||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xc=new H,vc=new ra,qi=new H;class fS extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xc,vc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(xc,vc,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,vc,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fr=new H,Jg=new Ne,Zg=new Ne;class $n extends fS{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xd*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,Jg,Zg),t.subVectors(Zg,Jg)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(pf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class JT extends uS{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class jr extends Wp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new JT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hS extends fS{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ZT extends uS{constructor(){super(new hS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ou extends Wp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new ZT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Uu extends Wp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const go=-90,_o=1;class Md extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(go,_o,e,t);r.layers=this.layers,this.add(r);const s=new $n(go,_o,e,t);s.layers=this.layers,this.add(s);const o=new $n(go,_o,e,t);o.layers=this.layers,this.add(o);const a=new $n(go,_o,e,t);a.layers=this.layers,this.add(a);const l=new $n(go,_o,e,t);l.layers=this.layers,this.add(l);const c=new $n(go,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===ki)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class QT extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Qg=new Pt;class dS{constructor(e,t,n=0,r=1/0){this.ray=new Np(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ip,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):vt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qg),this}intersectObject(e,t=!0,n=[]){return Ed(e,this,n,t),n.sort(jg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ed(e[r],this,n,t);return n.sort(jg),n}}function jg(i,e){return i.distance-e.distance}function Ed(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Ed(s[o],e,t,!0)}}const jp=class jp{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};jp.prototype.isMatrix2=!0;let e_=jp;function t_(i,e,t,n){const r=jT(n);switch(t){case Bv:return i*e;case Ap:return i*e/r.components*r.byteLength;case Rp:return i*e/r.components*r.byteLength;case Xs:return i*e*2/r.components*r.byteLength;case Cp:return i*e*2/r.components*r.byteLength;case zv:return i*e*3/r.components*r.byteLength;case tr:return i*e*4/r.components*r.byteLength;case Pp:return i*e*4/r.components*r.byteLength;case Fc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vh:case Xh:return Math.max(i,16)*Math.max(e,8)/4;case Gh:case Wh:return Math.max(i,8)*Math.max(e,8)/2;case qh:case Yh:case Kh:case Jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $h:case uu:case Zh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ed:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case td:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case id:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case od:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ud:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hd:case dd:case pd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case md:case gd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fu:case _d:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jT(i){switch(i){case _i:case Nv:return{byteLength:1,components:1};case hl:case Ov:case cr:return{byteLength:2,components:1};case wp:case Tp:return{byteLength:2,components:4};case lr:case bp:case zi:return{byteLength:4,components:1};case Uv:case Fv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mp}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pS(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function eA(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var tA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nA=`#ifdef USE_ALPHAHASH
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
#endif`,iA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aA=`#ifdef USE_AOMAP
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
#endif`,lA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cA=`#ifdef USE_BATCHING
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
#endif`,uA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pA=`#ifdef USE_IRIDESCENCE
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
#endif`,mA=`#ifdef USE_BUMPMAP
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
#endif`,gA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_A=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,MA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,EA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bA=`#define PI 3.141592653589793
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
} // validated`,wA=`vec3 transformedNormal = objectNormal;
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
#endif`,TA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,RA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PA="gl_FragColor = linearToOutputTexel( gl_FragColor );",LA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,DA=`#ifdef USE_ENVMAP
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
#endif`,IA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NA=`#ifdef USE_ENVMAP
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
#endif`,OA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UA=`#ifdef USE_ENVMAP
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
#endif`,FA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HA=`#ifdef USE_GRADIENTMAP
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
}`,GA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,VA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,XA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qA=`#ifdef USE_ENVMAP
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
#endif`,YA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$A=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,KA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZA=`PhysicalMaterial material;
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
#endif`,QA=`uniform sampler2D dfgLUT;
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
}`,jA=`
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
#endif`,eR=`#if defined( RE_IndirectDiffuse )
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
#endif`,tR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uR=`#if defined( USE_POINTS_UV )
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
#endif`,fR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pR=`#if defined( USE_MORPHCOLORS )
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
#endif`,mR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gR=`#ifdef USE_MORPHTARGETS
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
#endif`,_R=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ER=`#ifdef USE_NORMALMAP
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
#endif`,bR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,NR=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,OR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FR=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zR=`float getShadowMask() {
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
}`,kR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HR=`#ifdef USE_SKINNING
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
#endif`,GR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VR=`#ifdef USE_SKINNING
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
#endif`,WR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,XR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$R=`#ifdef USE_TRANSMISSION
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
#endif`,KR=`#ifdef USE_TRANSMISSION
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
#endif`,JR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tC=`uniform sampler2D t2D;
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
}`,nC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iC=`uniform float backgroundBlurriness;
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
}`,rC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oC=`#include <common>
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
}`,aC=`#if DEPTH_PACKING == 3200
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
}`,lC=`#define DISTANCE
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
}`,cC=`#define DISTANCE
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
}`,uC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fC=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hC=`uniform float scale;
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
}`,dC=`uniform vec3 diffuse;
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
}`,pC=`#include <common>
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
}`,mC=`uniform vec3 diffuse;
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
}`,gC=`#define LAMBERT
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
}`,_C=`#define LAMBERT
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
}`,xC=`#define MATCAP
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
}`,vC=`#define MATCAP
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
}`,SC=`#define NORMAL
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
}`,yC=`#define NORMAL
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
}`,MC=`#define PHONG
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
}`,EC=`#define PHONG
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
}`,bC=`#define STANDARD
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
}`,wC=`#define STANDARD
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
}`,TC=`#define TOON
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
}`,AC=`#define TOON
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
}`,RC=`uniform float size;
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
}`,CC=`uniform vec3 diffuse;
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
}`,PC=`#include <common>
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
}`,LC=`uniform vec3 color;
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
}`,DC=`uniform float rotation;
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
}`,IC=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:tA,alphahash_pars_fragment:nA,alphamap_fragment:iA,alphamap_pars_fragment:rA,alphatest_fragment:sA,alphatest_pars_fragment:oA,aomap_fragment:aA,aomap_pars_fragment:lA,batching_pars_vertex:cA,batching_vertex:uA,begin_vertex:fA,beginnormal_vertex:hA,bsdfs:dA,iridescence_fragment:pA,bumpmap_pars_fragment:mA,clipping_planes_fragment:gA,clipping_planes_pars_fragment:_A,clipping_planes_pars_vertex:xA,clipping_planes_vertex:vA,color_fragment:SA,color_pars_fragment:yA,color_pars_vertex:MA,color_vertex:EA,common:bA,defaultnormal_vertex:wA,displacementmap_pars_vertex:TA,displacementmap_vertex:AA,emissivemap_fragment:RA,emissivemap_pars_fragment:CA,colorspace_fragment:PA,colorspace_pars_fragment:LA,envmap_fragment:DA,envmap_common_pars_fragment:IA,envmap_pars_fragment:NA,envmap_pars_vertex:OA,envmap_physical_pars_fragment:qA,envmap_vertex:UA,fog_vertex:FA,fog_pars_vertex:BA,fog_fragment:zA,fog_pars_fragment:kA,gradientmap_pars_fragment:HA,lightmap_pars_fragment:GA,lights_lambert_fragment:VA,lights_lambert_pars_fragment:WA,lights_pars_begin:XA,lights_toon_fragment:YA,lights_toon_pars_fragment:$A,lights_phong_fragment:KA,lights_phong_pars_fragment:JA,lights_physical_fragment:ZA,lights_physical_pars_fragment:QA,lights_fragment_begin:jA,lights_fragment_maps:eR,lights_fragment_end:tR,lightprobes_pars_fragment:nR,logdepthbuf_fragment:iR,logdepthbuf_pars_fragment:rR,logdepthbuf_pars_vertex:sR,logdepthbuf_vertex:oR,map_fragment:aR,map_pars_fragment:lR,map_particle_fragment:cR,map_particle_pars_fragment:uR,metalnessmap_fragment:fR,metalnessmap_pars_fragment:hR,morphinstance_vertex:dR,morphcolor_vertex:pR,morphnormal_vertex:mR,morphtarget_pars_vertex:gR,morphtarget_vertex:_R,normal_fragment_begin:xR,normal_fragment_maps:vR,normal_pars_fragment:SR,normal_pars_vertex:yR,normal_vertex:MR,normalmap_pars_fragment:ER,clearcoat_normal_fragment_begin:bR,clearcoat_normal_fragment_maps:wR,clearcoat_pars_fragment:TR,iridescence_pars_fragment:AR,opaque_fragment:RR,packing:CR,premultiplied_alpha_fragment:PR,project_vertex:LR,dithering_fragment:DR,dithering_pars_fragment:IR,roughnessmap_fragment:NR,roughnessmap_pars_fragment:OR,shadowmap_pars_fragment:UR,shadowmap_pars_vertex:FR,shadowmap_vertex:BR,shadowmask_pars_fragment:zR,skinbase_vertex:kR,skinning_pars_vertex:HR,skinning_vertex:GR,skinnormal_vertex:VR,specularmap_fragment:WR,specularmap_pars_fragment:XR,tonemapping_fragment:qR,tonemapping_pars_fragment:YR,transmission_fragment:$R,transmission_pars_fragment:KR,uv_pars_fragment:JR,uv_pars_vertex:ZR,uv_vertex:QR,worldpos_vertex:jR,background_vert:eC,background_frag:tC,backgroundCube_vert:nC,backgroundCube_frag:iC,cube_vert:rC,cube_frag:sC,depth_vert:oC,depth_frag:aC,distance_vert:lC,distance_frag:cC,equirect_vert:uC,equirect_frag:fC,linedashed_vert:hC,linedashed_frag:dC,meshbasic_vert:pC,meshbasic_frag:mC,meshlambert_vert:gC,meshlambert_frag:_C,meshmatcap_vert:xC,meshmatcap_frag:vC,meshnormal_vert:SC,meshnormal_frag:yC,meshphong_vert:MC,meshphong_frag:EC,meshphysical_vert:bC,meshphysical_frag:wC,meshtoon_vert:TC,meshtoon_frag:AC,points_vert:RC,points_frag:CC,shadow_vert:PC,shadow_frag:LC,sprite_vert:DC,sprite_frag:IC},ze={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new rt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Wn([ze.points,ze.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Wn([ze.common,ze.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Wn([ze.sprite,ze.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Wn([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Wn([ze.lights,ze.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Sc={r:0,b:0,g:0},NC=new Pt,mS=new at;mS.set(-1,0,0,0,1,0,0,0,1);function OC(i,e,t,n,r,s){const o=new rt(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function d(v){let y=v.isScene===!0?v.background:null;if(y&&y.isTexture){const S=v.backgroundBlurriness>0;y=e.get(y,S)}return y}function m(v){let y=!1;const S=d(v);S===null?p(o,a):S&&S.isColor&&(p(S,1),y=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,y){const S=d(y);S&&S.isCubeTexture?(c===void 0&&(c=new Xe(new ni(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:$o(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(NC.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mS),c.material.toneMapped=gt.getTransfer(S.colorSpace)!==Ct,(u!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Xe(new Qr(2,2),new Ys({name:"BackgroundMaterial",uniforms:$o(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(S.colorSpace)!==Ct,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Sc,cS(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,y,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:m,addToRenderList:_,dispose:g}}function UC(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(I,O,G,D,B){let W=!1;const N=h(I,D,G,O);s!==N&&(s=N,c(s.object)),W=d(I,D,G,B),W&&m(I,D,G,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,S(I,O,G,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function h(I,O,G,D){const B=D.wireframe===!0;let W=n[O.id];W===void 0&&(W={},n[O.id]=W);const N=I.isInstancedMesh===!0?I.id:0;let J=W[N];J===void 0&&(J={},W[N]=J);let V=J[G.id];V===void 0&&(V={},J[G.id]=V);let C=V[B];return C===void 0&&(C=f(l()),V[B]=C),C}function f(I){const O=[],G=[],D=[];for(let B=0;B<t;B++)O[B]=0,G[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:D,object:I,attributes:{},index:null}}function d(I,O,G,D){const B=s.attributes,W=O.attributes;let N=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){const Z=B[V];let Te=W[V];if(Te===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Te=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Te=I.instanceColor)),Z===void 0||Z.attribute!==Te||Te&&Z.data!==Te.data)return!0;N++}return s.attributesNum!==N||s.index!==D}function m(I,O,G,D){const B={},W=O.attributes;let N=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){let Z=W[V];Z===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor));const Te={};Te.attribute=Z,Z&&Z.data&&(Te.data=Z.data),B[V]=Te,N++}s.attributes=B,s.attributesNum=N,s.index=D}function _(){const I=s.newAttributes;for(let O=0,G=I.length;O<G;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){const G=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;G[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),B[I]!==O&&(i.vertexAttribDivisor(I,O),B[I]=O)}function v(){const I=s.newAttributes,O=s.enabledAttributes;for(let G=0,D=O.length;G<D;G++)O[G]!==I[G]&&(i.disableVertexAttribArray(G),O[G]=0)}function y(I,O,G,D,B,W,N){N===!0?i.vertexAttribIPointer(I,O,G,B,W):i.vertexAttribPointer(I,O,G,D,B,W)}function S(I,O,G,D){_();const B=D.attributes,W=G.getAttributes(),N=O.defaultAttributeValues;for(const J in W){const V=W[J];if(V.location>=0){let C=B[J];if(C===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const Z=C.normalized,Te=C.itemSize,Ie=e.get(C);if(Ie===void 0)continue;const Q=Ie.buffer,_e=Ie.type,Ce=Ie.bytesPerElement,be=_e===i.INT||_e===i.UNSIGNED_INT||C.gpuType===bp;if(C.isInterleavedBufferAttribute){const me=C.data,Le=me.isInterleavedBuffer===!0?me.stride:me.itemSize,lt=C.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Fe=0;Fe<V.locationSize;Fe++)g(V.location+Fe,me.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)p(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Fe=0;Fe<V.locationSize;Fe++)y(V.location+Fe,Te/V.locationSize,_e,Z,Le*Ce,(lt+Te/V.locationSize*Fe)*Ce,be)}else{if(C.isInstancedBufferAttribute){for(let me=0;me<V.locationSize;me++)g(V.location+me,C.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let me=0;me<V.locationSize;me++)p(V.location+me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let me=0;me<V.locationSize;me++)y(V.location+me,Te/V.locationSize,_e,Z,Te*Ce,Te/V.locationSize*me*Ce,be)}}else if(N!==void 0){const Z=N[J];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(V.location,Z);break;case 3:i.vertexAttrib3fv(V.location,Z);break;case 4:i.vertexAttrib4fv(V.location,Z);break;default:i.vertexAttrib1fv(V.location,Z)}}}}v()}function E(){R();for(const I in n){const O=n[I];for(const G in O){const D=O[G];for(const B in D){const W=D[B];for(const N in W)u(W[N].object),delete W[N];delete D[B]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const G in O){const D=O[G];for(const B in D){const W=D[B];for(const N in W)u(W[N].object),delete W[N];delete D[B]}}delete n[I.id]}function x(I){for(const O in n){const G=n[O];for(const D in G){const B=G[D];if(B[I.id]===void 0)continue;const W=B[I.id];for(const N in W)u(W[N].object),delete W[N];delete B[I.id]}}}function M(I){for(const O in n){const G=n[O],D=I.isInstancedMesh===!0?I.id:0,B=G[D];if(B!==void 0){for(const W in B){const N=B[W];for(const J in N)u(N[J].object),delete N[J];delete B[W]}delete G[D],Object.keys(G).length===0&&delete n[O]}}}function R(){T(),o=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function FC(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BC(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==tr&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==zi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:S,maxSamples:E,samples:b}}function zC(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new zr,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,y=v*4;let S=g.clippingState||null;l.value=S,S=u(m,f,y,d);for(let E=0;E!==y;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,S=d;y!==_;++y,S+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class Xp extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Jv(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ni(5,5,5),s=new Ys({name:"CubemapFromEquirect",uniforms:$o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Io});s.uniforms.tEquirect.value=t;const o=new Xe(r,s),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=ii),new Md(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const n_=256,kC=3,HC=20,gS=256,_S=16,GC=3,VC=new H,WC=new rt;class vl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Md(1,10,null),this._boxMesh=new Xe(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=VC}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(WC));const p=new Md(n,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(n_,U1(e))}_fromTexture(e,t){e.mapping===Wo||e.mapping===ul?this._setSize(e.image.length===0?n_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=i_(e,!1,!1),n=Math.log2(e)-kC;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=i_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wo||e.mapping===ul?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XC(),this._integrationMaterial=qC());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/_S);for(let o=0;o<=n;o++){const a=vl.lodToRoughness(o,n);if(o>n-GC)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(gS*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YC());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function i_(i,e,t){return new Xp(i,{minFilter:qr,generateMipmaps:e,type:cr,colorSpace:du,depthBuffer:t})}function Rl(i,e,t){return new Ys({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Zn,blending:Io,depthTest:!1,depthWrite:!1})}function XC(){return Rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function qC(){return Rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_S}},`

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
	`)}function YC(){return Rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HC}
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
	`)}function r_(){return Rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s_(){return Rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $C(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===uf||d===ff)if(e.has(f)){const m=e.get(f).texture;return a(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const _=new Xp(m.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,m=d===uf||d===ff,_=d===Wo||d===ul;if(m||_){let p=t.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new vl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new vl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,d){return d===uf?f.mapping=Wo:d===ff&&(f.mapping=ul),f}function l(f){let d=0;const m=6;for(let _=0;_<m;_++)f[_]!==void 0&&d++;return d===m}function c(f){const d=f.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(f){const d=f.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:h}}function KC(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&No("WebGLRenderer: "+n+" extension not supported."),r}}}function JC(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],i.ARRAY_BUFFER)}function h(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const v=_!==null?_.array.length:p.array.length/3-1,y=p.count>=65535?Yv:qv,S=new y(Math.ceil(v/3)*6,1),E=S.array;if(_!==null){const x=_.array;g=_.version;for(let M=0,R=0;M<v;M+=3){const T=x[M+0],I=x[M+1],O=x[M+2];E[R++]=T,E[R++]=I,E[R++]=I,E[R++]=O,E[R++]=O,E[R++]=T}}else{g=p.version;for(let x=0,M=0;x<v;x+=3){const R=x+0,T=x+1,I=x+2;E[M++]=R,E[M++]=T,E[M++]=T,E[M++]=I,E[M++]=I,E[M++]=R}}S.version=g;const b=s.get(m);b&&e.remove(b),s.set(m,S)}function f(m){const _=s.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&h(m)}else h(m);return s.get(m)}function d(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function ZC(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,d);let _=0;for(let p=0;p<d;p++)_+=f[p];t.update(_,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function QC(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jC(i,e,t){const n=new WeakMap,r=new Wt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let T=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",T)};var d=T;f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let E=a.attributes.position.count*S,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*b*4*h),M=new Wv(x,E,b,h);M.type=zi,M.needsUpdate=!0;const R=S*4;for(let I=0;I<h;I++){const O=g[I],G=v[I],D=y[I],B=E*b*4*I;for(let W=0;W<O.count;W++){const N=W*R;m===!0&&(r.fromBufferAttribute(O,W),x[B+N+0]=r.x,x[B+N+1]=r.y,x[B+N+2]=r.z,x[B+N+3]=0),_===!0&&(r.fromBufferAttribute(G,W),x[B+N+4]=r.x,x[B+N+5]=r.y,x[B+N+6]=r.z,x[B+N+7]=0),p===!0&&(r.fromBufferAttribute(D,W),x[B+N+8]=r.x,x[B+N+9]=r.y,x[B+N+10]=r.z,x[B+N+11]=D.itemSize===4?r.w:1)}}f={count:h,texture:M,size:new Ne(E,b)},n.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function eP(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const tP={[Av]:"LINEAR_TONE_MAPPING",[Rv]:"REINHARD_TONE_MAPPING",[Cv]:"CINEON_TONE_MAPPING",[Tl]:"ACES_FILMIC_TONE_MAPPING",[Lv]:"AGX_TONE_MAPPING",[Dv]:"NEUTRAL_TONE_MAPPING",[Pv]:"CUSTOM_TONE_MAPPING"};function nP(i,e,t,n,r,s){const o=new rr(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Qn;u.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Yt([0,2,0,0,2,0],2));const h=new VT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xe(u,h),d=new hS(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,v=null,y=[],S=!1;this.setSize=function(E,b){o.setSize(E,b),a!==null&&a.setSize(E,b),l!==null&&l.setSize(E,b);for(let x=0;x<y.length;x++){const M=y[x];M.setSize&&M.setSize(E,b)}},this.setEffects=function(E){y=E,S=y.length>0&&y[0].isRenderPass===!0;const b=o.width,x=o.height;y.length>0&&a===null&&(a=new rr(b,x,{type:cr,depthBuffer:!1,stencilBuffer:!1}),l=new rr(b,x,{type:cr,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&y.some(R=>R.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new qo(b,x),s===!0&&(c.format=Yr,c.type=Xo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let R=0;R<y.length;R++){const T=y[R];T.setSize&&T.setSize(b,x),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(E,b){if(p||E.toneMapping===wr&&y.length===0)return!1;if(v=b,b!==null){const x=b.width,M=b.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=wr,!0},this.hasRenderPass=function(){return S},this.end=function(E,b){E.toneMapping=g,p=!0;let x=o,M=a;for(let R=0;R<y.length;R++){const T=y[R];T.enabled!==!1&&(T.render(E,M,x,b),T.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,h.defines={},gt.getTransfer(m)===Ct&&(h.defines.SRGB_TRANSFER="");const R=tP[_];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const xS=new Rn,vS=new qo(1,1),SS=new Qv(1),yS=new Wv,MS=new W1,ES=new Jv,o_=[],a_=[],l_=new Float32Array(16),c_=new Float32Array(9),u_=new Float32Array(4);function oa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=o_[r];if(s===void 0&&(s=new Float32Array(r),o_[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fu(i,e){let t=a_[e];t===void 0&&(t=new Int32Array(e),a_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function sP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function oP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function aP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;u_.set(n),i.uniformMatrix2fv(this.addr,!1,u_),gn(t,n)}}function lP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;c_.set(n),i.uniformMatrix3fv(this.addr,!1,c_),gn(t,n)}}function cP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;l_.set(n),i.uniformMatrix4fv(this.addr,!1,l_),gn(t,n)}}function uP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function hP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function dP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function pP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function gP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function _P(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function Bu(i){return i.version===0&&(i.compareFunction=Gv,i.needsUpdate=!0),i}function xP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Bu(vS):s=xS,t.setTexture2D(e||s,r)}function vP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||MS,r)}function SP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Bu(SS):s=ES,t.setTextureCube(e||s,r)}function yP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yS,r)}function MP(i){switch(i){case 5126:return iP;case 35664:return rP;case 35665:return sP;case 35666:return oP;case 35674:return aP;case 35675:return lP;case 35676:return cP;case 5124:case 35670:return uP;case 35667:case 35671:return fP;case 35668:case 35672:return hP;case 35669:case 35673:return dP;case 5125:return pP;case 36294:return mP;case 36295:return gP;case 36296:return _P;case 35678:case 36198:case 36298:case 36306:case 35682:return xP;case 35679:case 36299:case 36307:return vP;case 35680:case 36300:case 36308:case 36293:return SP;case 36289:case 36303:case 36311:case 36292:return yP}}function EP(i,e){i.uniform1fv(this.addr,e)}function bP(i,e){const t=oa(e,this.size,2);i.uniform2fv(this.addr,t)}function wP(i,e){const t=oa(e,this.size,3);i.uniform3fv(this.addr,t)}function TP(i,e){const t=oa(e,this.size,4);i.uniform4fv(this.addr,t)}function AP(i,e){const t=oa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RP(i,e){const t=oa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function CP(i,e){const t=oa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function PP(i,e){i.uniform1iv(this.addr,e)}function LP(i,e){i.uniform2iv(this.addr,e)}function DP(i,e){i.uniform3iv(this.addr,e)}function IP(i,e){i.uniform4iv(this.addr,e)}function NP(i,e){i.uniform1uiv(this.addr,e)}function OP(i,e){i.uniform2uiv(this.addr,e)}function UP(i,e){i.uniform3uiv(this.addr,e)}function FP(i,e){i.uniform4uiv(this.addr,e)}function BP(i,e,t){const n=this.cache,r=e.length,s=Fu(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Bu(vS):o=xS;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zP(i,e,t){const n=this.cache,r=e.length,s=Fu(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||MS,s[o])}function kP(i,e,t){const n=this.cache,r=e.length,s=Fu(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Bu(SS):o=ES;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function HP(i,e,t){const n=this.cache,r=e.length,s=Fu(t,r);mn(n,s)||(i.uniform1iv(this.addr,s),gn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yS,s[o])}function GP(i){switch(i){case 5126:return EP;case 35664:return bP;case 35665:return wP;case 35666:return TP;case 35674:return AP;case 35675:return RP;case 35676:return CP;case 5124:case 35670:return PP;case 35667:case 35671:return LP;case 35668:case 35672:return DP;case 35669:case 35673:return IP;case 5125:return NP;case 36294:return OP;case 36295:return UP;case 36296:return FP;case 35678:case 36198:case 36298:case 36306:case 35682:return BP;case 35679:case 36299:case 36307:return zP;case 35680:case 36300:case 36308:case 36293:return kP;case 36289:case 36303:case 36311:case 36292:return HP}}class VP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=MP(t.type)}}class WP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GP(t.type)}}class XP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function f_(i,e){i.seq.push(e),i.map[e.id]=e}function qP(i,e,t){const n=i.name,r=n.length;for(Hf.lastIndex=0;;){const s=Hf.exec(n),o=Hf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){f_(t,c===void 0?new VP(a,i,e):new WP(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new XP(a),f_(t,h)),t=h}}}class Vc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qP(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function h_(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const YP=37297;let $P=0;function KP(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const d_=new at;function JP(i){gt._getMatrix(d_,gt.workingColorSpace,i);const e=`mat3( ${d_.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case pu:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function p_(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+KP(i.getShaderSource(e),a)}else return s}function ZP(i,e){const t=JP(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const QP={[Av]:"Linear",[Rv]:"Reinhard",[Cv]:"Cineon",[Tl]:"ACESFilmic",[Lv]:"AgX",[Dv]:"Neutral",[Pv]:"Custom"};function jP(i,e){const t=QP[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yc=new H;function e2(){gt.getLuminanceCoefficients(yc);const i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function n2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function La(i){return i!==""}function m_(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function g_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bd(i){return i.replace(r2,s2)}function s2(i,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bd(t)}const o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(i){return i.replace(o2,a2)}function a2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function x_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const l2={[Uc]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function c2(i){return l2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u2={[ul]:"ENVMAP_MODE_REFRACTION"};function f2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h2={[Ep]:"ENVMAP_BLENDING_MULTIPLY",[v1]:"ENVMAP_BLENDING_MIX",[S1]:"ENVMAP_BLENDING_ADD"};function d2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h2[i.combine]||"ENVMAP_BLENDING_NONE"}function p2(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=c2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=f2(t),h=d2(t),f=t2(t),d=n2(s),m=r.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(La).join(`
`),p.length>0&&(p+=`
`)):(_=[x_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[x_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?ft.tonemapping_pars_fragment:"",t.toneMapping!==wr?jP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,ZP("linearToOutputTexel",t.outputColorSpace),e2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),o=bd(o),o=m_(o,t),o=g_(o,t),a=bd(a),a=m_(a,t),a=g_(a,t),o=__(o),a=__(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=g+_+o,y=g+p+a,S=h_(r,r.VERTEX_SHADER,v),E=h_(r,r.FRAGMENT_SHADER,y);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function b(T){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",O=r.getShaderInfoLog(S)||"",G=r.getShaderInfoLog(E)||"",D=I.trim(),B=O.trim(),W=G.trim();let N=!0,J=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const V=p_(r,S,"vertex"),C=p_(r,E,"fragment");vt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+V+`
`+C)}else D!==""?nt("WebGLProgram: Program Info Log:",D):(B===""||W==="")&&(J=!1);J&&(T.diagnostics={runnable:N,programLog:D,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:p}})}r.deleteShader(S),r.deleteShader(E),x=new Vc(r,m),M=i2(r,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,YP)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$P++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let m2=0;class g2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _2(e),t.set(e,n)),n}}class _2{constructor(e){this.id=m2++,this.code=e,this.usedTimes=0}}function x2(i){return i===Xs||i===uu||i===fu}function v2(i,e,t,n,r,s){const o=new Ip,a=new g2,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,R,T,I,O){const G=T.fog,D=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||B,W),J=f[x.type];let V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));const C=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=C!==void 0?C.length:0;let Te=0;D.morphAttributes.position!==void 0&&(Te=1),D.morphAttributes.normal!==void 0&&(Te=2),D.morphAttributes.color!==void 0&&(Te=3);let Ie,Q,_e,Ce;if(J){const ae=Zi[J];Ie=ae.vertexShader,Q=ae.fragmentShader}else{Ie=x.vertexShader,Q=x.fragmentShader;const ae=a.getVertexShaderStage(x),Oe=a.getFragmentShaderStage(x);a.update(x,ae,Oe),_e=ae.id,Ce=Oe.id}const be=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Le=I.isInstancedMesh===!0,lt=I.isBatchedMesh===!0,Fe=!!x.map,Ve=!!x.matcap,De=!!N,ne=De&&N.isPMREMTexture===!0,Se=!!x.aoMap,de=!!x.lightMap,k=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Be=!!x.displacementMap,Pe=!!x.emissiveMap,He=!!x.metalnessMap,Je=!!x.roughnessMap,Qe=x.anisotropy>0,F=x.clearcoat>0,et=x.diffuseRoughness>0,$e=x.dispersion>0,qe=x.retroreflectivity>0,Ae=x.iridescence>0,it=x.sheen>0,ke=x.transmission>0,Ke=Qe&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,w=F&&!!x.clearcoatNormalMap,q=F&&!!x.clearcoatRoughnessMap,pe=et&&!!x.diffuseRoughnessMap,le=Ae&&!!x.iridescenceMap,Me=Ae&&!!x.iridescenceThicknessMap,Ee=it&&!!x.sheenColorMap,Y=it&&!!x.sheenRoughnessMap,re=!!x.specularMap,ye=!!x.specularColorMap,L=!!x.specularIntensityMap,$=ke&&!!x.transmissionMap,U=ke&&!!x.thicknessMap,te=!!x.gradientMap,ie=!!x.alphaMap,xe=x.alphaTest>0,he=!!x.alphaHash,ve=!!x.extensions;let ue=wr;x.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ue=i.toneMapping);const se=ne?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Re={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:Q,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:lt,batchingColor:lt&&I._colorsTexture!==null,instancing:Le,instancingColor:Le&&I.instanceColor!==null,instancingMorph:Le&&I.morphTexture!==null,outputColorSpace:be===null?i.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Fe,matcap:Ve,envMap:De,envMapMode:De&&N.mapping,envMapPMREM:ne,envMapMaxLod:ne?se.length-1:null,envMapSize:ne?se[0].width:null,aoMap:Se,lightMap:de,bumpMap:k,normalMap:ge,displacementMap:Be,emissiveMap:Pe,normalMapObjectSpace:ge&&x.normalMapType===E1,normalMapTangentSpace:ge&&x.normalMapType===hu,packedNormalMap:ge&&x.normalMapType===hu&&x2(x.normalMap.format),metalnessMap:He,roughnessMap:Je,anisotropy:Qe,anisotropyMap:Ke,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:et,diffuseRoughnessMap:pe,dispersion:$e,retroreflection:qe,iridescence:Ae,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:it,sheenColorMap:Ee,sheenRoughnessMap:Y,specularMap:re,specularColorMap:ye,specularIntensityMap:L,transmission:ke,transmissionMap:$,thicknessMap:U,gradientMap:te,opaque:x.transparent===!1&&x.blending===Xa&&x.alphaToCoverage===!1,alphaMap:ie,alphaTest:xe,alphaHash:he,combine:x.combine,mapUv:Fe&&d(x.map.channel),aoMapUv:Se&&d(x.aoMap.channel),lightMapUv:de&&d(x.lightMap.channel),bumpMapUv:k&&d(x.bumpMap.channel),normalMapUv:ge&&d(x.normalMap.channel),displacementMapUv:Be&&d(x.displacementMap.channel),emissiveMapUv:Pe&&d(x.emissiveMap.channel),metalnessMapUv:He&&d(x.metalnessMap.channel),roughnessMapUv:Je&&d(x.roughnessMap.channel),anisotropyMapUv:Ke&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(x.sheenRoughnessMap.channel),specularMapUv:re&&d(x.specularMap.channel),specularColorMapUv:ye&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:U&&d(x.thicknessMap.channel),alphaMapUv:ie&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||Qe),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Fe||ie),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(ae=>ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Fe&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===Ct,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===Ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ci,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ve&&x.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)M.push(R),M.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){const M=f[x.type];let R;if(M){const T=Zi[M];R=kT.clone(T.uniforms)}else R=x.uniforms;return R}function y(x,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new p2(i,M,x,r),c.push(R),u.set(M,R)),R}function S(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:b}}function S2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function v_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function S_(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,_,p,g){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:g},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=p,v.group=g),e++,v}function l(f,d,m,_,p,g,v){v.reversedDepth===!0&&(p=-p);const y=a(f,d,m,_,p,g);m.transmission>0?n.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(f,d,m,_,p,g){const v=a(f,d,m,_,p,g);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,d){t.length>1&&t.sort(f||y2),n.length>1&&n.sort(d||v_),r.length>1&&r.sort(d||v_)}function h(){for(let f=e,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function M2(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new S_,i.set(n,[o])):r>=s.length?(o=new S_,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function E2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new rt};break;case"SpotLight":t={position:new H,direction:new H,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function b2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let w2=0;function T2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A2(i){const e=new E2,t=b2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const r=new H,s=new Pt,o=new Pt;function a(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,m=0,_=0,p=0,g=0,v=0,y=0,S=0,E=0,b=0,x=0,M=0,R=0,T=0;c.sort(T2);for(let O=0,G=c.length;O<G;O++){const D=c[O],B=D.color,W=D.intensity,N=D.distance;let J=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Xs?J=D.shadow.map.texture:J=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*W,h+=B.g*W,f+=B.b*W;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],W);T++}else if(D.isSunLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,Z=t.get(D);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=J;const Te=C.getViewportCount();for(let Ie=0;Ie<Te;Ie++)n.sunShadowMatrix[_+Ie]=C.getMatrix(Ie),n.sunShadowCascade[_+Ie]=C._cascadeData[Ie];_+=Te,m++}n.sun[d]=V,d++}else if(D.isDirectionalLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,Z=t.get(D);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=V,p++}else if(D.isSpotLight){const V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(B).multiplyScalar(W),V.distance=N,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[v]=V;const C=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,C.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[v]=C.matrix,D.castShadow){const Z=t.get(D);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,n.spotShadow[v]=Z,n.spotShadowMap[v]=J,x++}v++}else if(D.isRectAreaLight){const V=e.get(D);V.color.copy(B).multiplyScalar(W),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=V,y++}else if(D.isPointLight){const V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const C=D.shadow,Z=t.get(D);Z.shadowIntensity=C.intensity,Z.shadowBias=C.bias,Z.shadowNormalBias=C.normalBias,Z.shadowRadius=C.radius,Z.shadowMapSize=C.mapSize,Z.shadowCameraNear=C.camera.near,Z.shadowCameraFar=C.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=V,g++}else if(D.isHemisphereLight){const V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(W),V.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[S]=V,S++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==b||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-R,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,I.sunLength=d,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=b,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=T,n.version=w2++)}function l(c,u){let h=0,f=0,d=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){const S=c[v];if(S.isSunLight){const E=n.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),h++}else if(S.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function y_(i){const e=new A2(i),t=[],n=[],r=[];function s(h){u.camera=h,t.length=0,n.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R2(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new y_(i),e.set(r,[a])):s>=o.length?(a=new y_(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const C2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P2=`uniform sampler2D shadow_pass;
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
}`,L2=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],D2=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],M_=new Pt,Sa=new H,Gf=new H;function I2(i,e,t){let n=new ml;const r=new Ne,s=new Ne,o=new Wt,a=new XT,l=new qT,c={},u=t.maxTextureSize,h={[Ws]:Zn,[Zn]:Ws,[Ci]:Ci},f=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:C2,fragmentShader:P2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Qn;m.setAttribute("position",new sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let g=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===e1&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Uc);const R=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Io),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=g!==this.type;G&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=b.length;D<B;D++){const W=b[D],N=W.shadow;if(N===void 0){nt("WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const J=N.getFrameExtents();r.multiply(J),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,N.mapSize.y=s.y));const V=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=V,N.map===null||G===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ca){if(W.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new rr(r.x,r.y,{format:Xs,type:cr,minFilter:ii,magFilter:ii,generateMipmaps:!1}),N.map.texture.name=W.name+".shadowMap",N.map.depthTexture=new qo(r.x,r.y,zi),N.map.depthTexture.name=W.name+".shadowMapDepth",N.map.depthTexture.format=os,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tn,N.map.depthTexture.magFilter=Tn}else W.isPointLight?(N.map=new Xp(r.x),N.map.depthTexture=new Qv(r.x,lr)):(N.map=new rr(r.x,r.y),N.map.depthTexture=new qo(r.x,r.y,lr)),N.map.depthTexture.name=W.name+".shadowMap",N.map.depthTexture.format=os,this.type===Uc?(N.map.depthTexture.compareFunction=V?Hv:kv,N.map.depthTexture.minFilter=ii,N.map.depthTexture.magFilter=ii):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tn,N.map.depthTexture.magFilter=Tn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const C=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();W.isPointLight!==!0&&N.updateMatrices(W,M);const Z=N.camera.layers.mask&4294967294?N.camera.layers:M.layers;for(let Te=0;Te<C;Te++){const Ie=N.getCamera(Te);if(W.isPointLight){const Q=N.camera,_e=N.matrix,Ce=W.distance||Q.far;Ce!==Q.far&&(Q.far=Ce,Q.updateProjectionMatrix()),Sa.setFromMatrixPosition(W.matrixWorld),Q.position.copy(Sa),Gf.copy(Q.position),Gf.add(L2[Te]),Q.up.copy(D2[Te]),Q.lookAt(Gf),Q.updateMatrixWorld(),_e.makeTranslation(-Sa.x,-Sa.y,-Sa.z),M_.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N._frustum.setFromProjectionMatrix(M_,Q.coordinateSystem,Q.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(N.map),i.clear());const Q=N.getViewport(Te);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),O.viewport(o)}n=N.getFrustum(Te),S(x,M,Ie,W,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Ca&&v(N,M),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,T,I)};function v(b,x){const M=e.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new rr(r.x,r.y,{format:Xs,type:cr}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,d,_,null)}function y(b,x,M,R){let T=null;const I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=M.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const O=T.uuid,G=x.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let B=D[G];B===void 0&&(B=T.clone(),D[G]=B,x.addEventListener("dispose",E)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,R===Ca?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const O=i.properties.get(T);O.light=M}return T}function S(b,x,M,R,T,I){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ca)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);const D=e.update(b),B=b.material;if(Array.isArray(B)){const W=D.groups;for(let N=0,J=W.length;N<J;N++){const V=W[N],C=B[V.materialIndex];if(C&&C.visible){const Z=y(b,C,R,I);b.onBeforeShadow(i,b,x,M,D,Z,V),i.renderBufferDirect(M,null,D,Z,b,V),b.onAfterShadow(i,b,x,M,D,Z,V)}}}else if(B.visible){const W=y(b,B,R,I);b.onBeforeShadow(i,b,x,M,D,W,null),i.renderBufferDirect(M,null,D,W,b,null),b.onAfterShadow(i,b,x,M,D,W,null)}}const G=b.children;for(let D=0,B=G.length;D<B;D++)S(G[D],x,M,R,T,I)}function E(b){b.target.removeEventListener("dispose",E);for(const M in c){const R=c[M],T=b.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function N2(i,e){function t(){let L=!1;const $=new Wt;let U=null;const te=new Wt(0,0,0,0);return{setMask:function(ie){U!==ie&&!L&&(i.colorMask(ie,ie,ie,ie),U=ie)},setLocked:function(ie){L=ie},setClear:function(ie,xe,he,ve,ue){ue===!0&&(ie*=ve,xe*=ve,he*=ve),$.set(ie,xe,he,ve),te.equals($)===!1&&(i.clearColor(ie,xe,he,ve),te.copy($))},reset:function(){L=!1,U=null,te.set(-1,0,0,0)}}}function n(){let L=!1,$=!1,U=null,te=null,ie=null;return{setReversed:function(xe){if($!==xe){const he=e.get("EXT_clip_control");xe?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),$=xe;const ve=ie;ie=null,this.setClear(ve)}},getReversed:function(){return $},setTest:function(xe){xe?me(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(xe){U!==xe&&!L&&(i.depthMask(xe),U=xe)},setFunc:function(xe){if($&&(xe=N1[xe]),te!==xe){switch(xe){case Nh:i.depthFunc(i.NEVER);break;case Oh:i.depthFunc(i.ALWAYS);break;case Uh:i.depthFunc(i.LESS);break;case cl:i.depthFunc(i.LEQUAL);break;case Fh:i.depthFunc(i.EQUAL);break;case Bh:i.depthFunc(i.GEQUAL);break;case zh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=xe}},setLocked:function(xe){L=xe},setClear:function(xe){ie!==xe&&(ie=xe,$&&(xe=1-xe),i.clearDepth(xe))},reset:function(){L=!1,U=null,te=null,ie=null,$=!1}}}function r(){let L=!1,$=null,U=null,te=null,ie=null,xe=null,he=null,ve=null,ue=null;return{setTest:function(se){L||(se?me(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(se){$!==se&&!L&&(i.stencilMask(se),$=se)},setFunc:function(se,Re,ae){(U!==se||te!==Re||ie!==ae)&&(i.stencilFunc(se,Re,ae),U=se,te=Re,ie=ae)},setOp:function(se,Re,ae){(xe!==se||he!==Re||ve!==ae)&&(i.stencilOp(se,Re,ae),xe=se,he=Re,ve=ae)},setLocked:function(se){L=se},setClear:function(se){ue!==se&&(i.clearStencil(se),ue=se)},reset:function(){L=!1,$=null,U=null,te=null,ie=null,xe=null,he=null,ve=null,ue=null}}}const s=new t,o=new n,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,S=null,E=null,b=null,x=null,M=new rt(0,0,0),R=0,T=!1,I=null,O=null,G=null,D=null,B=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,J=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),N=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),N=J>=2);let C=null,Z={};const Te=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Q=new Wt().fromArray(Te),_e=new Wt().fromArray(Ie);function Ce(L,$,U,te){const ie=new Uint8Array(4),xe=i.createTexture();i.bindTexture(L,xe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<U;he++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D($+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return xe}const be={};be[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(cl),k(!1),ge(dg),me(i.CULL_FACE),Se(Io);function me(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Le(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function lt(L,$){return f[L]!==$?(i.bindFramebuffer(L,$),f[L]=$,L===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),L===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Fe(L,$){let U=m,te=!1;if(L){U=d.get($),U===void 0&&(U=[],d.set($,U));const ie=L.textures;if(U.length!==ie.length||U[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,he=ie.length;xe<he;xe++)U[xe]=i.COLOR_ATTACHMENT0+xe;U.length=ie.length,te=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,te=!0);te&&i.drawBuffers(U)}function Ve(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const De={[yo]:i.FUNC_ADD,[n1]:i.FUNC_SUBTRACT,[i1]:i.FUNC_REVERSE_SUBTRACT};De[r1]=i.MIN,De[s1]=i.MAX;const ne={[o1]:i.ZERO,[a1]:i.ONE,[l1]:i.SRC_COLOR,[wv]:i.SRC_ALPHA,[p1]:i.SRC_ALPHA_SATURATE,[h1]:i.DST_COLOR,[u1]:i.DST_ALPHA,[c1]:i.ONE_MINUS_SRC_COLOR,[Tv]:i.ONE_MINUS_SRC_ALPHA,[d1]:i.ONE_MINUS_DST_COLOR,[f1]:i.ONE_MINUS_DST_ALPHA,[m1]:i.CONSTANT_COLOR,[g1]:i.ONE_MINUS_CONSTANT_COLOR,[_1]:i.CONSTANT_ALPHA,[x1]:i.ONE_MINUS_CONSTANT_ALPHA};function Se(L,$,U,te,ie,xe,he,ve,ue,se){if(L===Io){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),L!==t1){if(L!==g||se!==T){if((v!==yo||E!==yo)&&(i.blendEquation(i.FUNC_ADD),v=yo,E=yo),se)switch(L){case Xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case pg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mg:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:vt("WebGLState: Invalid blending: ",L);break}else switch(L){case Xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pg:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mg:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",L);break}y=null,S=null,b=null,x=null,M.set(0,0,0),R=0,g=L,T=se}return}ie=ie||$,xe=xe||U,he=he||te,($!==v||ie!==E)&&(i.blendEquationSeparate(De[$],De[ie]),v=$,E=ie),(U!==y||te!==S||xe!==b||he!==x)&&(i.blendFuncSeparate(ne[U],ne[te],ne[xe],ne[he]),y=U,S=te,b=xe,x=he),(ve.equals(M)===!1||ue!==R)&&(i.blendColor(ve.r,ve.g,ve.b,ue),M.copy(ve),R=ue),g=L,T=!1}function de(L,$){L.side===Ci?Le(i.CULL_FACE):me(i.CULL_FACE);let U=L.side===Zn;$&&(U=!U),k(U),L.blending===Xa&&L.transparent===!1?Se(Io):Se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),s.setMask(L.colorWrite);const te=L.stencilWrite;a.setTest(te),te&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Pe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(L){I!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),I=L)}function ge(L){L!==Qw?(me(i.CULL_FACE),L!==O&&(L===dg?i.cullFace(i.BACK):L===jw?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),O=L}function Be(L){L!==G&&(N&&i.lineWidth(L),G=L)}function Pe(L,$,U){L?(me(i.POLYGON_OFFSET_FILL),(D!==$||B!==U)&&(D=$,B=U,o.getReversed()&&($=-$,U=-U),i.polygonOffset($,U))):Le(i.POLYGON_OFFSET_FILL)}function He(L){L?me(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Je(L){L===void 0&&(L=i.TEXTURE0+W-1),C!==L&&(i.activeTexture(L),C=L)}function Qe(L,$,U){U===void 0&&(C===null?U=i.TEXTURE0+W-1:U=C);let te=Z[U];te===void 0&&(te={type:void 0,texture:void 0},Z[U]=te),(te.type!==L||te.texture!==$)&&(C!==U&&(i.activeTexture(U),C=U),i.bindTexture(L,$||be[L]),te.type=L,te.texture=$)}function F(){const L=Z[C];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function qe(){try{i.texSubImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function Ke(){try{i.texStorage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function P(){try{i.texStorage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function w(){try{i.texImage2D(...arguments)}catch(L){vt("WebGLState:",L)}}function q(){try{i.texImage3D(...arguments)}catch(L){vt("WebGLState:",L)}}function pe(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function le(L,$){h[L]!==$&&(i.pixelStorei(L,$),h[L]=$)}function Me(L){Q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function Ee(L){_e.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),_e.copy(L))}function Y(L,$){let U=c.get($);U===void 0&&(U=new WeakMap,c.set($,U));let te=U.get(L);te===void 0&&(te=i.getUniformBlockIndex($,L.name),i.uniformBlockBinding($,te,te),U.set(L,te))}function re(L,$,U){const ie=c.get($).get(L);l[ie]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,U),l[ie]=U)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},C=null,Z={},f={},l={},d=new WeakMap,m=[],_=null,p=!1,g=null,v=null,y=null,S=null,E=null,b=null,x=null,M=new rt(0,0,0),R=0,T=!1,I=null,O=null,G=null,D=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Le,bindFramebuffer:lt,drawBuffers:Fe,useProgram:Ve,setBlending:Se,setMaterial:de,setFlipSided:k,setCullFace:ge,setLineWidth:Be,setPolygonOffset:Pe,setScissorTest:He,activeTexture:Je,bindTexture:Qe,unbindTexture:F,compressedTexImage2D:et,compressedTexImage3D:$e,texImage2D:w,texImage3D:q,pixelStorei:le,getParameter:pe,updateUBOMapping:Y,uniformBlockBinding:re,texStorage2D:Ke,texStorage3D:P,texSubImage2D:qe,texSubImage3D:Ae,compressedTexSubImage2D:it,compressedTexSubImage3D:ke,scissor:Me,viewport:Ee,reset:ye}}function O2(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,h=new Set;let f;const d=new WeakMap,m=new Set,_=new FinalizationRegistry(P=>m.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return p?new OffscreenCanvas(P,w):pl("canvas")}function v(P,w,q){let pe=1;const le=Ke(P);if((le.width>q||le.height>q)&&(pe=q/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Me=Math.floor(pe*le.width),Ee=Math.floor(pe*le.height);f===void 0&&(f=g(Me,Ee));const Y=w?g(Me,Ee):f;return Y.width=Me,Y.height=Ee,Y.getContext("2d").drawImage(P,0,0,Me,Ee),nt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+Ee+")."),Y}else return"data"in P&&nt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),P;return P}function y(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,q,pe,le,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ee;pe&&(Ee=e.get("EXT_texture_norm16"),Ee||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===i.RED&&(q===i.FLOAT&&(Y=i.R32F),q===i.HALF_FLOAT&&(Y=i.R16F),q===i.UNSIGNED_BYTE&&(Y=i.R8),q===i.UNSIGNED_SHORT&&Ee&&(Y=Ee.R16_EXT),q===i.SHORT&&Ee&&(Y=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.R8UI),q===i.UNSIGNED_SHORT&&(Y=i.R16UI),q===i.UNSIGNED_INT&&(Y=i.R32UI),q===i.BYTE&&(Y=i.R8I),q===i.SHORT&&(Y=i.R16I),q===i.INT&&(Y=i.R32I)),w===i.RG&&(q===i.FLOAT&&(Y=i.RG32F),q===i.HALF_FLOAT&&(Y=i.RG16F),q===i.UNSIGNED_BYTE&&(Y=i.RG8),q===i.UNSIGNED_SHORT&&Ee&&(Y=Ee.RG16_EXT),q===i.SHORT&&Ee&&(Y=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RG8UI),q===i.UNSIGNED_SHORT&&(Y=i.RG16UI),q===i.UNSIGNED_INT&&(Y=i.RG32UI),q===i.BYTE&&(Y=i.RG8I),q===i.SHORT&&(Y=i.RG16I),q===i.INT&&(Y=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),q===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),q===i.UNSIGNED_INT&&(Y=i.RGB32UI),q===i.BYTE&&(Y=i.RGB8I),q===i.SHORT&&(Y=i.RGB16I),q===i.INT&&(Y=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),q===i.UNSIGNED_INT&&(Y=i.RGBA32UI),q===i.BYTE&&(Y=i.RGBA8I),q===i.SHORT&&(Y=i.RGBA16I),q===i.INT&&(Y=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&Ee&&(Y=Ee.RGB16_EXT),q===i.SHORT&&Ee&&(Y=Ee.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),w===i.RGBA){const re=Me?pu:gt.getTransfer(le);q===i.FLOAT&&(Y=i.RGBA32F),q===i.HALF_FLOAT&&(Y=i.RGBA16F),q===i.UNSIGNED_BYTE&&(Y=re===Ct?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Ee&&(Y=Ee.RGBA16_EXT),q===i.SHORT&&Ee&&(Y=Ee.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(P,w){let q;return P?w===null||w===lr||w===Xo?q=i.DEPTH24_STENCIL8:w===zi?q=i.DEPTH32F_STENCIL8:w===hl&&(q=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===lr||w===Xo?q=i.DEPTH_COMPONENT24:w===zi?q=i.DEPTH_COMPONENT32F:w===hl&&(q=i.DEPTH_COMPONENT16),q}function M(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==Tn&&P.minFilter!==ii?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){const w=new WeakRef(P);n.get(P).__ref=w,m.add(w),_.register(P,w,w)}function T(P){const w=n.get(P).__ref;w!==void 0&&(m.delete(w),_.unregister(w))}function I(P){G(P.target)}function O(P){D(P.target)}function G(P){P.removeEventListener("dispose",I),T(P),W(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function D(P){P.removeEventListener("dispose",O),T(P),J(P)}function B(){for(const P of m){const w=P.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):G(w))}m.clear(),h.clear()}function W(P){const w=n.get(P);if(w.__webglInit===void 0)return;const q=P.source,pe=d.get(q);if(pe){const le=pe[w.__cacheKey];le.usedTimes--,le.usedTimes===0&&N(P),Object.keys(pe).length===0&&d.delete(q)}n.remove(P)}function N(P){const w=n.get(P);i.deleteTexture(w.__webglTexture);const q=P.source,pe=d.get(q);delete pe[w.__cacheKey],o.memory.textures--}function J(P){const w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();const q=P.depthTexture;if(q&&q.renderTarget===P&&G(q),P.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(w.__webglFramebuffer[le]))for(let Me=0;Me<w.__webglFramebuffer[le].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[le][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[le]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[le])}else{if(Array.isArray(w.__webglFramebuffer))for(let le=0;le<w.__webglFramebuffer.length;le++)i.deleteFramebuffer(w.__webglFramebuffer[le]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let le=0;le<w.__webglColorRenderbuffer.length;le++)w.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[le]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const pe=P.textures;for(let le=0,Me=pe.length;le<Me;le++){const Ee=n.get(pe[le]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(P)}let V=0;function C(){V=0}function Z(){return V}function Te(P){V=P}function Ie(){const P=V;return P>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,P}function Q(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function _e(P,w){const q=n.get(P);if(P.isVideoTexture&&it(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const pe=P.image;if(pe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(q,P,w);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function Ce(P,w){const q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){de(q,P,w);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function be(P,w){const q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){de(q,P,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function me(P,w){const q=n.get(P);if(P.version>0&&q.__version!==P.version){k(q,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}const Le={[fl]:i.REPEAT,[Er]:i.CLAMP_TO_EDGE,[Hh]:i.MIRRORED_REPEAT},lt={[Tn]:i.NEAREST,[y1]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[qr]:i.LINEAR_MIPMAP_LINEAR},Fe={[w1]:i.NEVER,[Gv]:i.ALWAYS,[T1]:i.LESS,[kv]:i.LEQUAL,[A1]:i.EQUAL,[Hv]:i.GEQUAL,[R1]:i.GREATER,[C1]:i.NOTEQUAL};function Ve(P,w){if(w.type===zi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ii||w.magFilter===hf||w.magFilter===Kl||w.magFilter===qr||w.minFilter===ii||w.minFilter===hf||w.minFilter===Kl||w.minFilter===qr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Le[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Le[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Le[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,lt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,lt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Tn||w.minFilter!==Kl&&w.minFilter!==qr||w.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function De(P,w){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),R(w));const pe=w.source;let le=d.get(pe);le===void 0&&(le={},d.set(pe,le));const Me=Q(w);if(Me!==P.__cacheKey){le[Me]===void 0&&(le[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),le[Me].usedTimes++;const Ee=le[P.__cacheKey];Ee!==void 0&&(le[P.__cacheKey].usedTimes--,Ee.usedTimes===0&&N(w)),P.__cacheKey=Me,P.__webglTexture=le[Me].texture}return q}function ne(P,w,q){return Math.floor(Math.floor(P/q)/w)}function Se(P,w,q,pe){const Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,pe,w.data);else{Me.sort((L,$)=>L.start-$.start);let Ee=0;for(let L=1;L<Me.length;L++){const $=Me[Ee],U=Me[L],te=$.start+$.count,ie=ne(U.start,w.width,4),xe=ne($.start,w.width,4);U.start<=te+1&&ie===xe&&ne(U.start+U.count-1,w.width,4)===ie?$.count=Math.max($.count,U.start+U.count-$.start):(++Ee,Me[Ee]=U)}Me.length=Ee+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let L=0,$=Me.length;L<$;L++){const U=Me[L],te=Math.floor(U.start/4),ie=Math.ceil(U.count/4),xe=te%w.width,he=Math.floor(te/w.width),ve=ie,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,he),t.texSubImage2D(i.TEXTURE_2D,0,xe,he,ve,ue,q,pe,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function de(P,w,q){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);const le=De(P,w),Me=w.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+q);const Ee=n.get(Me);if(Me.version!==Ee.__version||le===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ue=gt.getPrimaries(gt.workingColorSpace),se=w.colorSpace===kr?null:gt.getPrimaries(w.colorSpace),Re=w.colorSpace===kr||ue===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let re=v(w.image,!1,r.maxTextureSize);re=ke(w,re);const ye=s.convert(w.format,w.colorSpace),L=s.convert(w.type);let $=b(w.internalFormat,ye,L,w.normalized,w.colorSpace,w.isVideoTexture);Ve(pe,w);let U;const te=w.mipmaps,ie=w.isVideoTexture!==!0,xe=Ee.__version===void 0||le===!0,he=Me.dataReady,ve=M(w,re);if(w.isDepthTexture)$=x(w.format===Yr,w.type),xe&&(ie?t.texStorage2D(i.TEXTURE_2D,1,$,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,$,re.width,re.height,0,ye,L,null));else if(w.isDataTexture)if(te.length>0){ie&&xe&&t.texStorage2D(i.TEXTURE_2D,ve,$,te[0].width,te[0].height);for(let ue=0,se=te.length;ue<se;ue++)U=te[ue],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,U.width,U.height,ye,L,U.data):t.texImage2D(i.TEXTURE_2D,ue,$,U.width,U.height,0,ye,L,U.data);w.generateMipmaps=!1}else ie?(xe&&t.texStorage2D(i.TEXTURE_2D,ve,$,re.width,re.height),he&&Se(w,re,ye,L)):t.texImage2D(i.TEXTURE_2D,0,$,re.width,re.height,0,ye,L,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ie&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,$,te[0].width,te[0].height,re.depth);for(let ue=0,se=te.length;ue<se;ue++)if(U=te[ue],w.format!==tr)if(ye!==null)if(ie){if(he)if(w.layerUpdates.size>0){const Re=t_(U.width,U.height,w.format,w.type);for(const ae of w.layerUpdates){const Oe=U.data.subarray(ae*Re/U.data.BYTES_PER_ELEMENT,(ae+1)*Re/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,ae,U.width,U.height,1,ye,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,U.width,U.height,re.depth,ye,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,$,U.width,U.height,re.depth,0,U.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,U.width,U.height,re.depth,ye,L,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,$,U.width,U.height,re.depth,0,ye,L,U.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ie&&xe&&t.texStorage2D(i.TEXTURE_2D,ve,$,te[0].width,te[0].height);for(let ue=0,se=te.length;ue<se;ue++)U=te[ue],w.format!==tr?ye!==null?ie?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,U.width,U.height,ye,U.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,$,U.width,U.height,0,U.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?he&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,U.width,U.height,ye,L,U.data):t.texImage2D(i.TEXTURE_2D,ue,$,U.width,U.height,0,ye,L,U.data)}else if(w.isDataArrayTexture)if(ie){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,$,re.width,re.height,re.depth),he)if(w.layerUpdates.size>0){const ue=t_(re.width,re.height,w.format,w.type);for(const se of w.layerUpdates){const Re=re.data.subarray(se*ue/re.data.BYTES_PER_ELEMENT,(se+1)*ue/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,re.width,re.height,1,ye,L,Re)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,L,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,re.width,re.height,re.depth,0,ye,L,re.data);else if(w.isData3DTexture)ie?(xe&&t.texStorage3D(i.TEXTURE_3D,ve,$,re.width,re.height,re.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,L,re.data)):t.texImage3D(i.TEXTURE_3D,0,$,re.width,re.height,re.depth,0,ye,L,re.data);else if(w.isFramebufferTexture){if(xe)if(ie)t.texStorage2D(i.TEXTURE_2D,ve,$,re.width,re.height);else{let ue=re.width,se=re.height;for(let Re=0;Re<ve;Re++)t.texImage2D(i.TEXTURE_2D,Re,$,ue,se,0,ye,L,null),ue>>=1,se>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),re.parentNode!==ue){ue.appendChild(re),h.add(w),ue.onpaint=se=>{const Re=se.changedElements;for(const ae of h)Re.includes(ae.image)&&(ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const Re=i.RGBA,ae=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Re,ae,Oe,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(ie&&xe){const ue=Ke(te[0]);t.texStorage2D(i.TEXTURE_2D,ve,$,ue.width,ue.height)}for(let ue=0,se=te.length;ue<se;ue++)U=te[ue],ie?he&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,L,U):t.texImage2D(i.TEXTURE_2D,ue,$,ye,L,U);w.generateMipmaps=!1}else if(ie){if(xe){const ue=Ke(re);t.texStorage2D(i.TEXTURE_2D,ve,$,ue.width,ue.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,L,re)}else t.texImage2D(i.TEXTURE_2D,0,$,ye,L,re);y(w)&&w.mipmapsAutoUpdate===!0&&S(pe),Ee.__version=Me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function k(P,w,q){if(w.image.length!==6)return;const pe=De(P,w),le=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);const Me=n.get(le);if(le.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+q);const Ee=gt.getPrimaries(gt.workingColorSpace),Y=w.colorSpace===kr?null:gt.getPrimaries(w.colorSpace),re=w.colorSpace===kr||Ee===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const ye=w.isCompressedTexture||w.image[0].isCompressedTexture,L=w.image[0]&&w.image[0].isDataTexture,$=[];for(let ae=0;ae<6;ae++)!ye&&!L?$[ae]=v(w.image[ae],!0,r.maxCubemapSize):$[ae]=L?w.image[ae].image:w.image[ae],$[ae]=ke(w,$[ae]);const U=$[0],te=s.convert(w.format,w.colorSpace),ie=s.convert(w.type);let xe=b(w.internalFormat,te,ie,w.normalized,w.colorSpace);const he=w.isVideoTexture!==!0,ve=Me.__version===void 0||pe===!0,ue=le.dataReady;let se=M(w,U);Ve(i.TEXTURE_CUBE_MAP,w);let Re;if(w.isDepthTexture){if(xe=x(w.format===Yr,w.type),ve)if(he)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,U.width,U.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,xe,U.width,U.height,0,te,ie,null)}else if(ye){he&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,xe,U.width,U.height);for(let ae=0;ae<6;ae++){Re=$[ae].mipmaps;for(let Oe=0;Oe<Re.length;Oe++){const st=Re[Oe];w.format!==tr?te!==null?he?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,st.width,st.height,te,st.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,xe,st.width,st.height,0,st.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,st.width,st.height,te,ie,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,xe,st.width,st.height,0,te,ie,st.data)}}}else{if(Re=w.mipmaps,he&&ve){Re.length>0&&se++;const ae=Ke($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,xe,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(L){he?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,$[ae].width,$[ae].height,te,ie,$[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,xe,$[ae].width,$[ae].height,0,te,ie,$[ae].data);for(let Oe=0;Oe<Re.length;Oe++){const je=Re[Oe].image[ae].image;he?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,je.width,je.height,te,ie,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,xe,je.width,je.height,0,te,ie,je.data)}}else{he?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,te,ie,$[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,xe,te,ie,$[ae]);for(let Oe=0;Oe<Re.length;Oe++){const st=Re[Oe];he?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,te,ie,st.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,xe,te,ie,st.image[ae])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Me.__version=le.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ge(P,w,q,pe,le,Me){const Ee=s.convert(q.format,q.colorSpace),Y=s.convert(q.type),re=b(q.internalFormat,Ee,Y,q.normalized,q.colorSpace),ye=n.get(w),L=n.get(q);if(L.__renderTarget=w,!ye.__hasExternalTextures){const $=Math.max(1,w.width>>Me),U=Math.max(1,w.height>>Me);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,re,$,U,w.depth,0,Ee,Y,null):t.texImage2D(le,Me,re,$,U,0,Ee,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,L.__webglTexture,0,qe(w)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,L.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(P,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){const pe=w.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Me=x(w.stencilBuffer,le),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(w),Me,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,P)}else{const pe=w.textures;for(let le=0;le<pe.length;le++){const Me=pe[le],Ee=s.convert(Me.format,Me.colorSpace),Y=s.convert(Me.type),re=b(Me.internalFormat,Ee,Y,Me.normalized,Me.colorSpace);Ae(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(w),re,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(w),re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(P,w,q){const pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(w.depthTexture);le.__renderTarget=w;const Me=pe?w.depthTexture.image[0]:w.depthTexture.image;(!le.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),pe?me(w.depthTexture,0):_e(w.depthTexture,0);const Ee=le.__webglTexture,Y=qe(w),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ye=w.depthTexture.format===Yr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===os)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,Ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,Ee,0);else if(w.depthTexture.format===Yr)Ae(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,Ee,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(P){const w=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const pe=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){const le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),w.__depthDisposeCallback=le}w.__boundDepthTexture=pe}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let pe=0;pe<6;pe++)Pe(w.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Pe(w.__webglFramebuffer[0],P,0):Pe(w.__webglFramebuffer,P,0);else if(q){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),Be(w.__webglDepthbuffer[pe],P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Be(w.__webglDepthbuffer,P,!1);else{const le=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(P,w,q){const pe=n.get(P);w!==void 0&&ge(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&He(P)}function Qe(P){const w=P.texture,q=n.get(P),pe=n.get(w);P.addEventListener("dispose",O),R(P);const le=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,o.memory.textures++),Me){q.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){q.__webglFramebuffer[Y]=[];for(let re=0;re<w.mipmaps.length;re++)q.__webglFramebuffer[Y][re]=i.createFramebuffer()}else q.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)q.__webglFramebuffer[Y]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let Y=0,re=le.length;Y<re;Y++){const ye=n.get(le[Y]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ae(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Y=0;Y<le.length;Y++){const re=le[Y];q.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Y]);const ye=s.convert(re.format,re.colorSpace),L=s.convert(re.type),$=b(re.internalFormat,ye,L,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),U=qe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,$,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,q.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ge(q.__webglFramebuffer[Y][re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,re);else ge(q.__webglFramebuffer[Y],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let Y=0,re=le.length;Y<re;Y++){const ye=le[Y],L=n.get(ye);let $=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&($=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,L.__webglTexture),Ve($,ye),ge(q.__webglFramebuffer,P,ye,i.COLOR_ATTACHMENT0+Y,$,0),y(ye)&&S($)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,pe.__webglTexture),Ve(Y,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)ge(q.__webglFramebuffer[re],P,w,i.COLOR_ATTACHMENT0,Y,re);else ge(q.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,Y,0);y(w)?S(Y):w.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&He(P)}function F(P){const w=P.textures;for(let q=0,pe=w.length;q<pe;q++){const le=w[q];if(y(le)&&le.mipmapsAutoUpdate===!0){const Me=E(P),Ee=n.get(le).__webglTexture;t.bindTexture(Me,Ee),S(Me),t.unbindTexture()}}}const et=[];function $e(P){if(P.samples>0){if(Ae(P)===!1){const w=P.textures,q=P.width,pe=P.height;let le=i.COLOR_BUFFER_BIT;const Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(P),Y=w.length>1;if(Y)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const L=n.get(w[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,q,pe,0,0,q,pe,le,i.NEAREST),l===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&et.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);const L=n.get(w[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function qe(P){return Math.min(r.maxSamples,P.samples)}function Ae(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function it(P){const w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ke(P,w){const q=P.colorSpace,pe=P.format,le=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==du&&q!==kr&&(gt.getTransfer(q)===Ct?(pe!==tr||le!==_i)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",q)),w}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=C,this.getTextureUnits=Z,this.setTextureUnits=Te,this.setTexture2D=_e,this.setTexture2DArray=Ce,this.setTexture3D=be,this.setTextureCube=me,this.rebindTextures=Je,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ae,this.dispose=B}function U2(i,e){function t(n,r=kr){let s;const o=gt.getTransfer(r);if(n===_i)return i.UNSIGNED_BYTE;if(n===wp)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tp)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uv)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fv)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nv)return i.BYTE;if(n===Ov)return i.SHORT;if(n===hl)return i.UNSIGNED_SHORT;if(n===bp)return i.INT;if(n===lr)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===cr)return i.HALF_FLOAT;if(n===Bv)return i.ALPHA;if(n===zv)return i.RGB;if(n===tr)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===Yr)return i.DEPTH_STENCIL;if(n===Ap)return i.RED;if(n===Rp)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===Cp)return i.RG_INTEGER;if(n===Pp)return i.RGBA_INTEGER;if(n===Fc||n===Bc||n===zc||n===kc)if(o===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gh||n===Vh||n===Wh||n===Xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Gh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qh||n===Yh||n===$h||n===Kh||n===Jh||n===uu||n===Zh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qh||n===Yh)return o===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$h)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kh)return s.COMPRESSED_R11_EAC;if(n===Jh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===uu)return s.COMPRESSED_RG11_EAC;if(n===Zh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qh||n===jh||n===ed||n===td||n===nd||n===id||n===rd||n===sd||n===od||n===ad||n===ld||n===cd||n===ud||n===fd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jh)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ed)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===td)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===id)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===od)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ad)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ld)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ud)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fd)return o===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hd||n===dd||n===pd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hd)return o===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===md||n===gd||n===fu||n===_d)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===md)return s.COMPRESSED_RED_RGTC1_EXT;if(n===gd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_d)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const F2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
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

}`;class z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new jv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ys({vertexShader:F2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Qr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k2 extends Js{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",p=new z2,g={},v=t.getContextAttributes();let y=null,S=null;const E=[],b=[],x=new Ne;let M=null,R=null;const T=new $n;T.viewport=new Wt;const I=new $n;I.viewport=new Wt;const O=[T,I],G=new QT;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let _e=E[Q];return _e===void 0&&(_e=new yf,E[Q]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Q){let _e=E[Q];return _e===void 0&&(_e=new yf,E[Q]=_e),_e.getGripSpace()},this.getHand=function(Q){let _e=E[Q];return _e===void 0&&(_e=new yf,E[Q]=_e),_e.getHandSpace()};function W(Q){const _e=b.indexOf(Q.inputSource);if(_e===-1)return;const Ce=E[_e];Ce!==void 0&&(Ce.update(Q.inputSource,Q.frame,c||o),Ce.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",J);for(let Q=0;Q<E.length;Q++){const _e=b[Q];_e!==null&&(b[Q]=null,E[Q].disconnect(_e))}D=null,B=null,p.reset();for(const Q in g)delete g[Q];if(e.setRenderTarget(y),d=null,f=null,h=null,r=null,S=null,Ie.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),R!==null){const Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",N),r.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,be=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?Yr:os,be=v.stencil?Xo:lr);const Le={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Le),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:tr,type:_i,depthTexture:new qo(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new rr(d.framebufferWidth,d.framebufferHeight,{format:tr,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ie.setContext(r),Ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(Q){for(let _e=0;_e<Q.removed.length;_e++){const Ce=Q.removed[_e],be=b.indexOf(Ce);be>=0&&(b[be]=null,E[be].disconnect(Ce))}for(let _e=0;_e<Q.added.length;_e++){const Ce=Q.added[_e];let be=b.indexOf(Ce);if(be===-1){for(let Le=0;Le<E.length;Le++)if(Le>=b.length){b.push(Ce),be=Le;break}else if(b[Le]===null){b[Le]=Ce,be=Le;break}if(be===-1)break}const me=E[be];me&&me.connect(Ce)}}function V(Q,_e){_e===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(_e.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let _e=Q.near,Ce=Q.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),G.near=I.near=T.near=_e,G.far=I.far=T.far=Ce,(D!==G.near||B!==G.far)&&(r.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,B=G.far),G.layers.mask=Q.layers.mask|6,T.layers.mask=G.layers.mask&-5,I.layers.mask=G.layers.mask&-3;const be=Q.parent,me=G.cameras;V(G,be);for(let Le=0;Le<me.length;Le++)V(me[Le],be);G.projectionMatrix.copy(T.projectionMatrix),G.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),C(Q,G,be)};function C(Q,_e,Ce){Ce===null?Q.matrix.copy(_e.matrixWorld):(Q.matrix.copy(Ce.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(_e.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(_e.projectionMatrix),Q.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=xd*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Q){return g[Q]};let Z=null;function Te(Q,_e){if(u=_e.getViewerPose(c||o),m=_e,u!==null){const Ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let be=!1;Ce.length!==G.cameras.length&&(G.cameras.length=0,be=!0);for(let Fe=0;Fe<Ce.length;Fe++){const Ve=Ce[Fe];let De=null;if(d!==null)De=d.getViewport(Ve);else{const Se=h.getViewSubImage(f,Ve);De=Se.viewport,Fe===0&&(e.setRenderTargetTextures(S,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(S))}let ne=O[Fe];ne===void 0&&(ne=new $n,ne.layers.enable(Fe),ne.viewport=new Wt,O[Fe]=ne),ne.matrix.fromArray(Ve.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ve.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(De.x,De.y,De.width,De.height),Fe===0&&(G.matrix.copy(ne.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),be===!0&&G.cameras.push(ne)}const me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Fe=h.getDepthInformation(Ce[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,r.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<Ce.length;Fe++){const Ve=Ce[Fe].camera;if(Ve){let De=g[Ve];De||(De=new jv,g[Ve]=De);const ne=h.getCameraImage(Ve);De.sourceTexture=ne}}}}for(let Ce=0;Ce<E.length;Ce++){const be=b[Ce],me=E[Ce];be!==null&&me!==void 0&&me.update(be,_e,c||o)}Z&&Z(Q,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),m=null}const Ie=new pS;Ie.setAnimationLoop(Te),this.setAnimationLoop=function(Q){Z=Q},this.dispose=function(){}}}const H2=new Pt,bS=new at;bS.set(-1,0,0,0,1,0,0,0,1);function G2(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,cS(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,v,y,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,v,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Zn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Zn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=e.get(g),y=v.envMap,S=v.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bS),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,v,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,v){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const v=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function V2(i,e,t,n){let r={},s={};function o(v,y){const S=y.program;n.uniformBlockBinding(v,S,r[v.id])}function a(v,y){let S=r[v.id];S===void 0&&(m(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(v,E);const b=e.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){const y=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){const y=r[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,x=S.length;b<x;b++){const M=S[b];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)u(M[R],b,R,E);else u(M,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,S,E){if(f(v,y,S,E)===!0){const b=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let R=0;R<x.length;R++){const T=x[R],I=_(T,!0);h(T,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function h(v,y,S){typeof v=="number"||typeof v=="boolean"?y[S]=v:v.isMatrix3?(y[S]=v.elements[0],y[S+1]=v.elements[1],y[S+2]=v.elements[2],y[S+3]=0,y[S+4]=v.elements[3],y[S+5]=v.elements[4],y[S+6]=v.elements[5],y[S+7]=0,y[S+8]=v.elements[6],y[S+9]=v.elements[7],y[S+10]=v.elements[8],y[S+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-S),S):v.toArray(y,S)}function f(v,y,S,E){const b=v.value,x=y+"_"+S;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);const M=E[x];let R=!1;for(let T=0;T<b.length;T++)d(b[T],M,T)===!0&&(R=!0);return R}return d(b,E,x)}function d(v,y,S){if(y[S]===void 0)return typeof v=="number"||typeof v=="boolean"?y[S]=v:ArrayBuffer.isView(v)?y[S]=v.slice():y[S]=v.clone(),!0;{const E=y[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return y[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const y=v.uniforms;let S=0;const E=16;for(let x=0,M=y.length;x<M;x++){const R=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,I=R.length;T<I;T++){const O=R[T],G=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(y[x])||Array.isArray(O.value);let B=S;for(let N=0,J=G.length;N<J;N++){const V=G[N],C=_(V,D),Z=S%E,Te=Z%C.boundary,Ie=Z+Te;S+=Te,Ie!==0&&E-Ie<C.storage&&(S+=E-Ie),N===0&&(B=S),S+=C.storage}const W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((S-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}const b=S%E;return b>0&&(S+=E-b),v.__size=S,v.__cache={},this}function _(v,y){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const y=v.target;y.removeEventListener("dispose",p),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function g(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}const W2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Yi=null;function X2(){return Yi===null&&(Yi=new $v(W2,16,16,Xs,cr),Yi.name="DFG_LUT",Yi.minFilter=ii,Yi.magFilter=ii,Yi.wrapS=Er,Yi.wrapT=Er,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}class zu{constructor(e={}){const{canvas:t=D1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=_i}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=d,p=new Set([Pp,Cp,Rp]),g=new Set([_i,lr,hl,Xo,wp,Tp]),v=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,b=null;const x=[],M=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let I=!1,O=null,G=null,D=null,B=null;this._outputColorSpace=dn;let W=0,N=0,J=null,V=-1,C=null;const Z=new Wt,Te=new Wt;let Ie=null;const Q=new rt(0);let _e=0,Ce=t.width,be=t.height,me=1,Le=null,lt=null;const Fe=new Wt(0,0,Ce,be),Ve=new Wt(0,0,Ce,be);let De=!1;const ne=new ml,Se=new Up;let de=!1,k=!1;const ge=new Pt,Be=new H,Pe=new Wt,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function Qe(){return J===null?me:1}let F=n;function et(A,z){return t.getContext(A,z)}let $e,qe,Ae,it,ke,Ke,P,w,q,pe,le,Me,Ee,Y,re,ye,L,$,U,te,ie,xe,he;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mp}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",ae,!1),F===null){const z="webgl2";if(F=et(z,A),F===null)throw et(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(A){throw t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),vt("WebGLRenderer: "+A.message),A}function ve(){$e=new KC(F),$e.init(),ie=new U2(F,$e),qe=new BC(F,$e,e,ie),Ae=new N2(F,$e),qe.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),G=F.createFramebuffer(),D=F.createFramebuffer(),B=F.createFramebuffer(),it=new QC(F),ke=new S2,Ke=new O2(F,$e,Ae,ke,qe,ie,it),P=new $C(T),w=new eA(F),xe=new UC(F,w),q=new JC(F,w,it,xe),pe=new eP(F,q,w,xe,it),$=new jC(F,qe,Ke),re=new zC(ke),le=new v2(T,P,$e,qe,xe,re),Me=new G2(T,ke),Ee=new M2,Y=new R2($e),L=new OC(T,P,Ae,pe,m,l),ye=new I2(T,pe,qe),he=new V2(F,it,qe,Ae),U=new FC(F,$e,it),te=new ZC(F,$e,it),it.programs=le.programs,T.capabilities=qe,T.extensions=$e,T.properties=ke,T.renderLists=Ee,T.shadowMap=ye,T.state=Ae,T.info=it}_!==_i&&(R=new nP(_,t.width,t.height,a,r,s));const ue=new k2(T,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(Ce,be,!1))},this.getSize=function(A){return A.set(Ce,be)},this.setSize=function(A,z,ee=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,be=z,t.width=Math.floor(A*me),t.height=Math.floor(z*me),ee===!0&&(t.style.width=A+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(Ce*me,be*me).floor()},this.setDrawingBufferSize=function(A,z,ee){Ce=A,be=z,me=ee,t.width=Math.floor(A*ee),t.height=Math.floor(z*ee),this.setViewport(0,0,A,z)},this.setEffects=function(A){if(_===_i){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let z=0;z<A.length;z++)if(A[z].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,z,ee,K){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,z,ee,K),Ae.viewport(Z.copy(Fe).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,z,ee,K){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,z,ee,K),Ae.scissor(Te.copy(Ve).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(A){Ae.setScissorTest(De=A)},this.setOpaqueSort=function(A){Le=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,ee=!0){let K=0;if(A){let j=!1;if(J!==null){const X=J.texture.format;j=p.has(X)}if(j){const X=J.texture.type,oe=g.has(X),fe=L.getClearColor(),we=L.getClearAlpha(),Ue=fe.r,Ze=fe.g,ot=fe.b;oe?(v[0]=Ue,v[1]=Ze,v[2]=ot,v[3]=we,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=Ue,y[1]=Ze,y[2]=ot,y[3]=we,F.clearBufferiv(F.COLOR,0,y))}else K|=F.COLOR_BUFFER_BIT}z&&(K|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&F.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),L.dispose(),Ee.dispose(),Y.dispose(),Ke.dispose(),ke.dispose(),P.dispose(),pe.dispose(),q.dispose(),xe.dispose(),he.dispose(),le.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Tt),ue.removeEventListener("sessionend",St),Zt.stop()};function se(A){A.preventDefault(),xg("WebGLRenderer: Context Lost."),I=!0}function Re(){xg("WebGLRenderer: Context Restored."),I=!1;const A=it.autoReset,z=ye.enabled,ee=ye.autoUpdate,K=ye.needsUpdate,j=ye.type;ve(),it.autoReset=A,ye.enabled=z,ye.autoUpdate=ee,ye.needsUpdate=K,ye.type=j}function ae(A){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Oe(A){const z=A.target;z.removeEventListener("dispose",Oe),st(z)}function st(A){je(A),ke.remove(A)}function je(A){const z=ke.get(A).programs;z!==void 0&&(z.forEach(function(ee){le.releaseProgram(ee)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,ee,K,j,X){z===null&&(z=He);const oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,fe=kn(A,z,ee,K,j);Ae.setMaterial(K,oe);let we=ee.index,Ue=1;if(K.wireframe===!0){if(we=q.getWireframeAttribute(ee),we===void 0)return;Ue=2}const Ze=ee.drawRange,ot=ee.attributes.position;let Ge=Ze.start*Ue,tt=(Ze.start+Ze.count)*Ue;X!==null&&(Ge=Math.max(Ge,X.start*Ue),tt=Math.min(tt,(X.start+X.count)*Ue)),we!==null?(Ge=Math.max(Ge,0),tt=Math.min(tt,we.count)):ot!=null&&(Ge=Math.max(Ge,0),tt=Math.min(tt,ot.count));const Qt=tt-Ge;if(Qt<0||Qt===1/0)return;xe.setup(j,K,fe,ee,we);let Et,bt=U;if(we!==null&&(Et=w.get(we),bt=te,bt.setIndex(Et)),j.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*Qe()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(j.isLine){let Pn=K.linewidth;Pn===void 0&&(Pn=1),Ae.setLineWidth(Pn*Qe()),j.isLineSegments?bt.setMode(F.LINES):j.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else j.isPoints?bt.setMode(F.POINTS):j.isSprite&&bt.setMode(F.TRIANGLES);if(j.isBatchedMesh)if($e.get("WEBGL_multi_draw"))bt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Pn=j._multiDrawStarts,Ye=j._multiDrawCounts,Hn=j._multiDrawCount,yt=we?w.get(we).bytesPerElement:1,fs=ke.get(K).currentProgram.getUniforms();for(let Ln=0;Ln<Hn;Ln++)fs.setValue(F,"_gl_DrawID",Ln),bt.render(Pn[Ln]/yt,Ye[Ln])}else if(j.isInstancedMesh)bt.renderInstances(Ge,Qt,j.count);else if(ee.isInstancedBufferGeometry){const Pn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ye=Math.min(ee.instanceCount,Pn);bt.renderInstances(Ge,Qt,Ye)}else bt.render(Ge,Qt)};function Mt(A,z,ee,K){O!==null&&A.isNodeMaterial&&O.setObject(K,A),de===!0&&re.setState(A,ee,!1),A.transparent===!0&&A.side===Ci&&A.forceSinglePass===!1?(A.side=Zn,A.needsUpdate=!0,Cn(A,z,K),A.side=Ws,A.needsUpdate=!0,Cn(A,z,K),A.side=Ci):Cn(A,z,K)}this.compile=function(A,z,ee=null){ee===null&&(ee=A),O!==null&&O.renderStart(A,z,ee),b=Y.get(ee),b.init(z),M.push(b),ee.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),A!==ee&&A.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),k=this.localClippingEnabled,de=re.init(this.clippingPlanes,k),de===!0&&re.setGlobalState(this.clippingPlanes,z),O!==null&&ye.render(b.state.shadowsArray,ee,z);const K=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const X=j.material;if(X)if(Array.isArray(X))for(let oe=0;oe<X.length;oe++){const fe=X[oe];Mt(fe,ee,z,j),K.add(fe)}else Mt(X,ee,z,j),K.add(X)}),b=M.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(A,z,ee=null){const K=this.compile(A,z,ee);return new Promise(j=>{function X(){if(K.forEach(function(oe){const we=ke.get(oe).currentProgram;(we===void 0||we.isReady())&&K.delete(oe)}),K.size===0){j(A);return}setTimeout(X,10)}$e.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let Ft=null;function Lt(A){Ft&&Ft(A)}function Tt(){Zt.stop()}function St(){Zt.start()}const Zt=new pS;Zt.setAnimationLoop(Lt),typeof self<"u"&&Zt.setContext(self),this.setAnimationLoop=function(A){Ft=A,ue.setAnimationLoop(A),A===null?Zt.stop():Zt.start()},ue.addEventListener("sessionstart",Tt),ue.addEventListener("sessionend",St),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,z);const ee=ue.enabled===!0&&ue.isPresenting===!0,K=R!==null&&(J===null||ee)&&R.begin(T,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(z),z=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,z,J),b=Y.get(A,M.length),b.init(z),b.state.textureUnits=Ke.getTextureUnits(),M.push(b),ge.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Se.setFromArrayCamera(z):ne.setFromProjectionMatrix(ge,ki,z.reversedDepth),k=this.localClippingEnabled,de=re.init(this.clippingPlanes,k),E=Ee.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const oe=T.xr.getDepthSensingMesh();oe!==null&&At(oe,z,-1/0,T.sortObjects)}At(A,z,0,T.sortObjects),E.finish(),O!==null&&O.updateLights(b.state.lightsArray),T.sortObjects===!0&&E.sort(Le,lt),Je=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Je&&L.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&re.beginShadows();const j=b.state.shadowsArray;if(ye.render(j,A,z),de===!0&&re.endShadows(),(K&&R.hasRenderPass())===!1){const oe=E.opaque,fe=E.transmissive;if(b.setupLights(),z.isArrayCamera){const we=z.cameras;if(fe.length>0)for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){const ot=we[Ue];nn(oe,fe,A,ot)}Je&&L.render(A);for(let Ue=0,Ze=we.length;Ue<Ze;Ue++){const ot=we[Ue];un(E,A,ot,ot.viewport)}}else fe.length>0&&nn(oe,fe,A,z),Je&&L.render(A),un(E,A,z)}J!==null&&N===0&&(Ke.updateMultisampleRenderTarget(J),Ke.updateRenderTargetMipmap(J)),K&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,z),xe.resetDefaultState(),V=-1,C=null,M.pop(),M.length>0?(b=M[M.length-1],Ke.setTextureUnits(b.state.textureUnits),de===!0&&re.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,O!==null&&O.renderEnd()};function At(A,z,ee,K){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const oe=z.isArrayCamera?Se:ne;if(!A.frustumCulled||A.intersectsFrustum(oe)){K&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ge);const fe=pe.update(A),we=A.material;we.visible&&E.push(A,fe,we,ee,Pe.z,null,z)}}else if(A.isMesh||A.isLine||A.isPoints){const oe=z.isArrayCamera?Se:ne;if(!A.frustumCulled||A.intersectsFrustum(oe)){const fe=pe.update(A),we=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Pe.copy(fe.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(ge)),Array.isArray(we)){const Ue=fe.groups;for(let Ze=0,ot=Ue.length;Ze<ot;Ze++){const Ge=Ue[Ze],tt=we[Ge.materialIndex];tt&&tt.visible&&E.push(A,fe,tt,ee,Pe.z,Ge,z)}}else we.visible&&E.push(A,fe,we,ee,Pe.z,null,z)}}}const X=A.children;for(let oe=0,fe=X.length;oe<fe;oe++)At(X[oe],z,ee,K)}function un(A,z,ee,K){const{opaque:j,transmissive:X,transparent:oe}=A;b.setupLightsView(ee),de===!0&&re.setGlobalState(T.clippingPlanes,ee),K&&Ae.viewport(Z.copy(K)),j.length>0&&Ot(j,z,ee),X.length>0&&Ot(X,z,ee),oe.length>0&&Ot(oe,z,ee),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function nn(A,z,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){const Ge=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new rr(1,1,{generateMipmaps:!0,type:Ge?cr:_i,minFilter:qr,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const X=b.state.transmissionRenderTarget[K.id],oe=K.viewport||Z;X.setSize(oe.z*T.transmissionResolutionScale,oe.w*T.transmissionResolutionScale);const fe=T.getRenderTarget(),we=T.getActiveCubeFace(),Ue=T.getActiveMipmapLevel();T.setRenderTarget(X),T.getClearColor(Q),_e=T.getClearAlpha(),_e<1&&T.setClearColor(16777215,.5),T.clear(),Je&&L.render(ee);const Ze=T.toneMapping;T.toneMapping=wr;const ot=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),de===!0&&re.setGlobalState(T.clippingPlanes,K),Ot(A,ee,K),Ke.updateMultisampleRenderTarget(X),Ke.updateRenderTargetMipmap(X),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let tt=0,Qt=z.length;tt<Qt;tt++){const Et=z[tt],{object:bt,geometry:Pn,material:Ye,group:Hn}=Et;if(Ye.side===Ci&&bt.layers.test(K.layers)){const yt=Ye.side;Ye.side=Zn,Ye.needsUpdate=!0,Bt(bt,ee,K,Pn,Ye,Hn),Ye.side=yt,Ye.needsUpdate=!0,Ge=!0}}Ge===!0&&(Ke.updateMultisampleRenderTarget(X),Ke.updateRenderTargetMipmap(X))}T.setRenderTarget(fe,we,Ue),T.setClearColor(Q,_e),ot!==void 0&&(K.viewport=ot),T.toneMapping=Ze}function Ot(A,z,ee){const K=z.isScene===!0?z.overrideMaterial:null;for(let j=0,X=A.length;j<X;j++){const oe=A[j],{object:fe,geometry:we,group:Ue}=oe;let Ze=oe.material;Ze.allowOverride===!0&&K!==null&&(Ze=K),fe.layers.test(ee.layers)&&Bt(fe,z,ee,we,Ze,Ue)}}function Bt(A,z,ee,K,j,X){O!==null&&j.isNodeMaterial&&O.setObject(A,j),A.onBeforeRender(T,z,ee,K,j,X),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(T,z,ee,K,A,X),j.transparent===!0&&j.side===Ci&&j.forceSinglePass===!1?(j.side=Zn,j.needsUpdate=!0,T.renderBufferDirect(ee,z,K,j,A,X),j.side=Ws,j.needsUpdate=!0,T.renderBufferDirect(ee,z,K,j,A,X),j.side=Ci):T.renderBufferDirect(ee,z,K,j,A,X),A.onAfterRender(T,z,ee,K,j,X)}function $t(A){let z=0;for(const ee of A)ee.texture!==null&&z++;return z}function Cn(A,z,ee){z.isScene!==!0&&(z=He);const K=ke.get(A),j=b.state.lights,X=b.state.shadowsArray,oe=j.state.version,fe=le.getParameters(A,j.state,X,z,ee,b.state.lightProbeGridArray),we=le.getProgramCacheKey(fe);let Ue=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;const Ze=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=P.get(A.envMap||K.environment,Ze),K.envMapRotation=K.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ue===void 0&&(A.addEventListener("dispose",Oe),Ue=new Map,K.programs=Ue,K.programVariants=new Map);let ot=Ue.get(we);if(ot!==void 0){if(K.currentProgram===ot&&K.lightsStateVersion===oe)return It(A,fe),ot}else fe.uniforms=le.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,ee,fe),A.onBeforeCompile(fe,T),ot=le.acquireProgram(fe,we),Ue.set(we,ot),K.uniforms=fe.uniforms;const Ge=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ge.clippingPlanes=re.uniform),It(A,fe),K.needsLights=us(A),K.lightsStateVersion=oe,K.needsLights&&(Ge.ambientLightColor.value=j.state.ambient,Ge.lightProbe.value=j.state.probe,Ge.sunLights.value=j.state.sun,Ge.sunLightShadows.value=j.state.sunShadow,Ge.directionalLights.value=j.state.directional,Ge.directionalLightShadows.value=j.state.directionalShadow,Ge.spotLights.value=j.state.spot,Ge.spotLightShadows.value=j.state.spotShadow,Ge.rectAreaLights.value=j.state.rectArea,Ge.ltc_1.value=j.state.rectAreaLTC1,Ge.ltc_2.value=j.state.rectAreaLTC2,Ge.pointLights.value=j.state.point,Ge.pointLightShadows.value=j.state.pointShadow,Ge.hemisphereLights.value=j.state.hemi,Ge.sunShadowMatrix.value=j.state.sunShadowMatrix,Ge.sunShadowCascade.value=j.state.sunShadowCascade,Ge.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ge.spotLightMatrix.value=j.state.spotLightMatrix,Ge.spotLightMap.value=j.state.spotLightMap,Ge.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=$t(b.state.lightProbeGridArray),K.currentProgram=ot,K.uniformsList=null,ot}function fr(A,z,ee,K,j){const X=ke.get(A),oe=X.currentProgram.id+","+K+","+j;let fe=X.programVariants.get(oe);return fe===void 0?(fe=Cn(A,z,ee),X.programVariants.set(oe,fe)):(X.currentProgram=fe,X.uniformsList=null,X.outputColorSpace=K,X.toneMapping=j),fe}function Kt(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=Vc.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function It(A,z){const ee=ke.get(A);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function kn(A,z,ee,K,j){z.isScene!==!0&&(z=He),Ke.resetTextureUnits();const X=z.fog,oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,fe=J===null?T.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gt.workingColorSpace,we=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ue=P.get(K.envMap||oe,we),Ze=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ot=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ge=!!ee.morphAttributes.position,tt=!!ee.morphAttributes.normal,Qt=!!ee.morphAttributes.color;let Et=wr;K.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Et=T.toneMapping);const bt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Pn=bt!==void 0?bt.length:0,Ye=ke.get(K),Hn=b.state.lights;if(de===!0&&(k===!0||A!==C)){const zt=A===C&&K.id===V;re.setState(K,A,zt)}let yt=!1,fs=!1;K.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Hn.state.version||j.isBatchedMesh&&Ye.batching===!1||!j.isBatchedMesh&&Ye.batching===!0||j.isBatchedMesh&&Ye.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ye.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ye.instancing===!1||!j.isInstancedMesh&&Ye.instancing===!0||j.isSkinnedMesh&&Ye.skinning===!1||!j.isSkinnedMesh&&Ye.skinning===!0||j.isInstancedMesh&&Ye.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ye.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ye.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ye.instancingMorph===!1&&j.morphTexture!==null||Ye.envMap!==Ue||K.fog===!0&&Ye.fog!==X||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==re.numPlanes||Ye.numIntersection!==re.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==ot||Ye.morphTargets!==Ge||Ye.morphNormals!==tt||Ye.morphColors!==Qt||Ye.morphTargetsCount!==Pn||Ye.numLightProbeGrids!==$t(b.state.lightProbeGridArray)?yt=!0:(Ye.outputColorSpace!==fe||Ye.toneMapping!==Et)&&(fs=!0):(yt=!0,Ye.__version=K.version);let Ln=Ye.currentProgram;(yt===!0||fs===!0)&&(Ln=fs===!0?fr(K,z,j,fe,Et):Cn(K,z,j),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Ln,Ye));let Cl=!1,Lr=!1,hs=!1;const xt=Ln.getUniforms(),En=Ye.uniforms;if(Ae.useProgram(Ln.program)&&(Cl=!0,Lr=!0,hs=!0),K.id!==V&&(V=K.id,Lr=!0),Cl||C!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(F,"projectionMatrix",A.projectionMatrix),xt.setValue(F,"viewMatrix",A.matrixWorldInverse);const _n=xt.map.cameraPosition;_n!==void 0&&_n.setValue(F,Be.setFromMatrixPosition(A.matrixWorld)),qe.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xt.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Lr=!0,hs=!0)}if(Ye.needsLights&&(Hn.state.sunShadowMap.length>0&&xt.setValue(F,"sunShadowMap",Hn.state.sunShadowMap,Ke),Hn.state.directionalShadowMap.length>0&&xt.setValue(F,"directionalShadowMap",Hn.state.directionalShadowMap,Ke),Hn.state.spotShadowMap.length>0&&xt.setValue(F,"spotShadowMap",Hn.state.spotShadowMap,Ke),Hn.state.pointShadowMap.length>0&&xt.setValue(F,"pointShadowMap",Hn.state.pointShadowMap,Ke)),j.isSkinnedMesh){xt.setOptional(F,j,"bindMatrix"),xt.setOptional(F,j,"bindMatrixInverse");const zt=j.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),xt.setValue(F,"boneTexture",zt.boneTexture,Ke))}j.isBatchedMesh&&(xt.setOptional(F,j,"batchingTexture"),xt.setValue(F,"batchingTexture",j._matricesTexture,Ke),xt.setOptional(F,j,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",j._indirectTexture,Ke),xt.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",j._colorsTexture,Ke));const Ii=ee.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&$.update(j,ee,Ln),(Lr||Ye.receiveShadow!==j.receiveShadow)&&(Ye.receiveShadow=j.receiveShadow,xt.setValue(F,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(En.envMapIntensity.value=z.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=X2()),Lr){if(xt.setValue(F,"toneMappingExposure",T.toneMappingExposure),Ye.needsLights&&hr(En,hs),X&&K.fog===!0&&Me.refreshFogUniforms(En,X),Me.refreshMaterialUniforms(En,K,me,be,b.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const zt=S;let _n=0;for(const dr of b.state.lightProbeGridArray)dr.texture!==null&&(zt.textures[_n]=dr.texture,zt.min[_n]=dr.boundingBox.min,zt.max[_n]=dr.boundingBox.max,zt.resolution[_n]=dr.resolution,_n++);for(const dr in zt)zt[dr].length=_n;En.probesSH.value=zt.textures,En.probesMin.value=zt.min,En.probesMax.value=zt.max,En.probesResolution.value=zt.resolution}Vc.upload(F,Kt(Ye),En,Ke)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Vc.upload(F,Kt(Ye),En,Ke),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xt.setValue(F,"center",j.center),xt.setValue(F,"modelViewMatrix",j.modelViewMatrix),xt.setValue(F,"normalMatrix",j.normalMatrix),xt.setValue(F,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){const zt=K.uniformsGroups;for(let _n=0,dr=zt.length;_n<dr;_n++){const em=zt[_n];he.update(em,Ln),he.bind(em,Ln)}}return Ln}function hr(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.sunLights.needsUpdate=z,A.sunLightShadows.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function us(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,z,ee){const K=ke.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=z,ke.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){const ee=ke.get(A);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,ee=0){J=A,W=z,N=ee;let K=null,j=!1,X=!1;if(A){const fe=ke.get(A);if(fe.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(F.FRAMEBUFFER,fe.__webglFramebuffer),Z.copy(A.viewport),Te.copy(A.scissor),Ie=A.scissorTest,Ae.viewport(Z),Ae.scissor(Te),Ae.setScissorTest(Ie),V=-1;return}else if(fe.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(fe.__hasExternalTextures)Ke.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ze=A.depthTexture;if(fe.__boundDepthTexture!==Ze){if(Ze!==null&&ke.has(Ze)&&(A.width!==Ze.image.width||A.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}const we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(X=!0);const Ue=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ue[z])?K=Ue[z][ee]:K=Ue[z],j=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?K=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ue)?K=Ue[ee]:K=Ue,Z.copy(A.viewport),Te.copy(A.scissor),Ie=A.scissorTest}else Z.copy(Fe).multiplyScalar(me).floor(),Te.copy(Ve).multiplyScalar(me).floor(),Ie=De;if(ee!==0&&(K=G),Ae.bindFramebuffer(F.FRAMEBUFFER,K)&&Ae.drawBuffers(A,K),Ae.viewport(Z),Ae.scissor(Te),Ae.setScissorTest(Ie),j){const fe=ke.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,fe.__webglTexture,ee)}else if(X){const fe=z;for(let we=0;we<A.textures.length;we++){const Ue=ke.get(A.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Ue.__webglTexture,ee,fe)}}else if(A!==null&&ee!==0){const fe=ke.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,ee)}V=-1};function Wi(A){const z=ke.get(A);return(z.__readFormat!==A.format||z.__readType!==A.type)&&(z.__readFormat=A.format,z.__readType=A.type,z.__formatReadable=qe.textureFormatReadable(A.format),z.__typeReadable=qe.textureTypeReadable(A.type)),z}this.readRenderTargetPixels=function(A,z,ee,K,j,X,oe,fe=0){if(!(A&&A.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&oe!==void 0&&(we=we[oe],Array.isArray(we)&&(we=we[0])),we){Ae.bindFramebuffer(F.FRAMEBUFFER,we);try{const Ue=A.textures[fe],Ze=Ue.format,ot=Ue.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ge=Wi(Ue);if(Ge.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-K&&ee>=0&&ee<=A.height-j&&F.readPixels(z,ee,K,j,ie.convert(Ze),ie.convert(ot),X)}finally{const Ue=J!==null?ke.get(J).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(A,z,ee,K,j,X,oe,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&oe!==void 0&&(we=we[oe],Array.isArray(we)&&(we=we[0])),we)if(z>=0&&z<=A.width-K&&ee>=0&&ee<=A.height-j){Ae.bindFramebuffer(F.FRAMEBUFFER,we);const Ue=A.textures[fe],Ze=Ue.format,ot=Ue.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe);const Ge=Wi(Ue);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,X.byteLength,F.STREAM_READ),F.readPixels(z,ee,K,j,ie.convert(Ze),ie.convert(ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const Qt=J!==null?ke.get(J).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,Qt);const Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await I1(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,X),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(tt),F.deleteSync(Et),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,ee=0){const K=Math.pow(2,-ee),j=Math.floor(A.image.width*K),X=Math.floor(A.image.height*K),oe=z!==null?z.x:0,fe=z!==null?z.y:0;Ke.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,ee,0,0,oe,fe,j,X),Ae.unbindTexture()},this.copyTextureToTexture=function(A,z,ee=null,K=null,j=0,X=0){let oe,fe,we,Ue,Ze,ot,Ge,tt,Qt;const Et=A.isCompressedTexture?A.mipmaps[X]:A.image;if(ee!==null)oe=ee.max.x-ee.min.x,fe=ee.max.y-ee.min.y,we=ee.isBox3?ee.max.z-ee.min.z:1,Ue=ee.min.x,Ze=ee.min.y,ot=ee.isBox3?ee.min.z:0;else{const xt=Math.pow(2,-j);oe=Math.floor(Et.width*xt),fe=Math.floor(Et.height*xt),A.isDataArrayTexture?we=Et.depth:A.isData3DTexture?we=Math.floor(Et.depth*xt):we=1,Ue=0,Ze=0,ot=0}K!==null?(Ge=K.x,tt=K.y,Qt=K.z):(Ge=0,tt=0,Qt=0);const bt=ie.convert(z.format),Pn=ie.convert(z.type);let Ye;z.isData3DTexture?(Ke.setTexture3D(z,0),Ye=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ke.setTexture2DArray(z,0),Ye=F.TEXTURE_2D_ARRAY):(Ke.setTexture2D(z,0),Ye=F.TEXTURE_2D),Ae.activeTexture(F.TEXTURE0),Ae.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),Ae.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ae.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const Hn=Ae.getParameter(F.UNPACK_ROW_LENGTH),yt=Ae.getParameter(F.UNPACK_IMAGE_HEIGHT),fs=Ae.getParameter(F.UNPACK_SKIP_PIXELS),Ln=Ae.getParameter(F.UNPACK_SKIP_ROWS),Cl=Ae.getParameter(F.UNPACK_SKIP_IMAGES);Ae.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),Ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),Ae.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),Ae.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),Ae.pixelStorei(F.UNPACK_SKIP_IMAGES,ot);const Lr=A.isDataArrayTexture||A.isData3DTexture,hs=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){const xt=ke.get(A),En=ke.get(z),Ii=ke.get(xt.__renderTarget),zt=ke.get(En.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let _n=0;_n<we;_n++)Lr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,j,ot+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(z).__webglTexture,X,Qt+_n)),F.blitFramebuffer(Ue,Ze,Ue+oe,Ze+fe,Ge,tt,Ge+oe,tt+fe,F.DEPTH_BUFFER_BIT,F.NEAREST);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ke.has(A)){const xt=ke.get(A),En=ke.get(z);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,D),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Ii=0;Ii<we;Ii++)Lr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.__webglTexture,j,ot+Ii):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,xt.__webglTexture,j),hs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,En.__webglTexture,X,Qt+Ii):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,En.__webglTexture,X),j!==0?F.blitFramebuffer(Ue,Ze,Ue+oe,Ze+fe,Ge,tt,Ge+oe,tt+fe,F.COLOR_BUFFER_BIT,F.NEAREST):hs?F.copyTexSubImage3D(Ye,X,Ge,tt,Qt+Ii,Ue,Ze,oe,fe):F.copyTexSubImage2D(Ye,X,Ge,tt,Ue,Ze,oe,fe);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else hs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ye,X,Ge,tt,Qt,oe,fe,we,bt,Pn,Et.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ye,X,Ge,tt,Qt,oe,fe,we,bt,Et.data):F.texSubImage3D(Ye,X,Ge,tt,Qt,oe,fe,we,bt,Pn,Et):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,Ge,tt,oe,fe,bt,Pn,Et.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,Ge,tt,Et.width,Et.height,bt,Et.data):F.texSubImage2D(F.TEXTURE_2D,X,Ge,tt,oe,fe,bt,Pn,Et);Ae.pixelStorei(F.UNPACK_ROW_LENGTH,Hn),Ae.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),Ae.pixelStorei(F.UNPACK_SKIP_PIXELS,fs),Ae.pixelStorei(F.UNPACK_SKIP_ROWS,Ln),Ae.pixelStorei(F.UNPACK_SKIP_IMAGES,Cl),X===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Ye),Ae.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){W=0,N=0,J=null,Ae.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}class q2 extends Al{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new ni;e.deleteAttribute("uv");const t=new an({side:Zn}),n=new an,r=new jr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Xe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new oT(e,n,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Xe(e,xo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Xe(e,xo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Xe(e,xo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new Xe(e,xo(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new Xe(e,xo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new Xe(e,xo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function xo(i){return new WT({color:0,emissive:16777215,emissiveIntensity:i})}Vt.registerPlugin(ct);function cs(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function wS(i,e){let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ko(i){return typeof i=="string"&&/^(\/(?!\/)|https?:\/\/|#)/i.test(i)?i:"#"}function qp(i){try{const e=new vl(i),t=new q2,n=e.fromScene(t,.04);return t.dispose(),e.dispose(),n}catch{return null}}function Yp(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.16)":"rgba(20,20,20,0.16)",e.fillRect(0,n,256,2);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.14)":"rgba(15,15,15,0.14)",e.fillRect(n,0,2,256);const t=new Zv(i);return t.wrapS=fl,t.wrapT=fl,t.repeat.set(7,7),t}function TS(i,e,t,n="#5E6B3A",r="linen"){const s=new ln,o=new rt(n||"#5E6B3A"),a=e(new or({color:o.clone(),roughness:.82,metalness:.02,sheen:.35,sheenRoughness:.72,sheenColor:new rt(15722458),clearcoat:0,bumpMap:t||null,bumpScale:.036,roughnessMap:t||null})),l=e(new or({color:15722458,roughness:.72,metalness:.02,sheen:.4,bumpMap:t||null,bumpScale:.015})),c=e(new or({color:4928294,roughness:.32,metalness:.06,clearcoat:.48,clearcoatRoughness:.2})),u=e(new an({color:14268812,roughness:.18,metalness:.9})),h=e(new an({color:1841174,roughness:.28,metalness:.25})),f=new ln;f.position.set(0,.95,0),s.add(f);const d=new ln;d.position.set(0,-.95,0),f.add(d);const m=new Hc([new H(-.46,.56,0),new H(-.22,.68,.02),new H(0,.75,0),new H(.22,.68,.02),new H(.46,.56,0)]),_=new Xe(i(new Ka(m,28,.028,12,!1)),c);d.add(_);const p=new Hc([new H(0,.75,0),new H(0,.94,0),new H(.06,1.07,0),new H(-.04,1.15,0),new H(-.09,1.04,0)]),g=new Xe(i(new Ka(p,22,.017,10,!1)),u);d.add(g);const v=new Gc;v.moveTo(-.46,-.78),v.lineTo(.46,-.78),v.quadraticCurveTo(.41,-.42,.34,-.14),v.quadraticCurveTo(.41,.18,.48,.46),v.quadraticCurveTo(.46,.6,.2,.67),v.lineTo(.11,.72),v.lineTo(0,.54),v.lineTo(-.11,.72),v.lineTo(-.2,.67),v.quadraticCurveTo(-.46,.6,-.48,.46),v.quadraticCurveTo(-.41,.18,-.34,-.14),v.quadraticCurveTo(-.41,-.42,-.46,-.78);const y=i(new $a(v,{depth:.22,bevelEnabled:!0,bevelThickness:.055,bevelSize:.036,bevelSegments:4,curveSegments:16}));y.translate(0,0,-.11);const S=new Xe(y,a);d.add(S);const E=new Gc;E.moveTo(-.14,.2),E.lineTo(.14,.2),E.lineTo(.16,.68),E.quadraticCurveTo(0,.6,-.16,.68),E.closePath();const b=i(new $a(E,{depth:.05,bevelEnabled:!0,bevelThickness:.015,bevelSize:.01,bevelSegments:2}));b.translate(0,0,.125),d.add(new Xe(b,l)),[-1,1].forEach(N=>{const J=new Gc;J.moveTo(0,.16),J.lineTo(N*.15,.69),J.lineTo(N*.25,.56),J.lineTo(N*.19,.45),J.lineTo(N*.22,.36),J.lineTo(N*.04,.14),J.closePath();const V=i(new $a(J,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2}));V.translate(0,0,.155),d.add(new Xe(V,a))});const x=i(new pn(.165,.042,12,24,Math.PI*1.15)),M=new Xe(x,a);M.rotation.set(Math.PI*.52,0,-Math.PI*.075),M.position.set(0,.69,.01),d.add(M);const R=i(new Mi(.115,.11,.11,18)),T=i(new Mi(.018,.018,.012,12));[-1,1].forEach(N=>{const J=new Hc([new H(N*.44,.52,0),new H(N*.58,.22,.03),new H(N*.62,-.08,.07),new H(N*.6,-.34,.11)]),V=i(new Ka(J,22,.112,14,!1)),C=new Xe(V,a);C.scale.set(1,1,.88),d.add(C);const Z=new Xe(R,a);Z.position.set(N*.6,-.36,.115),Z.rotation.z=N*.06,Z.scale.set(1,1,.88),d.add(Z);const Te=new Xe(T,u);Te.rotation.x=Math.PI*.5,Te.position.set(N*.6,-.36,.215),d.add(Te)});const I=i(new ni(.17,.18,.035)),O=i(new ni(.185,.045,.042));[-.22,.22].forEach(N=>{const J=new Xe(I,a);J.position.set(N,.12,.155),d.add(J);const V=new Xe(O,a);V.position.set(N,.21,.16),d.add(V)});const G=i(new Mi(.028,.028,.02,16));[.06,-.18,-.42].forEach(N=>{const J=new Xe(G,h);J.rotation.x=Math.PI*.5,J.position.set(0,N,.172),d.add(J)});const D=N=>{N==="silk"?(a.roughness=.26,a.metalness=.14,a.sheen=.92,a.sheenRoughness=.22,a.clearcoat=.56,a.clearcoatRoughness=.16,a.bumpScale=.008):N==="velvet"?(a.roughness=.94,a.metalness=0,a.sheen=1,a.sheenRoughness=.44,a.clearcoat=0,a.bumpScale=.024):(a.roughness=.82,a.metalness=.02,a.sheen=.35,a.sheenRoughness=.72,a.clearcoat=0,a.bumpScale=.036),a.needsUpdate=!0};return D(r),{group:s,garmentMat:a,setColor:(N,J=!1)=>{try{o.set(N||"#5E6B3A"),J&&(a.color.copy(o),a.sheenColor.copy(o).lerp(new rt(15722458),.55))}catch{o.set("#5E6B3A")}},setFabric:D,update:(N,J=.1)=>{a.color.lerp(o,J),a.sheenColor.copy(a.color).lerp(new rt(15722458),.52),f.rotation.z=Math.sin(N*1.45)*.038,f.rotation.y=Math.sin(N*.9)*.14,s.position.y=Math.sin(N*1.55)*.03}}}function AS(i,e,t,{width:n=9.5,height:r=5,segX:s=44,segY:o=20,initialHex:a="#B5502F"}={}){const l=i(new Qr(n,r,s,o)),c=new Float32Array(l.attributes.position.array),u=new rt(a||"#B5502F"),h=e(new or({color:u.clone(),roughness:.3,metalness:.1,sheen:.95,sheenRoughness:.28,sheenColor:new rt(14268812),clearcoat:.38,clearcoatRoughness:.22,bumpMap:t||null,bumpScale:.012,side:Ci,transparent:!0,opacity:.82}));return{mesh:new Xe(l,h),mat:h,setColor:(_,p=!1)=>{try{u.set(_||"#B5502F"),p&&h.color.copy(u)}catch{u.set("#B5502F")}},update:(_,p=0,g=0)=>{h.color.lerp(u,.05);const v=l.attributes.position,y=v.array,S=v.count;for(let E=0;E<S;E+=1){const b=E*3,x=c[b],M=c[b+1],R=Math.sin(x*.85+_*1.55)*.24,T=Math.cos(M*1.15-_*1.2)*.16,I=Math.sin((x+M)*.55+_*.95)*.12,O=Math.exp(-((x*.22-p)**2+(M*.32-g)**2))*.34;y[b+2]=c[b+2]+R+T+I+O}v.needsUpdate=!0,l.computeVertexNormals()}}}function Y2(i,e,t,n){const r=new ln,s=i(new pn(2.65,.048,14,72,Math.PI)),o=new Xe(s,t);o.position.y=.45,r.add(o);const a=i(new pn(2.22,.028,12,64,Math.PI)),l=new Xe(a,n);l.position.set(0,.45,.08),r.add(l);const c=i(new Mi(.068,.084,2.05,16)),u=i(new Mi(.11,.08,.1,16));[-2.65,2.65].forEach(d=>{const m=new Xe(c,n);m.position.set(d,-.58,0),r.add(m);const _=new Xe(u,t);_.position.set(d,.45,0),r.add(_);const p=new Xe(u,t);p.position.set(d,-1.55,0),r.add(p)});const h=i(new Mi(.024,.024,4.44,14)),f=new Xe(h,t);return f.rotation.z=Math.PI*.5,f.position.set(0,1.38,.08),r.add(f),r}function $p(i,e,{width:t=1.62,height:n=2.16,brassMat:r,espressoMat:s,photoMat:o,backPlaqueMat:a=null,modelIndex:l=0,withHook:c=!1}){const u=new ln,h=[],f=e(new or({color:16777215,roughness:.05,metalness:.04,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.13,depthWrite:!1})),d=new Xe(i(new Qr(t-.12,n-.12)),o);d.position.z=.026,d.userData.modelIndex=l,u.add(d),h.push(d);const m=new Xe(i(new ni(t-.06,n-.06,.07)),s);if(m.position.z=-.02,m.userData.modelIndex=l,u.add(m),h.push(m),a){const b=new Xe(i(new Qr(t-.18,n-.18)),a);b.rotation.y=Math.PI,b.position.z=-.062,b.userData.modelIndex=l,u.add(b),h.push(b)}const _=.055,p=.12,g=new Xe(i(new ni(t,_,p)),r);g.position.set(0,(n-_)/2,.01),g.userData.modelIndex=l,u.add(g);const v=new Xe(i(new ni(t,_,p)),r);v.position.set(0,-(n-_)/2,.01),v.userData.modelIndex=l,u.add(v);const y=new Xe(i(new ni(_,n-_*2,p)),r);y.position.set(-(t-_)/2,0,.01),y.userData.modelIndex=l,u.add(y);const S=new Xe(i(new ni(_,n-_*2,p)),r);S.position.set((t-_)/2,0,.01),S.userData.modelIndex=l,u.add(S),h.push(g,v,y,S);const E=new Xe(i(new Qr(t-.09,n-.09)),f);if(E.position.z=.068,u.add(E),c){const b=new Xe(i(new Mi(.018,.018,.22,10)),r);b.position.set(0,n/2+.11,.01),u.add(b);const x=new Xe(i(new pn(.075,.016,10,20,Math.PI*1.25)),r);x.position.set(0,n/2+.25,.01),x.rotation.z=-Math.PI*.12,u.add(x)}return{group:u,hitMeshes:h}}function $2(i,e,t){const n=document.createElement("canvas");n.width=512,n.height=680;const r=n.getContext("2d");if(!r)return null;r.fillStyle="#262220",r.fillRect(0,0,n.width,n.height),r.strokeStyle="#D9B98C",r.lineWidth=6,r.strokeRect(22,22,n.width-44,n.height-44),r.lineWidth=2,r.strokeRect(36,36,n.width-72,n.height-72),r.textAlign="center",r.fillStyle="#D9B98C",r.font="700 22px Cairo, sans-serif",r.fillText("SADEEM ATELIER",n.width/2,118),r.fillStyle="#B5502F",r.fillRect(n.width/2-58,146,116,4),r.fillStyle="#EFE7DA",r.font="600 20px Cairo, sans-serif",r.fillText((e||"سَديم للأزياء").slice(0,28),n.width/2,200);const o=(i||"قطعة أتيليه سَديم").trim().split(/\s+/),a=[];let l="";r.font="700 32px Cairo, sans-serif",o.forEach(u=>{const h=l?`${l} ${u}`:u;r.measureText(h).width>380&&l?(a.push(l),l=u):l=h}),l&&a.push(l),r.fillStyle="#FFFFFF",a.slice(0,2).forEach((u,h)=>{r.fillText(u,n.width/2,310+h*48)}),t&&(r.fillStyle="#B5502F",r.fillRect(n.width/2-120,456,240,62),r.fillStyle="#FFFFFF",r.font="800 26px Cairo, sans-serif",r.fillText(t,n.width/2,496)),r.fillStyle="rgba(217, 185, 140, 0.72)",r.font="600 18px Cairo, sans-serif",r.fillText("خامات طبيعية منتقاة · إصدار محدود",n.width/2,594);const c=new Zv(n);return c.colorSpace=dn,c}function K2(){var K,j;const i=document.querySelector("[data-boutique-portal-stage]");if(!i||i.dataset.portalBound==="1")return;i.dataset.portalBound="1";const e=cs(),t=i.querySelector("[data-boutique-canvas]"),n=i.querySelector("[data-showroom-fallback]"),r=(n==null?void 0:n.querySelector("img"))??null,s=Array.from(i.querySelectorAll("[data-runway-avatar]")),o=i.querySelector("[data-runway-prev]"),a=i.querySelector("[data-runway-next]"),l=i.querySelector("[data-hero-parallax-word]"),c=i.querySelector("[data-portal-outfit-tag]"),u=i.querySelector("[data-portal-outfit-title]"),h=i.querySelector("[data-portal-outfit-pieces]"),f=i.querySelector("[data-portal-outfit-price]"),d=i.querySelector("[data-portal-outfit-link]"),m=i.querySelector("[data-portal-counter]"),_=document.querySelector("[data-sticky-color-dot]"),p=document.querySelector("[data-sticky-title]"),g=document.querySelector("[data-sticky-color-name]"),v=document.querySelector("[data-sticky-price]"),y=document.querySelector("[data-sticky-buy-link]"),S=s.map(X=>({title:X.dataset.title||"",tag:X.dataset.tag||"",pieces:X.dataset.pieces||"",price:X.dataset.price||"",colorHex:X.dataset.colorHex||"#5E6B3A",colorName:X.dataset.colorName||"",image:X.dataset.image||"",url:X.dataset.url||"#"}));if(!S.length)return;const E=S.length,b=Math.PI*2/E;let x=0;const M=X=>{const oe=(X%E+E)%E;x=oe;const fe=S[oe];s.forEach((Ue,Ze)=>{const ot=Ze===oe;Ue.dataset.active=ot?"1":"0",Ue.setAttribute("aria-pressed",ot?"true":"false")}),c&&(c.textContent=fe.tag),u&&(u.textContent=fe.title),h&&(h.textContent=fe.pieces),f&&(f.textContent=fe.price);const we=Ko(fe.url);d&&d.setAttribute("href",we),m&&(m.textContent=`${String(oe+1).padStart(2,"0")} / ${String(E).padStart(2,"0")}`),_&&(_.style.backgroundColor=fe.colorHex),p&&(p.textContent=fe.title),g&&(g.textContent=fe.colorName),v&&(v.textContent=fe.price),y&&y.setAttribute("href",we),r&&n&&!n.classList.contains("hidden")&&(fe.image&&(r.src=fe.image),r.alt=fe.title)};M(0);const R=()=>{t&&(t.classList.add("hidden"),t.classList.remove("showroom-3d-viewport")),s.forEach((X,oe)=>{X.addEventListener("click",()=>M(oe))}),o==null||o.addEventListener("click",()=>M(x-1)),a==null||a.addEventListener("click",()=>M(x+1))};if(!t||t.dataset.canvasBound==="1"){R();return}let T,I=null;try{T=new zu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{R();return}t.dataset.canvasBound="1",n&&n.classList.add("hidden");const O=new Al,G=qp(T);G&&(O.environment=G.texture,O.environmentIntensity=.78);const D=Yp(),B=Math.max(t.clientWidth,1),W=Math.max(t.clientHeight,1),N=new $n(40,B/W,.1,60);let J=B<640?7.15:6.25;N.position.set(0,.45,J),N.lookAt(0,.05,0),T.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),T.setSize(B,W),T.outputColorSpace=dn,T.toneMapping=Tl,T.toneMappingExposure=1.06,T.domElement.className="w-full h-full block",T.domElement.setAttribute("aria-label","صالة عرض سَديم ثلاثية الأبعاد — اسحب للتدوير"),t.innerHTML="",t.appendChild(T.domElement),O.add(new Uu(16183526,.85));const V=new Ou(16774372,1.9);V.position.set(2.5,5.5,6),O.add(V);const C=new jr(14268812,2.8,16);C.position.set(0,3.2,2.2),O.add(C);const Z=new jr(11882543,2.4,16);Z.position.set(-4.2,1,2.5),O.add(Z);const Te=new jr(6187834,1.5,16);Te.position.set(4.2,.5,-2),O.add(Te);const Ie=new ln;O.add(Ie);const Q=[],_e=[],Ce=[],be=X=>(Q.push(X),X),me=X=>(_e.push(X),X),Le=me(new an({color:14268812,roughness:.2,metalness:.88})),lt=me(new or({color:3876896,roughness:.36,metalness:.08,clearcoat:.42})),Fe=me(new an({color:2235675,roughness:.42,metalness:.2})),Ve=new Xe(be(new Mi(3.48,3.68,.26,64)),me(new or({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));Ve.position.set(0,-1.55,0),Ie.add(Ve);const De=new Xe(be(new pn(3.5,.045,16,96)),Le);De.rotation.x=Math.PI*.5,De.position.y=-1.41,Ie.add(De);const ne=new Xe(be(new pn(2.3,.025,12,80)),me(new an({color:11882543,roughness:.32,metalness:.4,emissive:4134153,emissiveIntensity:.45})));ne.rotation.x=Math.PI*.5,ne.position.y=-1.41,Ie.add(ne);const Se=Y2(be,me,Le,lt);Se.position.set(0,0,-1.45),Ie.add(Se);const de=AS(be,me,D,{width:9.8,height:4.8,segX:B<640?24:46,segY:B<640?12:20,initialHex:((K=S[0])==null?void 0:K.colorHex)||"#B5502F"});de.mesh.position.set(0,.2,-2.35),Ie.add(de.mesh);const k=48,ge=new Float32Array(k*3);for(let X=0;X<k;X+=1){const oe=X/k*Math.PI*2,fe=2.4+X%5*.38;ge[X*3]=Math.sin(oe)*fe,ge[X*3+1]=(X%9-4)*.42,ge[X*3+2]=Math.cos(oe)*fe}const Be=be(new Qn);Be.setAttribute("position",new sr(ge,3));const Pe=new Kv(Be,me(new Fp({color:14268812,size:.05,transparent:!0,opacity:.65})));Ie.add(Pe);const He=be(new Nu(1.45,3.8,26,1,!0)),Je=me(new Op({color:14268812,transparent:!0,opacity:.05,blending:cu,depthWrite:!1,side:Ci})),Qe=new Xe(He,Je);Qe.position.set(-1.32,.35,1.55),Ie.add(Qe);const F=TS(be,me,D,((j=S[0])==null?void 0:j.colorHex)||"#5E6B3A","linen"),et=new ln;et.position.set(-1.32,.02,1.55),et.add(F.group),Ie.add(et);const $e=new Xe(be(new pn(.68,.022,12,48)),Le);$e.rotation.x=Math.PI*.5,$e.position.set(-1.32,-1.39,1.55),Ie.add($e);const qe=new ln;qe.position.set(.42,.12,-.25),Ie.add(qe);const Ae=be(new ni(1.42,.08,.3)),it=new Vp,ke=[],Ke=[],P=2.48;let w=!1,q=!1;const pe=()=>{w||T.render(O,N)};S.forEach((X,oe)=>{const fe=oe*b,we=new ln;we.position.set(Math.sin(fe)*P,0,Math.cos(fe)*P),we.rotation.y=fe;const Ue=me(new an({color:16183526,roughness:.3,metalness:.05}));X.image&&it.load(X.image,tt=>{if(w){tt.dispose();return}tt.colorSpace=dn,Ce.push(tt),Ue.map=tt,Ue.color.setHex(16777215),Ue.needsUpdate=!0,e&&pe()});const Ze=$p(be,me,{width:1.62,height:2.16,brassMat:Le,espressoMat:Fe,photoMat:Ue,modelIndex:oe});we.add(Ze.group),ke.push(...Ze.hitMeshes);const ot=me(new an({color:3025190,roughness:.35,metalness:.3,emissive:11882543,emissiveIntensity:oe===0?.45:.05}));Ke.push(ot);const Ge=new Xe(Ae,ot);Ge.position.set(0,-1.25,.04),we.add(Ge),qe.add(we)});const le=X=>{Ke.forEach((oe,fe)=>{oe.emissiveIntensity=fe===X?.55:.05})};let Me=0,Ee=0,Y=!1,re=0,ye=0,L=!1,$=0,U=!0;const te=performance.now(),ie=new dS,xe=new Ne,he=Array.from(i.querySelectorAll("[data-hero-fabric-swatch]")),ve=Array.from(i.querySelectorAll("[data-hero-fabric-type]")),ue=Array.from(i.querySelectorAll("[data-hero-cam-preset]"));let se=0,Re=.45,ae=0,Oe=.05,st=0,je=.05,Mt=0,Ft=0,Lt=0;const Tt=X=>{X==="mannequin"?(se=-1.2,Re=.14,ae=-1.32,Oe=.04,Mt=-2.35):X==="runway"?(se=0,Re=-.45,ae=0,Oe=.3,Mt=-.45):(se=0,Re=.45,ae=0,Oe=.05,Mt=0),ue.forEach(oe=>{const fe=oe.dataset.heroCamPreset===X;oe.dataset.active=fe?"1":"0",oe.setAttribute("aria-pressed",fe?"true":"false")}),e&&(N.position.x=se,N.position.y=Re,N.position.z=Math.max(3.3,J+Mt),st=ae,je=Oe,N.lookAt(st,je,0),pe())},St=ue.map(X=>{const oe=()=>{Tt(X.dataset.heroCamPreset||"gallery")};return X.addEventListener("click",oe),{btn:X,handler:oe}}),Zt=he.map(X=>{const oe=()=>{const fe=X.dataset.hex||"#5E6B3A",we=X.dataset.name||"";F.setColor(fe,e),de.setColor(fe,e),he.forEach(Ue=>{const Ze=Ue===X;Ue.dataset.active=Ze?"1":"0",Ue.setAttribute("aria-pressed",Ze?"true":"false")}),_&&(_.style.backgroundColor=fe),g&&we&&(g.textContent=we),e&&pe()};return X.addEventListener("click",oe),{btn:X,handler:oe}}),At=ve.map(X=>{const oe=()=>{const fe=X.getAttribute("data-hero-fabric-type")||"linen";F.setFabric(fe),ve.forEach(we=>{const Ue=we===X;we.dataset.active=Ue?"1":"0",we.setAttribute("aria-pressed",Ue?"true":"false")}),e&&pe()};return X.addEventListener("click",oe),{btn:X,handler:oe}}),un=X=>{const oe=t.getBoundingClientRect();!oe.width||!oe.height||(Ft=((X.clientX-oe.left)/oe.width-.5)*2.2,Lt=-((X.clientY-oe.top)/oe.height-.5)*1.4)};t.addEventListener("pointermove",un,{passive:!0});const nn=X=>{var we;const oe=(X%E+E)%E,fe=-oe*b;Ee+=wS(fe,Ee),M(oe),le(oe),(we=S[oe])!=null&&we.colorHex&&(F.setColor(S[oe].colorHex,e),de.setColor(S[oe].colorHex,e)),e&&(Me=Ee,qe.rotation.y=Me,pe())},Ot=s.map((X,oe)=>{const fe=()=>{L=!0,nn(oe)};return X.addEventListener("click",fe),{btn:X,handler:fe}}),Bt=()=>{L=!0,nn(x-1)},$t=()=>{L=!0,nn(x+1)};o==null||o.addEventListener("click",Bt),a==null||a.addEventListener("click",$t);const Cn=X=>{var oe,fe;Y=!0,L=!0,re=X.clientX,ye=0,(fe=(oe=T.domElement).setPointerCapture)==null||fe.call(oe,X.pointerId)},fr=X=>{if(!Y)return;const oe=X.clientX-re;re=X.clientX,ye+=Math.abs(oe),Ee+=oe*.0085,e&&(Me=Ee,qe.rotation.y=Me,pe())},Kt=X=>{var fe,we,Ue,Ze,ot,Ge;if(!Y)return;if(Y=!1,(we=(fe=T.domElement).releasePointerCapture)==null||we.call(fe,X.pointerId),ye<7){const tt=T.domElement.getBoundingClientRect();if(tt.width&&tt.height){xe.x=(X.clientX-tt.left)/tt.width*2-1,xe.y=-((X.clientY-tt.top)/tt.height)*2+1,ie.setFromCamera(xe,N);const Et=(ot=(Ze=(Ue=ie.intersectObjects(ke,!1)[0])==null?void 0:Ue.object)==null?void 0:Ze.userData)==null?void 0:ot.modelIndex;if(typeof Et=="number"){if(Et===x){const bt=Ko((Ge=S[x])==null?void 0:Ge.url);bt!=="#"&&(window.location.href=bt)}else nn(Et);return}}}const oe=(Math.round(-Ee/b)%E+E)%E;nn(oe)},It=()=>{if(!Y)return;Y=!1;const X=(Math.round(-Ee/b)%E+E)%E;nn(X)};T.domElement.addEventListener("pointerdown",Cn),T.domElement.addEventListener("pointermove",fr),T.domElement.addEventListener("pointerup",Kt),T.domElement.addEventListener("pointercancel",It);const kn=Vt.matchMedia();kn.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const X=ct.create({trigger:i,start:"top top",end:"bottom top",scrub:.55,invalidateOnRefresh:!0,onUpdate:oe=>{$=oe.progress*.9,l&&(l.style.transform=`translate3d(${(oe.progress*6).toFixed(2)}%, ${(-oe.progress*22).toFixed(2)}px, 0)`)}});return()=>{$=0,l&&(l.style.transform=""),X.kill()}});const hr=()=>{if(w)return;const X=Math.max(t.clientWidth,1),oe=Math.max(t.clientHeight,1);J=X<640?7.15:6.25,N.aspect=X/oe,N.updateProjectionMatrix(),T.setSize(X,oe),e&&(N.position.z=J,pe())};window.addEventListener("resize",hr,{passive:!0});const us=new IntersectionObserver(X=>{var oe;U=!!((oe=X[0])!=null&&oe.isIntersecting),U&&!q&&!e&&!w&&I===null&&ee()},{threshold:.05});us.observe(i);const Wi=()=>{w||(w=!0,I!==null&&(cancelAnimationFrame(I),I=null),us.disconnect(),kn.revert(),window.removeEventListener("resize",hr),window.removeEventListener("pagehide",A),window.removeEventListener("pageshow",z),Ot.forEach(({btn:X,handler:oe})=>X.removeEventListener("click",oe)),Zt.forEach(({btn:X,handler:oe})=>X.removeEventListener("click",oe)),At.forEach(({btn:X,handler:oe})=>X.removeEventListener("click",oe)),St.forEach(({btn:X,handler:oe})=>X.removeEventListener("click",oe)),t.removeEventListener("pointermove",un),o==null||o.removeEventListener("click",Bt),a==null||a.removeEventListener("click",$t),T.domElement.removeEventListener("pointerdown",Cn),T.domElement.removeEventListener("pointermove",fr),T.domElement.removeEventListener("pointerup",Kt),T.domElement.removeEventListener("pointercancel",It),Q.forEach(X=>X.dispose()),_e.forEach(X=>X.dispose()),Ce.forEach(X=>X.dispose()),D==null||D.dispose(),G==null||G.dispose(),T.dispose())},A=X=>{if(X.persisted){q=!0,I!==null&&(cancelAnimationFrame(I),I=null);return}Wi()},z=X=>{X.persisted&&!w&&(q=!1,hr(),U&&!e&&I===null&&ee())};if(window.addEventListener("pagehide",A),window.addEventListener("pageshow",z),e){pe();return}function ee(){var fe;if(!U||q||w){I=null;return}const X=(performance.now()-te)*.001;if(!Y&&!L){Ee-=.0022;const we=(Math.round(-Ee/b)%E+E)%E;we!==x&&(M(we),le(we),(fe=S[we])!=null&&fe.colorHex&&(F.setColor(S[we].colorHex),de.setColor(S[we].colorHex)))}Me+=(Ee-Me)*.1,qe.rotation.y=Me,F.update(X,.08),et.rotation.y=Math.sin(X*.65)*.16,de.update(X,Ft,Lt);const oe=Math.max(3.3,J+Mt-$);N.position.x+=(se-N.position.x)*.08,N.position.z+=(oe-N.position.z)*.08,N.position.y+=(Re-N.position.y)*.08,st+=(ae-st)*.08,je+=(Oe-je)*.08,N.lookAt(st,je,0),Pe.rotation.y=X*.06,T.render(O,N),I=requestAnimationFrame(ee)}ee()}function J2(){const i=document.querySelector("[data-curtain-stage]");if(!i||i.dataset.curtainBound==="1")return;i.dataset.curtainBound="1";const e=i.querySelector("[data-curtain-left]"),t=i.querySelector("[data-curtain-right]"),n=i.querySelector("[data-curtain-overlay]"),r=i.querySelector("[data-curtain-content]"),s=document.querySelector("[data-curtain-toggle]");if(!e||!t||!n||!r)return;const o=l=>{n.style.pointerEvents=l?"none":"auto",i.classList.toggle("is-curtain-open",l),s==null||s.setAttribute("aria-expanded",l?"true":"false")};if(cs()){o(!0),n.style.opacity="0";return}Vt.timeline({scrollTrigger:{trigger:i,start:"top 78%",end:"center 38%",scrub:.75,invalidateOnRefresh:!0,onUpdate:l=>{o(l.progress>.35)}}}).fromTo(e,{xPercent:0,scaleX:1,rotateY:0},{xPercent:-102,scaleX:.42,rotateY:22,ease:"power2.inOut",duration:1},0).fromTo(t,{xPercent:0,scaleX:1,rotateY:0},{xPercent:102,scaleX:.42,rotateY:-22,ease:"power2.inOut",duration:1},0).fromTo(n,{opacity:1},{opacity:.08,ease:"power2.out",duration:.9},.15).fromTo(r,{scale:.94,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.12),s&&s.addEventListener("click",()=>{const l=!i.classList.contains("is-curtain-open");o(l),Vt.to(e,{xPercent:l?-102:0,scaleX:l?.42:1,rotateY:l?22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Vt.to(t,{xPercent:l?102:0,scaleX:l?.42:1,rotateY:l?-22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Vt.to(n,{opacity:l?.08:1,duration:.35,ease:"power2.out",overwrite:"auto"}),Vt.to(r,{scale:l?1:.94,opacity:l?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"})})}function Z2(){const i=document.querySelector("[data-dressing-stage]");if(!i||i.dataset.dressingBound==="1")return;i.dataset.dressingBound="1";const e=Array.from(i.querySelectorAll("[data-dressing-step]")),t=Array.from(i.querySelectorAll("[data-dressing-card]")),n=Array.from(i.querySelectorAll("[data-dressing-dot]")),r=i.querySelector("[data-dressing-progress]"),s=i.querySelector("[data-dressing-counter]");if(!e.length)return;let o=0,a=null;const l=u=>{const h=Math.max(0,Math.min(e.length-1,u));if(o=h,e.forEach((f,d)=>{const m=d===h,_=d<h;f.style.opacity=m?"1":"0",f.style.zIndex=m?"10":_?"4":"1",f.style.transform=m?"perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)":_?"perspective(1100px) translate3d(0, -16px, -48px) scale(0.94) rotateY(10deg)":"perspective(1100px) translate3d(0, 18px, 34px) scale(1.03) rotateY(-10deg)",f.setAttribute("aria-hidden",m?"false":"true")}),t.forEach((f,d)=>{f.dataset.active=d===h?"1":"0"}),n.forEach((f,d)=>{const m=d===h;f.dataset.active=m?"1":"0",f.setAttribute("aria-pressed",m?"true":"false")}),r){const f=(h+1)/e.length;r.style.transform=`scaleX(${f.toFixed(3)})`}if(s){const f=String(h+1).padStart(2,"0"),d=String(e.length).padStart(2,"0");s.textContent=`${f} / ${d}`}};l(0),n.forEach((u,h)=>{u.addEventListener("click",()=>{if(a){const f=a.start+(h+.08)/e.length*(a.end-a.start);window.scrollTo({top:f,behavior:"smooth"})}else l(h)})}),Vt.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const u=ct.create({trigger:i,start:"top top",end:"+=210%",pin:!0,scrub:.55,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:h=>{const f=Math.min(e.length-1,Math.floor(h.progress*(e.length-.02)));f!==o&&l(f)}});return a=u,()=>{a=null,u.kill()}})}function Q2(){const i=document.querySelector("[data-wardrobe-stage]");if(!i||i.dataset.wardrobeBound==="1")return;i.dataset.wardrobeBound="1";const e=i.querySelector("[data-wardrobe-door-left]"),t=i.querySelector("[data-wardrobe-door-right]"),n=i.querySelector("[data-wardrobe-doors-overlay]"),r=i.querySelector("[data-wardrobe-interior]"),s=Array.from(i.querySelectorAll("[data-wardrobe-rack-item]")),o=document.querySelector("[data-wardrobe-toggle]");if(!e||!t||!n||!r)return;if(cs()){i.classList.add("is-wardrobe-open"),n.style.pointerEvents="none",n.style.opacity="0",o==null||o.setAttribute("aria-expanded","true");return}const a=c=>{n.style.pointerEvents=c?"none":"auto",i.classList.toggle("is-wardrobe-open",c),o==null||o.setAttribute("aria-expanded",c?"true":"false")},l=Vt.timeline({scrollTrigger:{trigger:i,start:"top 76%",end:"center 36%",scrub:.75,invalidateOnRefresh:!0,onUpdate:c=>{a(c.progress>.35)}}});l.fromTo(e,{rotateY:0},{rotateY:-106,ease:"power2.inOut",duration:1},0).fromTo(t,{rotateY:0},{rotateY:106,ease:"power2.inOut",duration:1},0).fromTo(r,{scale:.93,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.1),s.length>0&&l.fromTo(s,{y:28,opacity:.45},{y:0,opacity:1,stagger:.08,ease:"power2.out",duration:.7},.22),o&&o.addEventListener("click",()=>{const c=!i.classList.contains("is-wardrobe-open");a(c),Vt.to(e,{rotateY:c?-106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Vt.to(t,{rotateY:c?106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Vt.to(r,{scale:c?1:.94,opacity:c?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"}),s.length>0&&c&&Vt.to(s,{y:0,opacity:1,stagger:.04,duration:.35,ease:"power2.out",overwrite:"auto"})})}function j2(){if(cs()||window.matchMedia("(pointer: coarse)").matches)return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;e.addEventListener("pointerenter",()=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting")}),e.addEventListener("pointermove",o=>{r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{e.classList.remove("is-tilt-resetting");const a=e.getBoundingClientRect();if(!a.width||!a.height)return;const l=(o.clientX-a.left)/a.width,c=(o.clientY-a.top)/a.height,u=(l-.5)*(t*2),h=(.5-c)*(t*2);e.style.transform=`perspective(1100px) rotateX(${h.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(l*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(c*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(f=>{const d=Number(f.dataset.depthZ||24),m=(l-.5)*(d*.25),_=(c-.5)*(d*.25);f.style.transform=`translate3d(${m.toFixed(1)}px, ${_.toFixed(1)}px, ${d}px)`})})}),e.addEventListener("pointerleave",()=>{r!==null&&cancelAnimationFrame(r),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(o=>{const a=Number(o.dataset.depthZ||24);o.style.transform=`translate3d(0px, 0px, ${a}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)})})}function eL(){var $;const i=document.querySelector("[data-product-3d-viewer]");if(!i||i.dataset.viewerBound==="1")return;i.dataset.viewerBound="1";const e=Array.from(i.querySelectorAll("[data-product-3d-mode]")),t=Array.from(i.querySelectorAll("[data-product-3d-fabric]")),n=i.querySelector("[data-product-3d-toggle]"),r=i.querySelector("[data-product-2d-stage]"),s=i.querySelector("[data-product-3d-stage]"),o=i.querySelector("[data-product-3d-canvas]"),a=i.querySelector('[data-product-3d-zoom="in"]'),l=i.querySelector('[data-product-3d-zoom="out"]'),c=i.querySelector("[data-product-3d-spin]"),u=i.querySelector("[data-product-3d-light]"),h=u==null?void 0:u.querySelector("[data-product-3d-light-label]");if(!r||!s||!o)return;const f=cs(),d=(($=i.querySelector("[data-product-2d-stage] img"))==null?void 0:$.getAttribute("src"))||"";let m=Ko(d||i.dataset.initialImage||"");m==="#"&&(m="");let _=i.dataset.initialColor||"#5E6B3A",p="linen",g=0,v="2d",y=!1,S=!1,E=!0,b=!f,x="warm",M=null,R=null,T=null,I=null,O=null,G=null,D=null,B=null,W=null,N=null,J=null,V=null,C=null,Z=null,Te=null,Ie=null,Q=.25,_e=.25,Ce=0,be=0,me=4.85,Le=4.85,lt=!1,Fe=0,Ve=0,De=null,ne=null;const Se=performance.now(),de=[],k=[],ge=U=>(de.push(U),U),Be=U=>(k.push(U),U),Pe=()=>{R&&T&&G&&!y&&R.render(T,G)},He=U=>{x=U,C&&Z&&Te&&Ie&&(U==="evening"?(C.color.setHex(15722458),C.intensity=.5,Z.intensity=1.25,Te.intensity=3.8,Ie.intensity=3.1,T&&(T.environmentIntensity=.5)):(C.color.setHex(16183526),C.intensity=.9,Z.intensity=1.9,Te.intensity=2.5,Ie.intensity=1.65,T&&(T.environmentIntensity=.84))),u&&(u.dataset.active=U==="evening"?"1":"0",u.setAttribute("aria-pressed",U==="evening"?"true":"false")),h&&(h.textContent=U==="evening"?"إضاءة سهرة":"إضاءة نهارية"),f&&v!=="2d"&&Pe()},Je=U=>{if(!U||y||!De||!N)return;const te=++g;De.load(U,ie=>{if(y||!N||te!==g){ie.dispose();return}J&&J.dispose(),ie.colorSpace=dn,J=ie,N.map=ie,N.color.setHex(16777215),N.needsUpdate=!0,(f||v==="2d")&&Pe()})},Qe=()=>{if(!R||!G||y||v==="2d")return;const U=Math.max(o.clientWidth,1),te=Math.max(o.clientHeight,1);G.aspect=U/te,G.updateProjectionMatrix(),R.setSize(U,te),f&&Pe()},F=U=>{var te,ie;lt=!0,Fe=U.clientX,Ve=U.clientY,(ie=R==null?void 0:(te=R.domElement).setPointerCapture)==null||ie.call(te,U.pointerId)},et=U=>{if(!lt)return;const te=U.clientX-Fe,ie=U.clientY-Ve;Fe=U.clientX,Ve=U.clientY,Q+=te*.011,Ce=Math.max(-.34,Math.min(.34,Ce+ie*.005)),f&&(_e=Q,be=Ce,D&&(D.rotation.y=_e,D.rotation.x=be),B&&(B.rotation.y=_e,B.rotation.x=be*.6),Pe())},$e=U=>{var te,ie;lt&&(lt=!1,(ie=R==null?void 0:(te=R.domElement).releasePointerCapture)==null||ie.call(te,U.pointerId))};function qe(){if(!E||S||y||v==="2d"||f){M=null;return}const U=(performance.now()-Se)*.001;!lt&&b&&(Q+=v==="mannequin"?.0042:.0032),_e+=(Q-_e)*.12,be+=(Ce-be)*.12,Le+=(me-Le)*.12,G&&(G.position.z=Le),D&&D.visible&&(D.rotation.y=_e,D.rotation.x=be),B&&B.visible&&(B.rotation.y=_e,B.rotation.x=be*.6,W==null||W.update(U,.1)),Pe(),M=requestAnimationFrame(qe)}const Ae=()=>{if(R)return!0;try{R=new zu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return!1}const U=Math.max(o.clientWidth,1),te=Math.max(o.clientHeight,1);T=new Al,I=qp(R),I&&(T.environment=I.texture,T.environmentIntensity=.84),O=Yp(),G=new $n(38,U/te,.1,40),G.position.set(0,.1,Le),R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),R.setSize(U,te),R.outputColorSpace=dn,R.toneMapping=Tl,R.toneMappingExposure=1.06,R.domElement.className="w-full h-full block",o.innerHTML="",o.appendChild(R.domElement),C=new Uu(16183526,.9),T.add(C),Z=new Ou(16774372,1.9),Z.position.set(3,4.5,5),T.add(Z),Te=new jr(14268812,2.5,14),Te.position.set(3.5,2,-2.5),T.add(Te),Ie=new jr(11882543,1.65,14),Ie.position.set(-3.5,-1.5,2.5),T.add(Ie);const ie=Be(new an({color:14268812,roughness:.2,metalness:.88})),xe=Be(new an({color:2235675,roughness:.4,metalness:.22})),he=new Xe(ge(new Mi(1.65,1.82,.16,48)),Be(new or({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));he.position.set(0,-1.62,0),T.add(he);const ve=new Xe(ge(new pn(1.68,.03,12,72)),ie);ve.rotation.x=Math.PI*.5,ve.position.set(0,-1.53,0),T.add(ve);const ue=new Xe(ge(new pn(1.15,.018,10,60)),Be(new an({color:11882543,emissive:11882543,emissiveIntensity:.45})));ue.rotation.x=Math.PI*.5,ue.position.set(0,-1.52,0),T.add(ue);const se=new Xe(ge(new Nu(1.5,3.6,28,1,!0)),Be(new Op({color:14268812,transparent:!0,opacity:.05,blending:cu,depthWrite:!1,side:Ci})));se.position.set(0,.22,0),T.add(se),D=new ln,D.position.set(0,.08,0),D.rotation.y=_e,T.add(D),N=Be(new an({color:16183526,roughness:.3,metalness:.05})),V=$2(i.dataset.productTitle||"",i.dataset.productBrand||"",i.dataset.productPrice||"");const Re=V?Be(new an({map:V,roughness:.32,metalness:.16})):null,ae=$p(ge,Be,{width:1.98,height:2.58,brassMat:ie,espressoMat:xe,photoMat:N,backPlaqueMat:Re,modelIndex:0});D.add(ae.group),B=new ln,B.position.set(0,-.02,0),B.visible=!1,T.add(B),W=TS(ge,Be,O,_,p),W.group.scale.set(1.2,1.2,1.2),B.add(W.group);const Oe=new Xe(ge(new pn(1.12,.016,10,64)),ie);return Oe.rotation.set(Math.PI*.42,.25,0),Oe.position.y=.05,B.add(Oe),De=new Vp,Je(m),He(x),R.domElement.addEventListener("pointerdown",F),R.domElement.addEventListener("pointermove",et),R.domElement.addEventListener("pointerup",$e),R.domElement.addEventListener("pointercancel",$e),window.addEventListener("resize",Qe,{passive:!0}),ne=new IntersectionObserver(st=>{var je;E=!!((je=st[0])!=null&&je.isIntersecting),E&&v!=="2d"&&!S&&!f&&M===null&&qe()},{threshold:.05}),ne.observe(s),!0},it=n==null?void 0:n.querySelector("[data-product-3d-label]"),ke=U=>{const te=U==="slab"||U==="mannequin"?U:"2d";if(te!=="2d"){if(r.classList.add("hidden"),s.classList.remove("hidden"),!Ae()){s.classList.add("hidden"),r.classList.remove("hidden"),v="2d";return}v=te,D&&(D.visible=te==="slab"),B&&(B.visible=te==="mannequin"),requestAnimationFrame(()=>{Qe(),f?Pe():M===null&&qe()})}else v="2d",M!==null&&(cancelAnimationFrame(M),M=null),s.classList.add("hidden"),r.classList.remove("hidden");e.forEach(ie=>{const he=(ie.getAttribute("data-product-3d-mode")||"")===v;ie.dataset.active=he?"1":"0",ie.setAttribute("aria-pressed",he?"true":"false")}),n&&e.length<=1&&(n.dataset.active=v!=="2d"?"1":"0",n.setAttribute("aria-pressed",v!=="2d"?"true":"false"),it&&(it.textContent=v!=="2d"?"العودة لعرض الصور":"معاينة 3D تفاعلية (360°)"))},Ke=e.map(U=>{const te=()=>{const ie=U.getAttribute("data-product-3d-mode")||"2d";ke(ie)};return U.addEventListener("click",te),{btn:U,handler:te}}),P=()=>{e.length>1||ke(v==="2d"?"slab":"2d")};n&&e.length<=1&&n.addEventListener("click",P);const w=()=>{me=Math.max(3.15,me-.55),f&&G&&(Le=me,G.position.z=Le,Pe())},q=()=>{me=Math.min(6.3,me+.55),f&&G&&(Le=me,G.position.z=Le,Pe())},pe=()=>{b=!b,c&&(c.dataset.active=b?"1":"0",c.setAttribute("aria-pressed",b?"true":"false"))};c&&(c.dataset.active=b?"1":"0",c.setAttribute("aria-pressed",b?"true":"false"));const le=()=>{He(x==="warm"?"evening":"warm")},Me=t.map(U=>{const te=()=>{const ie=U.getAttribute("data-product-3d-fabric")||"linen";p=ie,t.forEach(xe=>{const he=xe===U;xe.dataset.active=he?"1":"0",xe.setAttribute("aria-pressed",he?"true":"false")}),W==null||W.setFabric(ie),v!=="mannequin"?ke("mannequin"):f&&Pe()};return U.addEventListener("click",te),{btn:U,handler:te}});a==null||a.addEventListener("click",w),l==null||l.addEventListener("click",q),c==null||c.addEventListener("click",pe),u==null||u.addEventListener("click",le);const Ee=U=>{var ie;const te=Ko(((ie=U.detail)==null?void 0:ie.url)||"");te==="#"||te===m||(m=te,R&&Je(m))},Y=U=>{var ie;const te=(ie=U.detail)==null?void 0:ie.hex;typeof te=="string"&&te.trim()&&(_=te.trim(),W==null||W.setColor(_,f),f&&v==="mannequin"&&Pe())},re=()=>{y||(y=!0,M!==null&&(cancelAnimationFrame(M),M=null),ne==null||ne.disconnect(),Ke.forEach(({btn:U,handler:te})=>U.removeEventListener("click",te)),Me.forEach(({btn:U,handler:te})=>U.removeEventListener("click",te)),n&&e.length<=1&&n.removeEventListener("click",P),a==null||a.removeEventListener("click",w),l==null||l.removeEventListener("click",q),c==null||c.removeEventListener("click",pe),u==null||u.removeEventListener("click",le),window.removeEventListener("sadeem:product-image-change",Ee),window.removeEventListener("sadeem:product-color-change",Y),window.removeEventListener("resize",Qe),window.removeEventListener("pagehide",ye),window.removeEventListener("pageshow",L),R&&(R.domElement.removeEventListener("pointerdown",F),R.domElement.removeEventListener("pointermove",et),R.domElement.removeEventListener("pointerup",$e),R.domElement.removeEventListener("pointercancel",$e),de.forEach(U=>U.dispose()),k.forEach(U=>U.dispose()),J==null||J.dispose(),V==null||V.dispose(),O==null||O.dispose(),I==null||I.dispose(),R.dispose()))},ye=U=>{if(U.persisted){S=!0,M!==null&&(cancelAnimationFrame(M),M=null);return}re()},L=U=>{U.persisted&&!y&&(S=!1,Qe(),v!=="2d"&&E&&!f&&M===null&&qe())};window.addEventListener("sadeem:product-image-change",Ee),window.addEventListener("sadeem:product-color-change",Y),window.addEventListener("pagehide",ye),window.addEventListener("pageshow",L),window.location.hash==="#stage-3d"&&ke("slab")}function tL(){const i=document.querySelector("[data-atelier-banner-3d]");if(!i||i.dataset.bannerBound==="1"||cs()||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new zu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.bannerBound="1";const n=window.matchMedia("(pointer: coarse)").matches,r=new Al,s=Math.max(i.clientWidth,1),o=Math.max(i.clientHeight,1),a=new $n(40,s/o,.1,60);a.position.set(0,0,5.8),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(s,o),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement),r.add(new Uu(16183526,1.25));const l=new Ou(14268812,1.8);l.position.set(-2,4,4),r.add(l);const c=new ln;c.position.set(-1.55,0,0),r.add(c);const u=new pn(1.45,.028,14,80),h=new an({color:14268812,roughness:.28,metalness:.55,transparent:!0,opacity:.72}),f=new Xe(u,h);f.rotation.set(Math.PI*.25,Math.PI*.18,0),c.add(f);const d=new pn(1.1,.018,12,68),m=new an({color:11882543,roughness:.35,metalness:.3,transparent:!0,opacity:.65}),_=new Xe(d,m);_.rotation.set(-Math.PI*.3,-Math.PI*.2,0),c.add(_);const p=32,g=new Float32Array(p*3);for(let C=0;C<p;C+=1){const Z=C/p*Math.PI*2,Te=1.25+C%4*.45;g[C*3]=Math.cos(Z)*Te,g[C*3+1]=(C%7-3)*.35,g[C*3+2]=Math.sin(Z)*.6}const v=new Qn;v.setAttribute("position",new sr(g,3));const y=new Fp({color:14268812,size:.048,transparent:!0,opacity:.6}),S=new Kv(v,y);c.add(S);let E=0,b=0,x=0,M=0,R=!0,T=!1,I=!1;const O=performance.now(),G=C=>{!R||n||T||(E=(C.clientX/window.innerWidth-.5)*2,b=(C.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",G,{passive:!0});const D=()=>{if(I||getComputedStyle(i).display==="none")return;const C=Math.max(i.clientWidth,1),Z=Math.max(i.clientHeight,1);a.aspect=C/Z,a.updateProjectionMatrix(),e.setSize(C,Z)};window.addEventListener("resize",D,{passive:!0});const B=new IntersectionObserver(C=>{var Z;R=!!((Z=C[0])!=null&&Z.isIntersecting),R&&!T&&!I&&t===null&&V()},{threshold:.05});B.observe(i);const W=()=>{I||(I=!0,t!==null&&(cancelAnimationFrame(t),t=null),B.disconnect(),window.removeEventListener("pointermove",G),window.removeEventListener("resize",D),window.removeEventListener("pagehide",N),window.removeEventListener("pageshow",J),u.dispose(),h.dispose(),d.dispose(),m.dispose(),v.dispose(),y.dispose(),e.dispose())},N=C=>{if(C.persisted){T=!0,t!==null&&(cancelAnimationFrame(t),t=null);return}W()},J=C=>{C.persisted&&!I&&(T=!1,D(),R&&t===null&&V())};window.addEventListener("pagehide",N),window.addEventListener("pageshow",J);function V(){if(!R||T||I){t=null;return}const C=(performance.now()-O)*.001;x+=(E-x)*.05,M+=(b-M)*.05,f.rotation.z=C*.14+x*.25,_.rotation.z=-C*.18-M*.2,c.rotation.y=x*.18,c.rotation.x=-M*.12,S.rotation.y=C*.08,e.render(r,a),t=requestAnimationFrame(V)}V()}function nL(){if(cs()||window.matchMedia("(pointer: coarse)").matches)return;const i=document.querySelector("[data-runway-coverflow]");if(!i||i.dataset.coverflowBound==="1")return;i.dataset.coverflowBound="1";const e=Array.from(i.querySelectorAll("[data-coverflow-item]"));if(!e.length)return;let t=null;const n=()=>{t=null;const s=i.getBoundingClientRect();if(!s.width)return;const o=s.left+s.width*.5,a=Math.max(s.width*.54,1);e.forEach(l=>{const c=l.getBoundingClientRect(),h=(c.left+c.width*.5-o)/a,f=Math.max(-1,Math.min(1,h)),d=Math.abs(f),m=-f*12,_=(1-d)*22-10,p=1-d*.055;l.style.transform=`perspective(1200px) rotateY(${m.toFixed(2)}deg) translateZ(${_.toFixed(1)}px) scale(${p.toFixed(3)})`})},r=()=>{t===null&&(t=requestAnimationFrame(n))};i.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r,{passive:!0}),window.addEventListener("pagehide",s=>{s.persisted||(i.removeEventListener("scroll",r),window.removeEventListener("resize",r),t!==null&&cancelAnimationFrame(t))},{once:!0}),n()}function iL(){const i=document.querySelector("[data-shop-3d-stage]");if(!i||i.dataset.shopRunwayBound==="1")return;i.dataset.shopRunwayBound="1";const e=i.querySelector("[data-shop-3d-canvas]"),t=i.querySelector("[data-shop-3d-fallback]"),n=Array.from(i.querySelectorAll("[data-shop-3d-item]")),r=i.querySelector("[data-shop-3d-prev]"),s=i.querySelector("[data-shop-3d-next]"),o=i.querySelector("[data-shop-3d-title]"),a=i.querySelector("[data-shop-3d-price]"),l=i.querySelector("[data-shop-3d-link]"),c=i.querySelector("[data-shop-3d-counter]"),u=n.map(L=>({title:L.dataset.title||"",price:L.dataset.price||"",image:L.dataset.image||"",url:L.dataset.url||"#"}));if(!e||!u.length)return;const h=cs(),f=u.length,d=Math.PI*2/f;let m=0;const _=L=>{const $=(L%f+f)%f;m=$;const U=u[$];n.forEach((ie,xe)=>{const he=xe===$;ie.dataset.active=he?"1":"0",ie.setAttribute("aria-pressed",he?"true":"false")}),o&&(o.textContent=U.title),a&&(a.textContent=U.price),l&&l.setAttribute("href",Ko(U.url)),c&&(c.textContent=`${String($+1).padStart(2,"0")} / ${String(f).padStart(2,"0")}`);const te=t==null?void 0:t.querySelector("img");te&&t&&!t.classList.contains("hidden")&&(U.image&&(te.src=U.image),te.alt=U.title)};_(0);let p;try{p=new zu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{n.forEach((L,$)=>L.addEventListener("click",()=>_($))),r==null||r.addEventListener("click",()=>_(m-1)),s==null||s.addEventListener("click",()=>_(m+1));return}t&&t.classList.add("hidden");const g=new Al,v=qp(p);v&&(g.environment=v.texture,g.environmentIntensity=.8);const y=Yp(),S=Math.max(e.clientWidth,1),E=Math.max(e.clientHeight,1),b=new $n(39,S/E,.1,45);let x=S<540?6.8:5.75;b.position.set(0,.42,x),b.lookAt(0,.04,0),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),p.setSize(S,E),p.outputColorSpace=dn,p.toneMapping=Tl,p.toneMappingExposure=1.06,p.domElement.className="w-full h-full block",e.innerHTML="",e.appendChild(p.domElement),g.add(new Uu(16183526,.88));const M=new Ou(16774372,1.85);M.position.set(2.5,5,5.5),g.add(M);const R=new jr(11882543,2.3,14);R.position.set(-3.8,1.2,2.2),g.add(R);const T=new jr(14268812,2.4,14);T.position.set(3.8,1.8,-1.5),g.add(T);const I=[],O=[],G=[],D=L=>(I.push(L),L),B=L=>(O.push(L),L),W=B(new an({color:14268812,roughness:.2,metalness:.88})),N=B(new an({color:2235675,roughness:.42,metalness:.2})),J=new Xe(D(new Mi(3,3.2,.22,56)),B(new or({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));J.position.y=-1.45,g.add(J);const V=new Xe(D(new pn(3.04,.036,14,84)),W);V.rotation.x=Math.PI*.5,V.position.y=-1.33,g.add(V);const C=AS(D,B,y,{width:8.8,height:4.2,segX:S<540?20:38,segY:S<540?10:16,initialHex:"#B5502F"});C.mesh.position.set(0,.15,-2.1),g.add(C.mesh);const Z=new ln;Z.position.set(-1.32,0,1.48),g.add(Z);const Te=B(new or({color:11882543,roughness:.24,metalness:.45,clearcoat:.85,clearcoatRoughness:.12,sheen:.6})),Ie=new Xe(D(new Hp(.46,0)),Te);Z.add(Ie);const Q=new Xe(D(new pn(.7,.02,12,56)),W);Q.rotation.set(Math.PI*.32,Math.PI*.2,0),Z.add(Q);const _e=new Xe(D(new pn(.86,.015,10,56)),W);_e.rotation.set(-Math.PI*.28,Math.PI*.4,0),Z.add(_e);const Ce=new Xe(D(new pn(.62,.02,12,48)),W);Ce.rotation.x=Math.PI*.5,Ce.position.set(-1.32,-1.32,1.48),g.add(Ce);const be=new ln;be.position.set(.34,.06,-.22),g.add(be);const me=2.12,Le=new Xe(D(new pn(me,.036,14,84)),W);Le.rotation.x=Math.PI*.5,Le.position.y=1.24,be.add(Le);const lt=new Vp,Fe=[],Ve=[];let De=!1,ne=!1,Se=!0,de=null;const k=performance.now(),ge=()=>{De||p.render(g,b)};u.forEach((L,$)=>{const U=$*d,te=new ln;te.position.set(Math.sin(U)*me,0,Math.cos(U)*me),te.rotation.y=U;const ie=new ln;ie.position.set(0,1.24,0),te.add(ie);const xe=B(new an({color:16183526,roughness:.3,metalness:.05}));L.image&&lt.load(L.image,ve=>{if(De){ve.dispose();return}ve.colorSpace=dn,G.push(ve),xe.map=ve,xe.color.setHex(16777215),xe.needsUpdate=!0,h&&ge()});const he=$p(D,B,{width:1.48,height:1.94,brassMat:W,espressoMat:N,photoMat:xe,modelIndex:$,withHook:!0});he.group.position.set(0,-1.24,0),ie.add(he.group),Ve.push(ie),Fe.push(...he.hitMeshes),be.add(te)});let Be=0,Pe=0,He=!1,Je=0,Qe=0,F=!1;const et=["#B5502F","#5E6B3A","#D9B98C","#4A362C","#B5502F"];let $e=new rt("#B5502F");const qe=new dS,Ae=new Ne,it=L=>{const $=(L%f+f)%f,U=-$*d;Be+=wS(U,Be),_($);const te=et[$%et.length];$e.set(te),C.setColor(te,h),h&&(Te.color.copy($e),Pe=Be,be.rotation.y=Pe,ge())},ke=n.map((L,$)=>{const U=()=>{F=!0,it($)};return L.addEventListener("click",U),{btn:L,handler:U}}),Ke=()=>{F=!0,it(m-1)},P=()=>{F=!0,it(m+1)};r==null||r.addEventListener("click",Ke),s==null||s.addEventListener("click",P);const w=L=>{var $,U;He=!0,F=!0,Je=L.clientX,Qe=0,(U=($=p.domElement).setPointerCapture)==null||U.call($,L.pointerId)},q=L=>{if(!He)return;const $=L.clientX-Je;Je=L.clientX,Qe+=Math.abs($),Be+=$*.009,h&&(Pe=Be,be.rotation.y=Pe,ge())},pe=L=>{var $,U,te,ie,xe,he;if(He){if(He=!1,(U=($=p.domElement).releasePointerCapture)==null||U.call($,L.pointerId),Qe<7){const ve=p.domElement.getBoundingClientRect();if(ve.width&&ve.height){Ae.x=(L.clientX-ve.left)/ve.width*2-1,Ae.y=-((L.clientY-ve.top)/ve.height)*2+1,qe.setFromCamera(Ae,b);const se=(xe=(ie=(te=qe.intersectObjects(Fe,!1)[0])==null?void 0:te.object)==null?void 0:ie.userData)==null?void 0:xe.modelIndex;if(typeof se=="number"){if(se===m){const Re=Ko((he=u[m])==null?void 0:he.url);Re!=="#"&&(window.location.href=Re)}else it(se);return}}}it(Math.round(-Be/d))}};p.domElement.addEventListener("pointerdown",w),p.domElement.addEventListener("pointermove",q),p.domElement.addEventListener("pointerup",pe),p.domElement.addEventListener("pointercancel",pe);const le=()=>{if(De)return;const L=Math.max(e.clientWidth,1),$=Math.max(e.clientHeight,1);x=L<540?6.8:5.75,b.aspect=L/$,b.updateProjectionMatrix(),b.position.z=x,p.setSize(L,$),h&&ge()};window.addEventListener("resize",le,{passive:!0});const Me=new IntersectionObserver(L=>{var $;Se=!!(($=L[0])!=null&&$.isIntersecting),Se&&!ne&&!h&&!De&&de===null&&ye()},{threshold:.05});Me.observe(i);const Ee=()=>{De||(De=!0,de!==null&&(cancelAnimationFrame(de),de=null),Me.disconnect(),ke.forEach(({btn:L,handler:$})=>L.removeEventListener("click",$)),r==null||r.removeEventListener("click",Ke),s==null||s.removeEventListener("click",P),p.domElement.removeEventListener("pointerdown",w),p.domElement.removeEventListener("pointermove",q),p.domElement.removeEventListener("pointerup",pe),p.domElement.removeEventListener("pointercancel",pe),window.removeEventListener("resize",le),window.removeEventListener("pagehide",Y),window.removeEventListener("pageshow",re),I.forEach(L=>L.dispose()),O.forEach(L=>L.dispose()),G.forEach(L=>L.dispose()),y==null||y.dispose(),v==null||v.dispose(),p.dispose())},Y=L=>{if(L.persisted){ne=!0,de!==null&&(cancelAnimationFrame(de),de=null);return}Ee()},re=L=>{L.persisted&&!De&&(ne=!1,le(),Se&&!h&&de===null&&ye())};if(window.addEventListener("pagehide",Y),window.addEventListener("pageshow",re),h){ge();return}function ye(){if(!Se||ne||De){de=null;return}const L=(performance.now()-k)*.001;if(!He&&!F){Be-=.0024;const te=(Math.round(-Be/d)%f+f)%f;if(te!==m){_(te);const ie=et[te%et.length];$e.set(ie),C.setColor(ie)}}const $=Pe;Pe+=(Be-Pe)*.1;const U=Math.max(-.08,Math.min(.08,Pe-$));be.rotation.y=Pe,Ve.forEach((te,ie)=>{te.rotation.z=U*4.5+Math.sin(L*1.9+ie*1.2)*.032}),Te.color.lerp($e,.06),Ie.rotation.y=L*.72,Ie.rotation.x=Math.sin(L*.85)*.25,Z.position.y=Math.sin(L*1.55)*.06,Q.rotation.y=-L*.95,_e.rotation.x=L*.78,C.update(L,0,0),p.render(g,b),de=requestAnimationFrame(ye)}ye()}function rL(){K2(),eL(),iL(),tL(),j2(),nL(),Z2(),Q2(),J2(),ct.sort(),ct.refresh()}window.Alpine=Kd;window.gsap=Vt;Jw(Kd);Kd.start();function E_(){if(rL(),Zw(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&Vt.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&Vt.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})}document.readyState!=="loading"?E_():document.addEventListener("DOMContentLoaded",E_,{once:!0});
