function A_(i,e){return function(){return i.apply(e,arguments)}}const{toString:vv}=Object.prototype,{getPrototypeOf:Wd}=Object,Hc=(i=>e=>{const t=vv.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),ki=i=>(i=i.toLowerCase(),e=>Hc(e)===i),Gc=i=>e=>typeof e===i,{isArray:Na}=Array,Po=Gc("undefined");function Sv(i){return i!==null&&!Po(i)&&i.constructor!==null&&!Po(i.constructor)&&vi(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const R_=ki("ArrayBuffer");function Mv(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&R_(i.buffer),e}const yv=Gc("string"),vi=Gc("function"),C_=Gc("number"),Vc=i=>i!==null&&typeof i=="object",Ev=i=>i===!0||i===!1,$l=i=>{if(Hc(i)!=="object")return!1;const e=Wd(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},bv=ki("Date"),Tv=ki("File"),wv=ki("Blob"),Av=ki("FileList"),Rv=i=>Vc(i)&&vi(i.pipe),Cv=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||vi(i.append)&&((e=Hc(i))==="formdata"||e==="object"&&vi(i.toString)&&i.toString()==="[object FormData]"))},Pv=ki("URLSearchParams"),[Lv,Dv,Iv,Nv]=["ReadableStream","Request","Response","Headers"].map(ki),Uv=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Ko(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),Na(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),a=s.length;let o;for(n=0;n<a;n++)o=s[n],e.call(null,i[o],o,i)}}function P_(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const _s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,L_=i=>!Po(i)&&i!==_s;function lf(){const{caseless:i}=L_(this)&&this||{},e={},t=(n,r)=>{const s=i&&P_(e,r)||r;$l(e[s])&&$l(n)?e[s]=lf(e[s],n):$l(n)?e[s]=lf({},n):Na(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&Ko(arguments[n],t);return e}const Ov=(i,e,t,{allOwnKeys:n}={})=>(Ko(e,(r,s)=>{t&&vi(r)?i[s]=A_(r,t):i[s]=r},{allOwnKeys:n}),i),Fv=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),Bv=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},zv=(i,e,t,n)=>{let r,s,a;const o={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)a=r[s],(!n||n(a,i,e))&&!o[a]&&(e[a]=i[a],o[a]=!0);i=t!==!1&&Wd(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},kv=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},Hv=i=>{if(!i)return null;if(Na(i))return i;let e=i.length;if(!C_(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},Gv=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&Wd(Uint8Array)),Vv=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},Wv=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},Xv=ki("HTMLFormElement"),qv=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),hp=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),Yv=ki("RegExp"),D_=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};Ko(t,(r,s)=>{let a;(a=e(r,s,i))!==!1&&(n[s]=a||r)}),Object.defineProperties(i,n)},$v=i=>{D_(i,(e,t)=>{if(vi(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(vi(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Kv=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return Na(i)?n(i):n(String(i).split(e)),t},Zv=()=>{},Jv=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function Qv(i){return!!(i&&vi(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const jv=i=>{const e=new Array(10),t=(n,r)=>{if(Vc(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=Na(n)?[]:{};return Ko(n,(a,o)=>{const l=t(a,r+1);!Po(l)&&(s[o]=l)}),e[r]=void 0,s}}return n};return t(i,0)},eS=ki("AsyncFunction"),tS=i=>i&&(Vc(i)||vi(i))&&vi(i.then)&&vi(i.catch),I_=((i,e)=>i?setImmediate:e?((t,n)=>(_s.addEventListener("message",({source:r,data:s})=>{r===_s&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),_s.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",vi(_s.postMessage)),nS=typeof queueMicrotask<"u"?queueMicrotask.bind(_s):typeof process<"u"&&process.nextTick||I_,te={isArray:Na,isArrayBuffer:R_,isBuffer:Sv,isFormData:Cv,isArrayBufferView:Mv,isString:yv,isNumber:C_,isBoolean:Ev,isObject:Vc,isPlainObject:$l,isReadableStream:Lv,isRequest:Dv,isResponse:Iv,isHeaders:Nv,isUndefined:Po,isDate:bv,isFile:Tv,isBlob:wv,isRegExp:Yv,isFunction:vi,isStream:Rv,isURLSearchParams:Pv,isTypedArray:Gv,isFileList:Av,forEach:Ko,merge:lf,extend:Ov,trim:Uv,stripBOM:Fv,inherits:Bv,toFlatObject:zv,kindOf:Hc,kindOfTest:ki,endsWith:kv,toArray:Hv,forEachEntry:Vv,matchAll:Wv,isHTMLForm:Xv,hasOwnProperty:hp,hasOwnProp:hp,reduceDescriptors:D_,freezeMethods:$v,toObjectSet:Kv,toCamelCase:qv,noop:Zv,toFiniteNumber:Jv,findKey:P_,global:_s,isContextDefined:L_,isSpecCompliantForm:Qv,toJSONObject:jv,isAsyncFn:eS,isThenable:tS,setImmediate:I_,asap:nS};function Ze(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}te.inherits(Ze,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:te.toJSONObject(this.config),code:this.code,status:this.status}}});const N_=Ze.prototype,U_={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{U_[i]={value:i}});Object.defineProperties(Ze,U_);Object.defineProperty(N_,"isAxiosError",{value:!0});Ze.from=(i,e,t,n,r,s)=>{const a=Object.create(N_);return te.toFlatObject(i,a,function(l){return l!==Error.prototype},o=>o!=="isAxiosError"),Ze.call(a,i.message,e,t,n,r),a.cause=i,a.name=i.name,s&&Object.assign(a,s),a};const iS=null;function cf(i){return te.isPlainObject(i)||te.isArray(i)}function O_(i){return te.endsWith(i,"[]")?i.slice(0,-2):i}function pp(i,e,t){return i?i.concat(e).map(function(r,s){return r=O_(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function rS(i){return te.isArray(i)&&!i.some(cf)}const sS=te.toFlatObject(te,{},null,function(e){return/^is[A-Z]/.test(e)});function Wc(i,e,t){if(!te.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=te.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(g,p){return!te.isUndefined(p[g])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,a=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&te.isSpecCompliantForm(e);if(!te.isFunction(r))throw new TypeError("visitor must be a function");function c(m){if(m===null)return"";if(te.isDate(m))return m.toISOString();if(!l&&te.isBlob(m))throw new Ze("Blob is not supported. Use a Buffer instead.");return te.isArrayBuffer(m)||te.isTypedArray(m)?l&&typeof Blob=="function"?new Blob([m]):Buffer.from(m):m}function u(m,g,p){let _=m;if(m&&!p&&typeof m=="object"){if(te.endsWith(g,"{}"))g=n?g:g.slice(0,-2),m=JSON.stringify(m);else if(te.isArray(m)&&rS(m)||(te.isFileList(m)||te.endsWith(g,"[]"))&&(_=te.toArray(m)))return g=O_(g),_.forEach(function(T,S){!(te.isUndefined(T)||T===null)&&e.append(a===!0?pp([g],S,s):a===null?g:g+"[]",c(T))}),!1}return cf(m)?!0:(e.append(pp(p,g,s),c(m)),!1)}const d=[],f=Object.assign(sS,{defaultVisitor:u,convertValue:c,isVisitable:cf});function h(m,g){if(!te.isUndefined(m)){if(d.indexOf(m)!==-1)throw Error("Circular reference detected in "+g.join("."));d.push(m),te.forEach(m,function(_,v){(!(te.isUndefined(_)||_===null)&&r.call(e,_,te.isString(v)?v.trim():v,g,f))===!0&&h(_,g?g.concat(v):[v])}),d.pop()}}if(!te.isObject(i))throw new TypeError("data must be an object");return h(i),e}function mp(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Xd(i,e){this._pairs=[],i&&Wc(i,this,e)}const F_=Xd.prototype;F_.append=function(e,t){this._pairs.push([e,t])};F_.toString=function(e){const t=e?function(n){return e.call(this,n,mp)}:mp;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function aS(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function B_(i,e,t){if(!e)return i;const n=t&&t.encode||aS;te.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=te.isURLSearchParams(e)?e.toString():new Xd(e,t).toString(n),s){const a=i.indexOf("#");a!==-1&&(i=i.slice(0,a)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class _p{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){te.forEach(this.handlers,function(n){n!==null&&e(n)})}}const z_={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},oS=typeof URLSearchParams<"u"?URLSearchParams:Xd,lS=typeof FormData<"u"?FormData:null,cS=typeof Blob<"u"?Blob:null,uS={isBrowser:!0,classes:{URLSearchParams:oS,FormData:lS,Blob:cS},protocols:["http","https","file","blob","url","data"]},qd=typeof window<"u"&&typeof document<"u",uf=typeof navigator=="object"&&navigator||void 0,fS=qd&&(!uf||["ReactNative","NativeScript","NS"].indexOf(uf.product)<0),dS=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",hS=qd&&window.location.href||"http://localhost",pS=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:qd,hasStandardBrowserEnv:fS,hasStandardBrowserWebWorkerEnv:dS,navigator:uf,origin:hS},Symbol.toStringTag,{value:"Module"})),In={...pS,...uS};function mS(i,e){return Wc(i,new In.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return In.isNode&&te.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function _S(i){return te.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function gS(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function k_(i){function e(t,n,r,s){let a=t[s++];if(a==="__proto__")return!0;const o=Number.isFinite(+a),l=s>=t.length;return a=!a&&te.isArray(r)?r.length:a,l?(te.hasOwnProp(r,a)?r[a]=[r[a],n]:r[a]=n,!o):((!r[a]||!te.isObject(r[a]))&&(r[a]=[]),e(t,n,r[a],s)&&te.isArray(r[a])&&(r[a]=gS(r[a])),!o)}if(te.isFormData(i)&&te.isFunction(i.entries)){const t={};return te.forEachEntry(i,(n,r)=>{e(_S(n),r,t,0)}),t}return null}function xS(i,e,t){if(te.isString(i))try{return(e||JSON.parse)(i),te.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const Zo={transitional:z_,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=te.isObject(e);if(s&&te.isHTMLForm(e)&&(e=new FormData(e)),te.isFormData(e))return r?JSON.stringify(k_(e)):e;if(te.isArrayBuffer(e)||te.isBuffer(e)||te.isStream(e)||te.isFile(e)||te.isBlob(e)||te.isReadableStream(e))return e;if(te.isArrayBufferView(e))return e.buffer;if(te.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let o;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return mS(e,this.formSerializer).toString();if((o=te.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return Wc(o?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),xS(e)):e}],transformResponse:[function(e){const t=this.transitional||Zo.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(te.isResponse(e)||te.isReadableStream(e))return e;if(e&&te.isString(e)&&(n&&!this.responseType||r)){const a=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(o){if(a)throw o.name==="SyntaxError"?Ze.from(o,Ze.ERR_BAD_RESPONSE,this,null,this.response):o}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:In.classes.FormData,Blob:In.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};te.forEach(["delete","get","head","post","put","patch"],i=>{Zo.headers[i]={}});const vS=te.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),SS=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(a){r=a.indexOf(":"),t=a.substring(0,r).trim().toLowerCase(),n=a.substring(r+1).trim(),!(!t||e[t]&&vS[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},gp=Symbol("internals");function qa(i){return i&&String(i).trim().toLowerCase()}function Kl(i){return i===!1||i==null?i:te.isArray(i)?i.map(Kl):String(i)}function MS(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const yS=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function lu(i,e,t,n,r){if(te.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!te.isString(e)){if(te.isString(n))return e.indexOf(n)!==-1;if(te.isRegExp(n))return n.test(e)}}function ES(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function bS(i,e){const t=te.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,a){return this[n].call(this,e,r,s,a)},configurable:!0})})}let ni=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(o,l,c){const u=qa(l);if(!u)throw new Error("header name must be a non-empty string");const d=te.findKey(r,u);(!d||r[d]===void 0||c===!0||c===void 0&&r[d]!==!1)&&(r[d||l]=Kl(o))}const a=(o,l)=>te.forEach(o,(c,u)=>s(c,u,l));if(te.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(te.isString(e)&&(e=e.trim())&&!yS(e))a(SS(e),t);else if(te.isHeaders(e))for(const[o,l]of e.entries())s(l,o,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=qa(e),e){const n=te.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return MS(r);if(te.isFunction(t))return t.call(this,r,n);if(te.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=qa(e),e){const n=te.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||lu(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(a){if(a=qa(a),a){const o=te.findKey(n,a);o&&(!t||lu(n,n[o],o,t))&&(delete n[o],r=!0)}}return te.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||lu(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return te.forEach(this,(r,s)=>{const a=te.findKey(n,s);if(a){t[a]=Kl(r),delete t[s];return}const o=e?ES(s):String(s).trim();o!==s&&delete t[s],t[o]=Kl(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return te.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&te.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[gp]=this[gp]={accessors:{}}).accessors,r=this.prototype;function s(a){const o=qa(a);n[o]||(bS(r,a),n[o]=!0)}return te.isArray(e)?e.forEach(s):s(e),this}};ni.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);te.reduceDescriptors(ni.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});te.freezeMethods(ni);function cu(i,e){const t=this||Zo,n=e||t,r=ni.from(n.headers);let s=n.data;return te.forEach(i,function(o){s=o.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function H_(i){return!!(i&&i.__CANCEL__)}function Ua(i,e,t){Ze.call(this,i??"canceled",Ze.ERR_CANCELED,e,t),this.name="CanceledError"}te.inherits(Ua,Ze,{__CANCEL__:!0});function G_(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new Ze("Request failed with status code "+t.status,[Ze.ERR_BAD_REQUEST,Ze.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function TS(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function wS(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,a;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];a||(a=c),t[r]=l,n[r]=c;let d=s,f=0;for(;d!==r;)f+=t[d++],d=d%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-a<e)return;const h=u&&c-u;return h?Math.round(f*1e3/h):void 0}}function AS(i,e){let t=0,n=1e3/e,r,s;const a=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),d=u-t;d>=n?a(c,u):(r=c,s||(s=setTimeout(()=>{s=null,a(r)},n-d)))},()=>r&&a(r)]}const mc=(i,e,t=3)=>{let n=0;const r=wS(50,250);return AS(s=>{const a=s.loaded,o=s.lengthComputable?s.total:void 0,l=a-n,c=r(l),u=a<=o;n=a;const d={loaded:a,total:o,progress:o?a/o:void 0,bytes:l,rate:c||void 0,estimated:c&&o&&u?(o-a)/c:void 0,event:s,lengthComputable:o!=null,[e?"download":"upload"]:!0};i(d)},t)},xp=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},vp=i=>(...e)=>te.asap(()=>i(...e)),RS=In.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,In.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(In.origin),In.navigator&&/(msie|trident)/i.test(In.navigator.userAgent)):()=>!0,CS=In.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const a=[i+"="+encodeURIComponent(e)];te.isNumber(t)&&a.push("expires="+new Date(t).toGMTString()),te.isString(n)&&a.push("path="+n),te.isString(r)&&a.push("domain="+r),s===!0&&a.push("secure"),document.cookie=a.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function PS(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function LS(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function V_(i,e,t){let n=!PS(e);return i&&n||t==!1?LS(i,e):e}const Sp=i=>i instanceof ni?{...i}:i;function Is(i,e){e=e||{};const t={};function n(c,u,d,f){return te.isPlainObject(c)&&te.isPlainObject(u)?te.merge.call({caseless:f},c,u):te.isPlainObject(u)?te.merge({},u):te.isArray(u)?u.slice():u}function r(c,u,d,f){if(te.isUndefined(u)){if(!te.isUndefined(c))return n(void 0,c,d,f)}else return n(c,u,d,f)}function s(c,u){if(!te.isUndefined(u))return n(void 0,u)}function a(c,u){if(te.isUndefined(u)){if(!te.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function o(c,u,d){if(d in e)return n(c,u);if(d in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,responseEncoding:a,validateStatus:o,headers:(c,u,d)=>r(Sp(c),Sp(u),d,!0)};return te.forEach(Object.keys(Object.assign({},i,e)),function(u){const d=l[u]||r,f=d(i[u],e[u],u);te.isUndefined(f)&&d!==o||(t[u]=f)}),t}const W_=i=>{const e=Is({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:a,auth:o}=e;e.headers=a=ni.from(a),e.url=B_(V_(e.baseURL,e.url),i.params,i.paramsSerializer),o&&a.set("Authorization","Basic "+btoa((o.username||"")+":"+(o.password?unescape(encodeURIComponent(o.password)):"")));let l;if(te.isFormData(t)){if(In.hasStandardBrowserEnv||In.hasStandardBrowserWebWorkerEnv)a.setContentType(void 0);else if((l=a.getContentType())!==!1){const[c,...u]=l?l.split(";").map(d=>d.trim()).filter(Boolean):[];a.setContentType([c||"multipart/form-data",...u].join("; "))}}if(In.hasStandardBrowserEnv&&(n&&te.isFunction(n)&&(n=n(e)),n||n!==!1&&RS(e.url))){const c=r&&s&&CS.read(s);c&&a.set(r,c)}return e},DS=typeof XMLHttpRequest<"u",IS=DS&&function(i){return new Promise(function(t,n){const r=W_(i);let s=r.data;const a=ni.from(r.headers).normalize();let{responseType:o,onUploadProgress:l,onDownloadProgress:c}=r,u,d,f,h,m;function g(){h&&h(),m&&m(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function _(){if(!p)return;const T=ni.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),E={data:!o||o==="text"||o==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:T,config:i,request:p};G_(function(x){t(x),g()},function(x){n(x),g()},E),p=null}"onloadend"in p?p.onloadend=_:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(_)},p.onabort=function(){p&&(n(new Ze("Request aborted",Ze.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new Ze("Network Error",Ze.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const E=r.transitional||z_;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new Ze(S,E.clarifyTimeoutError?Ze.ETIMEDOUT:Ze.ECONNABORTED,i,p)),p=null},s===void 0&&a.setContentType(null),"setRequestHeader"in p&&te.forEach(a.toJSON(),function(S,E){p.setRequestHeader(E,S)}),te.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),o&&o!=="json"&&(p.responseType=r.responseType),c&&([f,m]=mc(c,!0),p.addEventListener("progress",f)),l&&p.upload&&([d,h]=mc(l),p.upload.addEventListener("progress",d),p.upload.addEventListener("loadend",h)),(r.cancelToken||r.signal)&&(u=T=>{p&&(n(!T||T.type?new Ua(null,i,p):T),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const v=TS(r.url);if(v&&In.protocols.indexOf(v)===-1){n(new Ze("Unsupported protocol "+v+":",Ze.ERR_BAD_REQUEST,i));return}p.send(s||null)})},NS=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,o();const u=c instanceof Error?c:this.reason;n.abort(u instanceof Ze?u:new Ua(u instanceof Error?u.message:u))}};let a=e&&setTimeout(()=>{a=null,s(new Ze(`timeout ${e} of ms exceeded`,Ze.ETIMEDOUT))},e);const o=()=>{i&&(a&&clearTimeout(a),a=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>te.asap(o),l}},US=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},OS=async function*(i,e){for await(const t of FS(i))yield*US(t,e)},FS=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},Mp=(i,e,t,n)=>{const r=OS(i,e);let s=0,a,o=l=>{a||(a=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){o(),l.close();return}let d=u.byteLength;if(t){let f=s+=d;t(f)}l.enqueue(new Uint8Array(u))}catch(c){throw o(c),c}},cancel(l){return o(l),r.return()}},{highWaterMark:2})},Xc=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",X_=Xc&&typeof ReadableStream=="function",BS=Xc&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),q_=(i,...e)=>{try{return!!i(...e)}catch{return!1}},zS=X_&&q_(()=>{let i=!1;const e=new Request(In.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),yp=64*1024,ff=X_&&q_(()=>te.isReadableStream(new Response("").body)),_c={stream:ff&&(i=>i.body)};Xc&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!_c[e]&&(_c[e]=te.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new Ze(`Response type '${e}' is not supported`,Ze.ERR_NOT_SUPPORT,n)})})})(new Response);const kS=async i=>{if(i==null)return 0;if(te.isBlob(i))return i.size;if(te.isSpecCompliantForm(i))return(await new Request(In.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(te.isArrayBufferView(i)||te.isArrayBuffer(i))return i.byteLength;if(te.isURLSearchParams(i)&&(i=i+""),te.isString(i))return(await BS(i)).byteLength},HS=async(i,e)=>{const t=te.toFiniteNumber(i.getContentLength());return t??kS(e)},GS=Xc&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:a,onDownloadProgress:o,onUploadProgress:l,responseType:c,headers:u,withCredentials:d="same-origin",fetchOptions:f}=W_(i);c=c?(c+"").toLowerCase():"text";let h=NS([r,s&&s.toAbortSignal()],a),m;const g=h&&h.unsubscribe&&(()=>{h.unsubscribe()});let p;try{if(l&&zS&&t!=="get"&&t!=="head"&&(p=await HS(u,n))!==0){let E=new Request(e,{method:"POST",body:n,duplex:"half"}),w;if(te.isFormData(n)&&(w=E.headers.get("content-type"))&&u.setContentType(w),E.body){const[x,M]=xp(p,mc(vp(l)));n=Mp(E.body,yp,x,M)}}te.isString(d)||(d=d?"include":"omit");const _="credentials"in Request.prototype;m=new Request(e,{...f,signal:h,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:_?d:void 0});let v=await fetch(m);const T=ff&&(c==="stream"||c==="response");if(ff&&(o||T&&g)){const E={};["status","statusText","headers"].forEach(P=>{E[P]=v[P]});const w=te.toFiniteNumber(v.headers.get("content-length")),[x,M]=o&&xp(w,mc(vp(o),!0))||[];v=new Response(Mp(v.body,yp,x,()=>{M&&M(),g&&g()}),E)}c=c||"text";let S=await _c[te.findKey(_c,c)||"text"](v,i);return!T&&g&&g(),await new Promise((E,w)=>{G_(E,w,{data:S,headers:ni.from(v.headers),status:v.status,statusText:v.statusText,config:i,request:m})})}catch(_){throw g&&g(),_&&_.name==="TypeError"&&/fetch/i.test(_.message)?Object.assign(new Ze("Network Error",Ze.ERR_NETWORK,i,m),{cause:_.cause||_}):Ze.from(_,_&&_.code,i,m)}}),df={http:iS,xhr:IS,fetch:GS};te.forEach(df,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const Ep=i=>`- ${i}`,VS=i=>te.isFunction(i)||i===null||i===!1,Y_={getAdapter:i=>{i=te.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let a;if(n=t,!VS(t)&&(n=df[(a=String(t)).toLowerCase()],n===void 0))throw new Ze(`Unknown adapter '${a}'`);if(n)break;r[a||"#"+s]=n}if(!n){const s=Object.entries(r).map(([o,l])=>`adapter ${o} `+(l===!1?"is not supported by the environment":"is not available in the build"));let a=e?s.length>1?`since :
`+s.map(Ep).join(`
`):" "+Ep(s[0]):"as no adapter specified";throw new Ze("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return n},adapters:df};function uu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Ua(null,i)}function bp(i){return uu(i),i.headers=ni.from(i.headers),i.data=cu.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),Y_.getAdapter(i.adapter||Zo.adapter)(i).then(function(n){return uu(i),n.data=cu.call(i,i.transformResponse,n),n.headers=ni.from(n.headers),n},function(n){return H_(n)||(uu(i),n&&n.response&&(n.response.data=cu.call(i,i.transformResponse,n.response),n.response.headers=ni.from(n.response.headers))),Promise.reject(n)})}const $_="1.8.1",qc={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{qc[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const Tp={};qc.transitional=function(e,t,n){function r(s,a){return"[Axios v"+$_+"] Transitional option '"+s+"'"+a+(n?". "+n:"")}return(s,a,o)=>{if(e===!1)throw new Ze(r(a," has been removed"+(t?" in "+t:"")),Ze.ERR_DEPRECATED);return t&&!Tp[a]&&(Tp[a]=!0,console.warn(r(a," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,a,o):!0}};qc.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function WS(i,e,t){if(typeof i!="object")throw new Ze("options must be an object",Ze.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],a=e[s];if(a){const o=i[s],l=o===void 0||a(o,s,i);if(l!==!0)throw new Ze("option "+s+" must be "+l,Ze.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new Ze("Unknown option "+s,Ze.ERR_BAD_OPTION)}}const Zl={assertOptions:WS,validators:qc},Gi=Zl.validators;let Ms=class{constructor(e){this.defaults=e,this.interceptors={request:new _p,response:new _p}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Is(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&Zl.assertOptions(n,{silentJSONParsing:Gi.transitional(Gi.boolean),forcedJSONParsing:Gi.transitional(Gi.boolean),clarifyTimeoutError:Gi.transitional(Gi.boolean)},!1),r!=null&&(te.isFunction(r)?t.paramsSerializer={serialize:r}:Zl.assertOptions(r,{encode:Gi.function,serialize:Gi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Zl.assertOptions(t,{baseUrl:Gi.spelling("baseURL"),withXsrfToken:Gi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let a=s&&te.merge(s.common,s[t.method]);s&&te.forEach(["delete","get","head","post","put","patch","common"],m=>{delete s[m]}),t.headers=ni.concat(a,s);const o=[];let l=!0;this.interceptors.request.forEach(function(g){typeof g.runWhen=="function"&&g.runWhen(t)===!1||(l=l&&g.synchronous,o.unshift(g.fulfilled,g.rejected))});const c=[];this.interceptors.response.forEach(function(g){c.push(g.fulfilled,g.rejected)});let u,d=0,f;if(!l){const m=[bp.bind(this),void 0];for(m.unshift.apply(m,o),m.push.apply(m,c),f=m.length,u=Promise.resolve(t);d<f;)u=u.then(m[d++],m[d++]);return u}f=o.length;let h=t;for(d=0;d<f;){const m=o[d++],g=o[d++];try{h=m(h)}catch(p){g.call(this,p);break}}try{u=bp.call(this,h)}catch(m){return Promise.reject(m)}for(d=0,f=c.length;d<f;)u=u.then(c[d++],c[d++]);return u}getUri(e){e=Is(this.defaults,e);const t=V_(e.baseURL,e.url,e.allowAbsoluteUrls);return B_(t,e.params,e.paramsSerializer)}};te.forEach(["delete","get","head","options"],function(e){Ms.prototype[e]=function(t,n){return this.request(Is(n||{},{method:e,url:t,data:(n||{}).data}))}});te.forEach(["post","put","patch"],function(e){function t(n){return function(s,a,o){return this.request(Is(o||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:a}))}}Ms.prototype[e]=t(),Ms.prototype[e+"Form"]=t(!0)});let XS=class K_{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const a=new Promise(o=>{n.subscribe(o),s=o}).then(r);return a.cancel=function(){n.unsubscribe(s)},a},e(function(s,a,o){n.reason||(n.reason=new Ua(s,a,o),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new K_(function(r){e=r}),cancel:e}}};function qS(i){return function(t){return i.apply(null,t)}}function YS(i){return te.isObject(i)&&i.isAxiosError===!0}const hf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(hf).forEach(([i,e])=>{hf[e]=i});function Z_(i){const e=new Ms(i),t=A_(Ms.prototype.request,e);return te.extend(t,Ms.prototype,e,{allOwnKeys:!0}),te.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return Z_(Is(i,r))},t}const tn=Z_(Zo);tn.Axios=Ms;tn.CanceledError=Ua;tn.CancelToken=XS;tn.isCancel=H_;tn.VERSION=$_;tn.toFormData=Wc;tn.AxiosError=Ze;tn.Cancel=tn.CanceledError;tn.all=function(e){return Promise.all(e)};tn.spread=qS;tn.isAxiosError=YS;tn.mergeConfig=Is;tn.AxiosHeaders=ni;tn.formToJSON=i=>k_(te.isHTMLForm(i)?new FormData(i):i);tn.getAdapter=Y_.getAdapter;tn.HttpStatusCode=hf;tn.default=tn;const{Axios:gP,AxiosError:xP,CanceledError:vP,isCancel:SP,CancelToken:MP,VERSION:yP,all:EP,Cancel:bP,isAxiosError:TP,spread:wP,toFormData:AP,AxiosHeaders:RP,HttpStatusCode:CP,formToJSON:PP,getAdapter:LP,mergeConfig:DP}=tn;window.axios=tn;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var pf=!1,mf=!1,ys=[],_f=-1;function $S(i){KS(i)}function KS(i){ys.includes(i)||ys.push(i),JS()}function ZS(i){let e=ys.indexOf(i);e!==-1&&e>_f&&ys.splice(e,1)}function JS(){!mf&&!pf&&(pf=!0,queueMicrotask(QS))}function QS(){pf=!1,mf=!0;for(let i=0;i<ys.length;i++)ys[i](),_f=i;ys.length=0,_f=-1,mf=!1}var Oa,Hs,Fa,J_,gf=!0;function jS(i){gf=!1,i(),gf=!0}function eM(i){Oa=i.reactive,Fa=i.release,Hs=e=>i.effect(e,{scheduler:t=>{gf?$S(t):t()}}),J_=i.raw}function wp(i){Hs=i}function tM(i){let e=()=>{};return[n=>{let r=Hs(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),Fa(r))},r},()=>{e()}]}function Q_(i,e){let t=!0,n,r=Hs(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>Fa(r)}var j_=[],eg=[],tg=[];function nM(i){tg.push(i)}function Yd(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,eg.push(e))}function ng(i){j_.push(i)}function ig(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function rg(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function iM(i){var e,t;for((e=i._x_effects)==null||e.forEach(ZS);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var $d=new MutationObserver(Qd),Kd=!1;function Zd(){$d.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),Kd=!0}function sg(){rM(),$d.disconnect(),Kd=!1}var Ya=[];function rM(){let i=$d.takeRecords();Ya.push(()=>i.length>0&&Qd(i));let e=Ya.length;queueMicrotask(()=>{if(Ya.length===e)for(;Ya.length>0;)Ya.shift()()})}function Zt(i){if(!Kd)return i();sg();let e=i();return Zd(),e}var Jd=!1,gc=[];function sM(){Jd=!0}function aM(){Jd=!1,Qd(gc),gc=[]}function Qd(i){if(Jd){gc=gc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(a=>{a.nodeType===1&&a._x_marker&&t.add(a)}),i[s].addedNodes.forEach(a=>{if(a.nodeType===1){if(t.has(a)){t.delete(a);return}a._x_marker||e.push(a)}})),i[s].type==="attributes")){let a=i[s].target,o=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(a)||n.set(a,[]),n.get(a).push({name:o,value:a.getAttribute(o)})},u=()=>{r.has(a)||r.set(a,[]),r.get(a).push(o)};a.hasAttribute(o)&&l===null?c():a.hasAttribute(o)?(u(),c()):u()}r.forEach((s,a)=>{rg(a,s)}),n.forEach((s,a)=>{j_.forEach(o=>o(a,s))});for(let s of t)e.some(a=>a.contains(s))||eg.forEach(a=>a(s));for(let s of e)s.isConnected&&tg.forEach(a=>a(s));e=null,t=null,n=null,r=null}function ag(i){return Qo(ya(i))}function Jo(i,e,t){return i._x_dataStack=[e,...ya(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function ya(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?ya(i.host):i.parentNode?ya(i.parentNode):[]}function Qo(i){return new Proxy({objects:i},oM)}var oM={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?lM:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(a=>Object.prototype.hasOwnProperty.call(a,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function lM(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function og(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:a,enumerable:o}])=>{if(o===!1||a===void 0||typeof a=="object"&&a!==null&&a.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof a=="object"&&a!==null&&a._x_interceptor?n[s]=a.initialize(i,l,s):e(a)&&a!==n&&!(a instanceof Element)&&t(a,l)})};return t(i)}function lg(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>cM(n,r),a=>xf(n,r,a),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,a,o)=>{let l=n.initialize(s,a,o);return t.initialValue=l,r(s,a,o)}}else t.initialValue=n;return t}}function cM(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function xf(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),xf(i[e[0]],e.slice(1),t)}}var cg={};function Hi(i,e){cg[i]=e}function vf(i,e){let t=uM(e);return Object.entries(cg).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function uM(i){let[e,t]=mg(i),n={interceptor:lg,...e};return Yd(i,t),n}function fM(i,e,t,...n){try{return t(...n)}catch(r){Lo(r,i,e)}}function Lo(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var Jl=!0;function ug(i){let e=Jl;Jl=!1;let t=i();return Jl=e,t}function Es(i,e,t={}){let n;return $n(i,e)(r=>n=r,t),n}function $n(...i){return fg(...i)}var fg=dg;function dM(i){fg=i}function dg(i,e){let t={};vf(t,i);let n=[t,...ya(i)],r=typeof e=="function"?hM(n,e):mM(n,e,i);return fM.bind(null,i,e,r)}function hM(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(Qo([n,...i]),r);xc(t,s)}}var fu={};function pM(i,e){if(fu[i])return fu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let a=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(a,"name",{value:`[Alpine] ${i}`}),a}catch(a){return Lo(a,e,i),Promise.resolve()}})();return fu[i]=s,s}function mM(i,e,t){let n=pM(e,t);return(r=()=>{},{scope:s={},params:a=[]}={})=>{n.result=void 0,n.finished=!1;let o=Qo([s,...i]);if(typeof n=="function"){let l=n(n,o).catch(c=>Lo(c,t,e));n.finished?(xc(r,n.result,o,a,t),n.result=void 0):l.then(c=>{xc(r,c,o,a,t)}).catch(c=>Lo(c,t,e)).finally(()=>n.result=void 0)}}}function xc(i,e,t,n,r){if(Jl&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(a=>xc(i,a,t,n)).catch(a=>Lo(a,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var jd="x-";function Ba(i=""){return jd+i}function _M(i){jd=i}var vc={};function on(i,e){return vc[i]=e,{before(t){if(!vc[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=gs.indexOf(t);gs.splice(n>=0?n:gs.indexOf("DEFAULT"),0,i)}}}function gM(i){return Object.keys(vc).includes(i)}function eh(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([o,l])=>({name:o,value:l})),a=hg(s);s=s.map(o=>a.find(l=>l.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),e=e.concat(s)}let n={};return e.map(xg((s,a)=>n[s]=a)).filter(Sg).map(SM(n,t)).sort(MM).map(s=>vM(i,s))}function hg(i){return Array.from(i).map(xg()).filter(e=>!Sg(e))}var Sf=!1,ro=new Map,pg=Symbol();function xM(i){Sf=!0;let e=Symbol();pg=e,ro.set(e,[]);let t=()=>{for(;ro.get(e).length;)ro.get(e).shift()();ro.delete(e)},n=()=>{Sf=!1,t()};i(t),n()}function mg(i){let e=[],t=o=>e.push(o),[n,r]=tM(i);return e.push(r),[{Alpine:jo,effect:n,cleanup:t,evaluateLater:$n.bind($n,i),evaluate:Es.bind(Es,i)},()=>e.forEach(o=>o())]}function vM(i,e){let t=()=>{},n=vc[e.type]||t,[r,s]=mg(i);ig(i,e.original,s);let a=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),Sf?ro.get(pg).push(n):n())};return a.runCleanups=s,a}var _g=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),gg=i=>i;function xg(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=vg.reduce((s,a)=>a(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var vg=[];function th(i){vg.push(i)}function Sg({name:i}){return Mg().test(i)}var Mg=()=>new RegExp(`^${jd}([^:^.]+)\\b`);function SM(i,e){return({name:t,value:n})=>{let r=t.match(Mg()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),a=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],o=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:a.map(l=>l.replace(".","")),expression:n,original:o}}}var Mf="DEFAULT",gs=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",Mf,"teleport"];function MM(i,e){let t=gs.indexOf(i.type)===-1?Mf:i.type,n=gs.indexOf(e.type)===-1?Mf:e.type;return gs.indexOf(t)-gs.indexOf(n)}function mo(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function Ns(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>Ns(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)Ns(n,e),n=n.nextElementSibling}function Ai(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var Ap=!1;function yM(){Ap&&Ai("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),Ap=!0,document.body||Ai("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),mo(document,"alpine:init"),mo(document,"alpine:initializing"),Zd(),nM(e=>Er(e,Ns)),Yd(e=>ka(e)),ng((e,t)=>{eh(e,t).forEach(n=>n())});let i=e=>!Yc(e.parentElement,!0);Array.from(document.querySelectorAll(bg().join(","))).filter(i).forEach(e=>{Er(e)}),mo(document,"alpine:initialized"),setTimeout(()=>{wM()})}var nh=[],yg=[];function Eg(){return nh.map(i=>i())}function bg(){return nh.concat(yg).map(i=>i())}function Tg(i){nh.push(i)}function wg(i){yg.push(i)}function Yc(i,e=!1){return za(i,t=>{if((e?bg():Eg()).some(r=>t.matches(r)))return!0})}function za(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return za(i.parentElement,e)}}function EM(i){return Eg().some(e=>i.matches(e))}var Ag=[];function bM(i){Ag.push(i)}var TM=1;function Er(i,e=Ns,t=()=>{}){za(i,n=>n._x_ignore)||xM(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),Ag.forEach(s=>s(n,r)),eh(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=TM++),n._x_ignore&&r())})})}function ka(i,e=Ns){e(i,t=>{iM(t),rg(t),delete t._x_marker})}function wM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{gM(t)||n.some(r=>{if(document.querySelector(r))return Ai(`found "${r}", but missing ${e} plugin`),!0})})}var yf=[],ih=!1;function rh(i=()=>{}){return queueMicrotask(()=>{ih||setTimeout(()=>{Ef()})}),new Promise(e=>{yf.push(()=>{i(),e()})})}function Ef(){for(ih=!1;yf.length;)yf.shift()()}function AM(){ih=!0}function sh(i,e){return Array.isArray(e)?Rp(i,e.join(" ")):typeof e=="object"&&e!==null?RM(i,e):typeof e=="function"?sh(i,e()):Rp(i,e)}function Rp(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function RM(i,e){let t=o=>o.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([o,l])=>l?t(o):!1).filter(Boolean),r=Object.entries(e).flatMap(([o,l])=>l?!1:t(o)).filter(Boolean),s=[],a=[];return r.forEach(o=>{i.classList.contains(o)&&(i.classList.remove(o),a.push(o))}),n.forEach(o=>{i.classList.contains(o)||(i.classList.add(o),s.push(o))}),()=>{a.forEach(o=>i.classList.add(o)),s.forEach(o=>i.classList.remove(o))}}function $c(i,e){return typeof e=="object"&&e!==null?CM(i,e):PM(i,e)}function CM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=LM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{$c(i,t)}}function PM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function LM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function bf(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}on("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?IM(i,t,e):DM(i,n,e))});function DM(i,e,t){Rg(i,sh,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function IM(i,e,t){Rg(i,$c);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((_,v)=>v<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((_,v)=>v>e.indexOf("out")));let a=!e.includes("opacity")&&!e.includes("scale"),o=a||e.includes("opacity"),l=a||e.includes("scale"),c=o?0:1,u=l?$a(e,"scale",95)/100:1,d=$a(e,"delay",0)/1e3,f=$a(e,"origin","center"),h="opacity, transform",m=$a(e,"duration",150)/1e3,g=$a(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:f,transitionDelay:`${d}s`,transitionProperty:h,transitionDuration:`${m}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:f,transitionDelay:`${d}s`,transitionProperty:h,transitionDuration:`${g}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function Rg(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){Tf(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){Tf(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((a,o)=>{i._x_transition.out(()=>{},()=>a(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>o({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let a=Cg(i);a?(a._x_hideChildren||(a._x_hideChildren=[]),a._x_hideChildren.push(i)):r(()=>{let o=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(o)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};o(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function Cg(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:Cg(e)}function Tf(i,e,{during:t,start:n,end:r}={},s=()=>{},a=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),a();return}let o,l,c;NM(i,{start(){o=e(i,n)},during(){l=e(i,t)},before:s,end(){o(),c=e(i,r)},after:a,cleanup(){l(),c()}})}function NM(i,e){let t,n,r,s=bf(()=>{Zt(()=>{t=!0,n||e.before(),r||(e.end(),Ef()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(a){this.beforeCancels.push(a)},cancel:bf(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},Zt(()=>{e.start(),e.during()}),AM(),requestAnimationFrame(()=>{if(t)return;let a=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,o=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;a===0&&(a=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),Zt(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||(Zt(()=>{e.end()}),Ef(),setTimeout(i._x_transitioning.finish,a+o),r=!0)})})}function $a(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var $r=!1;function ns(i,e=()=>{}){return(...t)=>$r?e(...t):i(...t)}function UM(i){return(...e)=>$r&&i(...e)}var Pg=[];function Kc(i){Pg.push(i)}function OM(i,e){Pg.forEach(t=>t(i,e)),$r=!0,Lg(()=>{Er(e,(t,n)=>{n(t,()=>{})})}),$r=!1}var wf=!1;function FM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),$r=!0,wf=!0,Lg(()=>{BM(e)}),$r=!1,wf=!1}function BM(i){let e=!1;Er(i,(n,r)=>{Ns(n,(s,a)=>{if(e&&EM(s))return a();e=!0,r(s,a)})})}function Lg(i){let e=Hs;wp((t,n)=>{let r=e(t);return Fa(r),()=>{}}),i(),wp(e)}function Dg(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=Oa({})),i._x_bindings[e]=t,e=n.includes("camel")?qM(e):e,e){case"value":zM(i,t);break;case"style":HM(i,t);break;case"class":kM(i,t);break;case"selected":case"checked":GM(i,e,t);break;default:Ig(i,e,t);break}}function zM(i,e){if(Og(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=Ql(i.value)===e:i.checked=Cp(i.value,e));else if(ah(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>Cp(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")XM(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function kM(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=sh(i,e)}function HM(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=$c(i,e)}function GM(i,e,t){Ig(i,e,t),WM(i,e,t)}function Ig(i,e,t){[null,void 0,!1].includes(t)&&$M(e)?i.removeAttribute(e):(Ng(e)&&(t=e),VM(i,e,t))}function VM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function WM(i,e,t){i[e]!==t&&(i[e]=t)}function XM(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function qM(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Cp(i,e){return i==e}function Ql(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var YM=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Ng(i){return YM.has(i)}function $M(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function KM(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:Ug(i,e,t)}function ZM(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,ug(()=>Es(i,r.expression))}return Ug(i,e,t)}function Ug(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:Ng(e)?!![e,"true"].includes(n):n}function ah(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function Og(i){return i.type==="radio"||i.localName==="ui-radio"}function Fg(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function Bg(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function zg({get:i,set:e},{get:t,set:n}){let r=!0,s,a=Hs(()=>{let o=i(),l=t();if(r)n(du(o)),r=!1;else{let c=JSON.stringify(o),u=JSON.stringify(l);c!==s?n(du(o)):c!==u&&e(du(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{Fa(a)}}function du(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function JM(i){(Array.isArray(i)?i:[i]).forEach(t=>t(jo))}var ds={},Pp=!1;function QM(i,e){if(Pp||(ds=Oa(ds),Pp=!0),e===void 0)return ds[i];ds[i]=e,og(ds[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&ds[i].init()}function jM(){return ds}var kg={};function ey(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?Hg(i,t()):(kg[i]=t,()=>{})}function ty(i){return Object.entries(kg).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function Hg(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([a,o])=>({name:a,value:o})),s=hg(r);return r=r.map(a=>s.find(o=>o.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),eh(i,r,t).map(a=>{n.push(a.runCleanups),a()}),()=>{for(;n.length;)n.pop()()}}var Gg={};function ny(i,e){Gg[i]=e}function iy(i,e){return Object.entries(Gg).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var ry={get reactive(){return Oa},get release(){return Fa},get effect(){return Hs},get raw(){return J_},version:"3.14.8",flushAndStopDeferringMutations:aM,dontAutoEvaluateFunctions:ug,disableEffectScheduling:jS,startObservingMutations:Zd,stopObservingMutations:sg,setReactivityEngine:eM,onAttributeRemoved:ig,onAttributesAdded:ng,closestDataStack:ya,skipDuringClone:ns,onlyDuringClone:UM,addRootSelector:Tg,addInitSelector:wg,interceptClone:Kc,addScopeToNode:Jo,deferMutations:sM,mapAttributes:th,evaluateLater:$n,interceptInit:bM,setEvaluator:dM,mergeProxies:Qo,extractProp:ZM,findClosest:za,onElRemoved:Yd,closestRoot:Yc,destroyTree:ka,interceptor:lg,transition:Tf,setStyles:$c,mutateDom:Zt,directive:on,entangle:zg,throttle:Bg,debounce:Fg,evaluate:Es,initTree:Er,nextTick:rh,prefixed:Ba,prefix:_M,plugin:JM,magic:Hi,store:QM,start:yM,clone:FM,cloneNode:OM,bound:KM,$data:ag,watch:Q_,walk:Ns,data:ny,bind:ey},jo=ry;function sy(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var ay=Object.freeze({}),oy=Object.prototype.hasOwnProperty,Zc=(i,e)=>oy.call(i,e),bs=Array.isArray,_o=i=>Vg(i)==="[object Map]",ly=i=>typeof i=="string",oh=i=>typeof i=="symbol",Jc=i=>i!==null&&typeof i=="object",cy=Object.prototype.toString,Vg=i=>cy.call(i),Wg=i=>Vg(i).slice(8,-1),lh=i=>ly(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,uy=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},fy=uy(i=>i.charAt(0).toUpperCase()+i.slice(1)),Xg=(i,e)=>i!==e&&(i===i||e===e),Af=new WeakMap,Ka=[],Xi,Ts=Symbol("iterate"),Rf=Symbol("Map key iterate");function dy(i){return i&&i._isEffect===!0}function hy(i,e=ay){dy(i)&&(i=i.raw);const t=_y(i,e);return e.lazy||t(),t}function py(i){i.active&&(qg(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var my=0;function _y(i,e){const t=function(){if(!t.active)return i();if(!Ka.includes(t)){qg(t);try{return xy(),Ka.push(t),Xi=t,i()}finally{Ka.pop(),Yg(),Xi=Ka[Ka.length-1]}}};return t.id=my++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function qg(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var Ea=!0,ch=[];function gy(){ch.push(Ea),Ea=!1}function xy(){ch.push(Ea),Ea=!0}function Yg(){const i=ch.pop();Ea=i===void 0?!0:i}function zi(i,e,t){if(!Ea||Xi===void 0)return;let n=Af.get(i);n||Af.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has(Xi)||(r.add(Xi),Xi.deps.push(r),Xi.options.onTrack&&Xi.options.onTrack({effect:Xi,target:i,type:e,key:t}))}function Kr(i,e,t,n,r,s){const a=Af.get(i);if(!a)return;const o=new Set,l=u=>{u&&u.forEach(d=>{(d!==Xi||d.allowRecurse)&&o.add(d)})};if(e==="clear")a.forEach(l);else if(t==="length"&&bs(i))a.forEach((u,d)=>{(d==="length"||d>=n)&&l(u)});else switch(t!==void 0&&l(a.get(t)),e){case"add":bs(i)?lh(t)&&l(a.get("length")):(l(a.get(Ts)),_o(i)&&l(a.get(Rf)));break;case"delete":bs(i)||(l(a.get(Ts)),_o(i)&&l(a.get(Rf)));break;case"set":_o(i)&&l(a.get(Ts));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};o.forEach(c)}var vy=sy("__proto__,__v_isRef,__isVue"),$g=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(oh)),Sy=Kg(),My=Kg(!0),Lp=yy();function yy(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=Bt(this);for(let s=0,a=this.length;s<a;s++)zi(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(Bt)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){gy();const n=Bt(this)[e].apply(this,t);return Yg(),n}}),i}function Kg(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?Oy:jg:e?Uy:Qg).get(n))return n;const a=bs(n);if(!i&&a&&Zc(Lp,r))return Reflect.get(Lp,r,s);const o=Reflect.get(n,r,s);return(oh(r)?$g.has(r):vy(r))||(i||zi(n,"get",r),e)?o:Cf(o)?!a||!lh(r)?o.value:o:Jc(o)?i?e0(o):hh(o):o}}var Ey=by();function by(i=!1){return function(t,n,r,s){let a=t[n];if(!i&&(r=Bt(r),a=Bt(a),!bs(t)&&Cf(a)&&!Cf(r)))return a.value=r,!0;const o=bs(t)&&lh(n)?Number(n)<t.length:Zc(t,n),l=Reflect.set(t,n,r,s);return t===Bt(s)&&(o?Xg(r,a)&&Kr(t,"set",n,r,a):Kr(t,"add",n,r)),l}}function Ty(i,e){const t=Zc(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&Kr(i,"delete",e,void 0,n),r}function wy(i,e){const t=Reflect.has(i,e);return(!oh(e)||!$g.has(e))&&zi(i,"has",e),t}function Ay(i){return zi(i,"iterate",bs(i)?"length":Ts),Reflect.ownKeys(i)}var Ry={get:Sy,set:Ey,deleteProperty:Ty,has:wy,ownKeys:Ay},Cy={get:My,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},uh=i=>Jc(i)?hh(i):i,fh=i=>Jc(i)?e0(i):i,dh=i=>i,Qc=i=>Reflect.getPrototypeOf(i);function sl(i,e,t=!1,n=!1){i=i.__v_raw;const r=Bt(i),s=Bt(e);e!==s&&!t&&zi(r,"get",e),!t&&zi(r,"get",s);const{has:a}=Qc(r),o=n?dh:t?fh:uh;if(a.call(r,e))return o(i.get(e));if(a.call(r,s))return o(i.get(s));i!==r&&i.get(e)}function al(i,e=!1){const t=this.__v_raw,n=Bt(t),r=Bt(i);return i!==r&&!e&&zi(n,"has",i),!e&&zi(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function ol(i,e=!1){return i=i.__v_raw,!e&&zi(Bt(i),"iterate",Ts),Reflect.get(i,"size",i)}function Dp(i){i=Bt(i);const e=Bt(this);return Qc(e).has.call(e,i)||(e.add(i),Kr(e,"add",i,i)),this}function Ip(i,e){e=Bt(e);const t=Bt(this),{has:n,get:r}=Qc(t);let s=n.call(t,i);s?Jg(t,n,i):(i=Bt(i),s=n.call(t,i));const a=r.call(t,i);return t.set(i,e),s?Xg(e,a)&&Kr(t,"set",i,e,a):Kr(t,"add",i,e),this}function Np(i){const e=Bt(this),{has:t,get:n}=Qc(e);let r=t.call(e,i);r?Jg(e,t,i):(i=Bt(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,a=e.delete(i);return r&&Kr(e,"delete",i,void 0,s),a}function Up(){const i=Bt(this),e=i.size!==0,t=_o(i)?new Map(i):new Set(i),n=i.clear();return e&&Kr(i,"clear",void 0,void 0,t),n}function ll(i,e){return function(n,r){const s=this,a=s.__v_raw,o=Bt(a),l=e?dh:i?fh:uh;return!i&&zi(o,"iterate",Ts),a.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function cl(i,e,t){return function(...n){const r=this.__v_raw,s=Bt(r),a=_o(s),o=i==="entries"||i===Symbol.iterator&&a,l=i==="keys"&&a,c=r[i](...n),u=t?dh:e?fh:uh;return!e&&zi(s,"iterate",l?Rf:Ts),{next(){const{value:d,done:f}=c.next();return f?{value:d,done:f}:{value:o?[u(d[0]),u(d[1])]:u(d),done:f}},[Symbol.iterator](){return this}}}}function Ar(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${fy(i)} operation ${t}failed: target is readonly.`,Bt(this))}return i==="delete"?!1:this}}function Py(){const i={get(s){return sl(this,s)},get size(){return ol(this)},has:al,add:Dp,set:Ip,delete:Np,clear:Up,forEach:ll(!1,!1)},e={get(s){return sl(this,s,!1,!0)},get size(){return ol(this)},has:al,add:Dp,set:Ip,delete:Np,clear:Up,forEach:ll(!1,!0)},t={get(s){return sl(this,s,!0)},get size(){return ol(this,!0)},has(s){return al.call(this,s,!0)},add:Ar("add"),set:Ar("set"),delete:Ar("delete"),clear:Ar("clear"),forEach:ll(!0,!1)},n={get(s){return sl(this,s,!0,!0)},get size(){return ol(this,!0)},has(s){return al.call(this,s,!0)},add:Ar("add"),set:Ar("set"),delete:Ar("delete"),clear:Ar("clear"),forEach:ll(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=cl(s,!1,!1),t[s]=cl(s,!0,!1),e[s]=cl(s,!1,!0),n[s]=cl(s,!0,!0)}),[i,t,e,n]}var[Ly,Dy,IP,NP]=Py();function Zg(i,e){const t=i?Dy:Ly;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(Zc(t,r)&&r in n?t:n,r,s)}var Iy={get:Zg(!1)},Ny={get:Zg(!0)};function Jg(i,e,t){const n=Bt(t);if(n!==t&&e.call(i,n)){const r=Wg(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var Qg=new WeakMap,Uy=new WeakMap,jg=new WeakMap,Oy=new WeakMap;function Fy(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function By(i){return i.__v_skip||!Object.isExtensible(i)?0:Fy(Wg(i))}function hh(i){return i&&i.__v_isReadonly?i:t0(i,!1,Ry,Iy,Qg)}function e0(i){return t0(i,!0,Cy,Ny,jg)}function t0(i,e,t,n,r){if(!Jc(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const a=By(i);if(a===0)return i;const o=new Proxy(i,a===2?n:t);return r.set(i,o),o}function Bt(i){return i&&Bt(i.__v_raw)||i}function Cf(i){return!!(i&&i.__v_isRef===!0)}Hi("nextTick",()=>rh);Hi("dispatch",i=>mo.bind(mo,i));Hi("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),o=Q_(()=>{let l;return s(c=>l=c),l},r);t(o)});Hi("store",jM);Hi("data",i=>ag(i));Hi("root",i=>Yc(i));Hi("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=Qo(zy(i))),i._x_refs_proxy));function zy(i){let e=[];return za(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var hu={};function n0(i){return hu[i]||(hu[i]=0),++hu[i]}function ky(i,e){return za(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function Hy(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=n0(e))}Hi("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return Gy(i,r,e,()=>{let s=ky(i,t),a=s?s._x_ids[t]:n0(t);return n?`${t}-${a}-${n}`:`${t}-${a}`})});Kc((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function Gy(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Hi("el",i=>i);i0("Focus","focus","focus");i0("Persist","persist","persist");function i0(i,e,t){Hi(e,n=>Ai(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}on("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),a=()=>{let u;return s(d=>u=d),u},o=n(`${e} = __placeholder`),l=u=>o(()=>{},{scope:{__placeholder:u}}),c=a();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,d=i._x_model.set,f=zg({get(){return u()},set(h){d(h)}},{get(){return a()},set(h){l(h)}});r(f)})});on("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ai("x-teleport can only be used on a <template> tag",i);let r=Op(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(o=>{s.addEventListener(o,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),Jo(s,{},i);let a=(o,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(o,l):c.includes("append")?l.parentNode.insertBefore(o,l.nextSibling):l.appendChild(o)};Zt(()=>{a(s,r,e),ns(()=>{Er(s)})()}),i._x_teleportPutBack=()=>{let o=Op(t);Zt(()=>{a(i._x_teleport,o,e)})},n(()=>Zt(()=>{s.remove(),ka(s)}))});var Vy=document.createElement("div");function Op(i){let e=ns(()=>document.querySelector(i),()=>Vy)();return e||Ai(`Cannot find x-teleport element for selector: "${i}"`),e}var r0=()=>{};r0.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};on("ignore",r0);on("effect",ns((i,{expression:e},{effect:t})=>{t($n(i,e))}));function Pf(i,e,t,n){let r=i,s=l=>n(l),a={},o=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=Wy(e)),t.includes("camel")&&(e=Xy(e)),t.includes("passive")&&(a.passive=!0),t.includes("capture")&&(a.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=Sc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=Fg(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=Sc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=Bg(s,c)}return t.includes("prevent")&&(s=o(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=o(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=o(s,(l,c)=>{l(c),r.removeEventListener(e,s,a)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=o(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=o(s,(l,c)=>{c.target===i&&l(c)})),(Yy(e)||s0(e))&&(s=o(s,(l,c)=>{$y(c,t)||l(c)})),r.addEventListener(e,s,a),()=>{r.removeEventListener(e,s,a)}}function Wy(i){return i.replace(/-/g,".")}function Xy(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Sc(i){return!Array.isArray(i)&&!isNaN(i)}function qy(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function Yy(i){return["keydown","keyup"].includes(i)}function s0(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function $y(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,Sc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,Sc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&Fp(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(a=>((a==="cmd"||a==="super")&&(a="meta"),i[`${a}Key`])).length===r.length&&(s0(i.type)||Fp(i.key).includes(t[0])))}function Fp(i){if(!i)return[];i=qy(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}on("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let a=$n(s,t),o;typeof t=="string"?o=$n(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?o=$n(s,`${t()} = __placeholder`):o=()=>{};let l=()=>{let f;return a(h=>f=h),Bp(f)?f.get():f},c=f=>{let h;a(m=>h=m),Bp(h)?h.set(f):o(()=>{},{scope:{__placeholder:f}})};typeof t=="string"&&i.type==="radio"&&Zt(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let d=$r?()=>{}:Pf(i,u,e,f=>{c(pu(i,e,f,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||ah(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(pu(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=d,r(()=>i._x_removeModelListeners.default()),i.form){let f=Pf(i.form,"reset",[],h=>{rh(()=>i._x_model&&i._x_model.set(pu(i,e,{target:i},l())))});r(()=>f())}i._x_model={get(){return l()},set(f){c(f)}},i._x_forceModelUpdate=f=>{f===void 0&&typeof t=="string"&&t.match(/\./)&&(f=""),window.fromModel=!0,Zt(()=>Dg(i,"value",f)),delete window.fromModel},n(()=>{let f=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(f)})});function pu(i,e,t,n){return Zt(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if(ah(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=mu(t.target.value):e.includes("boolean")?r=Ql(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!Ky(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return mu(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return Ql(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return Og(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?mu(r):e.includes("boolean")?Ql(r):e.includes("trim")?r.trim():r}}})}function mu(i){let e=i?parseFloat(i):null;return Zy(e)?e:i}function Ky(i,e){return i==e}function Zy(i){return!Array.isArray(i)&&!isNaN(i)}function Bp(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}on("cloak",i=>queueMicrotask(()=>Zt(()=>i.removeAttribute(Ba("cloak")))));wg(()=>`[${Ba("init")}]`);on("init",ns((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));on("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Zt(()=>{i.textContent=s})})})});on("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Zt(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,Er(i),delete i._x_ignoreSelf})})})});th(_g(":",gg(Ba("bind:"))));var a0=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:a})=>{if(!e){let l={};ty(l),$n(i,n)(u=>{Hg(i,u,r)},{scope:l});return}if(e==="key")return Jy(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let o=$n(i,n);s(()=>o(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),Zt(()=>Dg(i,e,l,t))})),a(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};a0.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};on("bind",a0);function Jy(i,e){i._x_keyExpression=e}Tg(()=>`[${Ba("data")}]`);on("data",(i,{expression:e},{cleanup:t})=>{if(Qy(i))return;e=e===""?"{}":e;let n={};vf(n,i);let r={};iy(r,n);let s=Es(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),vf(s,i);let a=Oa(s);og(a);let o=Jo(i,a);a.init&&Es(i,a.init),t(()=>{a.destroy&&Es(i,a.destroy),o()})});Kc((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function Qy(i){return $r?wf?!0:i.hasAttribute("data-has-alpine-state"):!1}on("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=$n(i,t);i._x_doHide||(i._x_doHide=()=>{Zt(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{Zt(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},a=()=>{i._x_doShow(),i._x_isShown=!0},o=()=>setTimeout(a),l=bf(d=>d?a():s(),d=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,d,a,s):d?o():s()}),c,u=!0;n(()=>r(d=>{!u&&d===c||(e.includes("immediate")&&(d?o():s()),l(d),c=d,u=!1)}))});on("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=eE(e),s=$n(i,r.items),a=$n(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>jy(i,r,s,a)),n(()=>{Object.values(i._x_lookup).forEach(o=>Zt(()=>{ka(o),o.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function jy(i,e,t,n){let r=a=>typeof a=="object"&&!Array.isArray(a),s=i;t(a=>{tE(a)&&a>=0&&(a=Array.from(Array(a).keys(),p=>p+1)),a===void 0&&(a=[]);let o=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(a))a=Object.entries(a).map(([p,_])=>{let v=zp(e,_,p,a);n(T=>{u.includes(T)&&Ai("Duplicate key on x-for",i),u.push(T)},{scope:{index:p,...v}}),c.push(v)});else for(let p=0;p<a.length;p++){let _=zp(e,a[p],p,a);n(v=>{u.includes(v)&&Ai("Duplicate key on x-for",i),u.push(v)},{scope:{index:p,..._}}),c.push(_)}let d=[],f=[],h=[],m=[];for(let p=0;p<l.length;p++){let _=l[p];u.indexOf(_)===-1&&h.push(_)}l=l.filter(p=>!h.includes(p));let g="template";for(let p=0;p<u.length;p++){let _=u[p],v=l.indexOf(_);if(v===-1)l.splice(p,0,_),d.push([g,p]);else if(v!==p){let T=l.splice(p,1)[0],S=l.splice(v-1,1)[0];l.splice(p,0,S),l.splice(v,0,T),f.push([T,S])}else m.push(_);g=_}for(let p=0;p<h.length;p++){let _=h[p];_ in o&&(Zt(()=>{ka(o[_]),o[_].remove()}),delete o[_])}for(let p=0;p<f.length;p++){let[_,v]=f[p],T=o[_],S=o[v],E=document.createElement("div");Zt(()=>{S||Ai('x-for ":key" is undefined or invalid',s,v,o),S.after(E),T.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),E.before(T),T._x_currentIfEl&&T.after(T._x_currentIfEl),E.remove()}),S._x_refreshXForScope(c[u.indexOf(v)])}for(let p=0;p<d.length;p++){let[_,v]=d[p],T=_==="template"?s:o[_];T._x_currentIfEl&&(T=T._x_currentIfEl);let S=c[v],E=u[v],w=document.importNode(s.content,!0).firstElementChild,x=Oa(S);Jo(w,x,s),w._x_refreshXForScope=M=>{Object.entries(M).forEach(([P,A])=>{x[P]=A})},Zt(()=>{T.after(w),ns(()=>Er(w))()}),typeof E=="object"&&Ai("x-for key cannot be an object, it must be a string or an integer",s),o[E]=w}for(let p=0;p<m.length;p++)o[m[p]]._x_refreshXForScope(c[u.indexOf(m[p])]);s._x_prevKeys=u})}function eE(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let a=r[1].replace(t,"").trim(),o=a.match(e);return o?(s.item=a.replace(e,"").trim(),s.index=o[1].trim(),o[2]&&(s.collection=o[2].trim())):s.item=a,s}function zp(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(a=>a.trim()).forEach((a,o)=>{r[a]=e[o]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(a=>a.trim()).forEach(a=>{r[a]=e[a]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function tE(i){return!Array.isArray(i)&&!isNaN(i)}function o0(){}o0.inline=(i,{expression:e},{cleanup:t})=>{let n=Yc(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};on("ref",o0);on("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ai("x-if can only be used on a <template> tag",i);let r=$n(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let o=i.content.cloneNode(!0).firstElementChild;return Jo(o,{},i),Zt(()=>{i.after(o),ns(()=>Er(o))()}),i._x_currentIfEl=o,i._x_undoIf=()=>{Zt(()=>{ka(o),o.remove()}),delete i._x_currentIfEl},o},a=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(o=>{o?s():a()})),n(()=>i._x_undoIf&&i._x_undoIf())});on("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>Hy(i,r))});Kc((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});th(_g("@",gg(Ba("on:"))));on("on",ns((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?$n(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let a=Pf(i,e,t,o=>{s(()=>{},{scope:{$event:o},params:[o]})});r(()=>a())}));jc("Collapse","collapse","collapse");jc("Intersect","intersect","intersect");jc("Focus","trap","focus");jc("Mask","mask","mask");function jc(i,e,t){on(e,n=>Ai(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}jo.setEvaluator(dg);jo.setReactivityEngine({reactive:hh,effect:hy,release:py,raw:Bt});var nE=jo,ph=nE;function dr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function l0(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Do={duration:.5,overwrite:!1,delay:0},mh,En,Ht,er=1e8,Sn=1/er,Lf=Math.PI*2,iE=Lf/4,rE=0,c0=Math.sqrt,sE=Math.cos,aE=Math.sin,gn=function(e){return typeof e=="string"},Qt=function(e){return typeof e=="function"},br=function(e){return typeof e=="number"},_h=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},ii=function(e){return e!==!1},gh=function(){return typeof window<"u"},ul=function(e){return Qt(e)||gn(e)},u0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},On=Array.isArray,oE=/random\([^)]+\)/g,lE=/,\s*/g,kp=/(?:-?\.?\d|\.)+/gi,f0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ua=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,_u=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,d0=/[+-]=-?[.\d]+/,cE=/[^,'"\[\]\s]+/gi,uE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,qt,qi,Df,xh,Mi={},Mc={},h0,p0=function(e){return(Mc=ba(e,Mi))&&li},vh=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Io=function(e,t){return!t&&console.warn(e)},m0=function(e,t){return e&&(Mi[e]=t)&&Mc&&(Mc[e]=t)||Mi},No=function(){return 0},fE={suppressEvents:!0,isStart:!0,kill:!1},jl={suppressEvents:!0,kill:!1},dE={suppressEvents:!0},Sh={},Vr=[],If={},_0,hi={},gu={},Hp=30,ec=[],Mh="",yh=function(e){var t=e[0],n,r;if(ir(t)||Qt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=ec.length;r--&&!ec[r].targetTest(t););n=ec[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new B0(e[r],n)))||e.splice(r,1);return e},ws=function(e){return e._gsap||yh(Ri(e))[0]._gsap},g0=function(e,t,n){return(n=e[t])&&Qt(n)?e[t]():_h(n)&&e.getAttribute&&e.getAttribute(t)||n},ri=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},Xt=function(e){return Math.round(e*1e7)/1e7||0},ha=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},hE=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},yc=function(){var e=Vr.length,t=Vr.slice(0),n,r;for(If={},Vr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Eh=function(e){return!!(e._initted||e._startAt||e.add)},x0=function(e,t,n,r){Vr.length&&!En&&yc(),e.render(t,n,!!(En&&t<0&&Eh(e))),Vr.length&&!En&&yc()},v0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(cE).length<2?t:gn(e)?e.trim():e},S0=function(e){return e},yi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},pE=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},ba=function(e,t){for(var n in t)e[n]=t[n];return e},Gp=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ir(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},Ec=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},go=function(e){var t=e.parent||qt,n=e.keyframes?pE(On(e.keyframes)):yi;if(ii(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},mE=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},M0=function(e,t,n,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},eu=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Zr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},As=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},_E=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Nf=function(e,t,n,r){return e._startAt&&(En?e._startAt.revert(jl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},gE=function i(e){return!e||e._ts&&i(e.parent)},Vp=function(e){return e._repeat?Ta(e._tTime,e=e.duration()+e._rDelay)*e:0},Ta=function(e,t){var n=Math.floor(e=Xt(e/t));return e&&n===e?n-1:n},bc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},tu=function(e){return e._end=Xt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Sn)||0))},nu=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Xt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),tu(e),n._dirty||As(n,e)),e},y0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=bc(e.rawTime(),t),(!t._dur||el(0,t.totalDuration(),n)-t._tTime>Sn)&&t.render(n,!0)),As(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},Ki=function(e,t,n,r){return t.parent&&Zr(t),t._start=Xt((br(n)?n:!n&&Tc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==qt?bi(e,n,t):e._time)+t._delay),t._end=Xt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),M0(e,t,"_first","_last",e._sort?"_start":0),Tc(t)||(e._recent=t),r||y0(e,t),e._ts<0&&nu(e,e._tTime),e},E0=function(e,t){return(Mi.ScrollTrigger||vh("scrollTrigger",t))&&Mi.ScrollTrigger.create(t,e)},b0=function(e,t,n,r,s){if(Th(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!En&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&_0!==mi.frame)return Vr.push(e),e._lazy=[s,r],1},xE=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Tc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},vE=function(e,t,n,r){var s=e.ratio,a=t<0||!t&&(!e._start&&xE(e)&&!(!e._initted&&Tc(e))||(e._ts<0||e._dp._ts<0)&&!Tc(e))?0:1,o=e._rDelay,l=0,c,u,d;if(o&&e._repeat&&(l=el(0,e._tDur,t),u=Ta(l,o),e._yoyo&&u&1&&(a=1-a),u!==Ta(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||En||r||e._zTime===Sn||!t&&e._zTime){if(!e._initted&&b0(e,t,r,n,l))return;for(d=e._zTime,e._zTime=t||(n?Sn:0),n||(n=t&&!d),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Nf(e,t,n,!0),e._onUpdate&&!n&&gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Zr(e,1),!n&&!En&&(gi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},SE=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},wa=function(e,t,n,r){var s=e._repeat,a=Xt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Xt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&nu(e,e._tTime=e._tDur*o),e.parent&&tu(e),n||As(e.parent,e),e},Wp=function(e){return e instanceof jn?As(e):wa(e,e._dur)},ME={_start:0,endTime:No,totalDuration:No},bi=function i(e,t,n){var r=e.labels,s=e._recent||ME,a=e.duration()>=er?s.endTime(!1):e._dur,o,l,c;return gn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(On(n)?n[0]:n).totalDuration()),o>1?i(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},xo=function(e,t,n){var r=br(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ii(l.vars.inherit)&&l.parent;a.immediateRender=ii(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new an(t[0],a,t[s+1])},is=function(e,t){return e||e===0?t(e):t},el=function(e,t,n){return n<e?e:n>t?t:n},Nn=function(e,t){return!gn(e)||!(t=uE.exec(e))?"":t[1]},yE=function(e,t,n){return is(n,function(r){return el(e,t,r)})},Uf=[].slice,T0=function(e,t){return e&&ir(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==qi},EE=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return gn(r)&&!t||T0(r,1)?(s=n).push.apply(s,Ri(r)):n.push(r)})||n},Ri=function(e,t,n){return Ht&&!t&&Ht.selector?Ht.selector(e):gn(e)&&!n&&(Df||!Aa())?Uf.call((t||xh).querySelectorAll(e),0):On(e)?EE(e,n):T0(e)?Uf.call(e,0):e?[e]:[]},Of=function(e){return e=Ri(e)[0]||Io("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ri(t,n.querySelectorAll?n:n===e?Io("Invalid scope")||xh.createElement("div"):e)}},w0=function(e){return e.sort(function(){return .5-Math.random()})},A0=function(e){if(Qt(e))return e;var t=ir(e)?e:{each:e},n=Rs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,d=r;return gn(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],d=r[1]),function(f,h,m){var g=(m||t).length,p=a[g],_,v,T,S,E,w,x,M,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,er])[1],!P){for(x=-1e8;x<(x=m[P++].getBoundingClientRect().left)&&P<g;);P<g&&P--}for(p=a[g]=[],_=l?Math.min(P,g)*u-.5:r%P,v=P===er?0:l?g*d/P-.5:r/P|0,x=0,M=er,w=0;w<g;w++)T=w%P-_,S=v-(w/P|0),p[w]=E=c?Math.abs(c==="y"?S:T):c0(T*T+S*S),E>x&&(x=E),E<M&&(M=E);r==="random"&&w0(p),p.max=x-M,p.min=M,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(P>g?g-1:c?c==="y"?g/P:P:Math.max(P,g/P))||0)*(r==="edges"?-1:1),p.b=g<0?s-g:s,p.u=Nn(t.amount||t.each)||0,n=n&&g<0?OE(n):n}return g=(p[f]-p.min)/p.max||0,Xt(p.b+(n?n(g):g)*p.v)+p.u}},Ff=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Xt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(br(n)?0:Nn(n))}},R0=function(e,t){var n=On(e),r,s;return!n&&ir(e)&&(r=n=e.radius||er,e.values?(e=Ri(e.values),(s=!br(e[0]))&&(r*=r)):e=Ff(e.increment)),is(t,n?Qt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=er,u=0,d=e.length,f,h;d--;)s?(f=e[d].x-o,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-o),f<c&&(c=f,u=d);return u=!r||c<=r?e[u]:a,s||u===a||br(a)?u:u+Nn(a)}:Ff(e))},C0=function(e,t,n,r){return is(On(e)?!t:n===!0?!!(n=0):!r,function(){return On(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},bE=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,a){return a(s)},r)}},TE=function(e,t){return function(n){return e(parseFloat(n))+(t||Nn(n))}},wE=function(e,t,n){return L0(e,t,0,1,n)},P0=function(e,t,n){return is(n,function(r){return e[~~t(r)]})},AE=function i(e,t,n){var r=t-e;return On(e)?P0(e,i(0,e.length),t):is(n,function(s){return(r+(s-e)%r)%r+e})},RE=function i(e,t,n){var r=t-e,s=r*2;return On(e)?P0(e,i(0,e.length-1),t):is(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},Uo=function(e){return e.replace(oE,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(lE);return C0(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},L0=function(e,t,n,r,s){var a=t-e,o=r-n;return is(s,function(l){return n+((l-e)/a*o||0)})},CE=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=gn(e),o={},l,c,u,d,f;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(On(e)&&!On(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(i(e[c-1],e[c]));d--,s=function(m){m*=d;var g=Math.min(f,~~m);return u[g](m-g)},n=t}else r||(e=ba(On(e)?[]:{},e));if(!u){for(l in t)bh.call(o,e,l,"get",t[l]);s=function(m){return Rh(m,o)||(a?e.p:e)}}}return is(n,s)},Xp=function(e,t,n){var r=e.labels,s=er,a,o,l;for(a in r)o=r[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},gi=function(e,t,n){var r=e.vars,s=r[t],a=Ht,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Vr.length&&yc(),o&&(Ht=o),u=l?s.apply(c,l):s.call(c),Ht=a,u},so=function(e){return Zr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!En),e.progress()<1&&gi(e,"onInterrupt"),e},fa,D0=[],I0=function(e){if(e)if(e=!e.name&&e.default||e,gh()||e.headless){var t=e.name,n=Qt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:No,render:Rh,add:bh,kill:qE,modifier:XE,rawVars:0},a={targetTest:0,get:0,getSetter:Ah,aliases:{},register:0};if(Aa(),e!==r){if(hi[t])return;yi(r,yi(Ec(e,s),a)),ba(r.prototype,ba(s,Ec(e,a))),hi[r.prop=t]=r,e.targetTest&&(ec.push(r),Sh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}m0(t,r),e.register&&e.register(li,r,si)}else D0.push(e)},Dt=255,ao={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},xu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},N0=function(e,t,n){var r=e?br(e)?[e>>16,e>>8&Dt,e&Dt]:0:ao.black,s,a,o,l,c,u,d,f,h,m;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ao[e])r=ao[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Dt,r&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(r=m=e.match(kp),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=xu(l+1/3,s,a),r[1]=xu(l,s,a),r[2]=xu(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(f0),n&&r.length<4&&(r[3]=1),r}else r=e.match(kp)||ao.transparent;r=r.map(Number)}return t&&!m&&(s=r[0]/Dt,a=r[1]/Dt,o=r[2]/Dt,d=Math.max(s,a,o),f=Math.min(s,a,o),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===s?(a-o)/h+(a<o?6:0):d===a?(o-s)/h+2:(s-a)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},U0=function(e){var t=[],n=[],r=-1;return e.split(Wr).forEach(function(s){var a=s.match(ua)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},qp=function(e,t,n){var r="",s=(e+r).match(Wr),a=t?"hsla(":"rgba(",o=0,l,c,u,d;if(!s)return e;if(s=s.map(function(f){return(f=N0(f,t,1))&&a+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=U0(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Wr,"1").split(ua),d=c.length-1;o<d;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Wr),d=c.length-1;o<d;o++)r+=c[o]+s[o];return r+c[d]},Wr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ao)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),PE=/hsl[a]?\(/,O0=function(e){var t=e.join(" "),n;if(Wr.lastIndex=0,Wr.test(t))return n=PE.test(t),e[1]=qp(e[1],n),e[0]=qp(e[0],n,U0(e[1])),!0},Oo,mi=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,c,u,d,f,h,m=function g(p){var _=i()-r,v=p===!0,T,S,E,w;if((_>e||_<0)&&(n+=_-t),r+=_,E=r-n,T=E-a,(T>0||v)&&(w=++d.frame,f=E-d.time*1e3,d.time=E=E/1e3,a+=T+(T>=s?0:s-T),S=1),v||(l=c(g)),S)for(h=0;h<o.length;h++)o[h](E,f,w,p)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return f/(1e3/(p||60))},wake:function(){h0&&(!Df&&gh()&&(qi=Df=window,xh=qi.document||{},Mi.gsap=li,(qi.gsapVersions||(qi.gsapVersions=[])).push(li.version),p0(Mc||qi.GreenSockGlobals||!qi.gsap&&qi||{}),D0.forEach(I0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,a-d.time*1e3+1|0)},Oo=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Oo=0,c=No},lagSmoothing:function(p,_){e=p||1/0,t=Math.min(_||33,e)},fps:function(p){s=1e3/(p||240),a=d.time*1e3+s},add:function(p,_,v){var T=_?function(S,E,w,x){p(S,E,w,x),d.remove(T)}:p;return d.remove(p),o[v?"unshift":"push"](T),Aa(),T},remove:function(p,_){~(_=o.indexOf(p))&&o.splice(_,1)&&h>=_&&h--},_listeners:o},d}(),Aa=function(){return!Oo&&mi.wake()},mt={},LE=/^[\d.\-M][\d.\-,\s]/,DE=/["']/g,IE=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(DE,"").trim():+c,r=l.substr(o+1).trim();return t},NE=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},UE=function(e){var t=(e+"").split("("),n=mt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[IE(t[1])]:NE(e).split(",").map(v0)):mt._CE&&LE.test(e)?mt._CE("",e):n},OE=function(e){return function(t){return 1-e(1-t)}},Rs=function(e,t){return e&&(Qt(e)?e:mt[e]||UE(e))||t},Gs=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},a;return ri(e,function(o){mt[o]=Mi[o]=s,mt[a=o.toLowerCase()]=n;for(var l in s)mt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=mt[o+"."+l]=s[l]}),s},F0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},vu=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Lf*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*aE((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:F0(o);return s=Lf/s,l.config=function(c,u){return i(e,c,u)},l},Su=function i(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:F0(n);return r.config=function(s){return i(e,s)},r};ri("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Gs(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});mt.Linear.easeNone=mt.none=mt.Linear.easeIn;Gs("Elastic",vu("in"),vu("out"),vu());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(o){return o<t?i*o*o:o<n?i*Math.pow(o-1.5/e,2)+.75:o<r?i*(o-=2.25/e)*o+.9375:i*Math.pow(o-2.625/e,2)+.984375};Gs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Gs("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Gs("Circ",function(i){return-(c0(1-i*i)-1)});Gs("Sine",function(i){return i===1?1:-sE(i*iE)+1});Gs("Back",Su("in"),Su("out"),Su());mt.SteppedEase=mt.steps=Mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,a=1-Sn;return function(o){return((r*el(0,a,o)|0)+s)*n}}};Do.ease=mt["quad.out"];ri("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Mh+=i+","+i+"Params,"});var B0=function(e,t){this.id=rE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:g0,this.set=t?t.getSetter:Ah},Fo=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,wa(this,+t.duration,1,1),this.data=t.data,Ht&&(this._ctx=Ht,Ht.data.push(this)),Oo||mi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,wa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Aa(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(nu(this,n),!s._dp||s.parent||y0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ki(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===Sn||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),x0(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Vp(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Vp(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Ta(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?bc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(el(-Math.abs(this._delay),o,s),r!==!1),tu(this),_E(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Aa(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Sn,a;if(s)for(this._tTime-=Sn,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+Sn){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Xt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ki(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ii(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?bc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=dE);var r=En;return En=n,Eh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Wp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Wp(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(bi(this,n),ii(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,ii(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-Sn)},e.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(a){var o=Qt(n)?n:S0,l=function(){var u=r.then;r.then=null,s&&s(),Qt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){so(this)},i}();yi(Fo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var jn=function(i){l0(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ii(n.sortChildren),qt&&Ki(n.parent||qt,dr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&E0(dr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return xo(0,arguments,this),this},t.from=function(r,s,a){return xo(1,arguments,this),this},t.fromTo=function(r,s,a,o){return xo(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,go(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new an(r,s,bi(this,a),1),this},t.call=function(r,s,a){return Ki(this,an.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new an(r,a,bi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,go(a).immediateRender=ii(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,d){return o.startAt=a,go(o).immediateRender=ii(o.immediateRender),this.staggerTo(r,s,o,l,c,u,d)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Xt(r),d=this._zTime<0!=r<0&&(this._initted||!c),f,h,m,g,p,_,v,T,S,E,w,x;if(this!==qt&&u>l&&r>=0&&(u=l),u!==this._tTime||a||d){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),f=u,S=this._start,T=this._ts,_=!T,d&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,a);if(f=Xt(u%p),u===l?(g=this._repeat,f=c):(E=Xt(u/p),g=~~E,g&&g===E&&(f=c,g--),f>c&&(f=c)),E=Ta(this._tTime,p),!o&&this._tTime&&E!==g&&this._tTime-E*p-this._dur<=0&&(E=g),w&&g&1&&(f=c-f,x=1),g!==E&&!this._lock){var M=w&&E&1,P=M===(w&&g&1);if(g<E&&(M=!M),o=M?0:u%c?c:u,this._lock=1,this.render(o||(x?0:Xt(g*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,E=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=SE(this,Xt(o),Xt(f)),v&&(u-=f-(f=v._start))),this._tTime=u,this._time=f,this._act=!!T,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!E&&(gi(this,"onStart"),this._tTime!==u))return this;if(f>=o&&r>=0)for(h=this._first;h;){if(m=h._next,(h._act||f>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,s,a),f!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=-1e-8);break}}h=m}else{h=this._last;for(var A=r<0?r:f;h;){if(m=h._prev,(h._act||A<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,s,a||En&&Eh(h)),f!==this._time||!this._ts&&!_){v=0,m&&(u+=this._zTime=A?-1e-8:Sn);break}}h=m}}if(v&&!s&&(this.pause(),v.render(f>=o?0:-1e-8)._zTime=f>=o?1:-1,this._ts))return this._start=S,tu(this),this.render(r,s,a);this._onUpdate&&!s&&gi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(T)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Zr(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(gi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(br(s)||(s=bi(this,s,r)),!(r instanceof Fo)){if(On(r))return r.forEach(function(o){return a.add(o,s)}),this;if(gn(r))return this.addLabel(r,s);if(Qt(r))r=an.delayedCall(0,r);else return this}return this!==r?Ki(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-1e8);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof an?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return gn(r)?this.removeLabel(r):Qt(r)?this.killTweensOf(r):(r.parent===this&&eu(this,r),r===this._recent&&(this._recent=this._last),As(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Xt(mi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=bi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=an.delayedCall(0,s||No,a);return o.data="isPause",this._hasPause=1,Ki(this,o,bi(this,r))},t.removePause=function(r){var s=this._first;for(r=bi(this,r);s;)s._start===r&&s.data==="isPause"&&Zr(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Or!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Ri(r),l=this._first,c=br(s),u;l;)l instanceof an?hE(l._targets,o)&&(c?(!Or||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=bi(a,r),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,m=an.to(a,yi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||Sn,onStart:function(){if(a.pause(),!h){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());m._dur!==p&&wa(m,p,0,1).render(m._time,!0,!0),h=1}u&&u.apply(m,d||[])}},s));return f?m.render(0):m},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,yi({startAt:{time:bi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),Xp(this,bi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),Xp(this,bi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+Sn)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=Xt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return As(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),As(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=er,c,u,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(d=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ki(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Xt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;wa(a,a===qt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(qt._ts&&(x0(qt,bc(r,qt)),_0=mi.frame),mi.frame>=Hp){Hp+=Si.autoSleep||120;var s=qt._first;if((!s||!s._ts)&&Si.autoSleep&&mi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||mi.sleep()}}},e}(Fo);yi(jn.prototype,{_lock:0,_hasPause:0,_forcing:0});var FE=function(e,t,n,r,s,a,o){var l=new si(this._pt,e,t,0,1,V0,null,s),c=0,u=0,d,f,h,m,g,p,_,v;for(l.b=n,l.e=r,n+="",r+="",(_=~r.indexOf("random("))&&(r=Uo(r)),a&&(v=[n,r],a(v,e,t),n=v[0],r=v[1]),f=n.match(_u)||[];d=_u.exec(r);)m=d[0],g=r.substring(c,d.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),m!==f[u++]&&(p=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:m.charAt(1)==="="?ha(p,m)-p:parseFloat(m)-p,m:h&&h<4?Math.round:0},c=_u.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(d0.test(r)||_)&&(l.e=0),this._pt=l,l},bh=function(e,t,n,r,s,a,o,l,c,u){Qt(r)&&(r=r(s||0,e,a));var d=e[t],f=n!=="get"?n:Qt(d)?c?e[t.indexOf("set")||!Qt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=Qt(d)?c?GE:H0:wh,m;if(gn(r)&&(~r.indexOf("random(")&&(r=Uo(r)),r.charAt(1)==="="&&(m=ha(f,r)+(Nn(f)||0),(m||m===0)&&(r=m))),!u||f!==r||Bf)return!isNaN(f*r)&&r!==""?(m=new si(this._pt,e,t,+f||0,r-(f||0),typeof d=="boolean"?WE:G0,0,h),c&&(m.fp=c),o&&m.modifier(o,this,e),this._pt=m):(!d&&!(t in e)&&vh(t,r),FE.call(this,e,t,f,r,h,l||Si.stringFilter,c))},BE=function(e,t,n,r,s){if(Qt(e)&&(e=vo(e,s,t,n,r)),!ir(e)||e.style&&e.nodeType||On(e)||u0(e))return gn(e)?vo(e,s,t,n,r):e;var a={},o;for(o in e)a[o]=vo(e[o],s,t,n,r);return a},z0=function(e,t,n,r,s,a){var o,l,c,u;if(hi[e]&&(o=new hi[e]).init(s,o.rawVars?t[e]:BE(t[e],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new si(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==fa))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Or,Bf,Th=function i(e,t,n){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,d=r.yoyoEase,f=r.keyframes,h=r.autoRevert,m=e._dur,g=e._startAt,p=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:p,T=e._overwrite==="auto"&&!mh,S=e.timeline,E=r.easeReverse||d,w,x,M,P,A,I,D,z,L,B,W,O,ee;if(S&&(!f||!s)&&(s="none"),e._ease=Rs(s,Do.ease),e._rEase=E&&(Rs(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||f&&!r.stagger){if(z=p[0]?ws(p[0]).harness:0,O=z&&r[z.prop],w=Ec(r,Sh),g&&(g._zTime<0&&g.progress(1),t<0&&u&&o&&!h?g.render(-1,!0):g.revert(u&&m?jl:fE),g._lazy=0),a){if(Zr(e._startAt=an.set(p,yi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&ii(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En||!o&&!h)&&e._startAt.revert(jl),o&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!g){if(t&&(o=!1),M=yi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&ii(l),immediateRender:o,stagger:0,parent:_},w),O&&(M[z.prop]=O),Zr(e._startAt=an.set(p,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(En?e._startAt.revert(jl):e._startAt.render(-1,!0)),e._zTime=t,!o)i(e._startAt,Sn,Sn);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&ii(l)||l&&!m,x=0;x<p.length;x++){if(A=p[x],D=A._gsap||yh(p)[x]._gsap,e._ptLookup[x]=B={},If[D.id]&&Vr.length&&yc(),W=v===p?x:v.indexOf(A),z&&(L=new z).init(A,O||w,e,W,v)!==!1&&(e._pt=P=new si(e._pt,A,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(G){B[G]=P}),L.priority&&(I=1)),!z||O)for(M in w)hi[M]&&(L=z0(M,w,e,W,A,v))?L.priority&&(I=1):B[M]=P=bh.call(e,A,M,"get",w[M],W,v,0,r.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),T&&e._pt&&(Or=e,qt.killTweensOf(A,B,e.globalTime(t)),ee=!e.parent,Or=0),e._pt&&l&&(If[D.id]=1)}I&&W0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,f&&t<=0&&S.render(er,!0,!0)},zE=function(e,t,n,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Bf=1,e.vars[t]="+=0",Th(e,o),Bf=0,l?Io(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=n-u.s,d.e&&(d.e=jt(n)+Nn(d.e)),d.b&&(d.b=u.s+Nn(d.b))},kE=function(e,t){var n=e[0]?ws(e[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return t;s=ba({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},HE=function(e,t,n,r){var s=t.ease||r||"power1.inOut",a,o;if(On(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},vo=function(e,t,n,r,s){return Qt(e)?e.call(t,n,r,s):gn(e)&&~e.indexOf("random(")?Uo(e):e},wc=Mh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",k0={};ri(wc+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return k0[i]=1});wc=wc.split(",");var an=function(i){l0(e,i);function e(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:go(r))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,m=l.keyframes,g=l.defaults,p=l.scrollTrigger,_=r.parent||qt,v=(On(n)||u0(n)?br(n[0]):"length"in r)?[n]:Ri(n),T,S,E,w,x,M,P,A;if(o._targets=v.length?yh(v):Io("GSAP target "+n+" not found. https://gsap.com",!Si.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,m||f||ul(c)||ul(u)){r=o.vars;var I=r.easeReverse||r.yoyoEase;if(T=o.timeline=new jn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),T.kill(),T.parent=T._dp=dr(o),T._start=0,f||ul(c)||ul(u)){if(w=v.length,P=f&&A0(f),ir(f))for(x in f)~wc.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(S=0;S<w;S++)E=Ec(r,k0),E.stagger=0,I&&(E.easeReverse=I),A&&ba(E,A),M=v[S],E.duration=+vo(c,dr(o),S,M,v),E.delay=(+vo(u,dr(o),S,M,v)||0)-o._delay,!f&&w===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),T.to(M,E,P?P(S,M,v):0),T._ease=mt.none;T.duration()?c=u=0:o.timeline=0}else if(m){go(yi(T.vars.defaults,{ease:"none"})),T._ease=Rs(m.ease||r.ease||"none");var D=0,z,L,B;if(On(m))m.forEach(function(W){return T.to(v,W,">")}),T.duration();else{E={};for(x in m)x==="ease"||x==="easeEach"||HE(x,m[x],E,m.easeEach);for(x in E)for(z=E[x].sort(function(W,O){return W.t-O.t}),D=0,S=0;S<z.length;S++)L=z[S],B={ease:L.e,duration:(L.t-(S?z[S-1].t:0))/100*c},B[x]=L.v,T.to(v,B,D),D+=B.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||o.duration(c=T.duration())}else o.timeline=0;return h===!0&&!mh&&(Or=dr(o),qt.killTweensOf(v),Or=0),Ki(_,dr(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(d||!c&&!m&&o._start===Xt(_._time)&&ii(d)&&gE(dr(o))&&_.data!=="nested")&&(o._tTime=-1e-8,o.render(Math.max(0,-u)||0)),p&&E0(dr(o),p),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,d=r>l-Sn&&!u?l:r<Sn?0:r,f,h,m,g,p,_,v,T;if(!c)vE(this,r,s,a);else if(d!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,T=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,a);if(f=Xt(d%g),d===l?(m=this._repeat,f=c):(p=Xt(d/g),m=~~p,m&&m===p?(f=c,m--):f>c&&(f=c)),_=this._yoyo&&m&1,_&&(f=c-f),p=Ta(this._tTime,g),f===o&&!a&&this._initted&&m===p)return this._tTime=d,this;m!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=a=1,this.render(Xt(g*m),!0).invalidate()._lock=0)}if(!this._initted){if(b0(this,u?r:f,a,s,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var S=f<o;if(S!==this._inv){var E=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!s&&!p&&(gi(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;T&&T.render(r<0?r:T._dur*T._ease(f/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Nf(this,r,s,a),gi(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&gi(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Nf(this,r,!0,!0),(r||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Zr(this,1),!s&&!(u&&!o)&&(d||o||_)&&(gi(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){Oo||mi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Th(this,c),u=this._ease(c/this._dur),zE(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(nu(this,0),this.parent||M0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?so(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Or&&Or.vars.overwrite!==!0)._first||so(this),this.parent&&a!==this.timeline.totalDuration()&&wa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Ri(r):o,c=this._ptLookup,u=this._pt,d,f,h,m,g,p,_;if((!s||s==="all")&&mE(o,l))return s==="all"&&(this._pt=0),so(this);for(d=this._op=this._op||[],s!=="all"&&(gn(s)&&(g={},ri(s,function(v){return g[v]=1}),s=g),s=kE(o,s)),_=o.length;_--;)if(~l.indexOf(o[_])){f=c[_],s==="all"?(d[_]=s,m=f,h={}):(h=d[_]=d[_]||{},m=s);for(g in m)p=f&&f[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&eu(this,p,"_pt"),delete f[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&so(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return xo(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return xo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return qt.killTweensOf(r,s,a)},e}(Fo);yi(an.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ri("staggerTo,staggerFrom,staggerFromTo",function(i){an[i]=function(){var e=new jn,t=Uf.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var wh=function(e,t,n){return e[t]=n},H0=function(e,t,n){return e[t](n)},GE=function(e,t,n,r){return e[t](r.fp,n)},VE=function(e,t,n){return e.setAttribute(t,n)},Ah=function(e,t){return Qt(e[t])?H0:_h(e[t])&&e.setAttribute?VE:wh},G0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},WE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},V0=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Rh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},XE=function(e,t,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,n),s=a},qE=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?eu(this,t,"_pt"):t.dep||(n=1),t=r;return!n},YE=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},W0=function(e){for(var t=e._pt,n,r,s,a;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=s},si=function(){function i(t,n,r,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||G0,this.d=l||this,this.set=c||wh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=YE,this.m=n,this.mt=s,this.tween=r},i}();ri(Mh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Sh[i]=1});Mi.TweenMax=Mi.TweenLite=an;Mi.TimelineLite=Mi.TimelineMax=jn;qt=new jn({sortChildren:!1,defaults:Do,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=O0;var Cs=[],tc={},$E=[],Yp=0,KE=0,Mu=function(e){return(tc[e]||$E).map(function(t){return t()})},Bo=function(){var e=Date.now(),t=[];e-Yp>2&&(Mu("matchMediaInit"),Cs.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,c;for(o in r)a=qi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Mu("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Yp=e,Mu("matchMedia"))},X0=function(){function i(t,n){this.selector=n&&Of(n),this.data=[],this._r=[],this.isReverted=!1,this.id=KE++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Qt(n)&&(s=r,r=n,n=Qt);var a=this,o=function(){var c=Ht,u=a.selector,d;return c&&c!==a&&c.data.push(a),s&&(a.selector=Of(s)),Ht=a,d=r.apply(a,arguments),Qt(d)&&a._r.push(d),Ht=c,a.selector=u,a.isReverted=!1,d};return a.last=o,n===Qt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var r=Ht;Ht=null,n(this),Ht=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof an&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof jn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof an)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Cs.length;a--;)Cs[a].id===this.id&&Cs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Bo):o.removeEventListener("change",Bo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),ZE=function(){function i(t){this.contexts=[],this.scope=t,Ht&&Ht.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ir(n)||(n={matches:n});var a=new X0(0,s||this.scope),o=a.conditions={},l,c,u;Ht&&!a.selector&&(a.selector=Ht.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?u=1:(l=qi.matchMedia(n[c]),l&&(Cs.indexOf(a)<0&&Cs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Bo):l.addEventListener("change",Bo),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(d){return a.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),Ac={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return I0(r)})},timeline:function(e){return new jn(e)},getTweensOf:function(e,t){return qt.getTweensOf(e,t)},getProperty:function(e,t,n,r){gn(e)&&(e=Ri(e)[0]);var s=ws(e||{}).get,a=n?S0:v0;return n==="native"&&(n=""),e&&(t?a((hi[t]&&hi[t].get||s)(e,t,n,r)):function(o,l,c){return a((hi[o]&&hi[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Ri(e),e.length>1){var r=e.map(function(u){return li.quickSetter(u,t,n)}),s=r.length;return function(u){for(var d=s;d--;)r[d](u)}}e=e[0]||{};var a=hi[t],o=ws(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var d=new a;fa._pt=0,d.init(e,n?u+n:u,fa,0,[e]),d.render(1,d),fa._pt&&Rh(1,fa)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var r,s=li.to(e,yi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return qt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Rs(e.ease,Do.ease)),Gp(Do,e||{})},config:function(e){return Gp(Si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!hi[o]&&!Mi[o]&&Io(t+" effect requires "+o+" plugin.")}),gu[t]=function(o,l,c){return n(Ri(o),yi(l||{},s),c)},a&&(jn.prototype[t]=function(o,l,c){return this.add(gu[t](o,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){mt[e]=Rs(t)},parseEase:function(e,t){return arguments.length?Rs(e,t):mt},getById:function(e){return qt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new jn(e),r,s;for(n.smoothChildTiming=ii(e.smoothChildTiming),qt.remove(n),n._dp=0,n._time=n._tTime=qt._time,r=qt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof an&&r.vars.onComplete===r._targets[0]))&&Ki(n,r,r._start-r._delay),r=s;return Ki(qt,n,0),n},context:function(e,t){return e?new X0(e,t):Ht},matchMedia:function(e){return new ZE(e)},matchMediaRefresh:function(){return Cs.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Bo()},addEventListener:function(e,t){var n=tc[e]||(tc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=tc[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:AE,wrapYoyo:RE,distribute:A0,random:C0,snap:R0,normalize:wE,getUnit:Nn,clamp:yE,splitColor:N0,toArray:Ri,selector:Of,mapRange:L0,pipe:bE,unitize:TE,interpolate:CE,shuffle:w0},install:p0,effects:gu,ticker:mi,updateRoot:jn.updateRoot,plugins:hi,globalTimeline:qt,core:{PropTween:si,globals:m0,Tween:an,Timeline:jn,Animation:Fo,getCache:ws,_removeLinkedListItem:eu,reverting:function(){return En},context:function(e){return e&&Ht&&(Ht.data.push(e),e._ctx=Ht),Ht},suppressOverwrites:function(e){return mh=e}}};ri("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Ac[i]=an[i]});mi.add(jn.updateRoot);fa=Ac.to({},{duration:0});var JE=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},QE=function(e,t){var n=e._targets,r,s,a;for(r in t)for(s=n.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=JE(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[s],r))},yu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(gn(s)&&(l={},ri(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}QE(o,s)}}}},li=Ac.registerPlugin({name:"attr",init:function(e,t,n,r,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},yu("roundProps",Ff),yu("modifiers"),yu("snap",R0))||Ac;an.version=jn.version=li.version="3.15.1";h0=1;gh()&&Aa();mt.Power0;mt.Power1;mt.Power2;mt.Power3;mt.Power4;mt.Linear;mt.Quad;mt.Cubic;mt.Quart;mt.Quint;mt.Strong;mt.Elastic;mt.Back;mt.SteppedEase;mt.Bounce;mt.Sine;mt.Expo;mt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $p,Fr,pa,Ch,xs,Kp,Ph,jE=function(){return typeof window<"u"},Tr={},hs=180/Math.PI,ma=Math.PI/180,Ws=Math.atan2,Zp=1e8,Lh=/([A-Z])/g,eb=/(left|right|width|margin|padding|x)/i,tb=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},zf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nb=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ib=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},rb=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},sb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},q0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Y0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ab=function(e,t,n){return e.style[t]=n},ob=function(e,t,n){return e.style.setProperty(t,n)},lb=function(e,t,n){return e._gsap[t]=n},cb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},ub=function(e,t,n,r,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},fb=function(e,t,n,r,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Yt="transform",ai=Yt+"Origin",db=function i(e,t){var n=this,r=this.target,s=r.style,a=r._gsap;if(e in Tr&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=hr(r,o)}):this.tfm[e]=a.x?a[e]:hr(r,e),e===ai&&(this.tfm.zOrigin=a.zOrigin);else return Zi.transform.split(",").forEach(function(o){return i.call(n,o,t)});if(this.props.indexOf(Yt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(ai,t,"")),e=Yt}(s||t)&&this.props.push(e,t,s[e])},$0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hb=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Lh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Ph(),(!s||!s.isStart)&&!n[Yt]&&($0(n),r.zOrigin&&n[ai]&&(n[ai]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},K0=function(e,t){var n={target:e,props:[],revert:hb,save:db};return e._gsap||li.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},Z0,kf=function(e,t){var n=Fr.createElementNS?Fr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Fr.createElement(e);return n&&n.style?n:Fr.createElement(e)},xi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Lh,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Ra(t)||t,1)||""},Jp="O,Moz,ms,Ms,Webkit".split(","),Ra=function(e,t,n){var r=t||xs,s=r.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Jp[a]+e in s););return a<0?null:(a===3?"ms":a>=0?Jp[a]:"")+e},Hf=function(){jE()&&window.document&&($p=window,Fr=$p.document,pa=Fr.documentElement,xs=kf("div")||{style:{}},kf("div"),Yt=Ra(Yt),ai=Yt+"Origin",xs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Z0=!!Ra("perspective"),Ph=li.core.reverting,Ch=1)},Qp=function(e){var t=e.ownerSVGElement,n=kf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),pa.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),pa.removeChild(n),s},jp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},J0=function(e){var t,n;try{t=e.getBBox()}catch{t=Qp(e),n=1}return t&&(t.width||t.height)||n||(t=Qp(e)),t&&!t.width&&!t.x&&!t.y?{x:+jp(e,["x","cx","x1"])||0,y:+jp(e,["y","cy","y1"])||0,width:0,height:0}:t},Q0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&J0(e))},Jr=function(e,t){if(t){var n=e.style,r;t in Tr&&t!==ai&&(t=Yt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Lh,"-$1").toLowerCase())):n.removeAttribute(t)}},Br=function(e,t,n,r,s,a){var o=new si(e._pt,t,n,0,1,a?Y0:q0);return e._pt=o,o.b=r,o.e=s,e._props.push(n),o},em={deg:1,rad:1,turn:1},pb={grid:1,flex:1},Qr=function i(e,t,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=xs.style,l=eb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=r==="px",h=r==="%",m,g,p,_;if(r===a||!s||em[r]||em[a])return s;if(a!=="px"&&!f&&(s=i(e,t,n,"px")),_=e.getCTM&&Q0(e),(h||a==="%")&&(Tr[t]||~t.indexOf("adius")))return m=_?e.getBBox()[l?"width":"height"]:e[u],jt(h?s/m*d:s/100*m);if(o[l?"width":"height"]=d+(f?a:r),g=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===Fr||!g.appendChild)&&(g=Fr.body),p=g._gsap,p&&h&&p.width&&l&&p.time===mi.time&&!p.uncache)return jt(s/p.width*d);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+r,m=e[u],v?e.style[t]=v:Jr(e,t)}else(h||a==="%")&&!pb[xi(g,"display")]&&(o.position=xi(e,"position")),g===e&&(o.position="static"),g.appendChild(xs),m=xs[u],g.removeChild(xs),o.position="absolute";return l&&h&&(p=ws(g),p.time=mi.time,p.width=g[u]),jt(f?m*s/d:m&&s?d/m*s:0)},hr=function(e,t,n,r){var s;return Ch||Hf(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Tr[t]&&t!=="transform"?(s=ko(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Cc(xi(e,ai))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Rc[t]&&Rc[t](e,t,n)||xi(e,t)||g0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Qr(e,t,s,n)+n:s},mb=function(e,t,n,r){if(!n||n==="none"){var s=Ra(t,e,1),a=s&&xi(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=xi(e,"borderTopColor"))}var o=new si(this._pt,e.style,t,0,1,V0),l=0,c=0,u,d,f,h,m,g,p,_,v,T,S,E;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=xi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(g=e.style[t],e.style[t]=r,r=xi(e,t)||r,g?e.style[t]=g:Jr(e,t)),u=[n,r],O0(u),n=u[0],r=u[1],f=n.match(ua)||[],E=r.match(ua)||[],E.length){for(;d=ua.exec(r);)p=d[0],v=r.substring(l,d.index),m?m=(m+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(m=1),p!==(g=f[c++]||"")&&(h=parseFloat(g)||0,S=g.substr((h+"").length),p.charAt(1)==="="&&(p=ha(h,p)+S),_=parseFloat(p),T=p.substr((_+"").length),l=ua.lastIndex-T.length,T||(T=T||Si.units[t]||S,l===r.length&&(r+=T,o.e+=T)),S!==T&&(h=Qr(e,t,g,T)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:h,c:_-h,m:m&&m<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?Y0:q0;return d0.test(r)&&(o.e=0),this._pt=o,o},tm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},_b=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=tm[n]||n,t[1]=tm[r]||r,t.join(" ")},gb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Tr[o]&&(l=1,o=o==="transformOrigin"?ai:Yt),Jr(n,o);l&&(Jr(n,Yt),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ko(n,1),a.uncache=1,$0(r)))}},Rc={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var a=e._pt=new si(e._pt,t,n,0,0,gb);return a.u=r,a.pr=-10,a.tween=s,e._props.push(n),1}}},zo=[1,0,0,1,0,0],j0={},ex=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},nm=function(e){var t=xi(e,Yt);return ex(t)?zo:t.substr(7).match(f0).map(jt)},Dh=function(e,t){var n=e._gsap||ws(e),r=e.style,s=nm(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?zo:s):(s===zo&&!e.offsetParent&&e!==pa&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,pa.appendChild(e)),s=nm(e),l?r.display=l:Jr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):pa.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Gf=function(e,t,n,r,s,a){var o=e._gsap,l=s||Dh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,d=o.xOffset||0,f=o.yOffset||0,h=l[0],m=l[1],g=l[2],p=l[3],_=l[4],v=l[5],T=t.split(" "),S=parseFloat(T[0])||0,E=parseFloat(T[1])||0,w,x,M,P;n?l!==zo&&(x=h*p-m*g)&&(M=S*(p/x)+E*(-g/x)+(g*v-p*_)/x,P=S*(-m/x)+E*(h/x)-(h*v-m*_)/x,S=M,E=P):(w=J0(e),S=w.x+(~T[0].indexOf("%")?S/100*w.width:S),E=w.y+(~(T[1]||T[0]).indexOf("%")?E/100*w.height:E)),r||r!==!1&&o.smooth?(_=S-c,v=E-u,o.xOffset=d+(_*h+v*g)-_,o.yOffset=f+(_*m+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=E,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[ai]="0px 0px",a&&(Br(a,o,"xOrigin",c,S),Br(a,o,"yOrigin",u,E),Br(a,o,"xOffset",d,o.xOffset),Br(a,o,"yOffset",f,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ko=function(e,t){var n=e._gsap||new B0(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=xi(e,ai)||"0",u,d,f,h,m,g,p,_,v,T,S,E,w,x,M,P,A,I,D,z,L,B,W,O,ee,G,R,J,ye,Ne,K,ae;return u=d=f=g=p=_=v=T=S=0,h=m=1,n.svg=!!(e.getCTM&&Q0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Yt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Yt]!=="none"?l[Yt]:"")),r.scale=r.rotate=r.translate="none"),x=Dh(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+"px "+(n.yOrigin-ee.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Gf(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,x)),E=n.xOrigin||0,w=n.yOrigin||0,x!==zo&&(I=x[0],D=x[1],z=x[2],L=x[3],u=B=x[4],d=W=x[5],x.length===6?(h=Math.sqrt(I*I+D*D),m=Math.sqrt(L*L+z*z),g=I||D?Ws(D,I)*hs:0,v=z||L?Ws(z,L)*hs+g:0,v&&(m*=Math.abs(Math.cos(v*ma))),n.svg&&(u-=E-(E*I+w*z),d-=w-(E*D+w*L))):(ae=x[6],Ne=x[7],R=x[8],J=x[9],ye=x[10],K=x[11],u=x[12],d=x[13],f=x[14],M=Ws(ae,ye),p=M*hs,M&&(P=Math.cos(-M),A=Math.sin(-M),O=B*P+R*A,ee=W*P+J*A,G=ae*P+ye*A,R=B*-A+R*P,J=W*-A+J*P,ye=ae*-A+ye*P,K=Ne*-A+K*P,B=O,W=ee,ae=G),M=Ws(-z,ye),_=M*hs,M&&(P=Math.cos(-M),A=Math.sin(-M),O=I*P-R*A,ee=D*P-J*A,G=z*P-ye*A,K=L*A+K*P,I=O,D=ee,z=G),M=Ws(D,I),g=M*hs,M&&(P=Math.cos(M),A=Math.sin(M),O=I*P+D*A,ee=B*P+W*A,D=D*P-I*A,W=W*P-B*A,I=O,B=ee),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,_=180-_),h=jt(Math.sqrt(I*I+D*D+z*z)),m=jt(Math.sqrt(W*W+ae*ae)),M=Ws(B,W),v=Math.abs(M)>2e-4?M*hs:0,S=K?1/(K<0?-K:K):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!ex(xi(e,Yt)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(m*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=f+a,n.scaleX=jt(h),n.scaleY=jt(m),n.rotation=jt(g)+o,n.rotationX=jt(p)+o,n.rotationY=jt(_)+o,n.skewX=v+o,n.skewY=T+o,n.transformPerspective=S+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[ai]=Cc(c)),n.xOffset=n.yOffset=0,n.force3D=Si.force3D,n.renderTransform=n.svg?vb:Z0?tx:xb,n.uncache=0,n},Cc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Eu=function(e,t,n){var r=Nn(t);return jt(parseFloat(t)+parseFloat(Qr(e,"x",n+"px",r)))+r},xb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,tx(e,t)},as="0deg",Za="0px",os=") ",tx=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,m=n.scaleX,g=n.scaleY,p=n.transformPerspective,_=n.force3D,v=n.target,T=n.zOrigin,S="",E=_==="auto"&&e&&e!==1||_===!0;if(T&&(d!==as||u!==as)){var w=parseFloat(u)*ma,x=Math.sin(w),M=Math.cos(w),P;w=parseFloat(d)*ma,P=Math.cos(w),a=Eu(v,a,x*P*-T),o=Eu(v,o,-Math.sin(w)*-T),l=Eu(v,l,M*P*-T+T)}p!==Za&&(S+="perspective("+p+os),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||a!==Za||o!==Za||l!==Za)&&(S+=l!==Za||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+os),c!==as&&(S+="rotate("+c+os),u!==as&&(S+="rotateY("+u+os),d!==as&&(S+="rotateX("+d+os),(f!==as||h!==as)&&(S+="skew("+f+", "+h+os),(m!==1||g!==1)&&(S+="scale("+m+", "+g+os),v.style[Yt]=S||"translate(0, 0)"},vb=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,m=n.xOrigin,g=n.yOrigin,p=n.xOffset,_=n.yOffset,v=n.forceCSS,T=parseFloat(a),S=parseFloat(o),E,w,x,M,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=ma,c*=ma,E=Math.cos(l)*d,w=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(u*=ma,P=Math.tan(c-u),P=Math.sqrt(1+P*P),x*=P,M*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),E*=P,w*=P)),E=jt(E),w=jt(w),x=jt(x),M=jt(M)):(E=d,M=f,w=x=0),(T&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(T=Qr(h,"x",a,"px"),S=Qr(h,"y",o,"px")),(m||g||p||_)&&(T=jt(T+m-(m*E+g*x)+p),S=jt(S+g-(m*w+g*M)+_)),(r||s)&&(P=h.getBBox(),T=jt(T+r/100*P.width),S=jt(S+s/100*P.height)),P="matrix("+E+","+w+","+x+","+M+","+T+","+S+")",h.setAttribute("transform",P),v&&(h.style[Yt]=P)},Sb=function(e,t,n,r,s){var a=360,o=gn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?hs:1),c=l-r,u=r+c+"deg",d,f;return o&&(d=s.split("_")[1],d==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-360)),d==="cw"&&c<0?c=(c+a*Zp)%a-~~(c/a)*a:d==="ccw"&&c>0&&(c=(c-a*Zp)%a-~~(c/a)*a)),e._pt=f=new si(e._pt,t,n,r,c,nb),f.e=u,f.u="deg",e._props.push(n),f},im=function(e,t){for(var n in t)e[n]=t[n];return e},Mb=function(e,t,n){var r=im({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,d,f,h,m;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Yt]=t,o=ko(n,1),Jr(n,Yt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Yt],a[Yt]=t,o=ko(n,1),a[Yt]=c);for(l in Tr)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=Nn(c),m=Nn(u),d=h!==m?Qr(n,l,c,m):parseFloat(c),f=parseFloat(u),e._pt=new si(e._pt,o,l,d,f-d,zf),e._pt.u=m||0,e._props.push(l));im(o,r)};ri("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",a=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(o){return e<2?i+o:"border"+o+i});Rc[e>1?"border"+i:i]=function(o,l,c,u,d){var f,h;if(arguments.length<4)return f=a.map(function(m){return hr(o,m,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},a.forEach(function(m,g){return h[m]=f[g]=f[g]||f[(g-1)/2|0]}),o.init(l,h,d)}});var nx={name:"css",register:Hf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,d,f,h,m,g,p,_,v,T,S,E,w,x,M,P;Ch||Hf(),this.styles=this.styles||K0(e),M=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(u=t[g],!(hi[g]&&z0(g,t,n,r,e,s)))){if(h=typeof u,m=Rc[g],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Uo(u)),m)m(this,e,g,u,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",Wr.lastIndex=0,Wr.test(c)||(p=Nn(c),_=Nn(u),_?p!==_&&(c=Qr(e,g,c,_)+_):p&&(u+=p)),this.add(o,"setProperty",c,u,r,s,0,0,g),a.push(g),M.push(g,0,o[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,r,e,s):l[g],gn(c)&&~c.indexOf("random(")&&(c=Uo(c)),Nn(c+"")||c==="auto"||(c+=Si.units[g]||Nn(hr(e,g))||""),(c+"").charAt(1)==="="&&(c=hr(e,g))):c=hr(e,g),f=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),g in Zi&&(g==="autoAlpha"&&(f===1&&hr(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,o.visibility),Br(this,o,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=Zi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),T=g in Tr,T){if(this.styles.save(g),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=xi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=u,u=xi(e,"perspective"),A?e.style.perspective=A:Jr(e,"perspective")}d=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ko(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new si(this._pt,o,Yt,0,1,E.renderTransform,E,0,-1),S.dep=1),g==="scale")this._pt=new si(this._pt,E,"scaleY",E.scaleY,(v?ha(E.scaleY,v+d):d)-E.scaleY||0,zf),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(ai,0,o[ai]),u=_b(u),E.svg?Gf(e,u,0,w,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==E.zOrigin&&Br(this,E,"zOrigin",E.zOrigin,_),Br(this,o,g,Cc(c),Cc(u)));continue}else if(g==="svgOrigin"){Gf(e,u,1,w,0,this);continue}else if(g in j0){Sb(this,E,g,f,v?ha(f,v+u):u);continue}else if(g==="smoothOrigin"){Br(this,E,"smooth",E.smooth,u);continue}else if(g==="force3D"){E[g]=u;continue}else if(g==="transform"){Mb(this,u,e);continue}}else g in o||(g=Ra(g)||g);if(T||(d||d===0)&&(f||f===0)&&!tb.test(u)&&g in o)p=(c+"").substr((f+"").length),d||(d=0),_=Nn(u)||(g in Si.units?Si.units[g]:p),p!==_&&(f=Qr(e,g,c,_)),this._pt=new si(this._pt,T?E:o,g,f,(v?ha(f,v+d):d)-f,!T&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?sb:zf),this._pt.u=_||0,T&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=rb):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=ib);else if(g in o)mb.call(this,e,g,c,v?v+u:u);else if(g in e)this.add(e,g,c||e[g],v?v+u:u,r,s);else if(g!=="parseTransform"){vh(g,u);continue}T||(g in o?M.push(g,0,o[g]):typeof e[g]=="function"?M.push(g,2,e[g]()):M.push(g,1,c||e[g])),a.push(g)}}x&&W0(this)},render:function(e,t){if(t.tween._time||!Ph())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:hr,aliases:Zi,getSetter:function(e,t,n){var r=Zi[t];return r&&r.indexOf(",")<0&&(t=r),t in Tr&&t!==ai&&(e._gsap.x||hr(e,"x"))?n&&Kp===n?t==="scale"?cb:lb:(Kp=n||{})&&(t==="scale"?ub:fb):e.style&&!_h(e.style[t])?ab:~t.indexOf("-")?ob:Ah(e,t)},core:{_removeProperty:Jr,_getMatrix:Dh}};li.utils.checkPrefix=Ra;li.core.getStyleSaver=K0;(function(i,e,t,n){var r=ri(i+","+e+","+t,function(s){Tr[s]=1});ri(e,function(s){Si.units[s]="deg",j0[s]=1}),Zi[r[13]]=i+","+e,ri(n,function(s){var a=s.split(":");Zi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ri("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Si.units[i]="px"});li.registerPlugin(nx);var $t=li.registerPlugin(nx)||li;$t.core.Tween;function yb(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Eb(i,e,t){return e&&yb(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mn,nc,ei,zr,kr,_a,ix,ps,ga,rx,_r,Oi,sx,ax=function(){return Mn||typeof window<"u"&&(Mn=window.gsap)&&Mn.registerPlugin&&Mn},ox=1,da=[],at=[],tr=[],So=Date.now,Vf=function(e,t){return t},bb=function(){var e=ga.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,at),r.push.apply(r,tr),at=n,tr=r,Vf=function(a,o){return t[a](o)}},Xr=function(e,t){return~tr.indexOf(e)&&tr[tr.indexOf(e)+1][t]},Mo=function(e){return!!~rx.indexOf(e)},Gn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Hn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},fl="scrollLeft",dl="scrollTop",Wf=function(){return _r&&_r.isPressed||at.cache++},Pc=function(e,t){var n=function r(s){if(s||s===0){ox&&ei.history.scrollRestoration!=="manual"&&(ei.history.scrollRestoration="manual");var a=_r&&_r.isPressed;s=r.v=Math.round(s)||(_r&&_r.iOS?1:0),e(s),r.cacheID=at.cache,a&&Vf("ss",s)}else(t||at.cache!==r.cacheID||Vf("ref"))&&(r.cacheID=at.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},Yn={s:fl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Pc(function(i){return arguments.length?ei.scrollTo(i,un.sc()):ei.pageXOffset||zr[fl]||kr[fl]||_a[fl]||0})},un={s:dl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Yn,sc:Pc(function(i){return arguments.length?ei.scrollTo(Yn.sc(),i):ei.pageYOffset||zr[dl]||kr[dl]||_a[dl]||0})},Zn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Mn.utils.toArray)(e)[0]||(typeof e=="string"&&Mn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Tb=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},jr=function(e,t){var n=t.s,r=t.sc;Mo(e)&&(e=zr.scrollingElement||kr);var s=at.indexOf(e),a=r===un.sc?1:2;!~s&&(s=at.push(e)-1),at[s+a]||Gn(e,"scroll",Wf);var o=at[s+a],l=o||(at[s+a]=Pc(Xr(e,n),!0)||(Mo(e)?r:Pc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=Mn.getProperty(e,"scrollBehavior")==="smooth"),l},Xf=function(e,t,n){var r=e,s=e,a=So(),o=a,l=t||50,c=Math.max(500,l*3),u=function(m,g){var p=So();g||p-a>l?(s=r,r=m,o=a,a=p):n?r+=m:r=s+(m-s)/(p-o)*(a-o)},d=function(){s=r=n?0:r,o=a=0},f=function(m){var g=o,p=s,_=So();return(m||m===0)&&m!==r&&u(m),a===o||_-o>c?0:(r+(n?p:-p))/((n?_:a)-g)*1e3};return{update:u,reset:d,getVelocity:f}},Ja=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},rm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},lx=function(){ga=Mn.core.globals().ScrollTrigger,ga&&ga.core&&bb()},cx=function(e){return Mn=e||ax(),!nc&&Mn&&typeof document<"u"&&document.body&&(ei=window,zr=document,kr=zr.documentElement,_a=zr.body,rx=[ei,zr,kr,_a],Mn.utils.clamp,sx=Mn.core.context||function(){},ps="onpointerenter"in _a?"pointer":"mouse",ix=en.isTouch=ei.matchMedia&&ei.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in ei||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Oi=en.eventTypes=("ontouchstart"in kr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in kr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ox=0},500),nc=1),ga||lx(),nc};Yn.op=un;at.cache=0;var en=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){nc||cx(Mn)||console.warn("Please gsap.registerPlugin(Observer)"),ga||lx();var r=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,m=n.wheelSpeed,g=n.event,p=n.onDragStart,_=n.onDragEnd,v=n.onDrag,T=n.onPress,S=n.onRelease,E=n.onRight,w=n.onLeft,x=n.onUp,M=n.onDown,P=n.onChangeX,A=n.onChangeY,I=n.onChange,D=n.onToggleX,z=n.onToggleY,L=n.onHover,B=n.onHoverEnd,W=n.onMove,O=n.ignoreCheck,ee=n.isNormalizer,G=n.onGestureStart,R=n.onGestureEnd,J=n.onWheel,ye=n.onEnable,Ne=n.onDisable,K=n.onClick,ae=n.scrollSpeed,me=n.capture,Ae=n.allowClicks,_e=n.lockAxis,De=n.onLockAxis;this.target=o=Zn(o)||kr,this.vars=n,h&&(h=Mn.utils.toArray(h)),r=r||1e-9,s=s||0,m=m||1,ae=ae||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(ei.getComputedStyle(_a).lineHeight)||22);var _t,Le,Ee,Me,Re,Qe,ot,Y=this,Ye=0,Ut=0,dt=n.passive||!u&&n.passive!==!1,je=jr(o,Yn),It=jr(o,un),Rt=je(),F=It(),et=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Oi[0]==="pointerdown",lt=Mo(o),Ve=o.ownerDocument||zr,ge=[0,0,0],tt=[0,0,0],Oe=0,Ge=function(){return Oe=So()},C=function(pe,se){return(Y.event=pe)&&h&&Tb(pe.target,h)||se&&et&&pe.pointerType!=="touch"||O&&O(pe,se)},y=function(){Y._vx.reset(),Y._vy.reset(),Le.pause(),d&&d(Y)},V=function(){var pe=Y.deltaX=rm(ge),se=Y.deltaY=rm(tt),ie=Math.abs(pe)>=r,ve=Math.abs(se)>=r;I&&(ie||ve)&&I(Y,pe,se,ge,tt),ie&&(E&&Y.deltaX>0&&E(Y),w&&Y.deltaX<0&&w(Y),P&&P(Y),D&&Y.deltaX<0!=Ye<0&&D(Y),Ye=Y.deltaX,ge[0]=ge[1]=ge[2]=0),ve&&(M&&Y.deltaY>0&&M(Y),x&&Y.deltaY<0&&x(Y),A&&A(Y),z&&Y.deltaY<0!=Ut<0&&z(Y),Ut=Y.deltaY,tt[0]=tt[1]=tt[2]=0),(Me||Ee)&&(W&&W(Y),Ee&&(p&&Ee===1&&p(Y),v&&v(Y),Ee=0),Me=!1),Qe&&!(Qe=!1)&&De&&De(Y),Re&&(J(Y),Re=!1),_t=0},le=function(pe,se,ie){ge[ie]+=pe,tt[ie]+=se,Y._vx.update(pe),Y._vy.update(se),c?_t||(_t=requestAnimationFrame(V)):V()},re=function(pe,se){_e&&!ot&&(Y.axis=ot=Math.abs(pe)>Math.abs(se)?"x":"y",Qe=!0),ot!=="y"&&(ge[2]+=pe,Y._vx.update(pe,!0)),ot!=="x"&&(tt[2]+=se,Y._vy.update(se,!0)),c?_t||(_t=requestAnimationFrame(V)):V()},de=function(pe){if(!C(pe,1)){pe=Ja(pe,u);var se=pe.clientX,ie=pe.clientY,ve=se-Y.x,ne=ie-Y.y,we=Y.isDragging;Y.x=se,Y.y=ie,(we||(ve||ne)&&(Math.abs(Y.startX-se)>=s||Math.abs(Y.startY-ie)>=s))&&(Ee||(Ee=we?2:1),we||(Y.isDragging=!0),re(ve,ne))}},xe=Y.onPress=function(oe){C(oe,1)||oe&&oe.button||(Y.axis=ot=null,Le.pause(),Y.isPressed=!0,oe=Ja(oe),Ye=Ut=0,Y.startX=Y.x=oe.clientX,Y.startY=Y.y=oe.clientY,Y._vx.reset(),Y._vy.reset(),Gn(ee?o:Ve,Oi[1],de,dt,!0),Y.deltaX=Y.deltaY=0,T&&T(Y))},H=Y.onRelease=function(oe){if(!C(oe,1)){Hn(ee?o:Ve,Oi[1],de,!0);var pe=!isNaN(Y.y-Y.startY),se=Y.isDragging,ie=se&&(Math.abs(Y.x-Y.startX)>3||Math.abs(Y.y-Y.startY)>3),ve=Ja(oe);!ie&&pe&&(Y._vx.reset(),Y._vy.reset(),u&&Ae&&Mn.delayedCall(.08,function(){if(So()-Oe>300&&!oe.defaultPrevented){if(oe.target.click)oe.target.click();else if(Ve.createEvent){var ne=Ve.createEvent("MouseEvents");ne.initMouseEvent("click",!0,!0,ei,1,ve.screenX,ve.screenY,ve.clientX,ve.clientY,!1,!1,!1,!1,0,null),oe.target.dispatchEvent(ne)}}})),Y.isDragging=Y.isGesturing=Y.isPressed=!1,d&&se&&!ee&&Le.restart(!0),Ee&&V(),_&&se&&_(Y),S&&S(Y,ie)}},j=function(pe){return pe.touches&&pe.touches.length>1&&(Y.isGesturing=!0)&&G(pe,Y.isDragging)},ue=function(){return(Y.isGesturing=!1)||R(Y)},N=function(pe){if(!C(pe)){var se=je(),ie=It();le((se-Rt)*ae,(ie-F)*ae,1),Rt=se,F=ie,d&&Le.restart(!0)}},Q=function(pe){if(!C(pe)){pe=Ja(pe,u),J&&(Re=!0);var se=(pe.deltaMode===1?l:pe.deltaMode===2?ei.innerHeight:1)*m;le(pe.deltaX*se,pe.deltaY*se,0),d&&!ee&&Le.restart(!0)}},$=function(pe){if(!C(pe)){var se=pe.clientX,ie=pe.clientY,ve=se-Y.x,ne=ie-Y.y;Y.x=se,Y.y=ie,Me=!0,d&&Le.restart(!0),(ve||ne)&&re(ve,ne)}},fe=function(pe){Y.event=pe,L(Y)},ce=function(pe){Y.event=pe,B(Y)},he=function(pe){return C(pe)||Ja(pe,u)&&K(Y)};Le=Y._dc=Mn.delayedCall(f||.25,y).pause(),Y.deltaX=Y.deltaY=0,Y._vx=Xf(0,50,!0),Y._vy=Xf(0,50,!0),Y.scrollX=je,Y.scrollY=It,Y.isDragging=Y.isGesturing=Y.isPressed=!1,sx(this),Y.enable=function(oe){return Y.isEnabled||(Gn(lt?Ve:o,"scroll",Wf),a.indexOf("scroll")>=0&&Gn(lt?Ve:o,"scroll",N,dt,me),a.indexOf("wheel")>=0&&Gn(o,"wheel",Q,dt,me),(a.indexOf("touch")>=0&&ix||a.indexOf("pointer")>=0)&&(Gn(o,Oi[0],xe,dt,me),Gn(Ve,Oi[2],H),Gn(Ve,Oi[3],H),Ae&&Gn(o,"click",Ge,!0,!0),K&&Gn(o,"click",he),G&&Gn(Ve,"gesturestart",j),R&&Gn(Ve,"gestureend",ue),L&&Gn(o,ps+"enter",fe),B&&Gn(o,ps+"leave",ce),W&&Gn(o,ps+"move",$)),Y.isEnabled=!0,Y.isDragging=Y.isGesturing=Y.isPressed=Me=Ee=!1,Y._vx.reset(),Y._vy.reset(),Rt=je(),F=It(),oe&&oe.type&&xe(oe),ye&&ye(Y)),Y},Y.disable=function(){Y.isEnabled&&(da.filter(function(oe){return oe!==Y&&Mo(oe.target)}).length||Hn(lt?Ve:o,"scroll",Wf),Y.isPressed&&(Y._vx.reset(),Y._vy.reset(),Hn(ee?o:Ve,Oi[1],de,!0)),Hn(lt?Ve:o,"scroll",N,me),Hn(o,"wheel",Q,me),Hn(o,Oi[0],xe,me),Hn(Ve,Oi[2],H),Hn(Ve,Oi[3],H),Hn(o,"click",Ge,!0),Hn(o,"click",he),Hn(Ve,"gesturestart",j),Hn(Ve,"gestureend",ue),Hn(o,ps+"enter",fe),Hn(o,ps+"leave",ce),Hn(o,ps+"move",$),Y.isEnabled=Y.isPressed=Y.isDragging=!1,Ne&&Ne(Y))},Y.kill=Y.revert=function(){Y.disable();var oe=da.indexOf(Y);oe>=0&&da.splice(oe,1),_r===Y&&(_r=0)},da.push(Y),ee&&Mo(o)&&(_r=Y),Y.enable(g)},Eb(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();en.version="3.15.1";en.create=function(i){return new en(i)};en.register=cx;en.getAll=function(){return da.slice()};en.getById=function(i){return da.filter(function(e){return e.vars.id===i})[0]};ax()&&Mn.registerPlugin(en);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ie,oa,st,Tt,pi,bt,Ih,Lc,Ho,yo,oo,hl,Pn,iu,qf,Xn,sm,am,la,ux,bu,fx,Wn,Yf,dx,hx,Ir,$f,Nh,xa,Uh,qr,Kf,Tu,pl=1,Ln=Date.now,wu=Ln(),Pi=0,lo=0,om=function(e,t,n){var r=di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},lm=function(e,t){return t&&(!di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},wb=function i(){return lo&&requestAnimationFrame(i)},cm=function(){return iu=1},um=function(){return iu=0},Yi=function(e){return e},co=function(e){return Math.round(e*1e5)/1e5||0},px=function(){return typeof window<"u"},mx=function(){return Ie||px()&&(Ie=window.gsap)&&Ie.registerPlugin&&Ie},Us=function(e){return!!~Ih.indexOf(e)},_x=function(e){return(e==="Height"?Uh:st["inner"+e])||pi["client"+e]||bt["client"+e]},gx=function(e){return Xr(e,"getBoundingClientRect")||(Us(e)?function(){return oc.width=st.innerWidth,oc.height=Uh,oc}:function(){return pr(e)})},Ab=function(e,t,n){var r=n.d,s=n.d2,a=n.a;return(a=Xr(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?_x(s):e["client"+s])||0}},Rb=function(e,t){return!t||~tr.indexOf(e)?gx(e):function(){return oc}},Ji=function(e,t){var n=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=Xr(e,n))?a()-gx(e)()[s]:Us(e)?(pi[n]||bt[n])-_x(r):e[n]-e["offset"+r])},ml=function(e,t){for(var n=0;n<la.length;n+=3)(!t||~t.indexOf(la[n+1]))&&e(la[n],la[n+1],la[n+2])},di=function(e){return typeof e=="string"},Un=function(e){return typeof e=="function"},uo=function(e){return typeof e=="number"},ms=function(e){return typeof e=="object"},Qa=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Xs=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},qs=Math.abs,xx="left",vx="top",Oh="right",Fh="bottom",Ps="width",Ls="height",Eo="Right",bo="Left",To="Top",wo="Bottom",sn="padding",Ti="margin",Ca="Width",Bh="Height",cn="px",wi=function(e){return st.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Cb=function(e){var t=wi(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},fm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},pr=function(e,t){var n=t&&wi(e)[qf]!=="matrix(1, 0, 0, 1, 0, 0)"&&Ie.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Dc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Sx=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},Pb=function(e){return function(t){return Ie.utils.snap(Sx(e),t)}},zh=function(e){var t=Ie.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<n.length;o++)if(n[o]>=r)return n[o];return n[o-1]}else for(o=n.length,r+=a;o--;)if(n[o]<=r)return n[o];return n[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},Lb=function(e){return function(t,n){return zh(Sx(e))(t,n.direction)}},_l=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},_n=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},mn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},gl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},dm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},xl={toggleActions:"play",anticipatePin:0},Ic={top:0,left:0,center:.5,bottom:1,right:1},ic=function(e,t){if(di(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Ic?Ic[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},vl=function(e,t,n,r,s,a,o,l){var c=s.startColor,u=s.endColor,d=s.fontSize,f=s.indent,h=s.fontWeight,m=Tt.createElement("div"),g=Us(n)||Xr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,_=g?bt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,T=v?c:u,S="border-color:"+T+";font-size:"+d+";color:"+T+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&g?"fixed;":"absolute;"),(p||l||!g)&&(S+=(r===un?Oh:Fh)+":"+(a+parseFloat(f))+"px;"),o&&(S+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),m._isStart=v,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=S,m.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(m,_.children[0]):_.appendChild(m),m._offset=m["offset"+r.op.d2],rc(m,0,r,v),m},rc=function(e,t,n,r){var s={display:"block"},a=n[r?"os2":"p2"],o=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+a+Ca]=1,s["border"+o+Ca]=0,s[n.p]=t+"px",Ie.set(e,s)},rt=[],Zf={},Go,hm=function(){return Ln()-Pi>34&&(Go||(Go=requestAnimationFrame(vr)))},Ys=function(){(!Wn||!Wn.isPressed||Wn.startX>bt.clientWidth)&&(at.cache++,Wn?Go||(Go=requestAnimationFrame(vr)):vr(),Pi||Fs("scrollStart"),Pi=Ln())},Au=function(){hx=st.innerWidth,dx=st.innerHeight},fo=function(e){at.cache++,(e===!0||!Pn&&!fx&&!Tt.fullscreenElement&&!Tt.webkitFullscreenElement&&(!Yf||hx!==st.innerWidth||Math.abs(st.innerHeight-dx)>st.innerHeight*.25))&&Lc.restart(!0)},Os={},Db=[],Mx=function i(){return mn(Ke,"scrollEnd",i)||vs(!0)},Fs=function(e){return Os[e]&&Os[e].map(function(t){return t()})||Db},fi=[],yx=function(e){for(var t=0;t<fi.length;t+=5)(!e||fi[t+4]&&fi[t+4].query===e)&&(fi[t].style.cssText=fi[t+1],fi[t].getBBox&&fi[t].setAttribute("transform",fi[t+2]||""),fi[t+3].uncache=1)},Ex=function(){at.cache++,at.forEach(function(e){return Un(e)&&(e.rec=e())})},kh=function(e,t){var n;for(Xn=0;Xn<rt.length;Xn++)n=rt[Xn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));qr=!0,t&&yx(t),t||Fs("revert")},bx=function(e,t){at.cache++,(t||!qn)&&at.forEach(function(n){return Un(n)&&n.cacheID++&&(n.rec=0)}),di(e)&&(Nh=e,st.history.scrollRestoration!==e&&(st.history.scrollRestoration=e))},qn,Ds=0,pm,Ib=function(){if(pm!==Ds){var e=pm=Ds;requestAnimationFrame(function(){return e===Ds&&vs(!0)})}},Tx=function(){bt.appendChild(xa),Uh=!Wn&&xa.offsetHeight||st.innerHeight,bt.removeChild(xa)},mm=function(e){return Ho(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},vs=function(e,t){if(pi=Tt.documentElement,bt=Tt.body,Ih=[st,Tt,pi,bt],Pi&&!e&&!qr){_n(Ke,"scrollEnd",Mx);return}Tx(),qn=Ke.isRefreshing=!0,qr||Ex();var n=Fs("refreshInit");ux&&Ke.sort(),t||kh(),at.forEach(function(r){Un(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),rt.slice(0).forEach(function(r){return r.refresh()}),qr=!1,rt.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),Kf=1,mm(!0),rt.forEach(function(r){var s=Ji(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),mm(!1),Kf=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),at.forEach(function(r){Un(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),bx(Nh,1),Lc.pause(),Ds++,qn=2,vr(2),rt.forEach(function(r){return Un(r.vars.onRefresh)&&r.vars.onRefresh(r)}),qn=Ke.isRefreshing=!1,Fs("refresh")},Jf=0,sc=1,Ao,vr=function(e){if(e===2||!qn&&!qr){Ke.isUpdating=!0,Ao&&Ao.update(0);var t=rt.length,n=Ln(),r=n-wu>=50,s=t&&rt[0].scroll();if(sc=Jf>s?-1:1,qn||(Jf=s),r&&(Pi&&!iu&&n-Pi>200&&(Pi=0,Fs("scrollEnd")),oo=wu,wu=n),sc<0){for(Xn=t;Xn-- >0;)rt[Xn]&&rt[Xn].update(0,r);sc=1}else for(Xn=0;Xn<t;Xn++)rt[Xn]&&rt[Xn].update(0,r);Ke.isUpdating=!1}Go=0},Qf=[xx,vx,Fh,Oh,Ti+wo,Ti+Eo,Ti+To,Ti+bo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],ac=Qf.concat([Ps,Ls,"boxSizing","max"+Ca,"max"+Bh,"position",Ti,sn,sn+To,sn+Eo,sn+wo,sn+bo]),Nb=function(e,t,n){va(n);var r=e._gsap;if(r.spacerIsNative)va(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Ru=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=Qf.length,a=t.style,o=e.style,l;s--;)l=Qf[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Fh]=o[Oh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Ps]=Dc(e,Yn)+cn,a[Ls]=Dc(e,un)+cn,a[sn]=o[Ti]=o[vx]=o[xx]="0",va(r),o[Ps]=o["max"+Ca]=n[Ps],o[Ls]=o["max"+Bh]=n[Ls],o[sn]=n[sn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Ub=/([A-Z])/g,va=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,a;for((e.t._gsap||Ie.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Ub,"-$1").toLowerCase())}},Sl=function(e){for(var t=ac.length,n=e.style,r=[],s=0;s<t;s++)r.push(ac[s],n[ac[s]]);return r.t=e,r},Ob=function(e,t,n){for(var r=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},oc={left:0,top:0},_m=function(e,t,n,r,s,a,o,l,c,u,d,f,h,m){Un(e)&&(e=e(l)),di(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?ic("0"+e.substr(3),n):0));var g=h?h.time():0,p,_,v;if(h&&h.seek(0),isNaN(e)||(e=+e),uo(e))h&&(e=Ie.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),o&&rc(o,n,r,!0);else{Un(t)&&(t=t(l));var T=(e||"0").split(" "),S,E,w,x;v=Zn(t,l)||bt,S=pr(v)||{},(!S||!S.left&&!S.top)&&wi(v).display==="none"&&(x=v.style.display,v.style.display="block",S=pr(v),x?v.style.display=x:v.style.removeProperty("display")),E=ic(T[0],S[r.d]),w=ic(T[1]||"0",n),e=S[r.p]-c[r.p]-u+E+s-w,o&&rc(o,w,r,n-w<20||o._isStart&&w>20),n-=n-w}if(m&&(l[m]=e||-.001,e<0&&(e=0)),a){var M=e+n,P=a._isStart;p="scroll"+r.d2,rc(a,M,r,P&&M>20||!P&&(d?Math.max(bt[p],pi[p]):a.parentNode[p])<=M+1),d&&(c=pr(o),d&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+cn))}return h&&v&&(p=pr(v),h.seek(f),_=pr(v),h._caScrollDist=p[r.p]-_[r.p],e=e/h._caScrollDist*f),h&&h.seek(g),h?e:Math.round(e)},Fb=/(webkit|moz|length|cssText|inset)/i,gm=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===bt){e._stOrig=s.cssText,o=wi(e);for(a in o)!+a&&!Fb.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=r}else s.cssText=e._stOrig;Ie.core.getCache(e).uncache=1,t.appendChild(e)}},wx=function(e,t,n){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=r,r=Math.round(a),r}},Ml=function(e,t,n){var r={};r[t.p]="+="+n,Ie.set(e,r)},xm=function(e,t){var n=jr(e,t),r="_scroll"+t.p2,s=function a(o,l,c,u,d){var f=a.tween,h=l.onComplete,m={};c=c||n();var g=wx(n,c,function(){f.kill(),a.tween=0});return d=u&&d||0,u=u||o-c,f&&f.kill(),l[r]=o,l.inherit=!1,l.modifiers=m,m[r]=function(){return g(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){at.cache++,a.tween&&vr()},l.onComplete=function(){a.tween=0,h&&h.call(f)},f=a.tween=Ie.to(e,l),f};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},_n(e,"wheel",n.wheelHandler),Ke.isTouch&&_n(e,"touchmove",n.wheelHandler),s},Ke=function(){function i(t,n){oa||i.register(Ie)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),$f(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!lo){this.update=this.refresh=this.kill=Yi;return}n=fm(di(n)||uo(n)||n.nodeType?{trigger:n}:n,xl);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,f=s.trigger,h=s.pin,m=s.pinSpacing,g=s.invalidateOnRefresh,p=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,T=s.once,S=s.snap,E=s.pinReparent,w=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,P=s.preventOverlaps,A=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Yn:un,I=!d&&d!==0,D=Zn(n.scroller||st),z=Ie.core.getCache(D),L=Us(D),B=("pinType"in n?n.pinType:Xr(D,"pinType")||L&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=I&&n.toggleActions.split(" "),ee="markers"in n?n.markers:xl.markers,G=L?0:parseFloat(wi(D)["border"+A.p2+Ca])||0,R=this,J=n.onRefreshInit&&function(){return n.onRefreshInit(R)},ye=Ab(D,L,A),Ne=Rb(D,L),K=0,ae=0,me=0,Ae=jr(D,A),_e,De,_t,Le,Ee,Me,Re,Qe,ot,Y,Ye,Ut,dt,je,It,Rt,F,et,lt,Ve,ge,tt,Oe,Ge,C,y,V,le,re,de,xe,H,j,ue,N,Q,$,fe,ce;if(R._startClamp=R._endClamp=!1,R._dir=A,p*=45,R.scroller=D,R.scroll=x?x.time.bind(x):Ae,Le=Ae(),qr&&Ae.rec==null&&(Ae.rec=Le),R.vars=n,r=r||n.animation,"refreshPriority"in n&&(ux=1,n.refreshPriority===-9999&&(Ao=R)),z.tweenScroll=z.tweenScroll||{top:xm(D,un),left:xm(D,Yn)},R.tweenTo=_e=z.tweenScroll[A.p],R.scrubDuration=function(ie){j=uo(ie)&&ie,j?H?H.duration(ie):H=Ie.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:j,paused:!0,onComplete:function(){return _&&_(R)}}):(H&&H.progress(1).kill(),H=0)},r&&(r.vars.lazy=!1,r._initted&&!R.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),R.animation=r.pause(),r.scrollTrigger=R,R.scrubDuration(d),de=0,l||(l=r.vars.id)),S&&((!ms(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in bt.style&&Ie.set(L?[bt,pi]:D,{scrollBehavior:"auto"}),at.forEach(function(ie){return Un(ie)&&ie.target===(L?Tt.scrollingElement||pi:D)&&(ie.smooth=!1)}),_t=Un(S.snapTo)?S.snapTo:S.snapTo==="labels"?Pb(r):S.snapTo==="labelsDirectional"?Lb(r):S.directional!==!1?function(ie,ve){return zh(S.snapTo)(ie,Ln()-ae<500?0:ve.direction)}:Ie.utils.snap(S.snapTo),ue=S.duration||{min:.1,max:2},ue=ms(ue)?yo(ue.min,ue.max):yo(ue,ue),N=Ie.delayedCall(S.delay||j/2||.1,function(){var ie=Ae(),ve=Ln()-ae<500,ne=_e.tween;if((ve||Math.abs(R.getVelocity())<10)&&!ne&&!iu&&K!==ie){var we=(ie-Me)/je,nt=r&&!I?r.totalProgress():we,We=ve?0:(nt-xe)/(Ln()-oo)*1e3||0,Ct=Ie.utils.clamp(-we,1-we,qs(We/2)*We/.185),Gt=we+(S.inertia===!1?0:Ct),Pt,Et,xt=S,Jt=xt.onStart,Mt=xt.onInterrupt,ln=xt.onComplete;if(Pt=_t(Gt,R),uo(Pt)||(Pt=Gt),Et=Math.max(0,Math.round(Me+Pt*je)),ie<=Re&&ie>=Me&&Et!==ie){if(ne&&!ne._initted&&ne.data<=qs(Et-ie))return;S.inertia===!1&&(Ct=Pt-we),_e(Et,{duration:ue(qs(Math.max(qs(Gt-nt),qs(Pt-nt))*.185/We/.05||0)),ease:S.ease||"power3",data:qs(Et-ie),onInterrupt:function(){return N.restart(!0)&&Mt&&Xs(R,Mt)},onComplete:function(){R.update(),K=Ae(),r&&!I&&(H?H.resetTo("totalProgress",Pt,r._tTime/r._tDur):r.progress(Pt)),de=xe=r&&!I?r.totalProgress():R.progress,v&&v(R),ln&&Xs(R,ln)}},ie,Ct*je,Et-ie-Ct*je),Jt&&Xs(R,Jt,_e.tween)}}else R.isActive&&K!==ie&&N.restart(!0)}).pause()),l&&(Zf[l]=R),f=R.trigger=Zn(f||h!==!0&&h),ce=f&&f._gsap&&f._gsap.stRevert,ce&&(ce=ce(R)),h=h===!0?f:Zn(h),di(o)&&(o={targets:f,className:o}),h&&(m===!1||m===Ti||(m=!m&&h.parentNode&&h.parentNode.style&&wi(h.parentNode).display==="flex"?!1:sn),R.pin=h,De=Ie.core.getCache(h),De.spacer?It=De.pinState:(w&&(w=Zn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),De.spacerIsNative=!!w,w&&(De.spacerState=Sl(w))),De.spacer=et=w||Tt.createElement("div"),et.classList.add("pin-spacer"),l&&et.classList.add("pin-spacer-"+l),De.pinState=It=Sl(h)),n.force3D!==!1&&Ie.set(h,{force3D:!0}),R.spacer=et=De.spacer,re=wi(h),Ge=re[m+A.os2],Ve=Ie.getProperty(h),ge=Ie.quickSetter(h,A.a,cn),Ru(h,et,re),F=Sl(h)),ee){Ut=ms(ee)?fm(ee,dm):dm,Y=vl("scroller-start",l,D,A,Ut,0),Ye=vl("scroller-end",l,D,A,Ut,0,Y),lt=Y["offset"+A.op.d2];var he=Zn(Xr(D,"content")||D);Qe=this.markerStart=vl("start",l,he,A,Ut,lt,0,x),ot=this.markerEnd=vl("end",l,he,A,Ut,lt,0,x),x&&(fe=Ie.quickSetter([Qe,ot],A.a,cn)),!B&&!(tr.length&&Xr(D,"fixedMarkers")===!0)&&(Cb(L?bt:D),Ie.set([Y,Ye],{force3D:!0}),y=Ie.quickSetter(Y,A.a,cn),le=Ie.quickSetter(Ye,A.a,cn))}if(x){var oe=x.vars.onUpdate,pe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){R.update(0,0,1),oe&&oe.apply(x,pe||[])})}if(R.previous=function(){return rt[rt.indexOf(R)-1]},R.next=function(){return rt[rt.indexOf(R)+1]},R.revert=function(ie,ve){if(!ve)return R.kill(!0);var ne=ie!==!1||!R.enabled,we=Pn;ne!==R.isReverted&&(ne&&(Q=Math.max(Ae(),R.scroll.rec||0),me=R.progress,$=r&&r.progress()),Qe&&[Qe,ot,Y,Ye].forEach(function(nt){return nt.style.display=ne?"none":"block"}),ne&&(Pn=R,R.update(ne)),h&&(!E||!R.isActive)&&(ne?Nb(h,et,It):Ru(h,et,wi(h),C)),ne||R.update(ne),Pn=we,R.isReverted=ne)},R.refresh=function(ie,ve,ne,we){if(!((Pn||!R.enabled)&&!ve)){if(h&&ie&&Pi){_n(i,"scrollEnd",Mx);return}!qn&&J&&J(R),Pn=R,_e.tween&&!ne&&(_e.tween.kill(),_e.tween=0),H&&H.pause(),g&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(k){return k.vars.immediateRender&&k.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var nt=ye(),We=Ne(),Ct=x?x.duration():Ji(D,A),Gt=je<=.01||!je,Pt=0,Et=we||0,xt=ms(ne)?ne.end:n.end,Jt=n.endTrigger||f,Mt=ms(ne)?ne.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),ln=R.pinnedContainer=n.pinnedContainer&&Zn(n.pinnedContainer,R),Bn=f&&Math.max(0,rt.indexOf(R))||0,Ot=Bn,Vt,kt,Se,ke,He,it,Ft,xn,zn,Tn,b,U,X;for(ee&&ms(ne)&&(U=Ie.getProperty(Y,A.p),X=Ie.getProperty(Ye,A.p));Ot-- >0;)it=rt[Ot],it.end||it.refresh(0,1)||(Pn=R),Ft=it.pin,Ft&&(Ft===f||Ft===h||Ft===ln)&&!it.isReverted&&(Tn||(Tn=[]),Tn.unshift(it),it.revert(!0,!0)),it!==rt[Ot]&&(Bn--,Ot--);for(Un(Mt)&&(Mt=Mt(R)),Mt=om(Mt,"start",R),Me=_m(Mt,f,nt,A,Ae(),Qe,Y,R,We,G,B,Ct,x,R._startClamp&&"_startClamp")||(h?-.001:0),Un(xt)&&(xt=xt(R)),di(xt)&&!xt.indexOf("+=")&&(~xt.indexOf(" ")?xt=(di(Mt)?Mt.split(" ")[0]:"")+xt:(Pt=ic(xt.substr(2),nt),xt=di(Mt)?Mt:(x?Ie.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Me):Me)+Pt,Jt=f)),xt=om(xt,"end",R),Re=Math.max(Me,_m(xt||(Jt?"100% 0":Ct),Jt,nt,A,Ae()+Pt,ot,Ye,R,We,G,B,Ct,x,R._endClamp&&"_endClamp"))||-.001,Pt=0,Ot=Bn;Ot--;)it=rt[Ot]||{},Ft=it.pin,Ft&&it.start-it._pinPush<=Me&&!x&&it.end>0&&(Vt=it.end-(R._startClamp?Math.max(0,it.start):it.start),(Ft===f&&it.start-it._pinPush<Me||Ft===ln)&&isNaN(Mt)&&(Pt+=Vt*(1-it.progress)),Ft===h&&(Et+=Vt));if(Me+=Pt,Re+=Pt,R._startClamp&&(R._startClamp+=Pt),R._endClamp&&!qn&&(R._endClamp=Re||-.001,Re=Math.min(Re,Ji(D,A))),je=Re-Me||(Me-=.01)&&.001,Gt&&(me=Ie.utils.clamp(0,1,Ie.utils.normalize(Me,Re,Q))),R._pinPush=Et,Qe&&Pt&&(Vt={},Vt[A.a]="+="+Pt,ln&&(Vt[A.p]="-="+Ae()),Ie.set([Qe,ot],Vt)),h&&!(Kf&&R.end>=Ji(D,A)))Vt=wi(h),ke=A===un,Se=Ae(),tt=parseFloat(Ve(A.a))+Et,!Ct&&Re>1&&(b=(L?Tt.scrollingElement||pi:D).style,b={style:b,value:b["overflow"+A.a.toUpperCase()]},L&&wi(bt)["overflow"+A.a.toUpperCase()]!=="scroll"&&(b.style["overflow"+A.a.toUpperCase()]="scroll")),Ru(h,et,Vt),F=Sl(h),kt=pr(h,!0),xn=B&&jr(D,ke?Yn:un)(),m?(C=[m+A.os2,je+Et+cn],C.t=et,Ot=m===sn?Dc(h,A)+je+Et:0,Ot&&(C.push(A.d,Ot+cn),et.style.flexBasis!=="auto"&&(et.style.flexBasis=Ot+cn)),va(C),ln&&rt.forEach(function(k){k.pin===ln&&k.vars.pinSpacing!==!1&&(k._subPinOffset=!0)}),B&&Ae(Q)):(Ot=Dc(h,A),Ot&&et.style.flexBasis!=="auto"&&(et.style.flexBasis=Ot+cn)),B&&(He={top:kt.top+(ke?Se-Me:xn)+cn,left:kt.left+(ke?xn:Se-Me)+cn,boxSizing:"border-box",position:"fixed"},He[Ps]=He["max"+Ca]=Math.ceil(kt.width)+cn,He[Ls]=He["max"+Bh]=Math.ceil(kt.height)+cn,He[Ti]=He[Ti+To]=He[Ti+Eo]=He[Ti+wo]=He[Ti+bo]="0",He[sn]=Vt[sn],He[sn+To]=Vt[sn+To],He[sn+Eo]=Vt[sn+Eo],He[sn+wo]=Vt[sn+wo],He[sn+bo]=Vt[sn+bo],Rt=Ob(It,He,E),qn&&Ae(0)),r?(zn=r._initted,bu(1),r.render(r.duration(),!0,!0),Oe=Ve(A.a)-tt+je+Et,V=Math.abs(je-Oe)>1,B&&V&&Rt.splice(Rt.length-2,2),r.render(0,!0,!0),zn||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),bu(0)):Oe=je,b&&(b.value?b.style["overflow"+A.a.toUpperCase()]=b.value:b.style.removeProperty("overflow-"+A.a));else if(f&&Ae()&&!x)for(kt=f.parentNode;kt&&kt!==bt;)kt._pinOffset&&(Me-=kt._pinOffset,Re-=kt._pinOffset),kt=kt.parentNode;Tn&&Tn.forEach(function(k){return k.revert(!1,!0)}),R.start=Me,R.end=Re,Le=Ee=qn?Q:Ae(),!x&&!qn&&!qr&&(Le<Q&&Ae(Q),R.scroll.rec=0),R.revert(!1,!0),ae=Ln(),N&&(K=-1,N.restart(!0)),Pn=0,r&&I&&(r._initted||$)&&r.progress()!==$&&r.progress($||0,!0).render(r.time(),!0,!0),(Gt||me!==R.progress||x||g||r&&!r._initted)&&(r&&!I&&(r._initted||me||r.vars.immediateRender!==!1)&&r.totalProgress(x&&Me<-.001&&!me?Ie.utils.normalize(Me,Re,0):me,!0),R.progress=Gt||(Le-Me)/je===me?0:me),h&&m&&(et._pinOffset=Math.round(R.progress*Oe)),H&&H.invalidate(),isNaN(U)||(U-=Ie.getProperty(Y,A.p),X-=Ie.getProperty(Ye,A.p),Ml(Y,A,U),Ml(Qe,A,U-(we||0)),Ml(Ye,A,X),Ml(ot,A,X-(we||0))),Gt&&!qn&&R.update(),u&&!qn&&!dt&&(dt=!0,u(R),dt=!1)}},R.getVelocity=function(){return(Ae()-Ee)/(Ln()-oo)*1e3||0},R.endAnimation=function(){Qa(R.callbackAnimation),r&&(H?H.progress(1):r.paused()?I||Qa(r,R.direction<0,1):Qa(r,r.reversed()))},R.labelToScroll=function(ie){return r&&r.labels&&(Me||R.refresh()||Me)+r.labels[ie]/r.duration()*je||0},R.getTrailing=function(ie){var ve=rt.indexOf(R),ne=R.direction>0?rt.slice(0,ve).reverse():rt.slice(ve+1);return(di(ie)?ne.filter(function(we){return we.vars.preventOverlaps===ie}):ne).filter(function(we){return R.direction>0?we.end<=Me:we.start>=Re})},R.update=function(ie,ve,ne){if(!(x&&!ne&&!ie)){var we=qn===!0?Q:R.scroll(),nt=ie?0:(we-Me)/je,We=nt<0?0:nt>1?1:nt||0,Ct=R.progress,Gt,Pt,Et,xt,Jt,Mt,ln,Bn;if(ve&&(Ee=Le,Le=x?Ae():we,S&&(xe=de,de=r&&!I?r.totalProgress():We)),p&&h&&!Pn&&!pl&&Pi&&(!We&&Me<we+(we-Ee)/(Ln()-oo)*p?We=1e-4:We===1&&Re>we+(we-Ee)/(Ln()-oo)*p&&(We=.9999)),We!==Ct&&R.enabled){if(Gt=R.isActive=!!We&&We<1,Pt=!!Ct&&Ct<1,Mt=Gt!==Pt,Jt=Mt||!!We!=!!Ct,R.direction=We>Ct?1:-1,R.progress=We,Jt&&!Pn&&(Et=We&&!Ct?0:We===1?1:Ct===1?2:3,I&&(xt=!Mt&&O[Et+1]!=="none"&&O[Et+1]||O[Et],Bn=r&&(xt==="complete"||xt==="reset"||xt in r))),P&&(Mt||Bn)&&(Bn||d||!r)&&(Un(P)?P(R):R.getTrailing(P).forEach(function(Se){return Se.endAnimation()})),I||(H&&!Pn&&!pl?(H._dp._time-H._start!==H._time&&H.render(H._dp._time-H._start),H.resetTo?H.resetTo("totalProgress",We,r._tTime/r._tDur):(H.vars.totalProgress=We,H.invalidate().restart())):r&&r.totalProgress(We,!!(Pn&&(ae||ie)))),h){if(ie&&m&&(et.style[m+A.os2]=Ge),!B)ge(co(tt+Oe*We));else if(Jt){if(ln=!ie&&We>Ct&&Re+1>we&&we+1>=Ji(D,A),E)if(!ie&&(Gt||ln)){var Ot=pr(h,!0),Vt=we-Me;gm(h,bt,Ot.top+(A===un?Vt:0)+cn,Ot.left+(A===un?0:Vt)+cn)}else gm(h,et);va(Gt||ln?Rt:F),V&&We<1&&Gt||ge(tt+(We===1&&!ln?Oe:0))}}S&&!_e.tween&&!Pn&&!pl&&N.restart(!0),o&&(Mt||T&&We&&(We<1||!Tu))&&Ho(o.targets).forEach(function(Se){return Se.classList[Gt||T?"add":"remove"](o.className)}),a&&!I&&!ie&&a(R),Jt&&!Pn?(I&&(Bn&&(xt==="complete"?r.pause().totalProgress(1):xt==="reset"?r.restart(!0).pause():xt==="restart"?r.restart(!0):r[xt]()),a&&a(R)),(Mt||!Tu)&&(c&&Mt&&Xs(R,c),W[Et]&&Xs(R,W[Et]),T&&(We===1?R.kill(!1,1):W[Et]=0),Mt||(Et=We===1?1:3,W[Et]&&Xs(R,W[Et]))),M&&!Gt&&Math.abs(R.getVelocity())>(uo(M)?M:2500)&&(Qa(R.callbackAnimation),H?H.progress(1):Qa(r,xt==="reverse"?1:!We,1))):I&&a&&!Pn&&a(R)}if(le){var kt=x?we/x.duration()*(x._caScrollDist||0):we;y(kt+(Y._isFlipped?1:0)),le(kt)}fe&&fe(-we/x.duration()*(x._caScrollDist||0))}},R.enable=function(ie,ve){R.enabled||(R.enabled=!0,_n(D,"resize",fo),L||_n(D,"scroll",Ys),J&&_n(i,"refreshInit",J),ie!==!1&&(R.progress=me=0,Le=Ee=K=Ae()),ve!==!1&&R.refresh())},R.getTween=function(ie){return ie&&_e?_e.tween:H},R.setPositions=function(ie,ve,ne,we){if(x){var nt=x.scrollTrigger,We=x.duration(),Ct=nt.end-nt.start;ie=nt.start+Ct*ie/We,ve=nt.start+Ct*ve/We}R.refresh(!1,!1,{start:lm(ie,ne&&!!R._startClamp),end:lm(ve,ne&&!!R._endClamp)},we),R.update()},R.adjustPinSpacing=function(ie){if(C&&ie){var ve=C.indexOf(A.d)+1;C[ve]=parseFloat(C[ve])+ie+cn,C[1]=parseFloat(C[1])+ie+cn,va(C)}},R.disable=function(ie,ve){if(ie!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,ve||H&&H.pause(),Q=0,De&&(De.uncache=1),J&&mn(i,"refreshInit",J),N&&(N.pause(),_e.tween&&_e.tween.kill()&&(_e.tween=0)),!L)){for(var ne=rt.length;ne--;)if(rt[ne].scroller===D&&rt[ne]!==R)return;mn(D,"resize",fo),L||mn(D,"scroll",Ys)}},R.kill=function(ie,ve){R.disable(ie,ve),H&&!ve&&H.kill(),l&&delete Zf[l];var ne=rt.indexOf(R);ne>=0&&rt.splice(ne,1),ne===Xn&&sc>0&&Xn--,ne=0,rt.forEach(function(we){return we.scroller===R.scroller&&(ne=1)}),ne||qn||qr||(R.scroll.rec=0),r&&(r.scrollTrigger=null,ie&&r.revert({kill:!1}),ve||r.kill()),Qe&&[Qe,ot,Y,Ye].forEach(function(we){return we.parentNode&&we.parentNode.removeChild(we)}),Ao===R&&(Ao=0),h&&(De&&(De.uncache=1),ne=0,rt.forEach(function(we){return we.pin===h&&ne++}),ne||(De.spacer=0)),n.onKill&&n.onKill(R)},rt.push(R),R.enable(!1,!1),ce&&ce(R),r&&r.add&&!je){var se=R.update;R.update=function(){R.update=se,at.cache++,Me||Re||R.refresh()},Ie.delayedCall(.01,R.update),je=.01,Me=Re=0}else R.refresh();h&&Ib()},i.register=function(n){return oa||(Ie=n||mx(),px()&&window.document&&i.enable(),oa=lo),oa},i.defaults=function(n){if(n)for(var r in n)xl[r]=n[r];return xl},i.disable=function(n,r){lo=0,rt.forEach(function(a){return a[r?"kill":"disable"](n)}),mn(st,"wheel",Ys),mn(Tt,"scroll",Ys),clearInterval(hl),mn(Tt,"touchcancel",Yi),mn(bt,"touchstart",Yi),_l(mn,Tt,"pointerdown,touchstart,mousedown",cm),_l(mn,Tt,"pointerup,touchend,mouseup",um),Lc.kill(),ml(mn);for(var s=0;s<at.length;s+=3)gl(mn,at[s],at[s+1]),gl(mn,at[s],at[s+2])},i.enable=function(){if(st=window,Tt=document,pi=Tt.documentElement,bt=Tt.body,Ie){if(Ho=Ie.utils.toArray,yo=Ie.utils.clamp,$f=Ie.core.context||Yi,bu=Ie.core.suppressOverwrites||Yi,Nh=st.history.scrollRestoration||"auto",Jf=st.pageYOffset||0,Ie.core.globals("ScrollTrigger",i),bt){lo=1,xa=document.createElement("div"),xa.style.height="100vh",xa.style.position="absolute",Tx(),wb(),en.register(Ie),i.isTouch=en.isTouch,Ir=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Yf=en.isTouch===1,_n(st,"wheel",Ys),Ih=[st,Tt,pi,bt],Ie.matchMedia?(i.matchMedia=function(u){var d=Ie.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},Ie.addEventListener("matchMediaInit",function(){Ex(),kh()}),Ie.addEventListener("matchMediaRevert",function(){return yx()}),Ie.addEventListener("matchMedia",function(){vs(0,1),Fs("matchMedia")}),Ie.matchMedia().add("(orientation: portrait)",function(){return Au(),Au})):console.warn("Requires GSAP 3.11.0 or later"),Au(),_n(Tt,"scroll",Ys);var n=bt.hasAttribute("style"),r=bt.style,s=r.borderTopStyle,a=Ie.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=pr(bt),un.m=Math.round(o.top+un.sc())||0,Yn.m=Math.round(o.left+Yn.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(bt.setAttribute("style",""),bt.removeAttribute("style")),hl=setInterval(hm,250),Ie.delayedCall(.5,function(){return pl=0}),_n(Tt,"touchcancel",Yi),_n(bt,"touchstart",Yi),_l(_n,Tt,"pointerdown,touchstart,mousedown",cm),_l(_n,Tt,"pointerup,touchend,mouseup",um),qf=Ie.utils.checkPrefix("transform"),ac.push(qf),oa=Ln(),Lc=Ie.delayedCall(.2,vs).pause(),la=[Tt,"visibilitychange",function(){var u=st.innerWidth,d=st.innerHeight;Tt.hidden?(sm=u,am=d):(sm!==u||am!==d)&&fo()},Tt,"DOMContentLoaded",vs,st,"load",vs,st,"resize",fo],ml(_n),rt.forEach(function(u){return u.enable(0,1)}),l=0;l<at.length;l+=3)gl(mn,at[l],at[l+1]),gl(mn,at[l],at[l+2])}else if(Tt){var c=function u(){i.enable(),Tt.removeEventListener("DOMContentLoaded",u)};Tt.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(Tu=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(hl)||(hl=r)&&setInterval(hm,r),"ignoreMobileResize"in n&&(Yf=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ml(mn)||ml(_n,n.autoRefreshEvents||"none"),fx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=Zn(n),a=at.indexOf(s),o=Us(s);~a&&at.splice(a,o?6:2),r&&(o?tr.unshift(st,r,bt,r,pi,r):tr.unshift(s,r))},i.clearMatchMedia=function(n){rt.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var a=(di(n)?Zn(n):n).getBoundingClientRect(),o=a[s?Ps:Ls]*r||0;return s?a.right-o>0&&a.left+o<st.innerWidth:a.bottom-o>0&&a.top+o<st.innerHeight},i.positionInViewport=function(n,r,s){di(n)&&(n=Zn(n));var a=n.getBoundingClientRect(),o=a[s?Ps:Ls],l=r==null?o/2:r in Ic?Ic[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/st.innerWidth:(a.top+l)/st.innerHeight},i.killAll=function(n){if(rt.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Os.killAll||[];Os={},r.forEach(function(s){return s()})}},i}();Ke.version="3.15.1";Ke.saveStyles=function(i){return i?Ho(i).forEach(function(e){if(e&&e.style){var t=fi.indexOf(e);t>=0&&fi.splice(t,5),fi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Ie.core.getCache(e),$f())}}):fi};Ke.revert=function(i,e){return kh(!i,e)};Ke.create=function(i,e){return new Ke(i,e)};Ke.refresh=function(i){return i?fo(!0):(oa||Ke.register())&&vs(!0)};Ke.update=function(i){return++at.cache&&vr(i===!0?2:0)};Ke.clearScrollMemory=bx;Ke.maxScroll=function(i,e){return Ji(i,e?Yn:un)};Ke.getScrollFunc=function(i,e){return jr(Zn(i),e?Yn:un)};Ke.getById=function(i){return Zf[i]};Ke.getAll=function(){return rt.filter(function(i){return i.vars.id!=="ScrollSmoother"})};Ke.isScrolling=function(){return!!Pi};Ke.snapDirectional=zh;Ke.addEventListener=function(i,e){var t=Os[i]||(Os[i]=[]);~t.indexOf(e)||t.push(e)};Ke.removeEventListener=function(i,e){var t=Os[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ke.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var d=[],f=[],h=Ie.delayedCall(r,function(){u(d,f),d=[],f=[]}).pause();return function(m){d.length||h.restart(!0),d.push(m.trigger),f.push(m),s<=d.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&Un(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return Un(s)&&(s=s(),_n(Ke,"refresh",function(){return s=e.batchMax()})),Ho(i).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(Ke.create(c))}),t};var vm=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Cu=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===pi&&i(bt,t)},yl={auto:1,scroll:1},Bb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Ie.core.getCache(s),o=Ln(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==bt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(yl[(l=wi(s)).overflowY]||yl[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Us(s)&&(yl[(l=wi(s)).overflowY]||yl[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Ax=function(e,t,n,r){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&Bb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&_n(Tt,en.eventTypes[0],Mm,!1,!0)},onDisable:function(){return mn(Tt,en.eventTypes[0],Mm,!0)}})},zb=/(input|label|select|textarea)/i,Sm,Mm=function(e){var t=zb.test(e.target.tagName);(t||Sm)&&(e._gsapAllow=!0,Sm=t)},kb=function(e){ms(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Zn(e.target)||pi,u=Ie.core.globals().ScrollSmoother,d=u&&u.get(),f=Ir&&(e.content&&Zn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=jr(c,un),m=jr(c,Yn),g=1,p=(en.isTouch&&st.visualViewport?st.visualViewport.scale*st.visualViewport.width:st.outerWidth)/st.innerWidth,_=0,v=Un(r)?function(){return r(o)}:function(){return r||2.8},T,S,E=Ax(c,e.type,!0,s),w=function(){return S=!1},x=Yi,M=Yi,P=function(){l=Ji(c,un),M=yo(Ir?1:0,l),n&&(x=yo(0,Ji(c,Yn))),T=Ds},A=function(){f._gsap.y=co(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var ee=co(o.deltaY/2),G=M(h.v-ee);if(f&&G!==h.v+h.offset){h.offset=G-h.v;var R=co((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",h.cacheID=at.cache,vr()}return!0}h.offset&&A(),S=!0},D,z,L,B,W=function(){P(),D.isActive()&&D.vars.scrollY>l&&(h()>l?D.progress(1)&&h(l):D.resetTo("scrollY",l))};return f&&Ie.set(f,{y:"+=0"}),e.ignoreCheck=function(O){return Ir&&O.type==="touchmove"&&I()||g>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=g;g=co((st.visualViewport&&st.visualViewport.scale||1)/p),D.pause(),O!==g&&Cu(c,g>1.01?!0:n?!1:"x"),z=m(),L=h(),P(),T=Ds},e.onRelease=e.onGestureStart=function(O,ee){if(h.offset&&A(),!ee)B.restart(!0);else{at.cache++;var G=v(),R,J;n&&(R=m(),J=R+G*.05*-O.velocityX/.227,G*=vm(m,R,J,Ji(c,Yn)),D.vars.scrollX=x(J)),R=h(),J=R+G*.05*-O.velocityY/.227,G*=vm(h,R,J,Ji(c,un)),D.vars.scrollY=M(J),D.invalidate().duration(G).play(.01),(Ir&&D.vars.scrollY>=l||R>=l-1)&&Ie.to({},{onUpdate:W,duration:G})}a&&a(O)},e.onWheel=function(){D._ts&&D.pause(),Ln()-_>1e3&&(T=0,_=Ln())},e.onChange=function(O,ee,G,R,J){if(Ds!==T&&P(),ee&&n&&m(x(R[2]===ee?z+(O.startX-O.x):m()+ee-R[1])),G){h.offset&&A();var ye=J[2]===G,Ne=ye?L+O.startY-O.y:h()+G-J[1],K=M(Ne);ye&&Ne!==K&&(L+=K-Ne),h(K)}(G||ee)&&vr()},e.onEnable=function(){Cu(c,n?!1:"x"),Ke.addEventListener("refresh",W),_n(st,"resize",W),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=m.smooth=!1),E.enable()},e.onDisable=function(){Cu(c,!0),mn(st,"resize",W),Ke.removeEventListener("refresh",W),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new en(e),o.iOS=Ir,Ir&&!h()&&h(1),Ir&&Ie.ticker.add(Yi),B=o._dc,D=Ie.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:wx(h,h(),function(){return D.pause()})},onUpdate:vr,onComplete:B.vars.onComplete}),o};Ke.sort=function(i){if(Un(i))return rt.sort(i);var e=st.pageYOffset||0;return Ke.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+st.innerHeight}),rt.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ke.observe=function(i){return new en(i)};Ke.normalizeScroll=function(i){if(typeof i>"u")return Wn;if(i===!0&&Wn)return Wn.enable();if(i===!1){Wn&&Wn.kill(),Wn=i;return}var e=i instanceof en?i:kb(i);return Wn&&Wn.target===e.target&&Wn.kill(),Us(e.target)&&(Wn=e),e};Ke.core={_getVelocityProp:Xf,_inputObserver:Ax,_scrollers:at,_proxies:tr,bridge:{ss:function(){Pi||Fs("scrollStart"),Pi=Ln()},ref:function(){return Pn}}};mx()&&Ie.registerPlugin(Ke);$t.registerPlugin(Ke);function ym(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function Em(i,e){const t=i||[],n=t.some(o=>o.color_id!==null&&o.color_id!==void 0),r=t.filter(o=>e?o.color_id===e:!n||o.color_id===null),s=new Set,a=[];return r.forEach(o=>{o.size_id&&!s.has(o.size_id)&&(s.add(o.size_id),a.push({id:o.size_id,name:o.size_name||"مقاس",stock_quantity:Number(o.stock_quantity||0),variant_id:o.id}))}),a}function bm(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(o=>o.color_id!==null&&o.color_id!==void 0),s=n.filter(o=>e?o.color_id===e:!r||o.color_id===null),a=s.some(o=>o.size_id!==null&&o.size_id!==void 0);return s.find(o=>t?o.size_id===t:!a||o.size_id===null)||null}function El(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function Pu(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function Hb(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,adding:!1,addUrl:e.addUrl,selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){!this.addUrl||this.adding||(this.adding=!0,Pu(this.addUrl,{quantity:1}).then(({ok:t,data:n})=>{var r,s;if(!t){(r=window.toastr)==null||r.error(n.message||"تعذر إضافة القطعة للسلة");return}(s=window.toastr)==null||s.success(n.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:n.cart_count??n.count}}))}).catch(()=>{var t;(t=window.toastr)==null||t.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1}))}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=El(this.images,this.selectedColorId,this.defaultImage))},colors(){return ym(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return Em(this.variants,this.selectedColorId)},activeVariant(){return bm(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,a=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:a}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=El(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,Pu(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:a,data:o})=>{var l,c;if(!a){(l=window.toastr)==null||l.error(o.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(o.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:o.cart_count??o.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var a;(a=window.toastr)==null||a.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const n=e.replace("__ID__",String(t));fetch(n,{headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok)throw new Error("Failed to load product");const s=await r.json();this.product=s;const a=Array.isArray(s.variants)?s.variants:[],o=a.find(l=>l.stock_quantity>0)||a[0];this.selectedColorId=o?o.color_id:null,this.selectedSizeId=o?o.size_id:null,this.activeImage=El(s.images,this.selectedColorId,s.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return ym((t=this.product)==null?void 0:t.variants)},sizesForColor(){var t;return Em((t=this.product)==null?void 0:t.variants,this.selectedColorId)},activeVariant(){var t;return bm((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=El((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(a=>a.id===this.selectedSizeId&&a.stock_quantity>0)){const a=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=a?a.id:null}},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,Pu(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,a;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(a=window.toastr)==null||a.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function Gb(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&$t.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{$t.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const a=s.querySelectorAll("[data-fashion-card]");a.length>0&&$t.from(a,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&$t.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const a=s.parentElement;if(!a)return;const o=s.scrollWidth-a.clientWidth;if(o>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(o,s.scrollWidth*.35);$t.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}}),window.addEventListener("load",()=>{Ke.sort(),Ke.refresh()},{once:!0})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hh="187",Vb=0,Tm=1,Wb=2,lc=1,Xb=2,ho=3,Bs=0,oi=1,mr=2,Sa=0,Ro=1,wm=2,Am=3,Rm=4,qb=5,ca=100,Yb=101,$b=102,Kb=103,Zb=104,Jb=200,Qb=201,jb=202,eT=203,Rx=204,Cx=205,tT=206,nT=207,iT=208,rT=209,sT=210,aT=211,oT=212,lT=213,cT=214,jf=0,ed=1,td=2,Vo=3,nd=4,id=5,rd=6,sd=7,Px=0,uT=1,fT=2,Sr=0,Lx=1,Dx=2,Ix=3,ru=4,Nx=5,Ux=6,Ox=7,Fx=300,Pa=301,Wo=302,Lu=303,Du=304,ad=1e3,gr=1001,od=1002,yn=1003,dT=1004,bl=1005,ti=1006,Iu=1007,Hr=1008,_i=1009,Bx=1010,zx=1011,Xo=1012,Gh=1013,rr=1014,Qi=1015,sr=1016,Vh=1017,Wh=1018,La=1020,kx=35902,Hx=35899,Gx=1021,Vx=1022,ji=1023,es=1026,Gr=1027,Wx=1028,Xh=1029,zs=1030,qh=1031,Yh=1033,cc=33776,uc=33777,fc=33778,dc=33779,ld=35840,cd=35841,ud=35842,fd=35843,dd=36196,hd=37492,pd=37496,md=37488,_d=37489,Nc=37490,gd=37491,xd=37808,vd=37809,Sd=37810,Md=37811,yd=37812,Ed=37813,bd=37814,Td=37815,wd=37816,Ad=37817,Rd=37818,Cd=37819,Pd=37820,Ld=37821,Dd=36492,Id=36494,Nd=36495,Ud=36283,Od=36284,Uc=36285,Fd=36286,hT=3200,Bd=0,pT=1,Ur="",Dn="srgb",Oc="srgb-linear",Fc="linear",wt="srgb",Nu=7680,mT=519,_T=512,gT=513,xT=514,Xx=515,vT=516,ST=517,qx=518,Yx=519,MT=35044,Cm="300 es",Bi=2e3,qo=2001;function yT(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ET(){const i=Yo("canvas");return i.style.display="block",i}const Pm={};function Lm(...i){const e="THREE."+i.shift();console.log(e,...i)}function $x(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=$x(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function St(...i){i=$x(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hc(...i){const e=i.join(" ");e in Pm||(Pm[e]=!0,Xe(...i))}function bT(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const TT={[jf]:jf,[td]:rd,[nd]:nd,[Vo]:id,[ed]:ed,[rd]:td,[sd]:sd,[id]:Vo};class Vs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=Math.PI/180,zd=180/Math.PI;function tl(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function wT(i,e){return(i%e+e)%e}function Ou(i,e,t){return(1-t)*i+t*e}function AT(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function RT(i,e){if(e.constructor===Float32Array)return i;const t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function CT(i,e){if(e.constructor===Float32Array)return i;const t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const op=class op{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};op.prototype.isVector2=!0;let ft=op;class Ha{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],f=s[a+0],h=s[a+1],m=s[a+2],g=s[a+3];if(d!==g||l!==f||c!==h||u!==m){let p=l*f+c*h+u*m+d*g;p<0&&(f=-f,h=-h,m=-m,g=-g,p=-p);let _=1-o;if(p<.9995){const v=Math.acos(p),T=Math.sin(v);_=Math.sin(_*v)/T,o=Math.sin(o*v)/T,l=l*_+f*o,c=c*_+h*o,u=u*_+m*o,d=d*_+g*o}else{l=l*_+f*o,c=c*_+h*o,u=u*_+m*o,d=d*_+g*o;const v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[a],f=s[a+1],h=s[a+2],m=s[a+3];return e[t]=o*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-o*h,e[t+2]=c*m+u*h+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),d=o(s/2),f=l(n/2),h=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>d){const h=2*Math.sqrt(1+n-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-n-d);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const lp=class lp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lp.prototype.isVector3=!0;let Z=lp;const Fu=new Z,Dm=new Ha,cp=class cp{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],g=r[0],p=r[3],_=r[6],v=r[1],T=r[4],S=r[7],E=r[2],w=r[5],x=r[8];return s[0]=a*g+o*v+l*E,s[3]=a*p+o*T+l*w,s[6]=a*_+o*S+l*x,s[1]=c*g+u*v+d*E,s[4]=c*p+u*T+d*w,s[7]=c*_+u*S+d*x,s[2]=f*g+h*v+m*E,s[5]=f*p+h*T+m*w,s[8]=f*_+h*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,f=o*l-u*s,h=c*s-a*l,m=t*d+n*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=d*g,e[1]=(r*c-u*n)*g,e[2]=(o*n-r*a)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=h*g,e[7]=(n*l-c*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return hc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return hc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return hc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};cp.prototype.isMatrix3=!0;let qe=cp;const Bu=new qe,Im=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function PT(){const i={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===wt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(r.r=Ma(r.r),r.g=Ma(r.g),r.b=Ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?Fc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Oc]:{primaries:e,whitePoint:n,transfer:Fc,toXYZ:Im,fromXYZ:Nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Im,fromXYZ:Nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}const ht=PT();function Mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $s;class LT{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=Yo("canvas")),$s.width=e.width,$s.height=e.height;const r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mr(t[n]/255)*255):t[n]=Mr(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let DT=0;class Kh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=tl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zu(r[a].image)):s.push(zu(r[a]))}else s=zu(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function zu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?LT.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let IT=0;const ku=new Z;class Fn extends Vs{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,n=gr,r=gr,s=ti,a=Hr,o=ji,l=_i,c=Fn.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:IT++}),this.uuid=tl(),this.name="",this.source=new Kh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ad:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ad:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Fx;Fn.DEFAULT_ANISOTROPY=1;const up=class up{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,S=(h+1)/2,E=(_+1)/2,w=(u+f)/4,x=(d+g)/4,M=(m+p)/4;return T>S&&T>E?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=w/n,s=x/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=M/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=x/s,r=M/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-m)/v,this.y=(d-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+h+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};up.prototype.isVector4=!0;let Kt=up;class NT extends Vs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new Fn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Kh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends NT{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kx extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class UT extends Fn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const kc=class kc{constructor(e,t,n,r,s,a,o,l,c,u,d,f,h,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,d,f,h,m,g,p)}set(e,t,n,r,s,a,o,l,c,u,d,f,h,m,g,p){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=r,_[1]=s,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=h,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new kc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ks.setFromMatrixColumn(e,0).length(),s=1/Ks.setFromMatrixColumn(e,1).length(),a=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const f=a*u,h=a*d,m=o*u,g=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-g*c,t[9]=-o*l,t[2]=g-f*c,t[6]=m+h*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,m=c*u,g=c*d;t[0]=f+g*o,t[4]=m*o-h,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=h*o-m,t[6]=g+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,m=c*u,g=c*d;t[0]=f-g*o,t[4]=-a*d,t[8]=m+h*o,t[1]=h+m*o,t[5]=a*u,t[9]=g-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,h=a*d,m=o*u,g=o*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,h=a*c,m=o*l,g=o*c;t[0]=l*u,t[4]=g-f*d,t[8]=m*d+h,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-g*d}else if(e.order==="XZY"){const f=a*l,h=a*c,m=o*l,g=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+g,t[5]=a*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=o*u,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OT,e,FT)}lookAt(e,t,n){const r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Rr.crossVectors(n,ci),Rr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Rr.crossVectors(n,ci)),Rr.normalize(),Tl.crossVectors(ci,Rr),r[0]=Rr.x,r[4]=Tl.x,r[8]=ci.x,r[1]=Rr.y,r[5]=Tl.y,r[9]=ci.y,r[2]=Rr.z,r[6]=Tl.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],g=n[6],p=n[10],_=n[14],v=n[3],T=n[7],S=n[11],E=n[15],w=r[0],x=r[4],M=r[8],P=r[12],A=r[1],I=r[5],D=r[9],z=r[13],L=r[2],B=r[6],W=r[10],O=r[14],ee=r[3],G=r[7],R=r[11],J=r[15];return s[0]=a*w+o*A+l*L+c*ee,s[4]=a*x+o*I+l*B+c*G,s[8]=a*M+o*D+l*W+c*R,s[12]=a*P+o*z+l*O+c*J,s[1]=u*w+d*A+f*L+h*ee,s[5]=u*x+d*I+f*B+h*G,s[9]=u*M+d*D+f*W+h*R,s[13]=u*P+d*z+f*O+h*J,s[2]=m*w+g*A+p*L+_*ee,s[6]=m*x+g*I+p*B+_*G,s[10]=m*M+g*D+p*W+_*R,s[14]=m*P+g*z+p*O+_*J,s[3]=v*w+T*A+S*L+E*ee,s[7]=v*x+T*I+S*B+E*G,s[11]=v*M+T*D+S*W+E*R,s[15]=v*P+T*z+S*O+E*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],g=e[7],p=e[11],_=e[15],v=l*h-c*f,T=o*h-c*d,S=o*f-l*d,E=a*h-c*u,w=a*f-l*u,x=a*d-o*u;return t*(g*v-p*T+_*S)-n*(m*v-p*E+_*w)+r*(m*T-g*E+_*x)-s*(m*S-g*w+p*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],g=e[13],p=e[14],_=e[15],v=t*o-n*a,T=t*l-r*a,S=t*c-s*a,E=n*l-r*o,w=n*c-s*o,x=r*c-s*l,M=u*g-d*m,P=u*p-f*m,A=u*_-h*m,I=d*p-f*g,D=d*_-h*g,z=f*_-h*p,L=v*z-T*D+S*I+E*A-w*P+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/L;return e[0]=(o*z-l*D+c*I)*B,e[1]=(r*D-n*z-s*I)*B,e[2]=(g*x-p*w+_*E)*B,e[3]=(f*w-d*x-h*E)*B,e[4]=(l*A-a*z-c*P)*B,e[5]=(t*z-r*A+s*P)*B,e[6]=(p*S-m*x-_*T)*B,e[7]=(u*x-f*S+h*T)*B,e[8]=(a*D-o*A+c*M)*B,e[9]=(n*A-t*D-s*M)*B,e[10]=(m*w-g*S+_*v)*B,e[11]=(d*S-u*w-h*v)*B,e[12]=(o*P-a*I-l*M)*B,e[13]=(t*I-n*P+r*M)*B,e[14]=(g*T-m*E-p*v)*B,e[15]=(u*E-d*T+f*v)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,f=s*c,h=s*u,m=s*d,g=a*u,p=a*d,_=o*d,v=l*c,T=l*u,S=l*d,E=n.x,w=n.y,x=n.z;return r[0]=(1-(g+_))*E,r[1]=(h+S)*E,r[2]=(m-T)*E,r[3]=0,r[4]=(h-S)*w,r[5]=(1-(f+_))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(m+T)*x,r[9]=(p-v)*x,r[10]=(1-(f+g))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ks.set(r[0],r[1],r[2]).length();const o=Ks.set(r[4],r[5],r[6]).length(),l=Ks.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ii.copy(this);const c=1/a,u=1/o,d=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,t.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Bi,l=!1){const c=this.elements,u=2*s/(t-e),d=2*s/(n-r),f=(t+e)/(t-e),h=(n+r)/(n-r);let m,g;if(l)m=s/(a-s),g=a*s/(a-s);else if(o===Bi)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===qo)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Bi,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-r),f=-(t+e)/(t-e),h=-(n+r)/(n-r);let m,g;if(l)m=1/(a-s),g=a/(a-s);else if(o===Bi)m=-2/(a-s),g=-(a+s)/(a-s);else if(o===qo)m=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};kc.prototype.isMatrix4=!0;let zt=kc;const Ks=new Z,Ii=new zt,OT=new Z(0,0,0),FT=new Z(1,1,1),Rr=new Z,Tl=new Z,ci=new Z,Um=new zt,Om=new Ha;class ts{constructor(e=0,t=0,n=0,r=ts.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Om.setFromEuler(this),this.setFromQuaternion(Om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ts.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let BT=0;const Fm=new Z,Zs=new Ha,or=new zt,wl=new Z,ja=new Z,zT=new Z,kT=new Ha,Bm=new Z(1,0,0),zm=new Z(0,1,0),km=new Z(0,0,1),Hm={type:"added"},HT={type:"removed"},Js={type:"childadded",child:null},Hu={type:"childremoved",child:null};class bn extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BT++}),this.uuid=tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new Z,t=new ts,n=new Ha,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new zt},normalMatrix:{value:new qe}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Bm,e)}rotateY(e){return this.rotateOnAxis(zm,e)}rotateZ(e){return this.rotateOnAxis(km,e)}translateOnAxis(e,t){return Fm.copy(e).applyQuaternion(this.quaternion),this.position.add(Fm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bm,e)}translateY(e){return this.translateOnAxis(zm,e)}translateZ(e){return this.translateOnAxis(km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wl.copy(e):wl.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ja,wl,this.up):or.lookAt(wl,ja,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(or),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hm),Js.child=e,this.dispatchEvent(Js),Js.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(HT),Hu.child=e,this.dispatchEvent(Hu),Hu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hm),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,e,zT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,kT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),h=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bn.DEFAULT_UP=new Z(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xr extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GT={type:"move"};class Gu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,n),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(GT)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Al={h:0,s:0,l:0};function Vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=wT(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Vu(a,s,e+1/3),this.g=Vu(a,s,e),this.b=Vu(a,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Dn){function n(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dn){const n=Zx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dn){return ht.workingToColorSpace(Cn.copy(this),e),Math.round(pt(Cn.r*255,0,255))*65536+Math.round(pt(Cn.g*255,0,255))*256+Math.round(pt(Cn.b*255,0,255))}getHexString(e=Dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Cn.copy(this),t);const n=Cn.r,r=Cn.g,s=Cn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Dn){ht.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,n=Cn.g,r=Cn.b;return e!==Dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Al);const n=Ou(Cr.h,Al.h,t),r=Ou(Cr.s,Al.s,t),s=Ou(Cr.l,Al.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new gt;gt.NAMES=Zx;class Jh extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ts,this.environmentIntensity=1,this.environmentRotation=new ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new Z,lr=new Z,Wu=new Z,cr=new Z,Qs=new Z,js=new Z,Gm=new Z,Xu=new Z,qu=new Z,Yu=new Z,$u=new Kt,Ku=new Kt,Zu=new Kt;class Fi{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ni.subVectors(e,t),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ni.subVectors(r,t),lr.subVectors(n,t),Wu.subVectors(e,t);const a=Ni.dot(Ni),o=Ni.dot(lr),l=Ni.dot(Wu),c=lr.dot(lr),u=lr.dot(Wu),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,m=(a*u-o*l)*f;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(a,cr.y),l.addScaledVector(o,cr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return $u.setScalar(0),Ku.setScalar(0),Zu.setScalar(0),$u.fromBufferAttribute(e,t),Ku.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($u,s.x),a.addScaledVector(Ku,s.y),a.addScaledVector(Zu,s.z),a}static isFrontFacing(e,t,n,r){return Ni.subVectors(n,t),lr.subVectors(e,t),Ni.cross(lr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ni.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Fi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;Qs.subVectors(r,n),js.subVectors(s,n),Xu.subVectors(e,n);const l=Qs.dot(Xu),c=js.dot(Xu);if(l<=0&&c<=0)return t.copy(n);qu.subVectors(e,r);const u=Qs.dot(qu),d=js.dot(qu);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Qs,a);Yu.subVectors(e,s);const h=Qs.dot(Yu),m=js.dot(Yu);if(m>=0&&h<=m)return t.copy(s);const g=h*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(js,o);const p=u*m-h*d;if(p<=0&&d-u>=0&&h-m>=0)return Gm.subVectors(s,r),o=(d-u)/(d-u+(h-m)),t.copy(r).addScaledVector(Gm,o);const _=1/(p+g+f);return a=g*_,o=f*_,t.copy(n).addScaledVector(Qs,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class nl{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(s,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),Cl.subVectors(this.max,eo),ea.subVectors(e.a,eo),ta.subVectors(e.b,eo),na.subVectors(e.c,eo),Pr.subVectors(ta,ea),Lr.subVectors(na,ta),ls.subVectors(ea,na);let t=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-ls.z,ls.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,ls.z,0,-ls.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-ls.y,ls.x,0];return!Ju(t,ea,ta,na,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,ea,ta,na,Cl))?!1:(Pl.crossVectors(Pr,Lr),t=[Pl.x,Pl.y,Pl.z],Ju(t,ea,ta,na,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ui=new Z,Rl=new nl,ea=new Z,ta=new Z,na=new Z,Pr=new Z,Lr=new Z,ls=new Z,eo=new Z,Cl=new Z,Pl=new Z,cs=new Z;function Ju(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){cs.fromArray(i,s);const o=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const rn=new Z,Ll=new ft;let VT=0;class yr extends Vs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=MT,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ll.fromBufferAttribute(this,t),Ll.applyMatrix3(e),this.setXY(t,Ll.x,Ll.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):RT(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):CT(e,this.array)}}class Jx extends yr{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qx extends yr{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Kn extends yr{constructor(e,t,n){super(new Float32Array(e),t,n)}}const WT=new nl,to=new Z,Qu=new Z;class su{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):WT.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const t=to.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(to,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Qu)),this.expandByPoint(to.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let XT=0;const Ei=new zt,ju=new bn,ia=new Z,ui=new nl,no=new nl,pn=new Z;class Li extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XT++}),this.uuid=tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yT(e)?Qx:Jx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return ju.lookAt(e),ju.updateMatrix(),this.applyMatrix4(ju.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new su);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];no.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(ui.min,no.min),ui.expandByPoint(pn),pn.addVectors(ui.max,no.max),ui.expandByPoint(pn)):(ui.expandByPoint(no.min),ui.expandByPoint(no.max))}ui.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(pn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)pn.fromBufferAttribute(o,c),l&&(ia.fromBufferAttribute(e,c),pn.add(ia)),r=Math.max(r,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yr(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new Z,l[P]=new Z;const u=new Z,d=new Z,f=new Z,h=new ft,m=new ft,g=new ft,p=new Z,_=new Z;function v(P,A,I){c[P]=c[A]=c[I]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),f.fromBufferAttribute(n,I),h.fromBufferAttribute(s,P),m.fromBufferAttribute(s,A),g.fromBufferAttribute(s,I),d.sub(u),f.sub(u),m.sub(h),g.sub(h);const D=1/(m.x*g.y-g.x*m.y);isFinite(D)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(D),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(D),o[P].add(p),o[A].add(p),o[I].add(p),l[P].add(_),l[A].add(_),l[I].add(_))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,A=T.length;P<A;++P){const I=T[P],D=I.start,z=I.count;for(let L=D,B=D+z;L<B;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new Z,E=new Z,w=new Z,x=new Z;function M(P){w.fromBufferAttribute(r,P),x.copy(w);const A=o[P];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),E.crossVectors(x,A);const D=E.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,D)}for(let P=0,A=n.count;P<A;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yr(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const r=new Z,s=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,d=new Z;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?h=l[g]*o.data.stride+o.offset:h=l[g]*u;for(let _=0;_<u;_++)f[m++]=c[h++]}return new yr(f,u,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Li,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ef=new Z,qT=new Z,YT=new qe;class Nr{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ef.subVectors(n,t).cross(qT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ef),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||YT.getNormalMatrix(e),r=this.coplanarPoint(ef).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let $T=0;class Ga extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=tl(),this.name="",this.type="Material",this.blending=Ro,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rx,this.blendDst=Cx,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nu,this.stencilZFail=Nu,this.stencilZPass=Nu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new Z,tf=new Z,Dl=new Z,Il=new Z;class Qh{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tf.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(tf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Dl),o=Il.dot(this.direction),l=-Il.dot(Dl),c=Il.lengthSq(),u=Math.abs(1-a*a);let d,f,h,m;if(u>0)if(d=a*l-o,f=a*o-l,m=s*u,d>=0)if(f>=-m)if(f<=m){const g=1/u;d*=g,f*=g,h=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-a*s+o)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(a*s+o)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=a>0?-s:s,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(tf).addScaledVector(Dl,f),h}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,f=e.y-a.y,h=e.z-a.z,m=t.x-a.x,g=t.y-a.y,p=t.z-a.z,_=n.x-a.x,v=n.y-a.y,T=n.z-a.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let x,M,P,A,I,D,z,L,B,W,O,ee;if(S>=E&&S>=w?(P=l,D=d,B=m,ee=_,l>=0?(x=c,M=u,A=f,I=h,z=g,L=p,W=v,O=T):(x=u,M=c,A=h,I=f,z=p,L=g,W=T,O=v)):E>=w?(P=c,D=f,B=g,ee=v,c>=0?(x=u,M=l,A=h,I=d,z=p,L=m,W=T,O=_):(x=l,M=u,A=d,I=h,z=m,L=p,W=_,O=T)):(P=u,D=h,B=p,ee=T,u>=0?(x=l,M=c,A=d,I=f,z=m,L=g,W=_,O=v):(x=c,M=l,A=f,I=d,z=g,L=m,W=v,O=_)),P===0)return null;const G=x/P,R=M/P,J=1/P,ye=A-G*D,Ne=I-R*D,K=z-G*B,ae=L-R*B,me=W-G*ee,Ae=O-R*ee,_e=me*ae-Ae*K,De=ye*Ae-Ne*me,_t=K*Ne-ae*ye;if(r){if(_e<0||De<0||_t<0)return null}else if((_e<0||De<0||_t<0)&&(_e>0||De>0||_t>0))return null;const Le=_e+De+_t;if(Le===0)return null;const Ee=J*(_e*D+De*B+_t*ee);return(Le>0?Ee<0:Ee>0)?null:this.at(Ee/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class KT extends Ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.combine=Px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vm=new zt,us=new Qh,Nl=new su,Wm=new Z,Ul=new Z,Ol=new Z,Fl=new Z,nf=new Z,Bl=new Z,Xm=new Z,zl=new Z;class At extends bn{constructor(e=new Li,t=new KT){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Bl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(nf.fromBufferAttribute(d,e),a?Bl.addScaledVector(nf,u):Bl.addScaledVector(nf.sub(t),u))}t.add(Bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(Nl.containsPoint(us.origin)===!1&&(us.intersectSphere(Nl,Wm)===null||us.origin.distanceToSquared(Wm)>(e.far-e.near)**2))&&(Vm.copy(s).invert(),us.copy(e.ray).applyMatrix4(Vm),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const p=f[m],_=a[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=T;S<E;S+=3){const w=o.getX(S),x=o.getX(S+1),M=o.getX(S+2);r=kl(this,_,e,n,c,u,d,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let p=m,_=g;p<_;p+=3){const v=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);r=kl(this,a,e,n,c,u,d,v,T,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=f.length;m<g;m++){const p=f[m],_=a[p.materialIndex],v=Math.max(p.start,h.start),T=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=T;S<E;S+=3){const w=S,x=S+1,M=S+2;r=kl(this,_,e,n,c,u,d,w,x,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=m,_=g;p<_;p+=3){const v=p,T=p+1,S=p+2;r=kl(this,a,e,n,c,u,d,v,T,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function ZT(i,e,t,n,r,s,a,o){let l;if(e.side===oi?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Bs,o),l===null)return null;zl.copy(o),zl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zl);return c<t.near||c>t.far?null:{distance:c,point:zl.clone(),object:i}}function kl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Ul),i.getVertexPosition(l,Ol),i.getVertexPosition(c,Fl);const u=ZT(i,e,t,n,Ul,Ol,Fl,Xm);if(u){const d=new Z;Fi.getBarycoord(Xm,Ul,Ol,Fl,d),r&&(u.uv=Fi.getInterpolatedAttribute(r,o,l,c,d,new ft)),s&&(u.uv1=Fi.getInterpolatedAttribute(s,o,l,c,d,new ft)),a&&(u.normal=Fi.getInterpolatedAttribute(a,o,l,c,d,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new Z,materialIndex:0};Fi.getNormal(Ul,Ol,Fl,f.normal),u.face=f,u.barycoord=d}return u}class JT extends Fn{constructor(e=null,t=1,n=1,r,s,a,o,l,c=yn,u=yn,d,f){super(null,a,o,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fs=new su,QT=new ft(.5,.5),Hl=new Z;class $o{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,s=new Nr,a=new Nr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],m=s[8],g=s[9],p=s[10],_=s[11],v=s[12],T=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-a,h-u,_-m,E-v).normalize(),r[1].setComponents(c+a,h+u,_+m,E+v).normalize(),r[2].setComponents(c+o,h+d,_+g,E+T).normalize(),r[3].setComponents(c-o,h-d,_-g,E-T).normalize(),n)r[4].setComponents(l,f,p,S).normalize(),r[5].setComponents(c-l,h-f,_-p,E-S).normalize();else if(r[4].setComponents(c-l,h-f,_-p,E-S).normalize(),t===Bi)r[5].setComponents(c+l,h+f,_+p,E+S).normalize();else if(t===qo)r[5].setComponents(l,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);const t=QT.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Hl.x=r.normal.x>0?e.max.x:e.min.x,Hl.y=r.normal.y>0?e.max.y:e.min.y,Hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const qm=new zt;class jh{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];qm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $o),n[r].setFromProjectionMatrix(qm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $o),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new jh().copy(this)}}class ep extends Ga{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ym=new zt,kd=new Qh,Gl=new su,Vl=new Z;class jx extends bn{constructor(e=new Li,t=new ep){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;Ym.copy(r).invert(),kd.copy(e.ray).applyMatrix4(Ym);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let m=f,g=h;m<g;m++){const p=c.getX(m);Vl.fromBufferAttribute(d,p),$m(Vl,p,l,r,e,t,this)}}else{const f=Math.max(0,a.start),h=Math.min(d.count,a.start+a.count);for(let m=f,g=h;m<g;m++)Vl.fromBufferAttribute(d,m),$m(Vl,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function $m(i,e,t,n,r,s,a){const o=kd.distanceSqToPoint(i);if(o<t){const l=new Z;kd.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ev extends Fn{constructor(e=[],t=Pa,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Da extends Fn{constructor(e,t,n=rr,r,s,a,o=yn,l=yn,c,u=es,d=1){if(u!==es&&u!==Gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tv extends Da{constructor(e,t=rr,n=Pa,r,s,a=yn,o=yn,l,c=es){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class nv extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ci extends Li{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,n,t,e,a,s,0),m("z","y","x",1,-1,n,t,-e,a,s,1),m("x","z","y",1,1,e,n,t,r,a,2),m("x","z","y",1,-1,e,n,-t,r,a,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Kn(c,3)),this.setAttribute("normal",new Kn(u,3)),this.setAttribute("uv",new Kn(d,2));function m(g,p,_,v,T,S,E,w,x,M,P){const A=S/x,I=E/M,D=S/2,z=E/2,L=w/2,B=x+1,W=M+1;let O=0,ee=0;const G=new Z;for(let R=0;R<W;R++){const J=R*I-z;for(let ye=0;ye<B;ye++){const Ne=ye*A-D;G[g]=Ne*v,G[p]=J*T,G[_]=L,c.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[_]=w>0?1:-1,u.push(G.x,G.y,G.z),d.push(ye/x),d.push(1-R/M),O+=1}}for(let R=0;R<M;R++)for(let J=0;J<x;J++){const ye=f+J+B*R,Ne=f+J+B*(R+1),K=f+(J+1)+B*(R+1),ae=f+(J+1)+B*R;l.push(ye,Ne,ae),l.push(Ne,K,ae),ee+=6}o.addGroup(h,ee,P),h+=ee,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ss extends Li{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],f=[],h=[];let m=0;const g=[],p=n/2;let _=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Kn(d,3)),this.setAttribute("normal",new Kn(f,3)),this.setAttribute("uv",new Kn(h,2));function v(){const S=new Z,E=new Z;let w=0;const x=(t-e)/n;for(let M=0;M<=s;M++){const P=[],A=M/s,I=A*(t-e)+e;for(let D=0;D<=r;D++){const z=D/r,L=z*l+o,B=Math.sin(L),W=Math.cos(L);E.x=I*B,E.y=-A*n+p,E.z=I*W,d.push(E.x,E.y,E.z),S.set(B,x,W).normalize(),f.push(S.x,S.y,S.z),h.push(z,1-A),P.push(m++)}g.push(P)}for(let M=0;M<r;M++)for(let P=0;P<s;P++){const A=g[P][M],I=g[P+1][M],D=g[P+1][M+1],z=g[P][M+1];(e>0||P!==0)&&(u.push(A,I,z),w+=3),(t>0||P!==s-1)&&(u.push(I,D,z),w+=3)}c.addGroup(_,w,0),_+=w}function T(S){const E=m,w=new ft,x=new Z;let M=0;const P=S===!0?e:t,A=S===!0?1:-1;for(let D=1;D<=r;D++)d.push(0,p*A,0),f.push(0,A,0),h.push(.5,.5),m++;const I=m;for(let D=0;D<=r;D++){const L=D/r*l+o,B=Math.cos(L),W=Math.sin(L);x.x=P*W,x.y=p*A,x.z=P*B,d.push(x.x,x.y,x.z),f.push(0,A,0),w.x=B*.5+.5,w.y=W*.5*A+.5,h.push(w.x,w.y),m++}for(let D=0;D<r;D++){const z=E+D,L=I+D;S===!0?u.push(L,L+1,z):u.push(L+1,L,z),M+=3}c.addGroup(_,M,S===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ss(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Va extends Li{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,h=[],m=[],g=[],p=[];for(let _=0;_<u;_++){const v=_*f-a;for(let T=0;T<c;T++){const S=T*d-s;m.push(S,-v,0),g.push(0,0,1),p.push(T/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<o;v++){const T=v+c*_,S=v+c*(_+1),E=v+1+c*(_+1),w=v+1+c*_;h.push(T,S,w),h.push(S,E,w)}this.setIndex(h),this.setAttribute("position",new Kn(m,3)),this.setAttribute("normal",new Kn(g,3)),this.setAttribute("uv",new Kn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yr extends Li{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],d=[],f=new Z,h=new Z,m=new Z;for(let g=0;g<=n;g++){const p=a+g/n*o;for(let _=0;_<=r;_++){const v=_/r*s;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),m.subVectors(h,f).normalize(),u.push(m.x,m.y,m.z),d.push(_/r),d.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=r;p++){const _=(r+1)*g+p-1,v=(r+1)*(g-1)+p-1,T=(r+1)*(g-1)+p,S=(r+1)*g+p;l.push(_,v,S),l.push(v,T,S)}this.setIndex(l),this.setAttribute("position",new Kn(c,3)),this.setAttribute("normal",new Kn(u,3)),this.setAttribute("uv",new Kn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ia(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Km(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Km(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Vn(i){const e={};for(let t=0;t<i.length;t++){const n=Ia(i[t]);for(const r in n)e[r]=n[r]}return e}function Km(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function iv(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const ew={clone:Ia,merge:Vn};var tw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ks extends Ga{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tw,this.fragmentShader=nw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ia(e.uniforms),this.uniformsGroups=jT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(r.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class iw extends ks{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Jn extends Ga{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bd,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rw extends Ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sw extends Ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zm(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class aw{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){const h=c[d],m=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ow=new aw;class tp{constructor(e){this.manager=e!==void 0?e:ow,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}tp.DEFAULT_MATERIAL_NAME="__DEFAULT";const ra=new WeakMap;class lw extends tp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=rf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let d=ra.get(a);d===void 0&&(d=[],ra.set(a,d)),d.push({onLoad:t,onError:r})}return a}const o=Yo("img");function l(){u(),t&&t(this);const d=ra.get(this)||[];for(let f=0;f<d.length;f++){const h=d[f];h.onLoad&&h.onLoad(this)}ra.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),rf.remove(`image:${e}`);const f=ra.get(this)||[];for(let h=0;h<f.length;h++){const m=f[h];m.onError&&m.onError(d)}ra.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),rf.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class rv extends tp{constructor(e){super(e)}load(e,t,n,r){const s=new Fn,a=new lw(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class np extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const sf=new zt,Jm=new Z,Qm=new Z;class sv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jm),Qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Wl=new Z,Xl=new Ha,Vi=new Z;class av extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wl,Xl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wl,Xl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new Z,jm=new ft,e_=new ft;class Qn extends av{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zd*2*Math.atan(Math.tan(Uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,jm,e_),t.subVectors(e_,jm)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Uu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cw extends sv{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Co extends np{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ov extends av{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class uw extends sv{constructor(){super(new ov(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ip extends np{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new uw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class rp extends np{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const sa=-90,aa=1;class Hd extends bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(sa,aa,e,t);r.layers=this.layers,this.add(r);const s=new Qn(sa,aa,e,t);s.layers=this.layers,this.add(s);const a=new Qn(sa,aa,e,t);a.layers=this.layers,this.add(a);const o=new Qn(sa,aa,e,t);o.layers=this.layers,this.add(o);const l=new Qn(sa,aa,e,t);l.layers=this.layers,this.add(l);const c=new Qn(sa,aa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class fw extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const t_=new zt;class dw{constructor(e,t,n=0,r=1/0){this.ray=new Qh(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Zh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):St("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return t_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(t_),this}intersectObject(e,t=!0,n=[]){return Gd(e,this,n,t),n.sort(n_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Gd(e[r],this,n,t);return n.sort(n_),n}}function n_(i,e){return i.distance-e.distance}function Gd(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Gd(s[a],e,t,!0)}}const fp=class fp{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};fp.prototype.isMatrix2=!0;let i_=fp;function r_(i,e,t,n){const r=hw(n);switch(t){case Gx:return i*e;case Wx:return i*e/r.components*r.byteLength;case Xh:return i*e/r.components*r.byteLength;case zs:return i*e*2/r.components*r.byteLength;case qh:return i*e*2/r.components*r.byteLength;case Vx:return i*e*3/r.components*r.byteLength;case ji:return i*e*4/r.components*r.byteLength;case Yh:return i*e*4/r.components*r.byteLength;case cc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cd:case fd:return Math.max(i,16)*Math.max(e,8)/4;case ld:case ud:return Math.max(i,8)*Math.max(e,8)/2;case dd:case hd:case md:case _d:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pd:case Nc:case gd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Md:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ad:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dd:case Id:case Nd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ud:case Od:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uc:case Fd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hw(i){switch(i){case _i:case Bx:return{byteLength:1,components:1};case Xo:case zx:case sr:return{byteLength:2,components:1};case Vh:case Wh:return{byteLength:2,components:4};case rr:case Gh:case Qi:return{byteLength:4,components:1};case kx:case Hx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hh}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function lv(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function pw(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],g=d[h];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,d[f]=g)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const g=d[h];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var mw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_w=`#ifdef USE_ALPHAHASH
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
#endif`,gw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mw=`#ifdef USE_AOMAP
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
#endif`,yw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ew=`#ifdef USE_BATCHING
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
#endif`,bw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ww=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Aw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rw=`#ifdef USE_IRIDESCENCE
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
#endif`,Cw=`#ifdef USE_BUMPMAP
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
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bw=`#define PI 3.141592653589793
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
} // validated`,zw=`vec3 transformedNormal = objectNormal;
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
#endif`,kw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ww="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qw=`#ifdef USE_ENVMAP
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
#endif`,Yw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$w=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zw=`#ifdef USE_ENVMAP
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
#endif`,Jw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tA=`#ifdef USE_GRADIENTMAP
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
}`,nA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,aA=`#ifdef USE_ENVMAP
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
#endif`,oA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cA=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fA=`PhysicalMaterial material;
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
#endif`,dA=`uniform sampler2D dfgLUT;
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
}`,hA=`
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
#endif`,pA=`#if defined( RE_IndirectDiffuse )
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
#endif`,mA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_A=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,EA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bA=`#if defined( USE_POINTS_UV )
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
#endif`,TA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RA=`#if defined( USE_MORPHCOLORS )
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
#endif`,CA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PA=`#ifdef USE_MORPHTARGETS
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
#endif`,LA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FA=`#ifdef USE_NORMALMAP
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
#endif`,BA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,WA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$A=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jA=`float getShadowMask() {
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
}`,e1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,n1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,c1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const p1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform float backgroundBlurriness;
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`uniform float scale;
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
}`,A1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,N1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,F1=`#define PHONG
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
}`,B1=`#define STANDARD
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
}`,z1=`#define STANDARD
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
}`,k1=`#define TOON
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
}`,H1=`#define TOON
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
}`,G1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,q1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:mw,alphahash_pars_fragment:_w,alphamap_fragment:gw,alphamap_pars_fragment:xw,alphatest_fragment:vw,alphatest_pars_fragment:Sw,aomap_fragment:Mw,aomap_pars_fragment:yw,batching_pars_vertex:Ew,batching_vertex:bw,begin_vertex:Tw,beginnormal_vertex:ww,bsdfs:Aw,iridescence_fragment:Rw,bumpmap_pars_fragment:Cw,clipping_planes_fragment:Pw,clipping_planes_pars_fragment:Lw,clipping_planes_pars_vertex:Dw,clipping_planes_vertex:Iw,color_fragment:Nw,color_pars_fragment:Uw,color_pars_vertex:Ow,color_vertex:Fw,common:Bw,defaultnormal_vertex:zw,displacementmap_pars_vertex:kw,displacementmap_vertex:Hw,emissivemap_fragment:Gw,emissivemap_pars_fragment:Vw,colorspace_fragment:Ww,colorspace_pars_fragment:Xw,envmap_fragment:qw,envmap_common_pars_fragment:Yw,envmap_pars_fragment:$w,envmap_pars_vertex:Kw,envmap_physical_pars_fragment:aA,envmap_vertex:Zw,fog_vertex:Jw,fog_pars_vertex:Qw,fog_fragment:jw,fog_pars_fragment:eA,gradientmap_pars_fragment:tA,lightmap_pars_fragment:nA,lights_lambert_fragment:iA,lights_lambert_pars_fragment:rA,lights_pars_begin:sA,lights_toon_fragment:oA,lights_toon_pars_fragment:lA,lights_phong_fragment:cA,lights_phong_pars_fragment:uA,lights_physical_fragment:fA,lights_physical_pars_fragment:dA,lights_fragment_begin:hA,lights_fragment_maps:pA,lights_fragment_end:mA,lightprobes_pars_fragment:_A,logdepthbuf_fragment:gA,logdepthbuf_pars_fragment:xA,logdepthbuf_pars_vertex:vA,logdepthbuf_vertex:SA,map_fragment:MA,map_pars_fragment:yA,map_particle_fragment:EA,map_particle_pars_fragment:bA,metalnessmap_fragment:TA,metalnessmap_pars_fragment:wA,morphinstance_vertex:AA,morphcolor_vertex:RA,morphnormal_vertex:CA,morphtarget_pars_vertex:PA,morphtarget_vertex:LA,normal_fragment_begin:DA,normal_fragment_maps:IA,normal_pars_fragment:NA,normal_pars_vertex:UA,normal_vertex:OA,normalmap_pars_fragment:FA,clearcoat_normal_fragment_begin:BA,clearcoat_normal_fragment_maps:zA,clearcoat_pars_fragment:kA,iridescence_pars_fragment:HA,opaque_fragment:GA,packing:VA,premultiplied_alpha_fragment:WA,project_vertex:XA,dithering_fragment:qA,dithering_pars_fragment:YA,roughnessmap_fragment:$A,roughnessmap_pars_fragment:KA,shadowmap_pars_fragment:ZA,shadowmap_pars_vertex:JA,shadowmap_vertex:QA,shadowmask_pars_fragment:jA,skinbase_vertex:e1,skinning_pars_vertex:t1,skinning_vertex:n1,skinnormal_vertex:i1,specularmap_fragment:r1,specularmap_pars_fragment:s1,tonemapping_fragment:a1,tonemapping_pars_fragment:o1,transmission_fragment:l1,transmission_pars_fragment:c1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:h1,background_vert:p1,background_frag:m1,backgroundCube_vert:_1,backgroundCube_frag:g1,cube_vert:x1,cube_frag:v1,depth_vert:S1,depth_frag:M1,distance_vert:y1,distance_frag:E1,equirect_vert:b1,equirect_frag:T1,linedashed_vert:w1,linedashed_frag:A1,meshbasic_vert:R1,meshbasic_frag:C1,meshlambert_vert:P1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:I1,meshnormal_vert:N1,meshnormal_frag:U1,meshphong_vert:O1,meshphong_frag:F1,meshphysical_vert:B1,meshphysical_frag:z1,meshtoon_vert:k1,meshtoon_frag:H1,points_vert:G1,points_frag:V1,shadow_vert:W1,shadow_frag:X1,sprite_vert:q1,sprite_frag:Y1},Ce={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},$i={basic:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Vn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Vn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new gt(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Vn([Ce.points,Ce.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Vn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Vn([Ce.common,Ce.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Vn([Ce.sprite,Ce.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:Vn([Ce.common,Ce.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:Vn([Ce.lights,Ce.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};$i.physical={uniforms:Vn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ql={r:0,b:0,g:0},$1=new zt,cv=new qe;cv.set(-1,0,0,0,1,0,0,0,1);function K1(i,e,t,n,r,s){const a=new gt(0);let o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){const S=v.backgroundBlurriness>0;T=e.get(T,S)}return T}function m(v){let T=!1;const S=h(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),T=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,T){const S=h(T);S&&S.isCubeTexture?(c===void 0&&(c=new At(new Ci(1,1,1),new ks({name:"BackgroundCubeMaterial",uniforms:Ia($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($1.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cv),c.material.toneMapped=ht.getTransfer(S.colorSpace)!==wt,(u!==S||d!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new At(new Va(2,2),new ks({name:"BackgroundMaterial",uniforms:Ia($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ht.getTransfer(S.colorSpace)!==wt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(ql,iv(i)),t.buffers.color.setClear(ql.r,ql.g,ql.b,T,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:m,addToRenderList:g,dispose:_}}function Z1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,a=!1;function o(I,D,z,L,B){let W=!1;const O=d(I,L,z,D);s!==O&&(s=O,c(s.object)),W=h(I,L,z,B),W&&m(I,L,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,S(I,D,z,L),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,D,z,L){const B=L.wireframe===!0;let W=n[D.id];W===void 0&&(W={},n[D.id]=W);const O=I.isInstancedMesh===!0?I.id:0;let ee=W[O];ee===void 0&&(ee={},W[O]=ee);let G=ee[z.id];G===void 0&&(G={},ee[z.id]=G);let R=G[B];return R===void 0&&(R=f(l()),G[B]=R),R}function f(I){const D=[],z=[],L=[];for(let B=0;B<t;B++)D[B]=0,z[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:z,attributeDivisors:L,object:I,attributes:{},index:null}}function h(I,D,z,L){const B=s.attributes,W=D.attributes;let O=0;const ee=z.getAttributes();for(const G in ee)if(ee[G].location>=0){const J=B[G];let ye=W[G];if(ye===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),J===void 0||J.attribute!==ye||ye&&J.data!==ye.data)return!0;O++}return s.attributesNum!==O||s.index!==L}function m(I,D,z,L){const B={},W=D.attributes;let O=0;const ee=z.getAttributes();for(const G in ee)if(ee[G].location>=0){let J=W[G];J===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));const ye={};ye.attribute=J,J&&J.data&&(ye.data=J.data),B[G]=ye,O++}s.attributes=B,s.attributesNum=O,s.index=L}function g(){const I=s.newAttributes;for(let D=0,z=I.length;D<z;D++)I[D]=0}function p(I){_(I,0)}function _(I,D){const z=s.newAttributes,L=s.enabledAttributes,B=s.attributeDivisors;z[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),B[I]!==D&&(i.vertexAttribDivisor(I,D),B[I]=D)}function v(){const I=s.newAttributes,D=s.enabledAttributes;for(let z=0,L=D.length;z<L;z++)D[z]!==I[z]&&(i.disableVertexAttribArray(z),D[z]=0)}function T(I,D,z,L,B,W,O){O===!0?i.vertexAttribIPointer(I,D,z,B,W):i.vertexAttribPointer(I,D,z,L,B,W)}function S(I,D,z,L){g();const B=L.attributes,W=z.getAttributes(),O=D.defaultAttributeValues;for(const ee in W){const G=W[ee];if(G.location>=0){let R=B[ee];if(R===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(R=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(R=I.instanceColor)),R!==void 0){const J=R.normalized,ye=R.itemSize,Ne=e.get(R);if(Ne===void 0)continue;const K=Ne.buffer,ae=Ne.type,me=Ne.bytesPerElement,Ae=ae===i.INT||ae===i.UNSIGNED_INT||R.gpuType===Gh;if(R.isInterleavedBufferAttribute){const _e=R.data,De=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,_t=R.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Le=0;Le<G.locationSize;Le++)_(G.location+Le,_e.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Le=0;Le<G.locationSize;Le++)T(G.location+Le,ye/G.locationSize,ae,J,De*me,(_t+ye/G.locationSize*Le)*me,Ae)}else{if(R.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)_(G.location+_e,R.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let _e=0;_e<G.locationSize;_e++)p(G.location+_e);i.bindBuffer(i.ARRAY_BUFFER,K);for(let _e=0;_e<G.locationSize;_e++)T(G.location+_e,ye/G.locationSize,ae,J,ye*me,ye/G.locationSize*_e*me,Ae)}}else if(O!==void 0){const J=O[ee];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(G.location,J);break;case 3:i.vertexAttrib3fv(G.location,J);break;case 4:i.vertexAttrib4fv(G.location,J);break;default:i.vertexAttrib1fv(G.location,J)}}}}v()}function E(){P();for(const I in n){const D=n[I];for(const z in D){const L=D[z];for(const B in L){const W=L[B];for(const O in W)u(W[O].object),delete W[O];delete L[B]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const D=n[I.id];for(const z in D){const L=D[z];for(const B in L){const W=L[B];for(const O in W)u(W[O].object),delete W[O];delete L[B]}}delete n[I.id]}function x(I){for(const D in n){const z=n[D];for(const L in z){const B=z[L];if(B[I.id]===void 0)continue;const W=B[I.id];for(const O in W)u(W[O].object),delete W[O];delete B[I.id]}}}function M(I){for(const D in n){const z=n[D],L=I.isInstancedMesh===!0?I.id:0,B=z[L];if(B!==void 0){for(const W in B){const O=B[W];for(const ee in O)u(O[ee].object),delete O[ee];delete B[W]}delete z[L],Object.keys(z).length===0&&delete n[D]}}}function P(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function J1(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Q1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==ji&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const M=x===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==_i&&x!==Qi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:S,maxSamples:E,samples:w}}function j1(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Nr,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||r;return r=f,n=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,_=i.get(d);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,T=v*4;let S=_.clippingState||null;l.value=S,S=u(m,f,T,h);for(let E=0;E!==T;++E)S[E]=t[E];_.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,m){const g=d!==null?d.length:0;let p=null;if(g!==0){if(p=l.value,m!==!0||p===null){const _=h+g*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let T=0,S=h;T!==g;++T,S+=4)a.copy(d[T]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}class sp extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ev(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ci(5,5,5),s=new ks({name:"CubemapFromEquirect",uniforms:Ia(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:oi,blending:Sa});s.uniforms.tEquirect.value=t;const a=new At(r,s),o=t.minFilter;return t.minFilter===Hr&&(t.minFilter=ti),new Hd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const s_=256,eR=3,tR=20,uv=256,fv=16,nR=3,iR=new Z,rR=new gt;class Bc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hd(1,10,null),this._boxMesh=new At(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=iR}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,m=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(rR));const p=new Hd(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=m,e.background=g,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=o_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(s_,AT(e))}_fromTexture(e,t){e.mapping===Pa||e.mapping===Wo?this._setSize(e.image.length===0?s_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=a_(e,!1,!1),n=Math.log2(e)-eR;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=a_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Pa||e.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=o_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=sR(),this._integrationMaterial=aR());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/fv);for(let a=0;a<=n;a++){const o=Bc.lodToRoughness(a,n);if(a>n-nR)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(uv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=oR());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function a_(i,e,t){return new sp(i,{minFilter:Hr,generateMipmaps:e,type:sr,colorSpace:Oc,depthBuffer:t})}function il(i,e,t){return new ks({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:oi,blending:Sa,depthTest:!1,depthWrite:!1})}function sR(){return il("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uv}u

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
	`)}function aR(){return il("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fv}},`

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
	`)}function oR(){return il("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tR}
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
	`)}function o_(){return il("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l_(){return il("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lR(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,h=!1){return f==null?null:h?a(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Lu||h===Du)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const g=new sp(m.height);return g.fromEquirectangularTexture(i,f),e.set(f,g),f.addEventListener("dispose",c),o(g.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,m=h===Lu||h===Du,g=h===Pa||h===Wo;if(m||g){let p=t.get(f);const _=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Bc(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const v=f.image;return m&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Bc(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,h){return h===Lu?f.mapping=Pa:h===Du&&(f.mapping=Wo),f}function l(f){let h=0;const m=6;for(let g=0;g<m;g++)f[g]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function cR(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&hc("WebGLRenderer: "+n+" extension not supported."),r}}}function uR(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const g=s.get(m);g&&(e.remove(g),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,g){return r[g.id]!==void 0||(g.addEventListener("dispose",o),r[g.id]=new WeakRef(g),a.register(g,g.id,g),t.memory.geometries++),g}function u(m){const g=m.attributes;for(const p in g)e.update(g[p],i.ARRAY_BUFFER)}function d(m){const g=m.index,p=m.attributes.position;let _=0;if(p===void 0)return;const v=g!==null?g.array.length:p.array.length/3-1,T=p.count>=65535?Qx:Jx,S=new T(Math.ceil(v/3)*6,1),E=S.array;if(g!==null){const x=g.array;_=g.version;for(let M=0,P=0;M<v;M+=3){const A=x[M+0],I=x[M+1],D=x[M+2];E[P++]=A,E[P++]=I,E[P++]=I,E[P++]=D,E[P++]=D,E[P++]=A}}else{_=p.version;for(let x=0,M=0;x<v;x+=3){const P=x+0,A=x+1,I=x+2;E[M++]=P,E[M++]=A,E[M++]=A,E[M++]=I,E[M++]=I,E[M++]=P}}S.version=_;const w=s.get(m);w&&e.remove(w),s.set(m,S)}function f(m){const g=s.get(m);if(g){const p=m.index;p!==null&&g.version<p.version&&d(m)}else d(m);return s.get(m)}function h(){for(const m in r){const g=r[m].deref();g!==void 0&&l(g)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function fR(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*a),t.update(f,n,1)}function c(d,f,h){h!==0&&(i.drawElementsInstanced(n,f,s,d*a,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,h);let g=0;for(let p=0;p<h;p++)g+=f[p];t.update(g,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function dR(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:St("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function hR(i,e,t){const n=new WeakMap,r=new Kt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let A=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",A)};var h=A;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),g===!0&&(S=2),p===!0&&(S=3);let E=o.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const x=new Float32Array(E*w*4*d),M=new Kx(x,E,w,d);M.type=Qi,M.needsUpdate=!0;const P=S*4;for(let I=0;I<d;I++){const D=_[I],z=v[I],L=T[I],B=E*w*4*I;for(let W=0;W<D.count;W++){const O=W*P;m===!0&&(r.fromBufferAttribute(D,W),x[B+O+0]=r.x,x[B+O+1]=r.y,x[B+O+2]=r.z,x[B+O+3]=0),g===!0&&(r.fromBufferAttribute(z,W),x[B+O+4]=r.x,x[B+O+5]=r.y,x[B+O+6]=r.z,x[B+O+7]=0),p===!0&&(r.fromBufferAttribute(L,W),x[B+O+8]=r.x,x[B+O+9]=r.y,x[B+O+10]=r.z,x[B+O+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:M,size:new ft(E,w)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];const g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function pR(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const mR={[Lx]:"LINEAR_TONE_MAPPING",[Dx]:"REINHARD_TONE_MAPPING",[Ix]:"CINEON_TONE_MAPPING",[ru]:"ACES_FILMIC_TONE_MAPPING",[Ux]:"AGX_TONE_MAPPING",[Ox]:"NEUTRAL_TONE_MAPPING",[Nx]:"CUSTOM_TONE_MAPPING"};function _R(i,e,t,n,r,s){const a=new nr(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Li;u.setAttribute("position",new Kn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Kn([0,2,0,0,2,0],2));const d=new iw({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new At(u,d),h=new ov(-1,1,1,-1,0,1);let m=null,g=null,p=!1,_,v=null,T=[],S=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let x=0;x<T.length;x++){const M=T[x];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){T=E,S=T.length>0&&T[0].isRenderPass===!0;const w=a.width,x=a.height;T.length>0&&o===null&&(o=new nr(w,x,{type:sr,depthBuffer:!1,stencilBuffer:!1}),l=new nr(w,x,{type:sr,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&T.some(P=>P.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Da(w,x),s===!0&&(c.format=Gr,c.type=La)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let P=0;P<T.length;P++){const A=T[P];A.setSize&&A.setSize(w,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(E,w){if(p||E.toneMapping===Sr&&T.length===0)return!1;if(v=w,w!==null){const x=w.width,M=w.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return S===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Sr,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=_,p=!0;let x=a,M=o;for(let P=0;P<T.length;P++){const A=T[P];A.enabled!==!1&&(A.render(E,M,x,w),A.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(m!==E.outputColorSpace||g!==E.toneMapping){m=E.outputColorSpace,g=E.toneMapping,d.defines={},ht.getTransfer(m)===wt&&(d.defines.SRGB_TRANSFER="");const P=mR[g];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(v),E.render(f,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}const dv=new Fn,hv=new Da(1,1),pv=new tv(1),mv=new Kx,_v=new UT,gv=new ev,c_=[],u_=[],f_=new Float32Array(16),d_=new Float32Array(9),h_=new Float32Array(4);function Wa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=c_[r];if(s===void 0&&(s=new Float32Array(r),c_[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=u_[e];t===void 0&&(t=new Int32Array(e),u_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function vR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function SR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function MR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;h_.set(n),i.uniformMatrix2fv(this.addr,!1,h_),dn(t,n)}}function yR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;d_.set(n),i.uniformMatrix3fv(this.addr,!1,d_),dn(t,n)}}function ER(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(fn(t,n))return;f_.set(n),i.uniformMatrix4fv(this.addr,!1,f_),dn(t,n)}}function bR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function TR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function wR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function AR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function RR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function CR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function PR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function LR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function ou(i){return i.version===0&&(i.compareFunction=Yx,i.needsUpdate=!0),i}function DR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=ou(hv):s=dv,t.setTexture2D(e||s,r)}function IR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||_v,r)}function NR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ou(pv):s=gv,t.setTextureCube(e||s,r)}function UR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||mv,r)}function OR(i){switch(i){case 5126:return gR;case 35664:return xR;case 35665:return vR;case 35666:return SR;case 35674:return MR;case 35675:return yR;case 35676:return ER;case 5124:case 35670:return bR;case 35667:case 35671:return TR;case 35668:case 35672:return wR;case 35669:case 35673:return AR;case 5125:return RR;case 36294:return CR;case 36295:return PR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return DR;case 35679:case 36299:case 36307:return IR;case 35680:case 36300:case 36308:case 36293:return NR;case 36289:case 36303:case 36311:case 36292:return UR}}function FR(i,e){i.uniform1fv(this.addr,e)}function BR(i,e){const t=Wa(e,this.size,2);i.uniform2fv(this.addr,t)}function zR(i,e){const t=Wa(e,this.size,3);i.uniform3fv(this.addr,t)}function kR(i,e){const t=Wa(e,this.size,4);i.uniform4fv(this.addr,t)}function HR(i,e){const t=Wa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function GR(i,e){const t=Wa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function VR(i,e){const t=Wa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function WR(i,e){i.uniform1iv(this.addr,e)}function XR(i,e){i.uniform2iv(this.addr,e)}function qR(i,e){i.uniform3iv(this.addr,e)}function YR(i,e){i.uniform4iv(this.addr,e)}function $R(i,e){i.uniform1uiv(this.addr,e)}function KR(i,e){i.uniform2uiv(this.addr,e)}function ZR(i,e){i.uniform3uiv(this.addr,e)}function JR(i,e){i.uniform4uiv(this.addr,e)}function QR(i,e,t){const n=this.cache,r=e.length,s=au(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=ou(hv):a=dv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function jR(i,e,t){const n=this.cache,r=e.length,s=au(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_v,s[a])}function eC(i,e,t){const n=this.cache,r=e.length,s=au(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ou(pv):a=gv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function tC(i,e,t){const n=this.cache,r=e.length,s=au(t,r);fn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||mv,s[a])}function nC(i){switch(i){case 5126:return FR;case 35664:return BR;case 35665:return zR;case 35666:return kR;case 35674:return HR;case 35675:return GR;case 35676:return VR;case 5124:case 35670:return WR;case 35667:case 35671:return XR;case 35668:case 35672:return qR;case 35669:case 35673:return YR;case 5125:return $R;case 36294:return KR;case 36295:return ZR;case 36296:return JR;case 35678:case 36198:case 36298:case 36306:case 35682:return QR;case 35679:case 36299:case 36307:return jR;case 35680:case 36300:case 36308:case 36293:return eC;case 36289:case 36303:case 36311:case 36292:return tC}}class iC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=OR(t.type)}}class rC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nC(t.type)}}class sC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const af=/(\w+)(\])?(\[|\.)?/g;function p_(i,e){i.seq.push(e),i.map[e.id]=e}function aC(i,e,t){const n=i.name,r=n.length;for(af.lastIndex=0;;){const s=af.exec(n),a=af.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){p_(t,c===void 0?new iC(o,i,e):new rC(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new sC(o),p_(t,d)),t=d}}}class pc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);aC(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function m_(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const oC=37297;let lC=0;function cC(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const __=new qe;function uC(i){ht._getMatrix(__,ht.workingColorSpace,i);const e=`mat3( ${__.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Fc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function g_(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+cC(i.getShaderSource(e),o)}else return s}function fC(i,e){const t=uC(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const dC={[Lx]:"Linear",[Dx]:"Reinhard",[Ix]:"Cineon",[ru]:"ACESFilmic",[Ux]:"AgX",[Ox]:"Neutral",[Nx]:"Custom"};function hC(i,e){const t=dC[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yl=new Z;function pC(){ht.getLuminanceCoefficients(Yl);const i=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mC(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function _C(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gC(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function po(i){return i!==""}function x_(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function v_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(i){return i.replace(xC,vC)}function vC(i,e){const t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vd(t)}const SC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S_(i){return i.replace(SC,MC)}function MC(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function M_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const yC={[lc]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function EC(i){return yC[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bC={[Wo]:"ENVMAP_MODE_REFRACTION"};function TC(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bC[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wC={[Px]:"ENVMAP_BLENDING_MULTIPLY",[uT]:"ENVMAP_BLENDING_MIX",[fT]:"ENVMAP_BLENDING_ADD"};function AC(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wC[i.combine]||"ENVMAP_BLENDING_NONE"}function RC(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=EC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=TC(t),d=AC(t),f=mC(t),h=_C(s),m=r.createProgram();let g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[M_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[M_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Sr?"#define TONE_MAPPING":"",t.toneMapping!==Sr?Je.tonemapping_pars_fragment:"",t.toneMapping!==Sr?hC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,fC("linearToOutputTexel",t.outputColorSpace),pC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),a=Vd(a),a=x_(a,t),a=v_(a,t),o=Vd(o),o=x_(o,t),o=v_(o,t),a=S_(a),o=S_(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Cm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+g+a,T=_+p+o,S=m_(r,r.VERTEX_SHADER,v),E=m_(r,r.FRAGMENT_SHADER,T);r.attachShader(m,S),r.attachShader(m,E),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(A){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(m)||"",D=r.getShaderInfoLog(S)||"",z=r.getShaderInfoLog(E)||"",L=I.trim(),B=D.trim(),W=z.trim();let O=!0,ee=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,m,S,E);else{const G=g_(r,S,"vertex"),R=g_(r,E,"fragment");St("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+G+`
`+R)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(B===""||W==="")&&(ee=!1);ee&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:B,prefix:g},fragmentShader:{log:W,prefix:p}})}r.deleteShader(S),r.deleteShader(E),x=new pc(r,m),M=gC(r,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,oC)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lC++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=E,this}let CC=0;class PC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new LC(e),t.set(e,n)),n}}class LC{constructor(e){this.id=CC++,this.code=e,this.usedTimes=0}}function DC(i){return i===zs||i===Nc||i===Uc}function IC(i,e,t,n,r,s){const a=new Zh,o=new PC,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,A,I,D){const z=A.fog,L=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||B,W),ee=f[x.type];let G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Xe("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const R=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=R!==void 0?R.length:0;let ye=0;L.morphAttributes.position!==void 0&&(ye=1),L.morphAttributes.normal!==void 0&&(ye=2),L.morphAttributes.color!==void 0&&(ye=3);let Ne,K,ae,me;if(ee){const ne=$i[ee];Ne=ne.vertexShader,K=ne.fragmentShader}else{Ne=x.vertexShader,K=x.fragmentShader;const ne=o.getVertexShaderStage(x),we=o.getFragmentShaderStage(x);o.update(x,ne,we),ae=ne.id,me=we.id}const Ae=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),De=I.isInstancedMesh===!0,_t=I.isBatchedMesh===!0,Le=!!x.map,Ee=!!x.matcap,Me=!!O,Re=Me&&O.isPMREMTexture===!0,Qe=!!x.aoMap,ot=!!x.lightMap,Y=!!x.bumpMap&&x.wireframe===!1,Ye=!!x.normalMap,Ut=!!x.displacementMap,dt=!!x.emissiveMap,je=!!x.metalnessMap,It=!!x.roughnessMap,Rt=x.anisotropy>0,F=x.clearcoat>0,et=x.diffuseRoughness>0,lt=x.dispersion>0,Ve=x.retroreflectivity>0,ge=x.iridescence>0,tt=x.sheen>0,Oe=x.transmission>0,Ge=Rt&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,V=F&&!!x.clearcoatRoughnessMap,le=et&&!!x.diffuseRoughnessMap,re=ge&&!!x.iridescenceMap,de=ge&&!!x.iridescenceThicknessMap,xe=tt&&!!x.sheenColorMap,H=tt&&!!x.sheenRoughnessMap,j=!!x.specularMap,ue=!!x.specularColorMap,N=!!x.specularIntensityMap,Q=Oe&&!!x.transmissionMap,$=Oe&&!!x.thicknessMap,fe=!!x.gradientMap,ce=!!x.alphaMap,he=x.alphaTest>0,oe=!!x.alphaHash,pe=!!x.extensions;let se=Sr;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(se=i.toneMapping);const ie=Re?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ve={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:K,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:_t,batchingColor:_t&&I._colorsTexture!==null,instancing:De,instancingColor:De&&I.instanceColor!==null,instancingMorph:De&&I.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:Ee,envMap:Me,envMapMode:Me&&O.mapping,envMapPMREM:Re,envMapMaxLod:Re?ie.length-1:null,envMapSize:Re?ie[0].width:null,aoMap:Qe,lightMap:ot,bumpMap:Y,normalMap:Ye,displacementMap:Ut,emissiveMap:dt,normalMapObjectSpace:Ye&&x.normalMapType===pT,normalMapTangentSpace:Ye&&x.normalMapType===Bd,packedNormalMap:Ye&&x.normalMapType===Bd&&DC(x.normalMap.format),metalnessMap:je,roughnessMap:It,anisotropy:Rt,anisotropyMap:Ge,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:et,diffuseRoughnessMap:le,dispersion:lt,retroreflection:Ve,iridescence:ge,iridescenceMap:re,iridescenceThicknessMap:de,sheen:tt,sheenColorMap:xe,sheenRoughnessMap:H,specularMap:j,specularColorMap:ue,specularIntensityMap:N,transmission:Oe,transmissionMap:Q,thicknessMap:$,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Ro&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:he,alphaHash:oe,combine:x.combine,mapUv:Le&&h(x.map.channel),aoMapUv:Qe&&h(x.aoMap.channel),lightMapUv:ot&&h(x.lightMap.channel),bumpMapUv:Y&&h(x.bumpMap.channel),normalMapUv:Ye&&h(x.normalMap.channel),displacementMapUv:Ut&&h(x.displacementMap.channel),emissiveMapUv:dt&&h(x.emissiveMap.channel),metalnessMapUv:je&&h(x.metalnessMap.channel),roughnessMapUv:It&&h(x.roughnessMap.channel),anisotropyMapUv:Ge&&h(x.anisotropyMap.channel),clearcoatMapUv:C&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:H&&h(x.sheenRoughnessMap.channel),specularMapUv:j&&h(x.specularMap.channel),specularColorMapUv:ue&&h(x.specularColorMap.channel),specularIntensityMapUv:N&&h(x.specularIntensityMap.channel),transmissionMapUv:Q&&h(x.transmissionMap.channel),thicknessMapUv:$&&h(x.thicknessMap.channel),alphaMapUv:ce&&h(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ye||Rt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(Le||ce),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Ye===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ye,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(ne=>ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:dt&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mr,flipSided:x.side===oi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function g(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(M,x),_(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const M=f[x.type];let P;if(M){const A=$i[M];P=ew.clone(A.uniforms)}else P=x.uniforms;return P}function T(x,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new RC(i,M,x,r),c.push(P),u.set(M,P)),P}function S(x){if(--x.usedTimes===0){const M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function NC(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function UC(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function E_(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,g,p,_){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:g,renderOrder:f.renderOrder,z:p,group:_},i[e]=v):(v.id=f.id,v.object=f,v.geometry=h,v.material=m,v.materialVariant=a(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=p,v.group=_),e++,v}function l(f,h,m,g,p,_,v){v.reversedDepth===!0&&(p=-p);const T=o(f,h,m,g,p,_);m.transmission>0?n.push(T):m.transparent===!0?r.push(T):t.push(T)}function c(f,h,m,g,p,_){const v=o(f,h,m,g,p,_);m.transmission>0?n.unshift(v):m.transparent===!0?r.unshift(v):t.unshift(v)}function u(f,h){t.length>1&&t.sort(f||UC),n.length>1&&n.sort(h||y_),r.length>1&&r.sort(h||y_)}function d(){for(let f=e,h=i.length;f<h;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function OC(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new E_,i.set(n,[a])):r>=s.length?(a=new E_,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function FC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new gt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function BC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zC=0;function kC(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HC(i){const e=new FC,t=BC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const r=new Z,s=new zt,a=new zt;function o(c){let u=0,d=0,f=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let h=0,m=0,g=0,p=0,_=0,v=0,T=0,S=0,E=0,w=0,x=0,M=0,P=0,A=0;c.sort(kC);for(let D=0,z=c.length;D<z;D++){const L=c[D],B=L.color,W=L.intensity,O=L.distance;let ee=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?ee=L.shadow.map.texture:ee=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*W,d+=B.g*W,f+=B.b*W;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],W);A++}else if(L.isSunLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const R=L.shadow,J=t.get(L);J.shadowIntensity=R.intensity,J.shadowBias=R.bias,J.shadowNormalBias=R.normalBias,J.shadowRadius=R.radius,J.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=ee;const ye=R.getViewportCount();for(let Ne=0;Ne<ye;Ne++)n.sunShadowMatrix[g+Ne]=R.getMatrix(Ne),n.sunShadowCascade[g+Ne]=R._cascadeData[Ne];g+=ye,m++}n.sun[h]=G,h++}else if(L.isDirectionalLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const R=L.shadow,J=t.get(L);J.shadowIntensity=R.intensity,J.shadowBias=R.bias,J.shadowNormalBias=R.normalBias,J.shadowRadius=R.radius,J.shadowMapSize=R.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=L.shadow.matrix,E++}n.directional[p]=G,p++}else if(L.isSpotLight){const G=e.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(B).multiplyScalar(W),G.distance=O,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[v]=G;const R=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,R.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[v]=R.matrix,L.castShadow){const J=t.get(L);J.shadowIntensity=R.intensity,J.shadowBias=R.bias,J.shadowNormalBias=R.normalBias,J.shadowRadius=R.radius,J.shadowMapSize=R.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=ee,x++}v++}else if(L.isRectAreaLight){const G=e.get(L);G.color.copy(B).multiplyScalar(W),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=G,T++}else if(L.isPointLight){const G=e.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){const R=L.shadow,J=t.get(L);J.shadowIntensity=R.intensity,J.shadowBias=R.bias,J.shadowNormalBias=R.normalBias,J.shadowRadius=R.radius,J.shadowMapSize=R.mapSize,J.shadowCameraNear=R.camera.near,J.shadowCameraFar=R.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=ee,n.pointShadowMatrix[_]=L.shadow.matrix,w++}n.point[_]=G,_++}else if(L.isHemisphereLight){const G=e.get(L);G.skyColor.copy(L.color).multiplyScalar(W),G.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[S]=G,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.sunLength!==h||I.directionalLength!==p||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==A)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=T,n.point.length=_,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=A,I.sunLength=h,I.directionalLength=p,I.pointLength=_,I.spotLength=v,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=A,n.version=zC++)}function l(c,u){let d=0,f=0,h=0,m=0,g=0,p=0;const _=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){const S=c[v];if(S.isSunLight){const E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),d++}else if(S.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),f++}else if(S.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),m++}else if(S.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),a.identity(),s.copy(S.matrixWorld),s.premultiply(_),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),h++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function b_(i){const e=new HC(i),t=[],n=[],r=[];function s(d){u.camera=d,t.length=0,n.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function GC(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new b_(i),e.set(r,[o])):s>=a.length?(o=new b_(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const VC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WC=`uniform sampler2D shadow_pass;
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
}`,XC=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],qC=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],T_=new zt,io=new Z,of=new Z;function YC(i,e,t){let n=new $o;const r=new ft,s=new ft,a=new Kt,o=new rw,l=new sw,c={},u=t.maxTextureSize,d={[Bs]:oi,[oi]:Bs,[mr]:mr},f=new ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:VC,fragmentShader:WC}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new Li;m.setAttribute("position",new yr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new At(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let _=this.type;this.render=function(w,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Xb&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lc);const P=i.getRenderTarget(),A=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Sa),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=_!==this.type;z&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=w.length;L<B;L++){const W=w[L],O=W.shadow;if(O===void 0){Xe("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const ee=O.getFrameExtents();r.multiply(ee),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,O.mapSize.y=s.y));const G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||z===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ho){if(W.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nr(r.x,r.y,{format:zs,type:sr,minFilter:ti,magFilter:ti,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new Da(r.x,r.y,Qi),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=es,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn}else W.isPointLight?(O.map=new sp(r.x),O.map.depthTexture=new tv(r.x,rr)):(O.map=new nr(r.x,r.y),O.map.depthTexture=new Da(r.x,r.y,rr)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=es,this.type===lc?(O.map.depthTexture.compareFunction=G?qx:Xx,O.map.depthTexture.minFilter=ti,O.map.depthTexture.magFilter=ti):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const R=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,M);const J=O.camera.layers.mask&4294967294?O.camera.layers:M.layers;for(let ye=0;ye<R;ye++){const Ne=O.getCamera(ye);if(W.isPointLight){const K=O.camera,ae=O.matrix,me=W.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),io.setFromMatrixPosition(W.matrixWorld),K.position.copy(io),of.copy(K.position),of.add(XC[ye]),K.up.copy(qC[ye]),K.lookAt(of),K.updateMatrixWorld(),ae.makeTranslation(-io.x,-io.y,-io.z),T_.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(T_,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(O.map),i.clear());const K=O.getViewport(ye);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),D.viewport(a)}n=O.getFrustum(ye),S(x,M,Ne,W,J,this.type)}O.isPointLightShadow!==!0&&this.type===ho&&v(O,M),O.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(P,A,I)};function v(w,x){const M=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new nr(r.x,r.y,{format:zs,type:sr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,g,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,h,g,null)}function T(w,x,M,P){let A=null;const I=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)A=I;else if(A=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const D=A.uuid,z=x.uuid;let L=c[D];L===void 0&&(L={},c[D]=L);let B=L[z];B===void 0&&(B=A.clone(),L[z]=B,x.addEventListener("dispose",E)),A=B}if(A.visible=x.visible,A.wireframe=x.wireframe,P===ho?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const D=i.properties.get(A);D.light=M}return A}function S(w,x,M,P,A,I){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===ho)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);const L=e.update(w),B=w.material;if(Array.isArray(B)){const W=L.groups;for(let O=0,ee=W.length;O<ee;O++){const G=W[O],R=B[G.materialIndex];if(R&&R.visible){const J=T(w,R,P,I);w.onBeforeShadow(i,w,x,M,L,J,G),i.renderBufferDirect(M,null,L,J,w,G),w.onAfterShadow(i,w,x,M,L,J,G)}}}else if(B.visible){const W=T(w,B,P,I);w.onBeforeShadow(i,w,x,M,L,W,null),i.renderBufferDirect(M,null,L,W,w,null),w.onAfterShadow(i,w,x,M,L,W,null)}}const z=w.children;for(let L=0,B=z.length;L<B;L++)S(z[L],x,M,P,A,I)}function E(w){w.target.removeEventListener("dispose",E);for(const M in c){const P=c[M],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function $C(i,e){function t(){let N=!1;const Q=new Kt;let $=null;const fe=new Kt(0,0,0,0);return{setMask:function(ce){$!==ce&&!N&&(i.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){N=ce},setClear:function(ce,he,oe,pe,se){se===!0&&(ce*=pe,he*=pe,oe*=pe),Q.set(ce,he,oe,pe),fe.equals(Q)===!1&&(i.clearColor(ce,he,oe,pe),fe.copy(Q))},reset:function(){N=!1,$=null,fe.set(-1,0,0,0)}}}function n(){let N=!1,Q=!1,$=null,fe=null,ce=null;return{setReversed:function(he){if(Q!==he){const oe=e.get("EXT_clip_control");he?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),Q=he;const pe=ce;ce=null,this.setClear(pe)}},getReversed:function(){return Q},setTest:function(he){he?_e(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(he){$!==he&&!N&&(i.depthMask(he),$=he)},setFunc:function(he){if(Q&&(he=TT[he]),fe!==he){switch(he){case jf:i.depthFunc(i.NEVER);break;case ed:i.depthFunc(i.ALWAYS);break;case td:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case nd:i.depthFunc(i.EQUAL);break;case id:i.depthFunc(i.GEQUAL);break;case rd:i.depthFunc(i.GREATER);break;case sd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=he}},setLocked:function(he){N=he},setClear:function(he){ce!==he&&(ce=he,Q&&(he=1-he),i.clearDepth(he))},reset:function(){N=!1,$=null,fe=null,ce=null,Q=!1}}}function r(){let N=!1,Q=null,$=null,fe=null,ce=null,he=null,oe=null,pe=null,se=null;return{setTest:function(ie){N||(ie?_e(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(ie){Q!==ie&&!N&&(i.stencilMask(ie),Q=ie)},setFunc:function(ie,ve,ne){($!==ie||fe!==ve||ce!==ne)&&(i.stencilFunc(ie,ve,ne),$=ie,fe=ve,ce=ne)},setOp:function(ie,ve,ne){(he!==ie||oe!==ve||pe!==ne)&&(i.stencilOp(ie,ve,ne),he=ie,oe=ve,pe=ne)},setLocked:function(ie){N=ie},setClear:function(ie){se!==ie&&(i.clearStencil(ie),se=ie)},reset:function(){N=!1,Q=null,$=null,fe=null,ce=null,he=null,oe=null,pe=null,se=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let u={},d={},f={},h=new WeakMap,m=[],g=null,p=!1,_=null,v=null,T=null,S=null,E=null,w=null,x=null,M=new gt(0,0,0),P=0,A=!1,I=null,D=null,z=null,L=null,B=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,ee=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=ee>=2);let R=null,J={};const ye=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),K=new Kt().fromArray(ye),ae=new Kt().fromArray(Ne);function me(N,Q,$,fe){const ce=new Uint8Array(4),he=i.createTexture();i.bindTexture(N,he),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<$;oe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Q+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return he}const Ae={};Ae[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Vo),Y(!1),Ye(Tm),_e(i.CULL_FACE),Qe(Sa);function _e(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function De(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function _t(N,Q){return f[N]!==Q?(i.bindFramebuffer(N,Q),f[N]=Q,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function Le(N,Q){let $=m,fe=!1;if(N){$=h.get(Q),$===void 0&&($=[],h.set(Q,$));const ce=N.textures;if($.length!==ce.length||$[0]!==i.COLOR_ATTACHMENT0){for(let he=0,oe=ce.length;he<oe;he++)$[he]=i.COLOR_ATTACHMENT0+he;$.length=ce.length,fe=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,fe=!0);fe&&i.drawBuffers($)}function Ee(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Me={[ca]:i.FUNC_ADD,[Yb]:i.FUNC_SUBTRACT,[$b]:i.FUNC_REVERSE_SUBTRACT};Me[Kb]=i.MIN,Me[Zb]=i.MAX;const Re={[Jb]:i.ZERO,[Qb]:i.ONE,[jb]:i.SRC_COLOR,[Rx]:i.SRC_ALPHA,[sT]:i.SRC_ALPHA_SATURATE,[iT]:i.DST_COLOR,[tT]:i.DST_ALPHA,[eT]:i.ONE_MINUS_SRC_COLOR,[Cx]:i.ONE_MINUS_SRC_ALPHA,[rT]:i.ONE_MINUS_DST_COLOR,[nT]:i.ONE_MINUS_DST_ALPHA,[aT]:i.CONSTANT_COLOR,[oT]:i.ONE_MINUS_CONSTANT_COLOR,[lT]:i.CONSTANT_ALPHA,[cT]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(N,Q,$,fe,ce,he,oe,pe,se,ie){if(N===Sa){p===!0&&(De(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),N!==qb){if(N!==_||ie!==A){if((v!==ca||E!==ca)&&(i.blendEquation(i.FUNC_ADD),v=ca,E=ca),ie)switch(N){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wm:i.blendFunc(i.ONE,i.ONE);break;case Am:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rm:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:St("WebGLState: Invalid blending: ",N);break}else switch(N){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wm:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Am:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rm:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",N);break}T=null,S=null,w=null,x=null,M.set(0,0,0),P=0,_=N,A=ie}return}ce=ce||Q,he=he||$,oe=oe||fe,(Q!==v||ce!==E)&&(i.blendEquationSeparate(Me[Q],Me[ce]),v=Q,E=ce),($!==T||fe!==S||he!==w||oe!==x)&&(i.blendFuncSeparate(Re[$],Re[fe],Re[he],Re[oe]),T=$,S=fe,w=he,x=oe),(pe.equals(M)===!1||se!==P)&&(i.blendColor(pe.r,pe.g,pe.b,se),M.copy(pe),P=se),_=N,A=!1}function ot(N,Q){N.side===mr?De(i.CULL_FACE):_e(i.CULL_FACE);let $=N.side===oi;Q&&($=!$),Y($),N.blending===Ro&&N.transparent===!1?Qe(Sa):Qe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const fe=N.stencilWrite;o.setTest(fe),fe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),dt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Ye(N){N!==Vb?(_e(i.CULL_FACE),N!==D&&(N===Tm?i.cullFace(i.BACK):N===Wb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),D=N}function Ut(N){N!==z&&(O&&i.lineWidth(N),z=N)}function dt(N,Q,$){N?(_e(i.POLYGON_OFFSET_FILL),(L!==Q||B!==$)&&(L=Q,B=$,a.getReversed()&&(Q=-Q,$=-$),i.polygonOffset(Q,$))):De(i.POLYGON_OFFSET_FILL)}function je(N){N?_e(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function It(N){N===void 0&&(N=i.TEXTURE0+W-1),R!==N&&(i.activeTexture(N),R=N)}function Rt(N,Q,$){$===void 0&&(R===null?$=i.TEXTURE0+W-1:$=R);let fe=J[$];fe===void 0&&(fe={type:void 0,texture:void 0},J[$]=fe),(fe.type!==N||fe.texture!==Q)&&(R!==$&&(i.activeTexture($),R=$),i.bindTexture(N,Q||Ae[N]),fe.type=N,fe.texture=Q)}function F(){const N=J[R];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(N){St("WebGLState:",N)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(N){St("WebGLState:",N)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(N){St("WebGLState:",N)}}function ge(){try{i.texSubImage3D(...arguments)}catch(N){St("WebGLState:",N)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){St("WebGLState:",N)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){St("WebGLState:",N)}}function Ge(){try{i.texStorage2D(...arguments)}catch(N){St("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){St("WebGLState:",N)}}function y(){try{i.texImage2D(...arguments)}catch(N){St("WebGLState:",N)}}function V(){try{i.texImage3D(...arguments)}catch(N){St("WebGLState:",N)}}function le(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function re(N,Q){d[N]!==Q&&(i.pixelStorei(N,Q),d[N]=Q)}function de(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function xe(N){ae.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function H(N,Q){let $=c.get(Q);$===void 0&&($=new WeakMap,c.set(Q,$));let fe=$.get(N);fe===void 0&&(fe=i.getUniformBlockIndex(Q,N.name),i.uniformBlockBinding(Q,fe,fe),$.set(N,fe))}function j(N,Q,$){const ce=c.get(Q).get(N);l[ce]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,$),l[ce]=$)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},R=null,J={},f={},l={},h=new WeakMap,m=[],g=null,p=!1,_=null,v=null,T=null,S=null,E=null,w=null,x=null,M=new gt(0,0,0),P=0,A=!1,I=null,D=null,z=null,L=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_e,disable:De,bindFramebuffer:_t,drawBuffers:Le,useProgram:Ee,setBlending:Qe,setMaterial:ot,setFlipSided:Y,setCullFace:Ye,setLineWidth:Ut,setPolygonOffset:dt,setScissorTest:je,activeTexture:It,bindTexture:Rt,unbindTexture:F,compressedTexImage2D:et,compressedTexImage3D:lt,texImage2D:y,texImage3D:V,pixelStorei:re,getParameter:le,updateUBOMapping:H,uniformBlockBinding:j,texStorage2D:Ge,texStorage3D:C,texSubImage2D:Ve,texSubImage3D:ge,compressedTexSubImage2D:tt,compressedTexSubImage3D:Oe,scissor:de,viewport:xe,reset:ue}}function KC(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,d=new Set;let f;const h=new WeakMap,m=new Set,g=new FinalizationRegistry(C=>m.delete(C));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return p?new OffscreenCanvas(C,y):Yo("canvas")}function v(C,y,V){let le=1;const re=Ge(C);if((re.width>V||re.height>V)&&(le=V/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const de=Math.floor(le*re.width),xe=Math.floor(le*re.height);f===void 0&&(f=_(de,xe));const H=y?_(de,xe):f;return H.width=de,H.height=xe,H.getContext("2d").drawImage(C,0,0,de,xe),Xe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+de+"x"+xe+")."),H}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function T(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,y,V,le,re,de=!1){if(C!==null){if(i[C]!==void 0)return i[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;le&&(xe=e.get("EXT_texture_norm16"),xe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=y;if(y===i.RED&&(V===i.FLOAT&&(H=i.R32F),V===i.HALF_FLOAT&&(H=i.R16F),V===i.UNSIGNED_BYTE&&(H=i.R8),V===i.UNSIGNED_SHORT&&xe&&(H=xe.R16_EXT),V===i.SHORT&&xe&&(H=xe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.R8UI),V===i.UNSIGNED_SHORT&&(H=i.R16UI),V===i.UNSIGNED_INT&&(H=i.R32UI),V===i.BYTE&&(H=i.R8I),V===i.SHORT&&(H=i.R16I),V===i.INT&&(H=i.R32I)),y===i.RG&&(V===i.FLOAT&&(H=i.RG32F),V===i.HALF_FLOAT&&(H=i.RG16F),V===i.UNSIGNED_BYTE&&(H=i.RG8),V===i.UNSIGNED_SHORT&&xe&&(H=xe.RG16_EXT),V===i.SHORT&&xe&&(H=xe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RG8UI),V===i.UNSIGNED_SHORT&&(H=i.RG16UI),V===i.UNSIGNED_INT&&(H=i.RG32UI),V===i.BYTE&&(H=i.RG8I),V===i.SHORT&&(H=i.RG16I),V===i.INT&&(H=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGB8UI),V===i.UNSIGNED_SHORT&&(H=i.RGB16UI),V===i.UNSIGNED_INT&&(H=i.RGB32UI),V===i.BYTE&&(H=i.RGB8I),V===i.SHORT&&(H=i.RGB16I),V===i.INT&&(H=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),V===i.UNSIGNED_INT&&(H=i.RGBA32UI),V===i.BYTE&&(H=i.RGBA8I),V===i.SHORT&&(H=i.RGBA16I),V===i.INT&&(H=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_SHORT&&xe&&(H=xe.RGB16_EXT),V===i.SHORT&&xe&&(H=xe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),y===i.RGBA){const j=de?Fc:ht.getTransfer(re);V===i.FLOAT&&(H=i.RGBA32F),V===i.HALF_FLOAT&&(H=i.RGBA16F),V===i.UNSIGNED_BYTE&&(H=j===wt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&xe&&(H=xe.RGBA16_EXT),V===i.SHORT&&xe&&(H=xe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function x(C,y){let V;return C?y===null||y===rr||y===La?V=i.DEPTH24_STENCIL8:y===Qi?V=i.DEPTH32F_STENCIL8:y===Xo&&(V=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===rr||y===La?V=i.DEPTH_COMPONENT24:y===Qi?V=i.DEPTH_COMPONENT32F:y===Xo&&(V=i.DEPTH_COMPONENT16),V}function M(C,y){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==yn&&C.minFilter!==ti?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function P(C){const y=new WeakRef(C);n.get(C).__ref=y,m.add(y),g.register(C,y,y)}function A(C){const y=n.get(C).__ref;y!==void 0&&(m.delete(y),g.unregister(y))}function I(C){z(C.target)}function D(C){L(C.target)}function z(C){C.removeEventListener("dispose",I),A(C),W(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function L(C){C.removeEventListener("dispose",D),A(C),ee(C)}function B(){for(const C of m){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):z(y))}m.clear(),d.clear()}function W(C){const y=n.get(C);if(y.__webglInit===void 0)return;const V=C.source,le=h.get(V);if(le){const re=le[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&O(C),Object.keys(le).length===0&&h.delete(V)}n.remove(C)}function O(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const V=C.source,le=h.get(V);delete le[y.__cacheKey],a.memory.textures--}function ee(C){const y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&z(V),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let de=0;de<y.__webglFramebuffer[re].length;de++)i.deleteFramebuffer(y.__webglFramebuffer[re][de]);else i.deleteFramebuffer(y.__webglFramebuffer[re]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)i.deleteFramebuffer(y.__webglFramebuffer[re]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let re=0;re<y.__webglColorRenderbuffer.length;re++)y.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[re]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const le=C.textures;for(let re=0,de=le.length;re<de;re++){const xe=n.get(le[re]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(le[re])}n.remove(C)}let G=0;function R(){G=0}function J(){return G}function ye(C){G=C}function Ne(){const C=G;return C>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,C}function K(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ae(C,y){const V=n.get(C);if(C.isVideoTexture&&tt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const le=C.image;if(le===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function me(C,y){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ot(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function Ae(C,y){const V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ot(V,C,y);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function _e(C,y){const V=n.get(C);if(C.version>0&&V.__version!==C.version){Y(V,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const De={[ad]:i.REPEAT,[gr]:i.CLAMP_TO_EDGE,[od]:i.MIRRORED_REPEAT},_t={[yn]:i.NEAREST,[dT]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Iu]:i.LINEAR_MIPMAP_NEAREST,[Hr]:i.LINEAR_MIPMAP_LINEAR},Le={[_T]:i.NEVER,[Yx]:i.ALWAYS,[gT]:i.LESS,[Xx]:i.LEQUAL,[xT]:i.EQUAL,[qx]:i.GEQUAL,[vT]:i.GREATER,[ST]:i.NOTEQUAL};function Ee(C,y){if(y.type===Qi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ti||y.magFilter===Iu||y.magFilter===bl||y.magFilter===Hr||y.minFilter===ti||y.minFilter===Iu||y.minFilter===bl||y.minFilter===Hr)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,De[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,De[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,De[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Le[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===yn||y.minFilter!==bl&&y.minFilter!==Hr||y.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Me(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),P(y));const le=y.source;let re=h.get(le);re===void 0&&(re={},h.set(le,re));const de=K(y);if(de!==C.__cacheKey){re[de]===void 0&&(re[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),re[de].usedTimes++;const xe=re[C.__cacheKey];xe!==void 0&&(re[C.__cacheKey].usedTimes--,xe.usedTimes===0&&O(y)),C.__cacheKey=de,C.__webglTexture=re[de].texture}return V}function Re(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Qe(C,y,V,le){const de=C.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,le,y.data);else{de.sort((N,Q)=>N.start-Q.start);let xe=0;for(let N=1;N<de.length;N++){const Q=de[xe],$=de[N],fe=Q.start+Q.count,ce=Re($.start,y.width,4),he=Re(Q.start,y.width,4);$.start<=fe+1&&ce===he&&Re($.start+$.count-1,y.width,4)===ce?Q.count=Math.max(Q.count,$.start+$.count-Q.start):(++xe,de[xe]=$)}de.length=xe+1;const H=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let N=0,Q=de.length;N<Q;N++){const $=de[N],fe=Math.floor($.start/4),ce=Math.ceil($.count/4),he=fe%y.width,oe=Math.floor(fe/y.width),pe=ce,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe),t.texSubImage2D(i.TEXTURE_2D,0,he,oe,pe,se,V,le,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function ot(C,y,V){let le=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=i.TEXTURE_3D);const re=Me(C,y),de=y.source;t.bindTexture(le,C.__webglTexture,i.TEXTURE0+V);const xe=n.get(de);if(de.version!==xe.__version||re===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const se=ht.getPrimaries(ht.workingColorSpace),ie=y.colorSpace===Ur?null:ht.getPrimaries(y.colorSpace),ve=y.colorSpace===Ur||se===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let j=v(y.image,!1,r.maxTextureSize);j=Oe(y,j);const ue=s.convert(y.format,y.colorSpace),N=s.convert(y.type);let Q=w(y.internalFormat,ue,N,y.normalized,y.colorSpace,y.isVideoTexture);Ee(le,y);let $;const fe=y.mipmaps,ce=y.isVideoTexture!==!0,he=xe.__version===void 0||re===!0,oe=de.dataReady,pe=M(y,j);if(y.isDepthTexture)Q=x(y.format===Gr,y.type),he&&(ce?t.texStorage2D(i.TEXTURE_2D,1,Q,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,ue,N,null));else if(y.isDataTexture)if(fe.length>0){ce&&he&&t.texStorage2D(i.TEXTURE_2D,pe,Q,fe[0].width,fe[0].height);for(let se=0,ie=fe.length;se<ie;se++)$=fe[se],ce?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,N,$.data):t.texImage2D(i.TEXTURE_2D,se,Q,$.width,$.height,0,ue,N,$.data);y.generateMipmaps=!1}else ce?(he&&t.texStorage2D(i.TEXTURE_2D,pe,Q,j.width,j.height),oe&&Qe(y,j,ue,N)):t.texImage2D(i.TEXTURE_2D,0,Q,j.width,j.height,0,ue,N,j.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Q,fe[0].width,fe[0].height,j.depth);for(let se=0,ie=fe.length;se<ie;se++)if($=fe[se],y.format!==ji)if(ue!==null)if(ce){if(oe)if(y.layerUpdates.size>0){const ve=r_($.width,$.height,y.format,y.type);for(const ne of y.layerUpdates){const we=$.data.subarray(ne*ve/$.data.BYTES_PER_ELEMENT,(ne+1)*ve/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ne,$.width,$.height,1,ue,we)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,ue,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Q,$.width,$.height,j.depth,0,$.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,$.width,$.height,j.depth,ue,N,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Q,$.width,$.height,j.depth,0,ue,N,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&he&&t.texStorage2D(i.TEXTURE_2D,pe,Q,fe[0].width,fe[0].height);for(let se=0,ie=fe.length;se<ie;se++)$=fe[se],y.format!==ji?ue!==null?ce?oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,$.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Q,$.width,$.height,0,$.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,$.width,$.height,ue,N,$.data):t.texImage2D(i.TEXTURE_2D,se,Q,$.width,$.height,0,ue,N,$.data)}else if(y.isDataArrayTexture)if(ce){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,Q,j.width,j.height,j.depth),oe)if(y.layerUpdates.size>0){const se=r_(j.width,j.height,y.format,y.type);for(const ie of y.layerUpdates){const ve=j.data.subarray(ie*se/j.data.BYTES_PER_ELEMENT,(ie+1)*se/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,j.width,j.height,1,ue,N,ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,N,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,j.width,j.height,j.depth,0,ue,N,j.data);else if(y.isData3DTexture)ce?(he&&t.texStorage3D(i.TEXTURE_3D,pe,Q,j.width,j.height,j.depth),oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,N,j.data)):t.texImage3D(i.TEXTURE_3D,0,Q,j.width,j.height,j.depth,0,ue,N,j.data);else if(y.isFramebufferTexture){if(he)if(ce)t.texStorage2D(i.TEXTURE_2D,pe,Q,j.width,j.height);else{let se=j.width,ie=j.height;for(let ve=0;ve<pe;ve++)t.texImage2D(i.TEXTURE_2D,ve,Q,se,ie,0,ue,N,null),se>>=1,ie>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){const se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),j.parentNode!==se){se.appendChild(j),d.add(y),se.onpaint=ie=>{const ve=ie.changedElements;for(const ne of d)ve.includes(ne.image)&&(ne.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const ve=i.RGBA,ne=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,ne,we,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&he){const se=Ge(fe[0]);t.texStorage2D(i.TEXTURE_2D,pe,Q,se.width,se.height)}for(let se=0,ie=fe.length;se<ie;se++)$=fe[se],ce?oe&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue,N,$):t.texImage2D(i.TEXTURE_2D,se,Q,ue,N,$);y.generateMipmaps=!1}else if(ce){if(he){const se=Ge(j);t.texStorage2D(i.TEXTURE_2D,pe,Q,se.width,se.height)}oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,N,j)}else t.texImage2D(i.TEXTURE_2D,0,Q,ue,N,j);T(y)&&y.mipmapsAutoUpdate===!0&&S(le),xe.__version=de.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Y(C,y,V){if(y.image.length!==6)return;const le=Me(C,y),re=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);const de=n.get(re);if(re.version!==de.__version||le===!0){t.activeTexture(i.TEXTURE0+V);const xe=ht.getPrimaries(ht.workingColorSpace),H=y.colorSpace===Ur?null:ht.getPrimaries(y.colorSpace),j=y.colorSpace===Ur||xe===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,Q=[];for(let ne=0;ne<6;ne++)!ue&&!N?Q[ne]=v(y.image[ne],!0,r.maxCubemapSize):Q[ne]=N?y.image[ne].image:y.image[ne],Q[ne]=Oe(y,Q[ne]);const $=Q[0],fe=s.convert(y.format,y.colorSpace),ce=s.convert(y.type);let he=w(y.internalFormat,fe,ce,y.normalized,y.colorSpace);const oe=y.isVideoTexture!==!0,pe=de.__version===void 0||le===!0,se=re.dataReady;let ie=M(y,$);Ee(i.TEXTURE_CUBE_MAP,y);let ve;if(y.isDepthTexture){if(he=x(y.format===Gr,y.type),pe)if(oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,he,$.width,$.height);else for(let ne=0;ne<6;ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,he,$.width,$.height,0,fe,ce,null)}else if(ue){oe&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,he,$.width,$.height);for(let ne=0;ne<6;ne++){ve=Q[ne].mipmaps;for(let we=0;we<ve.length;we++){const nt=ve[we];y.format!==ji?fe!==null?oe?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,nt.width,nt.height,fe,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,he,nt.width,nt.height,0,nt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,0,0,nt.width,nt.height,fe,ce,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we,he,nt.width,nt.height,0,fe,ce,nt.data)}}}else{if(ve=y.mipmaps,oe&&pe){ve.length>0&&ie++;const ne=Ge(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,he,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(N){oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Q[ne].width,Q[ne].height,fe,ce,Q[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,he,Q[ne].width,Q[ne].height,0,fe,ce,Q[ne].data);for(let we=0;we<ve.length;we++){const We=ve[we].image[ne].image;oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,We.width,We.height,fe,ce,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,he,We.width,We.height,0,fe,ce,We.data)}}else{oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,fe,ce,Q[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,he,fe,ce,Q[ne]);for(let we=0;we<ve.length;we++){const nt=ve[we];oe?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,0,0,fe,ce,nt.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,we+1,he,fe,ce,nt.image[ne])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),de.__version=re.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ye(C,y,V,le,re,de){const xe=s.convert(V.format,V.colorSpace),H=s.convert(V.type),j=w(V.internalFormat,xe,H,V.normalized,V.colorSpace),ue=n.get(y),N=n.get(V);if(N.__renderTarget=y,!ue.__hasExternalTextures){const Q=Math.max(1,y.width>>de),$=Math.max(1,y.height>>de);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,de,j,Q,$,y.depth,0,xe,H,null):t.texImage2D(re,de,j,Q,$,0,xe,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,N.__webglTexture,0,Ve(y)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,re,N.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(C,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const le=y.depthTexture,re=le&&le.isDepthTexture?le.type:null,de=x(y.stencilBuffer,re),xe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(y),de,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(y),de,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,de,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,C)}else{const le=y.textures;for(let re=0;re<le.length;re++){const de=le[re],xe=s.convert(de.format,de.colorSpace),H=s.convert(de.type),j=w(de.internalFormat,xe,H,de.normalized,de.colorSpace);ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(y),j,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(y),j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(C,y,V){const le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const re=n.get(y.depthTexture);re.__renderTarget=y;const de=le?y.depthTexture.image[0]:y.depthTexture.image;(!re.__webglTexture||de.width!==y.width||de.height!==y.height)&&(de.width=y.width,de.height=y.height,y.depthTexture.needsUpdate=!0),le?_e(y.depthTexture,0):ae(y.depthTexture,0);const xe=re.__webglTexture,H=Ve(y),j=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ue=y.depthTexture.format===Gr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===es)ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,xe,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,xe,0);else if(y.depthTexture.format===Gr)ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,j,xe,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,ue,j,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(C){const y=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const le=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){const re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=le}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let le=0;le<6;le++)dt(y.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?dt(y.__webglFramebuffer[0],C,0):dt(y.__webglFramebuffer,C,0);else if(V){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=i.createRenderbuffer(),Ut(y.__webglDepthbuffer[le],C,!1);else{const re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ut(y.__webglDepthbuffer,C,!1);else{const re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function It(C,y,V){const le=n.get(C);y!==void 0&&Ye(le.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&je(C)}function Rt(C){const y=C.texture,V=n.get(C),le=n.get(y);C.addEventListener("dispose",D),P(C);const re=C.textures,de=C.isWebGLCubeRenderTarget===!0,xe=re.length>1;if(xe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=y.version,a.memory.textures++),de){V.__webglFramebuffer=[];for(let H=0;H<6;H++)if(y.mipmaps.length>0){V.__webglFramebuffer[H]=[];for(let j=0;j<y.mipmaps.length;j++)V.__webglFramebuffer[H][j]=i.createFramebuffer()}else V.__webglFramebuffer[H]=i.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let H=0;H<y.mipmaps.length;H++)V.__webglFramebuffer[H]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(xe)for(let H=0,j=re.length;H<j;H++){const ue=n.get(re[H]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let H=0;H<re.length;H++){const j=re[H];V.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[H]);const ue=s.convert(j.format,j.colorSpace),N=s.convert(j.type),Q=w(j.internalFormat,ue,N,j.normalized,j.colorSpace,C.isXRRenderTarget===!0),$=Ve(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,V.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,y);for(let H=0;H<6;H++)if(y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Ye(V.__webglFramebuffer[H][j],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,j);else Ye(V.__webglFramebuffer[H],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);T(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let H=0,j=re.length;H<j;H++){const ue=re[H],N=n.get(ue);let Q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,N.__webglTexture),Ee(Q,ue),Ye(V.__webglFramebuffer,C,ue,i.COLOR_ATTACHMENT0+H,Q,0),T(ue)&&S(Q)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,le.__webglTexture),Ee(H,y),y.mipmaps.length>0)for(let j=0;j<y.mipmaps.length;j++)Ye(V.__webglFramebuffer[j],C,y,i.COLOR_ATTACHMENT0,H,j);else Ye(V.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,H,0);T(y)?S(H):y.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&je(C)}function F(C){const y=C.textures;for(let V=0,le=y.length;V<le;V++){const re=y[V];if(T(re)&&re.mipmapsAutoUpdate===!0){const de=E(C),xe=n.get(re).__webglTexture;t.bindTexture(de,xe),S(de),t.unbindTexture()}}}const et=[];function lt(C){if(C.samples>0){if(ge(C)===!1){const y=C.textures,V=C.width,le=C.height;let re=i.COLOR_BUFFER_BIT;const de=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(C),H=y.length>1;if(H)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const N=n.get(y[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,V,le,0,0,V,le,re,i.NEAREST),l===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+ue),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&et.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,xe.__webglColorRenderbuffer[ue]);const N=n.get(y[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ve(C){return Math.min(r.maxSamples,C.samples)}function ge(C){const y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function tt(C){const y=a.render.frame;u.get(C)!==y&&(u.set(C,y),C.update())}function Oe(C,y){const V=C.colorSpace,le=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Oc&&V!==Ur&&(ht.getTransfer(V)===wt?(le!==ji||re!==_i)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",V)),y}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=R,this.getTextureUnits=J,this.setTextureUnits=ye,this.setTexture2D=ae,this.setTexture2DArray=me,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=It,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=ge,this.dispose=B}function ZC(i,e){function t(n,r=Ur){let s;const a=ht.getTransfer(r);if(n===_i)return i.UNSIGNED_BYTE;if(n===Vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hx)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bx)return i.BYTE;if(n===zx)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===Gh)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===Gx)return i.ALPHA;if(n===Vx)return i.RGB;if(n===ji)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===Wx)return i.RED;if(n===Xh)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===qh)return i.RG_INTEGER;if(n===Yh)return i.RGBA_INTEGER;if(n===cc||n===uc||n===fc||n===dc)if(a===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===cc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===cc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ld||n===cd||n===ud||n===fd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ud)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dd||n===hd||n===pd||n===md||n===_d||n===Nc||n===gd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dd||n===hd)return a===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===pd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===md)return s.COMPRESSED_R11_EAC;if(n===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Nc)return s.COMPRESSED_RG11_EAC;if(n===gd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xd||n===vd||n===Sd||n===Md||n===yd||n===Ed||n===bd||n===Td||n===wd||n===Ad||n===Rd||n===Cd||n===Pd||n===Ld)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Md)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ed)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Td)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ad)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pd)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ld)return a===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dd||n===Id||n===Nd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Dd)return a===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Id)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ud||n===Od||n===Uc||n===Fd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ud)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Od)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===La?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const JC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QC=`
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

}`;class jC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new nv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ks({vertexShader:JC,fragmentShader:QC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Va(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class eP extends Vs{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,m=null;const g=typeof XRWebGLBinding<"u",p=new jC,_={},v=t.getContextAttributes();let T=null,S=null;const E=[],w=[],x=new ft;let M=null,P=null;const A=new Qn;A.viewport=new Kt;const I=new Qn;I.viewport=new Kt;const D=[A,I],z=new fw;let L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=E[K];return ae===void 0&&(ae=new Gu,E[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=E[K];return ae===void 0&&(ae=new Gu,E[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=E[K];return ae===void 0&&(ae=new Gu,E[K]=ae),ae.getHandSpace()};function W(K){const ae=w.indexOf(K.inputSource);if(ae===-1)return;const me=E[ae];me!==void 0&&(me.update(K.inputSource,K.frame,c||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<E.length;K++){const ae=w[K];ae!==null&&(w[K]=null,E[K].disconnect(ae))}L=null,B=null,p.reset();for(const K in _)delete _[K];if(e.setRenderTarget(T),h=null,f=null,d=null,r=null,S=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",O),r.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ae=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?Gr:es,Ae=v.stencil?La:rr);const De={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(De),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new nr(f.textureWidth,f.textureHeight,{format:ji,type:_i,depthTexture:new Da(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new nr(h.framebufferWidth,h.framebufferHeight,{format:ji,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(K){for(let ae=0;ae<K.removed.length;ae++){const me=K.removed[ae],Ae=w.indexOf(me);Ae>=0&&(w[Ae]=null,E[Ae].disconnect(me))}for(let ae=0;ae<K.added.length;ae++){const me=K.added[ae];let Ae=w.indexOf(me);if(Ae===-1){for(let De=0;De<E.length;De++)if(De>=w.length){w.push(me),Ae=De;break}else if(w[De]===null){w[De]=me,Ae=De;break}if(Ae===-1)break}const _e=E[Ae];_e&&_e.connect(me)}}function G(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ae=K.near,me=K.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(me=p.depthFar)),z.near=I.near=A.near=ae,z.far=I.far=A.far=me,(L!==z.near||B!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),L=z.near,B=z.far),z.layers.mask=K.layers.mask|6,A.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;const Ae=K.parent,_e=z.cameras;G(z,Ae);for(let De=0;De<_e.length;De++)G(_e[De],Ae);z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),R(K,z,Ae)};function R(K,ae,me){me===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=zd*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(K){return _[K]};let J=null;function ye(K,ae){if(u=ae.getViewerPose(c||a),m=ae,u!==null){const me=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Ae=!1;me.length!==z.cameras.length&&(z.cameras.length=0,Ae=!0);for(let Le=0;Le<me.length;Le++){const Ee=me[Le];let Me=null;if(h!==null)Me=h.getViewport(Ee);else{const Qe=d.getViewSubImage(f,Ee);Me=Qe.viewport,Le===0&&(e.setRenderTargetTextures(S,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(S))}let Re=D[Le];Re===void 0&&(Re=new Qn,Re.layers.enable(Le),Re.viewport=new Kt,D[Le]=Re),Re.matrix.fromArray(Ee.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ee.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Me.x,Me.y,Me.width,Me.height),Le===0&&(z.matrix.copy(Re.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ae===!0&&z.cameras.push(Re)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){d=n.getBinding();const Le=d.getDepthInformation(me[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,r.renderState)}if(_e&&_e.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Le=0;Le<me.length;Le++){const Ee=me[Le].camera;if(Ee){let Me=_[Ee];Me||(Me=new nv,_[Ee]=Me);const Re=d.getCameraImage(Ee);Me.sourceTexture=Re}}}}for(let me=0;me<E.length;me++){const Ae=w[me],_e=E[me];Ae!==null&&_e!==void 0&&_e.update(Ae,ae,c||a)}J&&J(K,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}const Ne=new lv;Ne.setAnimationLoop(ye),this.setAnimationLoop=function(K){J=K},this.dispose=function(){}}}const tP=new zt,xv=new qe;xv.set(-1,0,0,0,1,0,0,0,1);function nP(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,iv(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function r(p,_,v,T,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(p,_):_.isMeshLambertMaterial?(s(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(p,_),d(p,_)):_.isMeshPhongMaterial?(s(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(p,_),f(p,_),_.isMeshPhysicalMaterial&&h(p,_,S)):_.isMeshMatcapMaterial?(s(p,_),m(p,_)):_.isMeshDepthMaterial?s(p,_):_.isMeshDistanceMaterial?(s(p,_),g(p,_)):_.isMeshNormalMaterial?s(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,v,T):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===oi&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===oi&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);const v=e.get(_),T=v.envMap,S=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(tP.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xv),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,T){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=T*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function f(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function h(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===oi&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){const v=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function iP(i,e,t,n){let r={},s={};function a(v,T){const S=T.program;n.uniformBlockBinding(v,S,r[v.id])}function o(v,T){let S=r[v.id];S===void 0&&(m(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",p));const E=T.program;n.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const T=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){const T=r[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,x=S.length;w<x;w++){const M=S[w];if(Array.isArray(M))for(let P=0,A=M.length;P<A;P++)u(M[P],w,P,E);else u(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,T,S,E){if(f(v,T,S,E)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){const A=x[P],I=g(A,!0);d(A,v.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function d(v,T,S){typeof v=="number"||typeof v=="boolean"?T[S]=v:v.isMatrix3?(T[S]=v.elements[0],T[S+1]=v.elements[1],T[S+2]=v.elements[2],T[S+3]=0,T[S+4]=v.elements[3],T[S+5]=v.elements[4],T[S+6]=v.elements[5],T[S+7]=0,T[S+8]=v.elements[6],T[S+9]=v.elements[7],T[S+10]=v.elements[8],T[S+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-S),S):v.toArray(T,S)}function f(v,T,S,E){const w=v.value,x=T+"_"+S;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);const M=E[x];let P=!1;for(let A=0;A<w.length;A++)h(w[A],M,A)===!0&&(P=!0);return P}return h(w,E,x)}function h(v,T,S){if(T[S]===void 0)return typeof v=="number"||typeof v=="boolean"?T[S]=v:ArrayBuffer.isView(v)?T[S]=v.slice():T[S]=v.clone(),!0;{const E=T[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){const T=v.uniforms;let S=0;const E=16;for(let x=0,M=T.length;x<M;x++){const P=Array.isArray(T[x])?T[x]:[T[x]];for(let A=0,I=P.length;A<I;A++){const D=P[A],z=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(T[x])||Array.isArray(D.value);let B=S;for(let O=0,ee=z.length;O<ee;O++){const G=z[O],R=g(G,L),J=S%E,ye=J%R.boundary,Ne=J+ye;S+=ye,Ne!==0&&E-Ne<R.storage&&(S+=E-Ne),O===0&&(B=S),S+=R.storage}const W=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new W((S-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}const w=S%E;return w>0&&(S+=E-w),v.__size=S,v.__cache={},this}function g(v,T){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const T=v.target;T.removeEventListener("dispose",p),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function _(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:_}}const rP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function sP(){return Wi===null&&(Wi=new JT(rP,16,16,zs,sr),Wi.name="DFG_LUT",Wi.minFilter=ti,Wi.magFilter=ti,Wi.wrapS=gr,Wi.wrapT=gr,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class ap{constructor(e={}){const{canvas:t=ET(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=h,p=new Set([Yh,qh,Xh]),_=new Set([_i,rr,Xo,La,Vh,Wh]),v=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const x=[],M=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let I=!1,D=null,z=null,L=null,B=null;this._outputColorSpace=Dn;let W=0,O=0,ee=null,G=-1,R=null;const J=new Kt,ye=new Kt;let Ne=null;const K=new gt(0);let ae=0,me=t.width,Ae=t.height,_e=1,De=null,_t=null;const Le=new Kt(0,0,me,Ae),Ee=new Kt(0,0,me,Ae);let Me=!1;const Re=new $o,Qe=new jh;let ot=!1,Y=!1;const Ye=new zt,Ut=new Z,dt=new Kt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function Rt(){return ee===null?_e:1}let F=n;function et(b,U){return t.getContext(b,U)}let lt,Ve,ge,tt,Oe,Ge,C,y,V,le,re,de,xe,H,j,ue,N,Q,$,fe,ce,he,oe;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hh}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ne,!1),F===null){const U="webgl2";if(F=et(U,b),F===null)throw et(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(b){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),St("WebGLRenderer: "+b.message),b}function pe(){lt=new cR(F),lt.init(),ce=new ZC(F,lt),Ve=new Q1(F,lt,e,ce),ge=new $C(F,lt),Ve.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),z=F.createFramebuffer(),L=F.createFramebuffer(),B=F.createFramebuffer(),tt=new dR(F),Oe=new NC,Ge=new KC(F,lt,ge,Oe,Ve,ce,tt),C=new lR(A),y=new pw(F),he=new Z1(F,y),V=new uR(F,y,tt,he),le=new pR(F,V,y,he,tt),Q=new hR(F,Ve,Ge),j=new j1(Oe),re=new IC(A,C,lt,Ve,he,j),de=new nP(A,Oe),xe=new OC,H=new GC(lt),N=new K1(A,C,ge,le,m,l),ue=new YC(A,le,Ve),oe=new iP(F,tt,Ve,ge),$=new J1(F,lt,tt),fe=new fR(F,lt,tt),tt.programs=re.programs,A.capabilities=Ve,A.extensions=lt,A.properties=Oe,A.renderLists=xe,A.shadowMap=ue,A.state=ge,A.info=tt}g!==_i&&(P=new _R(g,t.width,t.height,o,r,s));const se=new eP(A,F);this.xr=se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=lt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=lt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(me,Ae,!1))},this.getSize=function(b){return b.set(me,Ae)},this.setSize=function(b,U,X=!0){if(se.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}me=b,Ae=U,t.width=Math.floor(b*_e),t.height=Math.floor(U*_e),X===!0&&(t.style.width=b+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(me*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(b,U,X){me=b,Ae=U,_e=X,t.width=Math.floor(b*X),t.height=Math.floor(U*X),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(g===_i){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(J)},this.getViewport=function(b){return b.copy(Le)},this.setViewport=function(b,U,X,k){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,U,X,k),ge.viewport(J.copy(Le).multiplyScalar(Rt()).round())},this.getScissor=function(b){return b.copy(Ee)},this.setScissor=function(b,U,X,k){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,U,X,k),ge.scissor(ye.copy(Ee).multiplyScalar(Rt()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){ge.setScissorTest(Me=b)},this.setOpaqueSort=function(b){De=b},this.setTransparentSort=function(b){_t=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,X=!0){let k=0;if(b){let q=!1;if(ee!==null){const Te=ee.texture.format;q=p.has(Te)}if(q){const Te=ee.texture.type,Ue=_.has(Te),be=N.getClearColor(),Pe=N.getClearAlpha(),ze=be.r,$e=be.g,ct=be.b;Ue?(v[0]=ze,v[1]=$e,v[2]=ct,v[3]=Pe,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=ze,T[1]=$e,T[2]=ct,T[3]=Pe,F.clearBufferiv(F.COLOR,0,T))}else k|=F.COLOR_BUFFER_BIT}U&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),N.dispose(),xe.dispose(),H.dispose(),Ge.dispose(),Oe.dispose(),C.dispose(),le.dispose(),V.dispose(),he.dispose(),oe.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",Et),se.removeEventListener("sessionend",xt),Jt.stop()};function ie(b){b.preventDefault(),Lm("WebGLRenderer: Context Lost."),I=!0}function ve(){Lm("WebGLRenderer: Context Restored."),I=!1;const b=tt.autoReset,U=ue.enabled,X=ue.autoUpdate,k=ue.needsUpdate,q=ue.type;pe(),tt.autoReset=b,ue.enabled=U,ue.autoUpdate=X,ue.needsUpdate=k,ue.type=q}function ne(b){St("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function we(b){const U=b.target;U.removeEventListener("dispose",we),nt(U)}function nt(b){We(b),Oe.remove(b)}function We(b){const U=Oe.get(b).programs;U!==void 0&&(U.forEach(function(X){re.releaseProgram(X)}),b.isShaderMaterial&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,X,k,q,Te){U===null&&(U=je);const Ue=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Ft(b,U,X,k,q);ge.setMaterial(k,Ue);let Pe=X.index,ze=1;if(k.wireframe===!0){if(Pe=V.getWireframeAttribute(X),Pe===void 0)return;ze=2}const $e=X.drawRange,ct=X.attributes.position;let Fe=$e.start*ze,ut=($e.start+$e.count)*ze;Te!==null&&(Fe=Math.max(Fe,Te.start*ze),ut=Math.min(ut,(Te.start+Te.count)*ze)),Pe!==null?(Fe=Math.max(Fe,0),ut=Math.min(ut,Pe.count)):ct!=null&&(Fe=Math.max(Fe,0),ut=Math.min(ut,ct.count));const nn=ut-Fe;if(nn<0||nn===1/0)return;he.setup(q,k,be,X,Pe);let Nt,Lt=$;if(Pe!==null&&(Nt=y.get(Pe),Lt=fe,Lt.setIndex(Nt)),q.isMesh)k.wireframe===!0?(ge.setLineWidth(k.wireframeLinewidth*Rt()),Lt.setMode(F.LINES)):Lt.setMode(F.TRIANGLES);else if(q.isLine){let wn=k.linewidth;wn===void 0&&(wn=1),ge.setLineWidth(wn*Rt()),q.isLineSegments?Lt.setMode(F.LINES):q.isLineLoop?Lt.setMode(F.LINE_LOOP):Lt.setMode(F.LINE_STRIP)}else q.isPoints?Lt.setMode(F.POINTS):q.isSprite&&Lt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const wn=q._multiDrawStarts,Be=q._multiDrawCounts,kn=q._multiDrawCount,yt=Pe?y.get(Pe).bytesPerElement:1,rs=Oe.get(k).currentProgram.getUniforms();for(let An=0;An<kn;An++)rs.setValue(F,"_gl_DrawID",An),Lt.render(wn[An]/yt,Be[An])}else if(q.isInstancedMesh)Lt.renderInstances(Fe,nn,q.count);else if(X.isInstancedBufferGeometry){const wn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Be=Math.min(X.instanceCount,wn);Lt.renderInstances(Fe,nn,Be)}else Lt.render(Fe,nn)};function Ct(b,U,X,k){D!==null&&b.isNodeMaterial&&D.setObject(k,b),ot===!0&&j.setState(b,X,!1),b.transparent===!0&&b.side===mr&&b.forceSinglePass===!1?(b.side=oi,b.needsUpdate=!0,Se(b,U,k),b.side=Bs,b.needsUpdate=!0,Se(b,U,k),b.side=mr):Se(b,U,k)}this.compile=function(b,U,X=null){X===null&&(X=b),D!==null&&D.renderStart(b,U,X),w=H.get(X),w.init(U),M.push(w),X.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),b!==X&&b.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(w.pushLight(q),q.castShadow&&w.pushShadow(q))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Y=this.localClippingEnabled,ot=j.init(this.clippingPlanes,Y),ot===!0&&j.setGlobalState(this.clippingPlanes,U),D!==null&&ue.render(w.state.shadowsArray,X,U);const k=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const Te=q.material;if(Te)if(Array.isArray(Te))for(let Ue=0;Ue<Te.length;Ue++){const be=Te[Ue];Ct(be,X,U,q),k.add(be)}else Ct(Te,X,U,q),k.add(Te)}),w=M.pop(),D!==null&&D.renderEnd(),k},this.compileAsync=function(b,U,X=null){const k=this.compile(b,U,X);return new Promise(q=>{function Te(){if(k.forEach(function(Ue){const Pe=Oe.get(Ue).currentProgram;(Pe===void 0||Pe.isReady())&&k.delete(Ue)}),k.size===0){q(b);return}setTimeout(Te,10)}lt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Gt=null;function Pt(b){Gt&&Gt(b)}function Et(){Jt.stop()}function xt(){Jt.start()}const Jt=new lv;Jt.setAnimationLoop(Pt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(b){Gt=b,se.setAnimationLoop(b),b===null?Jt.stop():Jt.start()},se.addEventListener("sessionstart",Et),se.addEventListener("sessionend",xt),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(b,U);const X=se.enabled===!0&&se.isPresenting===!0,k=P!==null&&(ee===null||X)&&P.begin(A,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,U,ee),w=H.get(b,M.length),w.init(U),w.state.textureUnits=Ge.getTextureUnits(),M.push(w),Ye.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Qe.setFromArrayCamera(U):Re.setFromProjectionMatrix(Ye,Bi,U.reversedDepth),Y=this.localClippingEnabled,ot=j.init(this.clippingPlanes,Y),E=xe.get(b,x.length),E.init(),x.push(E),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ue=A.xr.getDepthSensingMesh();Ue!==null&&Mt(Ue,U,-1/0,A.sortObjects)}Mt(b,U,0,A.sortObjects),E.finish(),D!==null&&D.updateLights(w.state.lightsArray),A.sortObjects===!0&&E.sort(De,_t),It=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,It&&N.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),ot===!0&&j.beginShadows();const q=w.state.shadowsArray;if(ue.render(q,b,U),ot===!0&&j.endShadows(),(k&&P.hasRenderPass())===!1){const Ue=E.opaque,be=E.transmissive;if(w.setupLights(),U.isArrayCamera){const Pe=U.cameras;if(be.length>0)for(let ze=0,$e=Pe.length;ze<$e;ze++){const ct=Pe[ze];Bn(Ue,be,b,ct)}It&&N.render(b);for(let ze=0,$e=Pe.length;ze<$e;ze++){const ct=Pe[ze];ln(E,b,ct,ct.viewport)}}else be.length>0&&Bn(Ue,be,b,U),It&&N.render(b),ln(E,b,U)}ee!==null&&O===0&&(Ge.updateMultisampleRenderTarget(ee),Ge.updateRenderTargetMipmap(ee)),k&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,U),he.resetDefaultState(),G=-1,R=null,M.pop(),M.length>0?(w=M[M.length-1],Ge.setTextureUnits(w.state.textureUnits),ot===!0&&j.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Mt(b,U,X,k){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Ue=U.isArrayCamera?Qe:Re;if(!b.frustumCulled||b.intersectsFrustum(Ue)){k&&dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ye);const be=le.update(b),Pe=b.material;Pe.visible&&E.push(b,be,Pe,X,dt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Ue=U.isArrayCamera?Qe:Re;if(!b.frustumCulled||b.intersectsFrustum(Ue)){const be=le.update(b),Pe=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),dt.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),dt.copy(be.boundingSphere.center)),dt.applyMatrix4(b.matrixWorld).applyMatrix4(Ye)),Array.isArray(Pe)){const ze=be.groups;for(let $e=0,ct=ze.length;$e<ct;$e++){const Fe=ze[$e],ut=Pe[Fe.materialIndex];ut&&ut.visible&&E.push(b,be,ut,X,dt.z,Fe,U)}}else Pe.visible&&E.push(b,be,Pe,X,dt.z,null,U)}}}const Te=b.children;for(let Ue=0,be=Te.length;Ue<be;Ue++)Mt(Te[Ue],U,X,k)}function ln(b,U,X,k){const{opaque:q,transmissive:Te,transparent:Ue}=b;w.setupLightsView(X),ot===!0&&j.setGlobalState(A.clippingPlanes,X),k&&ge.viewport(J.copy(k)),q.length>0&&Ot(q,U,X),Te.length>0&&Ot(Te,U,X),Ue.length>0&&Ot(Ue,U,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Bn(b,U,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){const Fe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new nr(1,1,{generateMipmaps:!0,type:Fe?sr:_i,minFilter:Hr,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Te=w.state.transmissionRenderTarget[k.id],Ue=k.viewport||J;Te.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);const be=A.getRenderTarget(),Pe=A.getActiveCubeFace(),ze=A.getActiveMipmapLevel();A.setRenderTarget(Te),A.getClearColor(K),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),It&&N.render(X);const $e=A.toneMapping;A.toneMapping=Sr;const ct=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),ot===!0&&j.setGlobalState(A.clippingPlanes,k),Ot(b,X,k),Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let ut=0,nn=U.length;ut<nn;ut++){const Nt=U[ut],{object:Lt,geometry:wn,material:Be,group:kn}=Nt;if(Be.side===mr&&Lt.layers.test(k.layers)){const yt=Be.side;Be.side=oi,Be.needsUpdate=!0,Vt(Lt,X,k,wn,Be,kn),Be.side=yt,Be.needsUpdate=!0,Fe=!0}}Fe===!0&&(Ge.updateMultisampleRenderTarget(Te),Ge.updateRenderTargetMipmap(Te))}A.setRenderTarget(be,Pe,ze),A.setClearColor(K,ae),ct!==void 0&&(k.viewport=ct),A.toneMapping=$e}function Ot(b,U,X){const k=U.isScene===!0?U.overrideMaterial:null;for(let q=0,Te=b.length;q<Te;q++){const Ue=b[q],{object:be,geometry:Pe,group:ze}=Ue;let $e=Ue.material;$e.allowOverride===!0&&k!==null&&($e=k),be.layers.test(X.layers)&&Vt(be,U,X,Pe,$e,ze)}}function Vt(b,U,X,k,q,Te){D!==null&&q.isNodeMaterial&&D.setObject(b,q),b.onBeforeRender(A,U,X,k,q,Te),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(A,U,X,k,b,Te),q.transparent===!0&&q.side===mr&&q.forceSinglePass===!1?(q.side=oi,q.needsUpdate=!0,A.renderBufferDirect(X,U,k,q,b,Te),q.side=Bs,q.needsUpdate=!0,A.renderBufferDirect(X,U,k,q,b,Te),q.side=mr):A.renderBufferDirect(X,U,k,q,b,Te),b.onAfterRender(A,U,X,k,q,Te)}function kt(b){let U=0;for(const X of b)X.texture!==null&&U++;return U}function Se(b,U,X){U.isScene!==!0&&(U=je);const k=Oe.get(b),q=w.state.lights,Te=w.state.shadowsArray,Ue=q.state.version,be=re.getParameters(b,q.state,Te,U,X,w.state.lightProbeGridArray),Pe=re.getProgramCacheKey(be);let ze=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,k.fog=U.fog;const $e=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=C.get(b.envMap||k.environment,$e),k.envMapRotation=k.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,ze===void 0&&(b.addEventListener("dispose",we),ze=new Map,k.programs=ze,k.programVariants=new Map);let ct=ze.get(Pe);if(ct!==void 0){if(k.currentProgram===ct&&k.lightsStateVersion===Ue)return it(b,be),ct}else be.uniforms=re.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,X,be),b.onBeforeCompile(be,A),ct=re.acquireProgram(be,Pe),ze.set(Pe,ct),k.uniforms=be.uniforms;const Fe=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=j.uniform),it(b,be),k.needsLights=zn(b),k.lightsStateVersion=Ue,k.needsLights&&(Fe.ambientLightColor.value=q.state.ambient,Fe.lightProbe.value=q.state.probe,Fe.sunLights.value=q.state.sun,Fe.sunLightShadows.value=q.state.sunShadow,Fe.directionalLights.value=q.state.directional,Fe.directionalLightShadows.value=q.state.directionalShadow,Fe.spotLights.value=q.state.spot,Fe.spotLightShadows.value=q.state.spotShadow,Fe.rectAreaLights.value=q.state.rectArea,Fe.ltc_1.value=q.state.rectAreaLTC1,Fe.ltc_2.value=q.state.rectAreaLTC2,Fe.pointLights.value=q.state.point,Fe.pointLightShadows.value=q.state.pointShadow,Fe.hemisphereLights.value=q.state.hemi,Fe.sunShadowMatrix.value=q.state.sunShadowMatrix,Fe.sunShadowCascade.value=q.state.sunShadowCascade,Fe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Fe.spotLightMatrix.value=q.state.spotLightMatrix,Fe.spotLightMap.value=q.state.spotLightMap,Fe.pointShadowMatrix.value=q.state.pointShadowMatrix),k.numLightProbeGrids=kt(w.state.lightProbeGridArray),k.currentProgram=ct,k.uniformsList=null,ct}function ke(b,U,X,k,q){const Te=Oe.get(b),Ue=Te.currentProgram.id+","+k+","+q;let be=Te.programVariants.get(Ue);return be===void 0?(be=Se(b,U,X),Te.programVariants.set(Ue,be)):(Te.currentProgram=be,Te.uniformsList=null,Te.outputColorSpace=k,Te.toneMapping=q),be}function He(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=pc.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function it(b,U){const X=Oe.get(b);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function Ft(b,U,X,k,q){U.isScene!==!0&&(U=je),Ge.resetTextureUnits();const Te=U.fog,Ue=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?U.environment:null,be=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ht.workingColorSpace,Pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,ze=C.get(k.envMap||Ue,Pe),$e=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ct=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,nn=!!X.morphAttributes.color;let Nt=Sr;k.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Nt=A.toneMapping);const Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wn=Lt!==void 0?Lt.length:0,Be=Oe.get(k),kn=w.state.lights;if(ot===!0&&(Y===!0||b!==R)){const Wt=b===R&&k.id===G;j.setState(k,b,Wt)}let yt=!1,rs=!1;k.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==kn.state.version||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==ze||k.fog===!0&&Be.fog!==Te||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==j.numPlanes||Be.numIntersection!==j.numIntersection)||Be.vertexAlphas!==$e||Be.vertexTangents!==ct||Be.morphTargets!==Fe||Be.morphNormals!==ut||Be.morphColors!==nn||Be.morphTargetsCount!==wn||Be.numLightProbeGrids!==kt(w.state.lightProbeGridArray)?yt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Nt)&&(rs=!0):(yt=!0,Be.__version=k.version);let An=Be.currentProgram;(yt===!0||rs===!0)&&(An=rs===!0?ke(k,U,q,be,Nt):Se(k,U,q),D&&k.isNodeMaterial&&D.onUpdateProgram(k,An,Be));let rl=!1,wr=!1,ss=!1;const vt=An.getUniforms(),vn=Be.uniforms;if(ge.useProgram(An.program)&&(rl=!0,wr=!0,ss=!0),k.id!==G&&(G=k.id,wr=!0),rl||R!==b){ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),vt.setValue(F,"projectionMatrix",b.projectionMatrix),vt.setValue(F,"viewMatrix",b.matrixWorldInverse);const hn=vt.map.cameraPosition;hn!==void 0&&hn.setValue(F,Ut.setFromMatrixPosition(b.matrixWorld)),Ve.logarithmicDepthBuffer&&vt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&vt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,wr=!0,ss=!0)}if(Be.needsLights&&(kn.state.sunShadowMap.length>0&&vt.setValue(F,"sunShadowMap",kn.state.sunShadowMap,Ge),kn.state.directionalShadowMap.length>0&&vt.setValue(F,"directionalShadowMap",kn.state.directionalShadowMap,Ge),kn.state.spotShadowMap.length>0&&vt.setValue(F,"spotShadowMap",kn.state.spotShadowMap,Ge),kn.state.pointShadowMap.length>0&&vt.setValue(F,"pointShadowMap",kn.state.pointShadowMap,Ge)),q.isSkinnedMesh){vt.setOptional(F,q,"bindMatrix"),vt.setOptional(F,q,"bindMatrixInverse");const Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),vt.setValue(F,"boneTexture",Wt.boneTexture,Ge))}q.isBatchedMesh&&(vt.setOptional(F,q,"batchingTexture"),vt.setValue(F,"batchingTexture",q._matricesTexture,Ge),vt.setOptional(F,q,"batchingIdTexture"),vt.setValue(F,"batchingIdTexture",q._indirectTexture,Ge),vt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(F,"batchingColorTexture",q._colorsTexture,Ge));const Di=X.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&Q.update(q,X,An),(wr||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,vt.setValue(F,"receiveShadow",q.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=sP()),wr){if(vt.setValue(F,"toneMappingExposure",A.toneMappingExposure),Be.needsLights&&xn(vn,ss),Te&&k.fog===!0&&de.refreshFogUniforms(vn,Te),de.refreshMaterialUniforms(vn,k,_e,Ae,w.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Wt=S;let hn=0;for(const ar of w.state.lightProbeGridArray)ar.texture!==null&&(Wt.textures[hn]=ar.texture,Wt.min[hn]=ar.boundingBox.min,Wt.max[hn]=ar.boundingBox.max,Wt.resolution[hn]=ar.resolution,hn++);for(const ar in Wt)Wt[ar].length=hn;vn.probesSH.value=Wt.textures,vn.probesMin.value=Wt.min,vn.probesMax.value=Wt.max,vn.probesResolution.value=Wt.resolution}pc.upload(F,He(Be),vn,Ge)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(pc.upload(F,He(Be),vn,Ge),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&vt.setValue(F,"center",q.center),vt.setValue(F,"modelViewMatrix",q.modelViewMatrix),vt.setValue(F,"normalMatrix",q.normalMatrix),vt.setValue(F,"modelMatrix",q.matrixWorld),k.uniformsGroups!==void 0){const Wt=k.uniformsGroups;for(let hn=0,ar=Wt.length;hn<ar;hn++){const dp=Wt[hn];oe.update(dp,An),oe.bind(dp,An)}}return An}function xn(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function zn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,U,X){const k=Oe.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=U,Oe.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const X=Oe.get(b);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,X=0){ee=b,W=U,O=X;let k=null,q=!1,Te=!1;if(b){const be=Oe.get(b);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),J.copy(b.viewport),ye.copy(b.scissor),Ne=b.scissorTest,ge.viewport(J),ge.scissor(ye),ge.setScissorTest(Ne),G=-1;return}else if(be.__webglFramebuffer===void 0)Ge.setupRenderTarget(b);else if(be.__hasExternalTextures)Ge.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const $e=b.depthTexture;if(be.__boundDepthTexture!==$e){if($e!==null&&Oe.has($e)&&(b.width!==$e.image.width||b.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(b)}}const Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Te=!0);const ze=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?k=ze[U][X]:k=ze[U],q=!0):b.samples>0&&Ge.useMultisampledRTT(b)===!1?k=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(ze)?k=ze[X]:k=ze,J.copy(b.viewport),ye.copy(b.scissor),Ne=b.scissorTest}else J.copy(Le).multiplyScalar(_e).floor(),ye.copy(Ee).multiplyScalar(_e).floor(),Ne=Me;if(X!==0&&(k=z),ge.bindFramebuffer(F.FRAMEBUFFER,k)&&ge.drawBuffers(b,k),ge.viewport(J),ge.scissor(ye),ge.setScissorTest(Ne),q){const be=Oe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,X)}else if(Te){const be=U;for(let Pe=0;Pe<b.textures.length;Pe++){const ze=Oe.get(b.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,ze.__webglTexture,X,be)}}else if(b!==null&&X!==0){const be=Oe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,X)}G=-1};function Tn(b){const U=Oe.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Ve.textureFormatReadable(b.format),U.__typeReadable=Ve.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,X,k,q,Te,Ue,be=0){if(!(b&&b.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe){ge.bindFramebuffer(F.FRAMEBUFFER,Pe);try{const ze=b.textures[be],$e=ze.format,ct=ze.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Fe=Tn(ze);if(Fe.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-k&&X>=0&&X<=b.height-q&&F.readPixels(U,X,k,q,ce.convert($e),ce.convert(ct),Te)}finally{const ze=ee!==null?Oe.get(ee).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,U,X,k,q,Te,Ue,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ue!==void 0&&(Pe=Pe[Ue],Array.isArray(Pe)&&(Pe=Pe[0])),Pe)if(U>=0&&U<=b.width-k&&X>=0&&X<=b.height-q){ge.bindFramebuffer(F.FRAMEBUFFER,Pe);const ze=b.textures[be],$e=ze.format,ct=ze.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);const Fe=Tn(ze);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.bufferData(F.PIXEL_PACK_BUFFER,Te.byteLength,F.STREAM_READ),F.readPixels(U,X,k,q,ce.convert($e),ce.convert(ct),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);const nn=ee!==null?Oe.get(ee).__webglFramebuffer:null;ge.bindFramebuffer(F.FRAMEBUFFER,nn);const Nt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bT(F,Nt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Te),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ut),F.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,X=0){const k=Math.pow(2,-X),q=Math.floor(b.image.width*k),Te=Math.floor(b.image.height*k),Ue=U!==null?U.x:0,be=U!==null?U.y:0;Ge.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Ue,be,q,Te),ge.unbindTexture()},this.copyTextureToTexture=function(b,U,X=null,k=null,q=0,Te=0){let Ue,be,Pe,ze,$e,ct,Fe,ut,nn;const Nt=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(X!==null)Ue=X.max.x-X.min.x,be=X.max.y-X.min.y,Pe=X.isBox3?X.max.z-X.min.z:1,ze=X.min.x,$e=X.min.y,ct=X.isBox3?X.min.z:0;else{const vt=Math.pow(2,-q);Ue=Math.floor(Nt.width*vt),be=Math.floor(Nt.height*vt),b.isDataArrayTexture?Pe=Nt.depth:b.isData3DTexture?Pe=Math.floor(Nt.depth*vt):Pe=1,ze=0,$e=0,ct=0}k!==null?(Fe=k.x,ut=k.y,nn=k.z):(Fe=0,ut=0,nn=0);const Lt=ce.convert(U.format),wn=ce.convert(U.type);let Be;U.isData3DTexture?(Ge.setTexture3D(U,0),Be=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ge.setTexture2DArray(U,0),Be=F.TEXTURE_2D_ARRAY):(Ge.setTexture2D(U,0),Be=F.TEXTURE_2D),ge.activeTexture(F.TEXTURE0),ge.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const kn=ge.getParameter(F.UNPACK_ROW_LENGTH),yt=ge.getParameter(F.UNPACK_IMAGE_HEIGHT),rs=ge.getParameter(F.UNPACK_SKIP_PIXELS),An=ge.getParameter(F.UNPACK_SKIP_ROWS),rl=ge.getParameter(F.UNPACK_SKIP_IMAGES);ge.pixelStorei(F.UNPACK_ROW_LENGTH,Nt.width),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Nt.height),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,ze),ge.pixelStorei(F.UNPACK_SKIP_ROWS,$e),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,ct);const wr=b.isDataArrayTexture||b.isData3DTexture,ss=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const vt=Oe.get(b),vn=Oe.get(U),Di=Oe.get(vt.__renderTarget),Wt=Oe.get(vn.__renderTarget);ge.bindFramebuffer(F.READ_FRAMEBUFFER,Di.__webglFramebuffer),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let hn=0;hn<Pe;hn++)wr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,q,ct+hn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Oe.get(U).__webglTexture,Te,nn+hn)),F.blitFramebuffer(ze,$e,ze+Ue,$e+be,Fe,ut,Fe+Ue,ut+be,F.DEPTH_BUFFER_BIT,F.NEAREST);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Oe.has(b)){const vt=Oe.get(b),vn=Oe.get(U);ge.bindFramebuffer(F.READ_FRAMEBUFFER,L),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Di=0;Di<Pe;Di++)wr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vt.__webglTexture,q,ct+Di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vt.__webglTexture,q),ss?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,vn.__webglTexture,Te,nn+Di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,vn.__webglTexture,Te),q!==0?F.blitFramebuffer(ze,$e,ze+Ue,$e+be,Fe,ut,Fe+Ue,ut+be,F.COLOR_BUFFER_BIT,F.NEAREST):ss?F.copyTexSubImage3D(Be,Te,Fe,ut,nn+Di,ze,$e,Ue,be):F.copyTexSubImage2D(Be,Te,Fe,ut,ze,$e,Ue,be);ge.bindFramebuffer(F.READ_FRAMEBUFFER,null),ge.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ss?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Be,Te,Fe,ut,nn,Ue,be,Pe,Lt,wn,Nt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Be,Te,Fe,ut,nn,Ue,be,Pe,Lt,Nt.data):F.texSubImage3D(Be,Te,Fe,ut,nn,Ue,be,Pe,Lt,wn,Nt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Te,Fe,ut,Ue,be,Lt,wn,Nt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Te,Fe,ut,Nt.width,Nt.height,Lt,Nt.data):F.texSubImage2D(F.TEXTURE_2D,Te,Fe,ut,Ue,be,Lt,wn,Nt);ge.pixelStorei(F.UNPACK_ROW_LENGTH,kn),ge.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt),ge.pixelStorei(F.UNPACK_SKIP_PIXELS,rs),ge.pixelStorei(F.UNPACK_SKIP_ROWS,An),ge.pixelStorei(F.UNPACK_SKIP_IMAGES,rl),Te===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Be),ge.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&Ge.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ge.setTextureCube(b,0):b.isData3DTexture?Ge.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ge.setTexture2DArray(b,0):Ge.setTexture2D(b,0),ge.unbindTexture()},this.resetState=function(){W=0,O=0,ee=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}$t.registerPlugin(Ke);function Xa(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function aP(i,e){let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function zc(i){return typeof i=="string"&&/^(\/(?!\/)|https?:\/\/|#)/i.test(i)?i:"#"}function oP(){const i=document.querySelector("[data-boutique-portal-stage]");if(!i||i.dataset.portalBound==="1")return;i.dataset.portalBound="1";const e=Xa(),t=i.querySelector("[data-boutique-canvas]"),n=i.querySelector("[data-showroom-fallback]"),r=(n==null?void 0:n.querySelector("img"))??null,s=Array.from(i.querySelectorAll("[data-runway-avatar]")),a=i.querySelector("[data-runway-prev]"),o=i.querySelector("[data-runway-next]"),l=i.querySelector("[data-hero-parallax-word]"),c=i.querySelector("[data-portal-outfit-tag]"),u=i.querySelector("[data-portal-outfit-title]"),d=i.querySelector("[data-portal-outfit-pieces]"),f=i.querySelector("[data-portal-outfit-price]"),h=i.querySelector("[data-portal-outfit-link]"),m=i.querySelector("[data-portal-counter]"),g=document.querySelector("[data-sticky-color-dot]"),p=document.querySelector("[data-sticky-title]"),_=document.querySelector("[data-sticky-color-name]"),v=document.querySelector("[data-sticky-price]"),T=document.querySelector("[data-sticky-buy-link]"),S=s.map(Se=>({title:Se.dataset.title||"",tag:Se.dataset.tag||"",pieces:Se.dataset.pieces||"",price:Se.dataset.price||"",colorHex:Se.dataset.colorHex||"#5E6B3A",colorName:Se.dataset.colorName||"",image:Se.dataset.image||"",url:Se.dataset.url||"#"}));if(!S.length)return;const E=S.length,w=Math.PI*2/E;let x=0;const M=Se=>{const ke=(Se%E+E)%E;x=ke;const He=S[ke];s.forEach((Ft,xn)=>{const zn=xn===ke;Ft.dataset.active=zn?"1":"0",Ft.setAttribute("aria-pressed",zn?"true":"false")}),c&&(c.textContent=He.tag),u&&(u.textContent=He.title),d&&(d.textContent=He.pieces),f&&(f.textContent=He.price);const it=zc(He.url);h&&h.setAttribute("href",it),m&&(m.textContent=`${String(ke+1).padStart(2,"0")} / ${String(E).padStart(2,"0")}`),g&&(g.style.backgroundColor=He.colorHex),p&&(p.textContent=He.title),_&&(_.textContent=He.colorName),v&&(v.textContent=He.price),T&&T.setAttribute("href",it),r&&n&&!n.classList.contains("hidden")&&(He.image&&(r.src=He.image),r.alt=He.title)};M(0);const P=()=>{t&&(t.classList.add("hidden"),t.classList.remove("showroom-3d-viewport")),s.forEach((Se,ke)=>{Se.addEventListener("click",()=>M(ke))}),a==null||a.addEventListener("click",()=>M(x-1)),o==null||o.addEventListener("click",()=>M(x+1))};if(!t||t.dataset.canvasBound==="1"){P();return}let A,I=null;try{A=new ap({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{P();return}t.dataset.canvasBound="1",n&&n.classList.add("hidden");const D=new Jh,z=Math.max(t.clientWidth,1),L=Math.max(t.clientHeight,1),B=new Qn(40,z/L,.1,60);let W=z<640?7.15:6.25;B.position.set(0,.45,W),B.lookAt(0,.05,0),A.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),A.setSize(z,L),A.outputColorSpace=Dn,A.toneMapping=ru,A.toneMappingExposure=1.08,A.domElement.className="w-full h-full block",A.domElement.setAttribute("aria-label","صالة عرض سَديم ثلاثية الأبعاد — اسحب للتدوير"),t.innerHTML="",t.appendChild(A.domElement),D.add(new rp(16183526,1.3));const O=new ip(16774372,1.9);O.position.set(2.5,5.5,6),D.add(O);const ee=new Co(14268812,2.8,16);ee.position.set(0,3.2,2.2),D.add(ee);const G=new Co(11882543,2.3,16);G.position.set(-4.2,1,2.5),D.add(G);const R=new Co(6187834,1.4,16);R.position.set(4.2,.5,-2),D.add(R);const J=new xr;D.add(J);const ye=[],Ne=[],K=[],ae=Se=>(ye.push(Se),Se),me=Se=>(Ne.push(Se),Se),Ae=ae(new Ss(3.45,3.65,.26,64)),_e=me(new Jn({color:2038553,roughness:.24,metalness:.22})),De=new At(Ae,_e);De.position.set(0,-1.55,0),J.add(De);const _t=ae(new Ss(2.25,2.25,.04,48)),Le=me(new Jn({color:2761761,roughness:.16,metalness:.35})),Ee=new At(_t,Le);Ee.position.set(0,-1.42,0),J.add(Ee);const Me=me(new Jn({color:14268812,roughness:.24,metalness:.72})),Re=ae(new Yr(3.48,.045,16,96)),Qe=new At(Re,Me);Qe.rotation.x=Math.PI*.5,Qe.position.y=-1.41,J.add(Qe);const ot=ae(new Yr(2.3,.025,12,80)),Y=me(new Jn({color:11882543,roughness:.32,metalness:.4,emissive:4134153,emissiveIntensity:.35})),Ye=new At(ot,Y);Ye.rotation.x=Math.PI*.5,Ye.position.y=-1.41,J.add(Ye);const Ut=ae(new Yr(3.4,.042,16,96)),dt=new At(Ut,Me);dt.rotation.x=Math.PI*.5,dt.position.y=2.02,J.add(dt);const je=ae(new Ss(.085,.1,3.44,16)),It=me(new Jn({color:3551020,roughness:.45,metalness:.2})),Rt=ae(new Ss(.12,.12,.08,16));[Math.PI*.66,Math.PI*.86,-Math.PI*.86,-Math.PI*.66].forEach(Se=>{const ke=Math.sin(Se)*3.38,He=Math.cos(Se)*3.38,it=new At(je,It);it.position.set(ke,.3,He),J.add(it);const Ft=new At(Rt,Me);Ft.position.set(ke,1.98,He),J.add(Ft);const xn=new At(Rt,Me);xn.position.set(ke,-1.39,He),J.add(xn)});const F=55,et=new Float32Array(F*3);for(let Se=0;Se<F;Se+=1){const ke=Se/F*Math.PI*2,He=2.5+Se%5*.38;et[Se*3]=Math.sin(ke)*He,et[Se*3+1]=(Se%9-4)*.45,et[Se*3+2]=Math.cos(ke)*He}const lt=ae(new Li);lt.setAttribute("position",new yr(et,3));const Ve=me(new ep({color:14268812,size:.055,transparent:!0,opacity:.65})),ge=new jx(lt,Ve);J.add(ge);const tt=new xr;tt.position.set(0,.06,0),J.add(tt);const Oe=ae(new Ci(1.78,2.34,.11)),Ge=ae(new Ci(1.66,2.22,.12)),C=ae(new Va(1.66,2.22)),y=ae(new Ci(1.42,.08,.3)),V=me(new Jn({color:2499104,roughness:.55,metalness:.15})),le=new rv,re=[],de=[],xe=2.45;let H=!1,j=!1;const ue=()=>{H||A.render(D,B)};S.forEach((Se,ke)=>{const He=ke*w,it=new xr;it.position.set(Math.sin(He)*xe,0,Math.cos(He)*xe),it.rotation.y=He;const Ft=new At(Oe,Me);Ft.userData.modelIndex=ke,it.add(Ft),re.push(Ft);const xn=new At(Ge,V);xn.userData.modelIndex=ke,it.add(xn),re.push(xn);const zn=me(new Jn({color:16183526,roughness:.36,metalness:.04}));Se.image&&le.load(Se.image,X=>{if(H){X.dispose();return}X.colorSpace=Dn,K.push(X),zn.map=X,zn.color.setHex(16777215),zn.needsUpdate=!0,e&&ue()});const Tn=new At(C,zn);Tn.position.z=.064,Tn.userData.modelIndex=ke,it.add(Tn),re.push(Tn);const b=me(new Jn({color:3025190,roughness:.35,metalness:.3,emissive:11882543,emissiveIntensity:ke===0?.45:.05}));de.push(b);const U=new At(y,b);U.position.set(0,-1.25,.04),it.add(U),tt.add(it)});const N=Se=>{de.forEach((ke,He)=>{ke.emissiveIntensity=He===Se?.55:.05})};let Q=0,$=0,fe=!1,ce=0,he=0,oe=!1,pe=0,se=!0;const ie=performance.now(),ve=new dw,ne=new ft,we=Se=>{const ke=(Se%E+E)%E,He=-ke*w;$+=aP(He,$),M(ke),N(ke),e&&(Q=$,tt.rotation.y=Q,ue())},nt=s.map((Se,ke)=>{const He=()=>{oe=!0,we(ke)};return Se.addEventListener("click",He),{btn:Se,handler:He}}),We=()=>{oe=!0,we(x-1)},Ct=()=>{oe=!0,we(x+1)};a==null||a.addEventListener("click",We),o==null||o.addEventListener("click",Ct);const Gt=Se=>{var ke,He;fe=!0,oe=!0,ce=Se.clientX,he=0,(He=(ke=A.domElement).setPointerCapture)==null||He.call(ke,Se.pointerId)},Pt=Se=>{if(!fe)return;const ke=Se.clientX-ce;ce=Se.clientX,he+=Math.abs(ke),$+=ke*.0085,e&&(Q=$,tt.rotation.y=Q,ue())},Et=Se=>{var He,it,Ft,xn,zn,Tn;if(!fe)return;if(fe=!1,(it=(He=A.domElement).releasePointerCapture)==null||it.call(He,Se.pointerId),he<7){const b=A.domElement.getBoundingClientRect();if(b.width&&b.height){ne.x=(Se.clientX-b.left)/b.width*2-1,ne.y=-((Se.clientY-b.top)/b.height)*2+1,ve.setFromCamera(ne,B);const X=(zn=(xn=(Ft=ve.intersectObjects(re,!1)[0])==null?void 0:Ft.object)==null?void 0:xn.userData)==null?void 0:zn.modelIndex;if(typeof X=="number"){if(X===x){const k=zc((Tn=S[x])==null?void 0:Tn.url);k!=="#"&&(window.location.href=k)}else we(X);return}}}const ke=(Math.round(-$/w)%E+E)%E;we(ke)},xt=()=>{if(!fe)return;fe=!1;const Se=(Math.round(-$/w)%E+E)%E;we(Se)};A.domElement.addEventListener("pointerdown",Gt),A.domElement.addEventListener("pointermove",Pt),A.domElement.addEventListener("pointerup",Et),A.domElement.addEventListener("pointercancel",xt);const Jt=$t.matchMedia();Jt.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const Se=Ke.create({trigger:i,start:"top top",end:"bottom top",scrub:.55,invalidateOnRefresh:!0,onUpdate:ke=>{pe=ke.progress*.9,l&&(l.style.transform=`translate3d(${(ke.progress*6).toFixed(2)}%, ${(-ke.progress*22).toFixed(2)}px, 0)`)}});return()=>{pe=0,l&&(l.style.transform=""),Se.kill()}});const Mt=()=>{if(H)return;const Se=Math.max(t.clientWidth,1),ke=Math.max(t.clientHeight,1);W=Se<640?7.15:6.25,B.aspect=Se/ke,B.updateProjectionMatrix(),A.setSize(Se,ke),e&&(B.position.z=W,ue())};window.addEventListener("resize",Mt,{passive:!0});const ln=new IntersectionObserver(Se=>{var ke;se=!!((ke=Se[0])!=null&&ke.isIntersecting),se&&!j&&!e&&!H&&I===null&&kt()},{threshold:.05});ln.observe(i);const Bn=()=>{H||(H=!0,I!==null&&(cancelAnimationFrame(I),I=null),ln.disconnect(),Jt.revert(),window.removeEventListener("resize",Mt),window.removeEventListener("pagehide",Ot),window.removeEventListener("pageshow",Vt),nt.forEach(({btn:Se,handler:ke})=>Se.removeEventListener("click",ke)),a==null||a.removeEventListener("click",We),o==null||o.removeEventListener("click",Ct),A.domElement.removeEventListener("pointerdown",Gt),A.domElement.removeEventListener("pointermove",Pt),A.domElement.removeEventListener("pointerup",Et),A.domElement.removeEventListener("pointercancel",xt),ye.forEach(Se=>Se.dispose()),Ne.forEach(Se=>Se.dispose()),K.forEach(Se=>Se.dispose()),A.dispose())},Ot=Se=>{if(Se.persisted){j=!0,I!==null&&(cancelAnimationFrame(I),I=null);return}Bn()},Vt=Se=>{Se.persisted&&!H&&(j=!1,Mt(),se&&!e&&I===null&&kt())};if(window.addEventListener("pagehide",Ot),window.addEventListener("pageshow",Vt),e){ue();return}function kt(){if(!se||j||H){I=null;return}const Se=(performance.now()-ie)*.001;if(!fe&&!oe){$-=.0022;const ke=(Math.round(-$/w)%E+E)%E;ke!==x&&(M(ke),N(ke))}Q+=($-Q)*.1,tt.rotation.y=Q,B.position.z+=(W-pe-B.position.z)*.08,ge.rotation.y=Se*.06,A.render(D,B),I=requestAnimationFrame(kt)}kt()}function lP(){const i=document.querySelector("[data-curtain-stage]");if(!i||i.dataset.curtainBound==="1")return;i.dataset.curtainBound="1";const e=i.querySelector("[data-curtain-left]"),t=i.querySelector("[data-curtain-right]"),n=i.querySelector("[data-curtain-overlay]"),r=i.querySelector("[data-curtain-content]"),s=document.querySelector("[data-curtain-toggle]");if(!e||!t||!n||!r)return;const a=l=>{n.style.pointerEvents=l?"none":"auto",i.classList.toggle("is-curtain-open",l),s==null||s.setAttribute("aria-expanded",l?"true":"false")};if(Xa()){a(!0),n.style.opacity="0";return}$t.timeline({scrollTrigger:{trigger:i,start:"top 78%",end:"center 38%",scrub:.75,invalidateOnRefresh:!0,onUpdate:l=>{a(l.progress>.35)}}}).fromTo(e,{xPercent:0,scaleX:1,rotateY:0},{xPercent:-102,scaleX:.42,rotateY:22,ease:"power2.inOut",duration:1},0).fromTo(t,{xPercent:0,scaleX:1,rotateY:0},{xPercent:102,scaleX:.42,rotateY:-22,ease:"power2.inOut",duration:1},0).fromTo(n,{opacity:1},{opacity:.08,ease:"power2.out",duration:.9},.15).fromTo(r,{scale:.94,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.12),s&&s.addEventListener("click",()=>{const l=!i.classList.contains("is-curtain-open");a(l),$t.to(e,{xPercent:l?-102:0,scaleX:l?.42:1,rotateY:l?22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),$t.to(t,{xPercent:l?102:0,scaleX:l?.42:1,rotateY:l?-22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),$t.to(n,{opacity:l?.08:1,duration:.35,ease:"power2.out",overwrite:"auto"}),$t.to(r,{scale:l?1:.94,opacity:l?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"})})}function cP(){const i=document.querySelector("[data-dressing-stage]");if(!i||i.dataset.dressingBound==="1")return;i.dataset.dressingBound="1";const e=Array.from(i.querySelectorAll("[data-dressing-step]")),t=Array.from(i.querySelectorAll("[data-dressing-card]")),n=Array.from(i.querySelectorAll("[data-dressing-dot]")),r=i.querySelector("[data-dressing-progress]"),s=i.querySelector("[data-dressing-counter]");if(!e.length)return;let a=0,o=null;const l=u=>{const d=Math.max(0,Math.min(e.length-1,u));if(a=d,e.forEach((f,h)=>{const m=h===d,g=h<d;f.style.opacity=m?"1":"0",f.style.zIndex=m?"10":g?"4":"1",f.style.transform=m?"perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)":g?"perspective(1100px) translate3d(0, -14px, -40px) scale(0.95) rotateY(4deg)":"perspective(1100px) translate3d(0, 18px, 30px) scale(1.03) rotateY(-4deg)",f.setAttribute("aria-hidden",m?"false":"true")}),t.forEach((f,h)=>{f.dataset.active=h===d?"1":"0"}),n.forEach((f,h)=>{const m=h===d;f.dataset.active=m?"1":"0",f.setAttribute("aria-pressed",m?"true":"false")}),r){const f=(d+1)/e.length;r.style.transform=`scaleX(${f.toFixed(3)})`}if(s){const f=String(d+1).padStart(2,"0"),h=String(e.length).padStart(2,"0");s.textContent=`${f} / ${h}`}};l(0),n.forEach((u,d)=>{u.addEventListener("click",()=>{if(o){const f=o.start+(d+.08)/e.length*(o.end-o.start);window.scrollTo({top:f,behavior:"smooth"})}else l(d)})}),$t.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const u=Ke.create({trigger:i,start:"top top",end:"+=210%",pin:!0,scrub:.55,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:d=>{const f=Math.min(e.length-1,Math.floor(d.progress*(e.length-.02)));f!==a&&l(f)}});return o=u,()=>{o=null,u.kill()}})}function uP(){const i=document.querySelector("[data-wardrobe-stage]");if(!i||i.dataset.wardrobeBound==="1")return;i.dataset.wardrobeBound="1";const e=i.querySelector("[data-wardrobe-door-left]"),t=i.querySelector("[data-wardrobe-door-right]"),n=i.querySelector("[data-wardrobe-doors-overlay]"),r=i.querySelector("[data-wardrobe-interior]"),s=Array.from(i.querySelectorAll("[data-wardrobe-rack-item]")),a=document.querySelector("[data-wardrobe-toggle]");if(!e||!t||!n||!r)return;if(Xa()){i.classList.add("is-wardrobe-open"),n.style.pointerEvents="none",n.style.opacity="0",a==null||a.setAttribute("aria-expanded","true");return}const o=c=>{n.style.pointerEvents=c?"none":"auto",i.classList.toggle("is-wardrobe-open",c),a==null||a.setAttribute("aria-expanded",c?"true":"false")},l=$t.timeline({scrollTrigger:{trigger:i,start:"top 76%",end:"center 36%",scrub:.75,invalidateOnRefresh:!0,onUpdate:c=>{o(c.progress>.35)}}});l.fromTo(e,{rotateY:0},{rotateY:-106,ease:"power2.inOut",duration:1},0).fromTo(t,{rotateY:0},{rotateY:106,ease:"power2.inOut",duration:1},0).fromTo(r,{scale:.93,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.1),s.length>0&&l.fromTo(s,{y:28,opacity:.45},{y:0,opacity:1,stagger:.08,ease:"power2.out",duration:.7},.22),a&&a.addEventListener("click",()=>{const c=!i.classList.contains("is-wardrobe-open");o(c),$t.to(e,{rotateY:c?-106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),$t.to(t,{rotateY:c?106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),$t.to(r,{scale:c?1:.94,opacity:c?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"}),s.length>0&&c&&$t.to(s,{y:0,opacity:1,stagger:.04,duration:.35,ease:"power2.out",overwrite:"auto"})})}function fP(){if(Xa()||window.matchMedia("(pointer: coarse)").matches)return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;e.addEventListener("pointerenter",()=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting")}),e.addEventListener("pointermove",a=>{r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{e.classList.remove("is-tilt-resetting");const o=e.getBoundingClientRect();if(!o.width||!o.height)return;const l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height,u=(l-.5)*(t*2),d=(.5-c)*(t*2);e.style.transform=`perspective(1100px) rotateX(${d.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(l*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(c*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(f=>{const h=Number(f.dataset.depthZ||24),m=(l-.5)*(h*.25),g=(c-.5)*(h*.25);f.style.transform=`translate3d(${m.toFixed(1)}px, ${g.toFixed(1)}px, ${h}px)`})})}),e.addEventListener("pointerleave",()=>{r!==null&&cancelAnimationFrame(r),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(a=>{const o=Number(a.dataset.depthZ||24);a.style.transform=`translate3d(0px, 0px, ${o}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)})})}function dP(){var Le;const i=document.querySelector("[data-product-3d-viewer]");if(!i||i.dataset.viewerBound==="1")return;i.dataset.viewerBound="1";const e=i.querySelector("[data-product-3d-toggle]"),t=i.querySelector("[data-product-2d-stage]"),n=i.querySelector("[data-product-3d-stage]"),r=i.querySelector("[data-product-3d-canvas]");if(!e||!t||!n||!r)return;const s=Xa(),a=((Le=i.querySelector("[data-product-2d-stage] img"))==null?void 0:Le.getAttribute("src"))||"";let o=zc(a||i.dataset.initialImage||"");o==="#"&&(o="");let l=0,c=!1,u=!1,d=!1,f=!0,h=null,m=null,g=null,p=null,_=null,v=null,T=null,S=.25,E=.25,w=0,x=0,M=!1,P=0,A=0,I=null,D=null;const z=[],L=[],B=Ee=>(z.push(Ee),Ee),W=Ee=>(L.push(Ee),Ee),O=()=>{m&&g&&p&&!u&&m.render(g,p)},ee=Ee=>{if(!Ee||u||!I||!v)return;const Me=++l;I.load(Ee,Re=>{if(u||!v||Me!==l){Re.dispose();return}T&&T.dispose(),Re.colorSpace=Dn,T=Re,v.map=Re,v.color.setHex(16777215),v.needsUpdate=!0,(s||!c)&&O()})},G=()=>{if(!m||!p||u||!c)return;const Ee=Math.max(r.clientWidth,1),Me=Math.max(r.clientHeight,1);p.aspect=Ee/Me,p.updateProjectionMatrix(),m.setSize(Ee,Me),s&&O()},R=Ee=>{var Me,Re;M=!0,P=Ee.clientX,A=Ee.clientY,(Re=m==null?void 0:(Me=m.domElement).setPointerCapture)==null||Re.call(Me,Ee.pointerId)},J=Ee=>{if(!M)return;const Me=Ee.clientX-P,Re=Ee.clientY-A;P=Ee.clientX,A=Ee.clientY,S+=Me*.011,w=Math.max(-.32,Math.min(.32,w+Re*.005)),s&&(E=S,x=w,_&&(_.rotation.y=E,_.rotation.x=x),O())},ye=Ee=>{var Me,Re;M&&(M=!1,(Re=m==null?void 0:(Me=m.domElement).releasePointerCapture)==null||Re.call(Me,Ee.pointerId))};function Ne(){if(!f||d||u||!c||s){h=null;return}M||(S+=.0032),E+=(S-E)*.12,x+=(w-x)*.12,_&&(_.rotation.y=E,_.rotation.x=x),O(),h=requestAnimationFrame(Ne)}const K=()=>{if(m)return!0;try{m=new ap({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return!1}const Ee=Math.max(r.clientWidth,1),Me=Math.max(r.clientHeight,1);g=new Jh,p=new Qn(38,Ee/Me,.1,40),p.position.set(0,.1,4.9),m.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),m.setSize(Ee,Me),m.outputColorSpace=Dn,m.toneMapping=ru,m.toneMappingExposure=1.08,m.domElement.className="w-full h-full block",r.innerHTML="",r.appendChild(m.domElement),g.add(new rp(16183526,1.35));const Re=new ip(16774372,1.9);Re.position.set(3,4.5,5),g.add(Re);const Qe=new Co(14268812,2.4,14);Qe.position.set(3.5,2,-2.5),g.add(Qe);const ot=new Co(11882543,1.6,14);ot.position.set(-3.5,-1.5,2.5),g.add(ot);const Y=W(new Jn({color:14268812,roughness:.25,metalness:.68})),Ye=W(new Jn({color:2499104,roughness:.45,metalness:.2})),Ut=new At(B(new Ss(1.65,1.8,.16,48)),Ye);Ut.position.set(0,-1.62,0),g.add(Ut);const dt=new At(B(new Yr(1.68,.03,12,72)),Y);dt.rotation.x=Math.PI*.5,dt.position.set(0,-1.53,0),g.add(dt),_=new xr,_.position.set(0,.08,0),_.rotation.y=E,g.add(_);const je=new At(B(new Ci(2.04,2.68,.12)),Y);_.add(je);const It=new At(B(new Ci(1.92,2.56,.13)),Ye);_.add(It),v=W(new Jn({color:16183526,roughness:.36,metalness:.04}));const Rt=new At(B(new Va(1.92,2.56)),v);Rt.position.z=.069,_.add(Rt);const F=new At(B(new Ci(1.3,1.8,.02)),Y);F.position.z=-.068,_.add(F);const et=new At(B(new Ci(1.16,1.66,.026)),W(new Jn({color:11882543,roughness:.45,metalness:.15})));return et.position.z=-.072,_.add(et),I=new rv,ee(o),m.domElement.addEventListener("pointerdown",R),m.domElement.addEventListener("pointermove",J),m.domElement.addEventListener("pointerup",ye),m.domElement.addEventListener("pointercancel",ye),window.addEventListener("resize",G,{passive:!0}),D=new IntersectionObserver(lt=>{var Ve;f=!!((Ve=lt[0])!=null&&Ve.isIntersecting),f&&c&&!d&&!s&&h===null&&Ne()},{threshold:.05}),D.observe(n),!0},ae=e.querySelector("[data-product-3d-label]"),me=()=>{if(!c){if(t.classList.add("hidden"),n.classList.remove("hidden"),!K()){n.classList.add("hidden"),t.classList.remove("hidden"),e.disabled=!0;return}c=!0,requestAnimationFrame(()=>{G(),s?O():h===null&&Ne()})}else c=!1,h!==null&&(cancelAnimationFrame(h),h=null),n.classList.add("hidden"),t.classList.remove("hidden");e.dataset.active=c?"1":"0",e.setAttribute("aria-pressed",c?"true":"false"),ae&&(ae.textContent=c?"العودة لعرض الصور":"معاينة 3D تفاعلية (360°)")},Ae=Ee=>{var Re;const Me=zc(((Re=Ee.detail)==null?void 0:Re.url)||"");Me==="#"||Me===o||(o=Me,m&&ee(o))},_e=()=>{u||(u=!0,h!==null&&(cancelAnimationFrame(h),h=null),D==null||D.disconnect(),e.removeEventListener("click",me),window.removeEventListener("sadeem:product-image-change",Ae),window.removeEventListener("resize",G),window.removeEventListener("pagehide",De),window.removeEventListener("pageshow",_t),m&&(m.domElement.removeEventListener("pointerdown",R),m.domElement.removeEventListener("pointermove",J),m.domElement.removeEventListener("pointerup",ye),m.domElement.removeEventListener("pointercancel",ye),z.forEach(Ee=>Ee.dispose()),L.forEach(Ee=>Ee.dispose()),T==null||T.dispose(),m.dispose()))},De=Ee=>{if(Ee.persisted){d=!0,h!==null&&(cancelAnimationFrame(h),h=null);return}_e()},_t=Ee=>{Ee.persisted&&!u&&(d=!1,G(),c&&f&&!s&&h===null&&Ne())};e.addEventListener("click",me),window.addEventListener("sadeem:product-image-change",Ae),window.addEventListener("pagehide",De),window.addEventListener("pageshow",_t)}function hP(){const i=document.querySelector("[data-atelier-banner-3d]");if(!i||i.dataset.bannerBound==="1"||Xa()||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new ap({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.bannerBound="1";const n=window.matchMedia("(pointer: coarse)").matches,r=new Jh,s=Math.max(i.clientWidth,1),a=Math.max(i.clientHeight,1),o=new Qn(40,s/a,.1,60);o.position.set(0,0,5.8),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(s,a),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement),r.add(new rp(16183526,1.25));const l=new ip(14268812,1.8);l.position.set(-2,4,4),r.add(l);const c=new xr;c.position.set(-1.55,0,0),r.add(c);const u=new Yr(1.45,.028,14,80),d=new Jn({color:14268812,roughness:.28,metalness:.55,transparent:!0,opacity:.72}),f=new At(u,d);f.rotation.set(Math.PI*.25,Math.PI*.18,0),c.add(f);const h=new Yr(1.1,.018,12,68),m=new Jn({color:11882543,roughness:.35,metalness:.3,transparent:!0,opacity:.65}),g=new At(h,m);g.rotation.set(-Math.PI*.3,-Math.PI*.2,0),c.add(g);const p=32,_=new Float32Array(p*3);for(let R=0;R<p;R+=1){const J=R/p*Math.PI*2,ye=1.25+R%4*.45;_[R*3]=Math.cos(J)*ye,_[R*3+1]=(R%7-3)*.35,_[R*3+2]=Math.sin(J)*.6}const v=new Li;v.setAttribute("position",new yr(_,3));const T=new ep({color:14268812,size:.048,transparent:!0,opacity:.6}),S=new jx(v,T);c.add(S);let E=0,w=0,x=0,M=0,P=!0,A=!1,I=!1;const D=performance.now(),z=R=>{!P||n||A||(E=(R.clientX/window.innerWidth-.5)*2,w=(R.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",z,{passive:!0});const L=()=>{if(I||getComputedStyle(i).display==="none")return;const R=Math.max(i.clientWidth,1),J=Math.max(i.clientHeight,1);o.aspect=R/J,o.updateProjectionMatrix(),e.setSize(R,J)};window.addEventListener("resize",L,{passive:!0});const B=new IntersectionObserver(R=>{var J;P=!!((J=R[0])!=null&&J.isIntersecting),P&&!A&&!I&&t===null&&G()},{threshold:.05});B.observe(i);const W=()=>{I||(I=!0,t!==null&&(cancelAnimationFrame(t),t=null),B.disconnect(),window.removeEventListener("pointermove",z),window.removeEventListener("resize",L),window.removeEventListener("pagehide",O),window.removeEventListener("pageshow",ee),u.dispose(),d.dispose(),h.dispose(),m.dispose(),v.dispose(),T.dispose(),e.dispose())},O=R=>{if(R.persisted){A=!0,t!==null&&(cancelAnimationFrame(t),t=null);return}W()},ee=R=>{R.persisted&&!I&&(A=!1,L(),P&&t===null&&G())};window.addEventListener("pagehide",O),window.addEventListener("pageshow",ee);function G(){if(!P||A||I){t=null;return}const R=(performance.now()-D)*.001;x+=(E-x)*.05,M+=(w-M)*.05,f.rotation.z=R*.14+x*.25,g.rotation.z=-R*.18-M*.2,c.rotation.y=x*.18,c.rotation.x=-M*.12,S.rotation.y=R*.08,e.render(r,o),t=requestAnimationFrame(G)}G()}function pP(){oP(),dP(),hP(),fP(),cP(),uP(),lP(),Ke.sort(),Ke.refresh()}window.Alpine=ph;window.gsap=$t;Hb(ph);ph.start();function w_(){if(pP(),Gb(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&$t.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&$t.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})}document.readyState!=="loading"?w_():document.addEventListener("DOMContentLoaded",w_,{once:!0});
