function Tg(i,e){return function(){return i.apply(e,arguments)}}const{toString:RS}=Object.prototype,{getPrototypeOf:Rd}=Object,xu=(i=>e=>{const t=RS.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Wi=i=>(i=i.toLowerCase(),e=>xu(e)===i),Su=i=>e=>typeof e===i,{isArray:Qo}=Array,Qa=Su("undefined");function CS(i){return i!==null&&!Qa(i)&&i.constructor!==null&&!Qa(i.constructor)&&yi(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const Ag=Wi("ArrayBuffer");function PS(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&Ag(i.buffer),e}const LS=Su("string"),yi=Su("function"),Rg=Su("number"),yu=i=>i!==null&&typeof i=="object",DS=i=>i===!0||i===!1,bc=i=>{if(xu(i)!=="object")return!1;const e=Rd(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},IS=Wi("Date"),NS=Wi("File"),OS=Wi("Blob"),US=Wi("FileList"),FS=i=>yu(i)&&yi(i.pipe),BS=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||yi(i.append)&&((e=xu(i))==="formdata"||e==="object"&&yi(i.toString)&&i.toString()==="[object FormData]"))},zS=Wi("URLSearchParams"),[kS,HS,GS,VS]=["ReadableStream","Request","Response","Headers"].map(Wi),WS=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function El(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),Qo(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),o=s.length;let a;for(n=0;n<o;n++)a=s[n],e.call(null,i[a],a,i)}}function Cg(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const Ms=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Pg=i=>!Qa(i)&&i!==Ms;function qf(){const{caseless:i}=Pg(this)&&this||{},e={},t=(n,r)=>{const s=i&&Cg(e,r)||r;bc(e[s])&&bc(n)?e[s]=qf(e[s],n):bc(n)?e[s]=qf({},n):Qo(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&El(arguments[n],t);return e}const XS=(i,e,t,{allOwnKeys:n}={})=>(El(e,(r,s)=>{t&&yi(r)?i[s]=Tg(r,t):i[s]=r},{allOwnKeys:n}),i),qS=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),YS=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},$S=(i,e,t,n)=>{let r,s,o;const a={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)o=r[s],(!n||n(o,i,e))&&!a[o]&&(e[o]=i[o],a[o]=!0);i=t!==!1&&Rd(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},KS=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},JS=i=>{if(!i)return null;if(Qo(i))return i;let e=i.length;if(!Rg(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},ZS=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&Rd(Uint8Array)),QS=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},jS=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},ey=Wi("HTMLFormElement"),ty=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),nm=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),ny=Wi("RegExp"),Lg=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};El(t,(r,s)=>{let o;(o=e(r,s,i))!==!1&&(n[s]=o||r)}),Object.defineProperties(i,n)},iy=i=>{Lg(i,(e,t)=>{if(yi(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(yi(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},ry=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return Qo(i)?n(i):n(String(i).split(e)),t},sy=()=>{},oy=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function ay(i){return!!(i&&yi(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const ly=i=>{const e=new Array(10),t=(n,r)=>{if(yu(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=Qo(n)?[]:{};return El(n,(o,a)=>{const l=t(o,r+1);!Qa(l)&&(s[a]=l)}),e[r]=void 0,s}}return n};return t(i,0)},cy=Wi("AsyncFunction"),uy=i=>i&&(yu(i)||yi(i))&&yi(i.then)&&yi(i.catch),Dg=((i,e)=>i?setImmediate:e?((t,n)=>(Ms.addEventListener("message",({source:r,data:s})=>{r===Ms&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),Ms.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",yi(Ms.postMessage)),fy=typeof queueMicrotask<"u"?queueMicrotask.bind(Ms):typeof process<"u"&&process.nextTick||Dg,le={isArray:Qo,isArrayBuffer:Ag,isBuffer:CS,isFormData:BS,isArrayBufferView:PS,isString:LS,isNumber:Rg,isBoolean:DS,isObject:yu,isPlainObject:bc,isReadableStream:kS,isRequest:HS,isResponse:GS,isHeaders:VS,isUndefined:Qa,isDate:IS,isFile:NS,isBlob:OS,isRegExp:ny,isFunction:yi,isStream:FS,isURLSearchParams:zS,isTypedArray:ZS,isFileList:US,forEach:El,merge:qf,extend:XS,trim:WS,stripBOM:qS,inherits:YS,toFlatObject:$S,kindOf:xu,kindOfTest:Wi,endsWith:KS,toArray:JS,forEachEntry:QS,matchAll:jS,isHTMLForm:ey,hasOwnProperty:nm,hasOwnProp:nm,reduceDescriptors:Lg,freezeMethods:iy,toObjectSet:ry,toCamelCase:ty,noop:sy,toFiniteNumber:oy,findKey:Cg,global:Ms,isContextDefined:Pg,isSpecCompliantForm:ay,toJSONObject:ly,isAsyncFn:cy,isThenable:uy,setImmediate:Dg,asap:fy};function ut(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}le.inherits(ut,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:le.toJSONObject(this.config),code:this.code,status:this.status}}});const Ig=ut.prototype,Ng={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{Ng[i]={value:i}});Object.defineProperties(ut,Ng);Object.defineProperty(Ig,"isAxiosError",{value:!0});ut.from=(i,e,t,n,r,s)=>{const o=Object.create(Ig);return le.toFlatObject(i,o,function(l){return l!==Error.prototype},a=>a!=="isAxiosError"),ut.call(o,i.message,e,t,n,r),o.cause=i,o.name=i.name,s&&Object.assign(o,s),o};const hy=null;function Yf(i){return le.isPlainObject(i)||le.isArray(i)}function Og(i){return le.endsWith(i,"[]")?i.slice(0,-2):i}function im(i,e,t){return i?i.concat(e).map(function(r,s){return r=Og(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function dy(i){return le.isArray(i)&&!i.some(Yf)}const py=le.toFlatObject(le,{},null,function(e){return/^is[A-Z]/.test(e)});function Mu(i,e,t){if(!le.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=le.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(_,p){return!le.isUndefined(p[_])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,o=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&le.isSpecCompliantForm(e);if(!le.isFunction(r))throw new TypeError("visitor must be a function");function c(m){if(m===null)return"";if(le.isDate(m))return m.toISOString();if(!l&&le.isBlob(m))throw new ut("Blob is not supported. Use a Buffer instead.");return le.isArrayBuffer(m)||le.isTypedArray(m)?l&&typeof Blob=="function"?new Blob([m]):Buffer.from(m):m}function u(m,_,p){let g=m;if(m&&!p&&typeof m=="object"){if(le.endsWith(_,"{}"))_=n?_:_.slice(0,-2),m=JSON.stringify(m);else if(le.isArray(m)&&dy(m)||(le.isFileList(m)||le.endsWith(_,"[]"))&&(g=le.toArray(m)))return _=Og(_),g.forEach(function(M,S){!(le.isUndefined(M)||M===null)&&e.append(o===!0?im([_],S,s):o===null?_:_+"[]",c(M))}),!1}return Yf(m)?!0:(e.append(im(p,_,s),c(m)),!1)}const f=[],d=Object.assign(py,{defaultVisitor:u,convertValue:c,isVisitable:Yf});function h(m,_){if(!le.isUndefined(m)){if(f.indexOf(m)!==-1)throw Error("Circular reference detected in "+_.join("."));f.push(m),le.forEach(m,function(g,x){(!(le.isUndefined(g)||g===null)&&r.call(e,g,le.isString(x)?x.trim():x,_,d))===!0&&h(g,_?_.concat(x):[x])}),f.pop()}}if(!le.isObject(i))throw new TypeError("data must be an object");return h(i),e}function rm(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Cd(i,e){this._pairs=[],i&&Mu(i,this,e)}const Ug=Cd.prototype;Ug.append=function(e,t){this._pairs.push([e,t])};Ug.toString=function(e){const t=e?function(n){return e.call(this,n,rm)}:rm;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function my(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function Fg(i,e,t){if(!e)return i;const n=t&&t.encode||my;le.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=le.isURLSearchParams(e)?e.toString():new Cd(e,t).toString(n),s){const o=i.indexOf("#");o!==-1&&(i=i.slice(0,o)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class sm{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){le.forEach(this.handlers,function(n){n!==null&&e(n)})}}const Bg={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},gy=typeof URLSearchParams<"u"?URLSearchParams:Cd,_y=typeof FormData<"u"?FormData:null,vy=typeof Blob<"u"?Blob:null,xy={isBrowser:!0,classes:{URLSearchParams:gy,FormData:_y,Blob:vy},protocols:["http","https","file","blob","url","data"]},Pd=typeof window<"u"&&typeof document<"u",$f=typeof navigator=="object"&&navigator||void 0,Sy=Pd&&(!$f||["ReactNative","NativeScript","NS"].indexOf($f.product)<0),yy=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",My=Pd&&window.location.href||"http://localhost",Ey=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Pd,hasStandardBrowserEnv:Sy,hasStandardBrowserWebWorkerEnv:yy,navigator:$f,origin:My},Symbol.toStringTag,{value:"Module"})),Bn={...Ey,...xy};function wy(i,e){return Mu(i,new Bn.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return Bn.isNode&&le.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function by(i){return le.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function Ty(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function zg(i){function e(t,n,r,s){let o=t[s++];if(o==="__proto__")return!0;const a=Number.isFinite(+o),l=s>=t.length;return o=!o&&le.isArray(r)?r.length:o,l?(le.hasOwnProp(r,o)?r[o]=[r[o],n]:r[o]=n,!a):((!r[o]||!le.isObject(r[o]))&&(r[o]=[]),e(t,n,r[o],s)&&le.isArray(r[o])&&(r[o]=Ty(r[o])),!a)}if(le.isFormData(i)&&le.isFunction(i.entries)){const t={};return le.forEachEntry(i,(n,r)=>{e(by(n),r,t,0)}),t}return null}function Ay(i,e,t){if(le.isString(i))try{return(e||JSON.parse)(i),le.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const wl={transitional:Bg,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=le.isObject(e);if(s&&le.isHTMLForm(e)&&(e=new FormData(e)),le.isFormData(e))return r?JSON.stringify(zg(e)):e;if(le.isArrayBuffer(e)||le.isBuffer(e)||le.isStream(e)||le.isFile(e)||le.isBlob(e)||le.isReadableStream(e))return e;if(le.isArrayBufferView(e))return e.buffer;if(le.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let a;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return wy(e,this.formSerializer).toString();if((a=le.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return Mu(a?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),Ay(e)):e}],transformResponse:[function(e){const t=this.transitional||wl.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(le.isResponse(e)||le.isReadableStream(e))return e;if(e&&le.isString(e)&&(n&&!this.responseType||r)){const o=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(a){if(o)throw a.name==="SyntaxError"?ut.from(a,ut.ERR_BAD_RESPONSE,this,null,this.response):a}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Bn.classes.FormData,Blob:Bn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};le.forEach(["delete","get","head","post","put","patch"],i=>{wl.headers[i]={}});const Ry=le.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Cy=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(o){r=o.indexOf(":"),t=o.substring(0,r).trim().toLowerCase(),n=o.substring(r+1).trim(),!(!t||e[t]&&Ry[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},om=Symbol("internals");function ca(i){return i&&String(i).trim().toLowerCase()}function Tc(i){return i===!1||i==null?i:le.isArray(i)?i.map(Tc):String(i)}function Py(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const Ly=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function Vu(i,e,t,n,r){if(le.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!le.isString(e)){if(le.isString(n))return e.indexOf(n)!==-1;if(le.isRegExp(n))return n.test(e)}}function Dy(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function Iy(i,e){const t=le.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,o){return this[n].call(this,e,r,s,o)},configurable:!0})})}let ri=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(a,l,c){const u=ca(l);if(!u)throw new Error("header name must be a non-empty string");const f=le.findKey(r,u);(!f||r[f]===void 0||c===!0||c===void 0&&r[f]!==!1)&&(r[f||l]=Tc(a))}const o=(a,l)=>le.forEach(a,(c,u)=>s(c,u,l));if(le.isPlainObject(e)||e instanceof this.constructor)o(e,t);else if(le.isString(e)&&(e=e.trim())&&!Ly(e))o(Cy(e),t);else if(le.isHeaders(e))for(const[a,l]of e.entries())s(l,a,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=ca(e),e){const n=le.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return Py(r);if(le.isFunction(t))return t.call(this,r,n);if(le.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=ca(e),e){const n=le.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||Vu(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(o){if(o=ca(o),o){const a=le.findKey(n,o);a&&(!t||Vu(n,n[a],a,t))&&(delete n[a],r=!0)}}return le.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||Vu(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return le.forEach(this,(r,s)=>{const o=le.findKey(n,s);if(o){t[o]=Tc(r),delete t[s];return}const a=e?Dy(s):String(s).trim();a!==s&&delete t[s],t[a]=Tc(r),n[a]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return le.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&le.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[om]=this[om]={accessors:{}}).accessors,r=this.prototype;function s(o){const a=ca(o);n[a]||(Iy(r,o),n[a]=!0)}return le.isArray(e)?e.forEach(s):s(e),this}};ri.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);le.reduceDescriptors(ri.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});le.freezeMethods(ri);function Wu(i,e){const t=this||wl,n=e||t,r=ri.from(n.headers);let s=n.data;return le.forEach(i,function(a){s=a.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function kg(i){return!!(i&&i.__CANCEL__)}function jo(i,e,t){ut.call(this,i??"canceled",ut.ERR_CANCELED,e,t),this.name="CanceledError"}le.inherits(jo,ut,{__CANCEL__:!0});function Hg(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new ut("Request failed with status code "+t.status,[ut.ERR_BAD_REQUEST,ut.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function Ny(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function Oy(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,o;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];o||(o=c),t[r]=l,n[r]=c;let f=s,d=0;for(;f!==r;)d+=t[f++],f=f%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-o<e)return;const h=u&&c-u;return h?Math.round(d*1e3/h):void 0}}function Uy(i,e){let t=0,n=1e3/e,r,s;const o=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),f=u-t;f>=n?o(c,u):(r=c,s||(s=setTimeout(()=>{s=null,o(r)},n-f)))},()=>r&&o(r)]}const Yc=(i,e,t=3)=>{let n=0;const r=Oy(50,250);return Uy(s=>{const o=s.loaded,a=s.lengthComputable?s.total:void 0,l=o-n,c=r(l),u=o<=a;n=o;const f={loaded:o,total:a,progress:a?o/a:void 0,bytes:l,rate:c||void 0,estimated:c&&a&&u?(a-o)/c:void 0,event:s,lengthComputable:a!=null,[e?"download":"upload"]:!0};i(f)},t)},am=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},lm=i=>(...e)=>le.asap(()=>i(...e)),Fy=Bn.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,Bn.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(Bn.origin),Bn.navigator&&/(msie|trident)/i.test(Bn.navigator.userAgent)):()=>!0,By=Bn.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const o=[i+"="+encodeURIComponent(e)];le.isNumber(t)&&o.push("expires="+new Date(t).toGMTString()),le.isString(n)&&o.push("path="+n),le.isString(r)&&o.push("domain="+r),s===!0&&o.push("secure"),document.cookie=o.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function zy(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function ky(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function Gg(i,e,t){let n=!zy(e);return i&&n||t==!1?ky(i,e):e}const cm=i=>i instanceof ri?{...i}:i;function Bs(i,e){e=e||{};const t={};function n(c,u,f,d){return le.isPlainObject(c)&&le.isPlainObject(u)?le.merge.call({caseless:d},c,u):le.isPlainObject(u)?le.merge({},u):le.isArray(u)?u.slice():u}function r(c,u,f,d){if(le.isUndefined(u)){if(!le.isUndefined(c))return n(void 0,c,f,d)}else return n(c,u,f,d)}function s(c,u){if(!le.isUndefined(u))return n(void 0,u)}function o(c,u){if(le.isUndefined(u)){if(!le.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function a(c,u,f){if(f in e)return n(c,u);if(f in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:o,transformRequest:o,transformResponse:o,paramsSerializer:o,timeout:o,timeoutMessage:o,withCredentials:o,withXSRFToken:o,adapter:o,responseType:o,xsrfCookieName:o,xsrfHeaderName:o,onUploadProgress:o,onDownloadProgress:o,decompress:o,maxContentLength:o,maxBodyLength:o,beforeRedirect:o,transport:o,httpAgent:o,httpsAgent:o,cancelToken:o,socketPath:o,responseEncoding:o,validateStatus:a,headers:(c,u,f)=>r(cm(c),cm(u),f,!0)};return le.forEach(Object.keys(Object.assign({},i,e)),function(u){const f=l[u]||r,d=f(i[u],e[u],u);le.isUndefined(d)&&f!==a||(t[u]=d)}),t}const Vg=i=>{const e=Bs({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:o,auth:a}=e;e.headers=o=ri.from(o),e.url=Fg(Gg(e.baseURL,e.url),i.params,i.paramsSerializer),a&&o.set("Authorization","Basic "+btoa((a.username||"")+":"+(a.password?unescape(encodeURIComponent(a.password)):"")));let l;if(le.isFormData(t)){if(Bn.hasStandardBrowserEnv||Bn.hasStandardBrowserWebWorkerEnv)o.setContentType(void 0);else if((l=o.getContentType())!==!1){const[c,...u]=l?l.split(";").map(f=>f.trim()).filter(Boolean):[];o.setContentType([c||"multipart/form-data",...u].join("; "))}}if(Bn.hasStandardBrowserEnv&&(n&&le.isFunction(n)&&(n=n(e)),n||n!==!1&&Fy(e.url))){const c=r&&s&&By.read(s);c&&o.set(r,c)}return e},Hy=typeof XMLHttpRequest<"u",Gy=Hy&&function(i){return new Promise(function(t,n){const r=Vg(i);let s=r.data;const o=ri.from(r.headers).normalize();let{responseType:a,onUploadProgress:l,onDownloadProgress:c}=r,u,f,d,h,m;function _(){h&&h(),m&&m(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function g(){if(!p)return;const M=ri.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),E={data:!a||a==="text"||a==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:M,config:i,request:p};Hg(function(v){t(v),_()},function(v){n(v),_()},E),p=null}"onloadend"in p?p.onloadend=g:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(g)},p.onabort=function(){p&&(n(new ut("Request aborted",ut.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new ut("Network Error",ut.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const E=r.transitional||Bg;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new ut(S,E.clarifyTimeoutError?ut.ETIMEDOUT:ut.ECONNABORTED,i,p)),p=null},s===void 0&&o.setContentType(null),"setRequestHeader"in p&&le.forEach(o.toJSON(),function(S,E){p.setRequestHeader(E,S)}),le.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),a&&a!=="json"&&(p.responseType=r.responseType),c&&([d,m]=Yc(c,!0),p.addEventListener("progress",d)),l&&p.upload&&([f,h]=Yc(l),p.upload.addEventListener("progress",f),p.upload.addEventListener("loadend",h)),(r.cancelToken||r.signal)&&(u=M=>{p&&(n(!M||M.type?new jo(null,i,p):M),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const x=Ny(r.url);if(x&&Bn.protocols.indexOf(x)===-1){n(new ut("Unsupported protocol "+x+":",ut.ERR_BAD_REQUEST,i));return}p.send(s||null)})},Vy=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,a();const u=c instanceof Error?c:this.reason;n.abort(u instanceof ut?u:new jo(u instanceof Error?u.message:u))}};let o=e&&setTimeout(()=>{o=null,s(new ut(`timeout ${e} of ms exceeded`,ut.ETIMEDOUT))},e);const a=()=>{i&&(o&&clearTimeout(o),o=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>le.asap(a),l}},Wy=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},Xy=async function*(i,e){for await(const t of qy(i))yield*Wy(t,e)},qy=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},um=(i,e,t,n)=>{const r=Xy(i,e);let s=0,o,a=l=>{o||(o=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){a(),l.close();return}let f=u.byteLength;if(t){let d=s+=f;t(d)}l.enqueue(new Uint8Array(u))}catch(c){throw a(c),c}},cancel(l){return a(l),r.return()}},{highWaterMark:2})},Eu=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",Wg=Eu&&typeof ReadableStream=="function",Yy=Eu&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),Xg=(i,...e)=>{try{return!!i(...e)}catch{return!1}},$y=Wg&&Xg(()=>{let i=!1;const e=new Request(Bn.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),fm=64*1024,Kf=Wg&&Xg(()=>le.isReadableStream(new Response("").body)),$c={stream:Kf&&(i=>i.body)};Eu&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!$c[e]&&($c[e]=le.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new ut(`Response type '${e}' is not supported`,ut.ERR_NOT_SUPPORT,n)})})})(new Response);const Ky=async i=>{if(i==null)return 0;if(le.isBlob(i))return i.size;if(le.isSpecCompliantForm(i))return(await new Request(Bn.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(le.isArrayBufferView(i)||le.isArrayBuffer(i))return i.byteLength;if(le.isURLSearchParams(i)&&(i=i+""),le.isString(i))return(await Yy(i)).byteLength},Jy=async(i,e)=>{const t=le.toFiniteNumber(i.getContentLength());return t??Ky(e)},Zy=Eu&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:o,onDownloadProgress:a,onUploadProgress:l,responseType:c,headers:u,withCredentials:f="same-origin",fetchOptions:d}=Vg(i);c=c?(c+"").toLowerCase():"text";let h=Vy([r,s&&s.toAbortSignal()],o),m;const _=h&&h.unsubscribe&&(()=>{h.unsubscribe()});let p;try{if(l&&$y&&t!=="get"&&t!=="head"&&(p=await Jy(u,n))!==0){let E=new Request(e,{method:"POST",body:n,duplex:"half"}),w;if(le.isFormData(n)&&(w=E.headers.get("content-type"))&&u.setContentType(w),E.body){const[v,y]=am(p,Yc(lm(l)));n=um(E.body,fm,v,y)}}le.isString(f)||(f=f?"include":"omit");const g="credentials"in Request.prototype;m=new Request(e,{...d,signal:h,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:g?f:void 0});let x=await fetch(m);const M=Kf&&(c==="stream"||c==="response");if(Kf&&(a||M&&_)){const E={};["status","statusText","headers"].forEach(R=>{E[R]=x[R]});const w=le.toFiniteNumber(x.headers.get("content-length")),[v,y]=a&&am(w,Yc(lm(a),!0))||[];x=new Response(um(x.body,fm,v,()=>{y&&y(),_&&_()}),E)}c=c||"text";let S=await $c[le.findKey($c,c)||"text"](x,i);return!M&&_&&_(),await new Promise((E,w)=>{Hg(E,w,{data:S,headers:ri.from(x.headers),status:x.status,statusText:x.statusText,config:i,request:m})})}catch(g){throw _&&_(),g&&g.name==="TypeError"&&/fetch/i.test(g.message)?Object.assign(new ut("Network Error",ut.ERR_NETWORK,i,m),{cause:g.cause||g}):ut.from(g,g&&g.code,i,m)}}),Jf={http:hy,xhr:Gy,fetch:Zy};le.forEach(Jf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const hm=i=>`- ${i}`,Qy=i=>le.isFunction(i)||i===null||i===!1,qg={getAdapter:i=>{i=le.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let o;if(n=t,!Qy(t)&&(n=Jf[(o=String(t)).toLowerCase()],n===void 0))throw new ut(`Unknown adapter '${o}'`);if(n)break;r[o||"#"+s]=n}if(!n){const s=Object.entries(r).map(([a,l])=>`adapter ${a} `+(l===!1?"is not supported by the environment":"is not available in the build"));let o=e?s.length>1?`since :
`+s.map(hm).join(`
`):" "+hm(s[0]):"as no adapter specified";throw new ut("There is no suitable adapter to dispatch the request "+o,"ERR_NOT_SUPPORT")}return n},adapters:Jf};function Xu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new jo(null,i)}function dm(i){return Xu(i),i.headers=ri.from(i.headers),i.data=Wu.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),qg.getAdapter(i.adapter||wl.adapter)(i).then(function(n){return Xu(i),n.data=Wu.call(i,i.transformResponse,n),n.headers=ri.from(n.headers),n},function(n){return kg(n)||(Xu(i),n&&n.response&&(n.response.data=Wu.call(i,i.transformResponse,n.response),n.response.headers=ri.from(n.response.headers))),Promise.reject(n)})}const Yg="1.8.1",wu={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{wu[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const pm={};wu.transitional=function(e,t,n){function r(s,o){return"[Axios v"+Yg+"] Transitional option '"+s+"'"+o+(n?". "+n:"")}return(s,o,a)=>{if(e===!1)throw new ut(r(o," has been removed"+(t?" in "+t:"")),ut.ERR_DEPRECATED);return t&&!pm[o]&&(pm[o]=!0,console.warn(r(o," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,o,a):!0}};wu.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function jy(i,e,t){if(typeof i!="object")throw new ut("options must be an object",ut.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],o=e[s];if(o){const a=i[s],l=a===void 0||o(a,s,i);if(l!==!0)throw new ut("option "+s+" must be "+l,ut.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new ut("Unknown option "+s,ut.ERR_BAD_OPTION)}}const Ac={assertOptions:jy,validators:wu},qi=Ac.validators;let Ts=class{constructor(e){this.defaults=e,this.interceptors={request:new sm,response:new sm}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Bs(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&Ac.assertOptions(n,{silentJSONParsing:qi.transitional(qi.boolean),forcedJSONParsing:qi.transitional(qi.boolean),clarifyTimeoutError:qi.transitional(qi.boolean)},!1),r!=null&&(le.isFunction(r)?t.paramsSerializer={serialize:r}:Ac.assertOptions(r,{encode:qi.function,serialize:qi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Ac.assertOptions(t,{baseUrl:qi.spelling("baseURL"),withXsrfToken:qi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let o=s&&le.merge(s.common,s[t.method]);s&&le.forEach(["delete","get","head","post","put","patch","common"],m=>{delete s[m]}),t.headers=ri.concat(o,s);const a=[];let l=!0;this.interceptors.request.forEach(function(_){typeof _.runWhen=="function"&&_.runWhen(t)===!1||(l=l&&_.synchronous,a.unshift(_.fulfilled,_.rejected))});const c=[];this.interceptors.response.forEach(function(_){c.push(_.fulfilled,_.rejected)});let u,f=0,d;if(!l){const m=[dm.bind(this),void 0];for(m.unshift.apply(m,a),m.push.apply(m,c),d=m.length,u=Promise.resolve(t);f<d;)u=u.then(m[f++],m[f++]);return u}d=a.length;let h=t;for(f=0;f<d;){const m=a[f++],_=a[f++];try{h=m(h)}catch(p){_.call(this,p);break}}try{u=dm.call(this,h)}catch(m){return Promise.reject(m)}for(f=0,d=c.length;f<d;)u=u.then(c[f++],c[f++]);return u}getUri(e){e=Bs(this.defaults,e);const t=Gg(e.baseURL,e.url,e.allowAbsoluteUrls);return Fg(t,e.params,e.paramsSerializer)}};le.forEach(["delete","get","head","options"],function(e){Ts.prototype[e]=function(t,n){return this.request(Bs(n||{},{method:e,url:t,data:(n||{}).data}))}});le.forEach(["post","put","patch"],function(e){function t(n){return function(s,o,a){return this.request(Bs(a||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:o}))}}Ts.prototype[e]=t(),Ts.prototype[e+"Form"]=t(!0)});let eM=class $g{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const o=new Promise(a=>{n.subscribe(a),s=a}).then(r);return o.cancel=function(){n.unsubscribe(s)},o},e(function(s,o,a){n.reason||(n.reason=new jo(s,o,a),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new $g(function(r){e=r}),cancel:e}}};function tM(i){return function(t){return i.apply(null,t)}}function nM(i){return le.isObject(i)&&i.isAxiosError===!0}const Zf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(Zf).forEach(([i,e])=>{Zf[e]=i});function Kg(i){const e=new Ts(i),t=Tg(Ts.prototype.request,e);return le.extend(t,Ts.prototype,e,{allOwnKeys:!0}),le.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return Kg(Bs(i,r))},t}const rn=Kg(wl);rn.Axios=Ts;rn.CanceledError=jo;rn.CancelToken=eM;rn.isCancel=kg;rn.VERSION=Yg;rn.toFormData=Mu;rn.AxiosError=ut;rn.Cancel=rn.CanceledError;rn.all=function(e){return Promise.all(e)};rn.spread=tM;rn.isAxiosError=nM;rn.mergeConfig=Bs;rn.AxiosHeaders=ri;rn.formToJSON=i=>zg(le.isHTMLForm(i)?new FormData(i):i);rn.getAdapter=qg.getAdapter;rn.HttpStatusCode=Zf;rn.default=rn;const{Axios:fL,AxiosError:hL,CanceledError:dL,isCancel:pL,CancelToken:mL,VERSION:gL,all:_L,Cancel:vL,isAxiosError:xL,spread:SL,toFormData:yL,AxiosHeaders:ML,HttpStatusCode:EL,formToJSON:wL,getAdapter:bL,mergeConfig:TL}=rn;window.axios=rn;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var Qf=!1,jf=!1,As=[],eh=-1;function iM(i){rM(i)}function rM(i){As.includes(i)||As.push(i),oM()}function sM(i){let e=As.indexOf(i);e!==-1&&e>eh&&As.splice(e,1)}function oM(){!jf&&!Qf&&(Qf=!0,queueMicrotask(aM))}function aM(){Qf=!1,jf=!0;for(let i=0;i<As.length;i++)As[i](),eh=i;As.length=0,eh=-1,jf=!1}var ea,$s,ta,Jg,th=!0;function lM(i){th=!1,i(),th=!0}function cM(i){ea=i.reactive,ta=i.release,$s=e=>i.effect(e,{scheduler:t=>{th?iM(t):t()}}),Jg=i.raw}function mm(i){$s=i}function uM(i){let e=()=>{};return[n=>{let r=$s(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),ta(r))},r},()=>{e()}]}function Zg(i,e){let t=!0,n,r=$s(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>ta(r)}var Qg=[],jg=[],e_=[];function fM(i){e_.push(i)}function Ld(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,jg.push(e))}function t_(i){Qg.push(i)}function n_(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function i_(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function hM(i){var e,t;for((e=i._x_effects)==null||e.forEach(sM);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var Dd=new MutationObserver(Ud),Id=!1;function Nd(){Dd.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Id=!0}function r_(){dM(),Dd.disconnect(),Id=!1}var ua=[];function dM(){let i=Dd.takeRecords();ua.push(()=>i.length>0&&Ud(i));let e=ua.length;queueMicrotask(()=>{if(ua.length===e)for(;ua.length>0;)ua.shift()()})}function Kt(i){if(!Id)return i();r_();let e=i();return Nd(),e}var Od=!1,Kc=[];function pM(){Od=!0}function mM(){Od=!1,Ud(Kc),Kc=[]}function Ud(i){if(Od){Kc=Kc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(o=>{o.nodeType===1&&o._x_marker&&t.add(o)}),i[s].addedNodes.forEach(o=>{if(o.nodeType===1){if(t.has(o)){t.delete(o);return}o._x_marker||e.push(o)}})),i[s].type==="attributes")){let o=i[s].target,a=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(o)||n.set(o,[]),n.get(o).push({name:a,value:o.getAttribute(a)})},u=()=>{r.has(o)||r.set(o,[]),r.get(o).push(a)};o.hasAttribute(a)&&l===null?c():o.hasAttribute(a)?(u(),c()):u()}r.forEach((s,o)=>{i_(o,s)}),n.forEach((s,o)=>{Qg.forEach(a=>a(o,s))});for(let s of t)e.some(o=>o.contains(s))||jg.forEach(o=>o(s));for(let s of e)s.isConnected&&e_.forEach(o=>o(s));e=null,t=null,n=null,r=null}function s_(i){return Tl(Bo(i))}function bl(i,e,t){return i._x_dataStack=[e,...Bo(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function Bo(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?Bo(i.host):i.parentNode?Bo(i.parentNode):[]}function Tl(i){return new Proxy({objects:i},gM)}var gM={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?_M:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(o=>Object.prototype.hasOwnProperty.call(o,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function _M(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function o_(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:o,enumerable:a}])=>{if(a===!1||o===void 0||typeof o=="object"&&o!==null&&o.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof o=="object"&&o!==null&&o._x_interceptor?n[s]=o.initialize(i,l,s):e(o)&&o!==n&&!(o instanceof Element)&&t(o,l)})};return t(i)}function a_(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>vM(n,r),o=>nh(n,r,o),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,o,a)=>{let l=n.initialize(s,o,a);return t.initialValue=l,r(s,o,a)}}else t.initialValue=n;return t}}function vM(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function nh(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),nh(i[e[0]],e.slice(1),t)}}var l_={};function Xi(i,e){l_[i]=e}function ih(i,e){let t=xM(e);return Object.entries(l_).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function xM(i){let[e,t]=p_(i),n={interceptor:a_,...e};return Ld(i,t),n}function SM(i,e,t,...n){try{return t(...n)}catch(r){ja(r,i,e)}}function ja(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var Rc=!0;function c_(i){let e=Rc;Rc=!1;let t=i();return Rc=e,t}function Rs(i,e,t={}){let n;return Qn(i,e)(r=>n=r,t),n}function Qn(...i){return u_(...i)}var u_=f_;function yM(i){u_=i}function f_(i,e){let t={};ih(t,i);let n=[t,...Bo(i)],r=typeof e=="function"?MM(n,e):wM(n,e,i);return SM.bind(null,i,e,r)}function MM(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(Tl([n,...i]),r);Jc(t,s)}}var qu={};function EM(i,e){if(qu[i])return qu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let o=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(o,"name",{value:`[Alpine] ${i}`}),o}catch(o){return ja(o,e,i),Promise.resolve()}})();return qu[i]=s,s}function wM(i,e,t){let n=EM(e,t);return(r=()=>{},{scope:s={},params:o=[]}={})=>{n.result=void 0,n.finished=!1;let a=Tl([s,...i]);if(typeof n=="function"){let l=n(n,a).catch(c=>ja(c,t,e));n.finished?(Jc(r,n.result,a,o,t),n.result=void 0):l.then(c=>{Jc(r,c,a,o,t)}).catch(c=>ja(c,t,e)).finally(()=>n.result=void 0)}}}function Jc(i,e,t,n,r){if(Rc&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(o=>Jc(i,o,t,n)).catch(o=>ja(o,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var Fd="x-";function na(i=""){return Fd+i}function bM(i){Fd=i}var Zc={};function cn(i,e){return Zc[i]=e,{before(t){if(!Zc[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=Es.indexOf(t);Es.splice(n>=0?n:Es.indexOf("DEFAULT"),0,i)}}}function TM(i){return Object.keys(Zc).includes(i)}function Bd(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([a,l])=>({name:a,value:l})),o=h_(s);s=s.map(a=>o.find(l=>l.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),e=e.concat(s)}let n={};return e.map(__((s,o)=>n[s]=o)).filter(x_).map(CM(n,t)).sort(PM).map(s=>RM(i,s))}function h_(i){return Array.from(i).map(__()).filter(e=>!x_(e))}var rh=!1,Ea=new Map,d_=Symbol();function AM(i){rh=!0;let e=Symbol();d_=e,Ea.set(e,[]);let t=()=>{for(;Ea.get(e).length;)Ea.get(e).shift()();Ea.delete(e)},n=()=>{rh=!1,t()};i(t),n()}function p_(i){let e=[],t=a=>e.push(a),[n,r]=uM(i);return e.push(r),[{Alpine:Al,effect:n,cleanup:t,evaluateLater:Qn.bind(Qn,i),evaluate:Rs.bind(Rs,i)},()=>e.forEach(a=>a())]}function RM(i,e){let t=()=>{},n=Zc[e.type]||t,[r,s]=p_(i);n_(i,e.original,s);let o=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),rh?Ea.get(d_).push(n):n())};return o.runCleanups=s,o}var m_=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),g_=i=>i;function __(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=v_.reduce((s,o)=>o(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var v_=[];function zd(i){v_.push(i)}function x_({name:i}){return S_().test(i)}var S_=()=>new RegExp(`^${Fd}([^:^.]+)\\b`);function CM(i,e){return({name:t,value:n})=>{let r=t.match(S_()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),o=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],a=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:o.map(l=>l.replace(".","")),expression:n,original:a}}}var sh="DEFAULT",Es=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",sh,"teleport"];function PM(i,e){let t=Es.indexOf(i.type)===-1?sh:i.type,n=Es.indexOf(e.type)===-1?sh:e.type;return Es.indexOf(t)-Es.indexOf(n)}function Na(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function zs(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>zs(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)zs(n,e),n=n.nextElementSibling}function Ci(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var gm=!1;function LM(){gm&&Ci("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),gm=!0,document.body||Ci("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),Na(document,"alpine:init"),Na(document,"alpine:initializing"),Nd(),fM(e=>Ar(e,zs)),Ld(e=>ra(e)),t_((e,t)=>{Bd(e,t).forEach(n=>n())});let i=e=>!bu(e.parentElement,!0);Array.from(document.querySelectorAll(E_().join(","))).filter(i).forEach(e=>{Ar(e)}),Na(document,"alpine:initialized"),setTimeout(()=>{OM()})}var kd=[],y_=[];function M_(){return kd.map(i=>i())}function E_(){return kd.concat(y_).map(i=>i())}function w_(i){kd.push(i)}function b_(i){y_.push(i)}function bu(i,e=!1){return ia(i,t=>{if((e?E_():M_()).some(r=>t.matches(r)))return!0})}function ia(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return ia(i.parentElement,e)}}function DM(i){return M_().some(e=>i.matches(e))}var T_=[];function IM(i){T_.push(i)}var NM=1;function Ar(i,e=zs,t=()=>{}){ia(i,n=>n._x_ignore)||AM(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),T_.forEach(s=>s(n,r)),Bd(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=NM++),n._x_ignore&&r())})})}function ra(i,e=zs){e(i,t=>{hM(t),i_(t),delete t._x_marker})}function OM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{TM(t)||n.some(r=>{if(document.querySelector(r))return Ci(`found "${r}", but missing ${e} plugin`),!0})})}var oh=[],Hd=!1;function Gd(i=()=>{}){return queueMicrotask(()=>{Hd||setTimeout(()=>{ah()})}),new Promise(e=>{oh.push(()=>{i(),e()})})}function ah(){for(Hd=!1;oh.length;)oh.shift()()}function UM(){Hd=!0}function Vd(i,e){return Array.isArray(e)?_m(i,e.join(" ")):typeof e=="object"&&e!==null?FM(i,e):typeof e=="function"?Vd(i,e()):_m(i,e)}function _m(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function FM(i,e){let t=a=>a.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([a,l])=>l?t(a):!1).filter(Boolean),r=Object.entries(e).flatMap(([a,l])=>l?!1:t(a)).filter(Boolean),s=[],o=[];return r.forEach(a=>{i.classList.contains(a)&&(i.classList.remove(a),o.push(a))}),n.forEach(a=>{i.classList.contains(a)||(i.classList.add(a),s.push(a))}),()=>{o.forEach(a=>i.classList.add(a)),s.forEach(a=>i.classList.remove(a))}}function Tu(i,e){return typeof e=="object"&&e!==null?BM(i,e):zM(i,e)}function BM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=kM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{Tu(i,t)}}function zM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function kM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function lh(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}cn("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?GM(i,t,e):HM(i,n,e))});function HM(i,e,t){A_(i,Vd,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function GM(i,e,t){A_(i,Tu);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((g,x)=>x<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((g,x)=>x>e.indexOf("out")));let o=!e.includes("opacity")&&!e.includes("scale"),a=o||e.includes("opacity"),l=o||e.includes("scale"),c=a?0:1,u=l?fa(e,"scale",95)/100:1,f=fa(e,"delay",0)/1e3,d=fa(e,"origin","center"),h="opacity, transform",m=fa(e,"duration",150)/1e3,_=fa(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${m}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${_}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function A_(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){ch(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){ch(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((o,a)=>{i._x_transition.out(()=>{},()=>o(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>a({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let o=R_(i);o?(o._x_hideChildren||(o._x_hideChildren=[]),o._x_hideChildren.push(i)):r(()=>{let a=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(a)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};a(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function R_(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:R_(e)}function ch(i,e,{during:t,start:n,end:r}={},s=()=>{},o=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),o();return}let a,l,c;VM(i,{start(){a=e(i,n)},during(){l=e(i,t)},before:s,end(){a(),c=e(i,r)},after:o,cleanup(){l(),c()}})}function VM(i,e){let t,n,r,s=lh(()=>{Kt(()=>{t=!0,n||e.before(),r||(e.end(),ah()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(o){this.beforeCancels.push(o)},cancel:lh(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},Kt(()=>{e.start(),e.during()}),UM(),requestAnimationFrame(()=>{if(t)return;let o=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,a=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;o===0&&(o=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),Kt(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||(Kt(()=>{e.end()}),ah(),setTimeout(i._x_transitioning.finish,o+a),r=!0)})})}function fa(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var ts=!1;function ls(i,e=()=>{}){return(...t)=>ts?e(...t):i(...t)}function WM(i){return(...e)=>ts&&i(...e)}var C_=[];function Au(i){C_.push(i)}function XM(i,e){C_.forEach(t=>t(i,e)),ts=!0,P_(()=>{Ar(e,(t,n)=>{n(t,()=>{})})}),ts=!1}var uh=!1;function qM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),ts=!0,uh=!0,P_(()=>{YM(e)}),ts=!1,uh=!1}function YM(i){let e=!1;Ar(i,(n,r)=>{zs(n,(s,o)=>{if(e&&DM(s))return o();e=!0,r(s,o)})})}function P_(i){let e=$s;mm((t,n)=>{let r=e(t);return ta(r),()=>{}}),i(),mm(e)}function L_(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=ea({})),i._x_bindings[e]=t,e=n.includes("camel")?tE(e):e,e){case"value":$M(i,t);break;case"style":JM(i,t);break;case"class":KM(i,t);break;case"selected":case"checked":ZM(i,e,t);break;default:D_(i,e,t);break}}function $M(i,e){if(O_(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=Cc(i.value)===e:i.checked=vm(i.value,e));else if(Wd(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>vm(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")eE(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function KM(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=Vd(i,e)}function JM(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=Tu(i,e)}function ZM(i,e,t){D_(i,e,t),jM(i,e,t)}function D_(i,e,t){[null,void 0,!1].includes(t)&&iE(e)?i.removeAttribute(e):(I_(e)&&(t=e),QM(i,e,t))}function QM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function jM(i,e,t){i[e]!==t&&(i[e]=t)}function eE(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function tE(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function vm(i,e){return i==e}function Cc(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var nE=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function I_(i){return nE.has(i)}function iE(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function rE(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:N_(i,e,t)}function sE(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,c_(()=>Rs(i,r.expression))}return N_(i,e,t)}function N_(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:I_(e)?!![e,"true"].includes(n):n}function Wd(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function O_(i){return i.type==="radio"||i.localName==="ui-radio"}function U_(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function F_(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function B_({get:i,set:e},{get:t,set:n}){let r=!0,s,o=$s(()=>{let a=i(),l=t();if(r)n(Yu(a)),r=!1;else{let c=JSON.stringify(a),u=JSON.stringify(l);c!==s?n(Yu(a)):c!==u&&e(Yu(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{ta(o)}}function Yu(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function oE(i){(Array.isArray(i)?i:[i]).forEach(t=>t(Al))}var vs={},xm=!1;function aE(i,e){if(xm||(vs=ea(vs),xm=!0),e===void 0)return vs[i];vs[i]=e,o_(vs[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&vs[i].init()}function lE(){return vs}var z_={};function cE(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?k_(i,t()):(z_[i]=t,()=>{})}function uE(i){return Object.entries(z_).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function k_(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([o,a])=>({name:o,value:a})),s=h_(r);return r=r.map(o=>s.find(a=>a.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),Bd(i,r,t).map(o=>{n.push(o.runCleanups),o()}),()=>{for(;n.length;)n.pop()()}}var H_={};function fE(i,e){H_[i]=e}function hE(i,e){return Object.entries(H_).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var dE={get reactive(){return ea},get release(){return ta},get effect(){return $s},get raw(){return Jg},version:"3.14.8",flushAndStopDeferringMutations:mM,dontAutoEvaluateFunctions:c_,disableEffectScheduling:lM,startObservingMutations:Nd,stopObservingMutations:r_,setReactivityEngine:cM,onAttributeRemoved:n_,onAttributesAdded:t_,closestDataStack:Bo,skipDuringClone:ls,onlyDuringClone:WM,addRootSelector:w_,addInitSelector:b_,interceptClone:Au,addScopeToNode:bl,deferMutations:pM,mapAttributes:zd,evaluateLater:Qn,interceptInit:IM,setEvaluator:yM,mergeProxies:Tl,extractProp:sE,findClosest:ia,onElRemoved:Ld,closestRoot:bu,destroyTree:ra,interceptor:a_,transition:ch,setStyles:Tu,mutateDom:Kt,directive:cn,entangle:B_,throttle:F_,debounce:U_,evaluate:Rs,initTree:Ar,nextTick:Gd,prefixed:na,prefix:bM,plugin:oE,magic:Xi,store:aE,start:LM,clone:qM,cloneNode:XM,bound:rE,$data:s_,watch:Zg,walk:zs,data:fE,bind:cE},Al=dE;function pE(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var mE=Object.freeze({}),gE=Object.prototype.hasOwnProperty,Ru=(i,e)=>gE.call(i,e),Cs=Array.isArray,Oa=i=>G_(i)==="[object Map]",_E=i=>typeof i=="string",Xd=i=>typeof i=="symbol",Cu=i=>i!==null&&typeof i=="object",vE=Object.prototype.toString,G_=i=>vE.call(i),V_=i=>G_(i).slice(8,-1),qd=i=>_E(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,xE=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},SE=xE(i=>i.charAt(0).toUpperCase()+i.slice(1)),W_=(i,e)=>i!==e&&(i===i||e===e),fh=new WeakMap,ha=[],Ki,Ps=Symbol("iterate"),hh=Symbol("Map key iterate");function yE(i){return i&&i._isEffect===!0}function ME(i,e=mE){yE(i)&&(i=i.raw);const t=bE(i,e);return e.lazy||t(),t}function EE(i){i.active&&(X_(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var wE=0;function bE(i,e){const t=function(){if(!t.active)return i();if(!ha.includes(t)){X_(t);try{return AE(),ha.push(t),Ki=t,i()}finally{ha.pop(),q_(),Ki=ha[ha.length-1]}}};return t.id=wE++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function X_(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var zo=!0,Yd=[];function TE(){Yd.push(zo),zo=!1}function AE(){Yd.push(zo),zo=!0}function q_(){const i=Yd.pop();zo=i===void 0?!0:i}function Vi(i,e,t){if(!zo||Ki===void 0)return;let n=fh.get(i);n||fh.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has(Ki)||(r.add(Ki),Ki.deps.push(r),Ki.options.onTrack&&Ki.options.onTrack({effect:Ki,target:i,type:e,key:t}))}function ns(i,e,t,n,r,s){const o=fh.get(i);if(!o)return;const a=new Set,l=u=>{u&&u.forEach(f=>{(f!==Ki||f.allowRecurse)&&a.add(f)})};if(e==="clear")o.forEach(l);else if(t==="length"&&Cs(i))o.forEach((u,f)=>{(f==="length"||f>=n)&&l(u)});else switch(t!==void 0&&l(o.get(t)),e){case"add":Cs(i)?qd(t)&&l(o.get("length")):(l(o.get(Ps)),Oa(i)&&l(o.get(hh)));break;case"delete":Cs(i)||(l(o.get(Ps)),Oa(i)&&l(o.get(hh)));break;case"set":Oa(i)&&l(o.get(Ps));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};a.forEach(c)}var RE=pE("__proto__,__v_isRef,__isVue"),Y_=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(Xd)),CE=$_(),PE=$_(!0),Sm=LE();function LE(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=zt(this);for(let s=0,o=this.length;s<o;s++)Vi(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(zt)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){TE();const n=zt(this)[e].apply(this,t);return q_(),n}}),i}function $_(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?XE:Q_:e?WE:Z_).get(n))return n;const o=Cs(n);if(!i&&o&&Ru(Sm,r))return Reflect.get(Sm,r,s);const a=Reflect.get(n,r,s);return(Xd(r)?Y_.has(r):RE(r))||(i||Vi(n,"get",r),e)?a:dh(a)?!o||!qd(r)?a.value:a:Cu(a)?i?j_(a):Zd(a):a}}var DE=IE();function IE(i=!1){return function(t,n,r,s){let o=t[n];if(!i&&(r=zt(r),o=zt(o),!Cs(t)&&dh(o)&&!dh(r)))return o.value=r,!0;const a=Cs(t)&&qd(n)?Number(n)<t.length:Ru(t,n),l=Reflect.set(t,n,r,s);return t===zt(s)&&(a?W_(r,o)&&ns(t,"set",n,r,o):ns(t,"add",n,r)),l}}function NE(i,e){const t=Ru(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&ns(i,"delete",e,void 0,n),r}function OE(i,e){const t=Reflect.has(i,e);return(!Xd(e)||!Y_.has(e))&&Vi(i,"has",e),t}function UE(i){return Vi(i,"iterate",Cs(i)?"length":Ps),Reflect.ownKeys(i)}var FE={get:CE,set:DE,deleteProperty:NE,has:OE,ownKeys:UE},BE={get:PE,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},$d=i=>Cu(i)?Zd(i):i,Kd=i=>Cu(i)?j_(i):i,Jd=i=>i,Pu=i=>Reflect.getPrototypeOf(i);function Il(i,e,t=!1,n=!1){i=i.__v_raw;const r=zt(i),s=zt(e);e!==s&&!t&&Vi(r,"get",e),!t&&Vi(r,"get",s);const{has:o}=Pu(r),a=n?Jd:t?Kd:$d;if(o.call(r,e))return a(i.get(e));if(o.call(r,s))return a(i.get(s));i!==r&&i.get(e)}function Nl(i,e=!1){const t=this.__v_raw,n=zt(t),r=zt(i);return i!==r&&!e&&Vi(n,"has",i),!e&&Vi(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function Ol(i,e=!1){return i=i.__v_raw,!e&&Vi(zt(i),"iterate",Ps),Reflect.get(i,"size",i)}function ym(i){i=zt(i);const e=zt(this);return Pu(e).has.call(e,i)||(e.add(i),ns(e,"add",i,i)),this}function Mm(i,e){e=zt(e);const t=zt(this),{has:n,get:r}=Pu(t);let s=n.call(t,i);s?J_(t,n,i):(i=zt(i),s=n.call(t,i));const o=r.call(t,i);return t.set(i,e),s?W_(e,o)&&ns(t,"set",i,e,o):ns(t,"add",i,e),this}function Em(i){const e=zt(this),{has:t,get:n}=Pu(e);let r=t.call(e,i);r?J_(e,t,i):(i=zt(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,o=e.delete(i);return r&&ns(e,"delete",i,void 0,s),o}function wm(){const i=zt(this),e=i.size!==0,t=Oa(i)?new Map(i):new Set(i),n=i.clear();return e&&ns(i,"clear",void 0,void 0,t),n}function Ul(i,e){return function(n,r){const s=this,o=s.__v_raw,a=zt(o),l=e?Jd:i?Kd:$d;return!i&&Vi(a,"iterate",Ps),o.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function Fl(i,e,t){return function(...n){const r=this.__v_raw,s=zt(r),o=Oa(s),a=i==="entries"||i===Symbol.iterator&&o,l=i==="keys"&&o,c=r[i](...n),u=t?Jd:e?Kd:$d;return!e&&Vi(s,"iterate",l?hh:Ps),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function Nr(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${SE(i)} operation ${t}failed: target is readonly.`,zt(this))}return i==="delete"?!1:this}}function zE(){const i={get(s){return Il(this,s)},get size(){return Ol(this)},has:Nl,add:ym,set:Mm,delete:Em,clear:wm,forEach:Ul(!1,!1)},e={get(s){return Il(this,s,!1,!0)},get size(){return Ol(this)},has:Nl,add:ym,set:Mm,delete:Em,clear:wm,forEach:Ul(!1,!0)},t={get(s){return Il(this,s,!0)},get size(){return Ol(this,!0)},has(s){return Nl.call(this,s,!0)},add:Nr("add"),set:Nr("set"),delete:Nr("delete"),clear:Nr("clear"),forEach:Ul(!0,!1)},n={get(s){return Il(this,s,!0,!0)},get size(){return Ol(this,!0)},has(s){return Nl.call(this,s,!0)},add:Nr("add"),set:Nr("set"),delete:Nr("delete"),clear:Nr("clear"),forEach:Ul(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=Fl(s,!1,!1),t[s]=Fl(s,!0,!1),e[s]=Fl(s,!1,!0),n[s]=Fl(s,!0,!0)}),[i,t,e,n]}var[kE,HE,AL,RL]=zE();function K_(i,e){const t=i?HE:kE;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(Ru(t,r)&&r in n?t:n,r,s)}var GE={get:K_(!1)},VE={get:K_(!0)};function J_(i,e,t){const n=zt(t);if(n!==t&&e.call(i,n)){const r=V_(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var Z_=new WeakMap,WE=new WeakMap,Q_=new WeakMap,XE=new WeakMap;function qE(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function YE(i){return i.__v_skip||!Object.isExtensible(i)?0:qE(V_(i))}function Zd(i){return i&&i.__v_isReadonly?i:ev(i,!1,FE,GE,Z_)}function j_(i){return ev(i,!0,BE,VE,Q_)}function ev(i,e,t,n,r){if(!Cu(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const o=YE(i);if(o===0)return i;const a=new Proxy(i,o===2?n:t);return r.set(i,a),a}function zt(i){return i&&zt(i.__v_raw)||i}function dh(i){return!!(i&&i.__v_isRef===!0)}Xi("nextTick",()=>Gd);Xi("dispatch",i=>Na.bind(Na,i));Xi("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),a=Zg(()=>{let l;return s(c=>l=c),l},r);t(a)});Xi("store",lE);Xi("data",i=>s_(i));Xi("root",i=>bu(i));Xi("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=Tl($E(i))),i._x_refs_proxy));function $E(i){let e=[];return ia(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var $u={};function tv(i){return $u[i]||($u[i]=0),++$u[i]}function KE(i,e){return ia(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function JE(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=tv(e))}Xi("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return ZE(i,r,e,()=>{let s=KE(i,t),o=s?s._x_ids[t]:tv(t);return n?`${t}-${o}-${n}`:`${t}-${o}`})});Au((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function ZE(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Xi("el",i=>i);nv("Focus","focus","focus");nv("Persist","persist","persist");function nv(i,e,t){Xi(e,n=>Ci(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}cn("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),o=()=>{let u;return s(f=>u=f),u},a=n(`${e} = __placeholder`),l=u=>a(()=>{},{scope:{__placeholder:u}}),c=o();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,f=i._x_model.set,d=B_({get(){return u()},set(h){f(h)}},{get(){return o()},set(h){l(h)}});r(d)})});cn("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ci("x-teleport can only be used on a <template> tag",i);let r=bm(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(a=>{s.addEventListener(a,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),bl(s,{},i);let o=(a,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(a,l):c.includes("append")?l.parentNode.insertBefore(a,l.nextSibling):l.appendChild(a)};Kt(()=>{o(s,r,e),ls(()=>{Ar(s)})()}),i._x_teleportPutBack=()=>{let a=bm(t);Kt(()=>{o(i._x_teleport,a,e)})},n(()=>Kt(()=>{s.remove(),ra(s)}))});var QE=document.createElement("div");function bm(i){let e=ls(()=>document.querySelector(i),()=>QE)();return e||Ci(`Cannot find x-teleport element for selector: "${i}"`),e}var iv=()=>{};iv.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};cn("ignore",iv);cn("effect",ls((i,{expression:e},{effect:t})=>{t(Qn(i,e))}));function ph(i,e,t,n){let r=i,s=l=>n(l),o={},a=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=jE(e)),t.includes("camel")&&(e=ew(e)),t.includes("passive")&&(o.passive=!0),t.includes("capture")&&(o.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=Qc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=U_(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=Qc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=F_(s,c)}return t.includes("prevent")&&(s=a(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=a(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=a(s,(l,c)=>{l(c),r.removeEventListener(e,s,o)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=a(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=a(s,(l,c)=>{c.target===i&&l(c)})),(nw(e)||rv(e))&&(s=a(s,(l,c)=>{iw(c,t)||l(c)})),r.addEventListener(e,s,o),()=>{r.removeEventListener(e,s,o)}}function jE(i){return i.replace(/-/g,".")}function ew(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Qc(i){return!Array.isArray(i)&&!isNaN(i)}function tw(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function nw(i){return["keydown","keyup"].includes(i)}function rv(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function iw(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,Qc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,Qc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&Tm(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(o=>((o==="cmd"||o==="super")&&(o="meta"),i[`${o}Key`])).length===r.length&&(rv(i.type)||Tm(i.key).includes(t[0])))}function Tm(i){if(!i)return[];i=tw(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}cn("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let o=Qn(s,t),a;typeof t=="string"?a=Qn(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?a=Qn(s,`${t()} = __placeholder`):a=()=>{};let l=()=>{let d;return o(h=>d=h),Am(d)?d.get():d},c=d=>{let h;o(m=>h=m),Am(h)?h.set(d):a(()=>{},{scope:{__placeholder:d}})};typeof t=="string"&&i.type==="radio"&&Kt(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let f=ts?()=>{}:ph(i,u,e,d=>{c(Ku(i,e,d,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||Wd(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(Ku(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=f,r(()=>i._x_removeModelListeners.default()),i.form){let d=ph(i.form,"reset",[],h=>{Gd(()=>i._x_model&&i._x_model.set(Ku(i,e,{target:i},l())))});r(()=>d())}i._x_model={get(){return l()},set(d){c(d)}},i._x_forceModelUpdate=d=>{d===void 0&&typeof t=="string"&&t.match(/\./)&&(d=""),window.fromModel=!0,Kt(()=>L_(i,"value",d)),delete window.fromModel},n(()=>{let d=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(d)})});function Ku(i,e,t,n){return Kt(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if(Wd(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=Ju(t.target.value):e.includes("boolean")?r=Cc(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!rw(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Ju(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Cc(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return O_(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?Ju(r):e.includes("boolean")?Cc(r):e.includes("trim")?r.trim():r}}})}function Ju(i){let e=i?parseFloat(i):null;return sw(e)?e:i}function rw(i,e){return i==e}function sw(i){return!Array.isArray(i)&&!isNaN(i)}function Am(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}cn("cloak",i=>queueMicrotask(()=>Kt(()=>i.removeAttribute(na("cloak")))));b_(()=>`[${na("init")}]`);cn("init",ls((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));cn("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Kt(()=>{i.textContent=s})})})});cn("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Kt(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,Ar(i),delete i._x_ignoreSelf})})})});zd(m_(":",g_(na("bind:"))));var sv=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:o})=>{if(!e){let l={};uE(l),Qn(i,n)(u=>{k_(i,u,r)},{scope:l});return}if(e==="key")return ow(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let a=Qn(i,n);s(()=>a(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),Kt(()=>L_(i,e,l,t))})),o(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};sv.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};cn("bind",sv);function ow(i,e){i._x_keyExpression=e}w_(()=>`[${na("data")}]`);cn("data",(i,{expression:e},{cleanup:t})=>{if(aw(i))return;e=e===""?"{}":e;let n={};ih(n,i);let r={};hE(r,n);let s=Rs(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),ih(s,i);let o=ea(s);o_(o);let a=bl(i,o);o.init&&Rs(i,o.init),t(()=>{o.destroy&&Rs(i,o.destroy),a()})});Au((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function aw(i){return ts?uh?!0:i.hasAttribute("data-has-alpine-state"):!1}cn("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=Qn(i,t);i._x_doHide||(i._x_doHide=()=>{Kt(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{Kt(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},o=()=>{i._x_doShow(),i._x_isShown=!0},a=()=>setTimeout(o),l=lh(f=>f?o():s(),f=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,f,o,s):f?a():s()}),c,u=!0;n(()=>r(f=>{!u&&f===c||(e.includes("immediate")&&(f?a():s()),l(f),c=f,u=!1)}))});cn("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=cw(e),s=Qn(i,r.items),o=Qn(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>lw(i,r,s,o)),n(()=>{Object.values(i._x_lookup).forEach(a=>Kt(()=>{ra(a),a.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function lw(i,e,t,n){let r=o=>typeof o=="object"&&!Array.isArray(o),s=i;t(o=>{uw(o)&&o>=0&&(o=Array.from(Array(o).keys(),p=>p+1)),o===void 0&&(o=[]);let a=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(o))o=Object.entries(o).map(([p,g])=>{let x=Rm(e,g,p,o);n(M=>{u.includes(M)&&Ci("Duplicate key on x-for",i),u.push(M)},{scope:{index:p,...x}}),c.push(x)});else for(let p=0;p<o.length;p++){let g=Rm(e,o[p],p,o);n(x=>{u.includes(x)&&Ci("Duplicate key on x-for",i),u.push(x)},{scope:{index:p,...g}}),c.push(g)}let f=[],d=[],h=[],m=[];for(let p=0;p<l.length;p++){let g=l[p];u.indexOf(g)===-1&&h.push(g)}l=l.filter(p=>!h.includes(p));let _="template";for(let p=0;p<u.length;p++){let g=u[p],x=l.indexOf(g);if(x===-1)l.splice(p,0,g),f.push([_,p]);else if(x!==p){let M=l.splice(p,1)[0],S=l.splice(x-1,1)[0];l.splice(p,0,S),l.splice(x,0,M),d.push([M,S])}else m.push(g);_=g}for(let p=0;p<h.length;p++){let g=h[p];g in a&&(Kt(()=>{ra(a[g]),a[g].remove()}),delete a[g])}for(let p=0;p<d.length;p++){let[g,x]=d[p],M=a[g],S=a[x],E=document.createElement("div");Kt(()=>{S||Ci('x-for ":key" is undefined or invalid',s,x,a),S.after(E),M.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),E.before(M),M._x_currentIfEl&&M.after(M._x_currentIfEl),E.remove()}),S._x_refreshXForScope(c[u.indexOf(x)])}for(let p=0;p<f.length;p++){let[g,x]=f[p],M=g==="template"?s:a[g];M._x_currentIfEl&&(M=M._x_currentIfEl);let S=c[x],E=u[x],w=document.importNode(s.content,!0).firstElementChild,v=ea(S);bl(w,v,s),w._x_refreshXForScope=y=>{Object.entries(y).forEach(([R,b])=>{v[R]=b})},Kt(()=>{M.after(w),ls(()=>Ar(w))()}),typeof E=="object"&&Ci("x-for key cannot be an object, it must be a string or an integer",s),a[E]=w}for(let p=0;p<m.length;p++)a[m[p]]._x_refreshXForScope(c[u.indexOf(m[p])]);s._x_prevKeys=u})}function cw(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let o=r[1].replace(t,"").trim(),a=o.match(e);return a?(s.item=o.replace(e,"").trim(),s.index=a[1].trim(),a[2]&&(s.collection=a[2].trim())):s.item=o,s}function Rm(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(o=>o.trim()).forEach((o,a)=>{r[o]=e[a]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(o=>o.trim()).forEach(o=>{r[o]=e[o]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function uw(i){return!Array.isArray(i)&&!isNaN(i)}function ov(){}ov.inline=(i,{expression:e},{cleanup:t})=>{let n=bu(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};cn("ref",ov);cn("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ci("x-if can only be used on a <template> tag",i);let r=Qn(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let a=i.content.cloneNode(!0).firstElementChild;return bl(a,{},i),Kt(()=>{i.after(a),ls(()=>Ar(a))()}),i._x_currentIfEl=a,i._x_undoIf=()=>{Kt(()=>{ra(a),a.remove()}),delete i._x_currentIfEl},a},o=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(a=>{a?s():o()})),n(()=>i._x_undoIf&&i._x_undoIf())});cn("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>JE(i,r))});Au((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});zd(m_("@",g_(na("on:"))));cn("on",ls((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?Qn(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let o=ph(i,e,t,a=>{s(()=>{},{scope:{$event:a},params:[a]})});r(()=>o())}));Lu("Collapse","collapse","collapse");Lu("Intersect","intersect","intersect");Lu("Focus","trap","focus");Lu("Mask","mask","mask");function Lu(i,e,t){cn(e,n=>Ci(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}Al.setEvaluator(f_);Al.setReactivityEngine({reactive:Zd,effect:ME,release:EE,raw:zt});var fw=Al,Qd=fw;function xr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function av(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},el={duration:.5,overwrite:!1,delay:0},jd,An,kt,ir=1e8,wn=1/ir,mh=Math.PI*2,hw=mh/4,dw=0,lv=Math.sqrt,pw=Math.cos,mw=Math.sin,Mn=function(e){return typeof e=="string"},en=function(e){return typeof e=="function"},Rr=function(e){return typeof e=="number"},ep=function(e){return typeof e>"u"},lr=function(e){return typeof e=="object"},si=function(e){return e!==!1},tp=function(){return typeof window<"u"},Bl=function(e){return en(e)||Mn(e)},cv=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hn=Array.isArray,gw=/random\([^)]+\)/g,_w=/,\s*/g,Cm=/(?:-?\.?\d|\.)+/gi,uv=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Eo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Zu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,fv=/[+-]=-?[.\d]+/,vw=/[^,'"\[\]\s]+/gi,xw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Wt,Ji,gh,np,Ei={},jc={},hv,dv=function(e){return(jc=ko(e,Ei))&&ci},ip=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},tl=function(e,t){return!t&&console.warn(e)},pv=function(e,t){return e&&(Ei[e]=t)&&jc&&(jc[e]=t)||Ei},nl=function(){return 0},Sw={suppressEvents:!0,isStart:!0,kill:!1},Pc={suppressEvents:!0,kill:!1},yw={suppressEvents:!0},rp={},Jr=[],_h={},mv,pi={},Qu={},Pm=30,Lc=[],sp="",op=function(e){var t=e[0],n,r;if(lr(t)||en(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=Lc.length;r--&&!Lc[r].targetTest(t););n=Lc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Fv(e[r],n)))||e.splice(r,1);return e},Ls=function(e){return e._gsap||op(Pi(e))[0]._gsap},gv=function(e,t,n){return(n=e[t])&&en(n)?e[t]():ep(n)&&e.getAttribute&&e.getAttribute(t)||n},oi=function(e,t){return(e=e.split(",")).forEach(t)||e},tn=function(e){return Math.round(e*1e5)/1e5||0},Vt=function(e){return Math.round(e*1e7)/1e7||0},Ao=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},Mw=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},eu=function(){var e=Jr.length,t=Jr.slice(0),n,r;for(_h={},Jr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ap=function(e){return!!(e._initted||e._startAt||e.add)},_v=function(e,t,n,r){Jr.length&&!An&&eu(),e.render(t,n,!!(An&&t<0&&ap(e))),Jr.length&&!An&&eu()},vv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(vw).length<2?t:Mn(e)?e.trim():e},xv=function(e){return e},wi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Ew=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},ko=function(e,t){for(var n in t)e[n]=t[n];return e},Lm=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=lr(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},tu=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},Ua=function(e){var t=e.parent||Wt,n=e.keyframes?Ew(Hn(e.keyframes)):wi;if(si(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},ww=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},Sv=function(e,t,n,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},Du=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},is=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Ds=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},bw=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},vh=function(e,t,n,r){return e._startAt&&(An?e._startAt.revert(Pc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},Tw=function i(e){return!e||e._ts&&i(e.parent)},Dm=function(e){return e._repeat?Ho(e._tTime,e=e.duration()+e._rDelay)*e:0},Ho=function(e,t){var n=Math.floor(e=Vt(e/t));return e&&n===e?n-1:n},nu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Iu=function(e){return e._end=Vt(e._start+(e._tDur/Math.abs(e._ts||e._rts||wn)||0))},Nu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Vt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Iu(e),n._dirty||Ds(n,e)),e},yv=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=nu(e.rawTime(),t),(!t._dur||Rl(0,t.totalDuration(),n)-t._tTime>wn)&&t.render(n,!0)),Ds(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},ji=function(e,t,n,r){return t.parent&&is(t),t._start=Vt((Rr(n)?n:!n&&iu(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Wt?Ti(e,n,t):e._time)+t._delay),t._end=Vt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Sv(e,t,"_first","_last",e._sort?"_start":0),iu(t)||(e._recent=t),r||yv(e,t),e._ts<0&&Nu(e,e._tTime),e},Mv=function(e,t){return(Ei.ScrollTrigger||ip("scrollTrigger",t))&&Ei.ScrollTrigger.create(t,e)},Ev=function(e,t,n,r,s){if(cp(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!An&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&mv!==gi.frame)return Jr.push(e),e._lazy=[s,r],1},Aw=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},iu=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Rw=function(e,t,n,r){var s=e.ratio,o=t<0||!t&&(!e._start&&Aw(e)&&!(!e._initted&&iu(e))||(e._ts<0||e._dp._ts<0)&&!iu(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=Rl(0,e._tDur,t),u=Ho(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ho(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||An||r||e._zTime===wn||!t&&e._zTime){if(!e._initted&&Ev(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?wn:0),n||(n=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&vh(e,t,n,!0),e._onUpdate&&!n&&xi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&is(e,1),!n&&!An&&(xi(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Cw=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Go=function(e,t,n,r){var s=e._repeat,o=Vt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Vt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&Nu(e,e._tTime=e._tDur*a),e.parent&&Iu(e),n||Ds(e.parent,e),e},Im=function(e){return e instanceof ti?Ds(e):Go(e,e._dur)},Pw={_start:0,endTime:nl,totalDuration:nl},Ti=function i(e,t,n){var r=e.labels,s=e._recent||Pw,o=e.duration()>=ir?s.endTime(!1):e._dur,a,l,c;return Mn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Hn(n)?n[0]:n).totalDuration()),a>1?i(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Fa=function(e,t,n){var r=Rr(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=si(l.vars.inherit)&&l.parent;o.immediateRender=si(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new an(t[0],o,t[s+1])},cs=function(e,t){return e||e===0?t(e):t},Rl=function(e,t,n){return n<e?e:n>t?t:n},zn=function(e,t){return!Mn(e)||!(t=xw.exec(e))?"":t[1]},Lw=function(e,t,n){return cs(n,function(r){return Rl(e,t,r)})},xh=[].slice,wv=function(e,t){return e&&lr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&lr(e[0]))&&!e.nodeType&&e!==Ji},Dw=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Mn(r)&&!t||wv(r,1)?(s=n).push.apply(s,Pi(r)):n.push(r)})||n},Pi=function(e,t,n){return kt&&!t&&kt.selector?kt.selector(e):Mn(e)&&!n&&(gh||!Vo())?xh.call((t||np).querySelectorAll(e),0):Hn(e)?Dw(e,n):wv(e)?xh.call(e,0):e?[e]:[]},Sh=function(e){return e=Pi(e)[0]||tl("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Pi(t,n.querySelectorAll?n:n===e?tl("Invalid scope")||np.createElement("div"):e)}},bv=function(e){return e.sort(function(){return .5-Math.random()})},Tv=function(e){if(en(e))return e;var t=lr(e)?e:{each:e},n=Is(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Mn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,m){var _=(m||t).length,p=o[_],g,x,M,S,E,w,v,y,R;if(!p){if(R=t.grid==="auto"?0:(t.grid||[1,ir])[1],!R){for(v=-1e8;v<(v=m[R++].getBoundingClientRect().left)&&R<_;);R<_&&R--}for(p=o[_]=[],g=l?Math.min(R,_)*u-.5:r%R,x=R===ir?0:l?_*f/R-.5:r/R|0,v=0,y=ir,w=0;w<_;w++)M=w%R-g,S=x-(w/R|0),p[w]=E=c?Math.abs(c==="y"?S:M):lv(M*M+S*S),E>v&&(v=E),E<y&&(y=E);r==="random"&&bv(p),p.max=v-y,p.min=y,p.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(R>_?_-1:c?c==="y"?_/R:R:Math.max(R,_/R))||0)*(r==="edges"?-1:1),p.b=_<0?s-_:s,p.u=zn(t.amount||t.each)||0,n=n&&_<0?Xw(n):n}return _=(p[d]-p.min)/p.max||0,Vt(p.b+(n?n(_):_)*p.v)+p.u}},yh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Vt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(Rr(n)?0:zn(n))}},Av=function(e,t){var n=Hn(e),r,s;return!n&&lr(e)&&(r=n=e.radius||ir,e.values?(e=Pi(e.values),(s=!Rr(e[0]))&&(r*=r)):e=yh(e.increment)),cs(t,n?en(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=ir,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||Rr(o)?u:u+zn(o)}:yh(e))},Rv=function(e,t,n,r){return cs(Hn(e)?!t:n===!0?!!(n=0):!r,function(){return Hn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},Iw=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,o){return o(s)},r)}},Nw=function(e,t){return function(n){return e(parseFloat(n))+(t||zn(n))}},Ow=function(e,t,n){return Pv(e,t,0,1,n)},Cv=function(e,t,n){return cs(n,function(r){return e[~~t(r)]})},Uw=function i(e,t,n){var r=t-e;return Hn(e)?Cv(e,i(0,e.length),t):cs(n,function(s){return(r+(s-e)%r)%r+e})},Fw=function i(e,t,n){var r=t-e,s=r*2;return Hn(e)?Cv(e,i(0,e.length-1),t):cs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},il=function(e){return e.replace(gw,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(_w);return Rv(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Pv=function(e,t,n,r,s){var o=t-e,a=r-n;return cs(s,function(l){return n+((l-e)/o*a||0)})},Bw=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Mn(e),a={},l,c,u,f,d;if(n===!0&&(r=1)&&(n=null),o)e={p:e},t={p:t};else if(Hn(e)&&!Hn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(m){m*=f;var _=Math.min(d,~~m);return u[_](m-_)},n=t}else r||(e=ko(Hn(e)?[]:{},e));if(!u){for(l in t)lp.call(a,e,l,"get",t[l]);s=function(m){return hp(m,a)||(o?e.p:e)}}}return cs(n,s)},Nm=function(e,t,n){var r=e.labels,s=ir,o,a,l;for(o in r)a=r[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xi=function(e,t,n){var r=e.vars,s=r[t],o=kt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Jr.length&&eu(),a&&(kt=a),u=l?s.apply(c,l):s.call(c),kt=o,u},wa=function(e){return is(e),e.scrollTrigger&&e.scrollTrigger.kill(!!An),e.progress()<1&&xi(e,"onInterrupt"),e},wo,Lv=[],Dv=function(e){if(e)if(e=!e.name&&e.default||e,tp()||e.headless){var t=e.name,n=en(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:nl,render:hp,add:lp,kill:tb,modifier:eb,rawVars:0},o={targetTest:0,get:0,getSetter:fp,aliases:{},register:0};if(Vo(),e!==r){if(pi[t])return;wi(r,wi(tu(e,s),o)),ko(r.prototype,ko(s,tu(e,o))),pi[r.prop=t]=r,e.targetTest&&(Lc.push(r),rp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}pv(t,r),e.register&&e.register(ci,r,ai)}else Lv.push(e)},Lt=255,ba={aqua:[0,Lt,Lt],lime:[0,Lt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Lt],navy:[0,0,128],white:[Lt,Lt,Lt],olive:[128,128,0],yellow:[Lt,Lt,0],orange:[Lt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Lt,0,0],pink:[Lt,192,203],cyan:[0,Lt,Lt],transparent:[Lt,Lt,Lt,0]},ju=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Lt+.5|0},Iv=function(e,t,n){var r=e?Rr(e)?[e>>16,e>>8&Lt,e&Lt]:0:ba.black,s,o,a,l,c,u,f,d,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ba[e])r=ba[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Lt,r&Lt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Lt,e&Lt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(Cm),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=ju(l+1/3,s,o),r[1]=ju(l,s,o),r[2]=ju(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(uv),n&&r.length<4&&(r[3]=1),r}else r=e.match(Cm)||ba.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Lt,o=r[1]/Lt,a=r[2]/Lt,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},Nv=function(e){var t=[],n=[],r=-1;return e.split(Zr).forEach(function(s){var o=s.match(Eo)||[];t.push.apply(t,o),n.push(r+=o.length+1)}),t.c=n,t},Om=function(e,t,n){var r="",s=(e+r).match(Zr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=Iv(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=Nv(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Zr,"1").split(Eo),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Zr),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},Zr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ba)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),zw=/hsl[a]?\(/,Ov=function(e){var t=e.join(" "),n;if(Zr.lastIndex=0,Zr.test(t))return n=zw.test(t),e[1]=Om(e[1],n),e[0]=Om(e[0],n,Nv(e[1])),!0},rl,gi=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,c,u,f,d,h,m=function _(p){var g=i()-r,x=p===!0,M,S,E,w;if((g>e||g<0)&&(n+=g-t),r+=g,E=r-n,M=E-o,(M>0||x)&&(w=++f.frame,d=E-f.time*1e3,f.time=E=E/1e3,o+=M+(M>=s?0:s-M),S=1),x||(l=c(_)),S)for(h=0;h<a.length;h++)a[h](E,d,w,p)};return f={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){hv&&(!gh&&tp()&&(Ji=gh=window,np=Ji.document||{},Ei.gsap=ci,(Ji.gsapVersions||(Ji.gsapVersions=[])).push(ci.version),dv(jc||Ji.GreenSockGlobals||!Ji.gsap&&Ji||{}),Lv.forEach(Dv)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},rl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),rl=0,c=nl},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,g,x){var M=g?function(S,E,w,v){p(S,E,w,v),f.remove(M)}:p;return f.remove(p),a[x?"unshift":"push"](M),Vo(),M},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&h>=g&&h--},_listeners:a},f}(),Vo=function(){return!rl&&gi.wake()},St={},kw=/^[\d.\-M][\d.\-,\s]/,Hw=/["']/g,Gw=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(Hw,"").trim():+c,r=l.substr(a+1).trim();return t},Vw=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},Ww=function(e){var t=(e+"").split("("),n=St[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Gw(t[1])]:Vw(e).split(",").map(vv)):St._CE&&kw.test(e)?St._CE("",e):n},Xw=function(e){return function(t){return 1-e(1-t)}},Is=function(e,t){return e&&(en(e)?e:St[e]||Ww(e))||t},Ks=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},o;return oi(e,function(a){St[a]=Ei[a]=s,St[o=a.toLowerCase()]=n;for(var l in s)St[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=St[a+"."+l]=s[l]}),s},Uv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},ef=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/mh*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*mw((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Uv(a);return s=mh/s,l.config=function(c,u){return i(e,c,u)},l},tf=function i(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:Uv(n);return r.config=function(s){return i(e,s)},r};oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Ks(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});St.Linear.easeNone=St.none=St.Linear.easeIn;Ks("Elastic",ef("in"),ef("out"),ef());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(a){return a<t?i*a*a:a<n?i*Math.pow(a-1.5/e,2)+.75:a<r?i*(a-=2.25/e)*a+.9375:i*Math.pow(a-2.625/e,2)+.984375};Ks("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ks("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Ks("Circ",function(i){return-(lv(1-i*i)-1)});Ks("Sine",function(i){return i===1?1:-pw(i*hw)+1});Ks("Back",tf("in"),tf("out"),tf());St.SteppedEase=St.steps=Ei.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,o=1-wn;return function(a){return((r*Rl(0,o,a)|0)+s)*n}}};el.ease=St["quad.out"];oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return sp+=i+","+i+"Params,"});var Fv=function(e,t){this.id=dw++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:gv,this.set=t?t.getSetter:fp},sl=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Go(this,+t.duration,1,1),this.data=t.data,kt&&(this._ctx=kt,kt.data.push(this)),rl||gi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Go(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Vo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Nu(this,n),!s._dp||s.parent||yv(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ji(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===wn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),_v(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dm(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dm(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Ho(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?nu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Rl(-Math.abs(this._delay),a,s),r!==!1),Iu(this),bw(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Vo(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==wn,o;if(s)for(this._tTime-=wn,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=r+wn){s=!1;break}o=o._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Vt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ji(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(si(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?nu(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=yw);var r=An;return An=n,ap(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),An=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Im(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Im(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(Ti(this,n),si(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,si(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-wn)},e.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=en(n)?n:xv,l=function(){var u=r.then;r.then=null,s&&s(),en(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=u),o(a),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){wa(this)},i}();wi(sl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var ti=function(i){av(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=si(n.sortChildren),Wt&&ji(n.parent||Wt,xr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Mv(xr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Fa(0,arguments,this),this},t.from=function(r,s,o){return Fa(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Fa(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Ua(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(r,s,Ti(this,o),1),this},t.call=function(r,s,o){return ji(this,an.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new an(r,o,Ti(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Ua(o).immediateRender=si(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Ua(a).immediateRender=si(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Vt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,m,_,p,g,x,M,S,E,w,v;if(this!==Wt&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,S=this._start,M=this._ts,g=!M,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(d=Vt(u%p),u===l?(_=this._repeat,d=c):(E=Vt(u/p),_=~~E,_&&_===E&&(d=c,_--),d>c&&(d=c)),E=Ho(this._tTime,p),!a&&this._tTime&&E!==_&&this._tTime-E*p-this._dur<=0&&(E=_),w&&_&1&&(d=c-d,v=1),_!==E&&!this._lock){var y=w&&E&1,R=y===(w&&_&1);if(_<E&&(y=!y),a=y?0:u%c?c:u,this._lock=1,this.render(a||(v?0:Vt(_*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,E=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=y?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Cw(this,Vt(a),Vt(d)),x&&(u-=d-(d=x._start))),this._tTime=u,this._time=d,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&u&&c&&!s&&!E&&(xi(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||d>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!g){x=0,m&&(u+=this._zTime=-1e-8);break}}h=m}else{h=this._last;for(var b=r<0?r:d;h;){if(m=h._prev,(h._act||b<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(b-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(b-h._start)*h._ts,s,o||An&&ap(h)),d!==this._time||!this._ts&&!g){x=0,m&&(u+=this._zTime=b?-1e-8:wn);break}}h=m}}if(x&&!s&&(this.pause(),x.render(d>=a?0:-1e-8)._zTime=d>=a?1:-1,this._ts))return this._start=S,Iu(this),this.render(r,s,o);this._onUpdate&&!s&&xi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(S===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&is(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(xi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(Rr(s)||(s=Ti(this,s,r)),!(r instanceof sl)){if(Hn(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Mn(r))return this.addLabel(r,s);if(en(r))r=an.delayedCall(0,r);else return this}return this!==r?ji(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-1e8);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof an?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Mn(r)?this.removeLabel(r):en(r)?this.killTweensOf(r):(r.parent===this&&Du(this,r),r===this._recent&&(this._recent=this._last),Ds(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Vt(gi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Ti(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=an.delayedCall(0,s||nl,o);return a.data="isPause",this._hasPause=1,ji(this,a,Ti(this,r))},t.removePause=function(r){var s=this._first;for(r=Ti(this,r);s;)s._start===r&&s.data==="isPause"&&is(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Vr!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Pi(r),l=this._first,c=Rr(s),u;l;)l instanceof an?Mw(l._targets,a)&&(c?(!Vr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Ti(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,m=an.to(o,wi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||wn,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Go(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,f||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,wi({startAt:{time:Ti(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Nm(this,Ti(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Nm(this,Ti(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+wn)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(r=Vt(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return Ds(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ds(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=ir,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ji(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=Vt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Go(o,o===Wt&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(Wt._ts&&(_v(Wt,nu(r,Wt)),mv=gi.frame),gi.frame>=Pm){Pm+=Mi.autoSleep||120;var s=Wt._first;if((!s||!s._ts)&&Mi.autoSleep&&gi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||gi.sleep()}}},e}(sl);wi(ti.prototype,{_lock:0,_hasPause:0,_forcing:0});var qw=function(e,t,n,r,s,o,a){var l=new ai(this._pt,e,t,0,1,Gv,null,s),c=0,u=0,f,d,h,m,_,p,g,x;for(l.b=n,l.e=r,n+="",r+="",(g=~r.indexOf("random("))&&(r=il(r)),o&&(x=[n,r],o(x,e,t),n=x[0],r=x[1]),d=n.match(Zu)||[];f=Zu.exec(r);)m=f[0],_=r.substring(c,f.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:p,c:m.charAt(1)==="="?Ao(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=Zu.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(fv.test(r)||g)&&(l.e=0),this._pt=l,l},lp=function(e,t,n,r,s,o,a,l,c,u){en(r)&&(r=r(s||0,e,o));var f=e[t],d=n!=="get"?n:en(f)?c?e[t.indexOf("set")||!en(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=en(f)?c?Zw:kv:up,m;if(Mn(r)&&(~r.indexOf("random(")&&(r=il(r)),r.charAt(1)==="="&&(m=Ao(d,r)+(zn(d)||0),(m||m===0)&&(r=m))),!u||d!==r||Mh)return!isNaN(d*r)&&r!==""?(m=new ai(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?jw:Hv,0,h),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!f&&!(t in e)&&ip(t,r),qw.call(this,e,t,d,r,h,l||Mi.stringFilter,c))},Yw=function(e,t,n,r,s){if(en(e)&&(e=Ba(e,s,t,n,r)),!lr(e)||e.style&&e.nodeType||Hn(e)||cv(e))return Mn(e)?Ba(e,s,t,n,r):e;var o={},a;for(a in e)o[a]=Ba(e[a],s,t,n,r);return o},Bv=function(e,t,n,r,s,o){var a,l,c,u;if(pi[e]&&(a=new pi[e]).init(s,a.rawVars?t[e]:Yw(t[e],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new ai(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==wo))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Vr,Mh,cp=function i(e,t,n){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,m=e._dur,_=e._startAt,p=e._targets,g=e.parent,x=g&&g.data==="nested"?g.vars.targets:p,M=e._overwrite==="auto"&&!jd,S=e.timeline,E=r.easeReverse||f,w,v,y,R,b,I,N,z,L,F,Y,O,Z;if(S&&(!d||!s)&&(s="none"),e._ease=Is(s,el.ease),e._rEase=E&&(Is(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||d&&!r.stagger){if(z=p[0]?Ls(p[0]).harness:0,O=z&&r[z.prop],w=tu(r,rp),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&m?Pc:Sw),_._lazy=0),o){if(is(e._startAt=an.set(p,wi({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&si(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An||!a&&!h)&&e._startAt.revert(Pc),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!_){if(t&&(a=!1),y=wi({overwrite:!1,data:"isFromStart",lazy:a&&!_&&si(l),immediateRender:a,stagger:0,parent:g},w),O&&(y[z.prop]=O),is(e._startAt=an.set(p,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(An?e._startAt.revert(Pc):e._startAt.render(-1,!0)),e._zTime=t,!a)i(e._startAt,wn,wn);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&si(l)||l&&!m,v=0;v<p.length;v++){if(b=p[v],N=b._gsap||op(p)[v]._gsap,e._ptLookup[v]=F={},_h[N.id]&&Jr.length&&eu(),Y=x===p?v:x.indexOf(b),z&&(L=new z).init(b,O||w,e,Y,x)!==!1&&(e._pt=R=new ai(e._pt,b,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(q){F[q]=R}),L.priority&&(I=1)),!z||O)for(y in w)pi[y]&&(L=Bv(y,w,e,Y,b,x))?L.priority&&(I=1):F[y]=R=lp.call(e,b,y,"get",w[y],Y,x,0,r.stringFilter);e._op&&e._op[v]&&e.kill(b,e._op[v]),M&&e._pt&&(Vr=e,Wt.killTweensOf(b,F,e.globalTime(t)),Z=!e.parent,Vr=0),e._pt&&l&&(_h[N.id]=1)}I&&Vv(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Z,d&&t<=0&&S.render(ir,!0,!0)},$w=function(e,t,n,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Mh=1,e.vars[t]="+=0",cp(e,a),Mh=0,l?tl(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=n-u.s,f.e&&(f.e=tn(n)+zn(f.e)),f.b&&(f.b=u.s+zn(f.b))},Kw=function(e,t){var n=e[0]?Ls(e[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return t;s=ko({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},Jw=function(e,t,n,r){var s=t.ease||r||"power1.inOut",o,a;if(Hn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Ba=function(e,t,n,r,s){return en(e)?e.call(t,n,r,s):Mn(e)&&~e.indexOf("random(")?il(e):e},ru=sp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",zv={};oi(ru+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return zv[i]=1});ru=ru.split(",");var an=function(i){av(e,i);function e(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:Ua(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,m=l.keyframes,_=l.defaults,p=l.scrollTrigger,g=r.parent||Wt,x=(Hn(n)||cv(n)?Rr(n[0]):"length"in r)?[n]:Pi(n),M,S,E,w,v,y,R,b;if(a._targets=x.length?op(x):tl("GSAP target "+n+" not found. https://gsap.com",!Mi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,m||d||Bl(c)||Bl(u)){r=a.vars;var I=r.easeReverse||r.yoyoEase;if(M=a.timeline=new ti({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),M.kill(),M.parent=M._dp=xr(a),M._start=0,d||Bl(c)||Bl(u)){if(w=x.length,R=d&&Tv(d),lr(d))for(v in d)~ru.indexOf(v)&&(b||(b={}),b[v]=d[v]);for(S=0;S<w;S++)E=tu(r,zv),E.stagger=0,I&&(E.easeReverse=I),b&&ko(E,b),y=x[S],E.duration=+Ba(c,xr(a),S,y,x),E.delay=(+Ba(u,xr(a),S,y,x)||0)-a._delay,!d&&w===1&&E.delay&&(a._delay=u=E.delay,a._start+=u,E.delay=0),M.to(y,E,R?R(S,y,x):0),M._ease=St.none;M.duration()?c=u=0:a.timeline=0}else if(m){Ua(wi(M.vars.defaults,{ease:"none"})),M._ease=Is(m.ease||r.ease||"none");var N=0,z,L,F;if(Hn(m))m.forEach(function(Y){return M.to(x,Y,">")}),M.duration();else{E={};for(v in m)v==="ease"||v==="easeEach"||Jw(v,m[v],E,m.easeEach);for(v in E)for(z=E[v].sort(function(Y,O){return Y.t-O.t}),N=0,S=0;S<z.length;S++)L=z[S],F={ease:L.e,duration:(L.t-(S?z[S-1].t:0))/100*c},F[v]=L.v,M.to(x,F,N),N+=F.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return h===!0&&!jd&&(Vr=xr(a),Wt.killTweensOf(x),Vr=0),ji(g,xr(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!m&&a._start===Vt(g._time)&&si(f)&&Tw(xr(a))&&g.data!=="nested")&&(a._tTime=-1e-8,a.render(Math.max(0,-u)||0)),p&&Mv(xr(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-wn&&!u?l:r<wn?0:r,d,h,m,_,p,g,x,M;if(!c)Rw(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+r,s,o);if(d=Vt(f%_),f===l?(m=this._repeat,d=c):(p=Vt(f/_),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=Ho(this._tTime,_),d===a&&!o&&this._initted&&m===p)return this._tTime=f,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==_&&this._initted&&(this._lock=o=1,this.render(Vt(_*m),!0).invalidate()._lock=0)}if(!this._initted){if(Ev(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._rEase){var S=d<a;if(S!==this._inv){var E=S?a:c-a;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&f&&!s&&!p&&(xi(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;M&&M.render(r<0?r:M._dur*M._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&vh(this,r,s,o),xi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&xi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&vh(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&is(this,1),!s&&!(u&&!a)&&(f||a||g)&&(xi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){rl||gi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||cp(this,c),u=this._ease(c/this._dur),$w(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(Nu(this,0),this.parent||Sv(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?wa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Vr&&Vr.vars.overwrite!==!0)._first||wa(this),this.parent&&o!==this.timeline.totalDuration()&&Go(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Pi(r):a,c=this._ptLookup,u=this._pt,f,d,h,m,_,p,g;if((!s||s==="all")&&ww(a,l))return s==="all"&&(this._pt=0),wa(this);for(f=this._op=this._op||[],s!=="all"&&(Mn(s)&&(_={},oi(s,function(x){return _[x]=1}),s=_),s=Kw(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],s==="all"?(f[g]=s,m=d,h={}):(h=f[g]=f[g]||{},m=s);for(_ in m)p=d&&d[_],p&&((!("kill"in p.d)||p.d.kill(_)===!0)&&Du(this,p,"_pt"),delete d[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&wa(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Fa(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Fa(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return Wt.killTweensOf(r,s,o)},e}(sl);wi(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});oi("staggerTo,staggerFrom,staggerFromTo",function(i){an[i]=function(){var e=new ti,t=xh.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var up=function(e,t,n){return e[t]=n},kv=function(e,t,n){return e[t](n)},Zw=function(e,t,n,r){return e[t](r.fp,n)},Qw=function(e,t,n){return e.setAttribute(t,n)},fp=function(e,t){return en(e[t])?kv:ep(e[t])&&e.setAttribute?Qw:up},Hv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},jw=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Gv=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},hp=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},eb=function(e,t,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,n),s=o},tb=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Du(this,t,"_pt"):t.dep||(n=1),t=r;return!n},nb=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},Vv=function(e){for(var t=e._pt,n,r,s,o;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=n}e._pt=s},ai=function(){function i(t,n,r,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||Hv,this.d=l||this,this.set=c||up,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=nb,this.m=n,this.mt=s,this.tween=r},i}();oi(sp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return rp[i]=1});Ei.TweenMax=Ei.TweenLite=an;Ei.TimelineLite=Ei.TimelineMax=ti;Wt=new ti({sortChildren:!1,defaults:el,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mi.stringFilter=Ov;var Ns=[],Dc={},ib=[],Um=0,rb=0,nf=function(e){return(Dc[e]||ib).map(function(t){return t()})},ol=function(){var e=Date.now(),t=[];e-Um>2&&(nf("matchMediaInit"),Ns.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,c;for(a in r)o=Ji.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),nf("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Um=e,nf("matchMedia"))},Wv=function(){function i(t,n){this.selector=n&&Sh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=rb++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){en(n)&&(s=r,r=n,n=en);var o=this,a=function(){var c=kt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=Sh(s)),kt=o,f=r.apply(o,arguments),en(f)&&o._r.push(f),kt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,n===en?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var r=kt;kt=null,n(this),kt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof an&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof ti?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r){for(var o=Ns.length;o--;)Ns[o].id===this.id&&Ns.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ol):a.removeEventListener("change",ol)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),sb=function(){function i(t){this.contexts=[],this.scope=t,kt&&kt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){lr(n)||(n={matches:n});var o=new Wv(0,s||this.scope),a=o.conditions={},l,c,u;kt&&!o.selector&&(o.selector=kt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(c in n)c==="all"?u=1:(l=Ji.matchMedia(n[c]),l&&(Ns.indexOf(o)<0&&Ns.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ol):l.addEventListener("change",ol),(o._mqs||(o._mqs=[])).push(l)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),su={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return Dv(r)})},timeline:function(e){return new ti(e)},getTweensOf:function(e,t){return Wt.getTweensOf(e,t)},getProperty:function(e,t,n,r){Mn(e)&&(e=Pi(e)[0]);var s=Ls(e||{}).get,o=n?xv:vv;return n==="native"&&(n=""),e&&(t?o((pi[t]&&pi[t].get||s)(e,t,n,r)):function(a,l,c){return o((pi[a]&&pi[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Pi(e),e.length>1){var r=e.map(function(u){return ci.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=pi[t],a=Ls(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;wo._pt=0,f.init(e,n?u+n:u,wo,0,[e]),f.render(1,f),wo._pt&&hp(1,wo)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var r,s=ci.to(e,wi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return Wt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Is(e.ease,el.ease)),Lm(el,e||{})},config:function(e){return Lm(Mi,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!pi[a]&&!Ei[a]&&tl(t+" effect requires "+a+" plugin.")}),Qu[t]=function(a,l,c){return n(Pi(a),wi(l||{},s),c)},o&&(ti.prototype[t]=function(a,l,c){return this.add(Qu[t](a,lr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){St[e]=Is(t)},parseEase:function(e,t){return arguments.length?Is(e,t):St},getById:function(e){return Wt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ti(e),r,s;for(n.smoothChildTiming=si(e.smoothChildTiming),Wt.remove(n),n._dp=0,n._time=n._tTime=Wt._time,r=Wt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof an&&r.vars.onComplete===r._targets[0]))&&ji(n,r,r._start-r._delay),r=s;return ji(Wt,n,0),n},context:function(e,t){return e?new Wv(e,t):kt},matchMedia:function(e){return new sb(e)},matchMediaRefresh:function(){return Ns.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ol()},addEventListener:function(e,t){var n=Dc[e]||(Dc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Dc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:Uw,wrapYoyo:Fw,distribute:Tv,random:Rv,snap:Av,normalize:Ow,getUnit:zn,clamp:Lw,splitColor:Iv,toArray:Pi,selector:Sh,mapRange:Pv,pipe:Iw,unitize:Nw,interpolate:Bw,shuffle:bv},install:dv,effects:Qu,ticker:gi,updateRoot:ti.updateRoot,plugins:pi,globalTimeline:Wt,core:{PropTween:ai,globals:pv,Tween:an,Timeline:ti,Animation:sl,getCache:Ls,_removeLinkedListItem:Du,reverting:function(){return An},context:function(e){return e&&kt&&(kt.data.push(e),e._ctx=kt),kt},suppressOverwrites:function(e){return jd=e}}};oi("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return su[i]=an[i]});gi.add(ti.updateRoot);wo=su.to({},{duration:0});var ob=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ab=function(e,t){var n=e._targets,r,s,o;for(r in t)for(s=n.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=ob(o,r)),o&&o.modifier&&o.modifier(t[r],e,n[s],r))},rf=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Mn(s)&&(l={},oi(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}ab(a,s)}}}},ci=su.registerPlugin({name:"attr",init:function(e,t,n,r,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)An?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},rf("roundProps",yh),rf("modifiers"),rf("snap",Av))||su;an.version=ti.version=ci.version="3.15.1";hv=1;tp()&&Vo();St.Power0;St.Power1;St.Power2;St.Power3;St.Power4;St.Linear;St.Quad;St.Cubic;St.Quart;St.Quint;St.Strong;St.Elastic;St.Back;St.SteppedEase;St.Bounce;St.Sine;St.Expo;St.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fm,Wr,Ro,dp,ws,Bm,pp,lb=function(){return typeof window<"u"},Cr={},xs=180/Math.PI,Co=Math.PI/180,eo=Math.atan2,zm=1e8,mp=/([A-Z])/g,cb=/(left|right|width|margin|padding|x)/i,ub=/[\s,\(]\S/,er={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Eh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},hb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},db=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},pb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Xv=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},qv=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},mb=function(e,t,n){return e.style[t]=n},gb=function(e,t,n){return e.style.setProperty(t,n)},_b=function(e,t,n){return e._gsap[t]=n},vb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},xb=function(e,t,n,r,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Sb=function(e,t,n,r,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},Xt="transform",li=Xt+"Origin",yb=function i(e,t){var n=this,r=this.target,s=r.style,o=r._gsap;if(e in Cr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=er[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Sr(r,a)}):this.tfm[e]=o.x?o[e]:Sr(r,e),e===li&&(this.tfm.zOrigin=o.zOrigin);else return er.transform.split(",").forEach(function(a){return i.call(n,a,t)});if(this.props.indexOf(Xt)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(li,t,"")),e=Xt}(s||t)&&this.props.push(e,t,s[e])},Yv=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Mb=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(mp,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=pp(),(!s||!s.isStart)&&!n[Xt]&&(Yv(n),r.zOrigin&&n[li]&&(n[li]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},$v=function(e,t){var n={target:e,props:[],revert:Mb,save:yb};return e._gsap||ci.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},Kv,wh=function(e,t){var n=Wr.createElementNS?Wr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Wr.createElement(e);return n&&n.style?n:Wr.createElement(e)},Si=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(mp,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Wo(t)||t,1)||""},km="O,Moz,ms,Ms,Webkit".split(","),Wo=function(e,t,n){var r=t||ws,s=r.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(km[o]+e in s););return o<0?null:(o===3?"ms":o>=0?km[o]:"")+e},bh=function(){lb()&&window.document&&(Fm=window,Wr=Fm.document,Ro=Wr.documentElement,ws=wh("div")||{style:{}},wh("div"),Xt=Wo(Xt),li=Xt+"Origin",ws.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Kv=!!Wo("perspective"),pp=ci.core.reverting,dp=1)},Hm=function(e){var t=e.ownerSVGElement,n=wh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),Ro.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),Ro.removeChild(n),s},Gm=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Jv=function(e){var t,n;try{t=e.getBBox()}catch{t=Hm(e),n=1}return t&&(t.width||t.height)||n||(t=Hm(e)),t&&!t.width&&!t.x&&!t.y?{x:+Gm(e,["x","cx","x1"])||0,y:+Gm(e,["y","cy","y1"])||0,width:0,height:0}:t},Zv=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Jv(e))},rs=function(e,t){if(t){var n=e.style,r;t in Cr&&t!==li&&(t=Xt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(mp,"-$1").toLowerCase())):n.removeAttribute(t)}},Xr=function(e,t,n,r,s,o){var a=new ai(e._pt,t,n,0,1,o?qv:Xv);return e._pt=a,a.b=r,a.e=s,e._props.push(n),a},Vm={deg:1,rad:1,turn:1},Eb={grid:1,flex:1},ss=function i(e,t,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=ws.style,l=cb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",m,_,p,g;if(r===o||!s||Vm[r]||Vm[o])return s;if(o!=="px"&&!d&&(s=i(e,t,n,"px")),g=e.getCTM&&Zv(e),(h||o==="%")&&(Cr[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],tn(h?s/m*f:s/100*m);if(a[l?"width":"height"]=f+(d?o:r),_=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Wr||!_.appendChild)&&(_=Wr.body),p=_._gsap,p&&h&&p.width&&l&&p.time===gi.time&&!p.uncache)return tn(s/p.width*f);if(h&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=f+r,m=e[u],x?e.style[t]=x:rs(e,t)}else(h||o==="%")&&!Eb[Si(_,"display")]&&(a.position=Si(e,"position")),_===e&&(a.position="static"),_.appendChild(ws),m=ws[u],_.removeChild(ws),a.position="absolute";return l&&h&&(p=Ls(_),p.time=gi.time,p.width=_[u]),tn(d?m*s/f:m&&s?f/m*s:0)},Sr=function(e,t,n,r){var s;return dp||bh(),t in er&&t!=="transform"&&(t=er[t],~t.indexOf(",")&&(t=t.split(",")[0])),Cr[t]&&t!=="transform"?(s=ll(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:au(Si(e,li))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=ou[t]&&ou[t](e,t,n)||Si(e,t)||gv(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?ss(e,t,s,n)+n:s},wb=function(e,t,n,r){if(!n||n==="none"){var s=Wo(t,e,1),o=s&&Si(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=Si(e,"borderTopColor"))}var a=new ai(this._pt,e.style,t,0,1,Gv),l=0,c=0,u,f,d,h,m,_,p,g,x,M,S,E;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Si(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(_=e.style[t],e.style[t]=r,r=Si(e,t)||r,_?e.style[t]=_:rs(e,t)),u=[n,r],Ov(u),n=u[0],r=u[1],d=n.match(Eo)||[],E=r.match(Eo)||[],E.length){for(;f=Eo.exec(r);)p=f[0],x=r.substring(l,f.index),m?m=(m+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(m=1),p!==(_=d[c++]||"")&&(h=parseFloat(_)||0,S=_.substr((h+"").length),p.charAt(1)==="="&&(p=Ao(h,p)+S),g=parseFloat(p),M=p.substr((g+"").length),l=Eo.lastIndex-M.length,M||(M=M||Mi.units[t]||S,l===r.length&&(r+=M,a.e+=M)),S!==M&&(h=ss(e,t,_,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:h,c:g-h,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?qv:Xv;return fv.test(r)&&(a.e=0),this._pt=a,a},Wm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bb=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=Wm[n]||n,t[1]=Wm[r]||r,t.join(" ")},Tb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Cr[a]&&(l=1,a=a==="transformOrigin"?li:Xt),rs(n,a);l&&(rs(n,Xt),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ll(n,1),o.uncache=1,Yv(r)))}},ou={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var o=e._pt=new ai(e._pt,t,n,0,0,Tb);return o.u=r,o.pr=-10,o.tween=s,e._props.push(n),1}}},al=[1,0,0,1,0,0],Qv={},jv=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Xm=function(e){var t=Si(e,Xt);return jv(t)?al:t.substr(7).match(uv).map(tn)},gp=function(e,t){var n=e._gsap||Ls(e),r=e.style,s=Xm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?al:s):(s===al&&!e.offsetParent&&e!==Ro&&!n.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Ro.appendChild(e)),s=Xm(e),l?r.display=l:rs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ro.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Th=function(e,t,n,r,s,o){var a=e._gsap,l=s||gp(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],m=l[1],_=l[2],p=l[3],g=l[4],x=l[5],M=t.split(" "),S=parseFloat(M[0])||0,E=parseFloat(M[1])||0,w,v,y,R;n?l!==al&&(v=h*p-m*_)&&(y=S*(p/v)+E*(-_/v)+(_*x-p*g)/v,R=S*(-m/v)+E*(h/v)-(h*x-m*g)/v,S=y,E=R):(w=Jv(e),S=w.x+(~M[0].indexOf("%")?S/100*w.width:S),E=w.y+(~(M[1]||M[0]).indexOf("%")?E/100*w.height:E)),r||r!==!1&&a.smooth?(g=S-c,x=E-u,a.xOffset=f+(g*h+x*_)-g,a.yOffset=d+(g*m+x*p)-x):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=E,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!n,e.style[li]="0px 0px",o&&(Xr(o,a,"xOrigin",c,S),Xr(o,a,"yOrigin",u,E),Xr(o,a,"xOffset",f,a.xOffset),Xr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ll=function(e,t){var n=e._gsap||new Fv(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Si(e,li)||"0",u,f,d,h,m,_,p,g,x,M,S,E,w,v,y,R,b,I,N,z,L,F,Y,O,Z,q,P,j,ue,De,ee,ge;return u=f=d=_=p=g=x=M=S=0,h=m=1,n.svg=!!(e.getCTM&&Zv(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Xt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Xt]!=="none"?l[Xt]:"")),r.scale=r.rotate=r.translate="none"),v=gp(e,n.svg),n.svg&&(n.uncache?(Z=e.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Th(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,v)),E=n.xOrigin||0,w=n.yOrigin||0,v!==al&&(I=v[0],N=v[1],z=v[2],L=v[3],u=F=v[4],f=Y=v[5],v.length===6?(h=Math.sqrt(I*I+N*N),m=Math.sqrt(L*L+z*z),_=I||N?eo(N,I)*xs:0,x=z||L?eo(z,L)*xs+_:0,x&&(m*=Math.abs(Math.cos(x*Co))),n.svg&&(u-=E-(E*I+w*z),f-=w-(E*N+w*L))):(ge=v[6],De=v[7],P=v[8],j=v[9],ue=v[10],ee=v[11],u=v[12],f=v[13],d=v[14],y=eo(ge,ue),p=y*xs,y&&(R=Math.cos(-y),b=Math.sin(-y),O=F*R+P*b,Z=Y*R+j*b,q=ge*R+ue*b,P=F*-b+P*R,j=Y*-b+j*R,ue=ge*-b+ue*R,ee=De*-b+ee*R,F=O,Y=Z,ge=q),y=eo(-z,ue),g=y*xs,y&&(R=Math.cos(-y),b=Math.sin(-y),O=I*R-P*b,Z=N*R-j*b,q=z*R-ue*b,ee=L*b+ee*R,I=O,N=Z,z=q),y=eo(N,I),_=y*xs,y&&(R=Math.cos(y),b=Math.sin(y),O=I*R+N*b,Z=F*R+Y*b,N=N*R-I*b,Y=Y*R-F*b,I=O,F=Z),p&&Math.abs(p)+Math.abs(_)>359.9&&(p=_=0,g=180-g),h=tn(Math.sqrt(I*I+N*N+z*z)),m=tn(Math.sqrt(Y*Y+ge*ge)),y=eo(F,Y),x=Math.abs(y)>2e-4?y*xs:0,S=ee?1/(ee<0?-ee:ee):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!jv(Si(e,Xt)),O&&e.setAttribute("transform",O))),Math.abs(x)>90&&Math.abs(x)<270&&(s?(h*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(m*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=tn(h),n.scaleY=tn(m),n.rotation=tn(_)+a,n.rotationX=tn(p)+a,n.rotationY=tn(g)+a,n.skewX=x+a,n.skewY=M+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[li]=au(c)),n.xOffset=n.yOffset=0,n.force3D=Mi.force3D,n.renderTransform=n.svg?Rb:Kv?ex:Ab,n.uncache=0,n},au=function(e){return(e=e.split(" "))[0]+" "+e[1]},sf=function(e,t,n){var r=zn(t);return tn(parseFloat(t)+parseFloat(ss(e,"x",n+"px",r)))+r},Ab=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,ex(e,t)},hs="0deg",da="0px",ds=") ",ex=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,m=n.scaleX,_=n.scaleY,p=n.transformPerspective,g=n.force3D,x=n.target,M=n.zOrigin,S="",E=g==="auto"&&e&&e!==1||g===!0;if(M&&(f!==hs||u!==hs)){var w=parseFloat(u)*Co,v=Math.sin(w),y=Math.cos(w),R;w=parseFloat(f)*Co,R=Math.cos(w),o=sf(x,o,v*R*-M),a=sf(x,a,-Math.sin(w)*-M),l=sf(x,l,y*R*-M+M)}p!==da&&(S+="perspective("+p+ds),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||o!==da||a!==da||l!==da)&&(S+=l!==da||E?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ds),c!==hs&&(S+="rotate("+c+ds),u!==hs&&(S+="rotateY("+u+ds),f!==hs&&(S+="rotateX("+f+ds),(d!==hs||h!==hs)&&(S+="skew("+d+", "+h+ds),(m!==1||_!==1)&&(S+="scale("+m+", "+_+ds),x.style[Xt]=S||"translate(0, 0)"},Rb=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,m=n.xOrigin,_=n.yOrigin,p=n.xOffset,g=n.yOffset,x=n.forceCSS,M=parseFloat(o),S=parseFloat(a),E,w,v,y,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=Co,c*=Co,E=Math.cos(l)*f,w=Math.sin(l)*f,v=Math.sin(l-c)*-d,y=Math.cos(l-c)*d,c&&(u*=Co,R=Math.tan(c-u),R=Math.sqrt(1+R*R),v*=R,y*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),E*=R,w*=R)),E=tn(E),w=tn(w),v=tn(v),y=tn(y)):(E=f,y=d,w=v=0),(M&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(M=ss(h,"x",o,"px"),S=ss(h,"y",a,"px")),(m||_||p||g)&&(M=tn(M+m-(m*E+_*v)+p),S=tn(S+_-(m*w+_*y)+g)),(r||s)&&(R=h.getBBox(),M=tn(M+r/100*R.width),S=tn(S+s/100*R.height)),R="matrix("+E+","+w+","+v+","+y+","+M+","+S+")",h.setAttribute("transform",R),x&&(h.style[Xt]=R)},Cb=function(e,t,n,r,s){var o=360,a=Mn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?xs:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-360)),f==="cw"&&c<0?c=(c+o*zm)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*zm)%o-~~(c/o)*o)),e._pt=d=new ai(e._pt,t,n,r,c,fb),d.e=u,d.u="deg",e._props.push(n),d},qm=function(e,t){for(var n in t)e[n]=t[n];return e},Pb=function(e,t,n){var r=qm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,f,d,h,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[Xt]=t,a=ll(n,1),rs(n,Xt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Xt],o[Xt]=t,a=ll(n,1),o[Xt]=c);for(l in Cr)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=zn(c),m=zn(u),f=h!==m?ss(n,l,c,m):parseFloat(c),d=parseFloat(u),e._pt=new ai(e._pt,a,l,f,d-f,Eh),e._pt.u=m||0,e._props.push(l));qm(a,r)};oi("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",o=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(a){return e<2?i+a:"border"+a+i});ou[e>1?"border"+i:i]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(m){return Sr(a,m,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(m,_){return h[m]=d[_]=d[_]||d[(_-1)/2|0]}),a.init(l,h,f)}});var tx={name:"css",register:bh,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,f,d,h,m,_,p,g,x,M,S,E,w,v,y,R;dp||bh(),this.styles=this.styles||$v(e),y=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(pi[_]&&Bv(_,t,n,r,e,s)))){if(h=typeof u,m=ou[_],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=il(u)),m)m(this,e,_,u,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",Zr.lastIndex=0,Zr.test(c)||(p=zn(c),g=zn(u),g?p!==g&&(c=ss(e,_,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,r,s,0,0,_),o.push(_),y.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,r,e,s):l[_],Mn(c)&&~c.indexOf("random(")&&(c=il(c)),zn(c+"")||c==="auto"||(c+=Mi.units[_]||zn(Sr(e,_))||""),(c+"").charAt(1)==="="&&(c=Sr(e,_))):c=Sr(e,_),d=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),f=parseFloat(u),_ in er&&(_==="autoAlpha"&&(d===1&&Sr(e,"visibility")==="hidden"&&f&&(d=0),y.push("visibility",0,a.visibility),Xr(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),_!=="scale"&&_!=="transform"&&(_=er[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in Cr,M){if(this.styles.save(_),R=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=Si(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=u,u=Si(e,"perspective"),b?e.style.perspective=b:rs(e,"perspective")}f=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ll(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new ai(this._pt,a,Xt,0,1,E.renderTransform,E,0,-1),S.dep=1),_==="scale")this._pt=new ai(this._pt,E,"scaleY",E.scaleY,(x?Ao(E.scaleY,x+f):f)-E.scaleY||0,Eh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){y.push(li,0,a[li]),u=bb(u),E.svg?Th(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==E.zOrigin&&Xr(this,E,"zOrigin",E.zOrigin,g),Xr(this,a,_,au(c),au(u)));continue}else if(_==="svgOrigin"){Th(e,u,1,w,0,this);continue}else if(_ in Qv){Cb(this,E,_,d,x?Ao(d,x+u):u);continue}else if(_==="smoothOrigin"){Xr(this,E,"smooth",E.smooth,u);continue}else if(_==="force3D"){E[_]=u;continue}else if(_==="transform"){Pb(this,u,e);continue}}else _ in a||(_=Wo(_)||_);if(M||(f||f===0)&&(d||d===0)&&!ub.test(u)&&_ in a)p=(c+"").substr((d+"").length),f||(f=0),g=zn(u)||(_ in Mi.units?Mi.units[_]:p),p!==g&&(d=ss(e,_,c,g)),this._pt=new ai(this._pt,M?E:a,_,d,(x?Ao(d,x+f):f)-d,!M&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?pb:Eh),this._pt.u=g||0,M&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=db):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=hb);else if(_ in a)wb.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,r,s);else if(_!=="parseTransform"){ip(_,u);continue}M||(_ in a?y.push(_,0,a[_]):typeof e[_]=="function"?y.push(_,2,e[_]()):y.push(_,1,c||e[_])),o.push(_)}}v&&Vv(this)},render:function(e,t){if(t.tween._time||!pp())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Sr,aliases:er,getSetter:function(e,t,n){var r=er[t];return r&&r.indexOf(",")<0&&(t=r),t in Cr&&t!==li&&(e._gsap.x||Sr(e,"x"))?n&&Bm===n?t==="scale"?vb:_b:(Bm=n||{})&&(t==="scale"?xb:Sb):e.style&&!ep(e.style[t])?mb:~t.indexOf("-")?gb:fp(e,t)},core:{_removeProperty:rs,_getMatrix:gp}};ci.utils.checkPrefix=Wo;ci.core.getStyleSaver=$v;(function(i,e,t,n){var r=oi(i+","+e+","+t,function(s){Cr[s]=1});oi(e,function(s){Mi.units[s]="deg",Qv[s]=1}),er[r[13]]=i+","+e,oi(n,function(s){var o=s.split(":");er[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Mi.units[i]="px"});ci.registerPlugin(tx);var qt=ci.registerPlugin(tx)||ci;qt.core.Tween;function Lb(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Db(i,e,t){return e&&Lb(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bn,Ic,ni,qr,Yr,Po,nx,Ss,Lo,ix,Mr,Bi,rx,sx=function(){return bn||typeof window<"u"&&(bn=window.gsap)&&bn.registerPlugin&&bn},ox=1,bo=[],mt=[],rr=[],za=Date.now,Ah=function(e,t){return t},Ib=function(){var e=Lo.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,mt),r.push.apply(r,rr),mt=n,rr=r,Ah=function(o,a){return t[o](a)}},Qr=function(e,t){return~rr.indexOf(e)&&rr[rr.indexOf(e)+1][t]},ka=function(e){return!!~ix.indexOf(e)},Xn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Wn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},zl="scrollLeft",kl="scrollTop",Rh=function(){return Mr&&Mr.isPressed||mt.cache++},lu=function(e,t){var n=function r(s){if(s||s===0){ox&&ni.history.scrollRestoration!=="manual"&&(ni.history.scrollRestoration="manual");var o=Mr&&Mr.isPressed;s=r.v=Math.round(s)||(Mr&&Mr.iOS?1:0),e(s),r.cacheID=mt.cache,o&&Ah("ss",s)}else(t||mt.cache!==r.cacheID||Ah("ref"))&&(r.cacheID=mt.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Zn={s:zl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:lu(function(i){return arguments.length?ni.scrollTo(i,fn.sc()):ni.pageXOffset||qr[zl]||Yr[zl]||Po[zl]||0})},fn={s:kl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Zn,sc:lu(function(i){return arguments.length?ni.scrollTo(Zn.sc(),i):ni.pageYOffset||qr[kl]||Yr[kl]||Po[kl]||0})},ei=function(e,t){return(t&&t._ctx&&t._ctx.selector||bn.utils.toArray)(e)[0]||(typeof e=="string"&&bn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Nb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},os=function(e,t){var n=t.s,r=t.sc;ka(e)&&(e=qr.scrollingElement||Yr);var s=mt.indexOf(e),o=r===fn.sc?1:2;!~s&&(s=mt.push(e)-1),mt[s+o]||Xn(e,"scroll",Rh);var a=mt[s+o],l=a||(mt[s+o]=lu(Qr(e,n),!0)||(ka(e)?r:lu(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=bn.getProperty(e,"scrollBehavior")==="smooth"),l},Ch=function(e,t,n){var r=e,s=e,o=za(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,_){var p=za();_||p-o>l?(s=r,r=m,a=o,o=p):n?r+=m:r=s+(m-s)/(p-a)*(o-a)},f=function(){s=r=n?0:r,a=o=0},d=function(m){var _=a,p=s,g=za();return(m||m===0)&&m!==r&&u(m),o===a||g-a>c?0:(r+(n?p:-p))/((n?g:o)-_)*1e3};return{update:u,reset:f,getVelocity:d}},pa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},Ym=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},ax=function(){Lo=bn.core.globals().ScrollTrigger,Lo&&Lo.core&&Ib()},lx=function(e){return bn=e||sx(),!Ic&&bn&&typeof document<"u"&&document.body&&(ni=window,qr=document,Yr=qr.documentElement,Po=qr.body,ix=[ni,qr,Yr,Po],bn.utils.clamp,rx=bn.core.context||function(){},Ss="onpointerenter"in Po?"pointer":"mouse",nx=nn.isTouch=ni.matchMedia&&ni.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ni||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Bi=nn.eventTypes=("ontouchstart"in Yr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Yr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ox=0},500),Ic=1),Lo||ax(),Ic};Zn.op=fn;mt.cache=0;var nn=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){Ic||lx(bn)||console.warn("Please gsap.registerPlugin(Observer)"),Lo||ax();var r=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,_=n.event,p=n.onDragStart,g=n.onDragEnd,x=n.onDrag,M=n.onPress,S=n.onRelease,E=n.onRight,w=n.onLeft,v=n.onUp,y=n.onDown,R=n.onChangeX,b=n.onChangeY,I=n.onChange,N=n.onToggleX,z=n.onToggleY,L=n.onHover,F=n.onHoverEnd,Y=n.onMove,O=n.ignoreCheck,Z=n.isNormalizer,q=n.onGestureStart,P=n.onGestureEnd,j=n.onWheel,ue=n.onEnable,De=n.onDisable,ee=n.onClick,ge=n.scrollSpeed,Ae=n.capture,Te=n.allowClicks,ve=n.lockAxis,Ie=n.onLockAxis;this.target=a=ei(a)||Yr,this.vars=n,h&&(h=bn.utils.toArray(h)),r=r||1e-9,s=s||0,m=m||1,ge=ge||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ni.getComputedStyle(Po).lineHeight)||22);var We,Re,Ve,Oe,te,pe,he,k=this,Me=0,qe=0,Ue=n.passive||!u&&n.passive!==!1,ze=os(a,Zn),$e=os(a,fn),Qe=ze(),B=$e(),it=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Bi[0]==="pointerdown",je=ka(a),Ze=a.ownerDocument||qr,xe=[0,0,0],ot=[0,0,0],ke=0,Ke=function(){return ke=za()},C=function(Se,re){return(k.event=Se)&&h&&Nb(Se.target,h)||re&&it&&Se.pointerType!=="touch"||O&&O(Se,re)},T=function(){k._vx.reset(),k._vy.reset(),Re.pause(),f&&f(k)},K=function(){var Se=k.deltaX=Ym(xe),re=k.deltaY=Ym(ot),V=Math.abs(Se)>=r,ae=Math.abs(re)>=r;I&&(V||ae)&&I(k,Se,re,xe,ot),V&&(E&&k.deltaX>0&&E(k),w&&k.deltaX<0&&w(k),R&&R(k),N&&k.deltaX<0!=Me<0&&N(k),Me=k.deltaX,xe[0]=xe[1]=xe[2]=0),ae&&(y&&k.deltaY>0&&y(k),v&&k.deltaY<0&&v(k),b&&b(k),z&&k.deltaY<0!=qe<0&&z(k),qe=k.deltaY,ot[0]=ot[1]=ot[2]=0),(Oe||Ve)&&(Y&&Y(k),Ve&&(p&&Ve===1&&p(k),x&&x(k),Ve=0),Oe=!1),pe&&!(pe=!1)&&Ie&&Ie(k),te&&(j(k),te=!1),We=0},_e=function(Se,re,V){xe[V]+=Se,ot[V]+=re,k._vx.update(Se),k._vy.update(re),c?We||(We=requestAnimationFrame(K)):K()},oe=function(Se,re){ve&&!he&&(k.axis=he=Math.abs(Se)>Math.abs(re)?"x":"y",pe=!0),he!=="y"&&(xe[2]+=Se,k._vx.update(Se,!0)),he!=="x"&&(ot[2]+=re,k._vy.update(re,!0)),c?We||(We=requestAnimationFrame(K)):K()},ye=function(Se){if(!C(Se,1)){Se=pa(Se,u);var re=Se.clientX,V=Se.clientY,ae=re-k.x,Q=V-k.y,Pe=k.isDragging;k.x=re,k.y=V,(Pe||(ae||Q)&&(Math.abs(k.startX-re)>=s||Math.abs(k.startY-V)>=s))&&(Ve||(Ve=Pe?2:1),Pe||(k.isDragging=!0),oe(ae,Q))}},Ce=k.onPress=function(de){C(de,1)||de&&de.button||(k.axis=he=null,Re.pause(),k.isPressed=!0,de=pa(de),Me=qe=0,k.startX=k.x=de.clientX,k.startY=k.y=de.clientY,k._vx.reset(),k._vy.reset(),Xn(Z?a:Ze,Bi[1],ye,Ue,!0),k.deltaX=k.deltaY=0,M&&M(k))},J=k.onRelease=function(de){if(!C(de,1)){Wn(Z?a:Ze,Bi[1],ye,!0);var Se=!isNaN(k.y-k.startY),re=k.isDragging,V=re&&(Math.abs(k.x-k.startX)>3||Math.abs(k.y-k.startY)>3),ae=pa(de);!V&&Se&&(k._vx.reset(),k._vy.reset(),u&&Te&&bn.delayedCall(.08,function(){if(za()-ke>300&&!de.defaultPrevented){if(de.target.click)de.target.click();else if(Ze.createEvent){var Q=Ze.createEvent("MouseEvents");Q.initMouseEvent("click",!0,!0,ni,1,ae.screenX,ae.screenY,ae.clientX,ae.clientY,!1,!1,!1,!1,0,null),de.target.dispatchEvent(Q)}}})),k.isDragging=k.isGesturing=k.isPressed=!1,f&&re&&!Z&&Re.restart(!0),Ve&&K(),g&&re&&g(k),S&&S(k,V)}},se=function(Se){return Se.touches&&Se.touches.length>1&&(k.isGesturing=!0)&&q(Se,k.isDragging)},Ee=function(){return(k.isGesturing=!1)||P(k)},U=function(Se){if(!C(Se)){var re=ze(),V=$e();_e((re-Qe)*ge,(V-B)*ge,1),Qe=re,B=V,f&&Re.restart(!0)}},X=function(Se){if(!C(Se)){Se=pa(Se,u),j&&(te=!0);var re=(Se.deltaMode===1?l:Se.deltaMode===2?ni.innerHeight:1)*m;_e(Se.deltaX*re,Se.deltaY*re,0),f&&!Z&&Re.restart(!0)}},$=function(Se){if(!C(Se)){var re=Se.clientX,V=Se.clientY,ae=re-k.x,Q=V-k.y;k.x=re,k.y=V,Oe=!0,f&&Re.restart(!0),(ae||Q)&&oe(ae,Q)}},fe=function(Se){k.event=Se,L(k)},ce=function(Se){k.event=Se,F(k)},me=function(Se){return C(Se)||pa(Se,u)&&ee(k)};Re=k._dc=bn.delayedCall(d||.25,T).pause(),k.deltaX=k.deltaY=0,k._vx=Ch(0,50,!0),k._vy=Ch(0,50,!0),k.scrollX=ze,k.scrollY=$e,k.isDragging=k.isGesturing=k.isPressed=!1,rx(this),k.enable=function(de){return k.isEnabled||(Xn(je?Ze:a,"scroll",Rh),o.indexOf("scroll")>=0&&Xn(je?Ze:a,"scroll",U,Ue,Ae),o.indexOf("wheel")>=0&&Xn(a,"wheel",X,Ue,Ae),(o.indexOf("touch")>=0&&nx||o.indexOf("pointer")>=0)&&(Xn(a,Bi[0],Ce,Ue,Ae),Xn(Ze,Bi[2],J),Xn(Ze,Bi[3],J),Te&&Xn(a,"click",Ke,!0,!0),ee&&Xn(a,"click",me),q&&Xn(Ze,"gesturestart",se),P&&Xn(Ze,"gestureend",Ee),L&&Xn(a,Ss+"enter",fe),F&&Xn(a,Ss+"leave",ce),Y&&Xn(a,Ss+"move",$)),k.isEnabled=!0,k.isDragging=k.isGesturing=k.isPressed=Oe=Ve=!1,k._vx.reset(),k._vy.reset(),Qe=ze(),B=$e(),de&&de.type&&Ce(de),ue&&ue(k)),k},k.disable=function(){k.isEnabled&&(bo.filter(function(de){return de!==k&&ka(de.target)}).length||Wn(je?Ze:a,"scroll",Rh),k.isPressed&&(k._vx.reset(),k._vy.reset(),Wn(Z?a:Ze,Bi[1],ye,!0)),Wn(je?Ze:a,"scroll",U,Ae),Wn(a,"wheel",X,Ae),Wn(a,Bi[0],Ce,Ae),Wn(Ze,Bi[2],J),Wn(Ze,Bi[3],J),Wn(a,"click",Ke,!0),Wn(a,"click",me),Wn(Ze,"gesturestart",se),Wn(Ze,"gestureend",Ee),Wn(a,Ss+"enter",fe),Wn(a,Ss+"leave",ce),Wn(a,Ss+"move",$),k.isEnabled=k.isPressed=k.isDragging=!1,De&&De(k))},k.kill=k.revert=function(){k.disable();var de=bo.indexOf(k);de>=0&&bo.splice(de,1),Mr===k&&(Mr=0)},bo.push(k),Z&&ka(a)&&(Mr=k),k.enable(_)},Db(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();nn.version="3.15.1";nn.create=function(i){return new nn(i)};nn.register=lx;nn.getAll=function(){return bo.slice()};nn.getById=function(i){return bo.filter(function(e){return e.vars.id===i})[0]};sx()&&bn.registerPlugin(nn);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Xe,So,pt,At,mi,bt,_p,cu,cl,Ha,Ta,Hl,Un,Ou,Ph,$n,$m,Km,yo,cx,of,ux,Yn,Lh,fx,hx,kr,Dh,vp,Do,xp,jr,Ih,af,Gl=1,Fn=Date.now,lf=Fn(),Li=0,Aa=0,Jm=function(e,t,n){var r=di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},Zm=function(e,t){return t&&(!di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Ob=function i(){return Aa&&requestAnimationFrame(i)},Qm=function(){return Ou=1},jm=function(){return Ou=0},Zi=function(e){return e},Ra=function(e){return Math.round(e*1e5)/1e5||0},dx=function(){return typeof window<"u"},px=function(){return Xe||dx()&&(Xe=window.gsap)&&Xe.registerPlugin&&Xe},ks=function(e){return!!~_p.indexOf(e)},mx=function(e){return(e==="Height"?xp:pt["inner"+e])||mi["client"+e]||bt["client"+e]},gx=function(e){return Qr(e,"getBoundingClientRect")||(ks(e)?function(){return Bc.width=pt.innerWidth,Bc.height=xp,Bc}:function(){return yr(e)})},Ub=function(e,t,n){var r=n.d,s=n.d2,o=n.a;return(o=Qr(e,"getBoundingClientRect"))?function(){return o()[r]}:function(){return(t?mx(s):e["client"+s])||0}},Fb=function(e,t){return!t||~rr.indexOf(e)?gx(e):function(){return Bc}},tr=function(e,t){var n=t.s,r=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+r)&&(o=Qr(e,n))?o()-gx(e)()[s]:ks(e)?(mi[n]||bt[n])-mx(r):e[n]-e["offset"+r])},Vl=function(e,t){for(var n=0;n<yo.length;n+=3)(!t||~t.indexOf(yo[n+1]))&&e(yo[n],yo[n+1],yo[n+2])},di=function(e){return typeof e=="string"},kn=function(e){return typeof e=="function"},Ca=function(e){return typeof e=="number"},ys=function(e){return typeof e=="object"},ma=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},to=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},no=Math.abs,_x="left",vx="top",Sp="right",yp="bottom",Os="width",Us="height",Ga="Right",Va="Left",Wa="Top",Xa="Bottom",on="padding",Ai="margin",Xo="Width",Mp="Height",un="px",Ri=function(e){return pt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Bb=function(e){var t=Ri(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},e0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yr=function(e,t){var n=t&&Ri(e)[Ph]!=="matrix(1, 0, 0, 1, 0, 0)"&&Xe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},uu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},xx=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},zb=function(e){return function(t){return Xe.utils.snap(xx(e),t)}},Ep=function(e){var t=Xe.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,o){o===void 0&&(o=.001);var a;if(!s)return t(r);if(s>0){for(r-=o,a=0;a<n.length;a++)if(n[a]>=r)return n[a];return n[a-1]}else for(a=n.length,r+=o;a--;)if(n[a]<=r)return n[a];return n[0]}:function(r,s,o){o===void 0&&(o=.001);var a=t(r);return!s||Math.abs(a-r)<o||a-r<0==s<0?a:t(s<0?r-e:r+e)}},kb=function(e){return function(t,n){return Ep(xx(e))(t,n.direction)}},Wl=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},xn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},vn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},Xl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},t0={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ql={toggleActions:"play",anticipatePin:0},fu={top:0,left:0,center:.5,bottom:1,right:1},Nc=function(e,t){if(di(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in fu?fu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Yl=function(e,t,n,r,s,o,a,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,m=At.createElement("div"),_=ks(n)||Qr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=_?bt:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,M=x?c:u,S="border-color:"+M+";font-size:"+f+";color:"+M+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&_?"fixed;":"absolute;"),(p||l||!_)&&(S+=(r===fn?Sp:yp)+":"+(o+parseFloat(d))+"px;"),a&&(S+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=x,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=S,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+r.op.d2],Oc(m,0,r,x),m},Oc=function(e,t,n,r){var s={display:"block"},o=n[r?"os2":"p2"],a=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+o+Xo]=1,s["border"+a+Xo]=0,s[n.p]=t+"px",Xe.set(e,s)},dt=[],Nh={},ul,n0=function(){return Fn()-Li>34&&(ul||(ul=requestAnimationFrame(wr)))},io=function(){(!Yn||!Yn.isPressed||Yn.startX>bt.clientWidth)&&(mt.cache++,Yn?ul||(ul=requestAnimationFrame(wr)):wr(),Li||Gs("scrollStart"),Li=Fn())},cf=function(){hx=pt.innerWidth,fx=pt.innerHeight},Pa=function(e){mt.cache++,(e===!0||!Un&&!ux&&!At.fullscreenElement&&!At.webkitFullscreenElement&&(!Lh||hx!==pt.innerWidth||Math.abs(pt.innerHeight-fx)>pt.innerHeight*.25))&&cu.restart(!0)},Hs={},Hb=[],Sx=function i(){return vn(ct,"scrollEnd",i)||bs(!0)},Gs=function(e){return Hs[e]&&Hs[e].map(function(t){return t()})||Hb},hi=[],yx=function(e){for(var t=0;t<hi.length;t+=5)(!e||hi[t+4]&&hi[t+4].query===e)&&(hi[t].style.cssText=hi[t+1],hi[t].getBBox&&hi[t].setAttribute("transform",hi[t+2]||""),hi[t+3].uncache=1)},Mx=function(){mt.cache++,mt.forEach(function(e){return kn(e)&&(e.rec=e())})},wp=function(e,t){var n;for($n=0;$n<dt.length;$n++)n=dt[$n],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));jr=!0,t&&yx(t),t||Gs("revert")},Ex=function(e,t){mt.cache++,(t||!Kn)&&mt.forEach(function(n){return kn(n)&&n.cacheID++&&(n.rec=0)}),di(e)&&(vp=e,pt.history.scrollRestoration!==e&&(pt.history.scrollRestoration=e))},Kn,Fs=0,i0,Gb=function(){if(i0!==Fs){var e=i0=Fs;requestAnimationFrame(function(){return e===Fs&&bs(!0)})}},wx=function(){bt.appendChild(Do),xp=!Yn&&Do.offsetHeight||pt.innerHeight,bt.removeChild(Do)},r0=function(e){return cl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},bs=function(e,t){if(mi=At.documentElement,bt=At.body,_p=[pt,At,mi,bt],Li&&!e&&!jr){xn(ct,"scrollEnd",Sx);return}wx(),Kn=ct.isRefreshing=!0,jr||Mx();var n=Gs("refreshInit");cx&&ct.sort(),t||wp(),mt.forEach(function(r){kn(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),dt.slice(0).forEach(function(r){return r.refresh()}),jr=!1,dt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",o=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-o),r.refresh()}}),Ih=1,r0(!0),dt.forEach(function(r){var s=tr(r.scroller,r._dir),o=r.vars.end==="max"||r._endClamp&&r.end>s,a=r._startClamp&&r.start>=s;(o||a)&&r.setPositions(a?s-1:r.start,o?Math.max(a?s:r.start+1,s):r.end,!0)}),r0(!1),Ih=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),mt.forEach(function(r){kn(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Ex(vp,1),cu.pause(),Fs++,Kn=2,wr(2),dt.forEach(function(r){return kn(r.vars.onRefresh)&&r.vars.onRefresh(r)}),Kn=ct.isRefreshing=!1,Gs("refresh")},Oh=0,Uc=1,qa,wr=function(e){if(e===2||!Kn&&!jr){ct.isUpdating=!0,qa&&qa.update(0);var t=dt.length,n=Fn(),r=n-lf>=50,s=t&&dt[0].scroll();if(Uc=Oh>s?-1:1,Kn||(Oh=s),r&&(Li&&!Ou&&n-Li>200&&(Li=0,Gs("scrollEnd")),Ta=lf,lf=n),Uc<0){for($n=t;$n-- >0;)dt[$n]&&dt[$n].update(0,r);Uc=1}else for($n=0;$n<t;$n++)dt[$n]&&dt[$n].update(0,r);ct.isUpdating=!1}ul=0},Uh=[_x,vx,yp,Sp,Ai+Xa,Ai+Ga,Ai+Wa,Ai+Va,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Fc=Uh.concat([Os,Us,"boxSizing","max"+Xo,"max"+Mp,"position",Ai,on,on+Wa,on+Ga,on+Xa,on+Va]),Vb=function(e,t,n){Io(n);var r=e._gsap;if(r.spacerIsNative)Io(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},uf=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Uh.length,o=t.style,a=e.style,l;s--;)l=Uh[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[yp]=a[Sp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Os]=uu(e,Zn)+un,o[Us]=uu(e,fn)+un,o[on]=a[Ai]=a[vx]=a[_x]="0",Io(r),a[Os]=a["max"+Xo]=n[Os],a[Us]=a["max"+Mp]=n[Us],a[on]=n[on],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Wb=/([A-Z])/g,Io=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,o;for((e.t._gsap||Xe.core.getCache(e.t)).uncache=1;r<n;r+=2)o=e[r+1],s=e[r],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Wb,"-$1").toLowerCase())}},$l=function(e){for(var t=Fc.length,n=e.style,r=[],s=0;s<t;s++)r.push(Fc[s],n[Fc[s]]);return r.t=e,r},Xb=function(e,t,n){for(var r=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],r.push(a,a in t?t[a]:e[o+1]);return r.t=e.t,r},Bc={left:0,top:0},s0=function(e,t,n,r,s,o,a,l,c,u,f,d,h,m){kn(e)&&(e=e(l)),di(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?Nc("0"+e.substr(3),n):0));var _=h?h.time():0,p,g,x;if(h&&h.seek(0),isNaN(e)||(e=+e),Ca(e))h&&(e=Xe.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),a&&Oc(a,n,r,!0);else{kn(t)&&(t=t(l));var M=(e||"0").split(" "),S,E,w,v;x=ei(t,l)||bt,S=yr(x)||{},(!S||!S.left&&!S.top)&&Ri(x).display==="none"&&(v=x.style.display,x.style.display="block",S=yr(x),v?x.style.display=v:x.style.removeProperty("display")),E=Nc(M[0],S[r.d]),w=Nc(M[1]||"0",n),e=S[r.p]-c[r.p]-u+E+s-w,a&&Oc(a,w,r,n-w<20||a._isStart&&w>20),n-=n-w}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var y=e+n,R=o._isStart;p="scroll"+r.d2,Oc(o,y,r,R&&y>20||!R&&(f?Math.max(bt[p],mi[p]):o.parentNode[p])<=y+1),f&&(c=yr(a),f&&(o.style[r.op.p]=c[r.op.p]-r.op.m-o._offset+un))}return h&&x&&(p=yr(x),h.seek(d),g=yr(x),h._caScrollDist=p[r.p]-g[r.p],e=e/h._caScrollDist*d),h&&h.seek(_),h?e:Math.round(e)},qb=/(webkit|moz|length|cssText|inset)/i,o0=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,o,a;if(t===bt){e._stOrig=s.cssText,a=Ri(e);for(o in a)!+o&&!qb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=r}else s.cssText=e._stOrig;Xe.core.getCache(e).uncache=1,t.appendChild(e)}},bx=function(e,t,n){var r=t,s=r;return function(o){var a=Math.round(e());return a!==r&&a!==s&&Math.abs(a-r)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=r,r=Math.round(o),r}},Kl=function(e,t,n){var r={};r[t.p]="+="+n,Xe.set(e,r)},a0=function(e,t){var n=os(e,t),r="_scroll"+t.p2,s=function o(a,l,c,u,f){var d=o.tween,h=l.onComplete,m={};c=c||n();var _=bx(n,c,function(){d.kill(),o.tween=0});return f=u&&f||0,u=u||a-c,d&&d.kill(),l[r]=a,l.inherit=!1,l.modifiers=m,m[r]=function(){return _(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){mt.cache++,o.tween&&wr()},l.onComplete=function(){o.tween=0,h&&h.call(d)},d=o.tween=Xe.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},xn(e,"wheel",n.wheelHandler),ct.isTouch&&xn(e,"touchmove",n.wheelHandler),s},ct=function(){function i(t,n){So||i.register(Xe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Dh(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Aa){this.update=this.refresh=this.kill=Zi;return}n=e0(di(n)||Ca(n)||n.nodeType?{trigger:n}:n,ql);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,m=s.pinSpacing,_=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,x=s.onSnapComplete,M=s.once,S=s.snap,E=s.pinReparent,w=s.pinSpacer,v=s.containerAnimation,y=s.fastScrollEnd,R=s.preventOverlaps,b=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Zn:fn,I=!f&&f!==0,N=ei(n.scroller||pt),z=Xe.core.getCache(N),L=ks(N),F=("pinType"in n?n.pinType:Qr(N,"pinType")||L&&"fixed")==="fixed",Y=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=I&&n.toggleActions.split(" "),Z="markers"in n?n.markers:ql.markers,q=L?0:parseFloat(Ri(N)["border"+b.p2+Xo])||0,P=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(P)},ue=Ub(N,L,b),De=Fb(N,L),ee=0,ge=0,Ae=0,Te=os(N,b),ve,Ie,We,Re,Ve,Oe,te,pe,he,k,Me,qe,Ue,ze,$e,Qe,B,it,je,Ze,xe,ot,ke,Ke,C,T,K,_e,oe,ye,Ce,J,se,Ee,U,X,$,fe,ce;if(P._startClamp=P._endClamp=!1,P._dir=b,p*=45,P.scroller=N,P.scroll=v?v.time.bind(v):Te,Re=Te(),jr&&Te.rec==null&&(Te.rec=Re),P.vars=n,r=r||n.animation,"refreshPriority"in n&&(cx=1,n.refreshPriority===-9999&&(qa=P)),z.tweenScroll=z.tweenScroll||{top:a0(N,fn),left:a0(N,Zn)},P.tweenTo=ve=z.tweenScroll[b.p],P.scrubDuration=function(V){se=Ca(V)&&V,se?J?J.duration(V):J=Xe.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:se,paused:!0,onComplete:function(){return g&&g(P)}}):(J&&J.progress(1).kill(),J=0)},r&&(r.vars.lazy=!1,r._initted&&!P.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),P.animation=r.pause(),r.scrollTrigger=P,P.scrubDuration(f),ye=0,l||(l=r.vars.id)),S&&((!ys(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in bt.style&&Xe.set(L?[bt,mi]:N,{scrollBehavior:"auto"}),mt.forEach(function(V){return kn(V)&&V.target===(L?At.scrollingElement||mi:N)&&(V.smooth=!1)}),We=kn(S.snapTo)?S.snapTo:S.snapTo==="labels"?zb(r):S.snapTo==="labelsDirectional"?kb(r):S.directional!==!1?function(V,ae){return Ep(S.snapTo)(V,Fn()-ge<500?0:ae.direction)}:Xe.utils.snap(S.snapTo),Ee=S.duration||{min:.1,max:2},Ee=ys(Ee)?Ha(Ee.min,Ee.max):Ha(Ee,Ee),U=Xe.delayedCall(S.delay||se/2||.1,function(){var V=Te(),ae=Fn()-ge<500,Q=ve.tween;if((ae||Math.abs(P.getVelocity())<10)&&!Q&&!Ou&&ee!==V){var Pe=(V-Oe)/ze,nt=r&&!I?r.totalProgress():Pe,et=ae?0:(nt-Ce)/(Fn()-Ta)*1e3||0,vt=Xe.utils.clamp(-Pe,1-Pe,no(et/2)*et/.185),Ut=Pe+(S.inertia===!1?0:vt),Tt,yt,ht=S,Dt=ht.onStart,_t=ht.onInterrupt,mn=ht.onComplete;if(Tt=We(Ut,P),Ca(Tt)||(Tt=Ut),yt=Math.max(0,Math.round(Oe+Tt*ze)),V<=te&&V>=Oe&&yt!==V){if(Q&&!Q._initted&&Q.data<=no(yt-V))return;S.inertia===!1&&(vt=Tt-Pe),ve(yt,{duration:Ee(no(Math.max(no(Ut-nt),no(Tt-nt))*.185/et/.05||0)),ease:S.ease||"power3",data:no(yt-V),onInterrupt:function(){return U.restart(!0)&&_t&&to(P,_t)},onComplete:function(){P.update(),ee=Te(),r&&!I&&(J?J.resetTo("totalProgress",Tt,r._tTime/r._tDur):r.progress(Tt)),ye=Ce=r&&!I?r.totalProgress():P.progress,x&&x(P),mn&&to(P,mn)}},V,vt*ze,yt-V-vt*ze),Dt&&to(P,Dt,ve.tween)}}else P.isActive&&ee!==V&&U.restart(!0)}).pause()),l&&(Nh[l]=P),d=P.trigger=ei(d||h!==!0&&h),ce=d&&d._gsap&&d._gsap.stRevert,ce&&(ce=ce(P)),h=h===!0?d:ei(h),di(a)&&(a={targets:d,className:a}),h&&(m===!1||m===Ai||(m=!m&&h.parentNode&&h.parentNode.style&&Ri(h.parentNode).display==="flex"?!1:on),P.pin=h,Ie=Xe.core.getCache(h),Ie.spacer?$e=Ie.pinState:(w&&(w=ei(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ie.spacerIsNative=!!w,w&&(Ie.spacerState=$l(w))),Ie.spacer=it=w||At.createElement("div"),it.classList.add("pin-spacer"),l&&it.classList.add("pin-spacer-"+l),Ie.pinState=$e=$l(h)),n.force3D!==!1&&Xe.set(h,{force3D:!0}),P.spacer=it=Ie.spacer,oe=Ri(h),Ke=oe[m+b.os2],Ze=Xe.getProperty(h),xe=Xe.quickSetter(h,b.a,un),uf(h,it,oe),B=$l(h)),Z){qe=ys(Z)?e0(Z,t0):t0,k=Yl("scroller-start",l,N,b,qe,0),Me=Yl("scroller-end",l,N,b,qe,0,k),je=k["offset"+b.op.d2];var me=ei(Qr(N,"content")||N);pe=this.markerStart=Yl("start",l,me,b,qe,je,0,v),he=this.markerEnd=Yl("end",l,me,b,qe,je,0,v),v&&(fe=Xe.quickSetter([pe,he],b.a,un)),!F&&!(rr.length&&Qr(N,"fixedMarkers")===!0)&&(Bb(L?bt:N),Xe.set([k,Me],{force3D:!0}),T=Xe.quickSetter(k,b.a,un),_e=Xe.quickSetter(Me,b.a,un))}if(v){var de=v.vars.onUpdate,Se=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){P.update(0,0,1),de&&de.apply(v,Se||[])})}if(P.previous=function(){return dt[dt.indexOf(P)-1]},P.next=function(){return dt[dt.indexOf(P)+1]},P.revert=function(V,ae){if(!ae)return P.kill(!0);var Q=V!==!1||!P.enabled,Pe=Un;Q!==P.isReverted&&(Q&&(X=Math.max(Te(),P.scroll.rec||0),Ae=P.progress,$=r&&r.progress()),pe&&[pe,he,k,Me].forEach(function(nt){return nt.style.display=Q?"none":"block"}),Q&&(Un=P,P.update(Q)),h&&(!E||!P.isActive)&&(Q?Vb(h,it,$e):uf(h,it,Ri(h),C)),Q||P.update(Q),Un=Pe,P.isReverted=Q)},P.refresh=function(V,ae,Q,Pe){if(!((Un||!P.enabled)&&!ae)){if(h&&V&&Li){xn(i,"scrollEnd",Sx);return}!Kn&&j&&j(P),Un=P,ve.tween&&!Q&&(ve.tween.kill(),ve.tween=0),J&&J.pause(),_&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(D){return D.vars.immediateRender&&D.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var nt=ue(),et=De(),vt=v?v.duration():tr(N,b),Ut=ze<=.01||!ze,Tt=0,yt=Pe||0,ht=ys(Q)?Q.end:n.end,Dt=n.endTrigger||d,_t=ys(Q)?Q.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),mn=P.pinnedContainer=n.pinnedContainer&&ei(n.pinnedContainer,P),Cn=d&&Math.max(0,dt.indexOf(P))||0,Ft=Cn,Ht,Jt,Pn,hr,Zt,Bt,Ln,Dr,js,Ii,A,G,ne;for(Z&&ys(Q)&&(G=Xe.getProperty(k,b.p),ne=Xe.getProperty(Me,b.p));Ft-- >0;)Bt=dt[Ft],Bt.end||Bt.refresh(0,1)||(Un=P),Ln=Bt.pin,Ln&&(Ln===d||Ln===h||Ln===mn)&&!Bt.isReverted&&(Ii||(Ii=[]),Ii.unshift(Bt),Bt.revert(!0,!0)),Bt!==dt[Ft]&&(Cn--,Ft--);for(kn(_t)&&(_t=_t(P)),_t=Jm(_t,"start",P),Oe=s0(_t,d,nt,b,Te(),pe,k,P,et,q,F,vt,v,P._startClamp&&"_startClamp")||(h?-.001:0),kn(ht)&&(ht=ht(P)),di(ht)&&!ht.indexOf("+=")&&(~ht.indexOf(" ")?ht=(di(_t)?_t.split(" ")[0]:"")+ht:(Tt=Nc(ht.substr(2),nt),ht=di(_t)?_t:(v?Xe.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Oe):Oe)+Tt,Dt=d)),ht=Jm(ht,"end",P),te=Math.max(Oe,s0(ht||(Dt?"100% 0":vt),Dt,nt,b,Te()+Tt,he,Me,P,et,q,F,vt,v,P._endClamp&&"_endClamp"))||-.001,Tt=0,Ft=Cn;Ft--;)Bt=dt[Ft]||{},Ln=Bt.pin,Ln&&Bt.start-Bt._pinPush<=Oe&&!v&&Bt.end>0&&(Ht=Bt.end-(P._startClamp?Math.max(0,Bt.start):Bt.start),(Ln===d&&Bt.start-Bt._pinPush<Oe||Ln===mn)&&isNaN(_t)&&(Tt+=Ht*(1-Bt.progress)),Ln===h&&(yt+=Ht));if(Oe+=Tt,te+=Tt,P._startClamp&&(P._startClamp+=Tt),P._endClamp&&!Kn&&(P._endClamp=te||-.001,te=Math.min(te,tr(N,b))),ze=te-Oe||(Oe-=.01)&&.001,Ut&&(Ae=Xe.utils.clamp(0,1,Xe.utils.normalize(Oe,te,X))),P._pinPush=yt,pe&&Tt&&(Ht={},Ht[b.a]="+="+Tt,mn&&(Ht[b.p]="-="+Te()),Xe.set([pe,he],Ht)),h&&!(Ih&&P.end>=tr(N,b)))Ht=Ri(h),hr=b===fn,Pn=Te(),ot=parseFloat(Ze(b.a))+yt,!vt&&te>1&&(A=(L?At.scrollingElement||mi:N).style,A={style:A,value:A["overflow"+b.a.toUpperCase()]},L&&Ri(bt)["overflow"+b.a.toUpperCase()]!=="scroll"&&(A.style["overflow"+b.a.toUpperCase()]="scroll")),uf(h,it,Ht),B=$l(h),Jt=yr(h,!0),Dr=F&&os(N,hr?Zn:fn)(),m?(C=[m+b.os2,ze+yt+un],C.t=it,Ft=m===on?uu(h,b)+ze+yt:0,Ft&&(C.push(b.d,Ft+un),it.style.flexBasis!=="auto"&&(it.style.flexBasis=Ft+un)),Io(C),mn&&dt.forEach(function(D){D.pin===mn&&D.vars.pinSpacing!==!1&&(D._subPinOffset=!0)}),F&&Te(X)):(Ft=uu(h,b),Ft&&it.style.flexBasis!=="auto"&&(it.style.flexBasis=Ft+un)),F&&(Zt={top:Jt.top+(hr?Pn-Oe:Dr)+un,left:Jt.left+(hr?Dr:Pn-Oe)+un,boxSizing:"border-box",position:"fixed"},Zt[Os]=Zt["max"+Xo]=Math.ceil(Jt.width)+un,Zt[Us]=Zt["max"+Mp]=Math.ceil(Jt.height)+un,Zt[Ai]=Zt[Ai+Wa]=Zt[Ai+Ga]=Zt[Ai+Xa]=Zt[Ai+Va]="0",Zt[on]=Ht[on],Zt[on+Wa]=Ht[on+Wa],Zt[on+Ga]=Ht[on+Ga],Zt[on+Xa]=Ht[on+Xa],Zt[on+Va]=Ht[on+Va],Qe=Xb($e,Zt,E),Kn&&Te(0)),r?(js=r._initted,of(1),r.render(r.duration(),!0,!0),ke=Ze(b.a)-ot+ze+yt,K=Math.abs(ze-ke)>1,F&&K&&Qe.splice(Qe.length-2,2),r.render(0,!0,!0),js||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),of(0)):ke=ze,A&&(A.value?A.style["overflow"+b.a.toUpperCase()]=A.value:A.style.removeProperty("overflow-"+b.a));else if(d&&Te()&&!v)for(Jt=d.parentNode;Jt&&Jt!==bt;)Jt._pinOffset&&(Oe-=Jt._pinOffset,te-=Jt._pinOffset),Jt=Jt.parentNode;Ii&&Ii.forEach(function(D){return D.revert(!1,!0)}),P.start=Oe,P.end=te,Re=Ve=Kn?X:Te(),!v&&!Kn&&!jr&&(Re<X&&Te(X),P.scroll.rec=0),P.revert(!1,!0),ge=Fn(),U&&(ee=-1,U.restart(!0)),Un=0,r&&I&&(r._initted||$)&&r.progress()!==$&&r.progress($||0,!0).render(r.time(),!0,!0),(Ut||Ae!==P.progress||v||_||r&&!r._initted)&&(r&&!I&&(r._initted||Ae||r.vars.immediateRender!==!1)&&r.totalProgress(v&&Oe<-.001&&!Ae?Xe.utils.normalize(Oe,te,0):Ae,!0),P.progress=Ut||(Re-Oe)/ze===Ae?0:Ae),h&&m&&(it._pinOffset=Math.round(P.progress*ke)),J&&J.invalidate(),isNaN(G)||(G-=Xe.getProperty(k,b.p),ne-=Xe.getProperty(Me,b.p),Kl(k,b,G),Kl(pe,b,G-(Pe||0)),Kl(Me,b,ne),Kl(he,b,ne-(Pe||0))),Ut&&!Kn&&P.update(),u&&!Kn&&!Ue&&(Ue=!0,u(P),Ue=!1)}},P.getVelocity=function(){return(Te()-Ve)/(Fn()-Ta)*1e3||0},P.endAnimation=function(){ma(P.callbackAnimation),r&&(J?J.progress(1):r.paused()?I||ma(r,P.direction<0,1):ma(r,r.reversed()))},P.labelToScroll=function(V){return r&&r.labels&&(Oe||P.refresh()||Oe)+r.labels[V]/r.duration()*ze||0},P.getTrailing=function(V){var ae=dt.indexOf(P),Q=P.direction>0?dt.slice(0,ae).reverse():dt.slice(ae+1);return(di(V)?Q.filter(function(Pe){return Pe.vars.preventOverlaps===V}):Q).filter(function(Pe){return P.direction>0?Pe.end<=Oe:Pe.start>=te})},P.update=function(V,ae,Q){if(!(v&&!Q&&!V)){var Pe=Kn===!0?X:P.scroll(),nt=V?0:(Pe-Oe)/ze,et=nt<0?0:nt>1?1:nt||0,vt=P.progress,Ut,Tt,yt,ht,Dt,_t,mn,Cn;if(ae&&(Ve=Re,Re=v?Te():Pe,S&&(Ce=ye,ye=r&&!I?r.totalProgress():et)),p&&h&&!Un&&!Gl&&Li&&(!et&&Oe<Pe+(Pe-Ve)/(Fn()-Ta)*p?et=1e-4:et===1&&te>Pe+(Pe-Ve)/(Fn()-Ta)*p&&(et=.9999)),et!==vt&&P.enabled){if(Ut=P.isActive=!!et&&et<1,Tt=!!vt&&vt<1,_t=Ut!==Tt,Dt=_t||!!et!=!!vt,P.direction=et>vt?1:-1,P.progress=et,Dt&&!Un&&(yt=et&&!vt?0:et===1?1:vt===1?2:3,I&&(ht=!_t&&O[yt+1]!=="none"&&O[yt+1]||O[yt],Cn=r&&(ht==="complete"||ht==="reset"||ht in r))),R&&(_t||Cn)&&(Cn||f||!r)&&(kn(R)?R(P):P.getTrailing(R).forEach(function(Pn){return Pn.endAnimation()})),I||(J&&!Un&&!Gl?(J._dp._time-J._start!==J._time&&J.render(J._dp._time-J._start),J.resetTo?J.resetTo("totalProgress",et,r._tTime/r._tDur):(J.vars.totalProgress=et,J.invalidate().restart())):r&&r.totalProgress(et,!!(Un&&(ge||V)))),h){if(V&&m&&(it.style[m+b.os2]=Ke),!F)xe(Ra(ot+ke*et));else if(Dt){if(mn=!V&&et>vt&&te+1>Pe&&Pe+1>=tr(N,b),E)if(!V&&(Ut||mn)){var Ft=yr(h,!0),Ht=Pe-Oe;o0(h,bt,Ft.top+(b===fn?Ht:0)+un,Ft.left+(b===fn?0:Ht)+un)}else o0(h,it);Io(Ut||mn?Qe:B),K&&et<1&&Ut||xe(ot+(et===1&&!mn?ke:0))}}S&&!ve.tween&&!Un&&!Gl&&U.restart(!0),a&&(_t||M&&et&&(et<1||!af))&&cl(a.targets).forEach(function(Pn){return Pn.classList[Ut||M?"add":"remove"](a.className)}),o&&!I&&!V&&o(P),Dt&&!Un?(I&&(Cn&&(ht==="complete"?r.pause().totalProgress(1):ht==="reset"?r.restart(!0).pause():ht==="restart"?r.restart(!0):r[ht]()),o&&o(P)),(_t||!af)&&(c&&_t&&to(P,c),Y[yt]&&to(P,Y[yt]),M&&(et===1?P.kill(!1,1):Y[yt]=0),_t||(yt=et===1?1:3,Y[yt]&&to(P,Y[yt]))),y&&!Ut&&Math.abs(P.getVelocity())>(Ca(y)?y:2500)&&(ma(P.callbackAnimation),J?J.progress(1):ma(r,ht==="reverse"?1:!et,1))):I&&o&&!Un&&o(P)}if(_e){var Jt=v?Pe/v.duration()*(v._caScrollDist||0):Pe;T(Jt+(k._isFlipped?1:0)),_e(Jt)}fe&&fe(-Pe/v.duration()*(v._caScrollDist||0))}},P.enable=function(V,ae){P.enabled||(P.enabled=!0,xn(N,"resize",Pa),L||xn(N,"scroll",io),j&&xn(i,"refreshInit",j),V!==!1&&(P.progress=Ae=0,Re=Ve=ee=Te()),ae!==!1&&P.refresh())},P.getTween=function(V){return V&&ve?ve.tween:J},P.setPositions=function(V,ae,Q,Pe){if(v){var nt=v.scrollTrigger,et=v.duration(),vt=nt.end-nt.start;V=nt.start+vt*V/et,ae=nt.start+vt*ae/et}P.refresh(!1,!1,{start:Zm(V,Q&&!!P._startClamp),end:Zm(ae,Q&&!!P._endClamp)},Pe),P.update()},P.adjustPinSpacing=function(V){if(C&&V){var ae=C.indexOf(b.d)+1;C[ae]=parseFloat(C[ae])+V+un,C[1]=parseFloat(C[1])+V+un,Io(C)}},P.disable=function(V,ae){if(V!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ae||J&&J.pause(),X=0,Ie&&(Ie.uncache=1),j&&vn(i,"refreshInit",j),U&&(U.pause(),ve.tween&&ve.tween.kill()&&(ve.tween=0)),!L)){for(var Q=dt.length;Q--;)if(dt[Q].scroller===N&&dt[Q]!==P)return;vn(N,"resize",Pa),L||vn(N,"scroll",io)}},P.kill=function(V,ae){P.disable(V,ae),J&&!ae&&J.kill(),l&&delete Nh[l];var Q=dt.indexOf(P);Q>=0&&dt.splice(Q,1),Q===$n&&Uc>0&&$n--,Q=0,dt.forEach(function(Pe){return Pe.scroller===P.scroller&&(Q=1)}),Q||Kn||jr||(P.scroll.rec=0),r&&(r.scrollTrigger=null,V&&r.revert({kill:!1}),ae||r.kill()),pe&&[pe,he,k,Me].forEach(function(Pe){return Pe.parentNode&&Pe.parentNode.removeChild(Pe)}),qa===P&&(qa=0),h&&(Ie&&(Ie.uncache=1),Q=0,dt.forEach(function(Pe){return Pe.pin===h&&Q++}),Q||(Ie.spacer=0)),n.onKill&&n.onKill(P)},dt.push(P),P.enable(!1,!1),ce&&ce(P),r&&r.add&&!ze){var re=P.update;P.update=function(){P.update=re,mt.cache++,Oe||te||P.refresh()},Xe.delayedCall(.01,P.update),ze=.01,Oe=te=0}else P.refresh();h&&Gb()},i.register=function(n){return So||(Xe=n||px(),dx()&&window.document&&i.enable(),So=Aa),So},i.defaults=function(n){if(n)for(var r in n)ql[r]=n[r];return ql},i.disable=function(n,r){Aa=0,dt.forEach(function(o){return o[r?"kill":"disable"](n)}),vn(pt,"wheel",io),vn(At,"scroll",io),clearInterval(Hl),vn(At,"touchcancel",Zi),vn(bt,"touchstart",Zi),Wl(vn,At,"pointerdown,touchstart,mousedown",Qm),Wl(vn,At,"pointerup,touchend,mouseup",jm),cu.kill(),Vl(vn);for(var s=0;s<mt.length;s+=3)Xl(vn,mt[s],mt[s+1]),Xl(vn,mt[s],mt[s+2])},i.enable=function(){if(pt=window,At=document,mi=At.documentElement,bt=At.body,Xe){if(cl=Xe.utils.toArray,Ha=Xe.utils.clamp,Dh=Xe.core.context||Zi,of=Xe.core.suppressOverwrites||Zi,vp=pt.history.scrollRestoration||"auto",Oh=pt.pageYOffset||0,Xe.core.globals("ScrollTrigger",i),bt){Aa=1,Do=document.createElement("div"),Do.style.height="100vh",Do.style.position="absolute",wx(),Ob(),nn.register(Xe),i.isTouch=nn.isTouch,kr=nn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Lh=nn.isTouch===1,xn(pt,"wheel",io),_p=[pt,At,mi,bt],Xe.matchMedia?(i.matchMedia=function(u){var f=Xe.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Xe.addEventListener("matchMediaInit",function(){Mx(),wp()}),Xe.addEventListener("matchMediaRevert",function(){return yx()}),Xe.addEventListener("matchMedia",function(){bs(0,1),Gs("matchMedia")}),Xe.matchMedia().add("(orientation: portrait)",function(){return cf(),cf})):console.warn("Requires GSAP 3.11.0 or later"),cf(),xn(At,"scroll",io);var n=bt.hasAttribute("style"),r=bt.style,s=r.borderTopStyle,o=Xe.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",a=yr(bt),fn.m=Math.round(a.top+fn.sc())||0,Zn.m=Math.round(a.left+Zn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(bt.setAttribute("style",""),bt.removeAttribute("style")),Hl=setInterval(n0,250),Xe.delayedCall(.5,function(){return Gl=0}),xn(At,"touchcancel",Zi),xn(bt,"touchstart",Zi),Wl(xn,At,"pointerdown,touchstart,mousedown",Qm),Wl(xn,At,"pointerup,touchend,mouseup",jm),Ph=Xe.utils.checkPrefix("transform"),Fc.push(Ph),So=Fn(),cu=Xe.delayedCall(.2,bs).pause(),yo=[At,"visibilitychange",function(){var u=pt.innerWidth,f=pt.innerHeight;At.hidden?($m=u,Km=f):($m!==u||Km!==f)&&Pa()},At,"DOMContentLoaded",bs,pt,"load",bs,pt,"resize",Pa],Vl(xn),dt.forEach(function(u){return u.enable(0,1)}),l=0;l<mt.length;l+=3)Xl(vn,mt[l],mt[l+1]),Xl(vn,mt[l],mt[l+2])}else if(At){var c=function u(){i.enable(),At.removeEventListener("DOMContentLoaded",u)};At.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(af=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(Hl)||(Hl=r)&&setInterval(n0,r),"ignoreMobileResize"in n&&(Lh=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(Vl(vn)||Vl(xn,n.autoRefreshEvents||"none"),ux=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=ei(n),o=mt.indexOf(s),a=ks(s);~o&&mt.splice(o,a?6:2),r&&(a?rr.unshift(pt,r,bt,r,mi,r):rr.unshift(s,r))},i.clearMatchMedia=function(n){dt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var o=(di(n)?ei(n):n).getBoundingClientRect(),a=o[s?Os:Us]*r||0;return s?o.right-a>0&&o.left+a<pt.innerWidth:o.bottom-a>0&&o.top+a<pt.innerHeight},i.positionInViewport=function(n,r,s){di(n)&&(n=ei(n));var o=n.getBoundingClientRect(),a=o[s?Os:Us],l=r==null?a/2:r in fu?fu[r]*a:~r.indexOf("%")?parseFloat(r)*a/100:parseFloat(r)||0;return s?(o.left+l)/pt.innerWidth:(o.top+l)/pt.innerHeight},i.killAll=function(n){if(dt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Hs.killAll||[];Hs={},r.forEach(function(s){return s()})}},i}();ct.version="3.15.1";ct.saveStyles=function(i){return i?cl(i).forEach(function(e){if(e&&e.style){var t=hi.indexOf(e);t>=0&&hi.splice(t,5),hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Xe.core.getCache(e),Dh())}}):hi};ct.revert=function(i,e){return wp(!i,e)};ct.create=function(i,e){return new ct(i,e)};ct.refresh=function(i){return i?Pa(!0):(So||ct.register())&&bs(!0)};ct.update=function(i){return++mt.cache&&wr(i===!0?2:0)};ct.clearScrollMemory=Ex;ct.maxScroll=function(i,e){return tr(i,e?Zn:fn)};ct.getScrollFunc=function(i,e){return os(ei(i),e?Zn:fn)};ct.getById=function(i){return Nh[i]};ct.getAll=function(){return dt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};ct.isScrolling=function(){return!!Li};ct.snapDirectional=Ep;ct.addEventListener=function(i,e){var t=Hs[i]||(Hs[i]=[]);~t.indexOf(e)||t.push(e)};ct.removeEventListener=function(i,e){var t=Hs[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ct.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var f=[],d=[],h=Xe.delayedCall(r,function(){u(f,d),f=[],d=[]}).pause();return function(m){f.length||h.restart(!0),f.push(m.trigger),d.push(m),s<=f.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&kn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return kn(s)&&(s=s(),xn(ct,"refresh",function(){return s=e.batchMax()})),cl(i).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ct.create(c))}),t};var l0=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},ff=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(nn.isTouch?" pinch-zoom":""):"none",e===mi&&i(bt,t)},Jl={auto:1,scroll:1},Yb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||Xe.core.getCache(s),a=Fn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==bt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Jl[(l=Ri(s)).overflowY]||Jl[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!ks(s)&&(Jl[(l=Ri(s)).overflowY]||Jl[l.overflowX]),o._isScrollT=a}(o._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Tx=function(e,t,n,r){return nn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Yb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&xn(At,nn.eventTypes[0],u0,!1,!0)},onDisable:function(){return vn(At,nn.eventTypes[0],u0,!0)}})},$b=/(input|label|select|textarea)/i,c0,u0=function(e){var t=$b.test(e.target.tagName);(t||c0)&&(e._gsapAllow=!0,c0=t)},Kb=function(e){ys(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=ei(e.target)||mi,u=Xe.core.globals().ScrollSmoother,f=u&&u.get(),d=kr&&(e.content&&ei(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=os(c,fn),m=os(c,Zn),_=1,p=(nn.isTouch&&pt.visualViewport?pt.visualViewport.scale*pt.visualViewport.width:pt.outerWidth)/pt.innerWidth,g=0,x=kn(r)?function(){return r(a)}:function(){return r||2.8},M,S,E=Tx(c,e.type,!0,s),w=function(){return S=!1},v=Zi,y=Zi,R=function(){l=tr(c,fn),y=Ha(kr?1:0,l),n&&(v=Ha(0,tr(c,Zn))),M=Fs},b=function(){d._gsap.y=Ra(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var Z=Ra(a.deltaY/2),q=y(h.v-Z);if(d&&q!==h.v+h.offset){h.offset=q-h.v;var P=Ra((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",d._gsap.y=P+"px",h.cacheID=mt.cache,wr()}return!0}h.offset&&b(),S=!0},N,z,L,F,Y=function(){R(),N.isActive()&&N.vars.scrollY>l&&(h()>l?N.progress(1)&&h(l):N.resetTo("scrollY",l))};return d&&Xe.set(d,{y:"+=0"}),e.ignoreCheck=function(O){return kr&&O.type==="touchmove"&&I()||_>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=_;_=Ra((pt.visualViewport&&pt.visualViewport.scale||1)/p),N.pause(),O!==_&&ff(c,_>1.01?!0:n?!1:"x"),z=m(),L=h(),R(),M=Fs},e.onRelease=e.onGestureStart=function(O,Z){if(h.offset&&b(),!Z)F.restart(!0);else{mt.cache++;var q=x(),P,j;n&&(P=m(),j=P+q*.05*-O.velocityX/.227,q*=l0(m,P,j,tr(c,Zn)),N.vars.scrollX=v(j)),P=h(),j=P+q*.05*-O.velocityY/.227,q*=l0(h,P,j,tr(c,fn)),N.vars.scrollY=y(j),N.invalidate().duration(q).play(.01),(kr&&N.vars.scrollY>=l||P>=l-1)&&Xe.to({},{onUpdate:Y,duration:q})}o&&o(O)},e.onWheel=function(){N._ts&&N.pause(),Fn()-g>1e3&&(M=0,g=Fn())},e.onChange=function(O,Z,q,P,j){if(Fs!==M&&R(),Z&&n&&m(v(P[2]===Z?z+(O.startX-O.x):m()+Z-P[1])),q){h.offset&&b();var ue=j[2]===q,De=ue?L+O.startY-O.y:h()+q-j[1],ee=y(De);ue&&De!==ee&&(L+=ee-De),h(ee)}(q||Z)&&wr()},e.onEnable=function(){ff(c,n?!1:"x"),ct.addEventListener("refresh",Y),xn(pt,"resize",Y),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){ff(c,!0),vn(pt,"resize",Y),ct.removeEventListener("refresh",Y),E.kill()},e.lockAxis=e.lockAxis!==!1,a=new nn(e),a.iOS=kr,kr&&!h()&&h(1),kr&&Xe.ticker.add(Zi),F=a._dc,N=Xe.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:bx(h,h(),function(){return N.pause()})},onUpdate:wr,onComplete:F.vars.onComplete}),a};ct.sort=function(i){if(kn(i))return dt.sort(i);var e=pt.pageYOffset||0;return ct.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+pt.innerHeight}),dt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ct.observe=function(i){return new nn(i)};ct.normalizeScroll=function(i){if(typeof i>"u")return Yn;if(i===!0&&Yn)return Yn.enable();if(i===!1){Yn&&Yn.kill(),Yn=i;return}var e=i instanceof nn?i:Kb(i);return Yn&&Yn.target===e.target&&Yn.kill(),ks(e.target)&&(Yn=e),e};ct.core={_getVelocityProp:Ch,_inputObserver:Tx,_scrollers:mt,_proxies:rr,bridge:{ss:function(){Li||Gs("scrollStart"),Li=Fn()},ref:function(){return Un}}};px()&&Xe.registerPlugin(ct);qt.registerPlugin(ct);function f0(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function h0(i,e){const t=i||[],n=t.some(a=>a.color_id!==null&&a.color_id!==void 0),r=t.filter(a=>e?a.color_id===e:!n||a.color_id===null),s=new Set,o=[];return r.forEach(a=>{a.size_id&&!s.has(a.size_id)&&(s.add(a.size_id),o.push({id:a.size_id,name:a.size_name||"مقاس",stock_quantity:Number(a.stock_quantity||0),variant_id:a.id}))}),o}function d0(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(a=>a.color_id!==null&&a.color_id!==void 0),s=n.filter(a=>e?a.color_id===e:!r||a.color_id===null),o=s.some(a=>a.size_id!==null&&a.size_id!==void 0);return s.find(a=>t?a.size_id===t:!o||a.size_id===null)||null}function Zl(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function hf(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function Jb(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,defaultVariantId:e.defaultVariantId||null,variants:Array.isArray(e.variants)?e.variants:[],adding:!1,addUrl:e.addUrl,resolveQuickVariantId(){var n;if(this.variants.length===0)return this.defaultVariantId;if(this.selectedColorId){const r=this.variants.find(s=>s.color_id===this.selectedColorId&&s.stock_quantity>0)||this.variants.find(s=>s.color_id===this.selectedColorId);if(r)return r.id}const t=this.variants.find(r=>r.stock_quantity>0);return t?t.id:this.defaultVariantId||((n=this.variants[0])==null?void 0:n.id)||null},selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){if(!this.addUrl||this.adding)return;this.adding=!0;const t={quantity:1},n=this.resolveQuickVariantId();n&&(t.variant_id=n),hf(this.addUrl,t).then(({ok:r,data:s})=>{var o,a;if(!r){(o=window.toastr)==null||o.error(s.message||"تعذر إضافة القطعة للسلة");return}(a=window.toastr)==null||a.success(s.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:s.cart_count??s.count}}))}).catch(()=>{var r;(r=window.toastr)==null||r.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=Zl(this.images,this.selectedColorId,this.defaultImage))},colors(){return f0(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return h0(this.variants,this.selectedColorId)},activeVariant(){return d0(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,o=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:o}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=Zl(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,hf(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:o,data:a})=>{var l,c;if(!o){(l=window.toastr)==null||l.error(a.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(a.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:a.cart_count??a.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var o;(o=window.toastr)==null||o.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t,n=null){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const r=e.replace("__ID__",String(t));fetch(r,{headers:{Accept:"application/json"}}).then(async s=>{if(!s.ok)throw new Error("Failed to load product");const o=await s.json();this.product=o;const a=Array.isArray(o.variants)?o.variants:[],c=(n?a.find(u=>u.color_id===n&&u.stock_quantity>0)||a.find(u=>u.color_id===n):null)||a.find(u=>u.stock_quantity>0)||a[0];this.selectedColorId=c?c.color_id:null,this.selectedSizeId=c?c.size_id:null,this.activeImage=Zl(o.images,this.selectedColorId,o.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return f0((t=this.product)==null?void 0:t.variants)},selectedColorName(){const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForColor(){var t;return h0((t=this.product)==null?void 0:t.variants,this.selectedColorId)},selectedSizeName(){const t=this.sizesForColor().find(n=>n.id===this.selectedSizeId);return t?t.name:""},activeVariant(){var t;return d0((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=Zl((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(o=>o.id===this.selectedSizeId&&o.stock_quantity>0)){const o=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=o?o.id:null}this.clampQty()},selectSize(t){this.selectedSizeId=t,this.clampQty()},clampQty(){const t=this.maxStock();t<1?this.quantity=1:this.quantity>t&&(this.quantity=t)},incrementQty(){this.quantity<this.maxStock()&&(this.quantity+=1)},decrementQty(){this.quantity>1&&(this.quantity-=1)},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,hf(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,o;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(o=window.toastr)==null||o.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function Zb(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&qt.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{qt.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const o=s.querySelectorAll("[data-fashion-card]");o.length>0&&qt.from(o,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&qt.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const o=s.parentElement;if(!o)return;const a=s.scrollWidth-o.clientWidth;if(a>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(a,s.scrollWidth*.35);qt.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}}),window.addEventListener("load",()=>{ct.sort(),ct.refresh()},{once:!0})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bp="187",Qb=0,p0=1,jb=2,zc=1,e1=2,La=3,Vs=0,jn=1,_i=2,No=0,Ya=1,qo=2,m0=3,g0=4,t1=5,Mo=100,n1=101,i1=102,r1=103,s1=104,o1=200,a1=201,l1=202,c1=203,Ax=204,Rx=205,u1=206,f1=207,h1=208,d1=209,p1=210,m1=211,g1=212,_1=213,v1=214,Fh=0,Bh=1,zh=2,fl=3,kh=4,Hh=5,Gh=6,Vh=7,Tp=0,x1=1,S1=2,br=0,Cx=1,Px=2,Lx=3,Cl=4,Dx=5,Ix=6,Nx=7,Ox=300,Yo=301,hl=302,df=303,pf=304,dl=1e3,Er=1001,Wh=1002,Tn=1003,y1=1004,Ql=1005,ii=1006,mf=1007,$r=1008,vi=1009,Ux=1010,Fx=1011,pl=1012,Ap=1013,cr=1014,ki=1015,ur=1016,Rp=1017,Cp=1018,$o=1020,Bx=35902,zx=35899,kx=1021,Hx=1022,nr=1023,as=1026,Kr=1027,Pp=1028,Lp=1029,Ws=1030,Dp=1031,Ip=1033,kc=33776,Hc=33777,Gc=33778,Vc=33779,Xh=35840,qh=35841,Yh=35842,$h=35843,Kh=36196,Jh=37492,Zh=37496,Qh=37488,jh=37489,hu=37490,ed=37491,td=37808,nd=37809,id=37810,rd=37811,sd=37812,od=37813,ad=37814,ld=37815,cd=37816,ud=37817,fd=37818,hd=37819,dd=37820,pd=37821,md=36492,gd=36494,_d=36495,vd=36283,xd=36284,du=36285,Sd=36286,M1=3200,pu=0,E1=1,Gr="",ln="srgb",mu="srgb-linear",gu="linear",Rt="srgb",gf=7680,w1=519,b1=512,T1=513,A1=514,Gx=515,R1=516,C1=517,Vx=518,Wx=519,P1=35044,_0="300 es",Hi=2e3,ml=2001;function L1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D1(){const i=gl("canvas");return i.style.display="block",i}const v0={};function x0(...i){const e="THREE."+i.shift();console.log(e,...i)}function Xx(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=Xx(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=Xx(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oo(...i){const e=i.join(" ");e in v0||(v0[e]=!0,st(...i))}function I1(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const N1={[Fh]:Fh,[zh]:Gh,[kh]:kh,[fl]:Hh,[Bh]:Bh,[Gh]:zh,[Vh]:Vh,[Hh]:fl};class Js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=Math.PI/180,yd=180/Math.PI;function sa(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function O1(i,e){return(i%e+e)%e}function vf(i,e,t){return(1-t)*i+t*e}function U1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Np(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F1(i,e){if(e.constructor===Float32Array)return i;const t=Np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function B1(i,e){if(e.constructor===Float32Array)return i;const t=Np(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Jp=class Jp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jp.prototype.isVector2=!0;let Ne=Jp;class oa{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],h=s[o+1],m=s[o+2],_=s[o+3];if(f!==_||l!==d||c!==h||u!==m){let p=l*d+c*h+u*m+f*_;p<0&&(d=-d,h=-h,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){const x=Math.acos(p),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+_*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+m*a,f=f*g+_*a;const x=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=x,c*=x,u*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*h-c*d,e[t+1]=l*m+u*d+c*f-a*h,e[t+2]=c*m+u*h+a*d-l*f,e[t+3]=u*m-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),h=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"YXZ":this._x=d*u*f+c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"ZXY":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f-d*h*m;break;case"ZYX":this._x=d*u*f-c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f+d*h*m;break;case"YZX":this._x=d*u*f+c*h*m,this._y=c*h*f+d*u*m,this._z=c*u*m-d*h*f,this._w=c*u*f-d*h*m;break;case"XZY":this._x=d*u*f-c*h*m,this._y=c*h*f-d*u*m,this._z=c*u*m+d*h*f,this._w=c*u*f+d*h*m;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){const h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Zp=class Zp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xf.copy(this).projectOnVector(e),this.sub(xf)}reflect(e){return this.sub(xf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zp.prototype.isVector3=!0;let W=Zp;const xf=new W,S0=new oa,Qp=class Qp{constructor(e,t,n,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],m=n[8],_=r[0],p=r[3],g=r[6],x=r[1],M=r[4],S=r[7],E=r[2],w=r[5],v=r[8];return s[0]=o*_+a*x+l*E,s[3]=o*p+a*M+l*w,s[6]=o*g+a*S+l*v,s[1]=c*_+u*x+f*E,s[4]=c*p+u*M+f*w,s[7]=c*g+u*S+f*v,s[2]=d*_+h*x+m*E,s[5]=d*p+h*M+m*w,s[8]=d*g+h*S+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,m=t*f+n*d+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=f*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Oo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sf.makeScale(e,t)),this}rotate(e){return Oo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sf.makeRotation(-e)),this}translate(e,t){return Oo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qp.prototype.isMatrix3=!0;let lt=Qp;const Sf=new lt,y0=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){const i={enabled:!0,workingColorSpace:mu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Uo(r.r),r.g=Uo(r.g),r.b=Uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gr?gu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mu]:{primaries:e,whitePoint:n,transfer:gu,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:y0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const xt=z1();function Tr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ro;class k1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ro===void 0&&(ro=gl("canvas")),ro.width=e.width,ro.height=e.height;const r=ro.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ro}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gl("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Tr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tr(t[n]/255)*255):t[n]=Tr(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let H1=0;class Op{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(yf(r[o].image)):s.push(yf(r[o]))}else s=yf(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function yf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?k1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}let G1=0;const Mf=new W;class Rn extends Js{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,n=Er,r=Er,s=ii,o=$r,a=nr,l=vi,c=Rn.DEFAULT_ANISOTROPY,u=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=sa(),this.name="",this.source=new Op(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mf).x}get height(){return this.source.getSize(Mf).y}get depth(){return this.source.getSize(Mf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ox)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dl:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Wh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case dl:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Wh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Ox;Rn.DEFAULT_ANISOTROPY=1;const jp=class jp{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(h+1)/2,E=(g+1)/2,w=(u+d)/4,v=(f+_)/4,y=(m+p)/4;return M>S&&M>E?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=v/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=y/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=v/s,r=y/s),this.set(n,r,s,t),this}let x=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-_)/x,this.z=(d-u)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jp.prototype.isVector4=!0;let Yt=jp;class V1 extends Js{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ii,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Op(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends V1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qx extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W1 extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const vu=class vu{constructor(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p)}set(e,t,n,r,s,o,a,l,c,u,f,d,h,m,_,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vu().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/so.setFromMatrixColumn(e,0).length(),s=1/so.setFromMatrixColumn(e,1).length(),o=1/so.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,m=c*u,_=c*f;t[0]=d+_*a,t[4]=m*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,m=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,m=a*u,_=a*f;t[0]=l*u,t[4]=m*c-h,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=h*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=m*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+m,t[10]=d-_*f}else if(e.order==="XZY"){const d=o*l,h=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=h*f-m,t[2]=m*f-h,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,q1)}lookAt(e,t,n){const r=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Or.crossVectors(n,ui),Or.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Or.crossVectors(n,ui)),Or.normalize(),jl.crossVectors(ui,Or),r[0]=Or.x,r[4]=jl.x,r[8]=ui.x,r[1]=Or.y,r[5]=jl.y,r[9]=ui.y,r[2]=Or.z,r[6]=jl.z,r[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],M=n[7],S=n[11],E=n[15],w=r[0],v=r[4],y=r[8],R=r[12],b=r[1],I=r[5],N=r[9],z=r[13],L=r[2],F=r[6],Y=r[10],O=r[14],Z=r[3],q=r[7],P=r[11],j=r[15];return s[0]=o*w+a*b+l*L+c*Z,s[4]=o*v+a*I+l*F+c*q,s[8]=o*y+a*N+l*Y+c*P,s[12]=o*R+a*z+l*O+c*j,s[1]=u*w+f*b+d*L+h*Z,s[5]=u*v+f*I+d*F+h*q,s[9]=u*y+f*N+d*Y+h*P,s[13]=u*R+f*z+d*O+h*j,s[2]=m*w+_*b+p*L+g*Z,s[6]=m*v+_*I+p*F+g*q,s[10]=m*y+_*N+p*Y+g*P,s[14]=m*R+_*z+p*O+g*j,s[3]=x*w+M*b+S*L+E*Z,s[7]=x*v+M*I+S*F+E*q,s[11]=x*y+M*N+S*Y+E*P,s[15]=x*R+M*z+S*O+E*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],m=e[3],_=e[7],p=e[11],g=e[15],x=l*h-c*d,M=a*h-c*f,S=a*d-l*f,E=o*h-c*u,w=o*d-l*u,v=o*f-a*u;return t*(_*x-p*M+g*S)-n*(m*x-p*E+g*w)+r*(m*M-_*E+g*v)-s*(m*S-_*w+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],m=e[12],_=e[13],p=e[14],g=e[15],x=t*a-n*o,M=t*l-r*o,S=t*c-s*o,E=n*l-r*a,w=n*c-s*a,v=r*c-s*l,y=u*_-f*m,R=u*p-d*m,b=u*g-h*m,I=f*p-d*_,N=f*g-h*_,z=d*g-h*p,L=x*z-M*N+S*I+E*b-w*R+v*y;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/L;return e[0]=(a*z-l*N+c*I)*F,e[1]=(r*N-n*z-s*I)*F,e[2]=(_*v-p*w+g*E)*F,e[3]=(d*w-f*v-h*E)*F,e[4]=(l*b-o*z-c*R)*F,e[5]=(t*z-r*b+s*R)*F,e[6]=(p*S-m*v-g*M)*F,e[7]=(u*v-d*S+h*M)*F,e[8]=(o*N-a*b+c*y)*F,e[9]=(n*b-t*N-s*y)*F,e[10]=(m*w-_*S+g*x)*F,e[11]=(f*S-u*w-h*x)*F,e[12]=(a*R-o*I-l*y)*F,e[13]=(t*I-n*R+r*y)*F,e[14]=(_*M-m*E-p*x)*F,e[15]=(u*E-f*M+d*x)*F,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,m=s*f,_=o*u,p=o*f,g=a*f,x=l*c,M=l*u,S=l*f,E=n.x,w=n.y,v=n.z;return r[0]=(1-(_+g))*E,r[1]=(h+S)*E,r[2]=(m-M)*E,r[3]=0,r[4]=(h-S)*w,r[5]=(1-(d+g))*w,r[6]=(p+x)*w,r[7]=0,r[8]=(m+M)*v,r[9]=(p-x)*v,r[10]=(1-(d+_))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=so.set(r[0],r[1],r[2]).length();const a=so.set(r[4],r[5],r[6]).length(),l=so.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Oi.copy(this);const c=1/o,u=1/a,f=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=f,Oi.elements[9]*=f,Oi.elements[10]*=f,t.setFromRotationMatrix(Oi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,r,s,o,a=Hi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===Hi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ml)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Hi,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===Hi)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===ml)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vu.prototype.isMatrix4=!0;let Ct=vu;const so=new W,Oi=new Ct,X1=new W(0,0,0),q1=new W(1,1,1),Or=new W,jl=new W,ui=new W,E0=new Ct,w0=new oa;class Pr{constructor(e=0,t=0,n=0,r=Pr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return E0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return w0.setFromEuler(this),this.setFromQuaternion(w0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pr.DEFAULT_ORDER="XYZ";class Up{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Y1=0;const b0=new W,oo=new oa,pr=new Ct,ec=new W,ga=new W,$1=new W,K1=new oa,T0=new W(1,0,0),A0=new W(0,1,0),R0=new W(0,0,1),C0={type:"added"},J1={type:"removed"},ao={type:"childadded",child:null},Ef={type:"childremoved",child:null};class yn extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const e=new W,t=new Pr,n=new oa,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new lt}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,t){return oo.setFromAxisAngle(e,t),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(T0,e)}rotateY(e){return this.rotateOnAxis(A0,e)}rotateZ(e){return this.rotateOnAxis(R0,e)}translateOnAxis(e,t){return b0.copy(e).applyQuaternion(this.quaternion),this.position.add(b0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(T0,e)}translateY(e){return this.translateOnAxis(A0,e)}translateZ(e){return this.translateOnAxis(R0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ec.copy(e):ec.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(ga,ec,this.up):pr.lookAt(ec,ga,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),oo.setFromRotationMatrix(pr),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(C0),ao.child=e,this.dispatchEvent(ao),ao.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J1),Ef.child=e,this.dispatchEvent(Ef),Ef.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(C0),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,$1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yn.DEFAULT_UP=new W(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Sn extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class wf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,m=.005;c.inputState.pinching&&d>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},tc={h:0,s:0,l:0};function bf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=O1(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ln){function n(s){s!==void 0&&parseFloat(s)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){const n=Yx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}copyLinearToSRGB(e){return this.r=Uo(e.r),this.g=Uo(e.g),this.b=Uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return xt.workingToColorSpace(On.copy(this),e),Math.round(gt(On.r*255,0,255))*65536+Math.round(gt(On.g*255,0,255))*256+Math.round(gt(On.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(On.copy(this),t);const n=On.r,r=On.g,s=On.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=ln){xt.workingToColorSpace(On.copy(this),e);const t=On.r,n=On.g,r=On.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(tc);const n=vf(Ur.h,tc.h,t),r=vf(Ur.s,tc.s,t),s=vf(Ur.l,tc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new rt;rt.NAMES=Yx;class Fp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new Fp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pl extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pr,this.environmentIntensity=1,this.environmentRotation=new Pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ui=new W,mr=new W,Tf=new W,gr=new W,lo=new W,co=new W,P0=new W,Af=new W,Rf=new W,Cf=new W,Pf=new Yt,Lf=new Yt,Df=new Yt;class zi{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ui.subVectors(e,t),r.cross(Ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ui.subVectors(r,t),mr.subVectors(n,t),Tf.subVectors(e,t);const o=Ui.dot(Ui),a=Ui.dot(mr),l=Ui.dot(Tf),c=mr.dot(mr),u=mr.dot(Tf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Pf.setScalar(0),Lf.setScalar(0),Df.setScalar(0),Pf.fromBufferAttribute(e,t),Lf.fromBufferAttribute(e,n),Df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Pf,s.x),o.addScaledVector(Lf,s.y),o.addScaledVector(Df,s.z),o}static isFrontFacing(e,t,n,r){return Ui.subVectors(n,t),mr.subVectors(e,t),Ui.cross(mr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ui.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return zi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;lo.subVectors(r,n),co.subVectors(s,n),Af.subVectors(e,n);const l=lo.dot(Af),c=co.dot(Af);if(l<=0&&c<=0)return t.copy(n);Rf.subVectors(e,r);const u=lo.dot(Rf),f=co.dot(Rf);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(lo,o);Cf.subVectors(e,s);const h=lo.dot(Cf),m=co.dot(Cf);if(m>=0&&h<=m)return t.copy(s);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(co,a);const p=u*m-h*f;if(p<=0&&f-u>=0&&h-m>=0)return P0.subVectors(s,r),a=(f-u)/(f-u+(h-m)),t.copy(r).addScaledVector(P0,a);const g=1/(p+_+d);return o=_*g,a=d*g,t.copy(n).addScaledVector(lo,o).addScaledVector(co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zs{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nc.copy(n.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),ic.subVectors(this.max,_a),uo.subVectors(e.a,_a),fo.subVectors(e.b,_a),ho.subVectors(e.c,_a),Fr.subVectors(fo,uo),Br.subVectors(ho,fo),ps.subVectors(uo,ho);let t=[0,-Fr.z,Fr.y,0,-Br.z,Br.y,0,-ps.z,ps.y,Fr.z,0,-Fr.x,Br.z,0,-Br.x,ps.z,0,-ps.x,-Fr.y,Fr.x,0,-Br.y,Br.x,0,-ps.y,ps.x,0];return!If(t,uo,fo,ho,ic)||(t=[1,0,0,0,1,0,0,0,1],!If(t,uo,fo,ho,ic))?!1:(rc.crossVectors(Fr,Br),t=[rc.x,rc.y,rc.z],If(t,uo,fo,ho,ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const _r=[new W,new W,new W,new W,new W,new W,new W,new W],Fi=new W,nc=new Zs,uo=new W,fo=new W,ho=new W,Fr=new W,Br=new W,ps=new W,_a=new W,ic=new W,rc=new W,ms=new W;function If(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ms.fromArray(i,s);const a=r.x*Math.abs(ms.x)+r.y*Math.abs(ms.y)+r.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),u=n.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const sn=new W,sc=new Ne;let Q1=0;class or extends Js{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=P1,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?Np(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):B1(e,this.array)}}class $x extends or{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kx extends or{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ot extends or{constructor(e,t,n){super(new Float32Array(e),t,n)}}const j1=new Zs,va=new W,Nf=new W;class aa{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):j1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);const t=va.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(va,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Nf)),this.expandByPoint(va.copy(e.center).sub(Nf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eT=0;const bi=new Ct,Of=new yn,po=new W,fi=new Zs,xa=new Zs,_n=new W;class Gn extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eT++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L1(e)?Kx:$x)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return Of.lookAt(e),Of.updateMatrix(),this.applyMatrix4(Of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(po).negate(),this.translate(po.x,po.y,po.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fi.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];xa.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(fi.min,xa.min),fi.expandByPoint(_n),_n.addVectors(fi.max,xa.max),fi.expandByPoint(_n)):(fi.expandByPoint(xa.min),fi.expandByPoint(xa.max))}fi.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_n.fromBufferAttribute(a,c),l&&(po.fromBufferAttribute(e,c),_n.add(po)),r=Math.max(r,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new or(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,l[R]=new W;const u=new W,f=new W,d=new W,h=new Ne,m=new Ne,_=new Ne,p=new W,g=new W;function x(R,b,I){c[R]=c[b]=c[I]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,b),d.fromBufferAttribute(n,I),h.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,I),f.sub(u),d.sub(u),m.sub(h),_.sub(h);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(N),a[R].add(p),a[b].add(p),a[I].add(p),l[R].add(g),l[b].add(g),l[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){const I=M[R],N=I.start,z=I.count;for(let L=N,F=N+z;L<F;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new W,E=new W,w=new W,v=new W;function y(R){w.fromBufferAttribute(r,R),v.copy(w);const b=a[R];S.copy(b),S.sub(w.multiplyScalar(w.dot(b))).normalize(),E.crossVectors(v,b);const N=E.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,N)}for(let R=0,b=n.count;R<b;++R)c[R]&&y(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new or(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[h++]}return new or(d,u,f)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gn,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Uf=new W,tT=new W,nT=new lt;class Hr{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Uf.subVectors(n,t).cross(tT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Uf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nT.getNormalMatrix(e),r=this.coplanarPoint(Uf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iT=0;class Qs extends Js{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iT++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Ya,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ax,this.blendDst=Rx,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gf,this.stencilZFail=gf,this.stencilZPass=gf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Hr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const vr=new W,Ff=new W,oc=new W,ac=new W;class Bp{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ff.copy(e).add(t).multiplyScalar(.5),oc.copy(t).sub(e).normalize(),ac.copy(this.origin).sub(Ff);const s=e.distanceTo(t)*.5,o=-this.direction.dot(oc),a=ac.dot(this.direction),l=-ac.dot(oc),c=ac.lengthSq(),u=Math.abs(1-o*o);let f,d,h,m;if(u>0)if(f=o*l-a,d=o*a-l,m=s*u,f>=0)if(d>=-m)if(d<=m){const _=1/u;f*=_,d*=_,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ff).addScaledVector(oc,d),h}intersectSphere(e,t){if(e.radius<0)return null;vr.subVectors(e.center,this.origin);const n=vr.dot(this.direction),r=vr.dot(vr)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,n,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let v,y,R,b,I,N,z,L,F,Y,O,Z;if(S>=E&&S>=w?(R=l,N=f,F=m,Z=g,l>=0?(v=c,y=u,b=d,I=h,z=_,L=p,Y=x,O=M):(v=u,y=c,b=h,I=d,z=p,L=_,Y=M,O=x)):E>=w?(R=c,N=d,F=_,Z=x,c>=0?(v=u,y=l,b=h,I=f,z=p,L=m,Y=M,O=g):(v=l,y=u,b=f,I=h,z=m,L=p,Y=g,O=M)):(R=u,N=h,F=p,Z=M,u>=0?(v=l,y=c,b=f,I=d,z=m,L=_,Y=g,O=x):(v=c,y=l,b=d,I=f,z=_,L=m,Y=x,O=g)),R===0)return null;const q=v/R,P=y/R,j=1/R,ue=b-q*N,De=I-P*N,ee=z-q*F,ge=L-P*F,Ae=Y-q*Z,Te=O-P*Z,ve=Ae*ge-Te*ee,Ie=ue*Te-De*Ae,We=ee*De-ge*ue;if(r){if(ve<0||Ie<0||We<0)return null}else if((ve<0||Ie<0||We<0)&&(ve>0||Ie>0||We>0))return null;const Re=ve+Ie+We;if(Re===0)return null;const Ve=j*(ve*N+Ie*F+We*Z);return(Re>0?Ve<0:Ve>0)?null:this.at(Ve/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fo extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const L0=new Ct,gs=new Bp,lc=new aa,D0=new W,cc=new W,uc=new W,fc=new W,Bf=new W,hc=new W,I0=new W,dc=new W;class Be extends yn{constructor(e=new Gn,t=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){hc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Bf.fromBufferAttribute(f,e),o?hc.addScaledVector(Bf,u):hc.addScaledVector(Bf.sub(t),u))}t.add(hc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),gs.copy(e.ray).recast(e.near),!(lc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(lc,D0)===null||gs.origin.distanceToSquared(D0)>(e.far-e.near)**2))&&(L0.copy(s).invert(),gs.copy(e.ray).applyMatrix4(L0),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=o[p.materialIndex],x=Math.max(p.start,h.start),M=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let S=x,E=M;S<E;S+=3){const w=a.getX(S),v=a.getX(S+1),y=a.getX(S+2);r=pc(this,g,e,n,c,u,f,w,v,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const x=a.getX(p),M=a.getX(p+1),S=a.getX(p+2);r=pc(this,o,e,n,c,u,f,x,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const p=d[m],g=o[p.materialIndex],x=Math.max(p.start,h.start),M=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let S=x,E=M;S<E;S+=3){const w=S,v=S+1,y=S+2;r=pc(this,g,e,n,c,u,f,w,v,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let p=m,g=_;p<g;p+=3){const x=p,M=p+1,S=p+2;r=pc(this,o,e,n,c,u,f,x,M,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function rT(i,e,t,n,r,s,o,a){let l;if(e.side===jn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Vs,a),l===null)return null;dc.copy(a),dc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(dc);return c<t.near||c>t.far?null:{distance:c,point:dc.clone(),object:i}}function pc(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,cc),i.getVertexPosition(l,uc),i.getVertexPosition(c,fc);const u=rT(i,e,t,n,cc,uc,fc,I0);if(u){const f=new W;zi.getBarycoord(I0,cc,uc,fc,f),r&&(u.uv=zi.getInterpolatedAttribute(r,a,l,c,f,new Ne)),s&&(u.uv1=zi.getInterpolatedAttribute(s,a,l,c,f,new Ne)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new W,materialIndex:0};zi.getNormal(cc,uc,fc,d.normal),u.face=d,u.barycoord=f}return u}class Jx extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Tn,u=Tn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class N0 extends or{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mo=new Ct,O0=new Ct,mc=[],U0=new Zs,sT=new Ct,Sa=new Be,ya=new aa;class oT extends Be{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new N0(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),U0.copy(e.boundingBox).applyMatrix4(mo),this.boundingBox.union(U0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new aa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mo),ya.copy(e.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(ya)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ya.copy(this.boundingSphere),ya.applyMatrix4(n),e.ray.intersectsSphere(ya)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,mo),O0.multiplyMatrices(n,mo),Sa.matrixWorld=O0,Sa.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){const l=mc[o];l.instanceId=s,l.object=this,t.push(l)}mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new N0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jx(new Float32Array(r*this.count),r,this.count,Pp,ki));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _s=new aa,aT=new Ne(.5,.5),gc=new W;class _l{constructor(e=new Hr,t=new Hr,n=new Hr,r=new Hr,s=new Hr,o=new Hr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],m=s[8],_=s[9],p=s[10],g=s[11],x=s[12],M=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-o,h-u,g-m,E-x).normalize(),r[1].setComponents(c+o,h+u,g+m,E+x).normalize(),r[2].setComponents(c+a,h+f,g+_,E+M).normalize(),r[3].setComponents(c-a,h-f,g-_,E-M).normalize(),n)r[4].setComponents(l,d,p,S).normalize(),r[5].setComponents(c-l,h-d,g-p,E-S).normalize();else if(r[4].setComponents(c-l,h-d,g-p,E-S).normalize(),t===Hi)r[5].setComponents(c+l,h+d,g+p,E+S).normalize();else if(t===ml)r[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);const t=aT.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(gc.x=r.normal.x>0?e.max.x:e.min.x,gc.y=r.normal.y>0?e.max.y:e.min.y,gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const F0=new Ct;class zp{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];F0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new _l),n[r].setFromProjectionMatrix(F0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _l),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new zp().copy(this)}}class kp extends Qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const B0=new Ct,Md=new Bp,_c=new aa,vc=new W;class Zx extends yn{constructor(e=new Gn,t=new kp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),_c.radius+=s,e.ray.intersectsSphere(_c)===!1)return;B0.copy(r).invert(),Md.copy(e.ray).applyMatrix4(B0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=d,_=h;m<_;m++){const p=c.getX(m);vc.fromBufferAttribute(f,p),z0(vc,p,l,r,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let m=d,_=h;m<_;m++)vc.fromBufferAttribute(f,m),z0(vc,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function z0(i,e,t,n,r,s,o){const a=Md.distanceSqToPoint(i);if(a<t){const l=new W;Md.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Qx extends Rn{constructor(e=[],t=Yo,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hp extends Rn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ko extends Rn{constructor(e,t,n=cr,r,s,o,a=Tn,l=Tn,c,u=as,f=1){if(u!==as&&u!==Kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Op(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jx extends Ko{constructor(e,t=cr,n=Yo,r,s,o=Tn,a=Tn,l,c=as){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eS extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class hn extends Gn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function m(_,p,g,x,M,S,E,w,v,y,R){const b=S/v,I=E/y,N=S/2,z=E/2,L=w/2,F=v+1,Y=y+1;let O=0,Z=0;const q=new W;for(let P=0;P<Y;P++){const j=P*I-z;for(let ue=0;ue<F;ue++){const De=ue*b-N;q[_]=De*x,q[p]=j*M,q[g]=L,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[g]=w>0?1:-1,u.push(q.x,q.y,q.z),f.push(ue/v),f.push(1-P/y),O+=1}}for(let P=0;P<y;P++)for(let j=0;j<v;j++){const ue=d+j+F*P,De=d+j+F*(P+1),ee=d+(j+1)+F*(P+1),ge=d+(j+1)+F*P;l.push(ue,De,ge),l.push(De,ee,ge),Z+=6}a.addGroup(h,Z,R),h+=Z,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class vl extends Gn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new W,u=new Ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=n+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Di extends Gn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let m=0;const _=[],p=n/2;let g=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(h,2));function x(){const S=new W,E=new W;let w=0;const v=(t-e)/n;for(let y=0;y<=s;y++){const R=[],b=y/s,I=b*(t-e)+e;for(let N=0;N<=r;N++){const z=N/r,L=z*l+a,F=Math.sin(L),Y=Math.cos(L);E.x=I*F,E.y=-b*n+p,E.z=I*Y,f.push(E.x,E.y,E.z),S.set(F,v,Y).normalize(),d.push(S.x,S.y,S.z),h.push(z,1-b),R.push(m++)}_.push(R)}for(let y=0;y<r;y++)for(let R=0;R<s;R++){const b=_[R][y],I=_[R+1][y],N=_[R+1][y+1],z=_[R][y+1];(e>0||R!==0)&&(u.push(b,I,z),w+=3),(t>0||R!==s-1)&&(u.push(I,N,z),w+=3)}c.addGroup(g,w,0),g+=w}function M(S){const E=m,w=new Ne,v=new W;let y=0;const R=S===!0?e:t,b=S===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,p*b,0),d.push(0,b,0),h.push(.5,.5),m++;const I=m;for(let N=0;N<=r;N++){const L=N/r*l+a,F=Math.cos(L),Y=Math.sin(L);v.x=R*Y,v.y=p*b,v.z=R*F,f.push(v.x,v.y,v.z),d.push(0,b,0),w.x=F*.5+.5,w.y=Y*.5*b+.5,h.push(w.x,w.y),m++}for(let N=0;N<r;N++){const z=E+N,L=I+N;S===!0?u.push(L,L+1,z):u.push(L+1,L,z),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uu extends Di{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Uu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gp extends Gn{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Ot(s,3)),this.setAttribute("normal",new Ot(s.slice(),3)),this.setAttribute("uv",new Ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new W,S=new W,E=new W;for(let w=0;w<t.length;w+=3)h(t[w+0],M),h(t[w+1],S),h(t[w+2],E),l(M,S,E,x)}function l(x,M,S,E){const w=E+1,v=[];for(let y=0;y<=w;y++){v[y]=[];const R=x.clone().lerp(S,y/w),b=M.clone().lerp(S,y/w),I=w-y;for(let N=0;N<=I;N++)N===0&&y===w?v[y][N]=R:v[y][N]=R.clone().lerp(b,N/I)}for(let y=0;y<w;y++)for(let R=0;R<2*(w-y)-1;R++){const b=Math.floor(R/2);R%2===0?(d(v[y][b+1]),d(v[y+1][b]),d(v[y][b])):(d(v[y][b+1]),d(v[y+1][b+1]),d(v[y+1][b]))}}function c(x){const M=new W;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(x),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function u(){const x=new W;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const S=p(x)/2/Math.PI+.5,E=g(x)/Math.PI+.5;o.push(S,1-E)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){const M=o[x+0],S=o[x+2],E=o[x+4],w=Math.max(M,S,E),v=Math.min(M,S,E);w>.9&&v<.1&&(M<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function d(x){s.push(x.x,x.y,x.z)}function h(x,M){const S=x*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function m(){const x=new W,M=new W,S=new W,E=new W,w=new Ne,v=new Ne,y=new Ne;for(let R=0,b=0;R<s.length;R+=9,b+=6){x.set(s[R+0],s[R+1],s[R+2]),M.set(s[R+3],s[R+4],s[R+5]),S.set(s[R+6],s[R+7],s[R+8]),w.set(o[b+0],o[b+1]),v.set(o[b+2],o[b+3]),y.set(o[b+4],o[b+5]),E.copy(x).add(M).add(S).divideScalar(3);const I=p(E);_(w,b+0,x,I),_(v,b+2,M,I),_(y,b+4,S,I)}}function _(x,M,S,E){E<0&&x.x===1&&(o[M]=x.x-1),S.x===0&&S.z===0&&(o[M]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gp(e.vertices,e.indices,e.radius,e.detail)}}class fr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],d=n[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new W,r=[],s=[],o=[],a=new W,l=new Ct;for(let h=0;h<=e;h++){const m=h/e;r[h]=this.getTangentAt(m,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(gt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,m))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(gt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Vp extends fr{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class lT extends Vp{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wp(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const k0=new W,H0=new W,zf=new Wp,kf=new Wp,Hf=new Wp;class Wc extends fr{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(H0.subVectors(r[0],r[1]).add(r[0]),c=H0);const f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(k0.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=k0),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),h),_=Math.pow(f.distanceToSquared(d),h),p=Math.pow(d.distanceToSquared(u),h);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),zf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,_,p),kf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,_,p),Hf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),kf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Hf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(zf.calc(l),kf.calc(l),Hf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function G0(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function cT(i,e){const t=1-i;return t*t*e}function uT(i,e){return 2*(1-i)*i*e}function fT(i,e){return i*i*e}function $a(i,e,t,n){return cT(i,e)+uT(i,t)+fT(i,n)}function hT(i,e){const t=1-i;return t*t*t*e}function dT(i,e){const t=1-i;return 3*t*t*i*e}function pT(i,e){return 3*(1-i)*i*i*e}function mT(i,e){return i*i*i*e}function Ka(i,e,t,n,r){return hT(i,e)+dT(i,t)+pT(i,n)+mT(i,r)}class tS extends fr{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ka(e,r.x,s.x,o.x,a.x),Ka(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gT extends fr{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ka(e,r.x,s.x,o.x,a.x),Ka(e,r.y,s.y,o.y,a.y),Ka(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nS extends fr{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class _T extends fr{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iS extends fr{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($a(e,r.x,s.x,o.x),$a(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rS extends fr{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($a(e,r.x,s.x,o.x),$a(e,r.y,s.y,o.y),$a(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sS extends fr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(G0(a,l.x,c.x,u.x,f.x),G0(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}}var _u=Object.freeze({__proto__:null,ArcCurve:lT,CatmullRomCurve3:Wc,CubicBezierCurve:tS,CubicBezierCurve3:gT,EllipseCurve:Vp,LineCurve:nS,LineCurve3:_T,QuadraticBezierCurve:iS,QuadraticBezierCurve3:rS,SplineCurve:sS});class vT extends fr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _u[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new _u[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class V0 extends vT{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new nS(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new iS(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new tS(this.currentPoint.clone(),new Ne(e,t),new Ne(n,r),new Ne(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new sS(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Vp(e,t,n,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xc extends V0{constructor(e){super(e),this.uuid=sa(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new V0().fromJSON(r))}return this}}function xT(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=oS(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=wT(i,e,s,t)),i.length>80*t){a=i[0],l=i[1];let u=a,f=l;for(let d=t;d<r;d+=t){const h=i[d],m=i[d+1];h<a&&(a=h),m<l&&(l=m),h>u&&(u=h),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return xl(s,o,t,a,l,c,0),o}function oS(i,e,t,n,r){let s;if(r===OT(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=W0(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=W0(o/n|0,i[o],i[o+1],s);return s&&Jo(s,s.next)&&(yl(s),s=s.next),s}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Jo(t,t.next)||$t(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xl(i,e,t,n,r,s,o){if(!i)return;!o&&s&&CT(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?yT(i,n,r,s):ST(i)){e.push(l.i,i.i,c.i),yl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=MT(Xs(i),e),xl(i,e,t,n,r,s,2)):o===2&&ET(i,e,t,n,r,s):xl(Xs(i),e,t,n,r,s,1);break}}}function ST(i){const e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=f&&m.y<=h&&Da(r,a,s,l,o,c,m.x,m.y)&&$t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yT(i,e,t,n){const r=i.prev,s=i,o=i.next;if($t(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),m=Math.min(u,f,d),_=Math.max(a,l,c),p=Math.max(u,f,d),g=Ed(h,m,e,t,n),x=Ed(_,p,e,t,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=m&&M.y<=p&&M!==r&&M!==o&&Da(a,u,l,f,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Da(a,u,l,f,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=h&&M.x<=_&&M.y>=m&&M.y<=p&&M!==r&&M!==o&&Da(a,u,l,f,c,d,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=x;){if(S.x>=h&&S.x<=_&&S.y>=m&&S.y<=p&&S!==r&&S!==o&&Da(a,u,l,f,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function MT(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Jo(n,r)&&lS(n,t,t.next,r)&&Sl(n,r)&&Sl(r,n)&&(e.push(n.i,t.i,r.i),yl(t),yl(t.next),t=i=r),t=t.next}while(t!==i);return Xs(t)}function ET(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&DT(o,a)){let l=cS(o,a);o=Xs(o,o.next),l=Xs(l,l.next),xl(o,e,t,n,r,s,0),xl(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function wT(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=oS(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(LT(c))}r.sort(bT);for(let s=0;s<r.length;s++)t=TT(r[s],t);return t}function bT(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function TT(i,e){const t=AT(i,e);if(!t)return e;const n=cS(t,i);return Xs(n,n.next),Xs(t,t.next)}function AT(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Jo(i,t))return t;do{if(Jo(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&aS(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const f=Math.abs(r-t.y)/(n-t.x);Sl(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&RT(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function RT(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function CT(i,e,t,n){let r=i;do r.z===0&&(r.z=Ed(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,PT(r)}function PT(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ed(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function LT(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function aS(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Da(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&aS(i,e,t,n,r,s,o,a)}function DT(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!IT(i,e)&&(Sl(i,e)&&Sl(e,i)&&NT(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Jo(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jo(i,e){return i.x===e.x&&i.y===e.y}function lS(i,e,t,n){const r=Sc($t(i,e,t)),s=Sc($t(i,e,n)),o=Sc($t(t,n,i)),a=Sc($t(t,n,e));return!!(r!==s&&o!==a||r===0&&xc(i,t,e)||s===0&&xc(i,n,e)||o===0&&xc(t,i,n)||a===0&&xc(t,e,n))}function xc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Sc(i){return i>0?1:i<0?-1:0}function IT(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&lS(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Sl(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function NT(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function cS(i,e){const t=wd(i.i,i.x,i.y),n=wd(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function W0(i,e,t,n){const r=wd(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function yl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OT(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class UT{static triangulate(e,t,n=2){return xT(e,t,n)}}class To{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return To.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];X0(e),q0(n,e);let o=e.length;t.forEach(X0);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,q0(n,t[l]);const a=UT.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function X0(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function q0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ja extends Gn{constructor(e=new Xc([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new Ot(r,3)),this.setAttribute("uv",new Ot(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:FT;let M,S=!1,E,w,v,y;if(g){M=g.getSpacedPoints(u),S=!0,d=!1;const te=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,te),w=new W,v=new W,y=new W}d||(p=0,h=0,m=0,_=0);const R=a.extractPoints(c);let b=R.shape;const I=R.holes;if(!To.isClockWise(b)){b=b.reverse();for(let te=0,pe=I.length;te<pe;te++){const he=I[te];To.isClockWise(he)&&(I[te]=he.reverse())}}function z(te){const he=10000000000000001e-36;let k=te[0];for(let Me=1;Me<=te.length;Me++){const qe=Me%te.length,Ue=te[qe],ze=Ue.x-k.x,$e=Ue.y-k.y,Qe=ze*ze+$e*$e,B=Math.max(Math.abs(Ue.x),Math.abs(Ue.y),Math.abs(k.x),Math.abs(k.y)),it=he*B*B;if(Qe<=it){te.splice(qe,1),Me--;continue}k=Ue}}z(b),I.forEach(z);const L=I.length,F=b;for(let te=0;te<L;te++){const pe=I[te];b=b.concat(pe)}function Y(te,pe,he){return pe||Et("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(pe,he)}const O=b.length;function Z(te,pe,he){let k,Me,qe;const Ue=te.x-pe.x,ze=te.y-pe.y,$e=he.x-te.x,Qe=he.y-te.y,B=Ue*Ue+ze*ze,it=Ue*Qe-ze*$e;if(Math.abs(it)>Number.EPSILON){const je=Math.sqrt(B),Ze=Math.sqrt($e*$e+Qe*Qe),xe=pe.x-ze/je,ot=pe.y+Ue/je,ke=he.x-Qe/Ze,Ke=he.y+$e/Ze,C=((ke-xe)*Qe-(Ke-ot)*$e)/(Ue*Qe-ze*$e);k=xe+Ue*C-te.x,Me=ot+ze*C-te.y;const T=k*k+Me*Me;if(T<=2)return new Ne(k,Me);qe=Math.sqrt(T/2)}else{let je=!1;Ue>Number.EPSILON?$e>Number.EPSILON&&(je=!0):Ue<-Number.EPSILON?$e<-Number.EPSILON&&(je=!0):Math.sign(ze)===Math.sign(Qe)&&(je=!0),je?(k=-ze,Me=Ue,qe=Math.sqrt(B)):(k=Ue,Me=ze,qe=Math.sqrt(B/2))}return new Ne(k/qe,Me/qe)}const q=[];for(let te=0,pe=F.length,he=pe-1,k=te+1;te<pe;te++,he++,k++)he===pe&&(he=0),k===pe&&(k=0),q[te]=Z(F[te],F[he],F[k]);const P=[];let j,ue=q.concat();for(let te=0,pe=L;te<pe;te++){const he=I[te];j=[];for(let k=0,Me=he.length,qe=Me-1,Ue=k+1;k<Me;k++,qe++,Ue++)qe===Me&&(qe=0),Ue===Me&&(Ue=0),j[k]=Z(he[k],he[qe],he[Ue]);P.push(j),ue=ue.concat(j)}let De;if(p===0)De=To.triangulateShape(F,I);else{const te=[],pe=[];for(let he=0;he<p;he++){const k=he/p,Me=h*Math.cos(k*Math.PI/2),qe=m*Math.sin(k*Math.PI/2)+_;for(let Ue=0,ze=F.length;Ue<ze;Ue++){const $e=Y(F[Ue],q[Ue],qe);Ie($e.x,$e.y,-Me),k===0&&te.push($e)}for(let Ue=0,ze=L;Ue<ze;Ue++){const $e=I[Ue];j=P[Ue];const Qe=[];for(let B=0,it=$e.length;B<it;B++){const je=Y($e[B],j[B],qe);Ie(je.x,je.y,-Me),k===0&&Qe.push(je)}k===0&&pe.push(Qe)}}De=To.triangulateShape(te,pe)}const ee=De.length,ge=m+_;for(let te=0;te<O;te++){const pe=d?Y(b[te],ue[te],ge):b[te];S?(v.copy(E.normals[0]).multiplyScalar(pe.x),w.copy(E.binormals[0]).multiplyScalar(pe.y),y.copy(M[0]).add(v).add(w),Ie(y.x,y.y,y.z)):Ie(pe.x,pe.y,0)}for(let te=1;te<=u;te++)for(let pe=0;pe<O;pe++){const he=d?Y(b[pe],ue[pe],ge):b[pe];S?(v.copy(E.normals[te]).multiplyScalar(he.x),w.copy(E.binormals[te]).multiplyScalar(he.y),y.copy(M[te]).add(v).add(w),Ie(y.x,y.y,y.z)):Ie(he.x,he.y,f/u*te)}for(let te=p-1;te>=0;te--){const pe=te/p,he=h*Math.cos(pe*Math.PI/2),k=m*Math.sin(pe*Math.PI/2)+_;for(let Me=0,qe=F.length;Me<qe;Me++){const Ue=Y(F[Me],q[Me],k);Ie(Ue.x,Ue.y,f+he)}for(let Me=0,qe=I.length;Me<qe;Me++){const Ue=I[Me];j=P[Me];for(let ze=0,$e=Ue.length;ze<$e;ze++){const Qe=Y(Ue[ze],j[ze],k);S?Ie(Qe.x,Qe.y+M[u-1].y,M[u-1].x+he):Ie(Qe.x,Qe.y,f+he)}}}Ae(),Te();function Ae(){const te=r.length/3;if(d){let pe=0,he=O*pe;for(let k=0;k<ee;k++){const Me=De[k];We(Me[2]+he,Me[1]+he,Me[0]+he)}pe=u+p*2,he=O*pe;for(let k=0;k<ee;k++){const Me=De[k];We(Me[0]+he,Me[1]+he,Me[2]+he)}}else{for(let pe=0;pe<ee;pe++){const he=De[pe];We(he[2],he[1],he[0])}for(let pe=0;pe<ee;pe++){const he=De[pe];We(he[0]+O*u,he[1]+O*u,he[2]+O*u)}}n.addGroup(te,r.length/3-te,0)}function Te(){const te=r.length/3;let pe=0;ve(F,pe),pe+=F.length;for(let he=0,k=I.length;he<k;he++){const Me=I[he];ve(Me,pe),pe+=Me.length}n.addGroup(te,r.length/3-te,1)}function ve(te,pe){let he=te.length;for(;--he>=0;){const k=he;let Me=he-1;Me<0&&(Me=te.length-1);for(let qe=0,Ue=u+p*2;qe<Ue;qe++){const ze=O*qe,$e=O*(qe+1),Qe=pe+k+ze,B=pe+Me+ze,it=pe+Me+$e,je=pe+k+$e;Re(Qe,B,it,je)}}}function Ie(te,pe,he){l.push(te),l.push(pe),l.push(he)}function We(te,pe,he){Ve(te),Ve(pe),Ve(he);const k=r.length/3,Me=x.generateTopUV(n,r,k-3,k-2,k-1);Oe(Me[0]),Oe(Me[1]),Oe(Me[2])}function Re(te,pe,he,k){Ve(te),Ve(pe),Ve(k),Ve(pe),Ve(he),Ve(k);const Me=r.length/3,qe=x.generateSideWallUV(n,r,Me-6,Me-3,Me-2,Me-1);Oe(qe[0]),Oe(qe[1]),Oe(qe[3]),Oe(qe[1]),Oe(qe[2]),Oe(qe[3])}function Ve(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function Oe(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return BT(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new _u[r.type]().fromJSON(r)),new Ja(n,e.options)}}const FT={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new Ne(s,o),new Ne(a,l),new Ne(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],m=e[r*3+2],_=e[s*3],p=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ne(o,1-l),new Ne(c,1-f),new Ne(d,1-m),new Ne(_,1-g)]:[new Ne(a,1-l),new Ne(u,1-f),new Ne(h,1-m),new Ne(p,1-g)]}};function BT(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fu extends Gp{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class ar extends Gn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],m=[],_=[],p=[];for(let g=0;g<u;g++){const x=g*d-o;for(let M=0;M<c;M++){const S=M*f-s;m.push(S,-x,0),_.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){const M=x+c*g,S=x+c*(g+1),E=x+1+c*(g+1),w=x+1+c*g;h.push(M,S,w),h.push(S,E,w)}this.setIndex(h),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(_,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qt extends Gn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],f=[],d=new W,h=new W,m=new W;for(let _=0;_<=n;_++){const p=o+_/n*a;for(let g=0;g<=r;g++){const x=g/r*s;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(h,d).normalize(),u.push(m.x,m.y,m.z),f.push(g/r),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=r;p++){const g=(r+1)*_+p-1,x=(r+1)*(_-1)+p-1,M=(r+1)*(_-1)+p,S=(r+1)*_+p;l.push(g,x,S),l.push(x,M,S)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Za extends Gn{constructor(e=new rS(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new W,l=new W,c=new Ne;let u=new W;const f=[],d=[],h=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(h,2));function _(){for(let M=0;M<t;M++)p(M);p(s===!1?t:0),x(),g()}function p(M){u=e.getPointAt(M/t,u);const S=o.normals[M],E=o.binormals[M];for(let w=0;w<=r;w++){const v=w/r*Math.PI*2,y=Math.sin(v),R=-Math.cos(v);l.x=R*S.x+y*E.x,l.y=R*S.y+y*E.y,l.z=R*S.z+y*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=r;S++){const E=(r+1)*(M-1)+(S-1),w=(r+1)*M+(S-1),v=(r+1)*M+S,y=(r+1)*(M-1)+S;m.push(E,w,y),m.push(w,v,y)}}function x(){for(let M=0;M<=t;M++)for(let S=0;S<=r;S++)c.x=M/t,c.y=S/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Za(new _u[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Zo(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Y0(r))r.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Y0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function qn(i){const e={};for(let t=0;t<i.length;t++){const n=Zo(i[t]);for(const r in n)e[r]=n[r]}return e}function Y0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uS(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const kT={clone:Zo,merge:qn};var HT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,GT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qs extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=HT,this.fragmentShader=GT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zo(e.uniforms),this.uniformsGroups=zT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[n].value=new W().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class VT extends qs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class jt extends Qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gi extends jt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Oo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Oo('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class WT extends Qs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pr,this.combine=Tp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class XT extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=M1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qT extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Gf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $0(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class YT{constructor(e,t,n){const r=this;let s=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],m=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const $T=new YT;class Xp{constructor(e){this.manager=e!==void 0?e:$T,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Xp.DEFAULT_MATERIAL_NAME="__DEFAULT";const go=new WeakMap;class KT extends Xp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Gf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=go.get(o);f===void 0&&(f=[],go.set(o,f)),f.push({onLoad:t,onError:r})}return o}const a=gl("img");function l(){u(),t&&t(this);const f=go.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}go.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Gf.remove(`image:${e}`);const d=go.get(this)||[];for(let h=0;h<d.length;h++){const m=d[h];m.onError&&m.onError(f)}go.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gf.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class qp extends Xp{constructor(e){super(e)}load(e,t,n,r){const s=new Rn,o=new KT(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class Yp extends yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Vf=new Ct,K0=new W,J0=new W;class fS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _l,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;K0.setFromMatrixPosition(e.matrixWorld),t.position.copy(K0),J0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(J0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Vf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ml||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const yc=new W,Mc=new oa,Yi=new W;class hS extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yc,Mc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yc,Mc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yc,Mc,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const zr=new W,Z0=new Ne,Q0=new Ne;class Jn extends hS{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_f*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yd*2*Math.atan(Math.tan(_f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Z0,Q0),t.subVectors(Q0,Z0)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(_f*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class JT extends fS{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0}}class es extends Yp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new JT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dS extends hS{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ZT extends fS{constructor(){super(new dS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bu extends Yp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new ZT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class zu extends Yp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const _o=-90,vo=1;class bd extends yn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jn(_o,vo,e,t);r.layers=this.layers,this.add(r);const s=new Jn(_o,vo,e,t);s.layers=this.layers,this.add(s);const o=new Jn(_o,vo,e,t);o.layers=this.layers,this.add(o);const a=new Jn(_o,vo,e,t);a.layers=this.layers,this.add(a);const l=new Jn(_o,vo,e,t);l.layers=this.layers,this.add(l);const c=new Jn(_o,vo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ml)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class QT extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const j0=new Ct;class pS{constructor(e,t,n=0,r=1/0){this.ray=new Bp(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Up,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return j0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(j0),this}intersectObject(e,t=!0,n=[]){return Td(e,this,n,t),n.sort(eg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Td(e[r],this,n,t);return n.sort(eg),n}}function eg(i,e){return i.distance-e.distance}function Td(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Td(s[o],e,t,!0)}}const em=class em{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};em.prototype.isMatrix2=!0;let tg=em;function ng(i,e,t,n){const r=jT(n);switch(t){case kx:return i*e;case Pp:return i*e/r.components*r.byteLength;case Lp:return i*e/r.components*r.byteLength;case Ws:return i*e*2/r.components*r.byteLength;case Dp:return i*e*2/r.components*r.byteLength;case Hx:return i*e*3/r.components*r.byteLength;case nr:return i*e*4/r.components*r.byteLength;case Ip:return i*e*4/r.components*r.byteLength;case kc:case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qh:case $h:return Math.max(i,16)*Math.max(e,8)/4;case Xh:case Yh:return Math.max(i,8)*Math.max(e,8)/2;case Kh:case Jh:case Qh:case jh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zh:case hu:case ed:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case id:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case od:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ad:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ld:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case cd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case pd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case md:case gd:case _d:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vd:case xd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case du:case Sd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jT(i){switch(i){case vi:case Ux:return{byteLength:1,components:1};case pl:case Fx:case ur:return{byteLength:2,components:1};case Rp:case Cp:return{byteLength:2,components:4};case cr:case Ap:case ki:return{byteLength:4,components:1};case Bx:case zx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bp}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mS(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function eA(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<f.length;h++){const m=f[d],_=f[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let h=0,m=f.length;h<m;h++){const _=f[h];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var tA=`#ifdef USE_ALPHAHASH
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
#endif`,vA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wA=`#define PI 3.141592653589793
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
} // validated`,bA=`vec3 transformedNormal = objectNormal;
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
#endif`,vR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bR=`#ifdef USE_CLEARCOAT_NORMALMAP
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
}`,vC=`#define MATCAP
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
}`,xC=`#define MATCAP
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
}`,wC=`#define STANDARD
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
}`,bC=`#define STANDARD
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
}`,ft={alphahash_fragment:tA,alphahash_pars_fragment:nA,alphamap_fragment:iA,alphamap_pars_fragment:rA,alphatest_fragment:sA,alphatest_pars_fragment:oA,aomap_fragment:aA,aomap_pars_fragment:lA,batching_pars_vertex:cA,batching_vertex:uA,begin_vertex:fA,beginnormal_vertex:hA,bsdfs:dA,iridescence_fragment:pA,bumpmap_pars_fragment:mA,clipping_planes_fragment:gA,clipping_planes_pars_fragment:_A,clipping_planes_pars_vertex:vA,clipping_planes_vertex:xA,color_fragment:SA,color_pars_fragment:yA,color_pars_vertex:MA,color_vertex:EA,common:wA,defaultnormal_vertex:bA,displacementmap_pars_vertex:TA,displacementmap_vertex:AA,emissivemap_fragment:RA,emissivemap_pars_fragment:CA,colorspace_fragment:PA,colorspace_pars_fragment:LA,envmap_fragment:DA,envmap_common_pars_fragment:IA,envmap_pars_fragment:NA,envmap_pars_vertex:OA,envmap_physical_pars_fragment:qA,envmap_vertex:UA,fog_vertex:FA,fog_pars_vertex:BA,fog_fragment:zA,fog_pars_fragment:kA,gradientmap_pars_fragment:HA,lightmap_pars_fragment:GA,lights_lambert_fragment:VA,lights_lambert_pars_fragment:WA,lights_pars_begin:XA,lights_toon_fragment:YA,lights_toon_pars_fragment:$A,lights_phong_fragment:KA,lights_phong_pars_fragment:JA,lights_physical_fragment:ZA,lights_physical_pars_fragment:QA,lights_fragment_begin:jA,lights_fragment_maps:eR,lights_fragment_end:tR,lightprobes_pars_fragment:nR,logdepthbuf_fragment:iR,logdepthbuf_pars_fragment:rR,logdepthbuf_pars_vertex:sR,logdepthbuf_vertex:oR,map_fragment:aR,map_pars_fragment:lR,map_particle_fragment:cR,map_particle_pars_fragment:uR,metalnessmap_fragment:fR,metalnessmap_pars_fragment:hR,morphinstance_vertex:dR,morphcolor_vertex:pR,morphnormal_vertex:mR,morphtarget_pars_vertex:gR,morphtarget_vertex:_R,normal_fragment_begin:vR,normal_fragment_maps:xR,normal_pars_fragment:SR,normal_pars_vertex:yR,normal_vertex:MR,normalmap_pars_fragment:ER,clearcoat_normal_fragment_begin:wR,clearcoat_normal_fragment_maps:bR,clearcoat_pars_fragment:TR,iridescence_pars_fragment:AR,opaque_fragment:RR,packing:CR,premultiplied_alpha_fragment:PR,project_vertex:LR,dithering_fragment:DR,dithering_pars_fragment:IR,roughnessmap_fragment:NR,roughnessmap_pars_fragment:OR,shadowmap_pars_fragment:UR,shadowmap_pars_vertex:FR,shadowmap_vertex:BR,shadowmask_pars_fragment:zR,skinbase_vertex:kR,skinning_pars_vertex:HR,skinning_vertex:GR,skinnormal_vertex:VR,specularmap_fragment:WR,specularmap_pars_fragment:XR,tonemapping_fragment:qR,tonemapping_pars_fragment:YR,transmission_fragment:$R,transmission_pars_fragment:KR,uv_pars_fragment:JR,uv_pars_vertex:ZR,uv_vertex:QR,worldpos_vertex:jR,background_vert:eC,background_frag:tC,backgroundCube_vert:nC,backgroundCube_frag:iC,cube_vert:rC,cube_frag:sC,depth_vert:oC,depth_frag:aC,distance_vert:lC,distance_frag:cC,equirect_vert:uC,equirect_frag:fC,linedashed_vert:hC,linedashed_frag:dC,meshbasic_vert:pC,meshbasic_frag:mC,meshlambert_vert:gC,meshlambert_frag:_C,meshmatcap_vert:vC,meshmatcap_frag:xC,meshnormal_vert:SC,meshnormal_frag:yC,meshphong_vert:MC,meshphong_frag:EC,meshphysical_vert:wC,meshphysical_frag:bC,meshtoon_vert:TC,meshtoon_frag:AC,points_vert:RC,points_frag:CC,shadow_vert:PC,shadow_frag:LC,sprite_vert:DC,sprite_frag:IC},He={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Qi={basic:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:qn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:qn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:qn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new rt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:qn([He.points,He.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:qn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:qn([He.common,He.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:qn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:qn([He.sprite,He.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:qn([He.common,He.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:qn([He.lights,He.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Qi.physical={uniforms:qn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};const Ec={r:0,b:0,g:0},NC=new Ct,gS=new lt;gS.set(-1,0,0,0,1,0,0,0,1);function OC(i,e,t,n,r,s){const o=new rt(0);let a=r===!0?0:1,l,c,u=null,f=0,d=null;function h(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){const S=x.backgroundBlurriness>0;M=e.get(M,S)}return M}function m(x){let M=!1;const S=h(x);S===null?p(o,a):S&&S.isColor&&(p(S,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){const S=h(M);S&&S.isCubeTexture?(c===void 0&&(c=new Be(new hn(1,1,1),new qs({name:"BackgroundCubeMaterial",uniforms:Zo(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(NC.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gS),c.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Be(new ar(2,2),new qs({name:"BackgroundMaterial",uniforms:Zo(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xt.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(Ec,uS(i)),t.buffers.color.setClear(Ec.r,Ec.g,Ec.b,M,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:_,dispose:g}}function UC(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(I,N,z,L,F){let Y=!1;const O=f(I,L,z,N);s!==O&&(s=O,c(s.object)),Y=h(I,L,z,F),Y&&m(I,L,z,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,S(I,N,z,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,N,z,L){const F=L.wireframe===!0;let Y=n[N.id];Y===void 0&&(Y={},n[N.id]=Y);const O=I.isInstancedMesh===!0?I.id:0;let Z=Y[O];Z===void 0&&(Z={},Y[O]=Z);let q=Z[z.id];q===void 0&&(q={},Z[z.id]=q);let P=q[F];return P===void 0&&(P=d(l()),q[F]=P),P}function d(I){const N=[],z=[],L=[];for(let F=0;F<t;F++)N[F]=0,z[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:z,attributeDivisors:L,object:I,attributes:{},index:null}}function h(I,N,z,L){const F=s.attributes,Y=N.attributes;let O=0;const Z=z.getAttributes();for(const q in Z)if(Z[q].location>=0){const j=F[q];let ue=Y[q];if(ue===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(ue=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(ue=I.instanceColor)),j===void 0||j.attribute!==ue||ue&&j.data!==ue.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function m(I,N,z,L){const F={},Y=N.attributes;let O=0;const Z=z.getAttributes();for(const q in Z)if(Z[q].location>=0){let j=Y[q];j===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));const ue={};ue.attribute=j,j&&j.data&&(ue.data=j.data),F[q]=ue,O++}s.attributes=F,s.attributesNum=O,s.index=L}function _(){const I=s.newAttributes;for(let N=0,z=I.length;N<z;N++)I[N]=0}function p(I){g(I,0)}function g(I,N){const z=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;z[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),F[I]!==N&&(i.vertexAttribDivisor(I,N),F[I]=N)}function x(){const I=s.newAttributes,N=s.enabledAttributes;for(let z=0,L=N.length;z<L;z++)N[z]!==I[z]&&(i.disableVertexAttribArray(z),N[z]=0)}function M(I,N,z,L,F,Y,O){O===!0?i.vertexAttribIPointer(I,N,z,F,Y):i.vertexAttribPointer(I,N,z,L,F,Y)}function S(I,N,z,L){_();const F=L.attributes,Y=z.getAttributes(),O=N.defaultAttributeValues;for(const Z in Y){const q=Y[Z];if(q.location>=0){let P=F[Z];if(P===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),P!==void 0){const j=P.normalized,ue=P.itemSize,De=e.get(P);if(De===void 0)continue;const ee=De.buffer,ge=De.type,Ae=De.bytesPerElement,Te=ge===i.INT||ge===i.UNSIGNED_INT||P.gpuType===Ap;if(P.isInterleavedBufferAttribute){const ve=P.data,Ie=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,We=P.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Re=0;Re<q.locationSize;Re++)g(q.location+Re,ve.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Re=0;Re<q.locationSize;Re++)p(q.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Re=0;Re<q.locationSize;Re++)M(q.location+Re,ue/q.locationSize,ge,j,Ie*Ae,(We+ue/q.locationSize*Re)*Ae,Te)}else{if(P.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve,P.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ve=0;ve<q.locationSize;ve++)M(q.location+ve,ue/q.locationSize,ge,j,ue*Ae,ue/q.locationSize*ve*Ae,Te)}}else if(O!==void 0){const j=O[Z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(q.location,j);break;case 3:i.vertexAttrib3fv(q.location,j);break;case 4:i.vertexAttrib4fv(q.location,j);break;default:i.vertexAttrib1fv(q.location,j)}}}}x()}function E(){R();for(const I in n){const N=n[I];for(const z in N){const L=N[z];for(const F in L){const Y=L[F];for(const O in Y)u(Y[O].object),delete Y[O];delete L[F]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const N=n[I.id];for(const z in N){const L=N[z];for(const F in L){const Y=L[F];for(const O in Y)u(Y[O].object),delete Y[O];delete L[F]}}delete n[I.id]}function v(I){for(const N in n){const z=n[N];for(const L in z){const F=z[L];if(F[I.id]===void 0)continue;const Y=F[I.id];for(const O in Y)u(Y[O].object),delete Y[O];delete F[I.id]}}}function y(I){for(const N in n){const z=n[N],L=I.isInstancedMesh===!0?I.id:0,F=z[L];if(F!==void 0){for(const Y in F){const O=F[Y];for(const Z in O)u(O[Z].object),delete O[Z];delete F[Y]}delete z[L],Object.keys(z).length===0&&delete n[N]}}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function FC(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function BC(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==nr&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const y=v===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==vi&&v!==ki&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(st("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,maxSamples:E,samples:w}}function zC(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Hr,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{const x=s?0:n,M=x*4;let S=g.clippingState||null;l.value=S,S=u(m,d,M,h);for(let E=0;E!==M;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,m){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=l.value,m!==!0||p===null){const g=h+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,S=h;M!==_;++M,S+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class $p extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hn(5,5,5),s=new qs({name:"CubemapFromEquirect",uniforms:Zo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:No});s.uniforms.tEquirect.value=t;const o=new Be(r,s),a=t.minFilter;return t.minFilter===$r&&(t.minFilter=ii),new bd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}const ig=256,kC=3,HC=20,_S=256,vS=16,GC=3,VC=new W,WC=new rt;class Ml{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bd(1,10,null),this._boxMesh=new Be(new hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=VC}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(WC));const p=new bd(n,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=og(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,U1(e))}_fromTexture(e,t){e.mapping===Yo||e.mapping===hl?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=rg(e,!1,!1),n=Math.log2(e)-kC;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yo||e.mapping===hl?(this._cubemapMaterial===null&&(this._cubemapMaterial=og()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XC(),this._integrationMaterial=qC());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/vS);for(let o=0;o<=n;o++){const a=Ml.lodToRoughness(o,n);if(o>n-GC)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(_S*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YC());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function rg(i,e,t){return new $p(i,{minFilter:$r,generateMipmaps:e,type:ur,colorSpace:mu,depthBuffer:t})}function Ll(i,e,t){return new qs({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:jn,blending:No,depthTest:!1,depthWrite:!1})}function XC(){return Ll("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_S}u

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
	`)}function qC(){return Ll("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vS}},`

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
	`)}function YC(){return Ll("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function sg(){return Ll("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function og(){return Ll("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $C(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===df||h===pf)if(e.has(d)){const m=e.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new $p(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,m=h===df||h===pf,_=h===Yo||h===hl;if(m||_){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ml(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Ml(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,h){return h===df?d.mapping=Yo:h===pf&&(d.mapping=hl),d}function l(d){let h=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&h++;return h===m}function c(d){const h=d.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function KC(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Oo("WebGLRenderer: "+n+" extension not supported."),r}}}function JC(i,e,t,n){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const _=s.get(m);_&&(e.remove(_),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){const _=m.attributes;for(const p in _)e.update(_[p],i.ARRAY_BUFFER)}function f(m){const _=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const x=_!==null?_.array.length:p.array.length/3-1,M=p.count>=65535?Kx:$x,S=new M(Math.ceil(x/3)*6,1),E=S.array;if(_!==null){const v=_.array;g=_.version;for(let y=0,R=0;y<x;y+=3){const b=v[y+0],I=v[y+1],N=v[y+2];E[R++]=b,E[R++]=I,E[R++]=I,E[R++]=N,E[R++]=N,E[R++]=b}}else{g=p.version;for(let v=0,y=0;v<x;v+=3){const R=v+0,b=v+1,I=v+2;E[y++]=R,E[y++]=b,E[y++]=b,E[y++]=I,E[y++]=I,E[y++]=R}}S.version=g;const w=s.get(m);w&&e.remove(w),s.set(m,S)}function d(m){const _=s.get(m);if(_){const p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return s.get(m)}function h(){for(const m in r){const _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function ZC(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,s,f*o,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,h);let _=0;for(let p=0;p<h;p++)_+=d[p];t.update(_,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function QC(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:Et("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jC(i,e,t){const n=new WeakMap,r=new Yt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let b=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var h=b;d!==void 0&&d.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let E=a.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*w*4*f),y=new qx(v,E,w,f);y.type=ki,y.needsUpdate=!0;const R=S*4;for(let I=0;I<f;I++){const N=g[I],z=x[I],L=M[I],F=E*w*4*I;for(let Y=0;Y<N.count;Y++){const O=Y*R;m===!0&&(r.fromBufferAttribute(N,Y),v[F+O+0]=r.x,v[F+O+1]=r.y,v[F+O+2]=r.z,v[F+O+3]=0),_===!0&&(r.fromBufferAttribute(z,Y),v[F+O+4]=r.x,v[F+O+5]=r.y,v[F+O+6]=r.z,v[F+O+7]=0),p===!0&&(r.fromBufferAttribute(L,Y),v[F+O+8]=r.x,v[F+O+9]=r.y,v[F+O+10]=r.z,v[F+O+11]=L.itemSize===4?r.w:1)}}d={count:f,texture:y,size:new Ne(E,w)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function eP(i,e,t,n,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const tP={[Cx]:"LINEAR_TONE_MAPPING",[Px]:"REINHARD_TONE_MAPPING",[Lx]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Ix]:"AGX_TONE_MAPPING",[Nx]:"NEUTRAL_TONE_MAPPING",[Dx]:"CUSTOM_TONE_MAPPING"};function nP(i,e,t,n,r,s){const o=new sr(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Gn;u.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ot([0,2,0,0,2,0],2));const f=new VT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Be(u,f),h=new dS(-1,1,1,-1,0,1);let m=null,_=null,p=!1,g,x=null,M=[],S=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<M.length;v++){const y=M[v];y.setSize&&y.setSize(E,w)}},this.setEffects=function(E){M=E,S=M.length>0&&M[0].isRenderPass===!0;const w=o.width,v=o.height;M.length>0&&a===null&&(a=new sr(w,v,{type:ur,depthBuffer:!1,stencilBuffer:!1}),l=new sr(w,v,{type:ur,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&M.some(R=>R.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ko(w,v),s===!0&&(c.format=Kr,c.type=$o)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let R=0;R<M.length;R++){const b=M[R];b.setSize&&b.setSize(w,v),y&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(E,w){if(p||E.toneMapping===br&&M.length===0)return!1;if(x=w,w!==null){const v=w.width,y=w.height;(o.width!==v||o.height!==y)&&this.setSize(v,y)}return S===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=br,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=g,p=!0;let v=o,y=a;for(let R=0;R<M.length;R++){const b=M[R];b.enabled!==!1&&(b.render(E,y,v,w),b.needsSwap!==!1&&(v=y,y=y===a?l:a))}if(m!==E.outputColorSpace||_!==E.toneMapping){m=E.outputColorSpace,_=E.toneMapping,f.defines={},xt.getTransfer(m)===Rt&&(f.defines.SRGB_TRANSFER="");const R=tP[_];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(x),E.render(d,h),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const xS=new Rn,SS=new Ko(1,1),yS=new jx(1),MS=new qx,ES=new W1,wS=new Qx,ag=[],lg=[],cg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);function la(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ag[r];if(s===void 0&&(s=new Float32Array(r),ag[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ku(i,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function sP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function oP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function aP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;fg.set(n),i.uniformMatrix2fv(this.addr,!1,fg),pn(t,n)}}function lP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;ug.set(n),i.uniformMatrix3fv(this.addr,!1,ug),pn(t,n)}}function cP(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(dn(t,n))return;cg.set(n),i.uniformMatrix4fv(this.addr,!1,cg),pn(t,n)}}function uP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function hP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function dP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function pP(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function gP(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function _P(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function Hu(i){return i.version===0&&(i.compareFunction=Wx,i.needsUpdate=!0),i}function vP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Hu(SS):s=xS,t.setTexture2D(e||s,r)}function xP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ES,r)}function SP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Hu(yS):s=wS,t.setTextureCube(e||s,r)}function yP(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||MS,r)}function MP(i){switch(i){case 5126:return iP;case 35664:return rP;case 35665:return sP;case 35666:return oP;case 35674:return aP;case 35675:return lP;case 35676:return cP;case 5124:case 35670:return uP;case 35667:case 35671:return fP;case 35668:case 35672:return hP;case 35669:case 35673:return dP;case 5125:return pP;case 36294:return mP;case 36295:return gP;case 36296:return _P;case 35678:case 36198:case 36298:case 36306:case 35682:return vP;case 35679:case 36299:case 36307:return xP;case 35680:case 36300:case 36308:case 36293:return SP;case 36289:case 36303:case 36311:case 36292:return yP}}function EP(i,e){i.uniform1fv(this.addr,e)}function wP(i,e){const t=la(e,this.size,2);i.uniform2fv(this.addr,t)}function bP(i,e){const t=la(e,this.size,3);i.uniform3fv(this.addr,t)}function TP(i,e){const t=la(e,this.size,4);i.uniform4fv(this.addr,t)}function AP(i,e){const t=la(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RP(i,e){const t=la(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function CP(i,e){const t=la(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function PP(i,e){i.uniform1iv(this.addr,e)}function LP(i,e){i.uniform2iv(this.addr,e)}function DP(i,e){i.uniform3iv(this.addr,e)}function IP(i,e){i.uniform4iv(this.addr,e)}function NP(i,e){i.uniform1uiv(this.addr,e)}function OP(i,e){i.uniform2uiv(this.addr,e)}function UP(i,e){i.uniform3uiv(this.addr,e)}function FP(i,e){i.uniform4uiv(this.addr,e)}function BP(i,e,t){const n=this.cache,r=e.length,s=ku(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Hu(SS):o=xS;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zP(i,e,t){const n=this.cache,r=e.length,s=ku(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ES,s[o])}function kP(i,e,t){const n=this.cache,r=e.length,s=ku(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Hu(yS):o=wS;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function HP(i,e,t){const n=this.cache,r=e.length,s=ku(t,r);dn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||MS,s[o])}function GP(i){switch(i){case 5126:return EP;case 35664:return wP;case 35665:return bP;case 35666:return TP;case 35674:return AP;case 35675:return RP;case 35676:return CP;case 5124:case 35670:return PP;case 35667:case 35671:return LP;case 35668:case 35672:return DP;case 35669:case 35673:return IP;case 5125:return NP;case 36294:return OP;case 36295:return UP;case 36296:return FP;case 35678:case 36198:case 36298:case 36306:case 35682:return BP;case 35679:case 36299:case 36307:return zP;case 35680:case 36300:case 36308:case 36293:return kP;case 36289:case 36303:case 36311:case 36292:return HP}}class VP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=MP(t.type)}}class WP{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=GP(t.type)}}class XP{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Wf=/(\w+)(\])?(\[|\.)?/g;function hg(i,e){i.seq.push(e),i.map[e.id]=e}function qP(i,e,t){const n=i.name,r=n.length;for(Wf.lastIndex=0;;){const s=Wf.exec(n),o=Wf.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){hg(t,c===void 0?new VP(a,i,e):new WP(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new XP(a),hg(t,f)),t=f}}}class qc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);qP(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function dg(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const YP=37297;let $P=0;function KP(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const pg=new lt;function JP(i){xt._getMatrix(pg,xt.workingColorSpace,i);const e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case gu:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mg(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+KP(i.getShaderSource(e),a)}else return s}function ZP(i,e){const t=JP(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const QP={[Cx]:"Linear",[Px]:"Reinhard",[Lx]:"Cineon",[Cl]:"ACESFilmic",[Ix]:"AgX",[Nx]:"Neutral",[Dx]:"Custom"};function jP(i,e){const t=QP[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wc=new W;function e2(){xt.getLuminanceCoefficients(wc);const i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function n2(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function i2(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ia(i){return i!==""}function gg(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _g(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const r2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ad(i){return i.replace(r2,s2)}function s2(i,e){const t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ad(t)}const o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(i){return i.replace(o2,a2)}function a2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const l2={[zc]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function c2(i){return l2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const u2={[hl]:"ENVMAP_MODE_REFRACTION"};function f2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const h2={[Tp]:"ENVMAP_BLENDING_MULTIPLY",[x1]:"ENVMAP_BLENDING_MIX",[S1]:"ENVMAP_BLENDING_ADD"};function d2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":h2[i.combine]||"ENVMAP_BLENDING_NONE"}function p2(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=c2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=f2(t),f=d2(t),d=t2(t),h=n2(s),m=r.createProgram();let _,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ia).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ia).join(`
`),p.length>0&&(p+=`
`)):(_=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),p=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?ft.tonemapping_pars_fragment:"",t.toneMapping!==br?jP("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,ZP("linearToOutputTexel",t.outputColorSpace),e2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),o=Ad(o),o=gg(o,t),o=_g(o,t),a=Ad(a),a=gg(a,t),a=_g(a,t),o=vg(o),a=vg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===_0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+_+o,M=g+p+a,S=dg(r,r.VERTEX_SHADER,x),E=dg(r,r.FRAGMENT_SHADER,M);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(b){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",N=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(E)||"",L=I.trim(),F=N.trim(),Y=z.trim();let O=!0,Z=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const q=mg(r,S,"vertex"),P=mg(r,E,"fragment");Et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+L+`
`+q+`
`+P)}else L!==""?st("WebGLProgram: Program Info Log:",L):(F===""||Y==="")&&(Z=!1);Z&&(b.diagnostics={runnable:O,programLog:L,vertexShader:{log:F,prefix:_},fragmentShader:{log:Y,prefix:p}})}r.deleteShader(S),r.deleteShader(E),v=new qc(r,m),y=i2(r,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(m,YP)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$P++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let m2=0;class g2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new _2(e),t.set(e,n)),n}}class _2{constructor(e){this.id=m2++,this.code=e,this.usedTimes=0}}function v2(i){return i===Ws||i===hu||i===du}function x2(i,e,t,n,r,s){const o=new Up,a=new g2,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,y,R,b,I,N){const z=b.fog,L=I.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||F,Y),Z=d[v.type];let q=n.precision;v.precision!==null&&(q=n.getMaxPrecision(v.precision),q!==v.precision&&st("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));const P=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,j=P!==void 0?P.length:0;let ue=0;L.morphAttributes.position!==void 0&&(ue=1),L.morphAttributes.normal!==void 0&&(ue=2),L.morphAttributes.color!==void 0&&(ue=3);let De,ee,ge,Ae;if(Z){const Q=Qi[Z];De=Q.vertexShader,ee=Q.fragmentShader}else{De=v.vertexShader,ee=v.fragmentShader;const Q=a.getVertexShaderStage(v),Pe=a.getFragmentShaderStage(v);a.update(v,Q,Pe),ge=Q.id,Ae=Pe.id}const Te=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ie=I.isInstancedMesh===!0,We=I.isBatchedMesh===!0,Re=!!v.map,Ve=!!v.matcap,Oe=!!O,te=Oe&&O.isPMREMTexture===!0,pe=!!v.aoMap,he=!!v.lightMap,k=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,qe=!!v.displacementMap,Ue=!!v.emissiveMap,ze=!!v.metalnessMap,$e=!!v.roughnessMap,Qe=v.anisotropy>0,B=v.clearcoat>0,it=v.diffuseRoughness>0,je=v.dispersion>0,Ze=v.retroreflectivity>0,xe=v.iridescence>0,ot=v.sheen>0,ke=v.transmission>0,Ke=Qe&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,K=B&&!!v.clearcoatRoughnessMap,_e=it&&!!v.diffuseRoughnessMap,oe=xe&&!!v.iridescenceMap,ye=xe&&!!v.iridescenceThicknessMap,Ce=ot&&!!v.sheenColorMap,J=ot&&!!v.sheenRoughnessMap,se=!!v.specularMap,Ee=!!v.specularColorMap,U=!!v.specularIntensityMap,X=ke&&!!v.transmissionMap,$=ke&&!!v.thicknessMap,fe=!!v.gradientMap,ce=!!v.alphaMap,me=v.alphaTest>0,de=!!v.alphaHash,Se=!!v.extensions;let re=br;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(re=i.toneMapping);const V=te?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ae={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:De,fragmentShader:ee,defines:v.defines,customVertexShaderID:ge,customFragmentShaderID:Ae,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:We,batchingColor:We&&I._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&I.instanceColor!==null,instancingMorph:Ie&&I.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Re,matcap:Ve,envMap:Oe,envMapMode:Oe&&O.mapping,envMapPMREM:te,envMapMaxLod:te?V.length-1:null,envMapSize:te?V[0].width:null,aoMap:pe,lightMap:he,bumpMap:k,normalMap:Me,displacementMap:qe,emissiveMap:Ue,normalMapObjectSpace:Me&&v.normalMapType===E1,normalMapTangentSpace:Me&&v.normalMapType===pu,packedNormalMap:Me&&v.normalMapType===pu&&v2(v.normalMap.format),metalnessMap:ze,roughnessMap:$e,anisotropy:Qe,anisotropyMap:Ke,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:it,diffuseRoughnessMap:_e,dispersion:je,retroreflection:Ze,iridescence:xe,iridescenceMap:oe,iridescenceThicknessMap:ye,sheen:ot,sheenColorMap:Ce,sheenRoughnessMap:J,specularMap:se,specularColorMap:Ee,specularIntensityMap:U,transmission:ke,transmissionMap:X,thicknessMap:$,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Ya&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:me,alphaHash:de,combine:v.combine,mapUv:Re&&h(v.map.channel),aoMapUv:pe&&h(v.aoMap.channel),lightMapUv:he&&h(v.lightMap.channel),bumpMapUv:k&&h(v.bumpMap.channel),normalMapUv:Me&&h(v.normalMap.channel),displacementMapUv:qe&&h(v.displacementMap.channel),emissiveMapUv:Ue&&h(v.emissiveMap.channel),metalnessMapUv:ze&&h(v.metalnessMap.channel),roughnessMapUv:$e&&h(v.roughnessMap.channel),anisotropyMapUv:Ke&&h(v.anisotropyMap.channel),clearcoatMapUv:C&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&h(v.sheenRoughnessMap.channel),specularMapUv:se&&h(v.specularMap.channel),specularColorMapUv:Ee&&h(v.specularColorMap.channel),specularIntensityMapUv:U&&h(v.specularIntensityMap.channel),transmissionMapUv:X&&h(v.transmissionMap.channel),thicknessMapUv:$&&h(v.thicknessMap.channel),alphaMapUv:ce&&h(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Me||Qe),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Re||ce),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ue,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:N.filter(Q=>Q.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Re&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ue&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_i,flipSided:v.side===jn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function _(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(p(y,v),g(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function p(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function g(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){const y=d[v.type];let R;if(y){const b=Qi[y];R=kT.clone(b.uniforms)}else R=v.uniforms;return R}function M(v,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new p2(i,y,v,r),c.push(R),u.set(y,R)),R}function S(v){if(--v.usedTimes===0){const y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function S2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yg(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,m,_,p,g){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:h,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[e]=x):(x.id=d.id,x.object=d,x.geometry=h,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),e++,x}function l(d,h,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);const M=a(d,h,m,_,p,g);m.transmission>0?n.push(M):m.transparent===!0?r.push(M):t.push(M)}function c(d,h,m,_,p,g){const x=a(d,h,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function u(d,h){t.length>1&&t.sort(d||y2),n.length>1&&n.sort(h||Sg),r.length>1&&r.sort(h||Sg)}function f(){for(let d=e,h=i.length;d<h;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function M2(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new yg,i.set(n,[o])):r>=s.length?(o=new yg,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function E2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new rt};break;case"SpotLight":t={position:new W,direction:new W,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function w2(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let b2=0;function T2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A2(i){const e=new E2,t=w2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);const r=new W,s=new Ct,o=new Ct;function a(c){let u=0,f=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,m=0,_=0,p=0,g=0,x=0,M=0,S=0,E=0,w=0,v=0,y=0,R=0,b=0;c.sort(T2);for(let N=0,z=c.length;N<z;N++){const L=c[N],F=L.color,Y=L.intensity,O=L.distance;let Z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ws?Z=L.shadow.map.texture:Z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*Y,f+=F.g*Y,d+=F.b*Y;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],Y);b++}else if(L.isSunLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const P=L.shadow,j=t.get(L);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=Z;const ue=P.getViewportCount();for(let De=0;De<ue;De++)n.sunShadowMatrix[_+De]=P.getMatrix(De),n.sunShadowCascade[_+De]=P._cascadeData[De];_+=ue,m++}n.sun[h]=q,h++}else if(L.isDirectionalLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const P=L.shadow,j=t.get(L);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=q,p++}else if(L.isSpotLight){const q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(F).multiplyScalar(Y),q.distance=O,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[x]=q;const P=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,P.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[x]=P.matrix,L.castShadow){const j=t.get(L);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=Z,v++}x++}else if(L.isRectAreaLight){const q=e.get(L);q.color.copy(F).multiplyScalar(Y),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=q,M++}else if(L.isPointLight){const q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const P=L.shadow,j=t.get(L);j.shadowIntensity=P.intensity,j.shadowBias=P.bias,j.shadowNormalBias=P.normalBias,j.shadowRadius=P.radius,j.shadowMapSize=P.mapSize,j.shadowCameraNear=P.camera.near,j.shadowCameraFar=P.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(Y),q.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[S]=q,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const I=n.hash;(I.sunLength!==h||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==y||I.numLightProbes!==b)&&(n.sun.length=h,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=b,I.sunLength=h,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=y,I.numLightProbes=b,n.version=b2++)}function l(c,u){let f=0,d=0,h=0,m=0,_=0,p=0;const g=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){const S=c[x];if(S.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),f++}else if(S.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),h++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function Mg(i){const e=new A2(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R2(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Mg(i),e.set(r,[a])):s>=o.length?(a=new Mg(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const C2=`void main() {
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
}`,L2=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],D2=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Eg=new Ct,Ma=new W,Xf=new W;function I2(i,e,t){let n=new _l;const r=new Ne,s=new Ne,o=new Yt,a=new XT,l=new qT,c={},u=t.maxTextureSize,f={[Vs]:jn,[jn]:Vs,[_i]:_i},d=new qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:C2,fragmentShader:P2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new Gn;m.setAttribute("position",new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Be(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let g=this.type;this.render=function(w,v,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===e1&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zc);const R=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(No),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=g!==this.type;z&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=w.length;L<F;L++){const Y=w[L],O=Y.shadow;if(O===void 0){st("WebGLShadowMap:",Y,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const Z=O.getFrameExtents();r.multiply(Z),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,O.mapSize.y=s.y));const q=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===La){if(Y.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new sr(r.x,r.y,{format:Ws,type:ur,minFilter:ii,magFilter:ii,generateMipmaps:!1}),O.map.texture.name=Y.name+".shadowMap",O.map.depthTexture=new Ko(r.x,r.y,ki),O.map.depthTexture.name=Y.name+".shadowMapDepth",O.map.depthTexture.format=as,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tn,O.map.depthTexture.magFilter=Tn}else Y.isPointLight?(O.map=new $p(r.x),O.map.depthTexture=new jx(r.x,cr)):(O.map=new sr(r.x,r.y),O.map.depthTexture=new Ko(r.x,r.y,cr)),O.map.depthTexture.name=Y.name+".shadowMap",O.map.depthTexture.format=as,this.type===zc?(O.map.depthTexture.compareFunction=q?Vx:Gx,O.map.depthTexture.minFilter=ii,O.map.depthTexture.magFilter=ii):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Tn,O.map.depthTexture.magFilter=Tn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Y.isPointLight!==!0&&O.updateMatrices(Y,y);const j=O.camera.layers.mask&4294967294?O.camera.layers:y.layers;for(let ue=0;ue<P;ue++){const De=O.getCamera(ue);if(Y.isPointLight){const ee=O.camera,ge=O.matrix,Ae=Y.distance||ee.far;Ae!==ee.far&&(ee.far=Ae,ee.updateProjectionMatrix()),Ma.setFromMatrixPosition(Y.matrixWorld),ee.position.copy(Ma),Xf.copy(ee.position),Xf.add(L2[ue]),ee.up.copy(D2[ue]),ee.lookAt(Xf),ee.updateMatrixWorld(),ge.makeTranslation(-Ma.x,-Ma.y,-Ma.z),Eg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Eg,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(O.map),i.clear());const ee=O.getViewport(ue);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(o)}n=O.getFrustum(ue),S(v,y,De,Y,j,this.type)}O.isPointLightShadow!==!0&&this.type===La&&x(O,y),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,b,I)};function x(w,v){const y=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new sr(r.x,r.y,{format:Ws,type:ur}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,y,h,_,null)}function M(w,v,y,R){let b=null;const I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=y.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const N=b.uuid,z=v.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let F=L[z];F===void 0&&(F=b.clone(),L[z]=F,v.addEventListener("dispose",E)),b=F}if(b.visible=v.visible,b.wireframe=v.wireframe,R===La?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:f[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=i.properties.get(b);N.light=y}return b}function S(w,v,y,R,b,I){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===La)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const L=e.update(w),F=w.material;if(Array.isArray(F)){const Y=L.groups;for(let O=0,Z=Y.length;O<Z;O++){const q=Y[O],P=F[q.materialIndex];if(P&&P.visible){const j=M(w,P,R,I);w.onBeforeShadow(i,w,v,y,L,j,q),i.renderBufferDirect(y,null,L,j,w,q),w.onAfterShadow(i,w,v,y,L,j,q)}}}else if(F.visible){const Y=M(w,F,R,I);w.onBeforeShadow(i,w,v,y,L,Y,null),i.renderBufferDirect(y,null,L,Y,w,null),w.onAfterShadow(i,w,v,y,L,Y,null)}}const z=w.children;for(let L=0,F=z.length;L<F;L++)S(z[L],v,y,R,b,I)}function E(w){w.target.removeEventListener("dispose",E);for(const y in c){const R=c[y],b=w.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function N2(i,e){function t(){let U=!1;const X=new Yt;let $=null;const fe=new Yt(0,0,0,0);return{setMask:function(ce){$!==ce&&!U&&(i.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){U=ce},setClear:function(ce,me,de,Se,re){re===!0&&(ce*=Se,me*=Se,de*=Se),X.set(ce,me,de,Se),fe.equals(X)===!1&&(i.clearColor(ce,me,de,Se),fe.copy(X))},reset:function(){U=!1,$=null,fe.set(-1,0,0,0)}}}function n(){let U=!1,X=!1,$=null,fe=null,ce=null;return{setReversed:function(me){if(X!==me){const de=e.get("EXT_clip_control");me?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),X=me;const Se=ce;ce=null,this.setClear(Se)}},getReversed:function(){return X},setTest:function(me){me?ve(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(me){$!==me&&!U&&(i.depthMask(me),$=me)},setFunc:function(me){if(X&&(me=N1[me]),fe!==me){switch(me){case Fh:i.depthFunc(i.NEVER);break;case Bh:i.depthFunc(i.ALWAYS);break;case zh:i.depthFunc(i.LESS);break;case fl:i.depthFunc(i.LEQUAL);break;case kh:i.depthFunc(i.EQUAL);break;case Hh:i.depthFunc(i.GEQUAL);break;case Gh:i.depthFunc(i.GREATER);break;case Vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=me}},setLocked:function(me){U=me},setClear:function(me){ce!==me&&(ce=me,X&&(me=1-me),i.clearDepth(me))},reset:function(){U=!1,$=null,fe=null,ce=null,X=!1}}}function r(){let U=!1,X=null,$=null,fe=null,ce=null,me=null,de=null,Se=null,re=null;return{setTest:function(V){U||(V?ve(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(V){X!==V&&!U&&(i.stencilMask(V),X=V)},setFunc:function(V,ae,Q){($!==V||fe!==ae||ce!==Q)&&(i.stencilFunc(V,ae,Q),$=V,fe=ae,ce=Q)},setOp:function(V,ae,Q){(me!==V||de!==ae||Se!==Q)&&(i.stencilOp(V,ae,Q),me=V,de=ae,Se=Q)},setLocked:function(V){U=V},setClear:function(V){re!==V&&(i.clearStencil(V),re=V)},reset:function(){U=!1,X=null,$=null,fe=null,ce=null,me=null,de=null,Se=null,re=null}}}const s=new t,o=new n,a=new r;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,m=[],_=null,p=!1,g=null,x=null,M=null,S=null,E=null,w=null,v=null,y=new rt(0,0,0),R=0,b=!1,I=null,N=null,z=null,L=null,F=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,Z=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Z>=2);let P=null,j={};const ue=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ee=new Yt().fromArray(ue),ge=new Yt().fromArray(De);function Ae(U,X,$,fe){const ce=new Uint8Array(4),me=i.createTexture();i.bindTexture(U,me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<$;de++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(X+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return me}const Te={};Te[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(i.DEPTH_TEST),o.setFunc(fl),k(!1),Me(p0),ve(i.CULL_FACE),pe(No);function ve(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ie(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function We(U,X){return d[U]!==X?(i.bindFramebuffer(U,X),d[U]=X,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=X),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Re(U,X){let $=m,fe=!1;if(U){$=h.get(X),$===void 0&&($=[],h.set(X,$));const ce=U.textures;if($.length!==ce.length||$[0]!==i.COLOR_ATTACHMENT0){for(let me=0,de=ce.length;me<de;me++)$[me]=i.COLOR_ATTACHMENT0+me;$.length=ce.length,fe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,fe=!0);fe&&i.drawBuffers($)}function Ve(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const Oe={[Mo]:i.FUNC_ADD,[n1]:i.FUNC_SUBTRACT,[i1]:i.FUNC_REVERSE_SUBTRACT};Oe[r1]=i.MIN,Oe[s1]=i.MAX;const te={[o1]:i.ZERO,[a1]:i.ONE,[l1]:i.SRC_COLOR,[Ax]:i.SRC_ALPHA,[p1]:i.SRC_ALPHA_SATURATE,[h1]:i.DST_COLOR,[u1]:i.DST_ALPHA,[c1]:i.ONE_MINUS_SRC_COLOR,[Rx]:i.ONE_MINUS_SRC_ALPHA,[d1]:i.ONE_MINUS_DST_COLOR,[f1]:i.ONE_MINUS_DST_ALPHA,[m1]:i.CONSTANT_COLOR,[g1]:i.ONE_MINUS_CONSTANT_COLOR,[_1]:i.CONSTANT_ALPHA,[v1]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(U,X,$,fe,ce,me,de,Se,re,V){if(U===No){p===!0&&(Ie(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),U!==t1){if(U!==g||V!==b){if((x!==Mo||E!==Mo)&&(i.blendEquation(i.FUNC_ADD),x=Mo,E=Mo),V)switch(U){case Ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case g0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",U);break}else switch(U){case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case m0:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case g0:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",U);break}M=null,S=null,w=null,v=null,y.set(0,0,0),R=0,g=U,b=V}return}ce=ce||X,me=me||$,de=de||fe,(X!==x||ce!==E)&&(i.blendEquationSeparate(Oe[X],Oe[ce]),x=X,E=ce),($!==M||fe!==S||me!==w||de!==v)&&(i.blendFuncSeparate(te[$],te[fe],te[me],te[de]),M=$,S=fe,w=me,v=de),(Se.equals(y)===!1||re!==R)&&(i.blendColor(Se.r,Se.g,Se.b,re),y.copy(Se),R=re),g=U,b=!1}function he(U,X){U.side===_i?Ie(i.CULL_FACE):ve(i.CULL_FACE);let $=U.side===jn;X&&($=!$),k($),U.blending===Ya&&U.transparent===!1?pe(No):pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const fe=U.stencilWrite;a.setTest(fe),fe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function Me(U){U!==Qb?(ve(i.CULL_FACE),U!==N&&(U===p0?i.cullFace(i.BACK):U===jb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),N=U}function qe(U){U!==z&&(O&&i.lineWidth(U),z=U)}function Ue(U,X,$){U?(ve(i.POLYGON_OFFSET_FILL),(L!==X||F!==$)&&(L=X,F=$,o.getReversed()&&(X=-X,$=-$),i.polygonOffset(X,$))):Ie(i.POLYGON_OFFSET_FILL)}function ze(U){U?ve(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function $e(U){U===void 0&&(U=i.TEXTURE0+Y-1),P!==U&&(i.activeTexture(U),P=U)}function Qe(U,X,$){$===void 0&&(P===null?$=i.TEXTURE0+Y-1:$=P);let fe=j[$];fe===void 0&&(fe={type:void 0,texture:void 0},j[$]=fe),(fe.type!==U||fe.texture!==X)&&(P!==$&&(i.activeTexture($),P=$),i.bindTexture(U,X||Te[U]),fe.type=U,fe.texture=X)}function B(){const U=j[P];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function Ze(){try{i.texSubImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function xe(){try{i.texSubImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function Ke(){try{i.texStorage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function C(){try{i.texStorage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){Et("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){Et("WebGLState:",U)}}function _e(U){return f[U]!==void 0?f[U]:i.getParameter(U)}function oe(U,X){f[U]!==X&&(i.pixelStorei(U,X),f[U]=X)}function ye(U){ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function Ce(U){ge.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function J(U,X){let $=c.get(X);$===void 0&&($=new WeakMap,c.set(X,$));let fe=$.get(U);fe===void 0&&(fe=i.getUniformBlockIndex(X,U.name),i.uniformBlockBinding(X,fe,fe),$.set(U,fe))}function se(U,X,$){const ce=c.get(X).get(U);l[ce]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,$),l[ce]=$)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},P=null,j={},d={},l={},h=new WeakMap,m=[],_=null,p=!1,g=null,x=null,M=null,S=null,E=null,w=null,v=null,y=new rt(0,0,0),R=0,b=!1,I=null,N=null,z=null,L=null,F=null,ee.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Ie,bindFramebuffer:We,drawBuffers:Re,useProgram:Ve,setBlending:pe,setMaterial:he,setFlipSided:k,setCullFace:Me,setLineWidth:qe,setPolygonOffset:Ue,setScissorTest:ze,activeTexture:$e,bindTexture:Qe,unbindTexture:B,compressedTexImage2D:it,compressedTexImage3D:je,texImage2D:T,texImage3D:K,pixelStorei:oe,getParameter:_e,updateUBOMapping:J,uniformBlockBinding:se,texStorage2D:Ke,texStorage3D:C,texSubImage2D:Ze,texSubImage3D:xe,compressedTexSubImage2D:ot,compressedTexSubImage3D:ke,scissor:ye,viewport:Ce,reset:Ee}}function O2(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f=new Set;let d;const h=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return p?new OffscreenCanvas(C,T):gl("canvas")}function x(C,T,K){let _e=1;const oe=Ke(C);if((oe.width>K||oe.height>K)&&(_e=K/Math.max(oe.width,oe.height)),_e<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ye=Math.floor(_e*oe.width),Ce=Math.floor(_e*oe.height);d===void 0&&(d=g(ye,Ce));const J=T?g(ye,Ce):d;return J.width=ye,J.height=Ce,J.getContext("2d").drawImage(C,0,0,ye,Ce),st("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ye+"x"+Ce+")."),J}else return"data"in C&&st("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function M(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,T,K,_e,oe,ye=!1){if(C!==null){if(i[C]!==void 0)return i[C];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ce;_e&&(Ce=e.get("EXT_texture_norm16"),Ce||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(K===i.FLOAT&&(J=i.R32F),K===i.HALF_FLOAT&&(J=i.R16F),K===i.UNSIGNED_BYTE&&(J=i.R8),K===i.UNSIGNED_SHORT&&Ce&&(J=Ce.R16_EXT),K===i.SHORT&&Ce&&(J=Ce.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.R8UI),K===i.UNSIGNED_SHORT&&(J=i.R16UI),K===i.UNSIGNED_INT&&(J=i.R32UI),K===i.BYTE&&(J=i.R8I),K===i.SHORT&&(J=i.R16I),K===i.INT&&(J=i.R32I)),T===i.RG&&(K===i.FLOAT&&(J=i.RG32F),K===i.HALF_FLOAT&&(J=i.RG16F),K===i.UNSIGNED_BYTE&&(J=i.RG8),K===i.UNSIGNED_SHORT&&Ce&&(J=Ce.RG16_EXT),K===i.SHORT&&Ce&&(J=Ce.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RG8UI),K===i.UNSIGNED_SHORT&&(J=i.RG16UI),K===i.UNSIGNED_INT&&(J=i.RG32UI),K===i.BYTE&&(J=i.RG8I),K===i.SHORT&&(J=i.RG16I),K===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RGB8UI),K===i.UNSIGNED_SHORT&&(J=i.RGB16UI),K===i.UNSIGNED_INT&&(J=i.RGB32UI),K===i.BYTE&&(J=i.RGB8I),K===i.SHORT&&(J=i.RGB16I),K===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),K===i.UNSIGNED_INT&&(J=i.RGBA32UI),K===i.BYTE&&(J=i.RGBA8I),K===i.SHORT&&(J=i.RGBA16I),K===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Ce&&(J=Ce.RGB16_EXT),K===i.SHORT&&Ce&&(J=Ce.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){const se=ye?gu:xt.getTransfer(oe);K===i.FLOAT&&(J=i.RGBA32F),K===i.HALF_FLOAT&&(J=i.RGBA16F),K===i.UNSIGNED_BYTE&&(J=se===Rt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ce&&(J=Ce.RGBA16_EXT),K===i.SHORT&&Ce&&(J=Ce.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(C,T){let K;return C?T===null||T===cr||T===$o?K=i.DEPTH24_STENCIL8:T===ki?K=i.DEPTH32F_STENCIL8:T===pl&&(K=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cr||T===$o?K=i.DEPTH_COMPONENT24:T===ki?K=i.DEPTH_COMPONENT32F:T===pl&&(K=i.DEPTH_COMPONENT16),K}function y(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Tn&&C.minFilter!==ii?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);n.get(C).__ref=T,m.add(T),_.register(C,T,T)}function b(C){const T=n.get(C).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function I(C){z(C.target)}function N(C){L(C.target)}function z(C){C.removeEventListener("dispose",I),b(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",N),b(C),Z(C)}function F(){for(const C of m){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):z(T))}m.clear(),f.clear()}function Y(C){const T=n.get(C);if(T.__webglInit===void 0)return;const K=C.source,_e=h.get(K);if(_e){const oe=_e[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&O(C),Object.keys(_e).length===0&&h.delete(K)}n.remove(C)}function O(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const K=C.source,_e=h.get(K);delete _e[T.__cacheKey],o.memory.textures--}function Z(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&z(K),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ye=0;ye<T.__webglFramebuffer[oe].length;ye++)i.deleteFramebuffer(T.__webglFramebuffer[oe][ye]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const _e=C.textures;for(let oe=0,ye=_e.length;oe<ye;oe++){const Ce=n.get(_e[oe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(_e[oe])}n.remove(C)}let q=0;function P(){q=0}function j(){return q}function ue(C){q=C}function De(){const C=q;return C>=r.maxTextures&&st("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,C}function ee(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ge(C,T){const K=n.get(C);if(C.isVideoTexture&&ot(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const _e=C.image;if(_e===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{he(K,C,T);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function Ae(C,T){const K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){he(K,C,T);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function Te(C,T){const K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){he(K,C,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function ve(C,T){const K=n.get(C);if(C.version>0&&K.__version!==C.version){k(K,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}const Ie={[dl]:i.REPEAT,[Er]:i.CLAMP_TO_EDGE,[Wh]:i.MIRRORED_REPEAT},We={[Tn]:i.NEAREST,[y1]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[ii]:i.LINEAR,[mf]:i.LINEAR_MIPMAP_NEAREST,[$r]:i.LINEAR_MIPMAP_LINEAR},Re={[b1]:i.NEVER,[Wx]:i.ALWAYS,[T1]:i.LESS,[Gx]:i.LEQUAL,[A1]:i.EQUAL,[Vx]:i.GEQUAL,[R1]:i.GREATER,[C1]:i.NOTEQUAL};function Ve(C,T){if(T.type===ki&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===ii||T.magFilter===mf||T.magFilter===Ql||T.magFilter===$r||T.minFilter===ii||T.minFilter===mf||T.minFilter===Ql||T.minFilter===$r)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ie[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ie[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ie[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,We[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,We[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Tn||T.minFilter!==Ql&&T.minFilter!==$r||T.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Oe(C,T){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));const _e=T.source;let oe=h.get(_e);oe===void 0&&(oe={},h.set(_e,oe));const ye=ee(T);if(ye!==C.__cacheKey){oe[ye]===void 0&&(oe[ye]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),oe[ye].usedTimes++;const Ce=oe[C.__cacheKey];Ce!==void 0&&(oe[C.__cacheKey].usedTimes--,Ce.usedTimes===0&&O(T)),C.__cacheKey=ye,C.__webglTexture=oe[ye].texture}return K}function te(C,T,K){return Math.floor(Math.floor(C/K)/T)}function pe(C,T,K,_e){const ye=C.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,_e,T.data);else{ye.sort((U,X)=>U.start-X.start);let Ce=0;for(let U=1;U<ye.length;U++){const X=ye[Ce],$=ye[U],fe=X.start+X.count,ce=te($.start,T.width,4),me=te(X.start,T.width,4);$.start<=fe+1&&ce===me&&te($.start+$.count-1,T.width,4)===ce?X.count=Math.max(X.count,$.start+$.count-X.start):(++Ce,ye[Ce]=$)}ye.length=Ce+1;const J=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,X=ye.length;U<X;U++){const $=ye[U],fe=Math.floor($.start/4),ce=Math.ceil($.count/4),me=fe%T.width,de=Math.floor(fe/T.width),Se=ce,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,me,de,Se,re,K,_e,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function he(C,T,K){let _e=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_e=i.TEXTURE_3D);const oe=Oe(C,T),ye=T.source;t.bindTexture(_e,C.__webglTexture,i.TEXTURE0+K);const Ce=n.get(ye);if(ye.version!==Ce.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const re=xt.getPrimaries(xt.workingColorSpace),V=T.colorSpace===Gr?null:xt.getPrimaries(T.colorSpace),ae=T.colorSpace===Gr||re===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=x(T.image,!1,r.maxTextureSize);se=ke(T,se);const Ee=s.convert(T.format,T.colorSpace),U=s.convert(T.type);let X=w(T.internalFormat,Ee,U,T.normalized,T.colorSpace,T.isVideoTexture);Ve(_e,T);let $;const fe=T.mipmaps,ce=T.isVideoTexture!==!0,me=Ce.__version===void 0||oe===!0,de=ye.dataReady,Se=y(T,se);if(T.isDepthTexture)X=v(T.format===Kr,T.type),me&&(ce?t.texStorage2D(i.TEXTURE_2D,1,X,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,Ee,U,null));else if(T.isDataTexture)if(fe.length>0){ce&&me&&t.texStorage2D(i.TEXTURE_2D,Se,X,fe[0].width,fe[0].height);for(let re=0,V=fe.length;re<V;re++)$=fe[re],ce?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,Ee,U,$.data):t.texImage2D(i.TEXTURE_2D,re,X,$.width,$.height,0,Ee,U,$.data);T.generateMipmaps=!1}else ce?(me&&t.texStorage2D(i.TEXTURE_2D,Se,X,se.width,se.height),de&&pe(T,se,Ee,U)):t.texImage2D(i.TEXTURE_2D,0,X,se.width,se.height,0,Ee,U,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,X,fe[0].width,fe[0].height,se.depth);for(let re=0,V=fe.length;re<V;re++)if($=fe[re],T.format!==nr)if(Ee!==null)if(ce){if(de)if(T.layerUpdates.size>0){const ae=ng($.width,$.height,T.format,T.type);for(const Q of T.layerUpdates){const Pe=$.data.subarray(Q*ae/$.data.BYTES_PER_ELEMENT,(Q+1)*ae/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Q,$.width,$.height,1,Ee,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,se.depth,Ee,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,X,$.width,$.height,se.depth,0,$.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,$.width,$.height,se.depth,Ee,U,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,X,$.width,$.height,se.depth,0,Ee,U,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ce&&me&&t.texStorage2D(i.TEXTURE_2D,Se,X,fe[0].width,fe[0].height);for(let re=0,V=fe.length;re<V;re++)$=fe[re],T.format!==nr?Ee!==null?ce?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,Ee,$.data):t.compressedTexImage2D(i.TEXTURE_2D,re,X,$.width,$.height,0,$.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,$.width,$.height,Ee,U,$.data):t.texImage2D(i.TEXTURE_2D,re,X,$.width,$.height,0,Ee,U,$.data)}else if(T.isDataArrayTexture)if(ce){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,X,se.width,se.height,se.depth),de)if(T.layerUpdates.size>0){const re=ng(se.width,se.height,T.format,T.type);for(const V of T.layerUpdates){const ae=se.data.subarray(V*re/se.data.BYTES_PER_ELEMENT,(V+1)*re/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,se.width,se.height,1,Ee,U,ae)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,se.width,se.height,se.depth,0,Ee,U,se.data);else if(T.isData3DTexture)ce?(me&&t.texStorage3D(i.TEXTURE_3D,Se,X,se.width,se.height,se.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,X,se.width,se.height,se.depth,0,Ee,U,se.data);else if(T.isFramebufferTexture){if(me)if(ce)t.texStorage2D(i.TEXTURE_2D,Se,X,se.width,se.height);else{let re=se.width,V=se.height;for(let ae=0;ae<Se;ae++)t.texImage2D(i.TEXTURE_2D,ae,X,re,V,0,Ee,U,null),re>>=1,V>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),se.parentNode!==re){re.appendChild(se),f.add(T),re.onpaint=V=>{const ae=V.changedElements;for(const Q of f)ae.includes(Q.image)&&(Q.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{const ae=i.RGBA,Q=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Q,Pe,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&me){const re=Ke(fe[0]);t.texStorage2D(i.TEXTURE_2D,Se,X,re.width,re.height)}for(let re=0,V=fe.length;re<V;re++)$=fe[re],ce?de&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ee,U,$):t.texImage2D(i.TEXTURE_2D,re,X,Ee,U,$);T.generateMipmaps=!1}else if(ce){if(me){const re=Ke(se);t.texStorage2D(i.TEXTURE_2D,Se,X,re.width,re.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,U,se)}else t.texImage2D(i.TEXTURE_2D,0,X,Ee,U,se);M(T)&&T.mipmapsAutoUpdate===!0&&S(_e),Ce.__version=ye.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function k(C,T,K){if(T.image.length!==6)return;const _e=Oe(C,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+K);const ye=n.get(oe);if(oe.version!==ye.__version||_e===!0){t.activeTexture(i.TEXTURE0+K);const Ce=xt.getPrimaries(xt.workingColorSpace),J=T.colorSpace===Gr?null:xt.getPrimaries(T.colorSpace),se=T.colorSpace===Gr||Ce===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,X=[];for(let Q=0;Q<6;Q++)!Ee&&!U?X[Q]=x(T.image[Q],!0,r.maxCubemapSize):X[Q]=U?T.image[Q].image:T.image[Q],X[Q]=ke(T,X[Q]);const $=X[0],fe=s.convert(T.format,T.colorSpace),ce=s.convert(T.type);let me=w(T.internalFormat,fe,ce,T.normalized,T.colorSpace);const de=T.isVideoTexture!==!0,Se=ye.__version===void 0||_e===!0,re=oe.dataReady;let V=y(T,$);Ve(i.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(me=v(T.format===Kr,T.type),Se)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let Q=0;Q<6;Q++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,me,$.width,$.height,0,fe,ce,null)}else if(Ee){de&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,V,me,$.width,$.height);for(let Q=0;Q<6;Q++){ae=X[Q].mipmaps;for(let Pe=0;Pe<ae.length;Pe++){const nt=ae[Pe];T.format!==nr?fe!==null?de?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,nt.width,nt.height,fe,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,me,nt.width,nt.height,0,nt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,0,0,nt.width,nt.height,fe,ce,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe,me,nt.width,nt.height,0,fe,ce,nt.data)}}}else{if(ae=T.mipmaps,de&&Se){ae.length>0&&V++;const Q=Ke(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,V,me,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(U){de?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,X[Q].width,X[Q].height,fe,ce,X[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,me,X[Q].width,X[Q].height,0,fe,ce,X[Q].data);for(let Pe=0;Pe<ae.length;Pe++){const et=ae[Pe].image[Q].image;de?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,et.width,et.height,fe,ce,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,me,et.width,et.height,0,fe,ce,et.data)}}else{de?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,fe,ce,X[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,me,fe,ce,X[Q]);for(let Pe=0;Pe<ae.length;Pe++){const nt=ae[Pe];de?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,0,0,fe,ce,nt.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pe+1,me,fe,ce,nt.image[Q])}}}M(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ye.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Me(C,T,K,_e,oe,ye){const Ce=s.convert(K.format,K.colorSpace),J=s.convert(K.type),se=w(K.internalFormat,Ce,J,K.normalized,K.colorSpace),Ee=n.get(T),U=n.get(K);if(U.__renderTarget=T,!Ee.__hasExternalTextures){const X=Math.max(1,T.width>>ye),$=Math.max(1,T.height>>ye);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ye,se,X,$,T.depth,0,Ce,J,null):t.texImage2D(oe,ye,se,X,$,0,Ce,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,oe,U.__webglTexture,0,Ze(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,oe,U.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(C,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const _e=T.depthTexture,oe=_e&&_e.isDepthTexture?_e.type:null,ye=v(T.stencilBuffer,oe),Ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),ye,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),ye,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,C)}else{const _e=T.textures;for(let oe=0;oe<_e.length;oe++){const ye=_e[oe],Ce=s.convert(ye.format,ye.colorSpace),J=s.convert(ye.type),se=w(ye.internalFormat,Ce,J,ye.normalized,ye.colorSpace);xe(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(T),se,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(C,T,K){const _e=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(T.depthTexture);oe.__renderTarget=T;const ye=_e?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),_e?ve(T.depthTexture,0):ge(T.depthTexture,0);const Ce=oe.__webglTexture,J=Ze(T),se=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ee=T.depthTexture.format===Kr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===as)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,Ce,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,Ce,0);else if(T.depthTexture.format===Kr)xe(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,Ce,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(C){const T=n.get(C),K=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const _e=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_e){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_e.removeEventListener("dispose",oe)};_e.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=_e}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let _e=0;_e<6;_e++)Ue(T.__webglFramebuffer[_e],C,_e);else C.texture.mipmaps.length>0?Ue(T.__webglFramebuffer[0],C,0):Ue(T.__webglFramebuffer,C,0);else if(K){T.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[_e]),T.__webglDepthbuffer[_e]===void 0)T.__webglDepthbuffer[_e]=i.createRenderbuffer(),qe(T.__webglDepthbuffer[_e],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),qe(T.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(C,T,K){const _e=n.get(C);T!==void 0&&Me(_e.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ze(C)}function Qe(C){const T=C.texture,K=n.get(C),_e=n.get(T);C.addEventListener("dispose",N),R(C);const oe=C.textures,ye=C.isWebGLCubeRenderTarget===!0,Ce=oe.length>1;if(Ce||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=T.version,o.memory.textures++),ye){K.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){K.__webglFramebuffer[J]=[];for(let se=0;se<T.mipmaps.length;se++)K.__webglFramebuffer[J][se]=i.createFramebuffer()}else K.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)K.__webglFramebuffer[J]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let J=0,se=oe.length;J<se;J++){const Ee=n.get(oe[J]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&xe(C)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let J=0;J<oe.length;J++){const se=oe[J];K.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[J]);const Ee=s.convert(se.format,se.colorSpace),U=s.convert(se.type),X=w(se.internalFormat,Ee,U,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),$=Ze(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,X,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,K.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(K.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Me(K.__webglFramebuffer[J][se],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,se);else Me(K.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let J=0,se=oe.length;J<se;J++){const Ee=oe[J],U=n.get(Ee);let X=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(X=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,U.__webglTexture),Ve(X,Ee),Me(K.__webglFramebuffer,C,Ee,i.COLOR_ATTACHMENT0+J,X,0),M(Ee)&&S(X)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,_e.__webglTexture),Ve(J,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Me(K.__webglFramebuffer[se],C,T,i.COLOR_ATTACHMENT0,J,se);else Me(K.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,J,0);M(T)?S(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ze(C)}function B(C){const T=C.textures;for(let K=0,_e=T.length;K<_e;K++){const oe=T[K];if(M(oe)&&oe.mipmapsAutoUpdate===!0){const ye=E(C),Ce=n.get(oe).__webglTexture;t.bindTexture(ye,Ce),S(ye),t.unbindTexture()}}}const it=[];function je(C){if(C.samples>0){if(xe(C)===!1){const T=C.textures,K=C.width,_e=C.height;let oe=i.COLOR_BUFFER_BIT;const ye=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(C),J=T.length>1;if(J)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const U=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,_e,0,0,K,_e,oe,i.NEAREST),l===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+Ee),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&it.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const U=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ze(C){return Math.min(r.maxSamples,C.samples)}function xe(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ke(C,T){const K=C.colorSpace,_e=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==mu&&K!==Gr&&(xt.getTransfer(K)===Rt?(_e!==nr||oe!==vi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",K)),T}function Ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=P,this.getTextureUnits=j,this.setTextureUnits=ue,this.setTexture2D=ge,this.setTexture2DArray=Ae,this.setTexture3D=Te,this.setTextureCube=ve,this.rebindTextures=$e,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=xe,this.dispose=F}function U2(i,e){function t(n,r=Gr){let s;const o=xt.getTransfer(r);if(n===vi)return i.UNSIGNED_BYTE;if(n===Rp)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cp)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zx)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ux)return i.BYTE;if(n===Fx)return i.SHORT;if(n===pl)return i.UNSIGNED_SHORT;if(n===Ap)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===ur)return i.HALF_FLOAT;if(n===kx)return i.ALPHA;if(n===Hx)return i.RGB;if(n===nr)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===Kr)return i.DEPTH_STENCIL;if(n===Pp)return i.RED;if(n===Lp)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Dp)return i.RG_INTEGER;if(n===Ip)return i.RGBA_INTEGER;if(n===kc||n===Hc||n===Gc||n===Vc)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xh||n===qh||n===Yh||n===$h)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$h)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kh||n===Jh||n===Zh||n===Qh||n===jh||n===hu||n===ed)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kh||n===Jh)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Zh)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qh)return s.COMPRESSED_R11_EAC;if(n===jh)return s.COMPRESSED_SIGNED_R11_EAC;if(n===hu)return s.COMPRESSED_RG11_EAC;if(n===ed)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===td||n===nd||n===id||n===rd||n===sd||n===od||n===ad||n===ld||n===cd||n===ud||n===fd||n===hd||n===dd||n===pd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===td)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===id)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===od)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ad)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ld)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ud)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pd)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===md||n===gd||n===_d)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===md)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_d)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vd||n===xd||n===du||n===Sd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===vd)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const F2=`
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

}`;class z2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new eS(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new qs({vertexShader:F2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k2 extends Js{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,m=null;const _=typeof XRWebGLBinding<"u",p=new z2,g={},x=t.getContextAttributes();let M=null,S=null;const E=[],w=[],v=new Ne;let y=null,R=null;const b=new Jn;b.viewport=new Yt;const I=new Jn;I.viewport=new Yt;const N=[b,I],z=new QT;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ge=E[ee];return ge===void 0&&(ge=new wf,E[ee]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ee){let ge=E[ee];return ge===void 0&&(ge=new wf,E[ee]=ge),ge.getGripSpace()},this.getHand=function(ee){let ge=E[ee];return ge===void 0&&(ge=new wf,E[ee]=ge),ge.getHandSpace()};function Y(ee){const ge=w.indexOf(ee.inputSource);if(ge===-1)return;const Ae=E[ge];Ae!==void 0&&(Ae.update(ee.inputSource,ee.frame,c||o),Ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",Z);for(let ee=0;ee<E.length;ee++){const ge=w[ee];ge!==null&&(w[ee]=null,E[ee].disconnect(ge))}L=null,F=null,p.reset();for(const ee in g)delete g[ee];if(e.setRenderTarget(M),h=null,d=null,f=null,r=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),R!==null){const ee=R.camera;ee.fov=R.fov,ee.zoom=R.zoom,ee.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",O),r.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Te=null,ve=null;x.depth&&(ve=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=x.stencil?Kr:as,Te=x.stencil?$o:cr);const Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new sr(d.textureWidth,d.textureHeight,{format:nr,type:vi,depthTexture:new Ko(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Ae),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new sr(h.framebufferWidth,h.framebufferHeight,{format:nr,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),De.setContext(r),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(ee){for(let ge=0;ge<ee.removed.length;ge++){const Ae=ee.removed[ge],Te=w.indexOf(Ae);Te>=0&&(w[Te]=null,E[Te].disconnect(Ae))}for(let ge=0;ge<ee.added.length;ge++){const Ae=ee.added[ge];let Te=w.indexOf(Ae);if(Te===-1){for(let Ie=0;Ie<E.length;Ie++)if(Ie>=w.length){w.push(Ae),Te=Ie;break}else if(w[Ie]===null){w[Ie]=Ae,Te=Ie;break}if(Te===-1)break}const ve=E[Te];ve&&ve.connect(Ae)}}function q(ee,ge){ge===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ge.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ge=ee.near,Ae=ee.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),z.near=I.near=b.near=ge,z.far=I.far=b.far=Ae,(L!==z.near||F!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,F=z.far),z.layers.mask=ee.layers.mask|6,b.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;const Te=ee.parent,ve=z.cameras;q(z,Te);for(let Ie=0;Ie<ve.length;Ie++)q(ve[Ie],Te);z.projectionMatrix.copy(b.projectionMatrix),z.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&ee.isPerspectiveCamera&&(R={camera:ee,fov:ee.fov,zoom:ee.zoom}),P(ee,z,Te)};function P(ee,ge,Ae){Ae===null?ee.matrix.copy(ge.matrixWorld):(ee.matrix.copy(Ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ge.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yd*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(ee){return g[ee]};let j=null;function ue(ee,ge){if(u=ge.getViewerPose(c||o),m=ge,u!==null){const Ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Te=!1;Ae.length!==z.cameras.length&&(z.cameras.length=0,Te=!0);for(let Re=0;Re<Ae.length;Re++){const Ve=Ae[Re];let Oe=null;if(h!==null)Oe=h.getViewport(Ve);else{const pe=f.getViewSubImage(d,Ve);Oe=pe.viewport,Re===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let te=N[Re];te===void 0&&(te=new Jn,te.layers.enable(Re),te.viewport=new Yt,N[Re]=te),te.matrix.fromArray(Ve.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Ve.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),Re===0&&(z.matrix.copy(te.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Te===!0&&z.cameras.push(te)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();const Re=f.getDepthInformation(Ae[0]);Re&&Re.isValid&&Re.texture&&p.init(Re,r.renderState)}if(ve&&ve.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let Re=0;Re<Ae.length;Re++){const Ve=Ae[Re].camera;if(Ve){let Oe=g[Ve];Oe||(Oe=new eS,g[Ve]=Oe);const te=f.getCameraImage(Ve);Oe.sourceTexture=te}}}}for(let Ae=0;Ae<E.length;Ae++){const Te=w[Ae],ve=E[Ae];Te!==null&&ve!==void 0&&ve.update(Te,ge,c||o)}j&&j(ee,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}const De=new mS;De.setAnimationLoop(ue),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}}const H2=new Ct,bS=new lt;bS.set(-1,0,0,0,1,0,0,0,1);function G2(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,uS(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,x,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),f(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&h(p,g,S)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===jn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===jn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),M=x.envMap,S=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bS),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function h(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function V2(i,e,t,n){let r={},s={};function o(x,M){const S=M.program;n.uniformBlockBinding(x,S,r[x.id])}function a(x,M){let S=r[x.id];S===void 0&&(m(x),S=l(x),r[x.id]=S,x.addEventListener("dispose",p));const E=M.program;n.updateUBOMapping(x,E);const w=e.render.frame;s[x.id]!==w&&(c(x),s[x.id]=w)}function l(x){const M=i.createBuffer(),S=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){const M=r[x.id],S=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,v=S.length;w<v;w++){const y=S[w];if(Array.isArray(y))for(let R=0,b=y.length;R<b;R++)u(y[R],w,R,E);else u(y,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,M,S,E){if(d(x,M,S,E)===!0){const w=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){const b=v[R],I=_(b,!0);f(b,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function f(x,M,S){typeof x=="number"||typeof x=="boolean"?M[S]=x:x.isMatrix3?(M[S]=x.elements[0],M[S+1]=x.elements[1],M[S+2]=x.elements[2],M[S+3]=0,M[S+4]=x.elements[3],M[S+5]=x.elements[4],M[S+6]=x.elements[5],M[S+7]=0,M[S+8]=x.elements[6],M[S+9]=x.elements[7],M[S+10]=x.elements[8],M[S+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-S),S):x.toArray(M,S)}function d(x,M,S,E){const w=x.value,v=M+"_"+S;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);const y=E[v];let R=!1;for(let b=0;b<w.length;b++)h(w[b],y,b)===!0&&(R=!0);return R}return h(w,E,v)}function h(x,M,S){if(M[S]===void 0)return typeof x=="number"||typeof x=="boolean"?M[S]=x:ArrayBuffer.isView(x)?M[S]=x.slice():M[S]=x.clone(),!0;{const E=M[S];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return M[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){const M=x.uniforms;let S=0;const E=16;for(let v=0,y=M.length;v<y;v++){const R=Array.isArray(M[v])?M[v]:[M[v]];for(let b=0,I=R.length;b<I;b++){const N=R[b],z=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(M[v])||Array.isArray(N.value);let F=S;for(let O=0,Z=z.length;O<Z;O++){const q=z[O],P=_(q,L),j=S%E,ue=j%P.boundary,De=j+ue;S+=ue,De!==0&&E-De<P.storage&&(S+=E-De),O===0&&(F=S),S+=P.storage}const Y=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new Y((S-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}const w=S%E;return w>0&&(S+=E-w),x.__size=S,x.__cache={},this}function _(x,M){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):st("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){const M=x.target;M.removeEventListener("dispose",p),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function g(){for(const x in r)i.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:g}}const W2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $i=null;function X2(){return $i===null&&($i=new Jx(W2,16,16,Ws,ur),$i.name="DFG_LUT",$i.minFilter=ii,$i.magFilter=ii,$i.wrapS=Er,$i.wrapT=Er,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}class Gu{constructor(e={}){const{canvas:t=D1(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=vi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=h,p=new Set([Ip,Dp,Lp]),g=new Set([vi,cr,pl,$o,Rp,Cp]),x=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const v=[],y=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let I=!1,N=null,z=null,L=null,F=null;this._outputColorSpace=ln;let Y=0,O=0,Z=null,q=-1,P=null;const j=new Yt,ue=new Yt;let De=null;const ee=new rt(0);let ge=0,Ae=t.width,Te=t.height,ve=1,Ie=null,We=null;const Re=new Yt(0,0,Ae,Te),Ve=new Yt(0,0,Ae,Te);let Oe=!1;const te=new _l,pe=new zp;let he=!1,k=!1;const Me=new Ct,qe=new W,Ue=new Yt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function Qe(){return Z===null?ve:1}let B=n;function it(A,G){return t.getContext(A,G)}let je,Ze,xe,ot,ke,Ke,C,T,K,_e,oe,ye,Ce,J,se,Ee,U,X,$,fe,ce,me,de;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bp}`),t.addEventListener("webglcontextlost",V,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Q,!1),B===null){const G="webgl2";if(B=it(G,A),B===null)throw it(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(A){throw t.removeEventListener("webglcontextlost",V,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),Et("WebGLRenderer: "+A.message),A}function Se(){je=new KC(B),je.init(),ce=new U2(B,je),Ze=new BC(B,je,e,ce),xe=new N2(B,je),Ze.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),z=B.createFramebuffer(),L=B.createFramebuffer(),F=B.createFramebuffer(),ot=new QC(B),ke=new S2,Ke=new O2(B,je,xe,ke,Ze,ce,ot),C=new $C(b),T=new eA(B),me=new UC(B,T),K=new JC(B,T,ot,me),_e=new eP(B,K,T,me,ot),X=new jC(B,Ze,Ke),se=new zC(ke),oe=new x2(b,C,je,Ze,me,se),ye=new G2(b,ke),Ce=new M2,J=new R2(je),U=new OC(b,C,xe,_e,m,l),Ee=new I2(b,_e,Ze),de=new V2(B,ot,Ze,xe),$=new FC(B,je,ot),fe=new ZC(B,je,ot),ot.programs=oe.programs,b.capabilities=Ze,b.extensions=je,b.properties=ke,b.renderLists=Ce,b.shadowMap=Ee,b.state=xe,b.info=ot}_!==vi&&(R=new nP(_,t.width,t.height,a,r,s));const re=new k2(b,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Ae,Te,!1))},this.getSize=function(A){return A.set(Ae,Te)},this.setSize=function(A,G,ne=!0){if(re.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=A,Te=G,t.width=Math.floor(A*ve),t.height=Math.floor(G*ve),ne===!0&&(t.style.width=A+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,G)},this.getDrawingBufferSize=function(A){return A.set(Ae*ve,Te*ve).floor()},this.setDrawingBufferSize=function(A,G,ne){Ae=A,Te=G,ve=ne,t.width=Math.floor(A*ne),t.height=Math.floor(G*ne),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(_===vi){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,G,ne,D){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,G,ne,D),xe.viewport(j.copy(Re).multiplyScalar(Qe()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,G,ne,D){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,G,ne,D),xe.scissor(ue.copy(Ve).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(A){xe.setScissorTest(Oe=A)},this.setOpaqueSort=function(A){Ie=A},this.setTransparentSort=function(A){We=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,ne=!0){let D=0;if(A){let H=!1;if(Z!==null){const ie=Z.texture.format;H=p.has(ie)}if(H){const ie=Z.texture.type,be=g.has(ie),we=U.getClearColor(),Le=U.getClearAlpha(),Ge=we.r,Je=we.g,tt=we.b;be?(x[0]=Ge,x[1]=Je,x[2]=tt,x[3]=Le,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=Ge,M[1]=Je,M[2]=tt,M[3]=Le,B.clearBufferiv(B.COLOR,0,M))}else D|=B.COLOR_BUFFER_BIT}G&&(D|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(D|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&B.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",V,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),U.dispose(),Ce.dispose(),J.dispose(),Ke.dispose(),ke.dispose(),C.dispose(),_e.dispose(),K.dispose(),me.dispose(),de.dispose(),oe.dispose(),re.dispose(),re.removeEventListener("sessionstart",yt),re.removeEventListener("sessionend",ht),Dt.stop()};function V(A){A.preventDefault(),x0("WebGLRenderer: Context Lost."),I=!0}function ae(){x0("WebGLRenderer: Context Restored."),I=!1;const A=ot.autoReset,G=Ee.enabled,ne=Ee.autoUpdate,D=Ee.needsUpdate,H=Ee.type;Se(),ot.autoReset=A,Ee.enabled=G,Ee.autoUpdate=ne,Ee.needsUpdate=D,Ee.type=H}function Q(A){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){const G=A.target;G.removeEventListener("dispose",Pe),nt(G)}function nt(A){et(A),ke.remove(A)}function et(A){const G=ke.get(A).programs;G!==void 0&&(G.forEach(function(ne){oe.releaseProgram(ne)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,G,ne,D,H,ie){G===null&&(G=ze);const be=H.isMesh&&H.matrixWorld.determinantAffine()<0,we=Ln(A,G,ne,D,H);xe.setMaterial(D,be);let Le=ne.index,Ge=1;if(D.wireframe===!0){if(Le=K.getWireframeAttribute(ne),Le===void 0)return;Ge=2}const Je=ne.drawRange,tt=ne.attributes.position;let Fe=Je.start*Ge,at=(Je.start+Je.count)*Ge;ie!==null&&(Fe=Math.max(Fe,ie.start*Ge),at=Math.min(at,(ie.start+ie.count)*Ge)),Le!==null?(Fe=Math.max(Fe,0),at=Math.min(at,Le.count)):tt!=null&&(Fe=Math.max(Fe,0),at=Math.min(at,tt.count));const It=at-Fe;if(It<0||It===1/0)return;me.setup(H,D,we,ne,Le);let Nt,Pt=$;if(Le!==null&&(Nt=T.get(Le),Pt=fe,Pt.setIndex(Nt)),H.isMesh)D.wireframe===!0?(xe.setLineWidth(D.wireframeLinewidth*Qe()),Pt.setMode(B.LINES)):Pt.setMode(B.TRIANGLES);else if(H.isLine){let Dn=D.linewidth;Dn===void 0&&(Dn=1),xe.setLineWidth(Dn*Qe()),H.isLineSegments?Pt.setMode(B.LINES):H.isLineLoop?Pt.setMode(B.LINE_LOOP):Pt.setMode(B.LINE_STRIP)}else H.isPoints?Pt.setMode(B.POINTS):H.isSprite&&Pt.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Dn=H._multiDrawStarts,Ye=H._multiDrawCounts,Vn=H._multiDrawCount,wt=Le?T.get(Le).bytesPerElement:1,us=ke.get(D).currentProgram.getUniforms();for(let In=0;In<Vn;In++)us.setValue(B,"_gl_DrawID",In),Pt.render(Dn[In]/wt,Ye[In])}else if(H.isInstancedMesh)Pt.renderInstances(Fe,It,H.count);else if(ne.isInstancedBufferGeometry){const Dn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ye=Math.min(ne.instanceCount,Dn);Pt.renderInstances(Fe,It,Ye)}else Pt.render(Fe,It)};function vt(A,G,ne,D){N!==null&&A.isNodeMaterial&&N.setObject(D,A),he===!0&&se.setState(A,ne,!1),A.transparent===!0&&A.side===_i&&A.forceSinglePass===!1?(A.side=jn,A.needsUpdate=!0,Pn(A,G,D),A.side=Vs,A.needsUpdate=!0,Pn(A,G,D),A.side=_i):Pn(A,G,D)}this.compile=function(A,G,ne=null){ne===null&&(ne=A),N!==null&&N.renderStart(A,G,ne),w=J.get(ne),w.init(G),y.push(w),ne.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),A!==ne&&A.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),k=this.localClippingEnabled,he=se.init(this.clippingPlanes,k),he===!0&&se.setGlobalState(this.clippingPlanes,G),N!==null&&Ee.render(w.state.shadowsArray,ne,G);const D=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ie=H.material;if(ie)if(Array.isArray(ie))for(let be=0;be<ie.length;be++){const we=ie[be];vt(we,ne,G,H),D.add(we)}else vt(ie,ne,G,H),D.add(ie)}),w=y.pop(),N!==null&&N.renderEnd(),D},this.compileAsync=function(A,G,ne=null){const D=this.compile(A,G,ne);return new Promise(H=>{function ie(){if(D.forEach(function(be){const Le=ke.get(be).currentProgram;(Le===void 0||Le.isReady())&&D.delete(be)}),D.size===0){H(A);return}setTimeout(ie,10)}je.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Ut=null;function Tt(A){Ut&&Ut(A)}function yt(){Dt.stop()}function ht(){Dt.start()}const Dt=new mS;Dt.setAnimationLoop(Tt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(A){Ut=A,re.setAnimationLoop(A),A===null?Dt.stop():Dt.start()},re.addEventListener("sessionstart",yt),re.addEventListener("sessionend",ht),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,G);const ne=re.enabled===!0&&re.isPresenting===!0,D=R!==null&&(Z===null||ne)&&R.begin(b,Z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(G),G=re.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,G,Z),w=J.get(A,y.length),w.init(G),w.state.textureUnits=Ke.getTextureUnits(),y.push(w),Me.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pe.setFromArrayCamera(G):te.setFromProjectionMatrix(Me,Hi,G.reversedDepth),k=this.localClippingEnabled,he=se.init(this.clippingPlanes,k),E=Ce.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){const be=b.xr.getDepthSensingMesh();be!==null&&_t(be,G,-1/0,b.sortObjects)}_t(A,G,0,b.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),b.sortObjects===!0&&E.sort(Ie,We),$e=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,$e&&U.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),he===!0&&se.beginShadows();const H=w.state.shadowsArray;if(Ee.render(H,A,G),he===!0&&se.endShadows(),(D&&R.hasRenderPass())===!1){const be=E.opaque,we=E.transmissive;if(w.setupLights(),G.isArrayCamera){const Le=G.cameras;if(we.length>0)for(let Ge=0,Je=Le.length;Ge<Je;Ge++){const tt=Le[Ge];Cn(be,we,A,tt)}$e&&U.render(A);for(let Ge=0,Je=Le.length;Ge<Je;Ge++){const tt=Le[Ge];mn(E,A,tt,tt.viewport)}}else we.length>0&&Cn(be,we,A,G),$e&&U.render(A),mn(E,A,G)}Z!==null&&O===0&&(Ke.updateMultisampleRenderTarget(Z),Ke.updateRenderTargetMipmap(Z)),D&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,G),me.resetDefaultState(),q=-1,P=null,y.pop(),y.length>0?(w=y[y.length-1],Ke.setTextureUnits(w.state.textureUnits),he===!0&&se.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function _t(A,G,ne,D){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const be=G.isArrayCamera?pe:te;if(!A.frustumCulled||A.intersectsFrustum(be)){D&&Ue.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);const we=_e.update(A),Le=A.material;Le.visible&&E.push(A,we,Le,ne,Ue.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){const be=G.isArrayCamera?pe:te;if(!A.frustumCulled||A.intersectsFrustum(be)){const we=_e.update(A),Le=A.material;if(D&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ue.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ue.copy(we.boundingSphere.center)),Ue.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(Le)){const Ge=we.groups;for(let Je=0,tt=Ge.length;Je<tt;Je++){const Fe=Ge[Je],at=Le[Fe.materialIndex];at&&at.visible&&E.push(A,we,at,ne,Ue.z,Fe,G)}}else Le.visible&&E.push(A,we,Le,ne,Ue.z,null,G)}}}const ie=A.children;for(let be=0,we=ie.length;be<we;be++)_t(ie[be],G,ne,D)}function mn(A,G,ne,D){const{opaque:H,transmissive:ie,transparent:be}=A;w.setupLightsView(ne),he===!0&&se.setGlobalState(b.clippingPlanes,ne),D&&xe.viewport(j.copy(D)),H.length>0&&Ft(H,G,ne),ie.length>0&&Ft(ie,G,ne),be.length>0&&Ft(be,G,ne),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Cn(A,G,ne,D){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[D.id]===void 0){const Fe=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[D.id]=new sr(1,1,{generateMipmaps:!0,type:Fe?ur:vi,minFilter:$r,samples:Math.max(4,Ze.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const ie=w.state.transmissionRenderTarget[D.id],be=D.viewport||j;ie.setSize(be.z*b.transmissionResolutionScale,be.w*b.transmissionResolutionScale);const we=b.getRenderTarget(),Le=b.getActiveCubeFace(),Ge=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(ee),ge=b.getClearAlpha(),ge<1&&b.setClearColor(16777215,.5),b.clear(),$e&&U.render(ne);const Je=b.toneMapping;b.toneMapping=br;const tt=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),w.setupLightsView(D),he===!0&&se.setGlobalState(b.clippingPlanes,D),Ft(A,ne,D),Ke.updateMultisampleRenderTarget(ie),Ke.updateRenderTargetMipmap(ie),je.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let at=0,It=G.length;at<It;at++){const Nt=G[at],{object:Pt,geometry:Dn,material:Ye,group:Vn}=Nt;if(Ye.side===_i&&Pt.layers.test(D.layers)){const wt=Ye.side;Ye.side=jn,Ye.needsUpdate=!0,Ht(Pt,ne,D,Dn,Ye,Vn),Ye.side=wt,Ye.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ke.updateMultisampleRenderTarget(ie),Ke.updateRenderTargetMipmap(ie))}b.setRenderTarget(we,Le,Ge),b.setClearColor(ee,ge),tt!==void 0&&(D.viewport=tt),b.toneMapping=Je}function Ft(A,G,ne){const D=G.isScene===!0?G.overrideMaterial:null;for(let H=0,ie=A.length;H<ie;H++){const be=A[H],{object:we,geometry:Le,group:Ge}=be;let Je=be.material;Je.allowOverride===!0&&D!==null&&(Je=D),we.layers.test(ne.layers)&&Ht(we,G,ne,Le,Je,Ge)}}function Ht(A,G,ne,D,H,ie){N!==null&&H.isNodeMaterial&&N.setObject(A,H),A.onBeforeRender(b,G,ne,D,H,ie),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(b,G,ne,D,A,ie),H.transparent===!0&&H.side===_i&&H.forceSinglePass===!1?(H.side=jn,H.needsUpdate=!0,b.renderBufferDirect(ne,G,D,H,A,ie),H.side=Vs,H.needsUpdate=!0,b.renderBufferDirect(ne,G,D,H,A,ie),H.side=_i):b.renderBufferDirect(ne,G,D,H,A,ie),A.onAfterRender(b,G,ne,D,H,ie)}function Jt(A){let G=0;for(const ne of A)ne.texture!==null&&G++;return G}function Pn(A,G,ne){G.isScene!==!0&&(G=ze);const D=ke.get(A),H=w.state.lights,ie=w.state.shadowsArray,be=H.state.version,we=oe.getParameters(A,H.state,ie,G,ne,w.state.lightProbeGridArray),Le=oe.getProgramCacheKey(we);let Ge=D.programs;D.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,D.fog=G.fog;const Je=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;D.envMap=C.get(A.envMap||D.environment,Je),D.envMapRotation=D.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Pe),Ge=new Map,D.programs=Ge,D.programVariants=new Map);let tt=Ge.get(Le);if(tt!==void 0){if(D.currentProgram===tt&&D.lightsStateVersion===be)return Bt(A,we),tt}else we.uniforms=oe.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ne,we),A.onBeforeCompile(we,b),tt=oe.acquireProgram(we,Le),Ge.set(Le,tt),D.uniforms=we.uniforms;const Fe=D.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Fe.clippingPlanes=se.uniform),Bt(A,we),D.needsLights=js(A),D.lightsStateVersion=be,D.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.sunLights.value=H.state.sun,Fe.sunLightShadows.value=H.state.sunShadow,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.sunShadowMatrix.value=H.state.sunShadowMatrix,Fe.sunShadowCascade.value=H.state.sunShadowCascade,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),D.numLightProbeGrids=Jt(w.state.lightProbeGridArray),D.currentProgram=tt,D.uniformsList=null,tt}function hr(A,G,ne,D,H){const ie=ke.get(A),be=ie.currentProgram.id+","+D+","+H;let we=ie.programVariants.get(be);return we===void 0?(we=Pn(A,G,ne),ie.programVariants.set(be,we)):(ie.currentProgram=we,ie.uniformsList=null,ie.outputColorSpace=D,ie.toneMapping=H),we}function Zt(A){if(A.uniformsList===null){const G=A.currentProgram.getUniforms();A.uniformsList=qc.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function Bt(A,G){const ne=ke.get(A);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function Ln(A,G,ne,D,H){G.isScene!==!0&&(G=ze),Ke.resetTextureUnits();const ie=G.fog,be=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?G.environment:null,we=Z===null?b.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xt.workingColorSpace,Le=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Ge=C.get(D.envMap||be,Le),Je=D.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,tt=!!ne.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),Fe=!!ne.morphAttributes.position,at=!!ne.morphAttributes.normal,It=!!ne.morphAttributes.color;let Nt=br;D.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Nt=b.toneMapping);const Pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Dn=Pt!==void 0?Pt.length:0,Ye=ke.get(D),Vn=w.state.lights;if(he===!0&&(k===!0||A!==P)){const Gt=A===P&&D.id===q;se.setState(D,A,Gt)}let wt=!1,us=!1;D.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Vn.state.version||H.isBatchedMesh&&Ye.batching===!1||!H.isBatchedMesh&&Ye.batching===!0||H.isBatchedMesh&&Ye.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ye.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ye.instancing===!1||!H.isInstancedMesh&&Ye.instancing===!0||H.isSkinnedMesh&&Ye.skinning===!1||!H.isSkinnedMesh&&Ye.skinning===!0||H.isInstancedMesh&&Ye.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ye.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ye.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ye.instancingMorph===!1&&H.morphTexture!==null||Ye.envMap!==Ge||D.fog===!0&&Ye.fog!==ie||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==se.numPlanes||Ye.numIntersection!==se.numIntersection)||Ye.vertexAlphas!==Je||Ye.vertexTangents!==tt||Ye.morphTargets!==Fe||Ye.morphNormals!==at||Ye.morphColors!==It||Ye.morphTargetsCount!==Dn||Ye.numLightProbeGrids!==Jt(w.state.lightProbeGridArray)?wt=!0:(Ye.outputColorSpace!==we||Ye.toneMapping!==Nt)&&(us=!0):(wt=!0,Ye.__version=D.version);let In=Ye.currentProgram;(wt===!0||us===!0)&&(In=us===!0?hr(D,G,H,we,Nt):Pn(D,G,H),N&&D.isNodeMaterial&&N.onUpdateProgram(D,In,Ye));let Dl=!1,Ir=!1,fs=!1;const Mt=In.getUniforms(),En=Ye.uniforms;if(xe.useProgram(In.program)&&(Dl=!0,Ir=!0,fs=!0),D.id!==q&&(q=D.id,Ir=!0),Dl||P!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(B,"projectionMatrix",A.projectionMatrix),Mt.setValue(B,"viewMatrix",A.matrixWorldInverse);const gn=Mt.map.cameraPosition;gn!==void 0&&gn.setValue(B,qe.setFromMatrixPosition(A.matrixWorld)),Ze.logarithmicDepthBuffer&&Mt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Mt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,Ir=!0,fs=!0)}if(Ye.needsLights&&(Vn.state.sunShadowMap.length>0&&Mt.setValue(B,"sunShadowMap",Vn.state.sunShadowMap,Ke),Vn.state.directionalShadowMap.length>0&&Mt.setValue(B,"directionalShadowMap",Vn.state.directionalShadowMap,Ke),Vn.state.spotShadowMap.length>0&&Mt.setValue(B,"spotShadowMap",Vn.state.spotShadowMap,Ke),Vn.state.pointShadowMap.length>0&&Mt.setValue(B,"pointShadowMap",Vn.state.pointShadowMap,Ke)),H.isSkinnedMesh){Mt.setOptional(B,H,"bindMatrix"),Mt.setOptional(B,H,"bindMatrixInverse");const Gt=H.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(B,"boneTexture",Gt.boneTexture,Ke))}H.isBatchedMesh&&(Mt.setOptional(B,H,"batchingTexture"),Mt.setValue(B,"batchingTexture",H._matricesTexture,Ke),Mt.setOptional(B,H,"batchingIdTexture"),Mt.setValue(B,"batchingIdTexture",H._indirectTexture,Ke),Mt.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&Mt.setValue(B,"batchingColorTexture",H._colorsTexture,Ke));const Ni=ne.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&X.update(H,ne,In),(Ir||Ye.receiveShadow!==H.receiveShadow)&&(Ye.receiveShadow=H.receiveShadow,Mt.setValue(B,"receiveShadow",H.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&G.environment!==null&&(En.envMapIntensity.value=G.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=X2()),Ir){if(Mt.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ye.needsLights&&Dr(En,fs),ie&&D.fog===!0&&ye.refreshFogUniforms(En,ie),ye.refreshMaterialUniforms(En,D,ve,Te,w.state.transmissionRenderTarget[A.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const Gt=S;let gn=0;for(const dr of w.state.lightProbeGridArray)dr.texture!==null&&(Gt.textures[gn]=dr.texture,Gt.min[gn]=dr.boundingBox.min,Gt.max[gn]=dr.boundingBox.max,Gt.resolution[gn]=dr.resolution,gn++);for(const dr in Gt)Gt[dr].length=gn;En.probesSH.value=Gt.textures,En.probesMin.value=Gt.min,En.probesMax.value=Gt.max,En.probesResolution.value=Gt.resolution}qc.upload(B,Zt(Ye),En,Ke)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(qc.upload(B,Zt(Ye),En,Ke),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Mt.setValue(B,"center",H.center),Mt.setValue(B,"modelViewMatrix",H.modelViewMatrix),Mt.setValue(B,"normalMatrix",H.normalMatrix),Mt.setValue(B,"modelMatrix",H.matrixWorld),D.uniformsGroups!==void 0){const Gt=D.uniformsGroups;for(let gn=0,dr=Gt.length;gn<dr;gn++){const tm=Gt[gn];de.update(tm,In),de.bind(tm,In)}}return In}function Dr(A,G){A.ambientLightColor.needsUpdate=G,A.lightProbe.needsUpdate=G,A.sunLights.needsUpdate=G,A.sunLightShadows.needsUpdate=G,A.directionalLights.needsUpdate=G,A.directionalLightShadows.needsUpdate=G,A.pointLights.needsUpdate=G,A.pointLightShadows.needsUpdate=G,A.spotLights.needsUpdate=G,A.spotLightShadows.needsUpdate=G,A.rectAreaLights.needsUpdate=G,A.hemisphereLights.needsUpdate=G}function js(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(A,G,ne){const D=ke.get(A);D.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=G,ke.get(A.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:ne,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){const ne=ke.get(A);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,ne=0){Z=A,Y=G,O=ne;let D=null,H=!1,ie=!1;if(A){const we=ke.get(A);if(we.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(B.FRAMEBUFFER,we.__webglFramebuffer),j.copy(A.viewport),ue.copy(A.scissor),De=A.scissorTest,xe.viewport(j),xe.scissor(ue),xe.setScissorTest(De),q=-1;return}else if(we.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(we.__hasExternalTextures)Ke.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Je=A.depthTexture;if(we.__boundDepthTexture!==Je){if(Je!==null&&ke.has(Je)&&(A.width!==Je.image.width||A.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}const Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ie=!0);const Ge=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[G])?D=Ge[G][ne]:D=Ge[G],H=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?D=ke.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?D=Ge[ne]:D=Ge,j.copy(A.viewport),ue.copy(A.scissor),De=A.scissorTest}else j.copy(Re).multiplyScalar(ve).floor(),ue.copy(Ve).multiplyScalar(ve).floor(),De=Oe;if(ne!==0&&(D=z),xe.bindFramebuffer(B.FRAMEBUFFER,D)&&xe.drawBuffers(A,D),xe.viewport(j),xe.scissor(ue),xe.setScissorTest(De),H){const we=ke.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,we.__webglTexture,ne)}else if(ie){const we=G;for(let Le=0;Le<A.textures.length;Le++){const Ge=ke.get(A.textures[Le]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,ne,we)}}else if(A!==null&&ne!==0){const we=ke.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,we.__webglTexture,ne)}q=-1};function Ii(A){const G=ke.get(A);return(G.__readFormat!==A.format||G.__readType!==A.type)&&(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=Ze.textureFormatReadable(A.format),G.__typeReadable=Ze.textureTypeReadable(A.type)),G}this.readRenderTargetPixels=function(A,G,ne,D,H,ie,be,we=0){if(!(A&&A.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be],Array.isArray(Le)&&(Le=Le[0])),Le){xe.bindFramebuffer(B.FRAMEBUFFER,Le);try{const Ge=A.textures[we],Je=Ge.format,tt=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);const Fe=Ii(Ge);if(Fe.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=A.width-D&&ne>=0&&ne<=A.height-H&&B.readPixels(G,ne,D,H,ce.convert(Je),ce.convert(tt),ie)}finally{const Ge=Z!==null?ke.get(Z).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,G,ne,D,H,ie,be,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Le=Le[be],Array.isArray(Le)&&(Le=Le[0])),Le)if(G>=0&&G<=A.width-D&&ne>=0&&ne<=A.height-H){xe.bindFramebuffer(B.FRAMEBUFFER,Le);const Ge=A.textures[we],Je=Ge.format,tt=Ge.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);const Fe=Ii(Ge);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const at=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.bufferData(B.PIXEL_PACK_BUFFER,ie.byteLength,B.STREAM_READ),B.readPixels(G,ne,D,H,ce.convert(Je),ce.convert(tt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const It=Z!==null?ke.get(Z).__webglFramebuffer:null;xe.bindFramebuffer(B.FRAMEBUFFER,It);const Nt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await I1(B,Nt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ie),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(at),B.deleteSync(Nt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,G=null,ne=0){const D=Math.pow(2,-ne),H=Math.floor(A.image.width*D),ie=Math.floor(A.image.height*D),be=G!==null?G.x:0,we=G!==null?G.y:0;Ke.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,ne,0,0,be,we,H,ie),xe.unbindTexture()},this.copyTextureToTexture=function(A,G,ne=null,D=null,H=0,ie=0){let be,we,Le,Ge,Je,tt,Fe,at,It;const Nt=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(ne!==null)be=ne.max.x-ne.min.x,we=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Je=ne.min.y,tt=ne.isBox3?ne.min.z:0;else{const Mt=Math.pow(2,-H);be=Math.floor(Nt.width*Mt),we=Math.floor(Nt.height*Mt),A.isDataArrayTexture?Le=Nt.depth:A.isData3DTexture?Le=Math.floor(Nt.depth*Mt):Le=1,Ge=0,Je=0,tt=0}D!==null?(Fe=D.x,at=D.y,It=D.z):(Fe=0,at=0,It=0);const Pt=ce.convert(G.format),Dn=ce.convert(G.type);let Ye;G.isData3DTexture?(Ke.setTexture3D(G,0),Ye=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ke.setTexture2DArray(G,0),Ye=B.TEXTURE_2D_ARRAY):(Ke.setTexture2D(G,0),Ye=B.TEXTURE_2D),xe.activeTexture(B.TEXTURE0),xe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);const Vn=xe.getParameter(B.UNPACK_ROW_LENGTH),wt=xe.getParameter(B.UNPACK_IMAGE_HEIGHT),us=xe.getParameter(B.UNPACK_SKIP_PIXELS),In=xe.getParameter(B.UNPACK_SKIP_ROWS),Dl=xe.getParameter(B.UNPACK_SKIP_IMAGES);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Nt.width),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Nt.height),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),xe.pixelStorei(B.UNPACK_SKIP_ROWS,Je),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,tt);const Ir=A.isDataArrayTexture||A.isData3DTexture,fs=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){const Mt=ke.get(A),En=ke.get(G),Ni=ke.get(Mt.__renderTarget),Gt=ke.get(En.__renderTarget);xe.bindFramebuffer(B.READ_FRAMEBUFFER,Ni.__webglFramebuffer),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let gn=0;gn<Le;gn++)Ir&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,H,tt+gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,ie,It+gn)),B.blitFramebuffer(Ge,Je,Ge+be,Je+we,Fe,at,Fe+be,at+we,B.DEPTH_BUFFER_BIT,B.NEAREST);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||ke.has(A)){const Mt=ke.get(A),En=ke.get(G);xe.bindFramebuffer(B.READ_FRAMEBUFFER,L),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let Ni=0;Ni<Le;Ni++)Ir?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mt.__webglTexture,H,tt+Ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,H),fs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,En.__webglTexture,ie,It+Ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,En.__webglTexture,ie),H!==0?B.blitFramebuffer(Ge,Je,Ge+be,Je+we,Fe,at,Fe+be,at+we,B.COLOR_BUFFER_BIT,B.NEAREST):fs?B.copyTexSubImage3D(Ye,ie,Fe,at,It+Ni,Ge,Je,be,we):B.copyTexSubImage2D(Ye,ie,Fe,at,Ge,Je,be,we);xe.bindFramebuffer(B.READ_FRAMEBUFFER,null),xe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else fs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ye,ie,Fe,at,It,be,we,Le,Pt,Dn,Nt.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ye,ie,Fe,at,It,be,we,Le,Pt,Nt.data):B.texSubImage3D(Ye,ie,Fe,at,It,be,we,Le,Pt,Dn,Nt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ie,Fe,at,be,we,Pt,Dn,Nt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ie,Fe,at,Nt.width,Nt.height,Pt,Nt.data):B.texSubImage2D(B.TEXTURE_2D,ie,Fe,at,be,we,Pt,Dn,Nt);xe.pixelStorei(B.UNPACK_ROW_LENGTH,Vn),xe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt),xe.pixelStorei(B.UNPACK_SKIP_PIXELS,us),xe.pixelStorei(B.UNPACK_SKIP_ROWS,In),xe.pixelStorei(B.UNPACK_SKIP_IMAGES,Dl),ie===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&B.generateMipmap(Ye),xe.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){Y=0,O=0,Z=null,xe.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}class q2 extends Pl{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new hn;e.deleteAttribute("uv");const t=new jt({side:jn}),n=new jt,r=new es(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Be(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new oT(e,n,6),a=new yn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new Be(e,xo(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new Be(e,xo(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new Be(e,xo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new Be(e,xo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const d=new Be(e,xo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);const h=new Be(e,xo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function xo(i){return new WT({color:0,emissive:16777215,emissiveIntensity:i})}qt.registerPlugin(ct);function Lr(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Y2(i,e){let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ys(i){return typeof i=="string"&&/^(\/(?!\/)|https?:\/\/|#)/i.test(i)?i:"#"}function Kp(i){try{const e=new Ml(i),t=new q2,n=e.fromScene(t,.04);return t.dispose(),e.dispose(),n}catch{return null}}function TS(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");if(!e)return null;e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.16)":"rgba(20,20,20,0.16)",e.fillRect(0,n,256,2);for(let n=0;n<256;n+=4)e.fillStyle=n%8===0?"rgba(255,255,255,0.14)":"rgba(15,15,15,0.14)",e.fillRect(n,0,2,256);const t=new Hp(i);return t.wrapS=dl,t.wrapT=dl,t.repeat.set(7,7),t}function $2(i,e,t,n="#5E6B3A",r="linen"){const s=new Sn,o=new rt(n||"#5E6B3A"),a=e(new Gi({color:o.clone(),roughness:.82,metalness:.02,sheen:.35,sheenRoughness:.72,sheenColor:new rt(15722458),clearcoat:0,bumpMap:t||null,bumpScale:.036,roughnessMap:t||null})),l=e(new Gi({color:15722458,roughness:.72,metalness:.02,sheen:.4,bumpMap:t||null,bumpScale:.015})),c=e(new Gi({color:4928294,roughness:.32,metalness:.06,clearcoat:.48,clearcoatRoughness:.2})),u=e(new jt({color:14268812,roughness:.18,metalness:.9})),f=e(new jt({color:1841174,roughness:.28,metalness:.25})),d=new Sn;d.position.set(0,.95,0),s.add(d);const h=new Sn;h.position.set(0,-.95,0),d.add(h);const m=new Wc([new W(-.46,.56,0),new W(-.22,.68,.02),new W(0,.75,0),new W(.22,.68,.02),new W(.46,.56,0)]),_=new Be(i(new Za(m,28,.028,12,!1)),c);h.add(_);const p=new Wc([new W(0,.75,0),new W(0,.94,0),new W(.06,1.07,0),new W(-.04,1.15,0),new W(-.09,1.04,0)]),g=new Be(i(new Za(p,22,.017,10,!1)),u);h.add(g);const x=new Xc;x.moveTo(-.46,-.78),x.lineTo(.46,-.78),x.quadraticCurveTo(.41,-.42,.34,-.14),x.quadraticCurveTo(.41,.18,.48,.46),x.quadraticCurveTo(.46,.6,.2,.67),x.lineTo(.11,.72),x.lineTo(0,.54),x.lineTo(-.11,.72),x.lineTo(-.2,.67),x.quadraticCurveTo(-.46,.6,-.48,.46),x.quadraticCurveTo(-.41,.18,-.34,-.14),x.quadraticCurveTo(-.41,-.42,-.46,-.78);const M=i(new Ja(x,{depth:.22,bevelEnabled:!0,bevelThickness:.055,bevelSize:.036,bevelSegments:4,curveSegments:16}));M.translate(0,0,-.11);const S=new Be(M,a);h.add(S);const E=new Xc;E.moveTo(-.14,.2),E.lineTo(.14,.2),E.lineTo(.16,.68),E.quadraticCurveTo(0,.6,-.16,.68),E.closePath();const w=i(new Ja(E,{depth:.05,bevelEnabled:!0,bevelThickness:.015,bevelSize:.01,bevelSegments:2}));w.translate(0,0,.125),h.add(new Be(w,l)),[-1,1].forEach(O=>{const Z=new Xc;Z.moveTo(0,.16),Z.lineTo(O*.15,.69),Z.lineTo(O*.25,.56),Z.lineTo(O*.19,.45),Z.lineTo(O*.22,.36),Z.lineTo(O*.04,.14),Z.closePath();const q=i(new Ja(Z,{depth:.035,bevelEnabled:!0,bevelThickness:.012,bevelSize:.008,bevelSegments:2}));q.translate(0,0,.155),h.add(new Be(q,a))});const v=i(new Qt(.165,.042,12,24,Math.PI*1.15)),y=new Be(v,a);y.rotation.set(Math.PI*.52,0,-Math.PI*.075),y.position.set(0,.69,.01),h.add(y);const R=i(new Di(.115,.11,.11,18)),b=i(new Di(.018,.018,.012,12));[-1,1].forEach(O=>{const Z=new Wc([new W(O*.44,.52,0),new W(O*.58,.22,.03),new W(O*.62,-.08,.07),new W(O*.6,-.34,.11)]),q=i(new Za(Z,22,.112,14,!1)),P=new Be(q,a);P.scale.set(1,1,.88),h.add(P);const j=new Be(R,a);j.position.set(O*.6,-.36,.115),j.rotation.z=O*.06,j.scale.set(1,1,.88),h.add(j);const ue=new Be(b,u);ue.rotation.x=Math.PI*.5,ue.position.set(O*.6,-.36,.215),h.add(ue)});const I=i(new hn(.17,.18,.035)),N=i(new hn(.185,.045,.042));[-.22,.22].forEach(O=>{const Z=new Be(I,a);Z.position.set(O,.12,.155),h.add(Z);const q=new Be(N,a);q.position.set(O,.21,.16),h.add(q)});const z=i(new Di(.028,.028,.02,16));[.06,-.18,-.42].forEach(O=>{const Z=new Be(z,f);Z.rotation.x=Math.PI*.5,Z.position.set(0,O,.172),h.add(Z)});const L=O=>{O==="silk"?(a.roughness=.26,a.metalness=.14,a.sheen=.92,a.sheenRoughness=.22,a.clearcoat=.56,a.clearcoatRoughness=.16,a.bumpScale=.008):O==="velvet"?(a.roughness=.94,a.metalness=0,a.sheen=1,a.sheenRoughness=.44,a.clearcoat=0,a.bumpScale=.024):(a.roughness=.82,a.metalness=.02,a.sheen=.35,a.sheenRoughness=.72,a.clearcoat=0,a.bumpScale=.036),a.needsUpdate=!0};return L(r),{group:s,garmentMat:a,setColor:(O,Z=!1)=>{try{o.set(O||"#5E6B3A"),Z&&(a.color.copy(o),a.sheenColor.copy(o).lerp(new rt(15722458),.55))}catch{o.set("#5E6B3A")}},setFabric:L,update:(O,Z=.1)=>{a.color.lerp(o,Z),a.sheenColor.copy(a.color).lerp(new rt(15722458),.52),d.rotation.z=Math.sin(O*1.45)*.038,d.rotation.y=Math.sin(O*.9)*.14,s.position.y=Math.sin(O*1.55)*.03}}}function K2(i,e,t,{width:n=9.5,height:r=5,segX:s=44,segY:o=20,initialHex:a="#B5502F"}={}){const l=i(new ar(n,r,s,o)),c=new Float32Array(l.attributes.position.array),u=new rt(a||"#B5502F"),f=e(new Gi({color:u.clone(),roughness:.3,metalness:.1,sheen:.95,sheenRoughness:.28,sheenColor:new rt(14268812),clearcoat:.38,clearcoatRoughness:.22,bumpMap:t||null,bumpScale:.012,side:_i,transparent:!0,opacity:.82}));return{mesh:new Be(l,f),mat:f,setColor:(_,p=!1)=>{try{u.set(_||"#B5502F"),p&&f.color.copy(u)}catch{u.set("#B5502F")}},update:(_,p=0,g=0)=>{f.color.lerp(u,.05);const x=l.attributes.position,M=x.array,S=x.count;for(let E=0;E<S;E+=1){const w=E*3,v=c[w],y=c[w+1],R=Math.sin(v*.85+_*1.55)*.24,b=Math.cos(y*1.15-_*1.2)*.16,I=Math.sin((v+y)*.55+_*.95)*.12,N=Math.exp(-((v*.22-p)**2+(y*.32-g)**2))*.34;M[w+2]=c[w+2]+R+b+I+N}x.needsUpdate=!0,l.computeVertexNormals()}}}function AS(i,e,{width:t=1.62,height:n=2.16,brassMat:r,espressoMat:s,photoMat:o,backPlaqueMat:a=null,modelIndex:l=0,withHook:c=!1}){const u=new Sn,f=[],d=e(new Gi({color:16777215,roughness:.05,metalness:.04,clearcoat:1,clearcoatRoughness:.04,transparent:!0,opacity:.13,depthWrite:!1})),h=new Be(i(new ar(t-.12,n-.12)),o);h.position.z=.026,h.userData.modelIndex=l,u.add(h),f.push(h);const m=new Be(i(new hn(t-.06,n-.06,.07)),s);if(m.position.z=-.02,m.userData.modelIndex=l,u.add(m),f.push(m),a){const w=new Be(i(new ar(t-.18,n-.18)),a);w.rotation.y=Math.PI,w.position.z=-.062,w.userData.modelIndex=l,u.add(w),f.push(w)}const _=.055,p=.12,g=new Be(i(new hn(t,_,p)),r);g.position.set(0,(n-_)/2,.01),g.userData.modelIndex=l,u.add(g);const x=new Be(i(new hn(t,_,p)),r);x.position.set(0,-(n-_)/2,.01),x.userData.modelIndex=l,u.add(x);const M=new Be(i(new hn(_,n-_*2,p)),r);M.position.set(-(t-_)/2,0,.01),M.userData.modelIndex=l,u.add(M);const S=new Be(i(new hn(_,n-_*2,p)),r);S.position.set((t-_)/2,0,.01),S.userData.modelIndex=l,u.add(S),f.push(g,x,M,S);const E=new Be(i(new ar(t-.09,n-.09)),d);if(E.position.z=.068,u.add(E),c){const w=new Be(i(new Di(.018,.018,.22,10)),r);w.position.set(0,n/2+.11,.01),u.add(w);const v=new Be(i(new Qt(.075,.016,10,20,Math.PI*1.25)),r);v.position.set(0,n/2+.25,.01),v.rotation.z=-Math.PI*.12,u.add(v)}return{group:u,hitMeshes:f}}function J2(i,e,t){const n=document.createElement("canvas");n.width=512,n.height=680;const r=n.getContext("2d");if(!r)return null;r.fillStyle="#262220",r.fillRect(0,0,n.width,n.height),r.strokeStyle="#D9B98C",r.lineWidth=6,r.strokeRect(22,22,n.width-44,n.height-44),r.lineWidth=2,r.strokeRect(36,36,n.width-72,n.height-72),r.textAlign="center",r.fillStyle="#D9B98C",r.font="700 22px Cairo, sans-serif",r.fillText("SADEEM ATELIER",n.width/2,118),r.fillStyle="#B5502F",r.fillRect(n.width/2-58,146,116,4),r.fillStyle="#EFE7DA",r.font="600 20px Cairo, sans-serif",r.fillText((e||"سَديم للأزياء").slice(0,28),n.width/2,200);const o=(i||"قطعة أتيليه سَديم").trim().split(/\s+/),a=[];let l="";r.font="700 32px Cairo, sans-serif",o.forEach(u=>{const f=l?`${l} ${u}`:u;r.measureText(f).width>380&&l?(a.push(l),l=u):l=f}),l&&a.push(l),r.fillStyle="#FFFFFF",a.slice(0,2).forEach((u,f)=>{r.fillText(u,n.width/2,310+f*48)}),t&&(r.fillStyle="#B5502F",r.fillRect(n.width/2-120,456,240,62),r.fillStyle="#FFFFFF",r.font="800 26px Cairo, sans-serif",r.fillText(t,n.width/2,496)),r.fillStyle="rgba(217, 185, 140, 0.72)",r.font="600 18px Cairo, sans-serif",r.fillText("خامات طبيعية منتقاة · إصدار محدود",n.width/2,594);const c=new Hp(n);return c.colorSpace=ln,c}function wg(i,e,t){const r=document.createElement("canvas");r.width=256,r.height=256;const s=r.getContext("2d");if(!s)return null;const o=s.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);o.addColorStop(0,i),o.addColorStop(.55,e),o.addColorStop(1,t),s.fillStyle=o,s.fillRect(0,0,256,256);const a=new Hp(r);return a.colorSpace=ln,a}function Z2(i,e,{brassMat:t,espressoMat:n,glowTex:r,shadowTex:s,photoMat:o,modelIndex:a=0,isFinale:l=!1}){const c=new Sn,u=-2.04,f=.14,d=u+f,h=l?1.06:.88,m=.34,_=l?3.25:2.95,p=_*m,g=new Be(i(new Di(h,h+.08,f*.58,44)),n);g.position.y=u+f*.29,c.add(g);const x=new Be(i(new Di(h*.86,h*.9,f*.48,44)),e(new Gi({color:1512209,roughness:.14,metalness:.3,clearcoat:.88})));x.position.y=u+f*.78,c.add(x);const M=e(new jt({color:14268812,emissive:14268812,emissiveIntensity:a===0?1.1:.24,roughness:.22,metalness:.75})),S=new Be(i(new Qt(h*.93,.022,12,56)),M);S.rotation.x=Math.PI*.5,S.position.y=d-.006,c.add(S);const E=new Be(i(new Qt(h+.04,.015,10,56)),t);if(E.rotation.x=Math.PI*.5,E.position.y=u+.014,c.add(E),r){const b=new Be(i(new vl(h*1.45,40)),e(new Fo({map:r,transparent:!0,opacity:a===0?.85:.35,blending:qo,depthWrite:!1})));b.rotation.x=-Math.PI*.5,b.position.y=u+.008,c.add(b)}if(s){const b=new Be(i(new vl(h*.68,36)),e(new Fo({map:s,transparent:!0,opacity:.75,depthWrite:!1})));b.rotation.x=-Math.PI*.5,b.position.y=d+.006,c.add(b)}const w=e(new Fo({color:14268812,transparent:!0,opacity:a===0?.1:.036,blending:qo,depthWrite:!1,side:_i})),v=new Be(i(new Uu(h*1.15,4.5,28,1,!0)),w);v.position.set(0,d+2.25,0),c.add(v);const y=new Be(i(new ar(p,_)),o);return y.position.set(0,d+_*.5-.02,.02),y.userData={modelIndex:a},c.add(y),{group:c,modelPlane:y,ringMat:M,spotMat:w,hitMeshes:[y,g,x],updateModelAspect:(b,I)=>{if(!b||!I)return;const N=b/I;y.scale.x=N/m}}}function Q2(){const i=document.querySelector("[data-fashion-tunnel-stage]");if(!i||i.dataset.tunnelBound==="1")return;i.dataset.tunnelBound="1";const e=Lr(),t=window.matchMedia("(pointer: coarse)").matches,n=i.querySelector("[data-tunnel-canvas]"),r=i.querySelector("[data-tunnel-fallback]"),s=(r==null?void 0:r.querySelector("img"))??null,o=Array.from(i.querySelectorAll("[data-tunnel-stop]")),a=i.querySelector("[data-tunnel-prev]"),l=i.querySelector("[data-tunnel-next]"),c=i.querySelector("[data-tunnel-counter]"),u=i.querySelector("[data-tunnel-progress]"),f=i.querySelector("[data-tunnel-tag]"),d=i.querySelector("[data-tunnel-title]"),h=i.querySelector("[data-tunnel-pieces]"),m=i.querySelector("[data-tunnel-price]"),_=i.querySelector("[data-tunnel-link]"),p=document.querySelector("[data-sticky-quick-buy]"),g=document.querySelector("[data-sticky-color-dot]"),x=document.querySelector("[data-sticky-title]"),M=document.querySelector("[data-sticky-color-name]"),S=document.querySelector("[data-sticky-price]"),E=document.querySelector("[data-sticky-buy-link]"),w=()=>{const D=document.querySelector("header");return Math.max(0,Math.round((D==null?void 0:D.getBoundingClientRect().height)||0))},v=()=>{i.style.setProperty("--tunnel-header-h",`${w()}px`)};v();const y=o.map(D=>({title:D.dataset.title||"",tag:D.dataset.tag||"",pieces:D.dataset.pieces||"",price:D.dataset.price||"",colorHex:D.dataset.colorHex||"#5E6B3A",colorName:D.dataset.colorName||"",image:D.dataset.image||"",url:D.dataset.url||"#"}));if(!y.length)return;const R=y.length;let b=0;const I=D=>{const H=Math.max(0,Math.min(R-1,D));b=H;const ie=y[H],be=Ys(ie.url);o.forEach((we,Le)=>{const Ge=Le===H;we.dataset.active=Ge?"1":"0",we.setAttribute("aria-pressed",Ge?"true":"false")}),f&&(f.textContent=ie.tag),d&&(d.textContent=ie.title),h&&(h.textContent=ie.pieces),m&&(m.textContent=ie.price),_&&_.setAttribute("href",be),c&&(c.textContent=`${String(H+1).padStart(2,"0")} / ${String(R).padStart(2,"0")}`),g&&(g.style.backgroundColor=ie.colorHex),x&&(x.textContent=ie.title),M&&(M.textContent=ie.colorName),S&&(S.textContent=ie.price),E&&E.setAttribute("href",be),s&&r&&!r.classList.contains("hidden")&&(ie.image&&(s.src=ie.image),s.alt=ie.title)};I(0);const N=()=>{n&&(n.classList.add("hidden"),n.classList.remove("showroom-3d-viewport"));const D=H=>{const ie=Math.max(0,Math.min(R-1,H));I(ie),u&&(u.style.transform=`scaleX(${((ie+1)/R).toFixed(3)})`)};o.forEach((H,ie)=>{H.addEventListener("click",()=>D(ie))}),a==null||a.addEventListener("click",()=>D(b-1)),l==null||l.addEventListener("click",()=>D(b+1))};if(!n||n.dataset.canvasBound==="1"){N();return}let z,L=null;try{z=new Gu({alpha:!1,antialias:!0,powerPreference:"high-performance"})}catch{N();return}n.dataset.canvasBound="1",r&&r.classList.add("hidden");const F=new Pl;F.background=new rt(1775381),F.fog=new Fp(1775381,.032);const Y=Kp(z);Y&&(F.environment=Y.texture,F.environmentIntensity=.88);const O=Math.max(n.clientWidth,1),Z=Math.max(n.clientHeight,1),q=new Jn(48,O/Z,.1,80);let P=0,j=1;const ue=(D,H)=>{const ie=D/Math.max(H,1),be=ie<.88;q.fov=be?Math.min(60,48+(.88-ie)*28):48,P=be?1.15:0,j=be?.55:1,q.aspect=ie,q.updateProjectionMatrix()};ue(O,Z),q.position.set(.22,-.05,3.6+P),q.lookAt(0,-.15,-8),z.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),z.setSize(O,Z),z.outputColorSpace=ln,z.toneMapping=Cl,z.toneMappingExposure=1.08,z.domElement.className="w-full h-full block",z.domElement.setAttribute("aria-label","نفق عرض أزياء سَديم ثلاثي الأبعاد"),n.innerHTML="",n.appendChild(z.domElement),F.add(new zu(16183526,.92));const De=new Bu(16774372,1.5);De.position.set(2,7,8),F.add(De);const ee=new es(16773596,3.5,19);ee.position.set(0,1.4,2),F.add(ee);const ge=new es(14268812,4.6,28);ge.position.set(0,.4,-28.5),F.add(ge);const Ae=new es(11882543,2.4,26);Ae.position.set(0,-1,-13.5),F.add(Ae);const Te=[],ve=[],Ie=[],We=D=>(Te.push(D),D),Re=D=>(ve.push(D),D),Ve=wg("rgba(217, 185, 140, 0.58)","rgba(181, 80, 47, 0.24)","rgba(27, 23, 21, 0)"),Oe=wg("rgba(10, 8, 7, 0.85)","rgba(18, 14, 12, 0.4)","rgba(27, 23, 21, 0)");Ve&&Ie.push(Ve),Oe&&Ie.push(Oe);const te=Re(new jt({color:14268812,roughness:.18,metalness:.9})),pe=Re(new jt({color:2367004,roughness:.38,metalness:.25})),he=Re(new jt({color:14268812,emissive:14268812,emissiveIntensity:.92,roughness:.2,metalness:.65})),k=new Be(We(new ar(16,50)),Re(new Gi({color:1380624,roughness:.11,metalness:.3,clearcoat:.92,clearcoatRoughness:.08})));k.rotation.x=-Math.PI*.5,k.position.set(0,-2.05,-15),F.add(k);const Me=We(new hn(.055,.02,42));[-1.68,1.68].forEach(D=>{const H=new Be(Me,he);H.position.set(D,-2.03,-15),F.add(H)});const qe=new Be(We(new hn(.12,.014,42)),Re(new jt({color:11882543,emissive:11882543,emissiveIntensity:.58,roughness:.32})));qe.position.set(0,-2.035,-15),F.add(qe);const Ue=We(new Qt(3.85,.16,14,56,Math.PI)),ze=We(new Qt(3.52,.045,12,56,Math.PI)),$e=We(new Qt(3.66,.022,10,56,Math.PI)),Qe=We(new hn(.28,2.7,.28)),B=We(new hn(.38,.12,.38)),it=We(new hn(7.7,.018,.05)),je=We(new hn(2.8,.06,.06)),Ze=We(new Di(.07,.1,.18,16));for(let D=0;D<9;D+=1){const H=2.6-D*4.5,ie=new Sn;ie.position.set(0,0,H);const be=new Be(Ue,pe);be.position.y=.6,ie.add(be);const we=new Be(ze,te);we.position.y=.6,ie.add(we);const Le=new Be($e,he);Le.position.set(0,.6,-.06),ie.add(Le),[-3.85,3.85].forEach(tt=>{const Fe=new Be(Qe,pe);Fe.position.set(tt,-.72,0),ie.add(Fe);const at=new Be(B,te);at.position.set(tt,-1.98,0),ie.add(at);const It=new Be(B,te);It.position.set(tt,.56,0),ie.add(It)});const Ge=new Be(je,pe);Ge.position.set(0,4.18,0),ie.add(Ge),[-.95,.95].forEach(tt=>{const Fe=new Be(Ze,te);Fe.position.set(tt,4.06,0),ie.add(Fe)});const Je=new Be(it,te);Je.position.set(0,-2.035,0),ie.add(Je),F.add(ie)}const xe=new Sn;xe.position.set(0,.25,-28.5),F.add(xe);const ot=new Be(We(new Qt(2.15,.036,14,72)),te);xe.add(ot);const ke=new Be(We(new Qt(1.55,.028,12,64)),he);xe.add(ke);const Ke=new Be(We(new Qt(1.02,.02,12,56)),Re(new jt({color:11882543,emissive:11882543,emissiveIntensity:.72,roughness:.25})));xe.add(Ke);const C=new Be(We(new Fu(.38,0)),Re(new Gi({color:14268812,metalness:.92,roughness:.14,emissive:11882543,emissiveIntensity:.35})));if(xe.add(C),Ve){const D=new Be(We(new vl(3.2,48)),Re(new Fo({map:Ve,transparent:!0,opacity:.45,blending:qo,depthWrite:!1})));D.position.z=-.2,xe.add(D)}const T=180,K=new Float32Array(T*3);for(let D=0;D<T;D+=1)K[D*3]=(D*73%100/100-.5)*6.8,K[D*3+1]=(D*41%100/100-.35)*4.4,K[D*3+2]=4-D/T*34;const _e=We(new Gn);_e.setAttribute("position",new or(K,3));const oe=new Zx(_e,Re(new kp({color:14268812,size:.048,transparent:!0,opacity:.65})));F.add(oe);const ye=[3.6,-1.6,-6.8,-12,-17.6],Ce=[.22,-.22,.22,-.22,0],J=[.82,-.82,.82,-.82,0],se=[-2.2,-7.4,-12.6,-17.8,-22.8],Ee=new qp,U=[],X=[];let $=!1,fe=!1,ce=!0;const me=()=>{$||z.render(F,q)};y.forEach((D,H)=>{const ie=H===R-1,be=H%2===0?1:-1,we=ie?0:be*1.48,Le=-1.8-H*5.2,Ge=ie?0:-be*.24,Je=Re(new jt({color:16777215,transparent:!0,alphaTest:.08,roughness:.56,metalness:.04,side:_i})),tt=Z2(We,Re,{brassMat:te,espressoMat:pe,glowTex:Ve,shadowTex:Oe,photoMat:Je,modelIndex:H,isFinale:ie});tt.group.position.set(we,0,Le),tt.group.rotation.y=Ge,F.add(tt.group),X.push({group:tt.group,modelPlane:tt.modelPlane,ringMat:tt.ringMat,spotMat:tt.spotMat,baseRotY:Ge}),U.push(...tt.hitMeshes),D.image&&Ee.load(D.image,Fe=>{var at,It;if($){Fe.dispose();return}Fe.colorSpace=ln,Ie.push(Fe),Je.map=Fe,Je.needsUpdate=!0,(at=Fe.image)!=null&&at.width&&((It=Fe.image)!=null&&It.height)&&tt.updateModelAspect(Fe.image.width,Fe.image.height),e&&me()})});const de=D=>{X.forEach((H,ie)=>{const be=ie===D;H.ringMat.emissiveIntensity=be?1.15:.22,H.spotMat.opacity=be?.1:.036})};let Se=0,re=0,V=0,ae=0,Q=0,Pe=0,nt=0,et=!1,vt=null;const Ut=performance.now(),Tt=new pS,yt=new Ne,ht=(D,H)=>{const ie=Math.max(0,Math.min(D.length-1,H*(D.length-1))),be=Math.floor(ie),we=Math.min(D.length-1,be+1),Le=ie-be;return D[be]+(D[we]-D[be])*Le},Dt=D=>{const H=ht(ye,D)+P,ie=ht(Ce,D)*j+V*.42,be=-.06+ae*.22;q.position.set(ie,be,H);const we=ht(J,D)*j+V*.24,Le=-.18+ae*.14,Ge=Math.min(ht(se,D),H-3.5);if(q.lookAt(we,Le,Ge),ee.position.set(ie*.5,1.4,H-2.6),u){const Je=Math.max(.2,Math.min(1,(D*(R-1)+1)/R));u.style.transform=`scaleX(${Je.toFixed(3)})`}},_t=D=>{const H=Math.max(0,Math.min(R-1,D)),ie=R>1?H/(R-1):0;if(I(H),de(H),vt&&!e){const be=vt.start+ie*.89*(vt.end-vt.start);window.scrollTo({top:Math.round(be),behavior:"smooth"});return}Se=ie,e&&(re=ie,Dt(re),me())},mn=o.map((D,H)=>{const ie=()=>_t(H);return D.addEventListener("click",ie),{btn:D,handler:ie}}),Cn=()=>_t(b-1),Ft=()=>_t(b+1);a==null||a.addEventListener("click",Cn),l==null||l.addEventListener("click",Ft);const Ht=D=>{if(t)return;const H=n.getBoundingClientRect();!H.width||!H.height||(V=((D.clientX-H.left)/H.width-.5)*2,ae=-((D.clientY-H.top)/H.height-.5)*2)};n.addEventListener("pointermove",Ht,{passive:!0});const Jt=D=>{et=!0,Q=D.clientX,Pe=D.clientY,nt=0},Pn=D=>{if(!et)return;const H=D.clientX-Q,ie=D.clientY-Pe;nt=Math.max(nt,Math.hypot(H,ie))},hr=D=>{var be,we,Le,Ge;if(!et)return;et=!1;const H=D.clientX-Q,ie=D.clientY-Pe;if(Math.abs(H)>42&&Math.abs(H)>Math.abs(ie)*1.4){_t(H<0?b+1:b-1);return}if(nt<8){const Je=z.domElement.getBoundingClientRect();if(Je.width&&Je.height){yt.x=(D.clientX-Je.left)/Je.width*2-1,yt.y=-((D.clientY-Je.top)/Je.height)*2+1,Tt.setFromCamera(yt,q);const Fe=(Le=(we=(be=Tt.intersectObjects(U,!1)[0])==null?void 0:be.object)==null?void 0:we.userData)==null?void 0:Le.modelIndex;if(typeof Fe=="number")if(Fe===b){const at=Ys((Ge=y[b])==null?void 0:Ge.url);at!=="#"&&(window.location.href=at)}else _t(Fe)}}},Zt=()=>{et=!1};z.domElement.addEventListener("pointerdown",Jt),z.domElement.addEventListener("pointermove",Pn),z.domElement.addEventListener("pointerup",hr),z.domElement.addEventListener("pointercancel",Zt);const Bt=qt.matchMedia();Bt.add("(prefers-reduced-motion: no-preference)",()=>{const D=ct.create({trigger:i,start:()=>`top ${w()}px`,end:()=>`+=${window.innerWidth<768?2400:3400}`,pin:!0,pinSpacing:!0,anticipatePin:1,scrub:.55,invalidateOnRefresh:!0,onUpdate:H=>{const ie=Math.min(1,H.progress/.9);Se=ie;const be=Math.min(R-1,Math.round(ie*(R-1)));be!==b&&(I(be),de(be))}});return vt=D,()=>{vt=null,D.kill()}});const Ln=()=>{if($)return;v();const D=Math.max(n.clientWidth,1),H=Math.max(n.clientHeight,1);ue(D,H),z.setSize(D,H),Dt(re),e&&me()};window.addEventListener("resize",Ln,{passive:!0});const Dr=new IntersectionObserver(D=>{var H;ce=!!((H=D[0])!=null&&H.isIntersecting),p&&(p.classList.toggle("opacity-0",ce),p.classList.toggle("pointer-events-none",ce),p.classList.toggle("translate-y-3",ce)),ce&&!fe&&!e&&!$&&L===null&&ne()},{threshold:.05});Dr.observe(i);const js=()=>{$||($=!0,L!==null&&(cancelAnimationFrame(L),L=null),Dr.disconnect(),Bt.revert(),mn.forEach(({btn:D,handler:H})=>D.removeEventListener("click",H)),a==null||a.removeEventListener("click",Cn),l==null||l.removeEventListener("click",Ft),n.removeEventListener("pointermove",Ht),z.domElement.removeEventListener("pointerdown",Jt),z.domElement.removeEventListener("pointermove",Pn),z.domElement.removeEventListener("pointerup",hr),z.domElement.removeEventListener("pointercancel",Zt),window.removeEventListener("resize",Ln),window.removeEventListener("pagehide",Ii),window.removeEventListener("pageshow",A),Te.forEach(D=>D.dispose()),ve.forEach(D=>D.dispose()),Ie.forEach(D=>D.dispose()),Y==null||Y.dispose(),z.dispose())},Ii=D=>{if(D.persisted){fe=!0,L!==null&&(cancelAnimationFrame(L),L=null);return}js()},A=D=>{D.persisted&&!$&&(fe=!1,Ln(),ce&&!e&&L===null&&ne())};if(window.addEventListener("pagehide",Ii),window.addEventListener("pageshow",A),e){Dt(0),me();return}let G=performance.now();function ne(){if(!ce||fe||$){L=null;return}const D=performance.now(),H=Math.min(Math.max((D-G)*.001,.008),.06);G=D;const ie=(D-Ut)*.001,be=1-Math.exp(-8.5*H);re+=(Se-re)*be,Dt(re),X.forEach((we,Le)=>{we.modelPlane.scale.y=1+Math.sin(ie*1.7+Le*1.1)*.008,we.group.rotation.y=we.baseRotY+Math.sin(ie*1.1+Le*.9)*.03}),ot.rotation.z=-ie*.22,ke.rotation.z=ie*.35,Ke.rotation.z=-ie*.48,C.rotation.y=ie*.85,C.rotation.x=Math.sin(ie*.9)*.25,oe.rotation.z=Math.sin(ie*.22)*.04,z.render(F,q),L=requestAnimationFrame(ne)}ne()}function j2(){const i=document.querySelector("[data-curtain-stage]");if(!i||i.dataset.curtainBound==="1")return;i.dataset.curtainBound="1";const e=i.querySelector("[data-curtain-left]"),t=i.querySelector("[data-curtain-right]"),n=i.querySelector("[data-curtain-overlay]"),r=i.querySelector("[data-curtain-content]"),s=document.querySelector("[data-curtain-toggle]");if(!e||!t||!n||!r)return;const o=c=>{n.style.pointerEvents=c?"none":"auto",i.classList.toggle("is-curtain-open",c),s==null||s.setAttribute("aria-expanded",c?"true":"false")};if(Lr()){o(!0),n.style.opacity="0";return}qt.timeline({scrollTrigger:{trigger:i,start:"top 78%",end:()=>window.innerWidth<768?"top 32%":"center 38%",scrub:.75,invalidateOnRefresh:!0,onUpdate:c=>{o(c.progress>.35)}}}).fromTo(e,{xPercent:0,scaleX:1,rotateY:0},{xPercent:-102,scaleX:.42,rotateY:22,ease:"power2.inOut",duration:1},0).fromTo(t,{xPercent:0,scaleX:1,rotateY:0},{xPercent:102,scaleX:.42,rotateY:-22,ease:"power2.inOut",duration:1},0).fromTo(n,{opacity:1},{opacity:.08,ease:"power2.out",duration:.9},.15).fromTo(r,{scale:.94,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.12);const l=c=>{o(c),qt.to(e,{xPercent:c?-102:0,scaleX:c?.42:1,rotateY:c?22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),qt.to(t,{xPercent:c?102:0,scaleX:c?.42:1,rotateY:c?-22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),qt.to(n,{opacity:c?.08:1,duration:.35,ease:"power2.out",overwrite:"auto"}),qt.to(r,{scale:c?1:.94,opacity:c?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"})};s==null||s.addEventListener("click",()=>{l(!i.classList.contains("is-curtain-open"))}),n.addEventListener("click",()=>{i.classList.contains("is-curtain-open")||l(!0)})}function eL(){const i=document.querySelector("[data-dressing-stage]");if(!i||i.dataset.dressingBound==="1")return;i.dataset.dressingBound="1";const e=i.querySelector("[data-dressing-mirror]"),t=Array.from(i.querySelectorAll("[data-dressing-step]")),n=Array.from(i.querySelectorAll("[data-dressing-card]")),r=Array.from(i.querySelectorAll("[data-dressing-dot]")),s=i.querySelector("[data-dressing-progress]"),o=i.querySelector("[data-dressing-counter]");if(!t.length)return;let a=0,l=null,c=!1,u=window.scrollY;const f=h=>{const m=Math.max(0,Math.min(t.length-1,h));if(a=m,t.forEach((_,p)=>{const g=p===m,x=p<m;_.style.opacity=g?"1":"0",_.style.zIndex=g?"10":x?"4":"1",_.style.transform=g?"perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)":x?"perspective(1100px) translate3d(0, -16px, -48px) scale(0.94) rotateY(10deg)":"perspective(1100px) translate3d(0, 18px, 34px) scale(1.03) rotateY(-10deg)",_.setAttribute("aria-hidden",g?"false":"true")}),n.forEach((_,p)=>{_.dataset.active=p===m?"1":"0"}),r.forEach((_,p)=>{const g=p===m;_.dataset.active=g?"1":"0",_.setAttribute("aria-pressed",g?"true":"false")}),s){const _=(m+1)/t.length;s.style.transform=`scaleX(${_.toFixed(3)})`}if(o){const _=String(m+1).padStart(2,"0"),p=String(t.length).padStart(2,"0");o.textContent=`${_} / ${p}`}};if(f(0),r.forEach((h,m)=>{h.addEventListener("click",()=>{if(l){const _=l.start+(m+.08)/t.length*(l.end-l.start);window.scrollTo({top:_,behavior:"smooth"})}else c=!0,u=window.scrollY,f(m)})}),e){let h=0,m=0,_=!1;e.addEventListener("pointerdown",p=>{_=!0,h=p.clientX,m=p.clientY},{passive:!0}),e.addEventListener("pointerup",p=>{if(!_)return;_=!1;const g=p.clientX-h,x=p.clientY-m;Math.abs(g)>36&&Math.abs(g)>Math.abs(x)*1.25&&(c=!0,u=window.scrollY,f(a+(g<0?1:-1)))},{passive:!0}),e.addEventListener("pointercancel",()=>{_=!1},{passive:!0})}const d=qt.matchMedia();d.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const h=ct.create({trigger:i,start:"top top",end:"+=210%",pin:!0,scrub:.55,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:m=>{const _=Math.min(t.length-1,Math.floor(m.progress*(t.length-.02)));_!==a&&f(_)}});return l=h,()=>{l=null,h.kill()}}),d.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)",()=>{const h=ct.create({trigger:i,start:"top 65%",end:"bottom 45%",scrub:.35,invalidateOnRefresh:!0,onUpdate:m=>{if(c)if(Math.abs(window.scrollY-u)>120)c=!1;else return;const _=Math.min(t.length-1,Math.floor(m.progress*(t.length-.02)));_!==a&&f(_)}});return()=>{h.kill()}})}function tL(){const i=document.querySelector("[data-wardrobe-stage]");if(!i||i.dataset.wardrobeBound==="1")return;i.dataset.wardrobeBound="1";const e=i.querySelector("[data-wardrobe-door-left]"),t=i.querySelector("[data-wardrobe-door-right]"),n=i.querySelector("[data-wardrobe-doors-overlay]"),r=i.querySelector("[data-wardrobe-interior]"),s=Array.from(i.querySelectorAll("[data-wardrobe-rack-item]")),o=document.querySelector("[data-wardrobe-toggle]");if(!e||!t||!n||!r)return;if(Lr()){i.classList.add("is-wardrobe-open"),n.style.pointerEvents="none",n.style.opacity="0",o==null||o.setAttribute("aria-expanded","true");return}const a=u=>{n.style.pointerEvents=u?"none":"auto",i.classList.toggle("is-wardrobe-open",u),o==null||o.setAttribute("aria-expanded",u?"true":"false")},l=qt.timeline({scrollTrigger:{trigger:i,start:"top 76%",end:()=>window.innerWidth<768?"top 30%":"center 36%",scrub:.75,invalidateOnRefresh:!0,onUpdate:u=>{a(u.progress>.35)}}});l.fromTo(e,{rotateY:0},{rotateY:-106,ease:"power2.inOut",duration:1},0).fromTo(t,{rotateY:0},{rotateY:106,ease:"power2.inOut",duration:1},0).fromTo(r,{scale:.93,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.1),s.length>0&&l.fromTo(s,{y:28,opacity:.45},{y:0,opacity:1,stagger:.08,ease:"power2.out",duration:.7},.22);const c=u=>{a(u),qt.to(e,{rotateY:u?-106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),qt.to(t,{rotateY:u?106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),qt.to(r,{scale:u?1:.94,opacity:u?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"}),s.length>0&&u&&qt.to(s,{y:0,opacity:1,stagger:.04,duration:.35,ease:"power2.out",overwrite:"auto"})};o==null||o.addEventListener("click",()=>{c(!i.classList.contains("is-wardrobe-open"))}),n.addEventListener("click",()=>{i.classList.contains("is-wardrobe-open")||c(!0)})}function nL(){if(Lr())return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;const o=(l,c,u=1)=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting");const f=Math.max(0,Math.min(1,l)),d=Math.max(0,Math.min(1,c)),h=(f-.5)*(t*2*u),m=(.5-d)*(t*2*u);e.style.transform=`perspective(1100px) rotateX(${m.toFixed(2)}deg) rotateY(${h.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(f*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(d*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(_=>{const p=Number(_.dataset.depthZ||24),g=(f-.5)*(p*.25*u),x=(d-.5)*(p*.25*u);_.style.transform=`translate3d(${g.toFixed(1)}px, ${x.toFixed(1)}px, ${p}px)`})},a=()=>{r!==null&&(cancelAnimationFrame(r),r=null),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(l=>{const c=Number(l.dataset.depthZ||24);l.style.transform=`translate3d(0px, 0px, ${c}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)};e.addEventListener("pointerenter",l=>{l.pointerType!=="touch"&&(s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting"))}),e.addEventListener("pointermove",l=>{l.pointerType!=="touch"&&(r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{const c=e.getBoundingClientRect();!c.width||!c.height||o((l.clientX-c.left)/c.width,(l.clientY-c.top)/c.height,1)}))}),e.addEventListener("pointerleave",l=>{l.pointerType!=="touch"&&a()}),e.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch")return;const c=e.getBoundingClientRect();!c.width||!c.height||o((l.clientX-c.left)/c.width,(l.clientY-c.top)/c.height,.6)},{passive:!0}),e.addEventListener("pointerup",l=>{l.pointerType==="touch"&&a()},{passive:!0}),e.addEventListener("pointercancel",l=>{l.pointerType==="touch"&&a()},{passive:!0})})}function iL(){var re;const i=document.querySelector("[data-product-3d-viewer]");if(!i||i.dataset.viewerBound==="1")return;i.dataset.viewerBound="1";const e=Array.from(i.querySelectorAll("[data-product-3d-mode]")),t=Array.from(i.querySelectorAll("[data-product-3d-fabric]")),n=i.querySelector("[data-product-3d-toggle]"),r=i.querySelector("[data-product-2d-stage]"),s=i.querySelector("[data-product-3d-stage]"),o=i.querySelector("[data-product-3d-canvas]"),a=i.querySelector('[data-product-3d-zoom="in"]'),l=i.querySelector('[data-product-3d-zoom="out"]'),c=i.querySelector("[data-product-3d-spin]"),u=i.querySelector("[data-product-3d-light]"),f=u==null?void 0:u.querySelector("[data-product-3d-light-label]");if(!r||!s||!o)return;const d=Lr(),h=((re=i.querySelector("[data-product-2d-stage] img"))==null?void 0:re.getAttribute("src"))||"";let m=Ys(h||i.dataset.initialImage||"");m==="#"&&(m="");let _=i.dataset.initialColor||"#5E6B3A",p="linen",g=0,x="2d",M=!1,S=!1,E=!0,w=!d,v="warm",y=null,R=null,b=null,I=null,N=null,z=null,L=null,F=null,Y=null,O=null,Z=null,q=null,P=null,j=null,ue=null,De=null,ee=.25,ge=.25,Ae=0,Te=0,ve=4.85,Ie=4.85,We=0,Re=4.85,Ve=!1,Oe=0,te=0,pe=null;const he=new Map;let k=null,Me=null;const qe=performance.now(),Ue=[],ze=[],$e=V=>(Ue.push(V),V),Qe=V=>(ze.push(V),V),B=()=>{R&&b&&z&&!M&&R.render(b,z)},it=V=>{v=V,P&&j&&ue&&De&&(V==="evening"?(P.color.setHex(15722458),P.intensity=.5,j.intensity=1.25,ue.intensity=3.8,De.intensity=3.1,b&&(b.environmentIntensity=.5)):(P.color.setHex(16183526),P.intensity=.9,j.intensity=1.9,ue.intensity=2.5,De.intensity=1.65,b&&(b.environmentIntensity=.84))),u&&(u.dataset.active=V==="evening"?"1":"0",u.setAttribute("aria-pressed",V==="evening"?"true":"false")),f&&(f.textContent=V==="evening"?"إضاءة سهرة":"إضاءة نهارية"),d&&x!=="2d"&&B()},je=V=>{if(!V||M||!k||!O)return;const ae=++g;k.load(V,Q=>{if(M||!O||ae!==g){Q.dispose();return}Z&&Z.dispose(),Q.colorSpace=ln,Z=Q,O.map=Q,O.color.setHex(16777215),O.needsUpdate=!0,(d||x==="2d")&&B()})},Ze=(V,ae)=>{const Q=V/Math.max(ae,1),Pe=Q<.8;Ie=Pe?5.55:4.85,ve=Math.max(3.15,Math.min(6.5,Ie+We)),z&&(z.fov=Pe?44:38,z.aspect=Q,z.updateProjectionMatrix())},xe=()=>{if(!R||!z||M||x==="2d")return;const V=Math.max(o.clientWidth,1),ae=Math.max(o.clientHeight,1);Ze(V,ae),R.setSize(V,ae),d&&(Re=ve,z.position.z=Re,B())},ot=()=>{const V=Array.from(he.values());return V.length<2?null:Math.hypot(V[1].x-V[0].x,V[1].y-V[0].y)},ke=()=>{ge=ee,Te=Ae,Re=ve,z&&(z.position.z=Re),L&&(L.rotation.y=ge,L.rotation.x=Te),F&&(F.rotation.y=ge,F.rotation.x=Te*.6),B()},Ke=V=>{var ae,Q;he.set(V.pointerId,{x:V.clientX,y:V.clientY}),he.size>=2?(Ve=!1,pe=ot()):(Ve=!0,Oe=V.clientX,te=V.clientY,pe=null);try{(Q=R==null?void 0:(ae=R.domElement).setPointerCapture)==null||Q.call(ae,V.pointerId)}catch{}},C=V=>{if(!he.has(V.pointerId))return;if(he.set(V.pointerId,{x:V.clientX,y:V.clientY}),he.size>=2){const Pe=ot();Pe!==null&&pe!==null&&(We=Math.max(-2.1,Math.min(1.65,We-(Pe-pe)*.012)),ve=Math.max(3.15,Math.min(6.5,Ie+We)),d&&ke()),pe=Pe;return}if(!Ve)return;const ae=V.clientX-Oe,Q=V.clientY-te;Oe=V.clientX,te=V.clientY,ee+=ae*.011,Ae=Math.max(-.38,Math.min(.38,Ae+Q*.005)),d&&ke()},T=V=>{var ae,Q;he.delete(V.pointerId),pe=null;try{(Q=R==null?void 0:(ae=R.domElement).releasePointerCapture)==null||Q.call(ae,V.pointerId)}catch{}if(he.size===1){const[Pe]=he.values();Ve=!0,Oe=Pe.x,te=Pe.y}else Ve=!1};function K(){if(!E||S||M||x==="2d"||d){y=null;return}const V=(performance.now()-qe)*.001;!Ve&&w&&(ee+=x==="mannequin"?.0042:.0032),ge+=(ee-ge)*.12,Te+=(Ae-Te)*.12,Re+=(ve-Re)*.12,z&&(z.position.z=Re),L&&L.visible&&(L.rotation.y=ge,L.rotation.x=Te),F&&F.visible&&(F.rotation.y=ge,F.rotation.x=Te*.6,Y==null||Y.update(V,.1)),B(),y=requestAnimationFrame(K)}const _e=()=>{if(R)return!0;try{R=new Gu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return!1}const V=Math.max(o.clientWidth,1),ae=Math.max(o.clientHeight,1);b=new Pl,I=Kp(R),I&&(b.environment=I.texture,b.environmentIntensity=.84),N=TS(),z=new Jn(38,V/ae,.1,40),Ze(V,ae),Re=ve,z.position.set(0,.1,Re),R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),R.setSize(V,ae),R.outputColorSpace=ln,R.toneMapping=Cl,R.toneMappingExposure=1.06,R.domElement.className="w-full h-full block",o.innerHTML="",o.appendChild(R.domElement),P=new zu(16183526,.9),b.add(P),j=new Bu(16774372,1.9),j.position.set(3,4.5,5),b.add(j),ue=new es(14268812,2.5,14),ue.position.set(3.5,2,-2.5),b.add(ue),De=new es(11882543,1.65,14),De.position.set(-3.5,-1.5,2.5),b.add(De);const Q=Qe(new jt({color:14268812,roughness:.2,metalness:.88})),Pe=Qe(new jt({color:2235675,roughness:.4,metalness:.22})),nt=new Be($e(new Di(1.65,1.82,.16,48)),Qe(new Gi({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));nt.position.set(0,-1.62,0),b.add(nt);const et=new Be($e(new Qt(1.68,.03,12,72)),Q);et.rotation.x=Math.PI*.5,et.position.set(0,-1.53,0),b.add(et);const vt=new Be($e(new Qt(1.15,.018,10,60)),Qe(new jt({color:11882543,emissive:11882543,emissiveIntensity:.45})));vt.rotation.x=Math.PI*.5,vt.position.set(0,-1.52,0),b.add(vt);const Ut=new Be($e(new Uu(1.5,3.6,28,1,!0)),Qe(new Fo({color:14268812,transparent:!0,opacity:.05,blending:qo,depthWrite:!1,side:_i})));Ut.position.set(0,.22,0),b.add(Ut),L=new Sn,L.position.set(0,.08,0),L.rotation.y=ge,b.add(L),O=Qe(new jt({color:16183526,roughness:.3,metalness:.05})),q=J2(i.dataset.productTitle||"",i.dataset.productBrand||"",i.dataset.productPrice||"");const Tt=q?Qe(new jt({map:q,roughness:.32,metalness:.16})):null,yt=AS($e,Qe,{width:1.98,height:2.58,brassMat:Q,espressoMat:Pe,photoMat:O,backPlaqueMat:Tt,modelIndex:0});L.add(yt.group),F=new Sn,F.position.set(0,-.02,0),F.visible=!1,b.add(F),Y=$2($e,Qe,N,_,p),Y.group.scale.set(1.2,1.2,1.2),F.add(Y.group);const ht=new Be($e(new Qt(1.12,.016,10,64)),Q);return ht.rotation.set(Math.PI*.42,.25,0),ht.position.y=.05,F.add(ht),k=new qp,je(m),it(v),R.domElement.addEventListener("pointerdown",Ke),R.domElement.addEventListener("pointermove",C),R.domElement.addEventListener("pointerup",T),R.domElement.addEventListener("pointercancel",T),window.addEventListener("resize",xe,{passive:!0}),Me=new IntersectionObserver(Dt=>{var _t;E=!!((_t=Dt[0])!=null&&_t.isIntersecting),E&&x!=="2d"&&!S&&!d&&y===null&&K()},{threshold:.05}),Me.observe(s),!0},oe=n==null?void 0:n.querySelector("[data-product-3d-label]"),ye=V=>{const ae=V==="slab"||V==="mannequin"?V:"2d";if(ae!=="2d"){if(r.classList.add("hidden"),s.classList.remove("hidden"),!_e()){s.classList.add("hidden"),r.classList.remove("hidden"),x="2d";return}x=ae,L&&(L.visible=ae==="slab"),F&&(F.visible=ae==="mannequin"),requestAnimationFrame(()=>{xe(),d?B():y===null&&K()})}else x="2d",y!==null&&(cancelAnimationFrame(y),y=null),s.classList.add("hidden"),r.classList.remove("hidden");e.forEach(Q=>{const nt=(Q.getAttribute("data-product-3d-mode")||"")===x;Q.dataset.active=nt?"1":"0",Q.setAttribute("aria-pressed",nt?"true":"false")}),n&&e.length<=1&&(n.dataset.active=x!=="2d"?"1":"0",n.setAttribute("aria-pressed",x!=="2d"?"true":"false"),oe&&(oe.textContent=x!=="2d"?"العودة لعرض الصور":"معاينة 3D تفاعلية (360°)"))},Ce=e.map(V=>{const ae=()=>{const Q=V.getAttribute("data-product-3d-mode")||"2d";ye(Q)};return V.addEventListener("click",ae),{btn:V,handler:ae}}),J=()=>{e.length>1||ye(x==="2d"?"slab":"2d")};n&&e.length<=1&&n.addEventListener("click",J);const se=()=>{We=Math.max(-2.1,We-.55),ve=Math.max(3.15,Math.min(6.5,Ie+We)),d&&z&&(Re=ve,z.position.z=Re,B())},Ee=()=>{We=Math.min(1.65,We+.55),ve=Math.max(3.15,Math.min(6.5,Ie+We)),d&&z&&(Re=ve,z.position.z=Re,B())},U=()=>{w=!w,c&&(c.dataset.active=w?"1":"0",c.setAttribute("aria-pressed",w?"true":"false"))};c&&(c.dataset.active=w?"1":"0",c.setAttribute("aria-pressed",w?"true":"false"));const X=()=>{it(v==="warm"?"evening":"warm")},$=t.map(V=>{const ae=()=>{const Q=V.getAttribute("data-product-3d-fabric")||"linen";p=Q,t.forEach(Pe=>{const nt=Pe===V;Pe.dataset.active=nt?"1":"0",Pe.setAttribute("aria-pressed",nt?"true":"false")}),Y==null||Y.setFabric(Q),x!=="mannequin"?ye("mannequin"):d&&B()};return V.addEventListener("click",ae),{btn:V,handler:ae}});a==null||a.addEventListener("click",se),l==null||l.addEventListener("click",Ee),c==null||c.addEventListener("click",U),u==null||u.addEventListener("click",X);const fe=V=>{var Q;const ae=Ys(((Q=V.detail)==null?void 0:Q.url)||"");ae==="#"||ae===m||(m=ae,R&&je(m))},ce=V=>{var Q;const ae=(Q=V.detail)==null?void 0:Q.hex;typeof ae=="string"&&ae.trim()&&(_=ae.trim(),Y==null||Y.setColor(_,d),d&&x==="mannequin"&&B())},me=()=>{M||(M=!0,y!==null&&(cancelAnimationFrame(y),y=null),Me==null||Me.disconnect(),Ce.forEach(({btn:V,handler:ae})=>V.removeEventListener("click",ae)),$.forEach(({btn:V,handler:ae})=>V.removeEventListener("click",ae)),n&&e.length<=1&&n.removeEventListener("click",J),a==null||a.removeEventListener("click",se),l==null||l.removeEventListener("click",Ee),c==null||c.removeEventListener("click",U),u==null||u.removeEventListener("click",X),window.removeEventListener("sadeem:product-image-change",fe),window.removeEventListener("sadeem:product-color-change",ce),window.removeEventListener("resize",xe),window.removeEventListener("pagehide",de),window.removeEventListener("pageshow",Se),R&&(R.domElement.removeEventListener("pointerdown",Ke),R.domElement.removeEventListener("pointermove",C),R.domElement.removeEventListener("pointerup",T),R.domElement.removeEventListener("pointercancel",T),Ue.forEach(V=>V.dispose()),ze.forEach(V=>V.dispose()),Z==null||Z.dispose(),q==null||q.dispose(),N==null||N.dispose(),I==null||I.dispose(),R.dispose()))},de=V=>{if(V.persisted){S=!0,y!==null&&(cancelAnimationFrame(y),y=null);return}me()},Se=V=>{V.persisted&&!M&&(S=!1,xe(),x!=="2d"&&E&&!d&&y===null&&K())};window.addEventListener("sadeem:product-image-change",fe),window.addEventListener("sadeem:product-color-change",ce),window.addEventListener("pagehide",de),window.addEventListener("pageshow",Se),window.location.hash==="#stage-3d"&&ye("slab")}function rL(){const i=document.querySelector("[data-atelier-banner-3d]");if(!i||i.dataset.bannerBound==="1"||Lr()||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new Gu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.bannerBound="1";const n=window.matchMedia("(pointer: coarse)").matches,r=new Pl,s=Math.max(i.clientWidth,1),o=Math.max(i.clientHeight,1),a=new Jn(40,s/o,.1,60);a.position.set(0,0,5.8),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(s,o),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement),r.add(new zu(16183526,1.25));const l=new Bu(14268812,1.8);l.position.set(-2,4,4),r.add(l);const c=new Sn;r.add(c);const u=ue=>{ue<768?(c.position.set(0,0,0),c.scale.setScalar(.84),a.position.z=6.4):(c.position.set(-1.55,0,0),c.scale.setScalar(1),a.position.z=5.8)};u(s);const f=new Qt(1.45,.028,14,80),d=new jt({color:14268812,roughness:.28,metalness:.55,transparent:!0,opacity:.72}),h=new Be(f,d);h.rotation.set(Math.PI*.25,Math.PI*.18,0),c.add(h);const m=new Qt(1.1,.018,12,68),_=new jt({color:11882543,roughness:.35,metalness:.3,transparent:!0,opacity:.65}),p=new Be(m,_);p.rotation.set(-Math.PI*.3,-Math.PI*.2,0),c.add(p);const g=32,x=new Float32Array(g*3);for(let ue=0;ue<g;ue+=1){const De=ue/g*Math.PI*2,ee=1.25+ue%4*.45;x[ue*3]=Math.cos(De)*ee,x[ue*3+1]=(ue%7-3)*.35,x[ue*3+2]=Math.sin(De)*.6}const M=new Gn;M.setAttribute("position",new or(x,3));const S=new kp({color:14268812,size:.048,transparent:!0,opacity:.6}),E=new Zx(M,S);c.add(E);let w=0,v=0,y=0,R=0,b=!0,I=!1,N=!1;const z=performance.now(),L=ue=>{!b||n||I||(w=(ue.clientX/window.innerWidth-.5)*2,v=(ue.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",L,{passive:!0});const F=()=>{!b||!n||I||(v=Math.max(-.85,Math.min(.85,window.scrollY%600/300-.6)))};n&&window.addEventListener("scroll",F,{passive:!0});const Y=()=>{if(N||getComputedStyle(i).display==="none")return;const ue=Math.max(i.clientWidth,1),De=Math.max(i.clientHeight,1);a.aspect=ue/De,a.updateProjectionMatrix(),u(ue),e.setSize(ue,De)};window.addEventListener("resize",Y,{passive:!0});const O=new IntersectionObserver(ue=>{var De;b=!!((De=ue[0])!=null&&De.isIntersecting),b&&!I&&!N&&t===null&&j()},{threshold:.05});O.observe(i);const Z=()=>{N||(N=!0,t!==null&&(cancelAnimationFrame(t),t=null),O.disconnect(),window.removeEventListener("pointermove",L),window.removeEventListener("scroll",F),window.removeEventListener("resize",Y),window.removeEventListener("pagehide",q),window.removeEventListener("pageshow",P),f.dispose(),d.dispose(),m.dispose(),_.dispose(),M.dispose(),S.dispose(),e.dispose())},q=ue=>{if(ue.persisted){I=!0,t!==null&&(cancelAnimationFrame(t),t=null);return}Z()},P=ue=>{ue.persisted&&!N&&(I=!1,Y(),b&&t===null&&j())};window.addEventListener("pagehide",q),window.addEventListener("pageshow",P);function j(){if(!b||I||N){t=null;return}const ue=(performance.now()-z)*.001;y+=(w-y)*.05,R+=(v-R)*.05,h.rotation.z=ue*.14+y*.25,p.rotation.z=-ue*.18-R*.2,c.rotation.y=y*.18,c.rotation.x=-R*.12,E.rotation.y=ue*.08,e.render(r,a),t=requestAnimationFrame(j)}j()}function sL(){if(Lr())return;const i=document.querySelector("[data-runway-coverflow]");if(!i||i.dataset.coverflowBound==="1")return;i.dataset.coverflowBound="1";const e=Array.from(i.querySelectorAll("[data-coverflow-item]"));if(!e.length)return;let t=null;const n=()=>{t=null;const s=i.getBoundingClientRect();if(!s.width)return;const o=s.width<640,a=s.left+s.width*.5,l=Math.max(s.width*.54,1);e.forEach(c=>{const u=c.getBoundingClientRect(),d=(u.left+u.width*.5-a)/l,h=Math.max(-1,Math.min(1,d)),m=Math.abs(h),_=-h*(o?8.5:12),p=(1-m)*(o?16:22)-8,g=1-m*.055;c.style.transform=`perspective(1200px) rotateY(${_.toFixed(2)}deg) translateZ(${p.toFixed(1)}px) scale(${g.toFixed(3)})`})},r=()=>{t===null&&(t=requestAnimationFrame(n))};i.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r,{passive:!0}),window.addEventListener("pagehide",s=>{s.persisted||(i.removeEventListener("scroll",r),window.removeEventListener("resize",r),t!==null&&cancelAnimationFrame(t))},{once:!0}),n()}function oL(){const i=document.querySelector("[data-shop-3d-stage]");if(!i||i.dataset.shopRunwayBound==="1")return;i.dataset.shopRunwayBound="1";const e=i.querySelector("[data-shop-3d-canvas]"),t=i.querySelector("[data-shop-3d-fallback]"),n=Array.from(i.querySelectorAll("[data-shop-3d-item]")),r=i.querySelector("[data-shop-3d-prev]"),s=i.querySelector("[data-shop-3d-next]"),o=i.querySelector("[data-shop-3d-title]"),a=i.querySelector("[data-shop-3d-price]"),l=i.querySelector("[data-shop-3d-link]"),c=i.querySelector("[data-shop-3d-counter]"),u=n.map(X=>({title:X.dataset.title||"",price:X.dataset.price||"",image:X.dataset.image||"",url:X.dataset.url||"#"}));if(!e||!u.length)return;const f=Lr(),d=u.length,h=Math.PI*2/d;let m=0;const _=X=>{const $=(X%d+d)%d;m=$;const fe=u[$];n.forEach((me,de)=>{const Se=de===$;me.dataset.active=Se?"1":"0",me.setAttribute("aria-pressed",Se?"true":"false")}),o&&(o.textContent=fe.title),a&&(a.textContent=fe.price),l&&l.setAttribute("href",Ys(fe.url)),c&&(c.textContent=`${String($+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`);const ce=t==null?void 0:t.querySelector("img");ce&&t&&!t.classList.contains("hidden")&&(fe.image&&(ce.src=fe.image),ce.alt=fe.title)};_(0);let p;try{p=new Gu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{n.forEach((X,$)=>X.addEventListener("click",()=>_($))),r==null||r.addEventListener("click",()=>_(m-1)),s==null||s.addEventListener("click",()=>_(m+1));return}t&&t.classList.add("hidden");const g=new Pl,x=Kp(p);x&&(g.environment=x.texture,g.environmentIntensity=.8);const M=TS(),S=Math.max(e.clientWidth,1),E=Math.max(e.clientHeight,1),w=new Jn(39,S/E,.1,45);let v=S<540?6.8:5.75;w.position.set(0,.42,v),w.lookAt(0,.04,0),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),p.setSize(S,E),p.outputColorSpace=ln,p.toneMapping=Cl,p.toneMappingExposure=1.06,p.domElement.className="w-full h-full block",e.innerHTML="",e.appendChild(p.domElement),g.add(new zu(16183526,.88));const y=new Bu(16774372,1.85);y.position.set(2.5,5,5.5),g.add(y);const R=new es(11882543,2.3,14);R.position.set(-3.8,1.2,2.2),g.add(R);const b=new es(14268812,2.4,14);b.position.set(3.8,1.8,-1.5),g.add(b);const I=[],N=[],z=[],L=X=>(I.push(X),X),F=X=>(N.push(X),X),Y=F(new jt({color:14268812,roughness:.2,metalness:.88})),O=F(new jt({color:2235675,roughness:.42,metalness:.2})),Z=new Be(L(new Di(3,3.2,.22,56)),F(new Gi({color:1775381,roughness:.16,metalness:.25,clearcoat:.65})));Z.position.y=-1.45,g.add(Z);const q=new Be(L(new Qt(3.04,.036,14,84)),Y);q.rotation.x=Math.PI*.5,q.position.y=-1.33,g.add(q);const P=K2(L,F,M,{width:8.8,height:4.2,segX:S<540?20:38,segY:S<540?10:16,initialHex:"#B5502F"});P.mesh.position.set(0,.15,-2.1),g.add(P.mesh);const j=new Sn;j.position.set(-1.32,0,1.48),g.add(j);const ue=F(new Gi({color:11882543,roughness:.24,metalness:.45,clearcoat:.85,clearcoatRoughness:.12,sheen:.6})),De=new Be(L(new Fu(.46,0)),ue);j.add(De);const ee=new Be(L(new Qt(.7,.02,12,56)),Y);ee.rotation.set(Math.PI*.32,Math.PI*.2,0),j.add(ee);const ge=new Be(L(new Qt(.86,.015,10,56)),Y);ge.rotation.set(-Math.PI*.28,Math.PI*.4,0),j.add(ge);const Ae=new Be(L(new Qt(.62,.02,12,48)),Y);Ae.rotation.x=Math.PI*.5,Ae.position.set(-1.32,-1.32,1.48),g.add(Ae);const Te=new Sn;Te.position.set(.34,.06,-.22),g.add(Te);const ve=(X,$)=>{const fe=X/Math.max($,1);X<640?(v=7.25,w.fov=44,w.position.set(0,.36,v),Te.position.set(0,-.05,-.15),j.position.set(-1.12,.82,.45),j.scale.setScalar(.62),Ae.visible=!1,Z.scale.setScalar(.9)):(v=5.75,w.fov=39,w.position.set(0,.42,v),Te.position.set(.34,.06,-.22),j.position.set(-1.32,0,1.48),j.scale.setScalar(1),Ae.visible=!0,Z.scale.setScalar(1)),w.aspect=fe,w.updateProjectionMatrix(),w.lookAt(0,.04,0)};ve(S,E);const Ie=2.12,We=new Be(L(new Qt(Ie,.036,14,84)),Y);We.rotation.x=Math.PI*.5,We.position.y=1.24,Te.add(We);const Re=new qp,Ve=[],Oe=[];let te=!1,pe=!1,he=!0,k=null;const Me=performance.now(),qe=()=>{te||p.render(g,w)};u.forEach((X,$)=>{const fe=$*h,ce=new Sn;ce.position.set(Math.sin(fe)*Ie,0,Math.cos(fe)*Ie),ce.rotation.y=fe;const me=new Sn;me.position.set(0,1.24,0),ce.add(me);const de=F(new jt({color:16183526,roughness:.3,metalness:.05}));X.image&&Re.load(X.image,re=>{if(te){re.dispose();return}re.colorSpace=ln,z.push(re),de.map=re,de.color.setHex(16777215),de.needsUpdate=!0,f&&qe()});const Se=AS(L,F,{width:1.48,height:1.94,brassMat:Y,espressoMat:O,photoMat:de,modelIndex:$,withHook:!0});Se.group.position.set(0,-1.24,0),me.add(Se.group),Oe.push(me),Ve.push(...Se.hitMeshes),Te.add(ce)});let Ue=0,ze=0,$e=!1,Qe=0,B=0,it=!1;const je=["#B5502F","#5E6B3A","#D9B98C","#4A362C","#B5502F"];let Ze=new rt("#B5502F");const xe=new pS,ot=new Ne,ke=X=>{const $=(X%d+d)%d,fe=-$*h;Ue+=Y2(fe,Ue),_($);const ce=je[$%je.length];Ze.set(ce),P.setColor(ce,f),f&&(ue.color.copy(Ze),ze=Ue,Te.rotation.y=ze,qe())},Ke=n.map((X,$)=>{const fe=()=>{it=!0,ke($)};return X.addEventListener("click",fe),{btn:X,handler:fe}}),C=()=>{it=!0,ke(m-1)},T=()=>{it=!0,ke(m+1)};r==null||r.addEventListener("click",C),s==null||s.addEventListener("click",T);const K=X=>{var $,fe;$e=!0,it=!0,Qe=X.clientX,B=0,(fe=($=p.domElement).setPointerCapture)==null||fe.call($,X.pointerId)},_e=X=>{if(!$e)return;const $=X.clientX-Qe;Qe=X.clientX,B+=Math.abs($);const fe=X.pointerType==="touch"?.012:.009;Ue+=$*fe,f&&(ze=Ue,Te.rotation.y=ze,qe())},oe=X=>{var $,fe,ce,me,de,Se;if($e){if($e=!1,(fe=($=p.domElement).releasePointerCapture)==null||fe.call($,X.pointerId),B<7){const re=p.domElement.getBoundingClientRect();if(re.width&&re.height){ot.x=(X.clientX-re.left)/re.width*2-1,ot.y=-((X.clientY-re.top)/re.height)*2+1,xe.setFromCamera(ot,w);const ae=(de=(me=(ce=xe.intersectObjects(Ve,!1)[0])==null?void 0:ce.object)==null?void 0:me.userData)==null?void 0:de.modelIndex;if(typeof ae=="number"){if(ae===m){const Q=Ys((Se=u[m])==null?void 0:Se.url);Q!=="#"&&(window.location.href=Q)}else ke(ae);return}}}ke(Math.round(-Ue/h))}};p.domElement.addEventListener("pointerdown",K),p.domElement.addEventListener("pointermove",_e),p.domElement.addEventListener("pointerup",oe),p.domElement.addEventListener("pointercancel",oe);const ye=()=>{if(te)return;const X=Math.max(e.clientWidth,1),$=Math.max(e.clientHeight,1);ve(X,$),p.setSize(X,$),f&&qe()};window.addEventListener("resize",ye,{passive:!0});const Ce=new IntersectionObserver(X=>{var $;he=!!(($=X[0])!=null&&$.isIntersecting),he&&!pe&&!f&&!te&&k===null&&U()},{threshold:.05});Ce.observe(i);const J=()=>{te||(te=!0,k!==null&&(cancelAnimationFrame(k),k=null),Ce.disconnect(),Ke.forEach(({btn:X,handler:$})=>X.removeEventListener("click",$)),r==null||r.removeEventListener("click",C),s==null||s.removeEventListener("click",T),p.domElement.removeEventListener("pointerdown",K),p.domElement.removeEventListener("pointermove",_e),p.domElement.removeEventListener("pointerup",oe),p.domElement.removeEventListener("pointercancel",oe),window.removeEventListener("resize",ye),window.removeEventListener("pagehide",se),window.removeEventListener("pageshow",Ee),I.forEach(X=>X.dispose()),N.forEach(X=>X.dispose()),z.forEach(X=>X.dispose()),M==null||M.dispose(),x==null||x.dispose(),p.dispose())},se=X=>{if(X.persisted){pe=!0,k!==null&&(cancelAnimationFrame(k),k=null);return}J()},Ee=X=>{X.persisted&&!te&&(pe=!1,ye(),he&&!f&&k===null&&U())};if(window.addEventListener("pagehide",se),window.addEventListener("pageshow",Ee),f){qe();return}function U(){if(!he||pe||te){k=null;return}const X=(performance.now()-Me)*.001;if(!$e&&!it){Ue-=.0024;const ce=(Math.round(-Ue/h)%d+d)%d;if(ce!==m){_(ce);const me=je[ce%je.length];Ze.set(me),P.setColor(me)}}const $=ze;ze+=(Ue-ze)*.1;const fe=Math.max(-.08,Math.min(.08,ze-$));Te.rotation.y=ze,Oe.forEach((ce,me)=>{ce.rotation.z=fe*4.5+Math.sin(X*1.9+me*1.2)*.032}),ue.color.lerp(Ze,.06),De.rotation.y=X*.72,De.rotation.x=Math.sin(X*.85)*.25,j.position.y=Math.sin(X*1.55)*.06,ee.rotation.y=-X*.95,ge.rotation.x=X*.78,P.update(X,0,0),p.render(g,w),k=requestAnimationFrame(U)}U()}function aL(){const i=document.querySelector("[data-outfit-studio]");if(!i||i.dataset.studioBound==="1")return;i.dataset.studioBound="1";const e=Lr(),t=window.matchMedia("(pointer: coarse)").matches,n=Array.from(i.querySelectorAll("[data-outfit-model]")),r=Array.from(i.querySelectorAll("[data-outfit-card]")),s=Array.from(i.querySelectorAll("[data-outfit-mobile-card]")),o=Array.from(i.querySelectorAll("[data-outfit-size]")),a=i.querySelector('[data-outfit-parallax="left"]'),l=i.querySelector('[data-outfit-parallax="right"]'),c=i.querySelector("[data-outfit-active-thumb]"),u=i.querySelector("[data-outfit-active-title]"),f=i.querySelector("[data-outfit-active-link]");if(!n.length)return;const d=n.length,h=[...r,...s];let m=0,_=!1,p=null;const g=v=>{const y=(v%d+d)%d;m=y,n.forEach((b,I)=>{b.dataset.active=I===y?"1":"0"});let R=null;h.forEach(b=>{const N=Number(b.dataset.outfitCard??b.dataset.outfitMobileCard)===y;b.dataset.active=N?"1":"0",b.setAttribute("aria-pressed",N?"true":"false"),N&&!R&&(R=b.dataset)}),R&&(c&&R.garment&&(c.src=R.garment,c.alt=R.title||""),u&&R.title&&(u.textContent=R.title),f&&R.url&&f.setAttribute("href",Ys(R.url)))},x=()=>{p!==null&&(window.clearInterval(p),p=null)},M=()=>{x(),!(e||document.hidden)&&(p=window.setInterval(()=>{_||document.hidden||g((m+1)%d)},1800))};h.forEach(v=>{const y=Number(v.dataset.outfitCard??v.dataset.outfitMobileCard);v.addEventListener("pointerenter",()=>{Number.isNaN(y)||(_=!0,g(y))}),v.addEventListener("pointerleave",()=>{_=!1}),v.addEventListener("click",()=>{Number.isNaN(y)||(g(y),M())})}),o.forEach(v=>{v.addEventListener("click",()=>{o.forEach(y=>{const R=y===v;y.dataset.active=R?"1":"0",y.setAttribute("aria-pressed",R?"true":"false")})})});const S=()=>{_=!1,a&&(a.style.transform=""),l&&(l.style.transform="")},E=v=>{if(t||e)return;const y=i.getBoundingClientRect();if(!y.width||!y.height)return;const R=(v.clientX-y.left)/y.width-.5,b=(v.clientY-y.top)/y.height-.5;a&&(a.style.transform=`translate3d(${(R*-16).toFixed(1)}px, calc(-50% + ${(b*-8).toFixed(1)}px), 0)`),l&&(l.style.transform=`translate3d(${(R*16).toFixed(1)}px, calc(-50% + ${(b*-8).toFixed(1)}px), 0)`)};i.addEventListener("pointerleave",S,{passive:!0}),i.addEventListener("pointermove",E,{passive:!0});const w=()=>{document.hidden?x():M()};document.addEventListener("visibilitychange",w),window.addEventListener("pagehide",()=>{x(),i.removeEventListener("pointerleave",S),i.removeEventListener("pointermove",E),document.removeEventListener("visibilitychange",w)},{once:!0}),g(0),M()}function lL(){aL(),Q2(),iL(),oL(),rL(),nL(),sL(),eL(),tL(),j2(),ct.sort(),ct.refresh()}window.Alpine=Qd;window.gsap=qt;Jb(Qd);Qd.start();function bg(){if(lL(),Zb(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&qt.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&qt.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})}document.readyState!=="loading"?bg():document.addEventListener("DOMContentLoaded",bg,{once:!0});
