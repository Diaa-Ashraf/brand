function N_(i,e){return function(){return i.apply(e,arguments)}}const{toString:Av}=Object.prototype,{getPrototypeOf:Jd}=Object,Wc=(i=>e=>{const t=Av.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),ki=i=>(i=i.toLowerCase(),e=>Wc(e)===i),Xc=i=>e=>typeof e===i,{isArray:Oa}=Array,Po=Xc("undefined");function Rv(i){return i!==null&&!Po(i)&&i.constructor!==null&&!Po(i.constructor)&&vi(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const U_=ki("ArrayBuffer");function Cv(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&U_(i.buffer),e}const Pv=Xc("string"),vi=Xc("function"),O_=Xc("number"),qc=i=>i!==null&&typeof i=="object",Lv=i=>i===!0||i===!1,Zl=i=>{if(Wc(i)!=="object")return!1;const e=Jd(i);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in i)&&!(Symbol.iterator in i)},Dv=ki("Date"),Iv=ki("File"),Nv=ki("Blob"),Uv=ki("FileList"),Ov=i=>qc(i)&&vi(i.pipe),Fv=i=>{let e;return i&&(typeof FormData=="function"&&i instanceof FormData||vi(i.append)&&((e=Wc(i))==="formdata"||e==="object"&&vi(i.toString)&&i.toString()==="[object FormData]"))},Bv=ki("URLSearchParams"),[zv,kv,Hv,Gv]=["ReadableStream","Request","Response","Headers"].map(ki),Vv=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Ko(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let n,r;if(typeof i!="object"&&(i=[i]),Oa(i))for(n=0,r=i.length;n<r;n++)e.call(null,i[n],n,i);else{const s=t?Object.getOwnPropertyNames(i):Object.keys(i),a=s.length;let o;for(n=0;n<a;n++)o=s[n],e.call(null,i[o],o,i)}}function F_(i,e){e=e.toLowerCase();const t=Object.keys(i);let n=t.length,r;for(;n-- >0;)if(r=t[n],e===r.toLowerCase())return r;return null}const gs=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,B_=i=>!Po(i)&&i!==gs;function mf(){const{caseless:i}=B_(this)&&this||{},e={},t=(n,r)=>{const s=i&&F_(e,r)||r;Zl(e[s])&&Zl(n)?e[s]=mf(e[s],n):Zl(n)?e[s]=mf({},n):Oa(n)?e[s]=n.slice():e[s]=n};for(let n=0,r=arguments.length;n<r;n++)arguments[n]&&Ko(arguments[n],t);return e}const Wv=(i,e,t,{allOwnKeys:n}={})=>(Ko(e,(r,s)=>{t&&vi(r)?i[s]=N_(r,t):i[s]=r},{allOwnKeys:n}),i),Xv=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),qv=(i,e,t,n)=>{i.prototype=Object.create(e.prototype,n),i.prototype.constructor=i,Object.defineProperty(i,"super",{value:e.prototype}),t&&Object.assign(i.prototype,t)},Yv=(i,e,t,n)=>{let r,s,a;const o={};if(e=e||{},i==null)return e;do{for(r=Object.getOwnPropertyNames(i),s=r.length;s-- >0;)a=r[s],(!n||n(a,i,e))&&!o[a]&&(e[a]=i[a],o[a]=!0);i=t!==!1&&Jd(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},$v=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const n=i.indexOf(e,t);return n!==-1&&n===t},Kv=i=>{if(!i)return null;if(Oa(i))return i;let e=i.length;if(!O_(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},Zv=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&Jd(Uint8Array)),Jv=(i,e)=>{const n=(i&&i[Symbol.iterator]).call(i);let r;for(;(r=n.next())&&!r.done;){const s=r.value;e.call(i,s[0],s[1])}},Qv=(i,e)=>{let t;const n=[];for(;(t=i.exec(e))!==null;)n.push(t);return n},jv=ki("HTMLFormElement"),eS=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,n,r){return n.toUpperCase()+r}),Mp=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),tS=ki("RegExp"),z_=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),n={};Ko(t,(r,s)=>{let a;(a=e(r,s,i))!==!1&&(n[s]=a||r)}),Object.defineProperties(i,n)},nS=i=>{z_(i,(e,t)=>{if(vi(i)&&["arguments","caller","callee"].indexOf(t)!==-1)return!1;const n=i[t];if(vi(n)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},iS=(i,e)=>{const t={},n=r=>{r.forEach(s=>{t[s]=!0})};return Oa(i)?n(i):n(String(i).split(e)),t},rS=()=>{},sS=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function aS(i){return!!(i&&vi(i.append)&&i[Symbol.toStringTag]==="FormData"&&i[Symbol.iterator])}const oS=i=>{const e=new Array(10),t=(n,r)=>{if(qc(n)){if(e.indexOf(n)>=0)return;if(!("toJSON"in n)){e[r]=n;const s=Oa(n)?[]:{};return Ko(n,(a,o)=>{const l=t(a,r+1);!Po(l)&&(s[o]=l)}),e[r]=void 0,s}}return n};return t(i,0)},lS=ki("AsyncFunction"),cS=i=>i&&(qc(i)||vi(i))&&vi(i.then)&&vi(i.catch),k_=((i,e)=>i?setImmediate:e?((t,n)=>(gs.addEventListener("message",({source:r,data:s})=>{r===gs&&s===t&&n.length&&n.shift()()},!1),r=>{n.push(r),gs.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",vi(gs.postMessage)),uS=typeof queueMicrotask<"u"?queueMicrotask.bind(gs):typeof process<"u"&&process.nextTick||k_,se={isArray:Oa,isArrayBuffer:U_,isBuffer:Rv,isFormData:Fv,isArrayBufferView:Cv,isString:Pv,isNumber:O_,isBoolean:Lv,isObject:qc,isPlainObject:Zl,isReadableStream:zv,isRequest:kv,isResponse:Hv,isHeaders:Gv,isUndefined:Po,isDate:Dv,isFile:Iv,isBlob:Nv,isRegExp:tS,isFunction:vi,isStream:Ov,isURLSearchParams:Bv,isTypedArray:Zv,isFileList:Uv,forEach:Ko,merge:mf,extend:Wv,trim:Vv,stripBOM:Xv,inherits:qv,toFlatObject:Yv,kindOf:Wc,kindOfTest:ki,endsWith:$v,toArray:Kv,forEachEntry:Jv,matchAll:Qv,isHTMLForm:jv,hasOwnProperty:Mp,hasOwnProp:Mp,reduceDescriptors:z_,freezeMethods:nS,toObjectSet:iS,toCamelCase:eS,noop:rS,toFiniteNumber:sS,findKey:F_,global:gs,isContextDefined:B_,isSpecCompliantForm:aS,toJSONObject:oS,isAsyncFn:lS,isThenable:cS,setImmediate:k_,asap:uS};function nt(i,e,t,n,r){Error.call(this),Error.captureStackTrace?Error.captureStackTrace(this,this.constructor):this.stack=new Error().stack,this.message=i,this.name="AxiosError",e&&(this.code=e),t&&(this.config=t),n&&(this.request=n),r&&(this.response=r,this.status=r.status?r.status:null)}se.inherits(nt,Error,{toJSON:function(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:se.toJSONObject(this.config),code:this.code,status:this.status}}});const H_=nt.prototype,G_={};["ERR_BAD_OPTION_VALUE","ERR_BAD_OPTION","ECONNABORTED","ETIMEDOUT","ERR_NETWORK","ERR_FR_TOO_MANY_REDIRECTS","ERR_DEPRECATED","ERR_BAD_RESPONSE","ERR_BAD_REQUEST","ERR_CANCELED","ERR_NOT_SUPPORT","ERR_INVALID_URL"].forEach(i=>{G_[i]={value:i}});Object.defineProperties(nt,G_);Object.defineProperty(H_,"isAxiosError",{value:!0});nt.from=(i,e,t,n,r,s)=>{const a=Object.create(H_);return se.toFlatObject(i,a,function(l){return l!==Error.prototype},o=>o!=="isAxiosError"),nt.call(a,i.message,e,t,n,r),a.cause=i,a.name=i.name,s&&Object.assign(a,s),a};const fS=null;function _f(i){return se.isPlainObject(i)||se.isArray(i)}function V_(i){return se.endsWith(i,"[]")?i.slice(0,-2):i}function yp(i,e,t){return i?i.concat(e).map(function(r,s){return r=V_(r),!t&&s?"["+r+"]":r}).join(t?".":""):e}function dS(i){return se.isArray(i)&&!i.some(_f)}const hS=se.toFlatObject(se,{},null,function(e){return/^is[A-Z]/.test(e)});function Yc(i,e,t){if(!se.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=se.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(x,p){return!se.isUndefined(p[x])});const n=t.metaTokens,r=t.visitor||u,s=t.dots,a=t.indexes,l=(t.Blob||typeof Blob<"u"&&Blob)&&se.isSpecCompliantForm(e);if(!se.isFunction(r))throw new TypeError("visitor must be a function");function c(_){if(_===null)return"";if(se.isDate(_))return _.toISOString();if(!l&&se.isBlob(_))throw new nt("Blob is not supported. Use a Buffer instead.");return se.isArrayBuffer(_)||se.isTypedArray(_)?l&&typeof Blob=="function"?new Blob([_]):Buffer.from(_):_}function u(_,x,p){let m=_;if(_&&!p&&typeof _=="object"){if(se.endsWith(x,"{}"))x=n?x:x.slice(0,-2),_=JSON.stringify(_);else if(se.isArray(_)&&dS(_)||(se.isFileList(_)||se.endsWith(x,"[]"))&&(m=se.toArray(_)))return x=V_(x),m.forEach(function(b,S){!(se.isUndefined(b)||b===null)&&e.append(a===!0?yp([x],S,s):a===null?x:x+"[]",c(b))}),!1}return _f(_)?!0:(e.append(yp(p,x,s),c(_)),!1)}const f=[],d=Object.assign(hS,{defaultVisitor:u,convertValue:c,isVisitable:_f});function h(_,x){if(!se.isUndefined(_)){if(f.indexOf(_)!==-1)throw Error("Circular reference detected in "+x.join("."));f.push(_),se.forEach(_,function(m,v){(!(se.isUndefined(m)||m===null)&&r.call(e,m,se.isString(v)?v.trim():v,x,d))===!0&&h(m,x?x.concat(v):[v])}),f.pop()}}if(!se.isObject(i))throw new TypeError("data must be an object");return h(i),e}function Ep(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(i).replace(/[!'()~]|%20|%00/g,function(n){return e[n]})}function Qd(i,e){this._pairs=[],i&&Yc(i,this,e)}const W_=Qd.prototype;W_.append=function(e,t){this._pairs.push([e,t])};W_.toString=function(e){const t=e?function(n){return e.call(this,n,Ep)}:Ep;return this._pairs.map(function(r){return t(r[0])+"="+t(r[1])},"").join("&")};function pS(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function X_(i,e,t){if(!e)return i;const n=t&&t.encode||pS;se.isFunction(t)&&(t={serialize:t});const r=t&&t.serialize;let s;if(r?s=r(e,t):s=se.isURLSearchParams(e)?e.toString():new Qd(e,t).toString(n),s){const a=i.indexOf("#");a!==-1&&(i=i.slice(0,a)),i+=(i.indexOf("?")===-1?"?":"&")+s}return i}class bp{constructor(){this.handlers=[]}use(e,t,n){return this.handlers.push({fulfilled:e,rejected:t,synchronous:n?n.synchronous:!1,runWhen:n?n.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){se.forEach(this.handlers,function(n){n!==null&&e(n)})}}const q_={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},mS=typeof URLSearchParams<"u"?URLSearchParams:Qd,_S=typeof FormData<"u"?FormData:null,gS=typeof Blob<"u"?Blob:null,xS={isBrowser:!0,classes:{URLSearchParams:mS,FormData:_S,Blob:gS},protocols:["http","https","file","blob","url","data"]},jd=typeof window<"u"&&typeof document<"u",gf=typeof navigator=="object"&&navigator||void 0,vS=jd&&(!gf||["ReactNative","NativeScript","NS"].indexOf(gf.product)<0),SS=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",MS=jd&&window.location.href||"http://localhost",yS=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:jd,hasStandardBrowserEnv:vS,hasStandardBrowserWebWorkerEnv:SS,navigator:gf,origin:MS},Symbol.toStringTag,{value:"Module"})),Nn={...yS,...xS};function ES(i,e){return Yc(i,new Nn.classes.URLSearchParams,Object.assign({visitor:function(t,n,r,s){return Nn.isNode&&se.isBuffer(t)?(this.append(n,t.toString("base64")),!1):s.defaultVisitor.apply(this,arguments)}},e))}function bS(i){return se.matchAll(/\w+|\[(\w*)]/g,i).map(e=>e[0]==="[]"?"":e[1]||e[0])}function wS(i){const e={},t=Object.keys(i);let n;const r=t.length;let s;for(n=0;n<r;n++)s=t[n],e[s]=i[s];return e}function Y_(i){function e(t,n,r,s){let a=t[s++];if(a==="__proto__")return!0;const o=Number.isFinite(+a),l=s>=t.length;return a=!a&&se.isArray(r)?r.length:a,l?(se.hasOwnProp(r,a)?r[a]=[r[a],n]:r[a]=n,!o):((!r[a]||!se.isObject(r[a]))&&(r[a]=[]),e(t,n,r[a],s)&&se.isArray(r[a])&&(r[a]=wS(r[a])),!o)}if(se.isFormData(i)&&se.isFunction(i.entries)){const t={};return se.forEachEntry(i,(n,r)=>{e(bS(n),r,t,0)}),t}return null}function TS(i,e,t){if(se.isString(i))try{return(e||JSON.parse)(i),se.trim(i)}catch(n){if(n.name!=="SyntaxError")throw n}return(t||JSON.stringify)(i)}const Zo={transitional:q_,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const n=t.getContentType()||"",r=n.indexOf("application/json")>-1,s=se.isObject(e);if(s&&se.isHTMLForm(e)&&(e=new FormData(e)),se.isFormData(e))return r?JSON.stringify(Y_(e)):e;if(se.isArrayBuffer(e)||se.isBuffer(e)||se.isStream(e)||se.isFile(e)||se.isBlob(e)||se.isReadableStream(e))return e;if(se.isArrayBufferView(e))return e.buffer;if(se.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let o;if(s){if(n.indexOf("application/x-www-form-urlencoded")>-1)return ES(e,this.formSerializer).toString();if((o=se.isFileList(e))||n.indexOf("multipart/form-data")>-1){const l=this.env&&this.env.FormData;return Yc(o?{"files[]":e}:e,l&&new l,this.formSerializer)}}return s||r?(t.setContentType("application/json",!1),TS(e)):e}],transformResponse:[function(e){const t=this.transitional||Zo.transitional,n=t&&t.forcedJSONParsing,r=this.responseType==="json";if(se.isResponse(e)||se.isReadableStream(e))return e;if(e&&se.isString(e)&&(n&&!this.responseType||r)){const a=!(t&&t.silentJSONParsing)&&r;try{return JSON.parse(e)}catch(o){if(a)throw o.name==="SyntaxError"?nt.from(o,nt.ERR_BAD_RESPONSE,this,null,this.response):o}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:Nn.classes.FormData,Blob:Nn.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};se.forEach(["delete","get","head","post","put","patch"],i=>{Zo.headers[i]={}});const AS=se.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),RS=i=>{const e={};let t,n,r;return i&&i.split(`
`).forEach(function(a){r=a.indexOf(":"),t=a.substring(0,r).trim().toLowerCase(),n=a.substring(r+1).trim(),!(!t||e[t]&&AS[t])&&(t==="set-cookie"?e[t]?e[t].push(n):e[t]=[n]:e[t]=e[t]?e[t]+", "+n:n)}),e},wp=Symbol("internals");function Ya(i){return i&&String(i).trim().toLowerCase()}function Jl(i){return i===!1||i==null?i:se.isArray(i)?i.map(Jl):String(i)}function CS(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let n;for(;n=t.exec(i);)e[n[1]]=n[2];return e}const PS=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function mu(i,e,t,n,r){if(se.isFunction(n))return n.call(this,e,t);if(r&&(e=t),!!se.isString(e)){if(se.isString(n))return e.indexOf(n)!==-1;if(se.isRegExp(n))return n.test(e)}}function LS(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function DS(i,e){const t=se.toCamelCase(" "+e);["get","set","has"].forEach(n=>{Object.defineProperty(i,n+t,{value:function(r,s,a){return this[n].call(this,e,r,s,a)},configurable:!0})})}let ti=class{constructor(e){e&&this.set(e)}set(e,t,n){const r=this;function s(o,l,c){const u=Ya(l);if(!u)throw new Error("header name must be a non-empty string");const f=se.findKey(r,u);(!f||r[f]===void 0||c===!0||c===void 0&&r[f]!==!1)&&(r[f||l]=Jl(o))}const a=(o,l)=>se.forEach(o,(c,u)=>s(c,u,l));if(se.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(se.isString(e)&&(e=e.trim())&&!PS(e))a(RS(e),t);else if(se.isHeaders(e))for(const[o,l]of e.entries())s(l,o,n);else e!=null&&s(t,e,n);return this}get(e,t){if(e=Ya(e),e){const n=se.findKey(this,e);if(n){const r=this[n];if(!t)return r;if(t===!0)return CS(r);if(se.isFunction(t))return t.call(this,r,n);if(se.isRegExp(t))return t.exec(r);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=Ya(e),e){const n=se.findKey(this,e);return!!(n&&this[n]!==void 0&&(!t||mu(this,this[n],n,t)))}return!1}delete(e,t){const n=this;let r=!1;function s(a){if(a=Ya(a),a){const o=se.findKey(n,a);o&&(!t||mu(n,n[o],o,t))&&(delete n[o],r=!0)}}return se.isArray(e)?e.forEach(s):s(e),r}clear(e){const t=Object.keys(this);let n=t.length,r=!1;for(;n--;){const s=t[n];(!e||mu(this,this[s],s,e,!0))&&(delete this[s],r=!0)}return r}normalize(e){const t=this,n={};return se.forEach(this,(r,s)=>{const a=se.findKey(n,s);if(a){t[a]=Jl(r),delete t[s];return}const o=e?LS(s):String(s).trim();o!==s&&delete t[s],t[o]=Jl(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return se.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&se.isArray(n)?n.join(", "):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static concat(e,...t){const n=new this(e);return t.forEach(r=>n.set(r)),n}static accessor(e){const n=(this[wp]=this[wp]={accessors:{}}).accessors,r=this.prototype;function s(a){const o=Ya(a);n[o]||(DS(r,a),n[o]=!0)}return se.isArray(e)?e.forEach(s):s(e),this}};ti.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);se.reduceDescriptors(ti.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(n){this[t]=n}}});se.freezeMethods(ti);function _u(i,e){const t=this||Zo,n=e||t,r=ti.from(n.headers);let s=n.data;return se.forEach(i,function(o){s=o.call(t,s,r.normalize(),e?e.status:void 0)}),r.normalize(),s}function $_(i){return!!(i&&i.__CANCEL__)}function Fa(i,e,t){nt.call(this,i??"canceled",nt.ERR_CANCELED,e,t),this.name="CanceledError"}se.inherits(Fa,nt,{__CANCEL__:!0});function K_(i,e,t){const n=t.config.validateStatus;!t.status||!n||n(t.status)?i(t):e(new nt("Request failed with status code "+t.status,[nt.ERR_BAD_REQUEST,nt.ERR_BAD_RESPONSE][Math.floor(t.status/100)-4],t.config,t.request,t))}function IS(i){const e=/^([-+\w]{1,25})(:?\/\/|:)/.exec(i);return e&&e[1]||""}function NS(i,e){i=i||10;const t=new Array(i),n=new Array(i);let r=0,s=0,a;return e=e!==void 0?e:1e3,function(l){const c=Date.now(),u=n[s];a||(a=c),t[r]=l,n[r]=c;let f=s,d=0;for(;f!==r;)d+=t[f++],f=f%i;if(r=(r+1)%i,r===s&&(s=(s+1)%i),c-a<e)return;const h=u&&c-u;return h?Math.round(d*1e3/h):void 0}}function US(i,e){let t=0,n=1e3/e,r,s;const a=(c,u=Date.now())=>{t=u,r=null,s&&(clearTimeout(s),s=null),i.apply(null,c)};return[(...c)=>{const u=Date.now(),f=u-t;f>=n?a(c,u):(r=c,s||(s=setTimeout(()=>{s=null,a(r)},n-f)))},()=>r&&a(r)]}const gc=(i,e,t=3)=>{let n=0;const r=NS(50,250);return US(s=>{const a=s.loaded,o=s.lengthComputable?s.total:void 0,l=a-n,c=r(l),u=a<=o;n=a;const f={loaded:a,total:o,progress:o?a/o:void 0,bytes:l,rate:c||void 0,estimated:c&&o&&u?(o-a)/c:void 0,event:s,lengthComputable:o!=null,[e?"download":"upload"]:!0};i(f)},t)},Tp=(i,e)=>{const t=i!=null;return[n=>e[0]({lengthComputable:t,total:i,loaded:n}),e[1]]},Ap=i=>(...e)=>se.asap(()=>i(...e)),OS=Nn.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,Nn.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(Nn.origin),Nn.navigator&&/(msie|trident)/i.test(Nn.navigator.userAgent)):()=>!0,FS=Nn.hasStandardBrowserEnv?{write(i,e,t,n,r,s){const a=[i+"="+encodeURIComponent(e)];se.isNumber(t)&&a.push("expires="+new Date(t).toGMTString()),se.isString(n)&&a.push("path="+n),se.isString(r)&&a.push("domain="+r),s===!0&&a.push("secure"),document.cookie=a.join("; ")},read(i){const e=document.cookie.match(new RegExp("(^|;\\s*)("+i+")=([^;]*)"));return e?decodeURIComponent(e[3]):null},remove(i){this.write(i,"",Date.now()-864e5)}}:{write(){},read(){return null},remove(){}};function BS(i){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function zS(i,e){return e?i.replace(/\/?\/$/,"")+"/"+e.replace(/^\/+/,""):i}function Z_(i,e,t){let n=!BS(e);return i&&n||t==!1?zS(i,e):e}const Rp=i=>i instanceof ti?{...i}:i;function Ns(i,e){e=e||{};const t={};function n(c,u,f,d){return se.isPlainObject(c)&&se.isPlainObject(u)?se.merge.call({caseless:d},c,u):se.isPlainObject(u)?se.merge({},u):se.isArray(u)?u.slice():u}function r(c,u,f,d){if(se.isUndefined(u)){if(!se.isUndefined(c))return n(void 0,c,f,d)}else return n(c,u,f,d)}function s(c,u){if(!se.isUndefined(u))return n(void 0,u)}function a(c,u){if(se.isUndefined(u)){if(!se.isUndefined(c))return n(void 0,c)}else return n(void 0,u)}function o(c,u,f){if(f in e)return n(c,u);if(f in i)return n(void 0,c)}const l={url:s,method:s,data:s,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,responseEncoding:a,validateStatus:o,headers:(c,u,f)=>r(Rp(c),Rp(u),f,!0)};return se.forEach(Object.keys(Object.assign({},i,e)),function(u){const f=l[u]||r,d=f(i[u],e[u],u);se.isUndefined(d)&&f!==o||(t[u]=d)}),t}const J_=i=>{const e=Ns({},i);let{data:t,withXSRFToken:n,xsrfHeaderName:r,xsrfCookieName:s,headers:a,auth:o}=e;e.headers=a=ti.from(a),e.url=X_(Z_(e.baseURL,e.url),i.params,i.paramsSerializer),o&&a.set("Authorization","Basic "+btoa((o.username||"")+":"+(o.password?unescape(encodeURIComponent(o.password)):"")));let l;if(se.isFormData(t)){if(Nn.hasStandardBrowserEnv||Nn.hasStandardBrowserWebWorkerEnv)a.setContentType(void 0);else if((l=a.getContentType())!==!1){const[c,...u]=l?l.split(";").map(f=>f.trim()).filter(Boolean):[];a.setContentType([c||"multipart/form-data",...u].join("; "))}}if(Nn.hasStandardBrowserEnv&&(n&&se.isFunction(n)&&(n=n(e)),n||n!==!1&&OS(e.url))){const c=r&&s&&FS.read(s);c&&a.set(r,c)}return e},kS=typeof XMLHttpRequest<"u",HS=kS&&function(i){return new Promise(function(t,n){const r=J_(i);let s=r.data;const a=ti.from(r.headers).normalize();let{responseType:o,onUploadProgress:l,onDownloadProgress:c}=r,u,f,d,h,_;function x(){h&&h(),_&&_(),r.cancelToken&&r.cancelToken.unsubscribe(u),r.signal&&r.signal.removeEventListener("abort",u)}let p=new XMLHttpRequest;p.open(r.method.toUpperCase(),r.url,!0),p.timeout=r.timeout;function m(){if(!p)return;const b=ti.from("getAllResponseHeaders"in p&&p.getAllResponseHeaders()),E={data:!o||o==="text"||o==="json"?p.responseText:p.response,status:p.status,statusText:p.statusText,headers:b,config:i,request:p};K_(function(g){t(g),x()},function(g){n(g),x()},E),p=null}"onloadend"in p?p.onloadend=m:p.onreadystatechange=function(){!p||p.readyState!==4||p.status===0&&!(p.responseURL&&p.responseURL.indexOf("file:")===0)||setTimeout(m)},p.onabort=function(){p&&(n(new nt("Request aborted",nt.ECONNABORTED,i,p)),p=null)},p.onerror=function(){n(new nt("Network Error",nt.ERR_NETWORK,i,p)),p=null},p.ontimeout=function(){let S=r.timeout?"timeout of "+r.timeout+"ms exceeded":"timeout exceeded";const E=r.transitional||q_;r.timeoutErrorMessage&&(S=r.timeoutErrorMessage),n(new nt(S,E.clarifyTimeoutError?nt.ETIMEDOUT:nt.ECONNABORTED,i,p)),p=null},s===void 0&&a.setContentType(null),"setRequestHeader"in p&&se.forEach(a.toJSON(),function(S,E){p.setRequestHeader(E,S)}),se.isUndefined(r.withCredentials)||(p.withCredentials=!!r.withCredentials),o&&o!=="json"&&(p.responseType=r.responseType),c&&([d,_]=gc(c,!0),p.addEventListener("progress",d)),l&&p.upload&&([f,h]=gc(l),p.upload.addEventListener("progress",f),p.upload.addEventListener("loadend",h)),(r.cancelToken||r.signal)&&(u=b=>{p&&(n(!b||b.type?new Fa(null,i,p):b),p.abort(),p=null)},r.cancelToken&&r.cancelToken.subscribe(u),r.signal&&(r.signal.aborted?u():r.signal.addEventListener("abort",u)));const v=IS(r.url);if(v&&Nn.protocols.indexOf(v)===-1){n(new nt("Unsupported protocol "+v+":",nt.ERR_BAD_REQUEST,i));return}p.send(s||null)})},GS=(i,e)=>{const{length:t}=i=i?i.filter(Boolean):[];if(e||t){let n=new AbortController,r;const s=function(c){if(!r){r=!0,o();const u=c instanceof Error?c:this.reason;n.abort(u instanceof nt?u:new Fa(u instanceof Error?u.message:u))}};let a=e&&setTimeout(()=>{a=null,s(new nt(`timeout ${e} of ms exceeded`,nt.ETIMEDOUT))},e);const o=()=>{i&&(a&&clearTimeout(a),a=null,i.forEach(c=>{c.unsubscribe?c.unsubscribe(s):c.removeEventListener("abort",s)}),i=null)};i.forEach(c=>c.addEventListener("abort",s));const{signal:l}=n;return l.unsubscribe=()=>se.asap(o),l}},VS=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let n=0,r;for(;n<t;)r=n+e,yield i.slice(n,r),n=r},WS=async function*(i,e){for await(const t of XS(i))yield*VS(t,e)},XS=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:n}=await e.read();if(t)break;yield n}}finally{await e.cancel()}},Cp=(i,e,t,n)=>{const r=WS(i,e);let s=0,a,o=l=>{a||(a=!0,n&&n(l))};return new ReadableStream({async pull(l){try{const{done:c,value:u}=await r.next();if(c){o(),l.close();return}let f=u.byteLength;if(t){let d=s+=f;t(d)}l.enqueue(new Uint8Array(u))}catch(c){throw o(c),c}},cancel(l){return o(l),r.return()}},{highWaterMark:2})},$c=typeof fetch=="function"&&typeof Request=="function"&&typeof Response=="function",Q_=$c&&typeof ReadableStream=="function",qS=$c&&(typeof TextEncoder=="function"?(i=>e=>i.encode(e))(new TextEncoder):async i=>new Uint8Array(await new Response(i).arrayBuffer())),j_=(i,...e)=>{try{return!!i(...e)}catch{return!1}},YS=Q_&&j_(()=>{let i=!1;const e=new Request(Nn.origin,{body:new ReadableStream,method:"POST",get duplex(){return i=!0,"half"}}).headers.has("Content-Type");return i&&!e}),Pp=64*1024,xf=Q_&&j_(()=>se.isReadableStream(new Response("").body)),xc={stream:xf&&(i=>i.body)};$c&&(i=>{["text","arrayBuffer","blob","formData","stream"].forEach(e=>{!xc[e]&&(xc[e]=se.isFunction(i[e])?t=>t[e]():(t,n)=>{throw new nt(`Response type '${e}' is not supported`,nt.ERR_NOT_SUPPORT,n)})})})(new Response);const $S=async i=>{if(i==null)return 0;if(se.isBlob(i))return i.size;if(se.isSpecCompliantForm(i))return(await new Request(Nn.origin,{method:"POST",body:i}).arrayBuffer()).byteLength;if(se.isArrayBufferView(i)||se.isArrayBuffer(i))return i.byteLength;if(se.isURLSearchParams(i)&&(i=i+""),se.isString(i))return(await qS(i)).byteLength},KS=async(i,e)=>{const t=se.toFiniteNumber(i.getContentLength());return t??$S(e)},ZS=$c&&(async i=>{let{url:e,method:t,data:n,signal:r,cancelToken:s,timeout:a,onDownloadProgress:o,onUploadProgress:l,responseType:c,headers:u,withCredentials:f="same-origin",fetchOptions:d}=J_(i);c=c?(c+"").toLowerCase():"text";let h=GS([r,s&&s.toAbortSignal()],a),_;const x=h&&h.unsubscribe&&(()=>{h.unsubscribe()});let p;try{if(l&&YS&&t!=="get"&&t!=="head"&&(p=await KS(u,n))!==0){let E=new Request(e,{method:"POST",body:n,duplex:"half"}),w;if(se.isFormData(n)&&(w=E.headers.get("content-type"))&&u.setContentType(w),E.body){const[g,y]=Tp(p,gc(Ap(l)));n=Cp(E.body,Pp,g,y)}}se.isString(f)||(f=f?"include":"omit");const m="credentials"in Request.prototype;_=new Request(e,{...d,signal:h,method:t.toUpperCase(),headers:u.normalize().toJSON(),body:n,duplex:"half",credentials:m?f:void 0});let v=await fetch(_);const b=xf&&(c==="stream"||c==="response");if(xf&&(o||b&&x)){const E={};["status","statusText","headers"].forEach(P=>{E[P]=v[P]});const w=se.toFiniteNumber(v.headers.get("content-length")),[g,y]=o&&Tp(w,gc(Ap(o),!0))||[];v=new Response(Cp(v.body,Pp,g,()=>{y&&y(),x&&x()}),E)}c=c||"text";let S=await xc[se.findKey(xc,c)||"text"](v,i);return!b&&x&&x(),await new Promise((E,w)=>{K_(E,w,{data:S,headers:ti.from(v.headers),status:v.status,statusText:v.statusText,config:i,request:_})})}catch(m){throw x&&x(),m&&m.name==="TypeError"&&/fetch/i.test(m.message)?Object.assign(new nt("Network Error",nt.ERR_NETWORK,i,_),{cause:m.cause||m}):nt.from(m,m&&m.code,i,_)}}),vf={http:fS,xhr:HS,fetch:ZS};se.forEach(vf,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{value:e})}catch{}Object.defineProperty(i,"adapterName",{value:e})}});const Lp=i=>`- ${i}`,JS=i=>se.isFunction(i)||i===null||i===!1,eg={getAdapter:i=>{i=se.isArray(i)?i:[i];const{length:e}=i;let t,n;const r={};for(let s=0;s<e;s++){t=i[s];let a;if(n=t,!JS(t)&&(n=vf[(a=String(t)).toLowerCase()],n===void 0))throw new nt(`Unknown adapter '${a}'`);if(n)break;r[a||"#"+s]=n}if(!n){const s=Object.entries(r).map(([o,l])=>`adapter ${o} `+(l===!1?"is not supported by the environment":"is not available in the build"));let a=e?s.length>1?`since :
`+s.map(Lp).join(`
`):" "+Lp(s[0]):"as no adapter specified";throw new nt("There is no suitable adapter to dispatch the request "+a,"ERR_NOT_SUPPORT")}return n},adapters:vf};function gu(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Fa(null,i)}function Dp(i){return gu(i),i.headers=ti.from(i.headers),i.data=_u.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),eg.getAdapter(i.adapter||Zo.adapter)(i).then(function(n){return gu(i),n.data=_u.call(i,i.transformResponse,n),n.headers=ti.from(n.headers),n},function(n){return $_(n)||(gu(i),n&&n.response&&(n.response.data=_u.call(i,i.transformResponse,n.response),n.response.headers=ti.from(n.response.headers))),Promise.reject(n)})}const tg="1.8.1",Kc={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{Kc[i]=function(n){return typeof n===i||"a"+(e<1?"n ":" ")+i}});const Ip={};Kc.transitional=function(e,t,n){function r(s,a){return"[Axios v"+tg+"] Transitional option '"+s+"'"+a+(n?". "+n:"")}return(s,a,o)=>{if(e===!1)throw new nt(r(a," has been removed"+(t?" in "+t:"")),nt.ERR_DEPRECATED);return t&&!Ip[a]&&(Ip[a]=!0,console.warn(r(a," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(s,a,o):!0}};Kc.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};function QS(i,e,t){if(typeof i!="object")throw new nt("options must be an object",nt.ERR_BAD_OPTION_VALUE);const n=Object.keys(i);let r=n.length;for(;r-- >0;){const s=n[r],a=e[s];if(a){const o=i[s],l=o===void 0||a(o,s,i);if(l!==!0)throw new nt("option "+s+" must be "+l,nt.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new nt("Unknown option "+s,nt.ERR_BAD_OPTION)}}const Ql={assertOptions:QS,validators:Kc},Gi=Ql.validators;let Ms=class{constructor(e){this.defaults=e,this.interceptors={request:new bp,response:new bp}}async request(e,t){try{return await this._request(e,t)}catch(n){if(n instanceof Error){let r={};Error.captureStackTrace?Error.captureStackTrace(r):r=new Error;const s=r.stack?r.stack.replace(/^.+\n/,""):"";try{n.stack?s&&!String(n.stack).endsWith(s.replace(/^.+\n.+\n/,""))&&(n.stack+=`
`+s):n.stack=s}catch{}}throw n}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Ns(this.defaults,t);const{transitional:n,paramsSerializer:r,headers:s}=t;n!==void 0&&Ql.assertOptions(n,{silentJSONParsing:Gi.transitional(Gi.boolean),forcedJSONParsing:Gi.transitional(Gi.boolean),clarifyTimeoutError:Gi.transitional(Gi.boolean)},!1),r!=null&&(se.isFunction(r)?t.paramsSerializer={serialize:r}:Ql.assertOptions(r,{encode:Gi.function,serialize:Gi.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),Ql.assertOptions(t,{baseUrl:Gi.spelling("baseURL"),withXsrfToken:Gi.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let a=s&&se.merge(s.common,s[t.method]);s&&se.forEach(["delete","get","head","post","put","patch","common"],_=>{delete s[_]}),t.headers=ti.concat(a,s);const o=[];let l=!0;this.interceptors.request.forEach(function(x){typeof x.runWhen=="function"&&x.runWhen(t)===!1||(l=l&&x.synchronous,o.unshift(x.fulfilled,x.rejected))});const c=[];this.interceptors.response.forEach(function(x){c.push(x.fulfilled,x.rejected)});let u,f=0,d;if(!l){const _=[Dp.bind(this),void 0];for(_.unshift.apply(_,o),_.push.apply(_,c),d=_.length,u=Promise.resolve(t);f<d;)u=u.then(_[f++],_[f++]);return u}d=o.length;let h=t;for(f=0;f<d;){const _=o[f++],x=o[f++];try{h=_(h)}catch(p){x.call(this,p);break}}try{u=Dp.call(this,h)}catch(_){return Promise.reject(_)}for(f=0,d=c.length;f<d;)u=u.then(c[f++],c[f++]);return u}getUri(e){e=Ns(this.defaults,e);const t=Z_(e.baseURL,e.url,e.allowAbsoluteUrls);return X_(t,e.params,e.paramsSerializer)}};se.forEach(["delete","get","head","options"],function(e){Ms.prototype[e]=function(t,n){return this.request(Ns(n||{},{method:e,url:t,data:(n||{}).data}))}});se.forEach(["post","put","patch"],function(e){function t(n){return function(s,a,o){return this.request(Ns(o||{},{method:e,headers:n?{"Content-Type":"multipart/form-data"}:{},url:s,data:a}))}}Ms.prototype[e]=t(),Ms.prototype[e+"Form"]=t(!0)});let jS=class ng{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(s){t=s});const n=this;this.promise.then(r=>{if(!n._listeners)return;let s=n._listeners.length;for(;s-- >0;)n._listeners[s](r);n._listeners=null}),this.promise.then=r=>{let s;const a=new Promise(o=>{n.subscribe(o),s=o}).then(r);return a.cancel=function(){n.unsubscribe(s)},a},e(function(s,a,o){n.reason||(n.reason=new Fa(s,a,o),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=n=>{e.abort(n)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new ng(function(r){e=r}),cancel:e}}};function eM(i){return function(t){return i.apply(null,t)}}function tM(i){return se.isObject(i)&&i.isAxiosError===!0}const Sf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511};Object.entries(Sf).forEach(([i,e])=>{Sf[e]=i});function ig(i){const e=new Ms(i),t=N_(Ms.prototype.request,e);return se.extend(t,Ms.prototype,e,{allOwnKeys:!0}),se.extend(t,e,null,{allOwnKeys:!0}),t.create=function(r){return ig(Ns(i,r))},t}const nn=ig(Zo);nn.Axios=Ms;nn.CanceledError=Fa;nn.CancelToken=jS;nn.isCancel=$_;nn.VERSION=tg;nn.toFormData=Yc;nn.AxiosError=nt;nn.Cancel=nn.CanceledError;nn.all=function(e){return Promise.all(e)};nn.spread=eM;nn.isAxiosError=tM;nn.mergeConfig=Ns;nn.AxiosHeaders=ti;nn.formToJSON=i=>Y_(se.isHTMLForm(i)?new FormData(i):i);nn.getAdapter=eg.getAdapter;nn.HttpStatusCode=Sf;nn.default=nn;const{Axios:TP,AxiosError:AP,CanceledError:RP,isCancel:CP,CancelToken:PP,VERSION:LP,all:DP,Cancel:IP,isAxiosError:NP,spread:UP,toFormData:OP,AxiosHeaders:FP,HttpStatusCode:BP,formToJSON:zP,getAdapter:kP,mergeConfig:HP}=nn;window.axios=nn;window.axios.defaults.headers.common["X-Requested-With"]="XMLHttpRequest";var Mf=!1,yf=!1,ys=[],Ef=-1;function nM(i){iM(i)}function iM(i){ys.includes(i)||ys.push(i),sM()}function rM(i){let e=ys.indexOf(i);e!==-1&&e>Ef&&ys.splice(e,1)}function sM(){!yf&&!Mf&&(Mf=!0,queueMicrotask(aM))}function aM(){Mf=!1,yf=!0;for(let i=0;i<ys.length;i++)ys[i](),Ef=i;ys.length=0,Ef=-1,yf=!1}var Ba,Gs,za,rg,bf=!0;function oM(i){bf=!1,i(),bf=!0}function lM(i){Ba=i.reactive,za=i.release,Gs=e=>i.effect(e,{scheduler:t=>{bf?nM(t):t()}}),rg=i.raw}function Np(i){Gs=i}function cM(i){let e=()=>{};return[n=>{let r=Gs(n);return i._x_effects||(i._x_effects=new Set,i._x_runEffects=()=>{i._x_effects.forEach(s=>s())}),i._x_effects.add(r),e=()=>{r!==void 0&&(i._x_effects.delete(r),za(r))},r},()=>{e()}]}function sg(i,e){let t=!0,n,r=Gs(()=>{let s=i();JSON.stringify(s),t?n=s:queueMicrotask(()=>{e(s,n),n=s}),t=!1});return()=>za(r)}var ag=[],og=[],lg=[];function uM(i){lg.push(i)}function eh(i,e){typeof e=="function"?(i._x_cleanups||(i._x_cleanups=[]),i._x_cleanups.push(e)):(e=i,og.push(e))}function cg(i){ag.push(i)}function ug(i,e,t){i._x_attributeCleanups||(i._x_attributeCleanups={}),i._x_attributeCleanups[e]||(i._x_attributeCleanups[e]=[]),i._x_attributeCleanups[e].push(t)}function fg(i,e){i._x_attributeCleanups&&Object.entries(i._x_attributeCleanups).forEach(([t,n])=>{(e===void 0||e.includes(t))&&(n.forEach(r=>r()),delete i._x_attributeCleanups[t])})}function fM(i){var e,t;for((e=i._x_effects)==null||e.forEach(rM);(t=i._x_cleanups)!=null&&t.length;)i._x_cleanups.pop()()}var th=new MutationObserver(sh),nh=!1;function ih(){th.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0}),nh=!0}function dg(){dM(),th.disconnect(),nh=!1}var $a=[];function dM(){let i=th.takeRecords();$a.push(()=>i.length>0&&sh(i));let e=$a.length;queueMicrotask(()=>{if($a.length===e)for(;$a.length>0;)$a.shift()()})}function Yt(i){if(!nh)return i();dg();let e=i();return ih(),e}var rh=!1,vc=[];function hM(){rh=!0}function pM(){rh=!1,sh(vc),vc=[]}function sh(i){if(rh){vc=vc.concat(i);return}let e=[],t=new Set,n=new Map,r=new Map;for(let s=0;s<i.length;s++)if(!i[s].target._x_ignoreMutationObserver&&(i[s].type==="childList"&&(i[s].removedNodes.forEach(a=>{a.nodeType===1&&a._x_marker&&t.add(a)}),i[s].addedNodes.forEach(a=>{if(a.nodeType===1){if(t.has(a)){t.delete(a);return}a._x_marker||e.push(a)}})),i[s].type==="attributes")){let a=i[s].target,o=i[s].attributeName,l=i[s].oldValue,c=()=>{n.has(a)||n.set(a,[]),n.get(a).push({name:o,value:a.getAttribute(o)})},u=()=>{r.has(a)||r.set(a,[]),r.get(a).push(o)};a.hasAttribute(o)&&l===null?c():a.hasAttribute(o)?(u(),c()):u()}r.forEach((s,a)=>{fg(a,s)}),n.forEach((s,a)=>{ag.forEach(o=>o(a,s))});for(let s of t)e.some(a=>a.contains(s))||og.forEach(a=>a(s));for(let s of e)s.isConnected&&lg.forEach(a=>a(s));e=null,t=null,n=null,r=null}function hg(i){return Qo(Ea(i))}function Jo(i,e,t){return i._x_dataStack=[e,...Ea(t||i)],()=>{i._x_dataStack=i._x_dataStack.filter(n=>n!==e)}}function Ea(i){return i._x_dataStack?i._x_dataStack:typeof ShadowRoot=="function"&&i instanceof ShadowRoot?Ea(i.host):i.parentNode?Ea(i.parentNode):[]}function Qo(i){return new Proxy({objects:i},mM)}var mM={ownKeys({objects:i}){return Array.from(new Set(i.flatMap(e=>Object.keys(e))))},has({objects:i},e){return e==Symbol.unscopables?!1:i.some(t=>Object.prototype.hasOwnProperty.call(t,e)||Reflect.has(t,e))},get({objects:i},e,t){return e=="toJSON"?_M:Reflect.get(i.find(n=>Reflect.has(n,e))||{},e,t)},set({objects:i},e,t,n){const r=i.find(a=>Object.prototype.hasOwnProperty.call(a,e))||i[i.length-1],s=Object.getOwnPropertyDescriptor(r,e);return s!=null&&s.set&&(s!=null&&s.get)?s.set.call(n,t)||!0:Reflect.set(r,e,t)}};function _M(){return Reflect.ownKeys(this).reduce((e,t)=>(e[t]=Reflect.get(this,t),e),{})}function pg(i){let e=n=>typeof n=="object"&&!Array.isArray(n)&&n!==null,t=(n,r="")=>{Object.entries(Object.getOwnPropertyDescriptors(n)).forEach(([s,{value:a,enumerable:o}])=>{if(o===!1||a===void 0||typeof a=="object"&&a!==null&&a.__v_skip)return;let l=r===""?s:`${r}.${s}`;typeof a=="object"&&a!==null&&a._x_interceptor?n[s]=a.initialize(i,l,s):e(a)&&a!==n&&!(a instanceof Element)&&t(a,l)})};return t(i)}function mg(i,e=()=>{}){let t={initialValue:void 0,_x_interceptor:!0,initialize(n,r,s){return i(this.initialValue,()=>gM(n,r),a=>wf(n,r,a),r,s)}};return e(t),n=>{if(typeof n=="object"&&n!==null&&n._x_interceptor){let r=t.initialize.bind(t);t.initialize=(s,a,o)=>{let l=n.initialize(s,a,o);return t.initialValue=l,r(s,a,o)}}else t.initialValue=n;return t}}function gM(i,e){return e.split(".").reduce((t,n)=>t[n],i)}function wf(i,e,t){if(typeof e=="string"&&(e=e.split(".")),e.length===1)i[e[0]]=t;else{if(e.length===0)throw error;return i[e[0]]||(i[e[0]]={}),wf(i[e[0]],e.slice(1),t)}}var _g={};function Hi(i,e){_g[i]=e}function Tf(i,e){let t=xM(e);return Object.entries(_g).forEach(([n,r])=>{Object.defineProperty(i,`$${n}`,{get(){return r(e,t)},enumerable:!1})}),i}function xM(i){let[e,t]=yg(i),n={interceptor:mg,...e};return eh(i,t),n}function vM(i,e,t,...n){try{return t(...n)}catch(r){Lo(r,i,e)}}function Lo(i,e,t=void 0){i=Object.assign(i??{message:"No error message given."},{el:e,expression:t}),console.warn(`Alpine Expression Error: ${i.message}

${t?'Expression: "'+t+`"

`:""}`,e),setTimeout(()=>{throw i},0)}var jl=!0;function gg(i){let e=jl;jl=!1;let t=i();return jl=e,t}function Es(i,e,t={}){let n;return Kn(i,e)(r=>n=r,t),n}function Kn(...i){return xg(...i)}var xg=vg;function SM(i){xg=i}function vg(i,e){let t={};Tf(t,i);let n=[t,...Ea(i)],r=typeof e=="function"?MM(n,e):EM(n,e,i);return vM.bind(null,i,e,r)}function MM(i,e){return(t=()=>{},{scope:n={},params:r=[]}={})=>{let s=e.apply(Qo([n,...i]),r);Sc(t,s)}}var xu={};function yM(i,e){if(xu[i])return xu[i];let t=Object.getPrototypeOf(async function(){}).constructor,n=/^[\n\s]*if.*\(.*\)/.test(i.trim())||/^(let|const)\s/.test(i.trim())?`(async()=>{ ${i} })()`:i,s=(()=>{try{let a=new t(["__self","scope"],`with (scope) { __self.result = ${n} }; __self.finished = true; return __self.result;`);return Object.defineProperty(a,"name",{value:`[Alpine] ${i}`}),a}catch(a){return Lo(a,e,i),Promise.resolve()}})();return xu[i]=s,s}function EM(i,e,t){let n=yM(e,t);return(r=()=>{},{scope:s={},params:a=[]}={})=>{n.result=void 0,n.finished=!1;let o=Qo([s,...i]);if(typeof n=="function"){let l=n(n,o).catch(c=>Lo(c,t,e));n.finished?(Sc(r,n.result,o,a,t),n.result=void 0):l.then(c=>{Sc(r,c,o,a,t)}).catch(c=>Lo(c,t,e)).finally(()=>n.result=void 0)}}}function Sc(i,e,t,n,r){if(jl&&typeof e=="function"){let s=e.apply(t,n);s instanceof Promise?s.then(a=>Sc(i,a,t,n)).catch(a=>Lo(a,r,e)):i(s)}else typeof e=="object"&&e instanceof Promise?e.then(s=>i(s)):i(e)}var ah="x-";function ka(i=""){return ah+i}function bM(i){ah=i}var Mc={};function ln(i,e){return Mc[i]=e,{before(t){if(!Mc[t]){console.warn(String.raw`Cannot find directive \`${t}\`. \`${i}\` will use the default order of execution`);return}const n=xs.indexOf(t);xs.splice(n>=0?n:xs.indexOf("DEFAULT"),0,i)}}}function wM(i){return Object.keys(Mc).includes(i)}function oh(i,e,t){if(e=Array.from(e),i._x_virtualDirectives){let s=Object.entries(i._x_virtualDirectives).map(([o,l])=>({name:o,value:l})),a=Sg(s);s=s.map(o=>a.find(l=>l.name===o.name)?{name:`x-bind:${o.name}`,value:`"${o.value}"`}:o),e=e.concat(s)}let n={};return e.map(wg((s,a)=>n[s]=a)).filter(Ag).map(RM(n,t)).sort(CM).map(s=>AM(i,s))}function Sg(i){return Array.from(i).map(wg()).filter(e=>!Ag(e))}var Af=!1,so=new Map,Mg=Symbol();function TM(i){Af=!0;let e=Symbol();Mg=e,so.set(e,[]);let t=()=>{for(;so.get(e).length;)so.get(e).shift()();so.delete(e)},n=()=>{Af=!1,t()};i(t),n()}function yg(i){let e=[],t=o=>e.push(o),[n,r]=cM(i);return e.push(r),[{Alpine:jo,effect:n,cleanup:t,evaluateLater:Kn.bind(Kn,i),evaluate:Es.bind(Es,i)},()=>e.forEach(o=>o())]}function AM(i,e){let t=()=>{},n=Mc[e.type]||t,[r,s]=yg(i);ug(i,e.original,s);let a=()=>{i._x_ignore||i._x_ignoreSelf||(n.inline&&n.inline(i,e,r),n=n.bind(n,i,e,r),Af?so.get(Mg).push(n):n())};return a.runCleanups=s,a}var Eg=(i,e)=>({name:t,value:n})=>(t.startsWith(i)&&(t=t.replace(i,e)),{name:t,value:n}),bg=i=>i;function wg(i=()=>{}){return({name:e,value:t})=>{let{name:n,value:r}=Tg.reduce((s,a)=>a(s),{name:e,value:t});return n!==e&&i(n,e),{name:n,value:r}}}var Tg=[];function lh(i){Tg.push(i)}function Ag({name:i}){return Rg().test(i)}var Rg=()=>new RegExp(`^${ah}([^:^.]+)\\b`);function RM(i,e){return({name:t,value:n})=>{let r=t.match(Rg()),s=t.match(/:([a-zA-Z0-9\-_:]+)/),a=t.match(/\.[^.\]]+(?=[^\]]*$)/g)||[],o=e||i[t]||t;return{type:r?r[1]:null,value:s?s[1]:null,modifiers:a.map(l=>l.replace(".","")),expression:n,original:o}}}var Rf="DEFAULT",xs=["ignore","ref","data","id","anchor","bind","init","for","model","modelable","transition","show","if",Rf,"teleport"];function CM(i,e){let t=xs.indexOf(i.type)===-1?Rf:i.type,n=xs.indexOf(e.type)===-1?Rf:e.type;return xs.indexOf(t)-xs.indexOf(n)}function _o(i,e,t={}){i.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}function Us(i,e){if(typeof ShadowRoot=="function"&&i instanceof ShadowRoot){Array.from(i.children).forEach(r=>Us(r,e));return}let t=!1;if(e(i,()=>t=!0),t)return;let n=i.firstElementChild;for(;n;)Us(n,e),n=n.nextElementSibling}function Ai(i,...e){console.warn(`Alpine Warning: ${i}`,...e)}var Up=!1;function PM(){Up&&Ai("Alpine has already been initialized on this page. Calling Alpine.start() more than once can cause problems."),Up=!0,document.body||Ai("Unable to initialize. Trying to load Alpine before `<body>` is available. Did you forget to add `defer` in Alpine's `<script>` tag?"),_o(document,"alpine:init"),_o(document,"alpine:initializing"),ih(),uM(e=>Mr(e,Us)),eh(e=>Ga(e)),cg((e,t)=>{oh(e,t).forEach(n=>n())});let i=e=>!Zc(e.parentElement,!0);Array.from(document.querySelectorAll(Lg().join(","))).filter(i).forEach(e=>{Mr(e)}),_o(document,"alpine:initialized"),setTimeout(()=>{NM()})}var ch=[],Cg=[];function Pg(){return ch.map(i=>i())}function Lg(){return ch.concat(Cg).map(i=>i())}function Dg(i){ch.push(i)}function Ig(i){Cg.push(i)}function Zc(i,e=!1){return Ha(i,t=>{if((e?Lg():Pg()).some(r=>t.matches(r)))return!0})}function Ha(i,e){if(i){if(e(i))return i;if(i._x_teleportBack&&(i=i._x_teleportBack),!!i.parentElement)return Ha(i.parentElement,e)}}function LM(i){return Pg().some(e=>i.matches(e))}var Ng=[];function DM(i){Ng.push(i)}var IM=1;function Mr(i,e=Us,t=()=>{}){Ha(i,n=>n._x_ignore)||TM(()=>{e(i,(n,r)=>{n._x_marker||(t(n,r),Ng.forEach(s=>s(n,r)),oh(n,n.attributes).forEach(s=>s()),n._x_ignore||(n._x_marker=IM++),n._x_ignore&&r())})})}function Ga(i,e=Us){e(i,t=>{fM(t),fg(t),delete t._x_marker})}function NM(){[["ui","dialog",["[x-dialog], [x-popover]"]],["anchor","anchor",["[x-anchor]"]],["sort","sort",["[x-sort]"]]].forEach(([e,t,n])=>{wM(t)||n.some(r=>{if(document.querySelector(r))return Ai(`found "${r}", but missing ${e} plugin`),!0})})}var Cf=[],uh=!1;function fh(i=()=>{}){return queueMicrotask(()=>{uh||setTimeout(()=>{Pf()})}),new Promise(e=>{Cf.push(()=>{i(),e()})})}function Pf(){for(uh=!1;Cf.length;)Cf.shift()()}function UM(){uh=!0}function dh(i,e){return Array.isArray(e)?Op(i,e.join(" ")):typeof e=="object"&&e!==null?OM(i,e):typeof e=="function"?dh(i,e()):Op(i,e)}function Op(i,e){let t=r=>r.split(" ").filter(s=>!i.classList.contains(s)).filter(Boolean),n=r=>(i.classList.add(...r),()=>{i.classList.remove(...r)});return e=e===!0?e="":e||"",n(t(e))}function OM(i,e){let t=o=>o.split(" ").filter(Boolean),n=Object.entries(e).flatMap(([o,l])=>l?t(o):!1).filter(Boolean),r=Object.entries(e).flatMap(([o,l])=>l?!1:t(o)).filter(Boolean),s=[],a=[];return r.forEach(o=>{i.classList.contains(o)&&(i.classList.remove(o),a.push(o))}),n.forEach(o=>{i.classList.contains(o)||(i.classList.add(o),s.push(o))}),()=>{a.forEach(o=>i.classList.add(o)),s.forEach(o=>i.classList.remove(o))}}function Jc(i,e){return typeof e=="object"&&e!==null?FM(i,e):BM(i,e)}function FM(i,e){let t={};return Object.entries(e).forEach(([n,r])=>{t[n]=i.style[n],n.startsWith("--")||(n=zM(n)),i.style.setProperty(n,r)}),setTimeout(()=>{i.style.length===0&&i.removeAttribute("style")}),()=>{Jc(i,t)}}function BM(i,e){let t=i.getAttribute("style",e);return i.setAttribute("style",e),()=>{i.setAttribute("style",t||"")}}function zM(i){return i.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}function Lf(i,e=()=>{}){let t=!1;return function(){t?e.apply(this,arguments):(t=!0,i.apply(this,arguments))}}ln("transition",(i,{value:e,modifiers:t,expression:n},{evaluate:r})=>{typeof n=="function"&&(n=r(n)),n!==!1&&(!n||typeof n=="boolean"?HM(i,t,e):kM(i,n,e))});function kM(i,e,t){Ug(i,dh,""),{enter:r=>{i._x_transition.enter.during=r},"enter-start":r=>{i._x_transition.enter.start=r},"enter-end":r=>{i._x_transition.enter.end=r},leave:r=>{i._x_transition.leave.during=r},"leave-start":r=>{i._x_transition.leave.start=r},"leave-end":r=>{i._x_transition.leave.end=r}}[t](e)}function HM(i,e,t){Ug(i,Jc);let n=!e.includes("in")&&!e.includes("out")&&!t,r=n||e.includes("in")||["enter"].includes(t),s=n||e.includes("out")||["leave"].includes(t);e.includes("in")&&!n&&(e=e.filter((m,v)=>v<e.indexOf("out"))),e.includes("out")&&!n&&(e=e.filter((m,v)=>v>e.indexOf("out")));let a=!e.includes("opacity")&&!e.includes("scale"),o=a||e.includes("opacity"),l=a||e.includes("scale"),c=o?0:1,u=l?Ka(e,"scale",95)/100:1,f=Ka(e,"delay",0)/1e3,d=Ka(e,"origin","center"),h="opacity, transform",_=Ka(e,"duration",150)/1e3,x=Ka(e,"duration",75)/1e3,p="cubic-bezier(0.4, 0.0, 0.2, 1)";r&&(i._x_transition.enter.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${_}s`,transitionTimingFunction:p},i._x_transition.enter.start={opacity:c,transform:`scale(${u})`},i._x_transition.enter.end={opacity:1,transform:"scale(1)"}),s&&(i._x_transition.leave.during={transformOrigin:d,transitionDelay:`${f}s`,transitionProperty:h,transitionDuration:`${x}s`,transitionTimingFunction:p},i._x_transition.leave.start={opacity:1,transform:"scale(1)"},i._x_transition.leave.end={opacity:c,transform:`scale(${u})`})}function Ug(i,e,t={}){i._x_transition||(i._x_transition={enter:{during:t,start:t,end:t},leave:{during:t,start:t,end:t},in(n=()=>{},r=()=>{}){Df(i,e,{during:this.enter.during,start:this.enter.start,end:this.enter.end},n,r)},out(n=()=>{},r=()=>{}){Df(i,e,{during:this.leave.during,start:this.leave.start,end:this.leave.end},n,r)}})}window.Element.prototype._x_toggleAndCascadeWithTransitions=function(i,e,t,n){const r=document.visibilityState==="visible"?requestAnimationFrame:setTimeout;let s=()=>r(t);if(e){i._x_transition&&(i._x_transition.enter||i._x_transition.leave)?i._x_transition.enter&&(Object.entries(i._x_transition.enter.during).length||Object.entries(i._x_transition.enter.start).length||Object.entries(i._x_transition.enter.end).length)?i._x_transition.in(t):s():i._x_transition?i._x_transition.in(t):s();return}i._x_hidePromise=i._x_transition?new Promise((a,o)=>{i._x_transition.out(()=>{},()=>a(n)),i._x_transitioning&&i._x_transitioning.beforeCancel(()=>o({isFromCancelledTransition:!0}))}):Promise.resolve(n),queueMicrotask(()=>{let a=Og(i);a?(a._x_hideChildren||(a._x_hideChildren=[]),a._x_hideChildren.push(i)):r(()=>{let o=l=>{let c=Promise.all([l._x_hidePromise,...(l._x_hideChildren||[]).map(o)]).then(([u])=>u==null?void 0:u());return delete l._x_hidePromise,delete l._x_hideChildren,c};o(i).catch(l=>{if(!l.isFromCancelledTransition)throw l})})})};function Og(i){let e=i.parentNode;if(e)return e._x_hidePromise?e:Og(e)}function Df(i,e,{during:t,start:n,end:r}={},s=()=>{},a=()=>{}){if(i._x_transitioning&&i._x_transitioning.cancel(),Object.keys(t).length===0&&Object.keys(n).length===0&&Object.keys(r).length===0){s(),a();return}let o,l,c;GM(i,{start(){o=e(i,n)},during(){l=e(i,t)},before:s,end(){o(),c=e(i,r)},after:a,cleanup(){l(),c()}})}function GM(i,e){let t,n,r,s=Lf(()=>{Yt(()=>{t=!0,n||e.before(),r||(e.end(),Pf()),e.after(),i.isConnected&&e.cleanup(),delete i._x_transitioning})});i._x_transitioning={beforeCancels:[],beforeCancel(a){this.beforeCancels.push(a)},cancel:Lf(function(){for(;this.beforeCancels.length;)this.beforeCancels.shift()();s()}),finish:s},Yt(()=>{e.start(),e.during()}),UM(),requestAnimationFrame(()=>{if(t)return;let a=Number(getComputedStyle(i).transitionDuration.replace(/,.*/,"").replace("s",""))*1e3,o=Number(getComputedStyle(i).transitionDelay.replace(/,.*/,"").replace("s",""))*1e3;a===0&&(a=Number(getComputedStyle(i).animationDuration.replace("s",""))*1e3),Yt(()=>{e.before()}),n=!0,requestAnimationFrame(()=>{t||(Yt(()=>{e.end()}),Pf(),setTimeout(i._x_transitioning.finish,a+o),r=!0)})})}function Ka(i,e,t){if(i.indexOf(e)===-1)return t;const n=i[i.indexOf(e)+1];if(!n||e==="scale"&&isNaN(n))return t;if(e==="duration"||e==="delay"){let r=n.match(/([0-9]+)ms/);if(r)return r[1]}return e==="origin"&&["top","right","left","center","bottom"].includes(i[i.indexOf(e)+2])?[n,i[i.indexOf(e)+2]].join(" "):n}var Yr=!1;function ts(i,e=()=>{}){return(...t)=>Yr?e(...t):i(...t)}function VM(i){return(...e)=>Yr&&i(...e)}var Fg=[];function Qc(i){Fg.push(i)}function WM(i,e){Fg.forEach(t=>t(i,e)),Yr=!0,Bg(()=>{Mr(e,(t,n)=>{n(t,()=>{})})}),Yr=!1}var If=!1;function XM(i,e){e._x_dataStack||(e._x_dataStack=i._x_dataStack),Yr=!0,If=!0,Bg(()=>{qM(e)}),Yr=!1,If=!1}function qM(i){let e=!1;Mr(i,(n,r)=>{Us(n,(s,a)=>{if(e&&LM(s))return a();e=!0,r(s,a)})})}function Bg(i){let e=Gs;Np((t,n)=>{let r=e(t);return za(r),()=>{}}),i(),Np(e)}function zg(i,e,t,n=[]){switch(i._x_bindings||(i._x_bindings=Ba({})),i._x_bindings[e]=t,e=n.includes("camel")?ey(e):e,e){case"value":YM(i,t);break;case"style":KM(i,t);break;case"class":$M(i,t);break;case"selected":case"checked":ZM(i,e,t);break;default:kg(i,e,t);break}}function YM(i,e){if(Vg(i))i.attributes.value===void 0&&(i.value=e),window.fromModel&&(typeof e=="boolean"?i.checked=ec(i.value)===e:i.checked=Fp(i.value,e));else if(hh(i))Number.isInteger(e)?i.value=e:!Array.isArray(e)&&typeof e!="boolean"&&![null,void 0].includes(e)?i.value=String(e):Array.isArray(e)?i.checked=e.some(t=>Fp(t,i.value)):i.checked=!!e;else if(i.tagName==="SELECT")jM(i,e);else{if(i.value===e)return;i.value=e===void 0?"":e}}function $M(i,e){i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedClasses=dh(i,e)}function KM(i,e){i._x_undoAddedStyles&&i._x_undoAddedStyles(),i._x_undoAddedStyles=Jc(i,e)}function ZM(i,e,t){kg(i,e,t),QM(i,e,t)}function kg(i,e,t){[null,void 0,!1].includes(t)&&ny(e)?i.removeAttribute(e):(Hg(e)&&(t=e),JM(i,e,t))}function JM(i,e,t){i.getAttribute(e)!=t&&i.setAttribute(e,t)}function QM(i,e,t){i[e]!==t&&(i[e]=t)}function jM(i,e){const t=[].concat(e).map(n=>n+"");Array.from(i.options).forEach(n=>{n.selected=t.includes(n.value)})}function ey(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function Fp(i,e){return i==e}function ec(i){return[1,"1","true","on","yes",!0].includes(i)?!0:[0,"0","false","off","no",!1].includes(i)?!1:i?!!i:null}var ty=new Set(["allowfullscreen","async","autofocus","autoplay","checked","controls","default","defer","disabled","formnovalidate","inert","ismap","itemscope","loop","multiple","muted","nomodule","novalidate","open","playsinline","readonly","required","reversed","selected","shadowrootclonable","shadowrootdelegatesfocus","shadowrootserializable"]);function Hg(i){return ty.has(i)}function ny(i){return!["aria-pressed","aria-checked","aria-expanded","aria-selected"].includes(i)}function iy(i,e,t){return i._x_bindings&&i._x_bindings[e]!==void 0?i._x_bindings[e]:Gg(i,e,t)}function ry(i,e,t,n=!0){if(i._x_bindings&&i._x_bindings[e]!==void 0)return i._x_bindings[e];if(i._x_inlineBindings&&i._x_inlineBindings[e]!==void 0){let r=i._x_inlineBindings[e];return r.extract=n,gg(()=>Es(i,r.expression))}return Gg(i,e,t)}function Gg(i,e,t){let n=i.getAttribute(e);return n===null?typeof t=="function"?t():t:n===""?!0:Hg(e)?!![e,"true"].includes(n):n}function hh(i){return i.type==="checkbox"||i.localName==="ui-checkbox"||i.localName==="ui-switch"}function Vg(i){return i.type==="radio"||i.localName==="ui-radio"}function Wg(i,e){var t;return function(){var n=this,r=arguments,s=function(){t=null,i.apply(n,r)};clearTimeout(t),t=setTimeout(s,e)}}function Xg(i,e){let t;return function(){let n=this,r=arguments;t||(i.apply(n,r),t=!0,setTimeout(()=>t=!1,e))}}function qg({get:i,set:e},{get:t,set:n}){let r=!0,s,a=Gs(()=>{let o=i(),l=t();if(r)n(vu(o)),r=!1;else{let c=JSON.stringify(o),u=JSON.stringify(l);c!==s?n(vu(o)):c!==u&&e(vu(l))}s=JSON.stringify(i()),JSON.stringify(t())});return()=>{za(a)}}function vu(i){return typeof i=="object"?JSON.parse(JSON.stringify(i)):i}function sy(i){(Array.isArray(i)?i:[i]).forEach(t=>t(jo))}var hs={},Bp=!1;function ay(i,e){if(Bp||(hs=Ba(hs),Bp=!0),e===void 0)return hs[i];hs[i]=e,pg(hs[i]),typeof e=="object"&&e!==null&&e.hasOwnProperty("init")&&typeof e.init=="function"&&hs[i].init()}function oy(){return hs}var Yg={};function ly(i,e){let t=typeof e!="function"?()=>e:e;return i instanceof Element?$g(i,t()):(Yg[i]=t,()=>{})}function cy(i){return Object.entries(Yg).forEach(([e,t])=>{Object.defineProperty(i,e,{get(){return(...n)=>t(...n)}})}),i}function $g(i,e,t){let n=[];for(;n.length;)n.pop()();let r=Object.entries(e).map(([a,o])=>({name:a,value:o})),s=Sg(r);return r=r.map(a=>s.find(o=>o.name===a.name)?{name:`x-bind:${a.name}`,value:`"${a.value}"`}:a),oh(i,r,t).map(a=>{n.push(a.runCleanups),a()}),()=>{for(;n.length;)n.pop()()}}var Kg={};function uy(i,e){Kg[i]=e}function fy(i,e){return Object.entries(Kg).forEach(([t,n])=>{Object.defineProperty(i,t,{get(){return(...r)=>n.bind(e)(...r)},enumerable:!1})}),i}var dy={get reactive(){return Ba},get release(){return za},get effect(){return Gs},get raw(){return rg},version:"3.14.8",flushAndStopDeferringMutations:pM,dontAutoEvaluateFunctions:gg,disableEffectScheduling:oM,startObservingMutations:ih,stopObservingMutations:dg,setReactivityEngine:lM,onAttributeRemoved:ug,onAttributesAdded:cg,closestDataStack:Ea,skipDuringClone:ts,onlyDuringClone:VM,addRootSelector:Dg,addInitSelector:Ig,interceptClone:Qc,addScopeToNode:Jo,deferMutations:hM,mapAttributes:lh,evaluateLater:Kn,interceptInit:DM,setEvaluator:SM,mergeProxies:Qo,extractProp:ry,findClosest:Ha,onElRemoved:eh,closestRoot:Zc,destroyTree:Ga,interceptor:mg,transition:Df,setStyles:Jc,mutateDom:Yt,directive:ln,entangle:qg,throttle:Xg,debounce:Wg,evaluate:Es,initTree:Mr,nextTick:fh,prefixed:ka,prefix:bM,plugin:sy,magic:Hi,store:ay,start:PM,clone:XM,cloneNode:WM,bound:iy,$data:hg,watch:sg,walk:Us,data:uy,bind:ly},jo=dy;function hy(i,e){const t=Object.create(null),n=i.split(",");for(let r=0;r<n.length;r++)t[n[r]]=!0;return r=>!!t[r]}var py=Object.freeze({}),my=Object.prototype.hasOwnProperty,jc=(i,e)=>my.call(i,e),bs=Array.isArray,go=i=>Zg(i)==="[object Map]",_y=i=>typeof i=="string",ph=i=>typeof i=="symbol",eu=i=>i!==null&&typeof i=="object",gy=Object.prototype.toString,Zg=i=>gy.call(i),Jg=i=>Zg(i).slice(8,-1),mh=i=>_y(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,xy=i=>{const e=Object.create(null);return t=>e[t]||(e[t]=i(t))},vy=xy(i=>i.charAt(0).toUpperCase()+i.slice(1)),Qg=(i,e)=>i!==e&&(i===i||e===e),Nf=new WeakMap,Za=[],Xi,ws=Symbol("iterate"),Uf=Symbol("Map key iterate");function Sy(i){return i&&i._isEffect===!0}function My(i,e=py){Sy(i)&&(i=i.raw);const t=by(i,e);return e.lazy||t(),t}function yy(i){i.active&&(jg(i),i.options.onStop&&i.options.onStop(),i.active=!1)}var Ey=0;function by(i,e){const t=function(){if(!t.active)return i();if(!Za.includes(t)){jg(t);try{return Ty(),Za.push(t),Xi=t,i()}finally{Za.pop(),e0(),Xi=Za[Za.length-1]}}};return t.id=Ey++,t.allowRecurse=!!e.allowRecurse,t._isEffect=!0,t.active=!0,t.raw=i,t.deps=[],t.options=e,t}function jg(i){const{deps:e}=i;if(e.length){for(let t=0;t<e.length;t++)e[t].delete(i);e.length=0}}var ba=!0,_h=[];function wy(){_h.push(ba),ba=!1}function Ty(){_h.push(ba),ba=!0}function e0(){const i=_h.pop();ba=i===void 0?!0:i}function zi(i,e,t){if(!ba||Xi===void 0)return;let n=Nf.get(i);n||Nf.set(i,n=new Map);let r=n.get(t);r||n.set(t,r=new Set),r.has(Xi)||(r.add(Xi),Xi.deps.push(r),Xi.options.onTrack&&Xi.options.onTrack({effect:Xi,target:i,type:e,key:t}))}function $r(i,e,t,n,r,s){const a=Nf.get(i);if(!a)return;const o=new Set,l=u=>{u&&u.forEach(f=>{(f!==Xi||f.allowRecurse)&&o.add(f)})};if(e==="clear")a.forEach(l);else if(t==="length"&&bs(i))a.forEach((u,f)=>{(f==="length"||f>=n)&&l(u)});else switch(t!==void 0&&l(a.get(t)),e){case"add":bs(i)?mh(t)&&l(a.get("length")):(l(a.get(ws)),go(i)&&l(a.get(Uf)));break;case"delete":bs(i)||(l(a.get(ws)),go(i)&&l(a.get(Uf)));break;case"set":go(i)&&l(a.get(ws));break}const c=u=>{u.options.onTrigger&&u.options.onTrigger({effect:u,target:i,key:t,type:e,newValue:n,oldValue:r,oldTarget:s}),u.options.scheduler?u.options.scheduler(u):u()};o.forEach(c)}var Ay=hy("__proto__,__v_isRef,__isVue"),t0=new Set(Object.getOwnPropertyNames(Symbol).map(i=>Symbol[i]).filter(ph)),Ry=n0(),Cy=n0(!0),zp=Py();function Py(){const i={};return["includes","indexOf","lastIndexOf"].forEach(e=>{i[e]=function(...t){const n=Ut(this);for(let s=0,a=this.length;s<a;s++)zi(n,"get",s+"");const r=n[e](...t);return r===-1||r===!1?n[e](...t.map(Ut)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{i[e]=function(...t){wy();const n=Ut(this)[e].apply(this,t);return e0(),n}}),i}function n0(i=!1,e=!1){return function(n,r,s){if(r==="__v_isReactive")return!i;if(r==="__v_isReadonly")return i;if(r==="__v_raw"&&s===(i?e?Wy:a0:e?Vy:s0).get(n))return n;const a=bs(n);if(!i&&a&&jc(zp,r))return Reflect.get(zp,r,s);const o=Reflect.get(n,r,s);return(ph(r)?t0.has(r):Ay(r))||(i||zi(n,"get",r),e)?o:Of(o)?!a||!mh(r)?o.value:o:eu(o)?i?o0(o):Sh(o):o}}var Ly=Dy();function Dy(i=!1){return function(t,n,r,s){let a=t[n];if(!i&&(r=Ut(r),a=Ut(a),!bs(t)&&Of(a)&&!Of(r)))return a.value=r,!0;const o=bs(t)&&mh(n)?Number(n)<t.length:jc(t,n),l=Reflect.set(t,n,r,s);return t===Ut(s)&&(o?Qg(r,a)&&$r(t,"set",n,r,a):$r(t,"add",n,r)),l}}function Iy(i,e){const t=jc(i,e),n=i[e],r=Reflect.deleteProperty(i,e);return r&&t&&$r(i,"delete",e,void 0,n),r}function Ny(i,e){const t=Reflect.has(i,e);return(!ph(e)||!t0.has(e))&&zi(i,"has",e),t}function Uy(i){return zi(i,"iterate",bs(i)?"length":ws),Reflect.ownKeys(i)}var Oy={get:Ry,set:Ly,deleteProperty:Iy,has:Ny,ownKeys:Uy},Fy={get:Cy,set(i,e){return console.warn(`Set operation on key "${String(e)}" failed: target is readonly.`,i),!0},deleteProperty(i,e){return console.warn(`Delete operation on key "${String(e)}" failed: target is readonly.`,i),!0}},gh=i=>eu(i)?Sh(i):i,xh=i=>eu(i)?o0(i):i,vh=i=>i,tu=i=>Reflect.getPrototypeOf(i);function ol(i,e,t=!1,n=!1){i=i.__v_raw;const r=Ut(i),s=Ut(e);e!==s&&!t&&zi(r,"get",e),!t&&zi(r,"get",s);const{has:a}=tu(r),o=n?vh:t?xh:gh;if(a.call(r,e))return o(i.get(e));if(a.call(r,s))return o(i.get(s));i!==r&&i.get(e)}function ll(i,e=!1){const t=this.__v_raw,n=Ut(t),r=Ut(i);return i!==r&&!e&&zi(n,"has",i),!e&&zi(n,"has",r),i===r?t.has(i):t.has(i)||t.has(r)}function cl(i,e=!1){return i=i.__v_raw,!e&&zi(Ut(i),"iterate",ws),Reflect.get(i,"size",i)}function kp(i){i=Ut(i);const e=Ut(this);return tu(e).has.call(e,i)||(e.add(i),$r(e,"add",i,i)),this}function Hp(i,e){e=Ut(e);const t=Ut(this),{has:n,get:r}=tu(t);let s=n.call(t,i);s?r0(t,n,i):(i=Ut(i),s=n.call(t,i));const a=r.call(t,i);return t.set(i,e),s?Qg(e,a)&&$r(t,"set",i,e,a):$r(t,"add",i,e),this}function Gp(i){const e=Ut(this),{has:t,get:n}=tu(e);let r=t.call(e,i);r?r0(e,t,i):(i=Ut(i),r=t.call(e,i));const s=n?n.call(e,i):void 0,a=e.delete(i);return r&&$r(e,"delete",i,void 0,s),a}function Vp(){const i=Ut(this),e=i.size!==0,t=go(i)?new Map(i):new Set(i),n=i.clear();return e&&$r(i,"clear",void 0,void 0,t),n}function ul(i,e){return function(n,r){const s=this,a=s.__v_raw,o=Ut(a),l=e?vh:i?xh:gh;return!i&&zi(o,"iterate",ws),a.forEach((c,u)=>n.call(r,l(c),l(u),s))}}function fl(i,e,t){return function(...n){const r=this.__v_raw,s=Ut(r),a=go(s),o=i==="entries"||i===Symbol.iterator&&a,l=i==="keys"&&a,c=r[i](...n),u=t?vh:e?xh:gh;return!e&&zi(s,"iterate",l?Uf:ws),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:o?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function Ar(i){return function(...e){{const t=e[0]?`on key "${e[0]}" `:"";console.warn(`${vy(i)} operation ${t}failed: target is readonly.`,Ut(this))}return i==="delete"?!1:this}}function By(){const i={get(s){return ol(this,s)},get size(){return cl(this)},has:ll,add:kp,set:Hp,delete:Gp,clear:Vp,forEach:ul(!1,!1)},e={get(s){return ol(this,s,!1,!0)},get size(){return cl(this)},has:ll,add:kp,set:Hp,delete:Gp,clear:Vp,forEach:ul(!1,!0)},t={get(s){return ol(this,s,!0)},get size(){return cl(this,!0)},has(s){return ll.call(this,s,!0)},add:Ar("add"),set:Ar("set"),delete:Ar("delete"),clear:Ar("clear"),forEach:ul(!0,!1)},n={get(s){return ol(this,s,!0,!0)},get size(){return cl(this,!0)},has(s){return ll.call(this,s,!0)},add:Ar("add"),set:Ar("set"),delete:Ar("delete"),clear:Ar("clear"),forEach:ul(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{i[s]=fl(s,!1,!1),t[s]=fl(s,!0,!1),e[s]=fl(s,!1,!0),n[s]=fl(s,!0,!0)}),[i,t,e,n]}var[zy,ky,GP,VP]=By();function i0(i,e){const t=i?ky:zy;return(n,r,s)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?n:Reflect.get(jc(t,r)&&r in n?t:n,r,s)}var Hy={get:i0(!1)},Gy={get:i0(!0)};function r0(i,e,t){const n=Ut(t);if(n!==t&&e.call(i,n)){const r=Jg(i);console.warn(`Reactive ${r} contains both the raw and reactive versions of the same object${r==="Map"?" as keys":""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`)}}var s0=new WeakMap,Vy=new WeakMap,a0=new WeakMap,Wy=new WeakMap;function Xy(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function qy(i){return i.__v_skip||!Object.isExtensible(i)?0:Xy(Jg(i))}function Sh(i){return i&&i.__v_isReadonly?i:l0(i,!1,Oy,Hy,s0)}function o0(i){return l0(i,!0,Fy,Gy,a0)}function l0(i,e,t,n,r){if(!eu(i))return console.warn(`value cannot be made reactive: ${String(i)}`),i;if(i.__v_raw&&!(e&&i.__v_isReactive))return i;const s=r.get(i);if(s)return s;const a=qy(i);if(a===0)return i;const o=new Proxy(i,a===2?n:t);return r.set(i,o),o}function Ut(i){return i&&Ut(i.__v_raw)||i}function Of(i){return!!(i&&i.__v_isRef===!0)}Hi("nextTick",()=>fh);Hi("dispatch",i=>_o.bind(_o,i));Hi("watch",(i,{evaluateLater:e,cleanup:t})=>(n,r)=>{let s=e(n),o=sg(()=>{let l;return s(c=>l=c),l},r);t(o)});Hi("store",oy);Hi("data",i=>hg(i));Hi("root",i=>Zc(i));Hi("refs",i=>(i._x_refs_proxy||(i._x_refs_proxy=Qo(Yy(i))),i._x_refs_proxy));function Yy(i){let e=[];return Ha(i,t=>{t._x_refs&&e.push(t._x_refs)}),e}var Su={};function c0(i){return Su[i]||(Su[i]=0),++Su[i]}function $y(i,e){return Ha(i,t=>{if(t._x_ids&&t._x_ids[e])return!0})}function Ky(i,e){i._x_ids||(i._x_ids={}),i._x_ids[e]||(i._x_ids[e]=c0(e))}Hi("id",(i,{cleanup:e})=>(t,n=null)=>{let r=`${t}${n?`-${n}`:""}`;return Zy(i,r,e,()=>{let s=$y(i,t),a=s?s._x_ids[t]:c0(t);return n?`${t}-${a}-${n}`:`${t}-${a}`})});Qc((i,e)=>{i._x_id&&(e._x_id=i._x_id)});function Zy(i,e,t,n){if(i._x_id||(i._x_id={}),i._x_id[e])return i._x_id[e];let r=n();return i._x_id[e]=r,t(()=>{delete i._x_id[e]}),r}Hi("el",i=>i);u0("Focus","focus","focus");u0("Persist","persist","persist");function u0(i,e,t){Hi(e,n=>Ai(`You can't use [$${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}ln("modelable",(i,{expression:e},{effect:t,evaluateLater:n,cleanup:r})=>{let s=n(e),a=()=>{let u;return s(f=>u=f),u},o=n(`${e} = __placeholder`),l=u=>o(()=>{},{scope:{__placeholder:u}}),c=a();l(c),queueMicrotask(()=>{if(!i._x_model)return;i._x_removeModelListeners.default();let u=i._x_model.get,f=i._x_model.set,d=qg({get(){return u()},set(h){f(h)}},{get(){return a()},set(h){l(h)}});r(d)})});ln("teleport",(i,{modifiers:e,expression:t},{cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ai("x-teleport can only be used on a <template> tag",i);let r=Wp(t),s=i.content.cloneNode(!0).firstElementChild;i._x_teleport=s,s._x_teleportBack=i,i.setAttribute("data-teleport-template",!0),s.setAttribute("data-teleport-target",!0),i._x_forwardEvents&&i._x_forwardEvents.forEach(o=>{s.addEventListener(o,l=>{l.stopPropagation(),i.dispatchEvent(new l.constructor(l.type,l))})}),Jo(s,{},i);let a=(o,l,c)=>{c.includes("prepend")?l.parentNode.insertBefore(o,l):c.includes("append")?l.parentNode.insertBefore(o,l.nextSibling):l.appendChild(o)};Yt(()=>{a(s,r,e),ts(()=>{Mr(s)})()}),i._x_teleportPutBack=()=>{let o=Wp(t);Yt(()=>{a(i._x_teleport,o,e)})},n(()=>Yt(()=>{s.remove(),Ga(s)}))});var Jy=document.createElement("div");function Wp(i){let e=ts(()=>document.querySelector(i),()=>Jy)();return e||Ai(`Cannot find x-teleport element for selector: "${i}"`),e}var f0=()=>{};f0.inline=(i,{modifiers:e},{cleanup:t})=>{e.includes("self")?i._x_ignoreSelf=!0:i._x_ignore=!0,t(()=>{e.includes("self")?delete i._x_ignoreSelf:delete i._x_ignore})};ln("ignore",f0);ln("effect",ts((i,{expression:e},{effect:t})=>{t(Kn(i,e))}));function Ff(i,e,t,n){let r=i,s=l=>n(l),a={},o=(l,c)=>u=>c(l,u);if(t.includes("dot")&&(e=Qy(e)),t.includes("camel")&&(e=jy(e)),t.includes("passive")&&(a.passive=!0),t.includes("capture")&&(a.capture=!0),t.includes("window")&&(r=window),t.includes("document")&&(r=document),t.includes("debounce")){let l=t[t.indexOf("debounce")+1]||"invalid-wait",c=yc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=Wg(s,c)}if(t.includes("throttle")){let l=t[t.indexOf("throttle")+1]||"invalid-wait",c=yc(l.split("ms")[0])?Number(l.split("ms")[0]):250;s=Xg(s,c)}return t.includes("prevent")&&(s=o(s,(l,c)=>{c.preventDefault(),l(c)})),t.includes("stop")&&(s=o(s,(l,c)=>{c.stopPropagation(),l(c)})),t.includes("once")&&(s=o(s,(l,c)=>{l(c),r.removeEventListener(e,s,a)})),(t.includes("away")||t.includes("outside"))&&(r=document,s=o(s,(l,c)=>{i.contains(c.target)||c.target.isConnected!==!1&&(i.offsetWidth<1&&i.offsetHeight<1||i._x_isShown!==!1&&l(c))})),t.includes("self")&&(s=o(s,(l,c)=>{c.target===i&&l(c)})),(tE(e)||d0(e))&&(s=o(s,(l,c)=>{nE(c,t)||l(c)})),r.addEventListener(e,s,a),()=>{r.removeEventListener(e,s,a)}}function Qy(i){return i.replace(/-/g,".")}function jy(i){return i.toLowerCase().replace(/-(\w)/g,(e,t)=>t.toUpperCase())}function yc(i){return!Array.isArray(i)&&!isNaN(i)}function eE(i){return[" ","_"].includes(i)?i:i.replace(/([a-z])([A-Z])/g,"$1-$2").replace(/[_\s]/,"-").toLowerCase()}function tE(i){return["keydown","keyup"].includes(i)}function d0(i){return["contextmenu","click","mouse"].some(e=>i.includes(e))}function nE(i,e){let t=e.filter(s=>!["window","document","prevent","stop","once","capture","self","away","outside","passive"].includes(s));if(t.includes("debounce")){let s=t.indexOf("debounce");t.splice(s,yc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.includes("throttle")){let s=t.indexOf("throttle");t.splice(s,yc((t[s+1]||"invalid-wait").split("ms")[0])?2:1)}if(t.length===0||t.length===1&&Xp(i.key).includes(t[0]))return!1;const r=["ctrl","shift","alt","meta","cmd","super"].filter(s=>t.includes(s));return t=t.filter(s=>!r.includes(s)),!(r.length>0&&r.filter(a=>((a==="cmd"||a==="super")&&(a="meta"),i[`${a}Key`])).length===r.length&&(d0(i.type)||Xp(i.key).includes(t[0])))}function Xp(i){if(!i)return[];i=eE(i);let e={ctrl:"control",slash:"/",space:" ",spacebar:" ",cmd:"meta",esc:"escape",up:"arrow-up",down:"arrow-down",left:"arrow-left",right:"arrow-right",period:".",comma:",",equal:"=",minus:"-",underscore:"_"};return e[i]=i,Object.keys(e).map(t=>{if(e[t]===i)return t}).filter(t=>t)}ln("model",(i,{modifiers:e,expression:t},{effect:n,cleanup:r})=>{let s=i;e.includes("parent")&&(s=i.parentNode);let a=Kn(s,t),o;typeof t=="string"?o=Kn(s,`${t} = __placeholder`):typeof t=="function"&&typeof t()=="string"?o=Kn(s,`${t()} = __placeholder`):o=()=>{};let l=()=>{let d;return a(h=>d=h),qp(d)?d.get():d},c=d=>{let h;a(_=>h=_),qp(h)?h.set(d):o(()=>{},{scope:{__placeholder:d}})};typeof t=="string"&&i.type==="radio"&&Yt(()=>{i.hasAttribute("name")||i.setAttribute("name",t)});var u=i.tagName.toLowerCase()==="select"||["checkbox","radio"].includes(i.type)||e.includes("lazy")?"change":"input";let f=Yr?()=>{}:Ff(i,u,e,d=>{c(Mu(i,e,d,l()))});if(e.includes("fill")&&([void 0,null,""].includes(l())||hh(i)&&Array.isArray(l())||i.tagName.toLowerCase()==="select"&&i.multiple)&&c(Mu(i,e,{target:i},l())),i._x_removeModelListeners||(i._x_removeModelListeners={}),i._x_removeModelListeners.default=f,r(()=>i._x_removeModelListeners.default()),i.form){let d=Ff(i.form,"reset",[],h=>{fh(()=>i._x_model&&i._x_model.set(Mu(i,e,{target:i},l())))});r(()=>d())}i._x_model={get(){return l()},set(d){c(d)}},i._x_forceModelUpdate=d=>{d===void 0&&typeof t=="string"&&t.match(/\./)&&(d=""),window.fromModel=!0,Yt(()=>zg(i,"value",d)),delete window.fromModel},n(()=>{let d=l();e.includes("unintrusive")&&document.activeElement.isSameNode(i)||i._x_forceModelUpdate(d)})});function Mu(i,e,t,n){return Yt(()=>{if(t instanceof CustomEvent&&t.detail!==void 0)return t.detail!==null&&t.detail!==void 0?t.detail:t.target.value;if(hh(i))if(Array.isArray(n)){let r=null;return e.includes("number")?r=yu(t.target.value):e.includes("boolean")?r=ec(t.target.value):r=t.target.value,t.target.checked?n.includes(r)?n:n.concat([r]):n.filter(s=>!iE(s,r))}else return t.target.checked;else{if(i.tagName.toLowerCase()==="select"&&i.multiple)return e.includes("number")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return yu(s)}):e.includes("boolean")?Array.from(t.target.selectedOptions).map(r=>{let s=r.value||r.text;return ec(s)}):Array.from(t.target.selectedOptions).map(r=>r.value||r.text);{let r;return Vg(i)?t.target.checked?r=t.target.value:r=n:r=t.target.value,e.includes("number")?yu(r):e.includes("boolean")?ec(r):e.includes("trim")?r.trim():r}}})}function yu(i){let e=i?parseFloat(i):null;return rE(e)?e:i}function iE(i,e){return i==e}function rE(i){return!Array.isArray(i)&&!isNaN(i)}function qp(i){return i!==null&&typeof i=="object"&&typeof i.get=="function"&&typeof i.set=="function"}ln("cloak",i=>queueMicrotask(()=>Yt(()=>i.removeAttribute(ka("cloak")))));Ig(()=>`[${ka("init")}]`);ln("init",ts((i,{expression:e},{evaluate:t})=>typeof e=="string"?!!e.trim()&&t(e,{},!1):t(e,{},!1)));ln("text",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Yt(()=>{i.textContent=s})})})});ln("html",(i,{expression:e},{effect:t,evaluateLater:n})=>{let r=n(e);t(()=>{r(s=>{Yt(()=>{i.innerHTML=s,i._x_ignoreSelf=!0,Mr(i),delete i._x_ignoreSelf})})})});lh(Eg(":",bg(ka("bind:"))));var h0=(i,{value:e,modifiers:t,expression:n,original:r},{effect:s,cleanup:a})=>{if(!e){let l={};cy(l),Kn(i,n)(u=>{$g(i,u,r)},{scope:l});return}if(e==="key")return sE(i,n);if(i._x_inlineBindings&&i._x_inlineBindings[e]&&i._x_inlineBindings[e].extract)return;let o=Kn(i,n);s(()=>o(l=>{l===void 0&&typeof n=="string"&&n.match(/\./)&&(l=""),Yt(()=>zg(i,e,l,t))})),a(()=>{i._x_undoAddedClasses&&i._x_undoAddedClasses(),i._x_undoAddedStyles&&i._x_undoAddedStyles()})};h0.inline=(i,{value:e,modifiers:t,expression:n})=>{e&&(i._x_inlineBindings||(i._x_inlineBindings={}),i._x_inlineBindings[e]={expression:n,extract:!1})};ln("bind",h0);function sE(i,e){i._x_keyExpression=e}Dg(()=>`[${ka("data")}]`);ln("data",(i,{expression:e},{cleanup:t})=>{if(aE(i))return;e=e===""?"{}":e;let n={};Tf(n,i);let r={};fy(r,n);let s=Es(i,e,{scope:r});(s===void 0||s===!0)&&(s={}),Tf(s,i);let a=Ba(s);pg(a);let o=Jo(i,a);a.init&&Es(i,a.init),t(()=>{a.destroy&&Es(i,a.destroy),o()})});Qc((i,e)=>{i._x_dataStack&&(e._x_dataStack=i._x_dataStack,e.setAttribute("data-has-alpine-state",!0))});function aE(i){return Yr?If?!0:i.hasAttribute("data-has-alpine-state"):!1}ln("show",(i,{modifiers:e,expression:t},{effect:n})=>{let r=Kn(i,t);i._x_doHide||(i._x_doHide=()=>{Yt(()=>{i.style.setProperty("display","none",e.includes("important")?"important":void 0)})}),i._x_doShow||(i._x_doShow=()=>{Yt(()=>{i.style.length===1&&i.style.display==="none"?i.removeAttribute("style"):i.style.removeProperty("display")})});let s=()=>{i._x_doHide(),i._x_isShown=!1},a=()=>{i._x_doShow(),i._x_isShown=!0},o=()=>setTimeout(a),l=Lf(f=>f?a():s(),f=>{typeof i._x_toggleAndCascadeWithTransitions=="function"?i._x_toggleAndCascadeWithTransitions(i,f,a,s):f?o():s()}),c,u=!0;n(()=>r(f=>{!u&&f===c||(e.includes("immediate")&&(f?o():s()),l(f),c=f,u=!1)}))});ln("for",(i,{expression:e},{effect:t,cleanup:n})=>{let r=lE(e),s=Kn(i,r.items),a=Kn(i,i._x_keyExpression||"index");i._x_prevKeys=[],i._x_lookup={},t(()=>oE(i,r,s,a)),n(()=>{Object.values(i._x_lookup).forEach(o=>Yt(()=>{Ga(o),o.remove()})),delete i._x_prevKeys,delete i._x_lookup})});function oE(i,e,t,n){let r=a=>typeof a=="object"&&!Array.isArray(a),s=i;t(a=>{cE(a)&&a>=0&&(a=Array.from(Array(a).keys(),p=>p+1)),a===void 0&&(a=[]);let o=i._x_lookup,l=i._x_prevKeys,c=[],u=[];if(r(a))a=Object.entries(a).map(([p,m])=>{let v=Yp(e,m,p,a);n(b=>{u.includes(b)&&Ai("Duplicate key on x-for",i),u.push(b)},{scope:{index:p,...v}}),c.push(v)});else for(let p=0;p<a.length;p++){let m=Yp(e,a[p],p,a);n(v=>{u.includes(v)&&Ai("Duplicate key on x-for",i),u.push(v)},{scope:{index:p,...m}}),c.push(m)}let f=[],d=[],h=[],_=[];for(let p=0;p<l.length;p++){let m=l[p];u.indexOf(m)===-1&&h.push(m)}l=l.filter(p=>!h.includes(p));let x="template";for(let p=0;p<u.length;p++){let m=u[p],v=l.indexOf(m);if(v===-1)l.splice(p,0,m),f.push([x,p]);else if(v!==p){let b=l.splice(p,1)[0],S=l.splice(v-1,1)[0];l.splice(p,0,S),l.splice(v,0,b),d.push([b,S])}else _.push(m);x=m}for(let p=0;p<h.length;p++){let m=h[p];m in o&&(Yt(()=>{Ga(o[m]),o[m].remove()}),delete o[m])}for(let p=0;p<d.length;p++){let[m,v]=d[p],b=o[m],S=o[v],E=document.createElement("div");Yt(()=>{S||Ai('x-for ":key" is undefined or invalid',s,v,o),S.after(E),b.after(S),S._x_currentIfEl&&S.after(S._x_currentIfEl),E.before(b),b._x_currentIfEl&&b.after(b._x_currentIfEl),E.remove()}),S._x_refreshXForScope(c[u.indexOf(v)])}for(let p=0;p<f.length;p++){let[m,v]=f[p],b=m==="template"?s:o[m];b._x_currentIfEl&&(b=b._x_currentIfEl);let S=c[v],E=u[v],w=document.importNode(s.content,!0).firstElementChild,g=Ba(S);Jo(w,g,s),w._x_refreshXForScope=y=>{Object.entries(y).forEach(([P,R])=>{g[P]=R})},Yt(()=>{b.after(w),ts(()=>Mr(w))()}),typeof E=="object"&&Ai("x-for key cannot be an object, it must be a string or an integer",s),o[E]=w}for(let p=0;p<_.length;p++)o[_[p]]._x_refreshXForScope(c[u.indexOf(_[p])]);s._x_prevKeys=u})}function lE(i){let e=/,([^,\}\]]*)(?:,([^,\}\]]*))?$/,t=/^\s*\(|\)\s*$/g,n=/([\s\S]*?)\s+(?:in|of)\s+([\s\S]*)/,r=i.match(n);if(!r)return;let s={};s.items=r[2].trim();let a=r[1].replace(t,"").trim(),o=a.match(e);return o?(s.item=a.replace(e,"").trim(),s.index=o[1].trim(),o[2]&&(s.collection=o[2].trim())):s.item=a,s}function Yp(i,e,t,n){let r={};return/^\[.*\]$/.test(i.item)&&Array.isArray(e)?i.item.replace("[","").replace("]","").split(",").map(a=>a.trim()).forEach((a,o)=>{r[a]=e[o]}):/^\{.*\}$/.test(i.item)&&!Array.isArray(e)&&typeof e=="object"?i.item.replace("{","").replace("}","").split(",").map(a=>a.trim()).forEach(a=>{r[a]=e[a]}):r[i.item]=e,i.index&&(r[i.index]=t),i.collection&&(r[i.collection]=n),r}function cE(i){return!Array.isArray(i)&&!isNaN(i)}function p0(){}p0.inline=(i,{expression:e},{cleanup:t})=>{let n=Zc(i);n._x_refs||(n._x_refs={}),n._x_refs[e]=i,t(()=>delete n._x_refs[e])};ln("ref",p0);ln("if",(i,{expression:e},{effect:t,cleanup:n})=>{i.tagName.toLowerCase()!=="template"&&Ai("x-if can only be used on a <template> tag",i);let r=Kn(i,e),s=()=>{if(i._x_currentIfEl)return i._x_currentIfEl;let o=i.content.cloneNode(!0).firstElementChild;return Jo(o,{},i),Yt(()=>{i.after(o),ts(()=>Mr(o))()}),i._x_currentIfEl=o,i._x_undoIf=()=>{Yt(()=>{Ga(o),o.remove()}),delete i._x_currentIfEl},o},a=()=>{i._x_undoIf&&(i._x_undoIf(),delete i._x_undoIf)};t(()=>r(o=>{o?s():a()})),n(()=>i._x_undoIf&&i._x_undoIf())});ln("id",(i,{expression:e},{evaluate:t})=>{t(e).forEach(r=>Ky(i,r))});Qc((i,e)=>{i._x_ids&&(e._x_ids=i._x_ids)});lh(Eg("@",bg(ka("on:"))));ln("on",ts((i,{value:e,modifiers:t,expression:n},{cleanup:r})=>{let s=n?Kn(i,n):()=>{};i.tagName.toLowerCase()==="template"&&(i._x_forwardEvents||(i._x_forwardEvents=[]),i._x_forwardEvents.includes(e)||i._x_forwardEvents.push(e));let a=Ff(i,e,t,o=>{s(()=>{},{scope:{$event:o},params:[o]})});r(()=>a())}));nu("Collapse","collapse","collapse");nu("Intersect","intersect","intersect");nu("Focus","trap","focus");nu("Mask","mask","mask");function nu(i,e,t){ln(e,n=>Ai(`You can't use [x-${e}] without first installing the "${i}" plugin here: https://alpinejs.dev/plugins/${t}`,n))}jo.setEvaluator(vg);jo.setReactivityEngine({reactive:Sh,effect:My,release:yy,raw:Ut});var uE=jo,Mh=uE;function dr(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function m0(i,e){i.prototype=Object.create(e.prototype),i.prototype.constructor=i,i.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Do={duration:.5,overwrite:!1,delay:0},yh,Tn,zt,er=1e8,En=1/er,Bf=Math.PI*2,fE=Bf/4,dE=0,_0=Math.sqrt,hE=Math.cos,pE=Math.sin,Sn=function(e){return typeof e=="string"},Jt=function(e){return typeof e=="function"},yr=function(e){return typeof e=="number"},Eh=function(e){return typeof e>"u"},ir=function(e){return typeof e=="object"},ni=function(e){return e!==!1},bh=function(){return typeof window<"u"},dl=function(e){return Jt(e)||Sn(e)},g0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zn=Array.isArray,mE=/random\([^)]+\)/g,_E=/,\s*/g,$p=/(?:-?\.?\d|\.)+/gi,x0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fa=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Eu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,v0=/[+-]=-?[.\d]+/,gE=/[^,'"\[\]\s]+/gi,xE=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Vt,qi,zf,wh,Mi={},Ec={},S0,M0=function(e){return(Ec=wa(e,Mi))&&oi},Th=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Io=function(e,t){return!t&&console.warn(e)},y0=function(e,t){return e&&(Mi[e]=t)&&Ec&&(Ec[e]=t)||Mi},No=function(){return 0},vE={suppressEvents:!0,isStart:!0,kill:!1},tc={suppressEvents:!0,kill:!1},SE={suppressEvents:!0},Ah={},Vr=[],kf={},E0,hi={},bu={},Kp=30,nc=[],Rh="",Ch=function(e){var t=e[0],n,r;if(ir(t)||Jt(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=nc.length;r--&&!nc[r].targetTest(t););n=nc[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new X0(e[r],n)))||e.splice(r,1);return e},Ts=function(e){return e._gsap||Ch(Ri(e))[0]._gsap},b0=function(e,t,n){return(n=e[t])&&Jt(n)?e[t]():Eh(n)&&e.getAttribute&&e.getAttribute(t)||n},ii=function(e,t){return(e=e.split(",")).forEach(t)||e},jt=function(e){return Math.round(e*1e5)/1e5||0},Gt=function(e){return Math.round(e*1e7)/1e7||0},pa=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+r:n==="-"?e-r:n==="*"?e*r:e/r},ME=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},bc=function(){var e=Vr.length,t=Vr.slice(0),n,r;for(kf={},Vr.length=0,n=0;n<e;n++)r=t[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ph=function(e){return!!(e._initted||e._startAt||e.add)},w0=function(e,t,n,r){Vr.length&&!Tn&&bc(),e.render(t,n,!!(Tn&&t<0&&Ph(e))),Vr.length&&!Tn&&bc()},T0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(gE).length<2?t:Sn(e)?e.trim():e},A0=function(e){return e},yi=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},yE=function(e){return function(t,n){for(var r in n)r in t||r==="duration"&&e||r==="ease"||(t[r]=n[r])}},wa=function(e,t){for(var n in t)e[n]=t[n];return e},Zp=function i(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=ir(t[n])?i(e[n]||(e[n]={}),t[n]):t[n]);return e},wc=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},xo=function(e){var t=e.parent||Vt,n=e.keyframes?yE(zn(e.keyframes)):yi;if(ni(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},EE=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},R0=function(e,t,n,r,s){var a=e[r],o;if(s)for(o=t[s];a&&a[s]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},iu=function(e,t,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=t._prev,a=t._next;s?s._next=a:e[n]===t&&(e[n]=a),a?a._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},Kr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},As=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},bE=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Hf=function(e,t,n,r){return e._startAt&&(Tn?e._startAt.revert(tc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},wE=function i(e){return!e||e._ts&&i(e.parent)},Jp=function(e){return e._repeat?Ta(e._tTime,e=e.duration()+e._rDelay)*e:0},Ta=function(e,t){var n=Math.floor(e=Gt(e/t));return e&&n===e?n-1:n},Tc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ru=function(e){return e._end=Gt(e._start+(e._tDur/Math.abs(e._ts||e._rts||En)||0))},su=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Gt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ru(e),n._dirty||As(n,e)),e},C0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Tc(e.rawTime(),t),(!t._dur||el(0,t.totalDuration(),n)-t._tTime>En)&&t.render(n,!0)),As(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-1e-8}},Ki=function(e,t,n,r){return t.parent&&Kr(t),t._start=Gt((yr(n)?n:!n&&Ac(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Vt?bi(e,n,t):e._time)+t._delay),t._end=Gt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),R0(e,t,"_first","_last",e._sort?"_start":0),Ac(t)||(e._recent=t),r||C0(e,t),e._ts<0&&su(e,e._tTime),e},P0=function(e,t){return(Mi.ScrollTrigger||Th("scrollTrigger",t))&&Mi.ScrollTrigger.create(t,e)},L0=function(e,t,n,r,s){if(Dh(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!Tn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&E0!==mi.frame)return Vr.push(e),e._lazy=[s,r],1},TE=function i(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||i(t))},Ac=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},AE=function(e,t,n,r){var s=e.ratio,a=t<0||!t&&(!e._start&&TE(e)&&!(!e._initted&&Ac(e))||(e._ts<0||e._dp._ts<0)&&!Ac(e))?0:1,o=e._rDelay,l=0,c,u,f;if(o&&e._repeat&&(l=el(0,e._tDur,t),u=Ta(l,o),e._yoyo&&u&1&&(a=1-a),u!==Ta(e._tTime,o)&&(s=1-a,e.vars.repeatRefresh&&e._initted&&e.invalidate())),a!==s||Tn||r||e._zTime===En||!t&&e._zTime){if(!e._initted&&L0(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?En:0),n||(n=t&&!f),e.ratio=a,e._from&&(a=1-a),e._time=0,e._tTime=l,c=e._pt;c;)c.r(a,c.d),c=c._next;t<0&&Hf(e,t,n,!0),e._onUpdate&&!n&&gi(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&gi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===a&&(a&&Kr(e,1),!n&&!Tn&&(gi(e,a?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},RE=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Aa=function(e,t,n,r){var s=e._repeat,a=Gt(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=s?s<0?1e10:Gt(a*(s+1)+e._rDelay*s):a,o>0&&!r&&su(e,e._tTime=e._tDur*o),e.parent&&ru(e),n||As(e.parent,e),e},Qp=function(e){return e instanceof Jn?As(e):Aa(e,e._dur)},CE={_start:0,endTime:No,totalDuration:No},bi=function i(e,t,n){var r=e.labels,s=e._recent||CE,a=e.duration()>=er?s.endTime(!1):e._dur,o,l,c;return Sn(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(o<0?s:n).totalDuration()/100:1)):o<0?(t in r||(r[t]=a),r[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),c&&n&&(l=l/100*(zn(n)?n[0]:n).totalDuration()),o>1?i(e,t.substr(0,o-1),n)+l:a+l)):t==null?a:+t},vo=function(e,t,n){var r=yr(t[1]),s=(r?2:1)+(e<2?0:1),a=t[s],o,l;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ni(l.vars.inherit)&&l.parent;a.immediateRender=ni(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[s-1]}return new on(t[0],a,t[s+1])},ns=function(e,t){return e||e===0?t(e):t},el=function(e,t,n){return n<e?e:n>t?t:n},Un=function(e,t){return!Sn(e)||!(t=xE.exec(e))?"":t[1]},PE=function(e,t,n){return ns(n,function(r){return el(e,t,r)})},Gf=[].slice,D0=function(e,t){return e&&ir(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&ir(e[0]))&&!e.nodeType&&e!==qi},LE=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(r){var s;return Sn(r)&&!t||D0(r,1)?(s=n).push.apply(s,Ri(r)):n.push(r)})||n},Ri=function(e,t,n){return zt&&!t&&zt.selector?zt.selector(e):Sn(e)&&!n&&(zf||!Ra())?Gf.call((t||wh).querySelectorAll(e),0):zn(e)?LE(e,n):D0(e)?Gf.call(e,0):e?[e]:[]},Vf=function(e){return e=Ri(e)[0]||Io("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ri(t,n.querySelectorAll?n:n===e?Io("Invalid scope")||wh.createElement("div"):e)}},I0=function(e){return e.sort(function(){return .5-Math.random()})},N0=function(e){if(Jt(e))return e;var t=ir(e)?e:{each:e},n=Rs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,a={},o=r>0&&r<1,l=isNaN(r)||o,c=t.axis,u=r,f=r;return Sn(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!o&&l&&(u=r[0],f=r[1]),function(d,h,_){var x=(_||t).length,p=a[x],m,v,b,S,E,w,g,y,P;if(!p){if(P=t.grid==="auto"?0:(t.grid||[1,er])[1],!P){for(g=-1e8;g<(g=_[P++].getBoundingClientRect().left)&&P<x;);P<x&&P--}for(p=a[x]=[],m=l?Math.min(P,x)*u-.5:r%P,v=P===er?0:l?x*f/P-.5:r/P|0,g=0,y=er,w=0;w<x;w++)b=w%P-m,S=v-(w/P|0),p[w]=E=c?Math.abs(c==="y"?S:b):_0(b*b+S*S),E>g&&(g=E),E<y&&(y=E);r==="random"&&I0(p),p.max=g-y,p.min=y,p.v=x=(parseFloat(t.amount)||parseFloat(t.each)*(P>x?x-1:c?c==="y"?x/P:P:Math.max(P,x/P))||0)*(r==="edges"?-1:1),p.b=x<0?s-x:s,p.u=Un(t.amount||t.each)||0,n=n&&x<0?WE(n):n}return x=(p[d]-p.min)/p.max||0,Gt(p.b+(n?n(x):x)*p.v)+p.u}},Wf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var r=Gt(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(yr(n)?0:Un(n))}},U0=function(e,t){var n=zn(e),r,s;return!n&&ir(e)&&(r=n=e.radius||er,e.values?(e=Ri(e.values),(s=!yr(e[0]))&&(r*=r)):e=Wf(e.increment)),ns(t,n?Jt(e)?function(a){return s=e(a),Math.abs(s-a)<=r?s:a}:function(a){for(var o=parseFloat(s?a.x:a),l=parseFloat(s?a.y:0),c=er,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-o,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-o),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:a,s||u===a||yr(a)?u:u+Un(a)}:Wf(e))},O0=function(e,t,n,r){return ns(zn(e)?!t:n===!0?!!(n=0):!r,function(){return zn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},DE=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(r){return t.reduce(function(s,a){return a(s)},r)}},IE=function(e,t){return function(n){return e(parseFloat(n))+(t||Un(n))}},NE=function(e,t,n){return B0(e,t,0,1,n)},F0=function(e,t,n){return ns(n,function(r){return e[~~t(r)]})},UE=function i(e,t,n){var r=t-e;return zn(e)?F0(e,i(0,e.length),t):ns(n,function(s){return(r+(s-e)%r)%r+e})},OE=function i(e,t,n){var r=t-e,s=r*2;return zn(e)?F0(e,i(0,e.length-1),t):ns(n,function(a){return a=(s+(a-e)%s)%s||0,e+(a>r?s-a:a)})},Uo=function(e){return e.replace(mE,function(t){var n=t.indexOf("[")+1,r=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(_E);return O0(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},B0=function(e,t,n,r,s){var a=t-e,o=r-n;return ns(s,function(l){return n+((l-e)/a*o||0)})},FE=function i(e,t,n,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var a=Sn(e),o={},l,c,u,f,d;if(n===!0&&(r=1)&&(n=null),a)e={p:e},t={p:t};else if(zn(e)&&!zn(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(i(e[c-1],e[c]));f--,s=function(_){_*=f;var x=Math.min(d,~~_);return u[x](_-x)},n=t}else r||(e=wa(zn(e)?[]:{},e));if(!u){for(l in t)Lh.call(o,e,l,"get",t[l]);s=function(_){return Uh(_,o)||(a?e.p:e)}}}return ns(n,s)},jp=function(e,t,n){var r=e.labels,s=er,a,o,l;for(a in r)o=r[a]-t,o<0==!!n&&o&&s>(o=Math.abs(o))&&(l=a,s=o);return l},gi=function(e,t,n){var r=e.vars,s=r[t],a=zt,o=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,n&&Vr.length&&bc(),o&&(zt=o),u=l?s.apply(c,l):s.call(c),zt=a,u},ao=function(e){return Kr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Tn),e.progress()<1&&gi(e,"onInterrupt"),e},da,z0=[],k0=function(e){if(e)if(e=!e.name&&e.default||e,bh()||e.headless){var t=e.name,n=Jt(e),r=t&&!n&&e.init?function(){this._props=[]}:e,s={init:No,render:Uh,add:Lh,kill:eb,modifier:jE,rawVars:0},a={targetTest:0,get:0,getSetter:Nh,aliases:{},register:0};if(Ra(),e!==r){if(hi[t])return;yi(r,yi(wc(e,s),a)),wa(r.prototype,wa(s,wc(e,a))),hi[r.prop=t]=r,e.targetTest&&(nc.push(r),Ah[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}y0(t,r),e.register&&e.register(oi,r,ri)}else z0.push(e)},Dt=255,oo={aqua:[0,Dt,Dt],lime:[0,Dt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Dt],navy:[0,0,128],white:[Dt,Dt,Dt],olive:[128,128,0],yellow:[Dt,Dt,0],orange:[Dt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Dt,0,0],pink:[Dt,192,203],cyan:[0,Dt,Dt],transparent:[Dt,Dt,Dt,0]},wu=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Dt+.5|0},H0=function(e,t,n){var r=e?yr(e)?[e>>16,e>>8&Dt,e&Dt]:0:oo.black,s,a,o,l,c,u,f,d,h,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),oo[e])r=oo[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e="#"+s+s+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&Dt,r&Dt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&Dt,e&Dt]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match($p),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,a=u<=.5?u*(c+1):u+c-u*c,s=u*2-a,r.length>3&&(r[3]*=1),r[0]=wu(l+1/3,s,a),r[1]=wu(l,s,a),r[2]=wu(l-1/3,s,a);else if(~e.indexOf("="))return r=e.match(x0),n&&r.length<4&&(r[3]=1),r}else r=e.match($p)||oo.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/Dt,a=r[1]/Dt,o=r[2]/Dt,f=Math.max(s,a,o),d=Math.min(s,a,o),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(a-o)/h+(a<o?6:0):f===a?(o-s)/h+2:(s-a)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),n&&r.length<4&&(r[3]=1),r},G0=function(e){var t=[],n=[],r=-1;return e.split(Wr).forEach(function(s){var a=s.match(fa)||[];t.push.apply(t,a),n.push(r+=a.length+1)}),t.c=n,t},em=function(e,t,n){var r="",s=(e+r).match(Wr),a=t?"hsla(":"rgba(",o=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=H0(d,t,1))&&a+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=G0(e),l=n.c,l.join(r)!==u.c.join(r)))for(c=e.replace(Wr,"1").split(fa),f=c.length-1;o<f;o++)r+=c[o]+(~l.indexOf(o)?s.shift()||a+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(Wr),f=c.length-1;o<f;o++)r+=c[o]+s[o];return r+c[f]},Wr=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in oo)i+="|"+e+"\\b";return new RegExp(i+")","gi")}(),BE=/hsl[a]?\(/,V0=function(e){var t=e.join(" "),n;if(Wr.lastIndex=0,Wr.test(t))return n=BE.test(t),e[1]=em(e[1],n),e[0]=em(e[0],n,G0(e[1])),!0},Oo,mi=function(){var i=Date.now,e=500,t=33,n=i(),r=n,s=1e3/240,a=s,o=[],l,c,u,f,d,h,_=function x(p){var m=i()-r,v=p===!0,b,S,E,w;if((m>e||m<0)&&(n+=m-t),r+=m,E=r-n,b=E-a,(b>0||v)&&(w=++f.frame,d=E-f.time*1e3,f.time=E=E/1e3,a+=b+(b>=s?0:s-b),S=1),v||(l=c(x)),S)for(h=0;h<o.length;h++)o[h](E,d,w,p)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){S0&&(!zf&&bh()&&(qi=zf=window,wh=qi.document||{},Mi.gsap=oi,(qi.gsapVersions||(qi.gsapVersions=[])).push(oi.version),M0(Ec||qi.GreenSockGlobals||!qi.gsap&&qi||{}),z0.forEach(k0)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,a-f.time*1e3+1|0)},Oo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Oo=0,c=No},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),a=f.time*1e3+s},add:function(p,m,v){var b=m?function(S,E,w,g){p(S,E,w,g),f.remove(b)}:p;return f.remove(p),o[v?"unshift":"push"](b),Ra(),b},remove:function(p,m){~(m=o.indexOf(p))&&o.splice(m,1)&&h>=m&&h--},_listeners:o},f}(),Ra=function(){return!Oo&&mi.wake()},_t={},zE=/^[\d.\-M][\d.\-,\s]/,kE=/["']/g,HE=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),r=n[0],s=1,a=n.length,o,l,c;s<a;s++)l=n[s],o=s!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),t[r]=isNaN(c)?c.replace(kE,"").trim():+c,r=l.substr(o+1).trim();return t},GE=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<n?e.indexOf(")",n+1):n)},VE=function(e){var t=(e+"").split("("),n=_t[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[HE(t[1])]:GE(e).split(",").map(T0)):_t._CE&&zE.test(e)?_t._CE("",e):n},WE=function(e){return function(t){return 1-e(1-t)}},Rs=function(e,t){return e&&(Jt(e)?e:_t[e]||VE(e))||t},Vs=function(e,t,n,r){n===void 0&&(n=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:r},a;return ii(e,function(o){_t[o]=Mi[o]=s,_t[a=o.toLowerCase()]=n;for(var l in s)_t[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=_t[o+"."+l]=s[l]}),s},W0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Tu=function i(e,t,n){var r=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),a=s/Bf*(Math.asin(1/r)||0),o=function(u){return u===1?1:r*Math.pow(2,-10*u)*pE((u-a)*s)+1},l=e==="out"?o:e==="in"?function(c){return 1-o(1-c)}:W0(o);return s=Bf/s,l.config=function(c,u){return i(e,c,u)},l},Au=function i(e,t){t===void 0&&(t=1.70158);var n=function(a){return a?--a*a*((t+1)*a+t)+1:0},r=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:W0(n);return r.config=function(s){return i(e,s)},r};ii("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,e){var t=e<5?e+1:e;Vs(i+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});_t.Linear.easeNone=_t.none=_t.Linear.easeIn;Vs("Elastic",Tu("in"),Tu("out"),Tu());(function(i,e){var t=1/e,n=2*t,r=2.5*t,s=function(o){return o<t?i*o*o:o<n?i*Math.pow(o-1.5/e,2)+.75:o<r?i*(o-=2.25/e)*o+.9375:i*Math.pow(o-2.625/e,2)+.984375};Vs("Bounce",function(a){return 1-s(1-a)},s)})(7.5625,2.75);Vs("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Vs("Circ",function(i){return-(_0(1-i*i)-1)});Vs("Sine",function(i){return i===1?1:-hE(i*fE)+1});Vs("Back",Au("in"),Au("out"),Au());_t.SteppedEase=_t.steps=Mi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+(t?0:1),s=t?1:0,a=1-En;return function(o){return((r*el(0,a,o)|0)+s)*n}}};Do.ease=_t["quad.out"];ii("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Rh+=i+","+i+"Params,"});var X0=function(e,t){this.id=dE++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:b0,this.set=t?t.getSetter:Nh},Fo=function(){function i(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Aa(this,+t.duration,1,1),this.data=t.data,zt&&(this._ctx=zt,zt.data.push(this)),Oo||mi.wake()}var e=i.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Aa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,r){if(Ra(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(su(this,n),!s._dp||s.parent||C0(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Ki(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===En||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),w0(this,n,r)),this},e.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Jp(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},e.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Jp(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Ta(this._tTime,s)+1:1},e.timeScale=function(n,r){if(!arguments.length)return this._rts===-1e-8?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Tc(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-1e-8?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||s>0&&s<o)&&this.totalTime(el(-Math.abs(this._delay),o,s),r!==!1),ru(this),bE(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Ra(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==En,a;if(s)for(this._tTime-=En,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=r+En){s=!1;break}a=a._next}this.totalTime(r,s)}return this},e.startTime=function(n){if(arguments.length){this._start=Gt(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&Ki(r,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ni(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Tc(r.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=SE);var r=Tn;return Tn=n,Ph(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Tn=r,this},e.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Qp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Qp(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,r){return this.totalTime(bi(this,n),ni(r))},e.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,ni(r)),this._dur||(this._zTime=-1e-8),this},e.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},e.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-1e-8:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-1e-8,this},e.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-En)},e.eventCallback=function(n,r,s){var a=this.vars;return arguments.length>1?(r?(a[n]=r,s&&(a[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete a[n],this):a[n]},e.then=function(n){var r=this,s=r._prom;return new Promise(function(a){var o=Jt(n)?n:A0,l=function(){var u=r.then;r.then=null,s&&s(),Jt(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=u),a(o),r.then=u};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},e.kill=function(){ao(this)},i}();yi(Fo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-1e-8,_prom:0,_ps:!1,_rts:1});var Jn=function(i){m0(e,i);function e(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ni(n.sortChildren),Vt&&Ki(n.parent||Vt,dr(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&P0(dr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,a){return vo(0,arguments,this),this},t.from=function(r,s,a){return vo(1,arguments,this),this},t.fromTo=function(r,s,a,o){return vo(2,arguments,this),this},t.set=function(r,s,a){return s.duration=0,s.parent=this,xo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new on(r,s,bi(this,a),1),this},t.call=function(r,s,a){return Ki(this,on.delayedCall(0,r,s),a)},t.staggerTo=function(r,s,a,o,l,c,u){return a.duration=s,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=u,a.parent=this,new on(r,a,bi(this,l)),this},t.staggerFrom=function(r,s,a,o,l,c,u){return a.runBackwards=1,xo(a).immediateRender=ni(a.immediateRender),this.staggerTo(r,s,a,o,l,c,u)},t.staggerFromTo=function(r,s,a,o,l,c,u,f){return o.startAt=a,xo(o).immediateRender=ni(o.immediateRender),this.staggerTo(r,s,o,l,c,u,f)},t.render=function(r,s,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:Gt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,_,x,p,m,v,b,S,E,w,g;if(this!==Vt&&u>l&&r>=0&&(u=l),u!==this._tTime||a||f){if(o!==this._time&&c&&(u+=this._time-o,r+=this._time-o),d=u,S=this._start,b=this._ts,m=!b,f&&(c||(o=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,a);if(d=Gt(u%p),u===l?(x=this._repeat,d=c):(E=Gt(u/p),x=~~E,x&&x===E&&(d=c,x--),d>c&&(d=c)),E=Ta(this._tTime,p),!o&&this._tTime&&E!==x&&this._tTime-E*p-this._dur<=0&&(E=x),w&&x&1&&(d=c-d,g=1),x!==E&&!this._lock){var y=w&&E&1,P=y===(w&&x&1);if(x<E&&(y=!y),o=y?0:u%c?c:u,this._lock=1,this.render(o||(g?0:Gt(x*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&gi(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,E=x),o&&o!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,o=y?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=RE(this,Gt(o),Gt(d)),v&&(u-=d-(d=v._start))),this._tTime=u,this._time=d,this._act=!!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,o=0),!o&&u&&c&&!s&&!E&&(gi(this,"onStart"),this._tTime!==u))return this;if(d>=o&&r>=0)for(h=this._first;h;){if(_=h._next,(h._act||d>=h._start)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,a),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=-1e-8);break}}h=_}else{h=this._last;for(var R=r<0?r:d;h;){if(_=h._prev,(h._act||R<=h._end)&&h._ts&&v!==h){if(h.parent!==this)return this.render(r,s,a);if(h.render(h._ts>0?(R-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(R-h._start)*h._ts,s,a||Tn&&Ph(h)),d!==this._time||!this._ts&&!m){v=0,_&&(u+=this._zTime=R?-1e-8:En);break}}h=_}}if(v&&!s&&(this.pause(),v.render(d>=o?0:-1e-8)._zTime=d>=o?1:-1,this._ts))return this._start=S,ru(this),this.render(r,s,a);this._onUpdate&&!s&&gi(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&o)&&(S===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Kr(this,1),!s&&!(r<0&&!o)&&(u||o||!l)&&(gi(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var a=this;if(yr(s)||(s=bi(this,s,r)),!(r instanceof Fo)){if(zn(r))return r.forEach(function(o){return a.add(o,s)}),this;if(Sn(r))return this.addLabel(r,s);if(Jt(r))r=on.delayedCall(0,r);else return this}return this!==r?Ki(this,r,s):this},t.getChildren=function(r,s,a,o){r===void 0&&(r=!0),s===void 0&&(s=!0),a===void 0&&(a=!0),o===void 0&&(o=-1e8);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof on?s&&l.push(c):(a&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,a)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),a=s.length;a--;)if(s[a].vars.id===r)return s[a]},t.remove=function(r){return Sn(r)?this.removeLabel(r):Jt(r)?this.killTweensOf(r):(r.parent===this&&iu(this,r),r===this._recent&&(this._recent=this._last),As(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Gt(mi.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=bi(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,a){var o=on.delayedCall(0,s||No,a);return o.data="isPause",this._hasPause=1,Ki(this,o,bi(this,r))},t.removePause=function(r){var s=this._first;for(r=bi(this,r);s;)s._start===r&&s.data==="isPause"&&Kr(s),s=s._next},t.killTweensOf=function(r,s,a){for(var o=this.getTweensOf(r,a),l=o.length;l--;)Or!==o[l]&&o[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var a=[],o=Ri(r),l=this._first,c=yr(s),u;l;)l instanceof on?ME(l._targets,o)&&(c?(!Or||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&a.push(l):(u=l.getTweensOf(o,s)).length&&a.push.apply(a,u),l=l._next;return a},t.tweenTo=function(r,s){s=s||{};var a=this,o=bi(a,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,_=on.to(a,yi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||En,onStart:function(){if(a.pause(),!h){var p=s.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());_._dur!==p&&Aa(_,p,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,f||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(r,s,a){return this.tweenTo(s,yi({startAt:{time:bi(this,r)}},a))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),jp(this,bi(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),jp(this,bi(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+En)},t.shiftChildren=function(r,s,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(r=Gt(r);o;)o._start>=a&&(o._start+=r,o._end+=r),o=o._next;if(s)for(c in l)l[c]>=a&&(l[c]+=r);return As(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,a;s;)a=s._next,this.remove(s),s=a;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),As(this)},t.totalDuration=function(r){var s=0,a=this,o=a._last,l=er,c,u,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-r:r));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),u=o._start,u>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,Ki(a,o,u-o._delay,1)._lock=0):l=u,u<0&&o._ts&&(s-=u,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=Gt(u/a._ts),a._time-=u,a._tTime-=u),a.shiftChildren(-u,!1,-1/0),l=0),o._end>s&&o._ts&&(s=o._end),o=c;Aa(a,a===Vt&&a._time>s?a._time:s,1,1),a._dirty=0}return a._tDur},e.updateRoot=function(r){if(Vt._ts&&(w0(Vt,Tc(r,Vt)),E0=mi.frame),mi.frame>=Kp){Kp+=Si.autoSleep||120;var s=Vt._first;if((!s||!s._ts)&&Si.autoSleep&&mi._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||mi.sleep()}}},e}(Fo);yi(Jn.prototype,{_lock:0,_hasPause:0,_forcing:0});var XE=function(e,t,n,r,s,a,o){var l=new ri(this._pt,e,t,0,1,Z0,null,s),c=0,u=0,f,d,h,_,x,p,m,v;for(l.b=n,l.e=r,n+="",r+="",(m=~r.indexOf("random("))&&(r=Uo(r)),a&&(v=[n,r],a(v,e,t),n=v[0],r=v[1]),d=n.match(Eu)||[];f=Eu.exec(r);)_=f[0],x=r.substring(c,f.index),h?h=(h+1)%5:x.substr(-5)==="rgba("&&(h=1),_!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:_.charAt(1)==="="?pa(p,_)-p:parseFloat(_)-p,m:h&&h<4?Math.round:0},c=Eu.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=o,(v0.test(r)||m)&&(l.e=0),this._pt=l,l},Lh=function(e,t,n,r,s,a,o,l,c,u){Jt(r)&&(r=r(s||0,e,a));var f=e[t],d=n!=="get"?n:Jt(f)?c?e[t.indexOf("set")||!Jt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=Jt(f)?c?ZE:$0:Ih,_;if(Sn(r)&&(~r.indexOf("random(")&&(r=Uo(r)),r.charAt(1)==="="&&(_=pa(d,r)+(Un(d)||0),(_||_===0)&&(r=_))),!u||d!==r||Xf)return!isNaN(d*r)&&r!==""?(_=new ri(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?QE:K0,0,h),c&&(_.fp=c),o&&_.modifier(o,this,e),this._pt=_):(!f&&!(t in e)&&Th(t,r),XE.call(this,e,t,d,r,h,l||Si.stringFilter,c))},qE=function(e,t,n,r,s){if(Jt(e)&&(e=So(e,s,t,n,r)),!ir(e)||e.style&&e.nodeType||zn(e)||g0(e))return Sn(e)?So(e,s,t,n,r):e;var a={},o;for(o in e)a[o]=So(e[o],s,t,n,r);return a},q0=function(e,t,n,r,s,a){var o,l,c,u;if(hi[e]&&(o=new hi[e]).init(s,o.rawVars?t[e]:qE(t[e],r,s,a,n),n,r,a)!==!1&&(n._pt=l=new ri(n._pt,s,e,0,1,o.render,o,0,o.priority),n!==da))for(c=n._ptLookup[n._targets.indexOf(s)],u=o._props.length;u--;)c[o._props[u]]=l;return o},Or,Xf,Dh=function i(e,t,n){var r=e.vars,s=r.ease,a=r.startAt,o=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,_=e._dur,x=e._startAt,p=e._targets,m=e.parent,v=m&&m.data==="nested"?m.vars.targets:p,b=e._overwrite==="auto"&&!yh,S=e.timeline,E=r.easeReverse||f,w,g,y,P,R,I,L,H,D,B,V,O,ee;if(S&&(!d||!s)&&(s="none"),e._ease=Rs(s,Do.ease),e._rEase=E&&(Rs(E)||e._ease),e._from=!S&&!!r.runBackwards,e._from&&(e.ratio=1),!S||d&&!r.stagger){if(H=p[0]?Ts(p[0]).harness:0,O=H&&r[H.prop],w=wc(r,Ah),x&&(x._zTime<0&&x.progress(1),t<0&&u&&o&&!h?x.render(-1,!0):x.revert(u&&_?tc:vE),x._lazy=0),a){if(Kr(e._startAt=on.set(p,yi({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!x&&ni(l),startAt:null,delay:0,onUpdate:c&&function(){return gi(e,"onUpdate")},stagger:0},a))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn||!o&&!h)&&e._startAt.revert(tc),o&&_&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&_&&!x){if(t&&(o=!1),y=yi({overwrite:!1,data:"isFromStart",lazy:o&&!x&&ni(l),immediateRender:o,stagger:0,parent:m},w),O&&(y[H.prop]=O),Kr(e._startAt=on.set(p,y)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn?e._startAt.revert(tc):e._startAt.render(-1,!0)),e._zTime=t,!o)i(e._startAt,En,En);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&ni(l)||l&&!_,g=0;g<p.length;g++){if(R=p[g],L=R._gsap||Ch(p)[g]._gsap,e._ptLookup[g]=B={},kf[L.id]&&Vr.length&&bc(),V=v===p?g:v.indexOf(R),H&&(D=new H).init(R,O||w,e,V,v)!==!1&&(e._pt=P=new ri(e._pt,R,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(G){B[G]=P}),D.priority&&(I=1)),!H||O)for(y in w)hi[y]&&(D=q0(y,w,e,V,R,v))?D.priority&&(I=1):B[y]=P=Lh.call(e,R,y,"get",w[y],V,v,0,r.stringFilter);e._op&&e._op[g]&&e.kill(R,e._op[g]),b&&e._pt&&(Or=e,Vt.killTweensOf(R,B,e.globalTime(t)),ee=!e.parent,Or=0),e._pt&&l&&(kf[L.id]=1)}I&&J0(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ee,d&&t<=0&&S.render(er,!0,!0)},YE=function(e,t,n,r,s,a,o,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Xf=1,e.vars[t]="+=0",Dh(e,o),Xf=0,l?Io(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+a*u.c,u.c=n-u.s,f.e&&(f.e=jt(n)+Un(f.e)),f.b&&(f.b=u.s+Un(f.b))},$E=function(e,t){var n=e[0]?Ts(e[0]).harness:0,r=n&&n.aliases,s,a,o,l;if(!r)return t;s=wa({},t);for(a in r)if(a in s)for(l=r[a].split(","),o=l.length;o--;)s[l[o]]=s[a];return s},KE=function(e,t,n,r){var s=t.ease||r||"power1.inOut",a,o;if(zn(t))o=n[e]||(n[e]=[]),t.forEach(function(l,c){return o.push({t:c/(t.length-1)*100,v:l,e:s})});else for(a in t)o=n[a]||(n[a]=[]),a==="ease"||o.push({t:parseFloat(e),v:t[a],e:s})},So=function(e,t,n,r,s){return Jt(e)?e.call(t,n,r,s):Sn(e)&&~e.indexOf("random(")?Uo(e):e},Rc=Rh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Y0={};ii(Rc+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Y0[i]=1});Rc=Rc.split(",");var on=function(i){m0(e,i);function e(n,r,s,a){var o;typeof r=="number"&&(s.duration=r,r=s,s=null),o=i.call(this,a?r:xo(r))||this;var l=o.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,_=l.keyframes,x=l.defaults,p=l.scrollTrigger,m=r.parent||Vt,v=(zn(n)||g0(n)?yr(n[0]):"length"in r)?[n]:Ri(n),b,S,E,w,g,y,P,R;if(o._targets=v.length?Ch(v):Io("GSAP target "+n+" not found. https://gsap.com",!Si.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=h,_||d||dl(c)||dl(u)){r=o.vars;var I=r.easeReverse||r.yoyoEase;if(b=o.timeline=new Jn({data:"nested",defaults:x||{},targets:m&&m.data==="nested"?m.vars.targets:v}),b.kill(),b.parent=b._dp=dr(o),b._start=0,d||dl(c)||dl(u)){if(w=v.length,P=d&&N0(d),ir(d))for(g in d)~Rc.indexOf(g)&&(R||(R={}),R[g]=d[g]);for(S=0;S<w;S++)E=wc(r,Y0),E.stagger=0,I&&(E.easeReverse=I),R&&wa(E,R),y=v[S],E.duration=+So(c,dr(o),S,y,v),E.delay=(+So(u,dr(o),S,y,v)||0)-o._delay,!d&&w===1&&E.delay&&(o._delay=u=E.delay,o._start+=u,E.delay=0),b.to(y,E,P?P(S,y,v):0),b._ease=_t.none;b.duration()?c=u=0:o.timeline=0}else if(_){xo(yi(b.vars.defaults,{ease:"none"})),b._ease=Rs(_.ease||r.ease||"none");var L=0,H,D,B;if(zn(_))_.forEach(function(V){return b.to(v,V,">")}),b.duration();else{E={};for(g in _)g==="ease"||g==="easeEach"||KE(g,_[g],E,_.easeEach);for(g in E)for(H=E[g].sort(function(V,O){return V.t-O.t}),L=0,S=0;S<H.length;S++)D=H[S],B={ease:D.e,duration:(D.t-(S?H[S-1].t:0))/100*c},B[g]=D.v,b.to(v,B,L),L+=B.duration;b.duration()<c&&b.to({},{duration:c-b.duration()})}}c||o.duration(c=b.duration())}else o.timeline=0;return h===!0&&!yh&&(Or=dr(o),Vt.killTweensOf(v),Or=0),Ki(m,dr(o),s),r.reversed&&o.reverse(),r.paused&&o.paused(!0),(f||!c&&!_&&o._start===Gt(m._time)&&ni(f)&&wE(dr(o))&&m.data!=="nested")&&(o._tTime=-1e-8,o.render(Math.max(0,-u)||0)),p&&P0(dr(o),p),o}var t=e.prototype;return t.render=function(r,s,a){var o=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-En&&!u?l:r<En?0:r,d,h,_,x,p,m,v,b;if(!c)AE(this,r,s,a);else if(f!==this._tTime||!r||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=f,b=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+r,s,a);if(d=Gt(f%x),f===l?(_=this._repeat,d=c):(p=Gt(f/x),_=~~p,_&&_===p?(d=c,_--):d>c&&(d=c)),m=this._yoyo&&_&1,m&&(d=c-d),p=Ta(this._tTime,x),d===o&&!a&&this._initted&&_===p)return this._tTime=f,this;_!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&d!==x&&this._initted&&(this._lock=a=1,this.render(Gt(x*_),!0).invalidate()._lock=0)}if(!this._initted){if(L0(this,u?r:d,a,s,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(r,s,a)}if(this._rEase){var S=d<o;if(S!==this._inv){var E=S?o:c-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=E?(S?-1:1)/E:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(d/c);if(this._from&&(this.ratio=v=1-v),this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!s&&!p&&(gi(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(v,h.d),h=h._next;b&&b.render(r<0?r:b._dur*b._ease(d/this._dur),s,a)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&Hf(this,r,s,a),gi(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&gi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&Hf(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Kr(this,1),!s&&!(u&&!o)&&(f||o||m)&&(gi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,a,o,l){Oo||mi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Dh(this,c),u=this._ease(c/this._dur),YE(this,r,s,a,o,u,c,l)?this.resetTo(r,s,a,o,1):(su(this,0),this.parent||R0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?ao(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Tn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Or&&Or.vars.overwrite!==!0)._first||ao(this),this.parent&&a!==this.timeline.totalDuration()&&Aa(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=r?Ri(r):o,c=this._ptLookup,u=this._pt,f,d,h,_,x,p,m;if((!s||s==="all")&&EE(o,l))return s==="all"&&(this._pt=0),ao(this);for(f=this._op=this._op||[],s!=="all"&&(Sn(s)&&(x={},ii(s,function(v){return x[v]=1}),s=x),s=$E(o,s)),m=o.length;m--;)if(~l.indexOf(o[m])){d=c[m],s==="all"?(f[m]=s,_=d,h={}):(h=f[m]=f[m]||{},_=s);for(x in _)p=d&&d[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&iu(this,p,"_pt"),delete d[x]),h!=="all"&&(h[x]=1)}return this._initted&&!this._pt&&u&&ao(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return vo(1,arguments)},e.delayedCall=function(r,s,a,o){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},e.fromTo=function(r,s,a){return vo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,a){return Vt.killTweensOf(r,s,a)},e}(Fo);yi(on.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ii("staggerTo,staggerFrom,staggerFromTo",function(i){on[i]=function(){var e=new Jn,t=Gf.call(arguments,0);return t.splice(i==="staggerFromTo"?5:4,0,0),e[i].apply(e,t)}});var Ih=function(e,t,n){return e[t]=n},$0=function(e,t,n){return e[t](n)},ZE=function(e,t,n,r){return e[t](r.fp,n)},JE=function(e,t,n){return e.setAttribute(t,n)},Nh=function(e,t){return Jt(e[t])?$0:Eh(e[t])&&e.setAttribute?JE:Ih},K0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},QE=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Z0=function(e,t){var n=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},Uh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},jE=function(e,t,n,r){for(var s=this._pt,a;s;)a=s._next,s.p===r&&s.modifier(e,t,n),s=a},eb=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?iu(this,t,"_pt"):t.dep||(n=1),t=r;return!n},tb=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},J0=function(e){for(var t=e._pt,n,r,s,a;t;){for(n=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=s},ri=function(){function i(t,n,r,s,a,o,l,c,u){this.t=n,this.s=s,this.c=a,this.p=r,this.r=o||K0,this.d=l||this,this.set=c||Ih,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=i.prototype;return e.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=tb,this.m=n,this.mt=s,this.tween=r},i}();ii(Rh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(i){return Ah[i]=1});Mi.TweenMax=Mi.TweenLite=on;Mi.TimelineLite=Mi.TimelineMax=Jn;Vt=new Jn({sortChildren:!1,defaults:Do,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=V0;var Cs=[],ic={},nb=[],tm=0,ib=0,Ru=function(e){return(ic[e]||nb).map(function(t){return t()})},Bo=function(){var e=Date.now(),t=[];e-tm>2&&(Ru("matchMediaInit"),Cs.forEach(function(n){var r=n.queries,s=n.conditions,a,o,l,c;for(o in r)a=qi.matchMedia(r[o]).matches,a&&(l=1),a!==s[o]&&(s[o]=a,c=1);c&&(n.revert(),l&&t.push(n))}),Ru("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),tm=e,Ru("matchMedia"))},Q0=function(){function i(t,n){this.selector=n&&Vf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=ib++,t&&this.add(t)}var e=i.prototype;return e.add=function(n,r,s){Jt(n)&&(s=r,r=n,n=Jt);var a=this,o=function(){var c=zt,u=a.selector,f;return c&&c!==a&&c.data.push(a),s&&(a.selector=Vf(s)),zt=a,f=r.apply(a,arguments),Jt(f)&&a._r.push(f),zt=c,a.selector=u,a.isReverted=!1,f};return a.last=o,n===Jt?o(a,function(l){return a.add(null,l)}):n?a[n]=o:o},e.ignore=function(n){var r=zt;zt=null,n(this),zt=r},e.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof on&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,r){var s=this;if(n?function(){for(var o=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return o.splice(o.indexOf(u),1)}));for(o.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Jn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof on)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0}():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),r){for(var a=Cs.length;a--;)Cs[a].id===this.id&&Cs.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(Bo):o.removeEventListener("change",Bo)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},i}(),rb=function(){function i(t){this.contexts=[],this.scope=t,zt&&zt.data.push(this)}var e=i.prototype;return e.add=function(n,r,s){ir(n)||(n={matches:n});var a=new Q0(0,s||this.scope),o=a.conditions={},l,c,u;zt&&!a.selector&&(a.selector=zt.selector),this.contexts.push(a),r=a.add("onMatch",r),a.queries=n;for(c in n)c==="all"?u=1:(l=qi.matchMedia(n[c]),l&&(Cs.indexOf(a)<0&&Cs.push(a),(o[c]=l.matches)&&(u=1),l.addListener?l.addListener(Bo):l.addEventListener("change",Bo),(a._mqs||(a._mqs=[])).push(l)));return u&&r(a,function(f){return a.add(null,f)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),Cc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(r){return k0(r)})},timeline:function(e){return new Jn(e)},getTweensOf:function(e,t){return Vt.getTweensOf(e,t)},getProperty:function(e,t,n,r){Sn(e)&&(e=Ri(e)[0]);var s=Ts(e||{}).get,a=n?A0:T0;return n==="native"&&(n=""),e&&(t?a((hi[t]&&hi[t].get||s)(e,t,n,r)):function(o,l,c){return a((hi[o]&&hi[o].get||s)(e,o,l,c))})},quickSetter:function(e,t,n){if(e=Ri(e),e.length>1){var r=e.map(function(u){return oi.quickSetter(u,t,n)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var a=hi[t],o=Ts(e),l=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(u){var f=new a;da._pt=0,f.init(e,n?u+n:u,da,0,[e]),f.render(1,f),da._pt&&Uh(1,da)}:o.set(e,l);return a?c:function(u){return c(e,l,n?u+n:u,o,1)}},quickTo:function(e,t,n){var r,s=oi.to(e,yi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),a=function(l,c,u){return s.resetTo(t,l,c,u)};return a.tween=s,a},isTweening:function(e){return Vt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Rs(e.ease,Do.ease)),Zp(Do,e||{})},config:function(e){return Zp(Si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,s=e.defaults,a=e.extendTimeline;(r||"").split(",").forEach(function(o){return o&&!hi[o]&&!Mi[o]&&Io(t+" effect requires "+o+" plugin.")}),bu[t]=function(o,l,c){return n(Ri(o),yi(l||{},s),c)},a&&(Jn.prototype[t]=function(o,l,c){return this.add(bu[t](o,ir(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){_t[e]=Rs(t)},parseEase:function(e,t){return arguments.length?Rs(e,t):_t},getById:function(e){return Vt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Jn(e),r,s;for(n.smoothChildTiming=ni(e.smoothChildTiming),Vt.remove(n),n._dp=0,n._time=n._tTime=Vt._time,r=Vt._first;r;)s=r._next,(t||!(!r._dur&&r instanceof on&&r.vars.onComplete===r._targets[0]))&&Ki(n,r,r._start-r._delay),r=s;return Ki(Vt,n,0),n},context:function(e,t){return e?new Q0(e,t):zt},matchMedia:function(e){return new rb(e)},matchMediaRefresh:function(){return Cs.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||Bo()},addEventListener:function(e,t){var n=ic[e]||(ic[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ic[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:UE,wrapYoyo:OE,distribute:N0,random:O0,snap:U0,normalize:NE,getUnit:Un,clamp:PE,splitColor:H0,toArray:Ri,selector:Vf,mapRange:B0,pipe:DE,unitize:IE,interpolate:FE,shuffle:I0},install:M0,effects:bu,ticker:mi,updateRoot:Jn.updateRoot,plugins:hi,globalTimeline:Vt,core:{PropTween:ri,globals:y0,Tween:on,Timeline:Jn,Animation:Fo,getCache:Ts,_removeLinkedListItem:iu,reverting:function(){return Tn},context:function(e){return e&&zt&&(zt.data.push(e),e._ctx=zt),zt},suppressOverwrites:function(e){return yh=e}}};ii("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Cc[i]=on[i]});mi.add(Jn.updateRoot);da=Cc.to({},{duration:0});var sb=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ab=function(e,t){var n=e._targets,r,s,a;for(r in t)for(s=n.length;s--;)a=e._ptLookup[s][r],a&&(a=a.d)&&(a._pt&&(a=sb(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[s],r))},Cu=function(e,t){return{name:e,headless:1,rawVars:1,init:function(r,s,a){a._onInit=function(o){var l,c;if(Sn(s)&&(l={},ii(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}ab(o,s)}}}},oi=Cc.registerPlugin({name:"attr",init:function(e,t,n,r,s){var a,o,l;this.tween=n;for(a in t)l=e.getAttribute(a)||"",o=this.add(e,"setAttribute",(l||0)+"",t[a],r,s,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)Tn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Cu("roundProps",Wf),Cu("modifiers"),Cu("snap",U0))||Cc;on.version=Jn.version=oi.version="3.15.1";S0=1;bh()&&Ra();_t.Power0;_t.Power1;_t.Power2;_t.Power3;_t.Power4;_t.Linear;_t.Quad;_t.Cubic;_t.Quart;_t.Quint;_t.Strong;_t.Elastic;_t.Back;_t.SteppedEase;_t.Bounce;_t.Sine;_t.Expo;_t.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var nm,Fr,ma,Oh,vs,im,Fh,ob=function(){return typeof window<"u"},Er={},ps=180/Math.PI,_a=Math.PI/180,Xs=Math.atan2,rm=1e8,Bh=/([A-Z])/g,lb=/(left|right|width|margin|padding|x)/i,cb=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ub=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},fb=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},db=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hb=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},j0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ex=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},pb=function(e,t,n){return e.style[t]=n},mb=function(e,t,n){return e.style.setProperty(t,n)},_b=function(e,t,n){return e._gsap[t]=n},gb=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},xb=function(e,t,n,r,s){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(s,a)},vb=function(e,t,n,r,s){var a=e._gsap;a[t]=n,a.renderTransform(s,a)},Wt="transform",si=Wt+"Origin",Sb=function i(e,t){var n=this,r=this.target,s=r.style,a=r._gsap;if(e in Er&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Zi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=hr(r,o)}):this.tfm[e]=a.x?a[e]:hr(r,e),e===si&&(this.tfm.zOrigin=a.zOrigin);else return Zi.transform.split(",").forEach(function(o){return i.call(n,o,t)});if(this.props.indexOf(Wt)>=0)return;a.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(si,t,"")),e=Wt}(s||t)&&this.props.push(e,t,s[e])},tx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Mb=function(){var e=this.props,t=this.target,n=t.style,r=t._gsap,s,a;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Bh,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=Fh(),(!s||!s.isStart)&&!n[Wt]&&(tx(n),r.zOrigin&&n[si]&&(n[si]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},nx=function(e,t){var n={target:e,props:[],revert:Mb,save:Sb};return e._gsap||oi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return n.save(r)}),n},ix,Yf=function(e,t){var n=Fr.createElementNS?Fr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Fr.createElement(e);return n&&n.style?n:Fr.createElement(e)},xi=function i(e,t,n){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(Bh,"-$1").toLowerCase())||r.getPropertyValue(t)||!n&&i(e,Ca(t)||t,1)||""},sm="O,Moz,ms,Ms,Webkit".split(","),Ca=function(e,t,n){var r=t||vs,s=r.style,a=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(sm[a]+e in s););return a<0?null:(a===3?"ms":a>=0?sm[a]:"")+e},$f=function(){ob()&&window.document&&(nm=window,Fr=nm.document,ma=Fr.documentElement,vs=Yf("div")||{style:{}},Yf("div"),Wt=Ca(Wt),si=Wt+"Origin",vs.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ix=!!Ca("perspective"),Fh=oi.core.reverting,Oh=1)},am=function(e){var t=e.ownerSVGElement,n=Yf("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),s;r.style.display="block",n.appendChild(r),ma.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),ma.removeChild(n),s},om=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rx=function(e){var t,n;try{t=e.getBBox()}catch{t=am(e),n=1}return t&&(t.width||t.height)||n||(t=am(e)),t&&!t.width&&!t.x&&!t.y?{x:+om(e,["x","cx","x1"])||0,y:+om(e,["y","cy","y1"])||0,width:0,height:0}:t},sx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&rx(e))},Zr=function(e,t){if(t){var n=e.style,r;t in Er&&t!==si&&(t=Wt),n.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(r==="--"?t:t.replace(Bh,"-$1").toLowerCase())):n.removeAttribute(t)}},Br=function(e,t,n,r,s,a){var o=new ri(e._pt,t,n,0,1,a?ex:j0);return e._pt=o,o.b=r,o.e=s,e._props.push(n),o},lm={deg:1,rad:1,turn:1},yb={grid:1,flex:1},Jr=function i(e,t,n,r){var s=parseFloat(n)||0,a=(n+"").trim().substr((s+"").length)||"px",o=vs.style,l=lb.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",_,x,p,m;if(r===a||!s||lm[r]||lm[a])return s;if(a!=="px"&&!d&&(s=i(e,t,n,"px")),m=e.getCTM&&sx(e),(h||a==="%")&&(Er[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],jt(h?s/_*f:s/100*_);if(o[l?"width":"height"]=f+(d?a:r),x=r!=="rem"&&~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(x=(e.ownerSVGElement||{}).parentNode),(!x||x===Fr||!x.appendChild)&&(x=Fr.body),p=x._gsap,p&&h&&p.width&&l&&p.time===mi.time&&!p.uncache)return jt(s/p.width*f);if(h&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=f+r,_=e[u],v?e.style[t]=v:Zr(e,t)}else(h||a==="%")&&!yb[xi(x,"display")]&&(o.position=xi(e,"position")),x===e&&(o.position="static"),x.appendChild(vs),_=vs[u],x.removeChild(vs),o.position="absolute";return l&&h&&(p=Ts(x),p.time=mi.time,p.width=x[u]),jt(d?_*s/f:_&&s?f/_*s:0)},hr=function(e,t,n,r){var s;return Oh||$f(),t in Zi&&t!=="transform"&&(t=Zi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Er[t]&&t!=="transform"?(s=ko(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Lc(xi(e,si))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Pc[t]&&Pc[t](e,t,n)||xi(e,t)||b0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Jr(e,t,s,n)+n:s},Eb=function(e,t,n,r){if(!n||n==="none"){var s=Ca(t,e,1),a=s&&xi(e,s,1);a&&a!==n?(t=s,n=a):t==="borderColor"&&(n=xi(e,"borderTopColor"))}var o=new ri(this._pt,e.style,t,0,1,Z0),l=0,c=0,u,f,d,h,_,x,p,m,v,b,S,E;if(o.b=n,o.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=xi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(x=e.style[t],e.style[t]=r,r=xi(e,t)||r,x?e.style[t]=x:Zr(e,t)),u=[n,r],V0(u),n=u[0],r=u[1],d=n.match(fa)||[],E=r.match(fa)||[],E.length){for(;f=fa.exec(r);)p=f[0],v=r.substring(l,f.index),_?_=(_+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(_=1),p!==(x=d[c++]||"")&&(h=parseFloat(x)||0,S=x.substr((h+"").length),p.charAt(1)==="="&&(p=pa(h,p)+S),m=parseFloat(p),b=p.substr((m+"").length),l=fa.lastIndex-b.length,b||(b=b||Si.units[t]||S,l===r.length&&(r+=b,o.e+=b)),S!==b&&(h=Jr(e,t,x,b)||0),o._pt={_next:o._pt,p:v||c===1?v:",",s:h,c:m-h,m:_&&_<4||t==="zIndex"?Math.round:0});o.c=l<r.length?r.substring(l,r.length):""}else o.r=t==="display"&&r==="none"?ex:j0;return v0.test(r)&&(o.e=0),this._pt=o,o},cm={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},bb=function(e){var t=e.split(" "),n=t[0],r=t[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(e=n,n=r,r=e),t[0]=cm[n]||n,t[1]=cm[r]||r,t.join(" ")},wb=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,s=t.u,a=n._gsap,o,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)o=s[c],Er[o]&&(l=1,o=o==="transformOrigin"?si:Wt),Zr(n,o);l&&(Zr(n,Wt),a&&(a.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",ko(n,1),a.uncache=1,tx(r)))}},Pc={clearProps:function(e,t,n,r,s){if(s.data!=="isFromStart"){var a=e._pt=new ri(e._pt,t,n,0,0,wb);return a.u=r,a.pr=-10,a.tween=s,e._props.push(n),1}}},zo=[1,0,0,1,0,0],ax={},ox=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},um=function(e){var t=xi(e,Wt);return ox(t)?zo:t.substr(7).match(x0).map(jt)},zh=function(e,t){var n=e._gsap||Ts(e),r=e.style,s=um(e),a,o,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?zo:s):(s===zo&&!e.offsetParent&&e!==ma&&!n.svg&&(l=r.display,r.display="block",a=e.parentNode,(!a||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,o=e.nextElementSibling,ma.appendChild(e)),s=um(e),l?r.display=l:Zr(e,"display"),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):ma.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Kf=function(e,t,n,r,s,a){var o=e._gsap,l=s||zh(e,!0),c=o.xOrigin||0,u=o.yOrigin||0,f=o.xOffset||0,d=o.yOffset||0,h=l[0],_=l[1],x=l[2],p=l[3],m=l[4],v=l[5],b=t.split(" "),S=parseFloat(b[0])||0,E=parseFloat(b[1])||0,w,g,y,P;n?l!==zo&&(g=h*p-_*x)&&(y=S*(p/g)+E*(-x/g)+(x*v-p*m)/g,P=S*(-_/g)+E*(h/g)-(h*v-_*m)/g,S=y,E=P):(w=rx(e),S=w.x+(~b[0].indexOf("%")?S/100*w.width:S),E=w.y+(~(b[1]||b[0]).indexOf("%")?E/100*w.height:E)),r||r!==!1&&o.smooth?(m=S-c,v=E-u,o.xOffset=f+(m*h+v*x)-m,o.yOffset=d+(m*_+v*p)-v):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=E,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[si]="0px 0px",a&&(Br(a,o,"xOrigin",c,S),Br(a,o,"yOrigin",u,E),Br(a,o,"xOffset",f,o.xOffset),Br(a,o,"yOffset",d,o.yOffset)),e.setAttribute("data-svg-origin",S+" "+E)},ko=function(e,t){var n=e._gsap||new X0(e);if("x"in n&&!t&&!n.uncache)return n;var r=e.style,s=n.scaleX<0,a="px",o="deg",l=getComputedStyle(e),c=xi(e,si)||"0",u,f,d,h,_,x,p,m,v,b,S,E,w,g,y,P,R,I,L,H,D,B,V,O,ee,G,C,K,ye,Ce,$,ue;return u=f=d=x=p=m=v=b=S=0,h=_=1,n.svg=!!(e.getCTM&&sx(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Wt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Wt]!=="none"?l[Wt]:"")),r.scale=r.rotate=r.translate="none"),g=zh(e,n.svg),n.svg&&(n.uncache?(ee=e.getBBox(),c=n.xOrigin-ee.x+"px "+(n.yOrigin-ee.y)+"px",O=""):O=!t&&e.getAttribute("data-svg-origin"),Kf(e,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,g)),E=n.xOrigin||0,w=n.yOrigin||0,g!==zo&&(I=g[0],L=g[1],H=g[2],D=g[3],u=B=g[4],f=V=g[5],g.length===6?(h=Math.sqrt(I*I+L*L),_=Math.sqrt(D*D+H*H),x=I||L?Xs(L,I)*ps:0,v=H||D?Xs(H,D)*ps+x:0,v&&(_*=Math.abs(Math.cos(v*_a))),n.svg&&(u-=E-(E*I+w*H),f-=w-(E*L+w*D))):(ue=g[6],Ce=g[7],C=g[8],K=g[9],ye=g[10],$=g[11],u=g[12],f=g[13],d=g[14],y=Xs(ue,ye),p=y*ps,y&&(P=Math.cos(-y),R=Math.sin(-y),O=B*P+C*R,ee=V*P+K*R,G=ue*P+ye*R,C=B*-R+C*P,K=V*-R+K*P,ye=ue*-R+ye*P,$=Ce*-R+$*P,B=O,V=ee,ue=G),y=Xs(-H,ye),m=y*ps,y&&(P=Math.cos(-y),R=Math.sin(-y),O=I*P-C*R,ee=L*P-K*R,G=H*P-ye*R,$=D*R+$*P,I=O,L=ee,H=G),y=Xs(L,I),x=y*ps,y&&(P=Math.cos(y),R=Math.sin(y),O=I*P+L*R,ee=B*P+V*R,L=L*P-I*R,V=V*P-B*R,I=O,B=ee),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,m=180-m),h=jt(Math.sqrt(I*I+L*L+H*H)),_=jt(Math.sqrt(V*V+ue*ue)),y=Xs(B,V),v=Math.abs(y)>2e-4?y*ps:0,S=$?1/($<0?-$:$):0),n.svg&&(O=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!ox(xi(e,Wt)),O&&e.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(h*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(_*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+a,n.y=f-((n.yPercent=f&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+a,n.z=d+a,n.scaleX=jt(h),n.scaleY=jt(_),n.rotation=jt(x)+o,n.rotationX=jt(p)+o,n.rotationY=jt(m)+o,n.skewX=v+o,n.skewY=b+o,n.transformPerspective=S+a,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(r[si]=Lc(c)),n.xOffset=n.yOffset=0,n.force3D=Si.force3D,n.renderTransform=n.svg?Ab:ix?lx:Tb,n.uncache=0,n},Lc=function(e){return(e=e.split(" "))[0]+" "+e[1]},Pu=function(e,t,n){var r=Un(t);return jt(parseFloat(t)+parseFloat(Jr(e,"x",n+"px",r)))+r},Tb=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,lx(e,t)},os="0deg",Ja="0px",ls=") ",lx=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.z,c=n.rotation,u=n.rotationY,f=n.rotationX,d=n.skewX,h=n.skewY,_=n.scaleX,x=n.scaleY,p=n.transformPerspective,m=n.force3D,v=n.target,b=n.zOrigin,S="",E=m==="auto"&&e&&e!==1||m===!0;if(b&&(f!==os||u!==os)){var w=parseFloat(u)*_a,g=Math.sin(w),y=Math.cos(w),P;w=parseFloat(f)*_a,P=Math.cos(w),a=Pu(v,a,g*P*-b),o=Pu(v,o,-Math.sin(w)*-b),l=Pu(v,l,y*P*-b+b)}p!==Ja&&(S+="perspective("+p+ls),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(E||a!==Ja||o!==Ja||l!==Ja)&&(S+=l!==Ja||E?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+ls),c!==os&&(S+="rotate("+c+ls),u!==os&&(S+="rotateY("+u+ls),f!==os&&(S+="rotateX("+f+ls),(d!==os||h!==os)&&(S+="skew("+d+", "+h+ls),(_!==1||x!==1)&&(S+="scale("+_+", "+x+ls),v.style[Wt]=S||"translate(0, 0)"},Ab=function(e,t){var n=t||this,r=n.xPercent,s=n.yPercent,a=n.x,o=n.y,l=n.rotation,c=n.skewX,u=n.skewY,f=n.scaleX,d=n.scaleY,h=n.target,_=n.xOrigin,x=n.yOrigin,p=n.xOffset,m=n.yOffset,v=n.forceCSS,b=parseFloat(a),S=parseFloat(o),E,w,g,y,P;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_a,c*=_a,E=Math.cos(l)*f,w=Math.sin(l)*f,g=Math.sin(l-c)*-d,y=Math.cos(l-c)*d,c&&(u*=_a,P=Math.tan(c-u),P=Math.sqrt(1+P*P),g*=P,y*=P,u&&(P=Math.tan(u),P=Math.sqrt(1+P*P),E*=P,w*=P)),E=jt(E),w=jt(w),g=jt(g),y=jt(y)):(E=f,y=d,w=g=0),(b&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(b=Jr(h,"x",a,"px"),S=Jr(h,"y",o,"px")),(_||x||p||m)&&(b=jt(b+_-(_*E+x*g)+p),S=jt(S+x-(_*w+x*y)+m)),(r||s)&&(P=h.getBBox(),b=jt(b+r/100*P.width),S=jt(S+s/100*P.height)),P="matrix("+E+","+w+","+g+","+y+","+b+","+S+")",h.setAttribute("transform",P),v&&(h.style[Wt]=P)},Rb=function(e,t,n,r,s){var a=360,o=Sn(s),l=parseFloat(s)*(o&&~s.indexOf("rad")?ps:1),c=l-r,u=r+c+"deg",f,d;return o&&(f=s.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-360)),f==="cw"&&c<0?c=(c+a*rm)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*rm)%a-~~(c/a)*a)),e._pt=d=new ri(e._pt,t,n,r,c,ub),d.e=u,d.u="deg",e._props.push(n),d},fm=function(e,t){for(var n in t)e[n]=t[n];return e},Cb=function(e,t,n){var r=fm({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",a=n.style,o,l,c,u,f,d,h,_;r.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),a[Wt]=t,o=ko(n,1),Zr(n,Wt),n.setAttribute("transform",c)):(c=getComputedStyle(n)[Wt],a[Wt]=t,o=ko(n,1),a[Wt]=c);for(l in Er)c=r[l],u=o[l],c!==u&&s.indexOf(l)<0&&(h=Un(c),_=Un(u),f=h!==_?Jr(n,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new ri(e._pt,o,l,f,d-f,qf),e._pt.u=_||0,e._props.push(l));fm(o,r)};ii("padding,margin,Width,Radius",function(i,e){var t="Top",n="Right",r="Bottom",s="Left",a=(e<3?[t,n,r,s]:[t+s,t+n,r+n,r+s]).map(function(o){return e<2?i+o:"border"+o+i});Pc[e>1?"border"+i:i]=function(o,l,c,u,f){var d,h;if(arguments.length<4)return d=a.map(function(_){return hr(o,_,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},a.forEach(function(_,x){return h[_]=d[x]=d[x]||d[(x-1)/2|0]}),o.init(l,h,f)}});var cx={name:"css",register:$f,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,r,s){var a=this._props,o=e.style,l=n.vars.startAt,c,u,f,d,h,_,x,p,m,v,b,S,E,w,g,y,P;Oh||$f(),this.styles=this.styles||nx(e),y=this.styles.props,this.tween=n;for(x in t)if(x!=="autoRound"&&(u=t[x],!(hi[x]&&q0(x,t,n,r,e,s)))){if(h=typeof u,_=Pc[x],h==="function"&&(u=u.call(n,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Uo(u)),_)_(this,e,x,u,n)&&(g=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(x)+"").trim(),u+="",Wr.lastIndex=0,Wr.test(c)||(p=Un(c),m=Un(u),m?p!==m&&(c=Jr(e,x,c,m)+m):p&&(u+=p)),this.add(o,"setProperty",c,u,r,s,0,0,x),a.push(x),y.push(x,0,o[x]);else if(h!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,r,e,s):l[x],Sn(c)&&~c.indexOf("random(")&&(c=Uo(c)),Un(c+"")||c==="auto"||(c+=Si.units[x]||Un(hr(e,x))||""),(c+"").charAt(1)==="="&&(c=hr(e,x))):c=hr(e,x),d=parseFloat(c),v=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),f=parseFloat(u),x in Zi&&(x==="autoAlpha"&&(d===1&&hr(e,"visibility")==="hidden"&&f&&(d=0),y.push("visibility",0,o.visibility),Br(this,o,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),x!=="scale"&&x!=="transform"&&(x=Zi[x],~x.indexOf(",")&&(x=x.split(",")[0]))),b=x in Er,b){if(this.styles.save(x),P=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=xi(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var R=e.style.perspective;e.style.perspective=u,u=xi(e,"perspective"),R?e.style.perspective=R:Zr(e,"perspective")}f=parseFloat(u)}if(S||(E=e._gsap,E.renderTransform&&!t.parseTransform||ko(e,t.parseTransform),w=t.smoothOrigin!==!1&&E.smooth,S=this._pt=new ri(this._pt,o,Wt,0,1,E.renderTransform,E,0,-1),S.dep=1),x==="scale")this._pt=new ri(this._pt,E,"scaleY",E.scaleY,(v?pa(E.scaleY,v+f):f)-E.scaleY||0,qf),this._pt.u=0,a.push("scaleY",x),x+="X";else if(x==="transformOrigin"){y.push(si,0,o[si]),u=bb(u),E.svg?Kf(e,u,0,w,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==E.zOrigin&&Br(this,E,"zOrigin",E.zOrigin,m),Br(this,o,x,Lc(c),Lc(u)));continue}else if(x==="svgOrigin"){Kf(e,u,1,w,0,this);continue}else if(x in ax){Rb(this,E,x,d,v?pa(d,v+u):u);continue}else if(x==="smoothOrigin"){Br(this,E,"smooth",E.smooth,u);continue}else if(x==="force3D"){E[x]=u;continue}else if(x==="transform"){Cb(this,u,e);continue}}else x in o||(x=Ca(x)||x);if(b||(f||f===0)&&(d||d===0)&&!cb.test(u)&&x in o)p=(c+"").substr((d+"").length),f||(f=0),m=Un(u)||(x in Si.units?Si.units[x]:p),p!==m&&(d=Jr(e,x,c,m)),this._pt=new ri(this._pt,b?E:o,x,d,(v?pa(d,v+f):f)-d,!b&&(m==="px"||x==="zIndex")&&t.autoRound!==!1?hb:qf),this._pt.u=m||0,b&&P!==u?(this._pt.b=c,this._pt.e=P,this._pt.r=db):p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=fb);else if(x in o)Eb.call(this,e,x,c,v?v+u:u);else if(x in e)this.add(e,x,c||e[x],v?v+u:u,r,s);else if(x!=="parseTransform"){Th(x,u);continue}b||(x in o?y.push(x,0,o[x]):typeof e[x]=="function"?y.push(x,2,e[x]()):y.push(x,1,c||e[x])),a.push(x)}}g&&J0(this)},render:function(e,t){if(t.tween._time||!Fh())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:hr,aliases:Zi,getSetter:function(e,t,n){var r=Zi[t];return r&&r.indexOf(",")<0&&(t=r),t in Er&&t!==si&&(e._gsap.x||hr(e,"x"))?n&&im===n?t==="scale"?gb:_b:(im=n||{})&&(t==="scale"?xb:vb):e.style&&!Eh(e.style[t])?pb:~t.indexOf("-")?mb:Nh(e,t)},core:{_removeProperty:Zr,_getMatrix:zh}};oi.utils.checkPrefix=Ca;oi.core.getStyleSaver=nx;(function(i,e,t,n){var r=ii(i+","+e+","+t,function(s){Er[s]=1});ii(e,function(s){Si.units[s]="deg",ax[s]=1}),Zi[r[13]]=i+","+e,ii(n,function(s){var a=s.split(":");Zi[a[1]]=r[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ii("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Si.units[i]="px"});oi.registerPlugin(cx);var Xt=oi.registerPlugin(cx)||oi;Xt.core.Tween;function Pb(i,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(i,n.key,n)}}function Lb(i,e,t){return e&&Pb(i.prototype,e),i}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var bn,rc,Qn,zr,kr,ga,ux,ms,xa,fx,mr,Oi,dx,hx=function(){return bn||typeof window<"u"&&(bn=window.gsap)&&bn.registerPlugin&&bn},px=1,ha=[],ct=[],tr=[],Mo=Date.now,Zf=function(e,t){return t},Db=function(){var e=xa.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,ct),r.push.apply(r,tr),ct=n,tr=r,Zf=function(a,o){return t[a](o)}},Xr=function(e,t){return~tr.indexOf(e)&&tr[tr.indexOf(e)+1][t]},yo=function(e){return!!~fx.indexOf(e)},Gn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:r!==!1,capture:!!s})},Hn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},hl="scrollLeft",pl="scrollTop",Jf=function(){return mr&&mr.isPressed||ct.cache++},Dc=function(e,t){var n=function r(s){if(s||s===0){px&&Qn.history.scrollRestoration!=="manual"&&(Qn.history.scrollRestoration="manual");var a=mr&&mr.isPressed;s=r.v=Math.round(s)||(mr&&mr.iOS?1:0),e(s),r.cacheID=ct.cache,a&&Zf("ss",s)}else(t||ct.cache!==r.cacheID||Zf("ref"))&&(r.cacheID=ct.cache,r.v=e());return r.v+r.offset};return n.offset=0,e&&n},$n={s:hl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Dc(function(i){return arguments.length?Qn.scrollTo(i,fn.sc()):Qn.pageXOffset||zr[hl]||kr[hl]||ga[hl]||0})},fn={s:pl,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:$n,sc:Dc(function(i){return arguments.length?Qn.scrollTo($n.sc(),i):Qn.pageYOffset||zr[pl]||kr[pl]||ga[pl]||0})},Zn=function(e,t){return(t&&t._ctx&&t._ctx.selector||bn.utils.toArray)(e)[0]||(typeof e=="string"&&bn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},Ib=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Qr=function(e,t){var n=t.s,r=t.sc;yo(e)&&(e=zr.scrollingElement||kr);var s=ct.indexOf(e),a=r===fn.sc?1:2;!~s&&(s=ct.push(e)-1),ct[s+a]||Gn(e,"scroll",Jf);var o=ct[s+a],l=o||(ct[s+a]=Dc(Xr(e,n),!0)||(yo(e)?r:Dc(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,o||(l.smooth=bn.getProperty(e,"scrollBehavior")==="smooth"),l},Qf=function(e,t,n){var r=e,s=e,a=Mo(),o=a,l=t||50,c=Math.max(500,l*3),u=function(_,x){var p=Mo();x||p-a>l?(s=r,r=_,o=a,a=p):n?r+=_:r=s+(_-s)/(p-o)*(a-o)},f=function(){s=r=n?0:r,o=a=0},d=function(_){var x=o,p=s,m=Mo();return(_||_===0)&&_!==r&&u(_),a===o||m-o>c?0:(r+(n?p:-p))/((n?m:a)-x)*1e3};return{update:u,reset:f,getVelocity:d}},Qa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},dm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},mx=function(){xa=bn.core.globals().ScrollTrigger,xa&&xa.core&&Db()},_x=function(e){return bn=e||hx(),!rc&&bn&&typeof document<"u"&&document.body&&(Qn=window,zr=document,kr=zr.documentElement,ga=zr.body,fx=[Qn,zr,kr,ga],bn.utils.clamp,dx=bn.core.context||function(){},ms="onpointerenter"in ga?"pointer":"mouse",ux=en.isTouch=Qn.matchMedia&&Qn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Qn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Oi=en.eventTypes=("ontouchstart"in kr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in kr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return px=0},500),rc=1),xa||mx(),rc};$n.op=fn;ct.cache=0;var en=function(){function i(t){this.init(t)}var e=i.prototype;return e.init=function(n){rc||_x(bn)||console.warn("Please gsap.registerPlugin(Observer)"),xa||mx();var r=n.tolerance,s=n.dragMinimum,a=n.type,o=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,f=n.onStop,d=n.onStopDelay,h=n.ignore,_=n.wheelSpeed,x=n.event,p=n.onDragStart,m=n.onDragEnd,v=n.onDrag,b=n.onPress,S=n.onRelease,E=n.onRight,w=n.onLeft,g=n.onUp,y=n.onDown,P=n.onChangeX,R=n.onChangeY,I=n.onChange,L=n.onToggleX,H=n.onToggleY,D=n.onHover,B=n.onHoverEnd,V=n.onMove,O=n.ignoreCheck,ee=n.isNormalizer,G=n.onGestureStart,C=n.onGestureEnd,K=n.onWheel,ye=n.onEnable,Ce=n.onDisable,$=n.onClick,ue=n.scrollSpeed,de=n.capture,Te=n.allowClicks,ge=n.lockAxis,Ne=n.onLockAxis;this.target=o=Zn(o)||kr,this.vars=n,h&&(h=bn.utils.toArray(h)),r=r||1e-9,s=s||0,_=_||1,ue=ue||1,a=a||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Qn.getComputedStyle(ga).lineHeight)||22);var Ke,Re,He,De,Ie,We,Xe,J=this,Ye=0,gt=0,ft=n.passive||!u&&n.passive!==!1,tt=Qr(o,$n),Mt=Qr(o,fn),yt=tt(),z=Mt(),Qe=~a.indexOf("touch")&&!~a.indexOf("pointer")&&Oi[0]==="pointerdown",je=yo(o),Ge=o.ownerDocument||zr,ve=[0,0,0],it=[0,0,0],Ue=0,ke=function(){return Ue=Mo()},A=function(xe,oe){return(J.event=xe)&&h&&Ib(xe.target,h)||oe&&Qe&&xe.pointerType!=="touch"||O&&O(xe,oe)},M=function(){J._vx.reset(),J._vy.reset(),Re.pause(),f&&f(J)},k=function(){var xe=J.deltaX=dm(ve),oe=J.deltaY=dm(it),ie=Math.abs(xe)>=r,Ee=Math.abs(oe)>=r;I&&(ie||Ee)&&I(J,xe,oe,ve,it),ie&&(E&&J.deltaX>0&&E(J),w&&J.deltaX<0&&w(J),P&&P(J),L&&J.deltaX<0!=Ye<0&&L(J),Ye=J.deltaX,ve[0]=ve[1]=ve[2]=0),Ee&&(y&&J.deltaY>0&&y(J),g&&J.deltaY<0&&g(J),R&&R(J),H&&J.deltaY<0!=gt<0&&H(J),gt=J.deltaY,it[0]=it[1]=it[2]=0),(De||He)&&(V&&V(J),He&&(p&&He===1&&p(J),v&&v(J),He=0),De=!1),We&&!(We=!1)&&Ne&&Ne(J),Ie&&(K(J),Ie=!1),Ke=0},ce=function(xe,oe,ie){ve[ie]+=xe,it[ie]+=oe,J._vx.update(xe),J._vy.update(oe),c?Ke||(Ke=requestAnimationFrame(k)):k()},ne=function(xe,oe){ge&&!Xe&&(J.axis=Xe=Math.abs(xe)>Math.abs(oe)?"x":"y",We=!0),Xe!=="y"&&(ve[2]+=xe,J._vx.update(xe,!0)),Xe!=="x"&&(it[2]+=oe,J._vy.update(oe,!0)),c?Ke||(Ke=requestAnimationFrame(k)):k()},pe=function(xe){if(!A(xe,1)){xe=Qa(xe,u);var oe=xe.clientX,ie=xe.clientY,Ee=oe-J.x,re=ie-J.y,Pe=J.isDragging;J.x=oe,J.y=ie,(Pe||(Ee||re)&&(Math.abs(J.startX-oe)>=s||Math.abs(J.startY-ie)>=s))&&(He||(He=Pe?2:1),Pe||(J.isDragging=!0),ne(Ee,re))}},me=J.onPress=function(fe){A(fe,1)||fe&&fe.button||(J.axis=Xe=null,Re.pause(),J.isPressed=!0,fe=Qa(fe),Ye=gt=0,J.startX=J.x=fe.clientX,J.startY=J.y=fe.clientY,J._vx.reset(),J._vy.reset(),Gn(ee?o:Ge,Oi[1],pe,ft,!0),J.deltaX=J.deltaY=0,b&&b(J))},U=J.onRelease=function(fe){if(!A(fe,1)){Hn(ee?o:Ge,Oi[1],pe,!0);var xe=!isNaN(J.y-J.startY),oe=J.isDragging,ie=oe&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),Ee=Qa(fe);!ie&&xe&&(J._vx.reset(),J._vy.reset(),u&&Te&&bn.delayedCall(.08,function(){if(Mo()-Ue>300&&!fe.defaultPrevented){if(fe.target.click)fe.target.click();else if(Ge.createEvent){var re=Ge.createEvent("MouseEvents");re.initMouseEvent("click",!0,!0,Qn,1,Ee.screenX,Ee.screenY,Ee.clientX,Ee.clientY,!1,!1,!1,!1,0,null),fe.target.dispatchEvent(re)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,f&&oe&&!ee&&Re.restart(!0),He&&k(),m&&oe&&m(J),S&&S(J,ie)}},X=function(xe){return xe.touches&&xe.touches.length>1&&(J.isGesturing=!0)&&G(xe,J.isDragging)},ae=function(){return(J.isGesturing=!1)||C(J)},N=function(xe){if(!A(xe)){var oe=tt(),ie=Mt();ce((oe-yt)*ue,(ie-z)*ue,1),yt=oe,z=ie,f&&Re.restart(!0)}},te=function(xe){if(!A(xe)){xe=Qa(xe,u),K&&(Ie=!0);var oe=(xe.deltaMode===1?l:xe.deltaMode===2?Qn.innerHeight:1)*_;ce(xe.deltaX*oe,xe.deltaY*oe,0),f&&!ee&&Re.restart(!0)}},Q=function(xe){if(!A(xe)){var oe=xe.clientX,ie=xe.clientY,Ee=oe-J.x,re=ie-J.y;J.x=oe,J.y=ie,De=!0,f&&Re.restart(!0),(Ee||re)&&ne(Ee,re)}},Se=function(xe){J.event=xe,D(J)},he=function(xe){J.event=xe,B(J)},_e=function(xe){return A(xe)||Qa(xe,u)&&$(J)};Re=J._dc=bn.delayedCall(d||.25,M).pause(),J.deltaX=J.deltaY=0,J._vx=Qf(0,50,!0),J._vy=Qf(0,50,!0),J.scrollX=tt,J.scrollY=Mt,J.isDragging=J.isGesturing=J.isPressed=!1,dx(this),J.enable=function(fe){return J.isEnabled||(Gn(je?Ge:o,"scroll",Jf),a.indexOf("scroll")>=0&&Gn(je?Ge:o,"scroll",N,ft,de),a.indexOf("wheel")>=0&&Gn(o,"wheel",te,ft,de),(a.indexOf("touch")>=0&&ux||a.indexOf("pointer")>=0)&&(Gn(o,Oi[0],me,ft,de),Gn(Ge,Oi[2],U),Gn(Ge,Oi[3],U),Te&&Gn(o,"click",ke,!0,!0),$&&Gn(o,"click",_e),G&&Gn(Ge,"gesturestart",X),C&&Gn(Ge,"gestureend",ae),D&&Gn(o,ms+"enter",Se),B&&Gn(o,ms+"leave",he),V&&Gn(o,ms+"move",Q)),J.isEnabled=!0,J.isDragging=J.isGesturing=J.isPressed=De=He=!1,J._vx.reset(),J._vy.reset(),yt=tt(),z=Mt(),fe&&fe.type&&me(fe),ye&&ye(J)),J},J.disable=function(){J.isEnabled&&(ha.filter(function(fe){return fe!==J&&yo(fe.target)}).length||Hn(je?Ge:o,"scroll",Jf),J.isPressed&&(J._vx.reset(),J._vy.reset(),Hn(ee?o:Ge,Oi[1],pe,!0)),Hn(je?Ge:o,"scroll",N,de),Hn(o,"wheel",te,de),Hn(o,Oi[0],me,de),Hn(Ge,Oi[2],U),Hn(Ge,Oi[3],U),Hn(o,"click",ke,!0),Hn(o,"click",_e),Hn(Ge,"gesturestart",X),Hn(Ge,"gestureend",ae),Hn(o,ms+"enter",Se),Hn(o,ms+"leave",he),Hn(o,ms+"move",Q),J.isEnabled=J.isPressed=J.isDragging=!1,Ce&&Ce(J))},J.kill=J.revert=function(){J.disable();var fe=ha.indexOf(J);fe>=0&&ha.splice(fe,1),mr===J&&(mr=0)},ha.push(J),ee&&yo(o)&&(mr=J),J.enable(x)},Lb(i,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),i}();en.version="3.15.1";en.create=function(i){return new en(i)};en.register=_x;en.getAll=function(){return ha.slice()};en.getById=function(i){return ha.filter(function(e){return e.vars.id===i})[0]};hx()&&bn.registerPlugin(en);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Be,la,lt,Ct,pi,At,kh,Ic,Ho,Eo,lo,ml,Dn,au,jf,Xn,hm,pm,ca,gx,Lu,xx,Wn,ed,vx,Sx,Ir,td,Hh,va,Gh,qr,nd,Du,_l=1,In=Date.now,Iu=In(),Ci=0,co=0,mm=function(e,t,n){var r=di(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=r,r?e.substr(6,e.length-7):e},_m=function(e,t){return t&&(!di(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Nb=function i(){return co&&requestAnimationFrame(i)},gm=function(){return au=1},xm=function(){return au=0},Yi=function(e){return e},uo=function(e){return Math.round(e*1e5)/1e5||0},Mx=function(){return typeof window<"u"},yx=function(){return Be||Mx()&&(Be=window.gsap)&&Be.registerPlugin&&Be},Os=function(e){return!!~kh.indexOf(e)},Ex=function(e){return(e==="Height"?Gh:lt["inner"+e])||pi["client"+e]||At["client"+e]},bx=function(e){return Xr(e,"getBoundingClientRect")||(Os(e)?function(){return cc.width=lt.innerWidth,cc.height=Gh,cc}:function(){return pr(e)})},Ub=function(e,t,n){var r=n.d,s=n.d2,a=n.a;return(a=Xr(e,"getBoundingClientRect"))?function(){return a()[r]}:function(){return(t?Ex(s):e["client"+s])||0}},Ob=function(e,t){return!t||~tr.indexOf(e)?bx(e):function(){return cc}},Ji=function(e,t){var n=t.s,r=t.d2,s=t.d,a=t.a;return Math.max(0,(n="scroll"+r)&&(a=Xr(e,n))?a()-bx(e)()[s]:Os(e)?(pi[n]||At[n])-Ex(r):e[n]-e["offset"+r])},gl=function(e,t){for(var n=0;n<ca.length;n+=3)(!t||~t.indexOf(ca[n+1]))&&e(ca[n],ca[n+1],ca[n+2])},di=function(e){return typeof e=="string"},On=function(e){return typeof e=="function"},fo=function(e){return typeof e=="number"},_s=function(e){return typeof e=="object"},ja=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},qs=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},Ys=Math.abs,wx="left",Tx="top",Vh="right",Wh="bottom",Ps="width",Ls="height",bo="Right",wo="Left",To="Top",Ao="Bottom",an="padding",wi="margin",Pa="Width",Xh="Height",un="px",Ti=function(e){return lt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Fb=function(e){var t=Ti(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},vm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},pr=function(e,t){var n=t&&Ti(e)[jf]!=="matrix(1, 0, 0, 1, 0, 0)"&&Be.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},Nc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Ax=function(e){var t=[],n=e.labels,r=e.duration(),s;for(s in n)t.push(n[s]/r);return t},Bb=function(e){return function(t){return Be.utils.snap(Ax(e),t)}},qh=function(e){var t=Be.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(r,s){return r-s});return n?function(r,s,a){a===void 0&&(a=.001);var o;if(!s)return t(r);if(s>0){for(r-=a,o=0;o<n.length;o++)if(n[o]>=r)return n[o];return n[o-1]}else for(o=n.length,r+=a;o--;)if(n[o]<=r)return n[o];return n[0]}:function(r,s,a){a===void 0&&(a=.001);var o=t(r);return!s||Math.abs(o-r)<a||o-r<0==s<0?o:t(s<0?r-e:r+e)}},zb=function(e){return function(t,n){return qh(Ax(e))(t,n.direction)}},xl=function(e,t,n,r){return n.split(",").forEach(function(s){return e(t,s,r)})},vn=function(e,t,n,r,s){return e.addEventListener(t,n,{passive:!r,capture:!!s})},xn=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},vl=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Sm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Sl={toggleActions:"play",anticipatePin:0},Uc={top:0,left:0,center:.5,bottom:1,right:1},sc=function(e,t){if(di(e)){var n=e.indexOf("="),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in Uc?Uc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Ml=function(e,t,n,r,s,a,o,l){var c=s.startColor,u=s.endColor,f=s.fontSize,d=s.indent,h=s.fontWeight,_=Ct.createElement("div"),x=Os(n)||Xr(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,m=x?At:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,b=v?c:u,S="border-color:"+b+";font-size:"+f+";color:"+b+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return S+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(S+=(r===fn?Vh:Wh)+":"+(a+parseFloat(d))+"px;"),o&&(S+="box-sizing:border-box;text-align:left;width:"+o.offsetWidth+"px;"),_._isStart=v,_.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),_.style.cssText=S,_.innerText=t||t===0?e+"-"+t:e,m.children[0]?m.insertBefore(_,m.children[0]):m.appendChild(_),_._offset=_["offset"+r.op.d2],ac(_,0,r,v),_},ac=function(e,t,n,r){var s={display:"block"},a=n[r?"os2":"p2"],o=n[r?"p2":"os2"];e._isFlipped=r,s[n.a+"Percent"]=r?-100:0,s[n.a]=r?"1px":0,s["border"+a+Pa]=1,s["border"+o+Pa]=0,s[n.p]=t+"px",Be.set(e,s)},ot=[],id={},Go,Mm=function(){return In()-Ci>34&&(Go||(Go=requestAnimationFrame(gr)))},$s=function(){(!Wn||!Wn.isPressed||Wn.startX>At.clientWidth)&&(ct.cache++,Wn?Go||(Go=requestAnimationFrame(gr)):gr(),Ci||Bs("scrollStart"),Ci=In())},Nu=function(){Sx=lt.innerWidth,vx=lt.innerHeight},ho=function(e){ct.cache++,(e===!0||!Dn&&!xx&&!Ct.fullscreenElement&&!Ct.webkitFullscreenElement&&(!ed||Sx!==lt.innerWidth||Math.abs(lt.innerHeight-vx)>lt.innerHeight*.25))&&Ic.restart(!0)},Fs={},kb=[],Rx=function i(){return xn(et,"scrollEnd",i)||Ss(!0)},Bs=function(e){return Fs[e]&&Fs[e].map(function(t){return t()})||kb},fi=[],Cx=function(e){for(var t=0;t<fi.length;t+=5)(!e||fi[t+4]&&fi[t+4].query===e)&&(fi[t].style.cssText=fi[t+1],fi[t].getBBox&&fi[t].setAttribute("transform",fi[t+2]||""),fi[t+3].uncache=1)},Px=function(){ct.cache++,ct.forEach(function(e){return On(e)&&(e.rec=e())})},Yh=function(e,t){var n;for(Xn=0;Xn<ot.length;Xn++)n=ot[Xn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));qr=!0,t&&Cx(t),t||Bs("revert")},Lx=function(e,t){ct.cache++,(t||!qn)&&ct.forEach(function(n){return On(n)&&n.cacheID++&&(n.rec=0)}),di(e)&&(Hh=e,lt.history.scrollRestoration!==e&&(lt.history.scrollRestoration=e))},qn,Ds=0,ym,Hb=function(){if(ym!==Ds){var e=ym=Ds;requestAnimationFrame(function(){return e===Ds&&Ss(!0)})}},Dx=function(){At.appendChild(va),Gh=!Wn&&va.offsetHeight||lt.innerHeight,At.removeChild(va)},Em=function(e){return Ho(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Ss=function(e,t){if(pi=Ct.documentElement,At=Ct.body,kh=[lt,Ct,pi,At],Ci&&!e&&!qr){vn(et,"scrollEnd",Rx);return}Dx(),qn=et.isRefreshing=!0,qr||Px();var n=Bs("refreshInit");gx&&et.sort(),t||Yh(),ct.forEach(function(r){On(r)&&(r.smooth&&(r.target.style.scrollBehavior="auto"),r(0))}),ot.slice(0).forEach(function(r){return r.refresh()}),qr=!1,ot.forEach(function(r){if(r._subPinOffset&&r.pin){var s=r.vars.horizontal?"offsetWidth":"offsetHeight",a=r.pin[s];r.revert(!0,1),r.adjustPinSpacing(r.pin[s]-a),r.refresh()}}),nd=1,Em(!0),ot.forEach(function(r){var s=Ji(r.scroller,r._dir),a=r.vars.end==="max"||r._endClamp&&r.end>s,o=r._startClamp&&r.start>=s;(a||o)&&r.setPositions(o?s-1:r.start,a?Math.max(o?s:r.start+1,s):r.end,!0)}),Em(!1),nd=0,n.forEach(function(r){return r&&r.render&&r.render(-1)}),ct.forEach(function(r){On(r)&&(r.smooth&&requestAnimationFrame(function(){return r.target.style.scrollBehavior="smooth"}),r.rec&&r(r.rec))}),Lx(Hh,1),Ic.pause(),Ds++,qn=2,gr(2),ot.forEach(function(r){return On(r.vars.onRefresh)&&r.vars.onRefresh(r)}),qn=et.isRefreshing=!1,Bs("refresh")},rd=0,oc=1,Ro,gr=function(e){if(e===2||!qn&&!qr){et.isUpdating=!0,Ro&&Ro.update(0);var t=ot.length,n=In(),r=n-Iu>=50,s=t&&ot[0].scroll();if(oc=rd>s?-1:1,qn||(rd=s),r&&(Ci&&!au&&n-Ci>200&&(Ci=0,Bs("scrollEnd")),lo=Iu,Iu=n),oc<0){for(Xn=t;Xn-- >0;)ot[Xn]&&ot[Xn].update(0,r);oc=1}else for(Xn=0;Xn<t;Xn++)ot[Xn]&&ot[Xn].update(0,r);et.isUpdating=!1}Go=0},sd=[wx,Tx,Wh,Vh,wi+Ao,wi+bo,wi+To,wi+wo,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],lc=sd.concat([Ps,Ls,"boxSizing","max"+Pa,"max"+Xh,"position",wi,an,an+To,an+bo,an+Ao,an+wo]),Gb=function(e,t,n){Sa(n);var r=e._gsap;if(r.spacerIsNative)Sa(r.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Uu=function(e,t,n,r){if(!e._gsap.swappedIn){for(var s=sd.length,a=t.style,o=e.style,l;s--;)l=sd[s],a[l]=n[l];a.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(a.display="inline-block"),o[Wh]=o[Vh]="auto",a.flexBasis=n.flexBasis||"auto",a.overflow="visible",a.boxSizing="border-box",a[Ps]=Nc(e,$n)+un,a[Ls]=Nc(e,fn)+un,a[an]=o[wi]=o[Tx]=o[wx]="0",Sa(r),o[Ps]=o["max"+Pa]=n[Ps],o[Ls]=o["max"+Xh]=n[Ls],o[an]=n[an],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Vb=/([A-Z])/g,Sa=function(e){if(e){var t=e.t.style,n=e.length,r=0,s,a;for((e.t._gsap||Be.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],s=e[r],a?t[s]=a:t[s]&&t.removeProperty(s.replace(Vb,"-$1").toLowerCase())}},yl=function(e){for(var t=lc.length,n=e.style,r=[],s=0;s<t;s++)r.push(lc[s],n[lc[s]]);return r.t=e,r},Wb=function(e,t,n){for(var r=[],s=e.length,a=n?8:0,o;a<s;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},cc={left:0,top:0},bm=function(e,t,n,r,s,a,o,l,c,u,f,d,h,_){On(e)&&(e=e(l)),di(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?sc("0"+e.substr(3),n):0));var x=h?h.time():0,p,m,v;if(h&&h.seek(0),isNaN(e)||(e=+e),fo(e))h&&(e=Be.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,d,e)),o&&ac(o,n,r,!0);else{On(t)&&(t=t(l));var b=(e||"0").split(" "),S,E,w,g;v=Zn(t,l)||At,S=pr(v)||{},(!S||!S.left&&!S.top)&&Ti(v).display==="none"&&(g=v.style.display,v.style.display="block",S=pr(v),g?v.style.display=g:v.style.removeProperty("display")),E=sc(b[0],S[r.d]),w=sc(b[1]||"0",n),e=S[r.p]-c[r.p]-u+E+s-w,o&&ac(o,w,r,n-w<20||o._isStart&&w>20),n-=n-w}if(_&&(l[_]=e||-.001,e<0&&(e=0)),a){var y=e+n,P=a._isStart;p="scroll"+r.d2,ac(a,y,r,P&&y>20||!P&&(f?Math.max(At[p],pi[p]):a.parentNode[p])<=y+1),f&&(c=pr(o),f&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+un))}return h&&v&&(p=pr(v),h.seek(d),m=pr(v),h._caScrollDist=p[r.p]-m[r.p],e=e/h._caScrollDist*d),h&&h.seek(x),h?e:Math.round(e)},Xb=/(webkit|moz|length|cssText|inset)/i,wm=function(e,t,n,r){if(e.parentNode!==t){var s=e.style,a,o;if(t===At){e._stOrig=s.cssText,o=Ti(e);for(a in o)!+a&&!Xb.test(a)&&o[a]&&typeof s[a]=="string"&&a!=="0"&&(s[a]=o[a]);s.top=n,s.left=r}else s.cssText=e._stOrig;Be.core.getCache(e).uncache=1,t.appendChild(e)}},Ix=function(e,t,n){var r=t,s=r;return function(a){var o=Math.round(e());return o!==r&&o!==s&&Math.abs(o-r)>3&&Math.abs(o-s)>3&&(a=o,n&&n()),s=r,r=Math.round(a),r}},El=function(e,t,n){var r={};r[t.p]="+="+n,Be.set(e,r)},Tm=function(e,t){var n=Qr(e,t),r="_scroll"+t.p2,s=function a(o,l,c,u,f){var d=a.tween,h=l.onComplete,_={};c=c||n();var x=Ix(n,c,function(){d.kill(),a.tween=0});return f=u&&f||0,u=u||o-c,d&&d.kill(),l[r]=o,l.inherit=!1,l.modifiers=_,_[r]=function(){return x(c+u*d.ratio+f*d.ratio*d.ratio)},l.onUpdate=function(){ct.cache++,a.tween&&gr()},l.onComplete=function(){a.tween=0,h&&h.call(d)},d=a.tween=Be.to(e,l),d};return e[r]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},vn(e,"wheel",n.wheelHandler),et.isTouch&&vn(e,"touchmove",n.wheelHandler),s},et=function(){function i(t,n){la||i.register(Be)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),td(this),this.init(t,n)}var e=i.prototype;return e.init=function(n,r){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!co){this.update=this.refresh=this.kill=Yi;return}n=vm(di(n)||fo(n)||n.nodeType?{trigger:n}:n,Sl);var s=n,a=s.onUpdate,o=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,f=s.scrub,d=s.trigger,h=s.pin,_=s.pinSpacing,x=s.invalidateOnRefresh,p=s.anticipatePin,m=s.onScrubComplete,v=s.onSnapComplete,b=s.once,S=s.snap,E=s.pinReparent,w=s.pinSpacer,g=s.containerAnimation,y=s.fastScrollEnd,P=s.preventOverlaps,R=n.horizontal||n.containerAnimation&&n.horizontal!==!1?$n:fn,I=!f&&f!==0,L=Zn(n.scroller||lt),H=Be.core.getCache(L),D=Os(L),B=("pinType"in n?n.pinType:Xr(L,"pinType")||D&&"fixed")==="fixed",V=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=I&&n.toggleActions.split(" "),ee="markers"in n?n.markers:Sl.markers,G=D?0:parseFloat(Ti(L)["border"+R.p2+Pa])||0,C=this,K=n.onRefreshInit&&function(){return n.onRefreshInit(C)},ye=Ub(L,D,R),Ce=Ob(L,D),$=0,ue=0,de=0,Te=Qr(L,R),ge,Ne,Ke,Re,He,De,Ie,We,Xe,J,Ye,gt,ft,tt,Mt,yt,z,Qe,je,Ge,ve,it,Ue,ke,A,M,k,ce,ne,pe,me,U,X,ae,N,te,Q,Se,he;if(C._startClamp=C._endClamp=!1,C._dir=R,p*=45,C.scroller=L,C.scroll=g?g.time.bind(g):Te,Re=Te(),qr&&Te.rec==null&&(Te.rec=Re),C.vars=n,r=r||n.animation,"refreshPriority"in n&&(gx=1,n.refreshPriority===-9999&&(Ro=C)),H.tweenScroll=H.tweenScroll||{top:Tm(L,fn),left:Tm(L,$n)},C.tweenTo=ge=H.tweenScroll[R.p],C.scrubDuration=function(ie){X=fo(ie)&&ie,X?U?U.duration(ie):U=Be.to(r,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:X,paused:!0,onComplete:function(){return m&&m(C)}}):(U&&U.progress(1).kill(),U=0)},r&&(r.vars.lazy=!1,r._initted&&!C.isReverted||r.vars.immediateRender!==!1&&n.immediateRender!==!1&&r.duration()&&r.render(0,!0,!0),C.animation=r.pause(),r.scrollTrigger=C,C.scrubDuration(f),pe=0,l||(l=r.vars.id)),S&&((!_s(S)||S.push)&&(S={snapTo:S}),"scrollBehavior"in At.style&&Be.set(D?[At,pi]:L,{scrollBehavior:"auto"}),ct.forEach(function(ie){return On(ie)&&ie.target===(D?Ct.scrollingElement||pi:L)&&(ie.smooth=!1)}),Ke=On(S.snapTo)?S.snapTo:S.snapTo==="labels"?Bb(r):S.snapTo==="labelsDirectional"?zb(r):S.directional!==!1?function(ie,Ee){return qh(S.snapTo)(ie,In()-ue<500?0:Ee.direction)}:Be.utils.snap(S.snapTo),ae=S.duration||{min:.1,max:2},ae=_s(ae)?Eo(ae.min,ae.max):Eo(ae,ae),N=Be.delayedCall(S.delay||X/2||.1,function(){var ie=Te(),Ee=In()-ue<500,re=ge.tween;if((Ee||Math.abs(C.getVelocity())<10)&&!re&&!au&&$!==ie){var Pe=(ie-De)/tt,rt=r&&!I?r.totalProgress():Pe,$e=Ee?0:(rt-me)/(In()-lo)*1e3||0,Lt=Be.utils.clamp(-Pe,1-Pe,Ys($e/2)*$e/.185),kt=Pe+(S.inertia===!1?0:Lt),Tt,xt,dt=S,It=dt.onStart,vt=dt.onInterrupt,$t=dt.onComplete;if(Tt=Ke(kt,C),fo(Tt)||(Tt=kt),xt=Math.max(0,Math.round(De+Tt*tt)),ie<=Ie&&ie>=De&&xt!==ie){if(re&&!re._initted&&re.data<=Ys(xt-ie))return;S.inertia===!1&&(Lt=Tt-Pe),ge(xt,{duration:ae(Ys(Math.max(Ys(kt-rt),Ys(Tt-rt))*.185/$e/.05||0)),ease:S.ease||"power3",data:Ys(xt-ie),onInterrupt:function(){return N.restart(!0)&&vt&&qs(C,vt)},onComplete:function(){C.update(),$=Te(),r&&!I&&(U?U.resetTo("totalProgress",Tt,r._tTime/r._tDur):r.progress(Tt)),pe=me=r&&!I?r.totalProgress():C.progress,v&&v(C),$t&&qs(C,$t)}},ie,Lt*tt,xt-ie-Lt*tt),It&&qs(C,It,ge.tween)}}else C.isActive&&$!==ie&&N.restart(!0)}).pause()),l&&(id[l]=C),d=C.trigger=Zn(d||h!==!0&&h),he=d&&d._gsap&&d._gsap.stRevert,he&&(he=he(C)),h=h===!0?d:Zn(h),di(o)&&(o={targets:d,className:o}),h&&(_===!1||_===wi||(_=!_&&h.parentNode&&h.parentNode.style&&Ti(h.parentNode).display==="flex"?!1:an),C.pin=h,Ne=Be.core.getCache(h),Ne.spacer?Mt=Ne.pinState:(w&&(w=Zn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Ne.spacerIsNative=!!w,w&&(Ne.spacerState=yl(w))),Ne.spacer=Qe=w||Ct.createElement("div"),Qe.classList.add("pin-spacer"),l&&Qe.classList.add("pin-spacer-"+l),Ne.pinState=Mt=yl(h)),n.force3D!==!1&&Be.set(h,{force3D:!0}),C.spacer=Qe=Ne.spacer,ne=Ti(h),ke=ne[_+R.os2],Ge=Be.getProperty(h),ve=Be.quickSetter(h,R.a,un),Uu(h,Qe,ne),z=yl(h)),ee){gt=_s(ee)?vm(ee,Sm):Sm,J=Ml("scroller-start",l,L,R,gt,0),Ye=Ml("scroller-end",l,L,R,gt,0,J),je=J["offset"+R.op.d2];var _e=Zn(Xr(L,"content")||L);We=this.markerStart=Ml("start",l,_e,R,gt,je,0,g),Xe=this.markerEnd=Ml("end",l,_e,R,gt,je,0,g),g&&(Se=Be.quickSetter([We,Xe],R.a,un)),!B&&!(tr.length&&Xr(L,"fixedMarkers")===!0)&&(Fb(D?At:L),Be.set([J,Ye],{force3D:!0}),M=Be.quickSetter(J,R.a,un),ce=Be.quickSetter(Ye,R.a,un))}if(g){var fe=g.vars.onUpdate,xe=g.vars.onUpdateParams;g.eventCallback("onUpdate",function(){C.update(0,0,1),fe&&fe.apply(g,xe||[])})}if(C.previous=function(){return ot[ot.indexOf(C)-1]},C.next=function(){return ot[ot.indexOf(C)+1]},C.revert=function(ie,Ee){if(!Ee)return C.kill(!0);var re=ie!==!1||!C.enabled,Pe=Dn;re!==C.isReverted&&(re&&(te=Math.max(Te(),C.scroll.rec||0),de=C.progress,Q=r&&r.progress()),We&&[We,Xe,J,Ye].forEach(function(rt){return rt.style.display=re?"none":"block"}),re&&(Dn=C,C.update(re)),h&&(!E||!C.isActive)&&(re?Gb(h,Qe,Mt):Uu(h,Qe,Ti(h),A)),re||C.update(re),Dn=Pe,C.isReverted=re)},C.refresh=function(ie,Ee,re,Pe){if(!((Dn||!C.enabled)&&!Ee)){if(h&&ie&&Ci){vn(i,"scrollEnd",Rx);return}!qn&&K&&K(C),Dn=C,ge.tween&&!re&&(ge.tween.kill(),ge.tween=0),U&&U.pause(),x&&r&&(r.revert({kill:!1}).invalidate(),r.getChildren?r.getChildren(!0,!0,!1).forEach(function(W){return W.vars.immediateRender&&W.render(0,!0,!0)}):r.vars.immediateRender&&r.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var rt=ye(),$e=Ce(),Lt=g?g.duration():Ji(L,R),kt=tt<=.01||!tt,Tt=0,xt=Pe||0,dt=_s(re)?re.end:n.end,It=n.endTrigger||d,vt=_s(re)?re.start:n.start||(n.start===0||!d?0:h?"0 0":"0 100%"),$t=C.pinnedContainer=n.pinnedContainer&&Zn(n.pinnedContainer,C),cn=d&&Math.max(0,ot.indexOf(C))||0,Ft=cn,Kt,Qt,rn,br,Zt,Nt,kn,wr,rs,Li,T,F,j;for(ee&&_s(re)&&(F=Be.getProperty(J,R.p),j=Be.getProperty(Ye,R.p));Ft-- >0;)Nt=ot[Ft],Nt.end||Nt.refresh(0,1)||(Dn=C),kn=Nt.pin,kn&&(kn===d||kn===h||kn===$t)&&!Nt.isReverted&&(Li||(Li=[]),Li.unshift(Nt),Nt.revert(!0,!0)),Nt!==ot[Ft]&&(cn--,Ft--);for(On(vt)&&(vt=vt(C)),vt=mm(vt,"start",C),De=bm(vt,d,rt,R,Te(),We,J,C,$e,G,B,Lt,g,C._startClamp&&"_startClamp")||(h?-.001:0),On(dt)&&(dt=dt(C)),di(dt)&&!dt.indexOf("+=")&&(~dt.indexOf(" ")?dt=(di(vt)?vt.split(" ")[0]:"")+dt:(Tt=sc(dt.substr(2),rt),dt=di(vt)?vt:(g?Be.utils.mapRange(0,g.duration(),g.scrollTrigger.start,g.scrollTrigger.end,De):De)+Tt,It=d)),dt=mm(dt,"end",C),Ie=Math.max(De,bm(dt||(It?"100% 0":Lt),It,rt,R,Te()+Tt,Xe,Ye,C,$e,G,B,Lt,g,C._endClamp&&"_endClamp"))||-.001,Tt=0,Ft=cn;Ft--;)Nt=ot[Ft]||{},kn=Nt.pin,kn&&Nt.start-Nt._pinPush<=De&&!g&&Nt.end>0&&(Kt=Nt.end-(C._startClamp?Math.max(0,Nt.start):Nt.start),(kn===d&&Nt.start-Nt._pinPush<De||kn===$t)&&isNaN(vt)&&(Tt+=Kt*(1-Nt.progress)),kn===h&&(xt+=Kt));if(De+=Tt,Ie+=Tt,C._startClamp&&(C._startClamp+=Tt),C._endClamp&&!qn&&(C._endClamp=Ie||-.001,Ie=Math.min(Ie,Ji(L,R))),tt=Ie-De||(De-=.01)&&.001,kt&&(de=Be.utils.clamp(0,1,Be.utils.normalize(De,Ie,te))),C._pinPush=xt,We&&Tt&&(Kt={},Kt[R.a]="+="+Tt,$t&&(Kt[R.p]="-="+Te()),Be.set([We,Xe],Kt)),h&&!(nd&&C.end>=Ji(L,R)))Kt=Ti(h),br=R===fn,rn=Te(),it=parseFloat(Ge(R.a))+xt,!Lt&&Ie>1&&(T=(D?Ct.scrollingElement||pi:L).style,T={style:T,value:T["overflow"+R.a.toUpperCase()]},D&&Ti(At)["overflow"+R.a.toUpperCase()]!=="scroll"&&(T.style["overflow"+R.a.toUpperCase()]="scroll")),Uu(h,Qe,Kt),z=yl(h),Qt=pr(h,!0),wr=B&&Qr(L,br?$n:fn)(),_?(A=[_+R.os2,tt+xt+un],A.t=Qe,Ft=_===an?Nc(h,R)+tt+xt:0,Ft&&(A.push(R.d,Ft+un),Qe.style.flexBasis!=="auto"&&(Qe.style.flexBasis=Ft+un)),Sa(A),$t&&ot.forEach(function(W){W.pin===$t&&W.vars.pinSpacing!==!1&&(W._subPinOffset=!0)}),B&&Te(te)):(Ft=Nc(h,R),Ft&&Qe.style.flexBasis!=="auto"&&(Qe.style.flexBasis=Ft+un)),B&&(Zt={top:Qt.top+(br?rn-De:wr)+un,left:Qt.left+(br?wr:rn-De)+un,boxSizing:"border-box",position:"fixed"},Zt[Ps]=Zt["max"+Pa]=Math.ceil(Qt.width)+un,Zt[Ls]=Zt["max"+Xh]=Math.ceil(Qt.height)+un,Zt[wi]=Zt[wi+To]=Zt[wi+bo]=Zt[wi+Ao]=Zt[wi+wo]="0",Zt[an]=Kt[an],Zt[an+To]=Kt[an+To],Zt[an+bo]=Kt[an+bo],Zt[an+Ao]=Kt[an+Ao],Zt[an+wo]=Kt[an+wo],yt=Wb(Mt,Zt,E),qn&&Te(0)),r?(rs=r._initted,Lu(1),r.render(r.duration(),!0,!0),Ue=Ge(R.a)-it+tt+xt,k=Math.abs(tt-Ue)>1,B&&k&&yt.splice(yt.length-2,2),r.render(0,!0,!0),rs||r.invalidate(!0),r.parent||r.totalTime(r.totalTime()),Lu(0)):Ue=tt,T&&(T.value?T.style["overflow"+R.a.toUpperCase()]=T.value:T.style.removeProperty("overflow-"+R.a));else if(d&&Te()&&!g)for(Qt=d.parentNode;Qt&&Qt!==At;)Qt._pinOffset&&(De-=Qt._pinOffset,Ie-=Qt._pinOffset),Qt=Qt.parentNode;Li&&Li.forEach(function(W){return W.revert(!1,!0)}),C.start=De,C.end=Ie,Re=He=qn?te:Te(),!g&&!qn&&!qr&&(Re<te&&Te(te),C.scroll.rec=0),C.revert(!1,!0),ue=In(),N&&($=-1,N.restart(!0)),Dn=0,r&&I&&(r._initted||Q)&&r.progress()!==Q&&r.progress(Q||0,!0).render(r.time(),!0,!0),(kt||de!==C.progress||g||x||r&&!r._initted)&&(r&&!I&&(r._initted||de||r.vars.immediateRender!==!1)&&r.totalProgress(g&&De<-.001&&!de?Be.utils.normalize(De,Ie,0):de,!0),C.progress=kt||(Re-De)/tt===de?0:de),h&&_&&(Qe._pinOffset=Math.round(C.progress*Ue)),U&&U.invalidate(),isNaN(F)||(F-=Be.getProperty(J,R.p),j-=Be.getProperty(Ye,R.p),El(J,R,F),El(We,R,F-(Pe||0)),El(Ye,R,j),El(Xe,R,j-(Pe||0))),kt&&!qn&&C.update(),u&&!qn&&!ft&&(ft=!0,u(C),ft=!1)}},C.getVelocity=function(){return(Te()-He)/(In()-lo)*1e3||0},C.endAnimation=function(){ja(C.callbackAnimation),r&&(U?U.progress(1):r.paused()?I||ja(r,C.direction<0,1):ja(r,r.reversed()))},C.labelToScroll=function(ie){return r&&r.labels&&(De||C.refresh()||De)+r.labels[ie]/r.duration()*tt||0},C.getTrailing=function(ie){var Ee=ot.indexOf(C),re=C.direction>0?ot.slice(0,Ee).reverse():ot.slice(Ee+1);return(di(ie)?re.filter(function(Pe){return Pe.vars.preventOverlaps===ie}):re).filter(function(Pe){return C.direction>0?Pe.end<=De:Pe.start>=Ie})},C.update=function(ie,Ee,re){if(!(g&&!re&&!ie)){var Pe=qn===!0?te:C.scroll(),rt=ie?0:(Pe-De)/tt,$e=rt<0?0:rt>1?1:rt||0,Lt=C.progress,kt,Tt,xt,dt,It,vt,$t,cn;if(Ee&&(He=Re,Re=g?Te():Pe,S&&(me=pe,pe=r&&!I?r.totalProgress():$e)),p&&h&&!Dn&&!_l&&Ci&&(!$e&&De<Pe+(Pe-He)/(In()-lo)*p?$e=1e-4:$e===1&&Ie>Pe+(Pe-He)/(In()-lo)*p&&($e=.9999)),$e!==Lt&&C.enabled){if(kt=C.isActive=!!$e&&$e<1,Tt=!!Lt&&Lt<1,vt=kt!==Tt,It=vt||!!$e!=!!Lt,C.direction=$e>Lt?1:-1,C.progress=$e,It&&!Dn&&(xt=$e&&!Lt?0:$e===1?1:Lt===1?2:3,I&&(dt=!vt&&O[xt+1]!=="none"&&O[xt+1]||O[xt],cn=r&&(dt==="complete"||dt==="reset"||dt in r))),P&&(vt||cn)&&(cn||f||!r)&&(On(P)?P(C):C.getTrailing(P).forEach(function(rn){return rn.endAnimation()})),I||(U&&!Dn&&!_l?(U._dp._time-U._start!==U._time&&U.render(U._dp._time-U._start),U.resetTo?U.resetTo("totalProgress",$e,r._tTime/r._tDur):(U.vars.totalProgress=$e,U.invalidate().restart())):r&&r.totalProgress($e,!!(Dn&&(ue||ie)))),h){if(ie&&_&&(Qe.style[_+R.os2]=ke),!B)ve(uo(it+Ue*$e));else if(It){if($t=!ie&&$e>Lt&&Ie+1>Pe&&Pe+1>=Ji(L,R),E)if(!ie&&(kt||$t)){var Ft=pr(h,!0),Kt=Pe-De;wm(h,At,Ft.top+(R===fn?Kt:0)+un,Ft.left+(R===fn?0:Kt)+un)}else wm(h,Qe);Sa(kt||$t?yt:z),k&&$e<1&&kt||ve(it+($e===1&&!$t?Ue:0))}}S&&!ge.tween&&!Dn&&!_l&&N.restart(!0),o&&(vt||b&&$e&&($e<1||!Du))&&Ho(o.targets).forEach(function(rn){return rn.classList[kt||b?"add":"remove"](o.className)}),a&&!I&&!ie&&a(C),It&&!Dn?(I&&(cn&&(dt==="complete"?r.pause().totalProgress(1):dt==="reset"?r.restart(!0).pause():dt==="restart"?r.restart(!0):r[dt]()),a&&a(C)),(vt||!Du)&&(c&&vt&&qs(C,c),V[xt]&&qs(C,V[xt]),b&&($e===1?C.kill(!1,1):V[xt]=0),vt||(xt=$e===1?1:3,V[xt]&&qs(C,V[xt]))),y&&!kt&&Math.abs(C.getVelocity())>(fo(y)?y:2500)&&(ja(C.callbackAnimation),U?U.progress(1):ja(r,dt==="reverse"?1:!$e,1))):I&&a&&!Dn&&a(C)}if(ce){var Qt=g?Pe/g.duration()*(g._caScrollDist||0):Pe;M(Qt+(J._isFlipped?1:0)),ce(Qt)}Se&&Se(-Pe/g.duration()*(g._caScrollDist||0))}},C.enable=function(ie,Ee){C.enabled||(C.enabled=!0,vn(L,"resize",ho),D||vn(L,"scroll",$s),K&&vn(i,"refreshInit",K),ie!==!1&&(C.progress=de=0,Re=He=$=Te()),Ee!==!1&&C.refresh())},C.getTween=function(ie){return ie&&ge?ge.tween:U},C.setPositions=function(ie,Ee,re,Pe){if(g){var rt=g.scrollTrigger,$e=g.duration(),Lt=rt.end-rt.start;ie=rt.start+Lt*ie/$e,Ee=rt.start+Lt*Ee/$e}C.refresh(!1,!1,{start:_m(ie,re&&!!C._startClamp),end:_m(Ee,re&&!!C._endClamp)},Pe),C.update()},C.adjustPinSpacing=function(ie){if(A&&ie){var Ee=A.indexOf(R.d)+1;A[Ee]=parseFloat(A[Ee])+ie+un,A[1]=parseFloat(A[1])+ie+un,Sa(A)}},C.disable=function(ie,Ee){if(ie!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Ee||U&&U.pause(),te=0,Ne&&(Ne.uncache=1),K&&xn(i,"refreshInit",K),N&&(N.pause(),ge.tween&&ge.tween.kill()&&(ge.tween=0)),!D)){for(var re=ot.length;re--;)if(ot[re].scroller===L&&ot[re]!==C)return;xn(L,"resize",ho),D||xn(L,"scroll",$s)}},C.kill=function(ie,Ee){C.disable(ie,Ee),U&&!Ee&&U.kill(),l&&delete id[l];var re=ot.indexOf(C);re>=0&&ot.splice(re,1),re===Xn&&oc>0&&Xn--,re=0,ot.forEach(function(Pe){return Pe.scroller===C.scroller&&(re=1)}),re||qn||qr||(C.scroll.rec=0),r&&(r.scrollTrigger=null,ie&&r.revert({kill:!1}),Ee||r.kill()),We&&[We,Xe,J,Ye].forEach(function(Pe){return Pe.parentNode&&Pe.parentNode.removeChild(Pe)}),Ro===C&&(Ro=0),h&&(Ne&&(Ne.uncache=1),re=0,ot.forEach(function(Pe){return Pe.pin===h&&re++}),re||(Ne.spacer=0)),n.onKill&&n.onKill(C)},ot.push(C),C.enable(!1,!1),he&&he(C),r&&r.add&&!tt){var oe=C.update;C.update=function(){C.update=oe,ct.cache++,De||Ie||C.refresh()},Be.delayedCall(.01,C.update),tt=.01,De=Ie=0}else C.refresh();h&&Hb()},i.register=function(n){return la||(Be=n||yx(),Mx()&&window.document&&i.enable(),la=co),la},i.defaults=function(n){if(n)for(var r in n)Sl[r]=n[r];return Sl},i.disable=function(n,r){co=0,ot.forEach(function(a){return a[r?"kill":"disable"](n)}),xn(lt,"wheel",$s),xn(Ct,"scroll",$s),clearInterval(ml),xn(Ct,"touchcancel",Yi),xn(At,"touchstart",Yi),xl(xn,Ct,"pointerdown,touchstart,mousedown",gm),xl(xn,Ct,"pointerup,touchend,mouseup",xm),Ic.kill(),gl(xn);for(var s=0;s<ct.length;s+=3)vl(xn,ct[s],ct[s+1]),vl(xn,ct[s],ct[s+2])},i.enable=function(){if(lt=window,Ct=document,pi=Ct.documentElement,At=Ct.body,Be){if(Ho=Be.utils.toArray,Eo=Be.utils.clamp,td=Be.core.context||Yi,Lu=Be.core.suppressOverwrites||Yi,Hh=lt.history.scrollRestoration||"auto",rd=lt.pageYOffset||0,Be.core.globals("ScrollTrigger",i),At){co=1,va=document.createElement("div"),va.style.height="100vh",va.style.position="absolute",Dx(),Nb(),en.register(Be),i.isTouch=en.isTouch,Ir=en.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),ed=en.isTouch===1,vn(lt,"wheel",$s),kh=[lt,Ct,pi,At],Be.matchMedia?(i.matchMedia=function(u){var f=Be.matchMedia(),d;for(d in u)f.add(d,u[d]);return f},Be.addEventListener("matchMediaInit",function(){Px(),Yh()}),Be.addEventListener("matchMediaRevert",function(){return Cx()}),Be.addEventListener("matchMedia",function(){Ss(0,1),Bs("matchMedia")}),Be.matchMedia().add("(orientation: portrait)",function(){return Nu(),Nu})):console.warn("Requires GSAP 3.11.0 or later"),Nu(),vn(Ct,"scroll",$s);var n=At.hasAttribute("style"),r=At.style,s=r.borderTopStyle,a=Be.core.Animation.prototype,o,l;for(a.revert||Object.defineProperty(a,"revert",{value:function(){return this.time(-.01,!0)}}),r.borderTopStyle="solid",o=pr(At),fn.m=Math.round(o.top+fn.sc())||0,$n.m=Math.round(o.left+$n.sc())||0,s?r.borderTopStyle=s:r.removeProperty("border-top-style"),n||(At.setAttribute("style",""),At.removeAttribute("style")),ml=setInterval(Mm,250),Be.delayedCall(.5,function(){return _l=0}),vn(Ct,"touchcancel",Yi),vn(At,"touchstart",Yi),xl(vn,Ct,"pointerdown,touchstart,mousedown",gm),xl(vn,Ct,"pointerup,touchend,mouseup",xm),jf=Be.utils.checkPrefix("transform"),lc.push(jf),la=In(),Ic=Be.delayedCall(.2,Ss).pause(),ca=[Ct,"visibilitychange",function(){var u=lt.innerWidth,f=lt.innerHeight;Ct.hidden?(hm=u,pm=f):(hm!==u||pm!==f)&&ho()},Ct,"DOMContentLoaded",Ss,lt,"load",Ss,lt,"resize",ho],gl(vn),ot.forEach(function(u){return u.enable(0,1)}),l=0;l<ct.length;l+=3)vl(xn,ct[l],ct[l+1]),vl(xn,ct[l],ct[l+2])}else if(Ct){var c=function u(){i.enable(),Ct.removeEventListener("DOMContentLoaded",u)};Ct.addEventListener("DOMContentLoaded",c)}}},i.config=function(n){"limitCallbacks"in n&&(Du=!!n.limitCallbacks);var r=n.syncInterval;r&&clearInterval(ml)||(ml=r)&&setInterval(Mm,r),"ignoreMobileResize"in n&&(ed=i.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(gl(xn)||gl(vn,n.autoRefreshEvents||"none"),xx=(n.autoRefreshEvents+"").indexOf("resize")===-1)},i.scrollerProxy=function(n,r){var s=Zn(n),a=ct.indexOf(s),o=Os(s);~a&&ct.splice(a,o?6:2),r&&(o?tr.unshift(lt,r,At,r,pi,r):tr.unshift(s,r))},i.clearMatchMedia=function(n){ot.forEach(function(r){return r._ctx&&r._ctx.query===n&&r._ctx.kill(!0,!0)})},i.isInViewport=function(n,r,s){var a=(di(n)?Zn(n):n).getBoundingClientRect(),o=a[s?Ps:Ls]*r||0;return s?a.right-o>0&&a.left+o<lt.innerWidth:a.bottom-o>0&&a.top+o<lt.innerHeight},i.positionInViewport=function(n,r,s){di(n)&&(n=Zn(n));var a=n.getBoundingClientRect(),o=a[s?Ps:Ls],l=r==null?o/2:r in Uc?Uc[r]*o:~r.indexOf("%")?parseFloat(r)*o/100:parseFloat(r)||0;return s?(a.left+l)/lt.innerWidth:(a.top+l)/lt.innerHeight},i.killAll=function(n){if(ot.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var r=Fs.killAll||[];Fs={},r.forEach(function(s){return s()})}},i}();et.version="3.15.1";et.saveStyles=function(i){return i?Ho(i).forEach(function(e){if(e&&e.style){var t=fi.indexOf(e);t>=0&&fi.splice(t,5),fi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Be.core.getCache(e),td())}}):fi};et.revert=function(i,e){return Yh(!i,e)};et.create=function(i,e){return new et(i,e)};et.refresh=function(i){return i?ho(!0):(la||et.register())&&Ss(!0)};et.update=function(i){return++ct.cache&&gr(i===!0?2:0)};et.clearScrollMemory=Lx;et.maxScroll=function(i,e){return Ji(i,e?$n:fn)};et.getScrollFunc=function(i,e){return Qr(Zn(i),e?$n:fn)};et.getById=function(i){return id[i]};et.getAll=function(){return ot.filter(function(i){return i.vars.id!=="ScrollSmoother"})};et.isScrolling=function(){return!!Ci};et.snapDirectional=qh;et.addEventListener=function(i,e){var t=Fs[i]||(Fs[i]=[]);~t.indexOf(e)||t.push(e)};et.removeEventListener=function(i,e){var t=Fs[i],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};et.batch=function(i,e){var t=[],n={},r=e.interval||.016,s=e.batchMax||1e9,a=function(c,u){var f=[],d=[],h=Be.delayedCall(r,function(){u(f,d),f=[],d=[]}).pause();return function(_){f.length||h.restart(!0),f.push(_.trigger),d.push(_),s<=f.length&&h.progress(1)}},o;for(o in e)n[o]=o.substr(0,2)==="on"&&On(e[o])&&o!=="onRefreshInit"?a(o,e[o]):e[o];return On(s)&&(s=s(),vn(et,"refresh",function(){return s=e.batchMax()})),Ho(i).forEach(function(l){var c={};for(o in n)c[o]=n[o];c.trigger=l,t.push(et.create(c))}),t};var Am=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},Ou=function i(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(en.isTouch?" pinch-zoom":""):"none",e===pi&&i(At,t)},bl={auto:1,scroll:1},qb=function(e){var t=e.event,n=e.target,r=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,a=s._gsap||Be.core.getCache(s),o=In(),l;if(!a._isScrollT||o-a._isScrollT>2e3){for(;s&&s!==At&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(bl[(l=Ti(s)).overflowY]||bl[l.overflowX]));)s=s.parentNode;a._isScroll=s&&s!==n&&!Os(s)&&(bl[(l=Ti(s)).overflowY]||bl[l.overflowX]),a._isScrollT=o}(a._isScroll||r==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Nx=function(e,t,n,r){return en.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r=r&&qb,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&vn(Ct,en.eventTypes[0],Cm,!1,!0)},onDisable:function(){return xn(Ct,en.eventTypes[0],Cm,!0)}})},Yb=/(input|label|select|textarea)/i,Rm,Cm=function(e){var t=Yb.test(e.target.tagName);(t||Rm)&&(e._gsapAllow=!0,Rm=t)},$b=function(e){_s(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,r=t.momentum,s=t.allowNestedScroll,a=t.onRelease,o,l,c=Zn(e.target)||pi,u=Be.core.globals().ScrollSmoother,f=u&&u.get(),d=Ir&&(e.content&&Zn(e.content)||f&&e.content!==!1&&!f.smooth()&&f.content()),h=Qr(c,fn),_=Qr(c,$n),x=1,p=(en.isTouch&&lt.visualViewport?lt.visualViewport.scale*lt.visualViewport.width:lt.outerWidth)/lt.innerWidth,m=0,v=On(r)?function(){return r(o)}:function(){return r||2.8},b,S,E=Nx(c,e.type,!0,s),w=function(){return S=!1},g=Yi,y=Yi,P=function(){l=Ji(c,fn),y=Eo(Ir?1:0,l),n&&(g=Eo(0,Ji(c,$n))),b=Ds},R=function(){d._gsap.y=uo(parseFloat(d._gsap.y)+h.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},I=function(){if(S){requestAnimationFrame(w);var ee=uo(o.deltaY/2),G=y(h.v-ee);if(d&&G!==h.v+h.offset){h.offset=G-h.v;var C=uo((parseFloat(d&&d._gsap.y)||0)-h.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",d._gsap.y=C+"px",h.cacheID=ct.cache,gr()}return!0}h.offset&&R(),S=!0},L,H,D,B,V=function(){P(),L.isActive()&&L.vars.scrollY>l&&(h()>l?L.progress(1)&&h(l):L.resetTo("scrollY",l))};return d&&Be.set(d,{y:"+=0"}),e.ignoreCheck=function(O){return Ir&&O.type==="touchmove"&&I()||x>1.05&&O.type!=="touchstart"||o.isGesturing||O.touches&&O.touches.length>1},e.onPress=function(){S=!1;var O=x;x=uo((lt.visualViewport&&lt.visualViewport.scale||1)/p),L.pause(),O!==x&&Ou(c,x>1.01?!0:n?!1:"x"),H=_(),D=h(),P(),b=Ds},e.onRelease=e.onGestureStart=function(O,ee){if(h.offset&&R(),!ee)B.restart(!0);else{ct.cache++;var G=v(),C,K;n&&(C=_(),K=C+G*.05*-O.velocityX/.227,G*=Am(_,C,K,Ji(c,$n)),L.vars.scrollX=g(K)),C=h(),K=C+G*.05*-O.velocityY/.227,G*=Am(h,C,K,Ji(c,fn)),L.vars.scrollY=y(K),L.invalidate().duration(G).play(.01),(Ir&&L.vars.scrollY>=l||C>=l-1)&&Be.to({},{onUpdate:V,duration:G})}a&&a(O)},e.onWheel=function(){L._ts&&L.pause(),In()-m>1e3&&(b=0,m=In())},e.onChange=function(O,ee,G,C,K){if(Ds!==b&&P(),ee&&n&&_(g(C[2]===ee?H+(O.startX-O.x):_()+ee-C[1])),G){h.offset&&R();var ye=K[2]===G,Ce=ye?D+O.startY-O.y:h()+G-K[1],$=y(Ce);ye&&Ce!==$&&(D+=$-Ce),h($)}(G||ee)&&gr()},e.onEnable=function(){Ou(c,n?!1:"x"),et.addEventListener("refresh",V),vn(lt,"resize",V),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=_.smooth=!1),E.enable()},e.onDisable=function(){Ou(c,!0),xn(lt,"resize",V),et.removeEventListener("refresh",V),E.kill()},e.lockAxis=e.lockAxis!==!1,o=new en(e),o.iOS=Ir,Ir&&!h()&&h(1),Ir&&Be.ticker.add(Yi),B=o._dc,L=Be.to(o,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Ix(h,h(),function(){return L.pause()})},onUpdate:gr,onComplete:B.vars.onComplete}),o};et.sort=function(i){if(On(i))return ot.sort(i);var e=lt.pageYOffset||0;return et.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+lt.innerHeight}),ot.sort(i||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};et.observe=function(i){return new en(i)};et.normalizeScroll=function(i){if(typeof i>"u")return Wn;if(i===!0&&Wn)return Wn.enable();if(i===!1){Wn&&Wn.kill(),Wn=i;return}var e=i instanceof en?i:$b(i);return Wn&&Wn.target===e.target&&Wn.kill(),Os(e.target)&&(Wn=e),e};et.core={_getVelocityProp:Qf,_inputObserver:Nx,_scrollers:ct,_proxies:tr,bridge:{ss:function(){Ci||Bs("scrollStart"),Ci=In()},ref:function(){return Dn}}};yx()&&Be.registerPlugin(et);Xt.registerPlugin(et);function Pm(i){const e=new Set,t=[];return(i||[]).forEach(n=>{n.color_id&&!e.has(n.color_id)&&(e.add(n.color_id),t.push({id:n.color_id,name:n.color_name||"لون",hex:n.color_hex||"#262220"}))}),t}function Lm(i,e){const t=i||[],n=t.some(o=>o.color_id!==null&&o.color_id!==void 0),r=t.filter(o=>e?o.color_id===e:!n||o.color_id===null),s=new Set,a=[];return r.forEach(o=>{o.size_id&&!s.has(o.size_id)&&(s.add(o.size_id),a.push({id:o.size_id,name:o.size_name||"مقاس",stock_quantity:Number(o.stock_quantity||0),variant_id:o.id}))}),a}function Dm(i,e,t){const n=i||[];if(n.length===0)return null;const r=n.some(o=>o.color_id!==null&&o.color_id!==void 0),s=n.filter(o=>e?o.color_id===e:!r||o.color_id===null),a=s.some(o=>o.size_id!==null&&o.size_id!==void 0);return s.find(o=>t?o.size_id===t:!a||o.size_id===null)||null}function wl(i,e,t){if(e&&Array.isArray(i)){const n=i.find(r=>r.color_id===e&&r.url);if(n)return n.url}return t}function Fu(i,e){var t;return fetch(i,{method:"POST",headers:{"Content-Type":"application/json","X-CSRF-TOKEN":((t=document.querySelector("meta[name=csrf-token]"))==null?void 0:t.content)||"",Accept:"application/json"},body:JSON.stringify(e)}).then(async n=>{const r=await n.json().catch(()=>({}));return{ok:n.ok&&!!(r.success||r.status),data:r}})}function Kb(i){i.data("productCard",e=>({defaultImage:e.defaultImage,selectedImage:e.defaultImage,activeImage:e.defaultImage,selectedColorId:null,adding:!1,addUrl:e.addUrl,selectColor(t,n){this.selectedColorId=t,this.selectedImage=n||this.defaultImage,this.activeImage=this.selectedImage},previewColor(t){t&&(this.activeImage=t)},resetPreview(){this.activeImage=this.selectedImage},quickAddToCart(){!this.addUrl||this.adding||(this.adding=!0,Fu(this.addUrl,{quantity:1}).then(({ok:t,data:n})=>{var r,s;if(!t){(r=window.toastr)==null||r.error(n.message||"تعذر إضافة القطعة للسلة");return}(s=window.toastr)==null||s.success(n.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:n.cart_count??n.count}}))}).catch(()=>{var t;(t=window.toastr)==null||t.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1}))}})),i.data("productDetail",e=>({productId:e.productId,basePrice:Number(e.basePrice||0),comparePrice:Number(e.comparePrice||0),defaultImage:e.defaultImage,activeImage:e.defaultImage,addUrl:e.addUrl,checkoutUrl:e.checkoutUrl,variants:Array.isArray(e.variants)?e.variants:[],images:Array.isArray(e.images)?e.images:[],fallbackStock:Number(e.fallbackStock||0),selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,sizeGuideOpen:!1,init(){const t=this.variants.find(n=>n.stock_quantity>0)||this.variants[0];t&&(this.selectedColorId=t.color_id||null,this.selectedSizeId=t.size_id||null,this.activeImage=wl(this.images,this.selectedColorId,this.defaultImage))},colors(){return Pm(this.variants)},selectedColorName(){if(!this.selectedColorId)return"";const t=this.colors().find(n=>n.id===this.selectedColorId);return t?t.name:""},sizesForSelectedColor(){return Lm(this.variants,this.selectedColorId)},activeVariant(){return Dm(this.variants,this.selectedColorId,this.selectedSizeId)},galleryImages(){const t=new Set,n=[],r=(s,a=null)=>{s&&!t.has(s)&&(t.add(s),n.push({url:s,color_id:a}))};return this.selectedColorId&&this.images.filter(s=>s.color_id===this.selectedColorId).forEach(s=>r(s.url,s.color_id)),r(this.defaultImage,null),this.images.forEach(s=>r(s.url,s.color_id)),n},selectColor(t){this.selectedColorId=t,this.activeImage=wl(this.images,t,this.defaultImage);const n=this.sizesForSelectedColor();if(!n.some(s=>s.id===this.selectedSizeId&&s.stock_quantity>0)){const s=n.find(a=>a.stock_quantity>0)||n[0];this.selectedSizeId=s?s.id:null}this.clampQuantity()},selectSize(t){this.selectedSizeId=t,this.clampQuantity()},effectivePrice(){const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):this.basePrice},maxStock(){if(this.variants.length===0)return this.fallbackStock;const t=this.activeVariant();return t?Number(t.stock_quantity||0):0},clampQuantity(){const t=Math.max(1,this.maxStock());this.quantity>t&&(this.quantity=t),this.quantity<1&&(this.quantity=1)},increase(){this.quantity<this.maxStock()&&this.quantity++},decrease(){this.quantity>1&&this.quantity--},addToCart(t=!1){var r,s;if(this.adding)return;const n=this.activeVariant();if(this.variants.length>0&&!n){(r=window.toastr)==null||r.warning("يرجى اختيار اللون والمقاس المناسبين");return}if(this.maxStock()<1){(s=window.toastr)==null||s.error("هذا الخيار غير متوفر في المخزون حالياً");return}this.adding=!0,Fu(this.addUrl,{quantity:this.quantity,variant_id:n?n.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:a,data:o})=>{var l,c;if(!a){(l=window.toastr)==null||l.error(o.message||"تعذر إضافة القطعة للسلة");return}(c=window.toastr)==null||c.success(o.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:o.cart_count??o.count}})),t&&this.checkoutUrl&&(window.location.href=this.checkoutUrl)}).catch(()=>{var a;(a=window.toastr)==null||a.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}})),i.data("quickViewModal",e=>({isOpen:!1,loading:!1,error:null,product:null,activeImage:"",selectedColorId:null,selectedSizeId:null,quantity:1,adding:!1,init(){this.$watch("isOpen",t=>{document.body.style.overflow=t?"hidden":""})},open(t){this.isOpen=!0,this.loading=!0,this.error=null,this.product=null,this.activeImage="",this.selectedColorId=null,this.selectedSizeId=null,this.quantity=1;const n=e.replace("__ID__",String(t));fetch(n,{headers:{Accept:"application/json"}}).then(async r=>{if(!r.ok)throw new Error("Failed to load product");const s=await r.json();this.product=s;const a=Array.isArray(s.variants)?s.variants:[],o=a.find(l=>l.stock_quantity>0)||a[0];this.selectedColorId=o?o.color_id:null,this.selectedSizeId=o?o.size_id:null,this.activeImage=wl(s.images,this.selectedColorId,s.image_url)}).catch(()=>{this.error="تعذر تحميل تفاصيل المنتج، يرجى المحاولة مرة أخرى."}).finally(()=>{this.loading=!1})},close(){this.isOpen=!1},colors(){var t;return Pm((t=this.product)==null?void 0:t.variants)},sizesForColor(){var t;return Lm((t=this.product)==null?void 0:t.variants,this.selectedColorId)},activeVariant(){var t;return Dm((t=this.product)==null?void 0:t.variants,this.selectedColorId,this.selectedSizeId)},selectColor(t){var r,s;this.selectedColorId=t,this.activeImage=wl((r=this.product)==null?void 0:r.images,t,((s=this.product)==null?void 0:s.image_url)||"");const n=this.sizesForColor();if(!n.some(a=>a.id===this.selectedSizeId&&a.stock_quantity>0)){const a=n.find(o=>o.stock_quantity>0)||n[0];this.selectedSizeId=a?a.id:null}},effectivePrice(){var n;const t=this.activeVariant();return t&&Number(t.price)>0?Number(t.price):Number(((n=this.product)==null?void 0:n.final_price)||0)},maxStock(){if(!this.product)return 0;if((this.product.variants||[]).length===0)return Number(this.product.available_stock||0);const n=this.activeVariant();return n?Number(n.stock_quantity||0):0},addToCart(){if(!this.product||this.adding||this.maxStock()<1)return;const t=this.activeVariant();this.adding=!0,Fu(this.product.add_to_cart_url,{quantity:this.quantity,variant_id:t?t.id:null,color_id:this.selectedColorId,size_id:this.selectedSizeId}).then(({ok:n,data:r})=>{var s,a;if(!n){(s=window.toastr)==null||s.error(r.message||"تعذر إضافة القطعة للسلة");return}(a=window.toastr)==null||a.success(r.message||"تمت إضافة القطعة إلى السلة بنجاح"),window.dispatchEvent(new CustomEvent("cart-updated",{detail:{count:r.cart_count??r.count}})),this.close()}).catch(()=>{var n;(n=window.toastr)==null||n.error("حدث خطأ أثناء الإضافة للسلة")}).finally(()=>{this.adding=!1})}}))}function Zb(){if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const i=document.querySelectorAll("[data-hero-stagger]");i.length>0&&Xt.from(i,{opacity:0,y:26,rotateX:6,transformPerspective:1e3,duration:.36,stagger:.06,ease:"power3.out",clearProps:"transform,opacity"}),document.querySelectorAll("[data-reveal-3d]").forEach(s=>{Xt.from(s,{opacity:0,y:30,rotateX:6,transformPerspective:1100,duration:.38,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 88%",once:!0}})}),document.querySelectorAll("[data-fashion-grid]").forEach(s=>{const a=s.querySelectorAll("[data-fashion-card]");a.length>0&&Xt.from(a,{opacity:0,y:22,rotateX:5,transformPerspective:1e3,duration:.34,stagger:.05,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})});const n=document.querySelector("[data-hero-stage]");n&&Xt.to(n,{yPercent:-4,ease:"none",scrollTrigger:{trigger:n,start:"top bottom",end:"bottom top",scrub:.8}}),document.querySelectorAll("[data-marquee-track]").forEach(s=>{const a=s.parentElement;if(!a)return;const o=s.scrollWidth-a.clientWidth;if(o>8){const l=getComputedStyle(s).direction==="rtl",c=Math.min(o,s.scrollWidth*.35);Xt.to(s,{x:l?c:-c,duration:16,ease:"none",repeat:-1,yoyo:!0})}}),window.addEventListener("load",()=>{et.sort(),et.refresh()},{once:!0})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $h="187",Jb=0,Im=1,Qb=2,uc=1,jb=2,po=3,zs=0,ai=1,jn=2,Ma=0,Co=1,Oc=2,Nm=3,Um=4,ew=5,ua=100,tw=101,nw=102,iw=103,rw=104,sw=200,aw=201,ow=202,lw=203,Ux=204,Ox=205,cw=206,uw=207,fw=208,dw=209,hw=210,pw=211,mw=212,_w=213,gw=214,ad=0,od=1,ld=2,Vo=3,cd=4,ud=5,fd=6,dd=7,Fx=0,xw=1,vw=2,xr=0,Bx=1,zx=2,kx=3,tl=4,Hx=5,Gx=6,Vx=7,Wx=300,La=301,Wo=302,Bu=303,zu=304,hd=1e3,_r=1001,pd=1002,wn=1003,Sw=1004,Tl=1005,ei=1006,ku=1007,Hr=1008,_i=1009,Xx=1010,qx=1011,Xo=1012,Kh=1013,rr=1014,Qi=1015,sr=1016,Zh=1017,Jh=1018,Da=1020,Yx=35902,$x=35899,Kx=1021,Zx=1022,ji=1023,jr=1026,Gr=1027,Jx=1028,Qh=1029,ks=1030,jh=1031,ep=1033,fc=33776,dc=33777,hc=33778,pc=33779,md=35840,_d=35841,gd=35842,xd=35843,vd=36196,Sd=37492,Md=37496,yd=37488,Ed=37489,Fc=37490,bd=37491,wd=37808,Td=37809,Ad=37810,Rd=37811,Cd=37812,Pd=37813,Ld=37814,Dd=37815,Id=37816,Nd=37817,Ud=37818,Od=37819,Fd=37820,Bd=37821,zd=36492,kd=36494,Hd=36495,Gd=36283,Vd=36284,Bc=36285,Wd=36286,Mw=3200,Xd=0,yw=1,Ur="",dn="srgb",zc="srgb-linear",kc="linear",Pt="srgb",Hu=7680,Ew=519,bw=512,ww=513,Tw=514,Qx=515,Aw=516,Rw=517,jx=518,ev=519,Cw=35044,Om="300 es",Bi=2e3,qo=2001;function Pw(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lw(){const i=Yo("canvas");return i.style.display="block",i}const Fm={};function Bm(...i){const e="THREE."+i.shift();console.log(e,...i)}function tv(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=tv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=tv(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mc(...i){const e=i.join(" ");e in Fm||(Fm[e]=!0,Ze(...i))}function Dw(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Iw={[ad]:ad,[ld]:fd,[cd]:cd,[Vo]:ud,[od]:od,[fd]:ld,[dd]:dd,[ud]:Vo};class Ws{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=Math.PI/180,qd=180/Math.PI;function nl(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Nw(i,e){return(i%e+e)%e}function Vu(i,e,t){return(1-t)*i+t*e}function Uw(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ow(i,e){if(e.constructor===Float32Array)return i;const t=tp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fw(i,e){if(e.constructor===Float32Array)return i;const t=tp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const mp=class mp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mp.prototype.isVector2=!0;let Ve=mp;class Va{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[a+0],h=s[a+1],_=s[a+2],x=s[a+3];if(f!==x||l!==d||c!==h||u!==_){let p=l*d+c*h+u*_+f*x;p<0&&(d=-d,h=-h,_=-_,x=-x,p=-p);let m=1-o;if(p<.9995){const v=Math.acos(p),b=Math.sin(v);m=Math.sin(m*v)/b,o=Math.sin(o*v)/b,l=l*m+d*o,c=c*m+h*o,u=u*m+_*o,f=f*m+x*o}else{l=l*m+d*o,c=c*m+h*o,u=u*m+_*o,f=f*m+x*o;const v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[a],d=s[a+1],h=s[a+2],_=s[a+3];return e[t]=o*_+u*f+l*h-c*d,e[t+1]=l*_+u*d+c*f-o*h,e[t+2]=c*_+u*h+o*d-l*f,e[t+3]=u*_-o*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(r/2),f=o(s/2),d=l(n/2),h=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"YXZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"ZXY":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"ZYX":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"YZX":this._x=d*u*f+c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f-d*h*_;break;case"XZY":this._x=d*u*f-c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f+d*h*_;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(a-r)*h}else if(n>o&&n>f){const h=2*Math.sqrt(1+n-o-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+c)/h}else if(o>f){const h=2*Math.sqrt(1+o-n-f);this._w=(s-c)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-n-o);this._w=(a-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-n*c,this._z=s*u+a*c+n*l-r*o,this._w=a*u-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _p=class _p{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-s*f,this.z=r+l*f+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_p.prototype.isVector3=!0;let Z=_p;const Wu=new Z,zm=new Va,gp=class gp{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],h=n[5],_=n[8],x=r[0],p=r[3],m=r[6],v=r[1],b=r[4],S=r[7],E=r[2],w=r[5],g=r[8];return s[0]=a*x+o*v+l*E,s[3]=a*p+o*b+l*w,s[6]=a*m+o*S+l*g,s[1]=c*x+u*v+f*E,s[4]=c*p+u*b+f*w,s[7]=c*m+u*S+f*g,s[2]=d*x+h*v+_*E,s[5]=d*p+h*b+_*w,s[8]=d*m+h*S+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*s*u+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,d=o*l-u*s,h=c*s-a*l,_=t*f+n*d+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=f*x,e[1]=(r*c-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=h*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return mc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(e,t)),this}rotate(e){return mc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-e)),this}translate(e,t){return mc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gp.prototype.isMatrix3=!0;let Je=gp;const Xu=new Je,km=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hm=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bw(){const i={enabled:!0,workingColorSpace:zc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(r.r=ya(r.r),r.g=ya(r.g),r.b=ya(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?kc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zc]:{primaries:e,whitePoint:n,transfer:kc,toXYZ:km,fromXYZ:Hm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:km,fromXYZ:Hm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const pt=Bw();function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ya(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ks;class zw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ks===void 0&&(Ks=Yo("canvas")),Ks.width=e.width,Ks.height=e.height;const r=Ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=vr(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vr(t[n]/255)*255):t[n]=vr(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kw=0;class np{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kw++}),this.uuid=nl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qu(r[a].image)):s.push(qu(r[a]))}else s=qu(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function qu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zw.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}let Hw=0;const Yu=new Z;class An extends Ws{constructor(e=An.DEFAULT_IMAGE,t=An.DEFAULT_MAPPING,n=_r,r=_r,s=ei,a=Hr,o=ji,l=_i,c=An.DEFAULT_ANISOTROPY,u=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hw++}),this.uuid=nl(),this.name="",this.source=new np(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hd:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hd:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Wx;An.DEFAULT_ANISOTROPY=1;const xp=class xp{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],_=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(h+1)/2,E=(m+1)/2,w=(u+d)/4,g=(f+x)/4,y=(_+p)/4;return b>S&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=w/n,s=g/n):S>E?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=y/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=g/s,r=y/s),this.set(n,r,s,t),this}let v=Math.sqrt((p-_)*(p-_)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xp.prototype.isVector4=!0;let qt=xp;class Gw extends Ws{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const r=n.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new np(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Gw{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nv extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vw extends An{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=wn,this.minFilter=wn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vc=class Vc{constructor(e,t,n,r,s,a,o,l,c,u,f,d,h,_,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,u,f,d,h,_,x,p)}set(e,t,n,r,s,a,o,l,c,u,f,d,h,_,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vc().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),a=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=a*u,h=a*f,_=o*u,x=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+_*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=_+h*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,_=c*u,x=c*f;t[0]=d+x*o,t[4]=_*o-h,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-_,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,_=c*u,x=c*f;t[0]=d-x*o,t[4]=-a*f,t[8]=_+h*o,t[1]=h+_*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,h=a*f,_=o*u,x=o*f;t[0]=l*u,t[4]=_*c-h,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=h*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,h=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=x-d*f,t[8]=_*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*f+_,t[10]=d-x*f}else if(e.order==="XZY"){const d=a*l,h=a*c,_=o*l,x=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=a*u,t[9]=h*f-_,t[2]=_*f-h,t[6]=o*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ww,e,Xw)}lookAt(e,t,n){const r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Rr.crossVectors(n,ci),Rr.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Rr.crossVectors(n,ci)),Rr.normalize(),Al.crossVectors(ci,Rr),r[0]=Rr.x,r[4]=Al.x,r[8]=ci.x,r[1]=Rr.y,r[5]=Al.y,r[9]=ci.y,r[2]=Rr.z,r[6]=Al.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],h=n[13],_=n[2],x=n[6],p=n[10],m=n[14],v=n[3],b=n[7],S=n[11],E=n[15],w=r[0],g=r[4],y=r[8],P=r[12],R=r[1],I=r[5],L=r[9],H=r[13],D=r[2],B=r[6],V=r[10],O=r[14],ee=r[3],G=r[7],C=r[11],K=r[15];return s[0]=a*w+o*R+l*D+c*ee,s[4]=a*g+o*I+l*B+c*G,s[8]=a*y+o*L+l*V+c*C,s[12]=a*P+o*H+l*O+c*K,s[1]=u*w+f*R+d*D+h*ee,s[5]=u*g+f*I+d*B+h*G,s[9]=u*y+f*L+d*V+h*C,s[13]=u*P+f*H+d*O+h*K,s[2]=_*w+x*R+p*D+m*ee,s[6]=_*g+x*I+p*B+m*G,s[10]=_*y+x*L+p*V+m*C,s[14]=_*P+x*H+p*O+m*K,s[3]=v*w+b*R+S*D+E*ee,s[7]=v*g+b*I+S*B+E*G,s[11]=v*y+b*L+S*V+E*C,s[15]=v*P+b*H+S*O+E*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],_=e[3],x=e[7],p=e[11],m=e[15],v=l*h-c*d,b=o*h-c*f,S=o*d-l*f,E=a*h-c*u,w=a*d-l*u,g=a*f-o*u;return t*(x*v-p*b+m*S)-n*(_*v-p*E+m*w)+r*(_*b-x*E+m*g)-s*(_*S-x*w+p*g)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],_=e[12],x=e[13],p=e[14],m=e[15],v=t*o-n*a,b=t*l-r*a,S=t*c-s*a,E=n*l-r*o,w=n*c-s*o,g=r*c-s*l,y=u*x-f*_,P=u*p-d*_,R=u*m-h*_,I=f*p-d*x,L=f*m-h*x,H=d*m-h*p,D=v*H-b*L+S*I+E*R-w*P+g*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/D;return e[0]=(o*H-l*L+c*I)*B,e[1]=(r*L-n*H-s*I)*B,e[2]=(x*g-p*w+m*E)*B,e[3]=(d*w-f*g-h*E)*B,e[4]=(l*R-a*H-c*P)*B,e[5]=(t*H-r*R+s*P)*B,e[6]=(p*S-_*g-m*b)*B,e[7]=(u*g-d*S+h*b)*B,e[8]=(a*L-o*R+c*y)*B,e[9]=(n*R-t*L-s*y)*B,e[10]=(_*w-x*S+m*v)*B,e[11]=(f*S-u*w-h*v)*B,e[12]=(o*P-a*I-l*y)*B,e[13]=(t*I-n*P+r*y)*B,e[14]=(x*b-_*E-p*v)*B,e[15]=(u*E-f*b+d*v)*B,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+n,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,f=o+o,d=s*c,h=s*u,_=s*f,x=a*u,p=a*f,m=o*f,v=l*c,b=l*u,S=l*f,E=n.x,w=n.y,g=n.z;return r[0]=(1-(x+m))*E,r[1]=(h+S)*E,r[2]=(_-b)*E,r[3]=0,r[4]=(h-S)*w,r[5]=(1-(d+m))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(_+b)*g,r[9]=(p-v)*g,r[10]=(1-(d+x))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Zs.set(r[0],r[1],r[2]).length();const o=Zs.set(r[4],r[5],r[6]).length(),l=Zs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ii.copy(this);const c=1/a,u=1/o,f=1/l;return Ii.elements[0]*=c,Ii.elements[1]*=c,Ii.elements[2]*=c,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=f,Ii.elements[9]*=f,Ii.elements[10]*=f,t.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Bi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r);let _,x;if(l)_=s/(a-s),x=a*s/(a-s);else if(o===Bi)_=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qo)_=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Bi,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r);let _,x;if(l)_=1/(a-s),x=a/(a-s);else if(o===Bi)_=-2/(a-s),x=-(a+s)/(a-s);else if(o===qo)_=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vc.prototype.isMatrix4=!0;let Ot=Vc;const Zs=new Z,Ii=new Ot,Ww=new Z(0,0,0),Xw=new Z(1,1,1),Rr=new Z,Al=new Z,ci=new Z,Gm=new Ot,Vm=new Va;class es{constructor(e=0,t=0,n=0,r=es.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vm.setFromEuler(this),this.setFromQuaternion(Vm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}es.DEFAULT_ORDER="XYZ";class ip{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qw=0;const Wm=new Z,Js=new Va,or=new Ot,Rl=new Z,eo=new Z,Yw=new Z,$w=new Va,Xm=new Z(1,0,0),qm=new Z(0,1,0),Ym=new Z(0,0,1),$m={type:"added"},Kw={type:"removed"},Qs={type:"childadded",child:null},$u={type:"childremoved",child:null};class Rn extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qw++}),this.uuid=nl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const e=new Z,t=new es,n=new Va,r=new Z(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Je}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ip,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Xm,e)}rotateY(e){return this.rotateOnAxis(qm,e)}rotateZ(e){return this.rotateOnAxis(Ym,e)}translateOnAxis(e,t){return Wm.copy(e).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xm,e)}translateY(e){return this.translateOnAxis(qm,e)}translateZ(e){return this.translateOnAxis(Ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rl.copy(e):Rl.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(eo,Rl,this.up):or.lookAt(Rl,eo,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Js.setFromRotationMatrix(or),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($m),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kw),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($m),Qs.child=e,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Yw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,$w,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),_.length>0&&(n.nodes=_)}return n.object=r,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rn.DEFAULT_UP=new Z(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Fn extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zw={type:"move"};class Ku{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,_=.005;c.inputState.pinching&&d>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function Zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class mt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=Nw(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Zu(a,s,e+1/3),this.g=Zu(a,s,e),this.b=Zu(a,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=dn){function n(s){s!==void 0&&parseFloat(s)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=iv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return pt.workingToColorSpace(Ln.copy(this),e),Math.round(ht(Ln.r*255,0,255))*65536+Math.round(ht(Ln.g*255,0,255))*256+Math.round(ht(Ln.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Ln.copy(this),t);const n=Ln.r,r=Ln.g,s=Ln.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=dn){pt.workingToColorSpace(Ln.copy(this),e);const t=Ln.r,n=Ln.g,r=Ln.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Cl);const n=Vu(Cr.h,Cl.h,t),r=Vu(Cr.s,Cl.s,t),s=Vu(Cr.l,Cl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new mt;mt.NAMES=iv;class ou extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ni=new Z,lr=new Z,Ju=new Z,cr=new Z,js=new Z,ea=new Z,Km=new Z,Qu=new Z,ju=new Z,ef=new Z,tf=new qt,nf=new qt,rf=new qt;class Fi{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ni.subVectors(e,t),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ni.subVectors(r,t),lr.subVectors(n,t),Ju.subVectors(e,t);const a=Ni.dot(Ni),o=Ni.dot(lr),l=Ni.dot(Ju),c=lr.dot(lr),u=lr.dot(Ju),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-o*u)*d,_=(a*u-o*l)*d;return s.set(1-h-_,_,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,cr.x),l.addScaledVector(a,cr.y),l.addScaledVector(o,cr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return tf.setScalar(0),nf.setScalar(0),rf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,n),rf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tf,s.x),a.addScaledVector(nf,s.y),a.addScaledVector(rf,s.z),a}static isFrontFacing(e,t,n,r){return Ni.subVectors(n,t),lr.subVectors(e,t),Ni.cross(lr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ni.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return Fi.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return Fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;js.subVectors(r,n),ea.subVectors(s,n),Qu.subVectors(e,n);const l=js.dot(Qu),c=ea.dot(Qu);if(l<=0&&c<=0)return t.copy(n);ju.subVectors(e,r);const u=js.dot(ju),f=ea.dot(ju);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(js,a);ef.subVectors(e,s);const h=js.dot(ef),_=ea.dot(ef);if(_>=0&&h<=_)return t.copy(s);const x=h*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(ea,o);const p=u*_-h*f;if(p<=0&&f-u>=0&&h-_>=0)return Km.subVectors(s,r),o=(f-u)/(f-u+(h-_)),t.copy(r).addScaledVector(Km,o);const m=1/(p+x+d);return a=x*m,o=d*m,t.copy(n).addScaledVector(js,a).addScaledVector(ea,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class il{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(s,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pl.copy(n.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Ll.subVectors(this.max,to),ta.subVectors(e.a,to),na.subVectors(e.b,to),ia.subVectors(e.c,to),Pr.subVectors(na,ta),Lr.subVectors(ia,na),cs.subVectors(ta,ia);let t=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-cs.z,cs.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,cs.z,0,-cs.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-cs.y,cs.x,0];return!sf(t,ta,na,ia,Ll)||(t=[1,0,0,0,1,0,0,0,1],!sf(t,ta,na,ia,Ll))?!1:(Dl.crossVectors(Pr,Lr),t=[Dl.x,Dl.y,Dl.z],sf(t,ta,na,ia,Ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ui=new Z,Pl=new il,ta=new Z,na=new Z,ia=new Z,Pr=new Z,Lr=new Z,cs=new Z,to=new Z,Ll=new Z,Dl=new Z,us=new Z;function sf(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){us.fromArray(i,s);const o=r.x*Math.abs(us.x)+r.y*Math.abs(us.y)+r.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=n.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const sn=new Z,Il=new Ve;let Jw=0;class Sr extends Ws{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cw,this.updateRanges=[],this.gpuType=Qi,this.version=0,this._normalizationScale=e!==void 0?tp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ow(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fw(e,this.array)}}class rv extends Sr{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sv extends Sr{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tn extends Sr{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Qw=new il,no=new Z,af=new Z;class lu{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qw.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(no,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(af)),this.expandByPoint(no.copy(e.center).sub(af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jw=0;const Ei=new Ot,of=new Rn,ra=new Z,ui=new il,io=new il,gn=new Z;class li extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=nl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pw(e)?sv:rv)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new il);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lu);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];io.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(ui.min,io.min),ui.expandByPoint(gn),gn.addVectors(ui.max,io.max),ui.expandByPoint(gn)):(ui.expandByPoint(io.min),ui.expandByPoint(io.max))}ui.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)gn.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(e,c),gn.add(ra)),r=Math.max(r,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Sr(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new Z,l[P]=new Z;const u=new Z,f=new Z,d=new Z,h=new Ve,_=new Ve,x=new Ve,p=new Z,m=new Z;function v(P,R,I){c[P]=c[R]=c[I]=1,u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,I),h.fromBufferAttribute(s,P),_.fromBufferAttribute(s,R),x.fromBufferAttribute(s,I),f.sub(u),d.sub(u),_.sub(h),x.sub(h);const L=1/(_.x*x.y-x.x*_.y);isFinite(L)&&(p.copy(f).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(L),m.copy(d).multiplyScalar(_.x).addScaledVector(f,-x.x).multiplyScalar(L),o[P].add(p),o[R].add(p),o[I].add(p),l[P].add(m),l[R].add(m),l[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){const I=b[P],L=I.start,H=I.count;for(let D=L,B=L+H;D<B;D+=3)v(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new Z,E=new Z,w=new Z,g=new Z;function y(P){w.fromBufferAttribute(r,P),g.copy(w);const R=o[P];S.copy(R),S.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(g,R);const L=E.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,R=n.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sr(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const r=new Z,s=new Z,a=new Z,o=new Z,l=new Z,c=new Z,u=new Z,f=new Z;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,d=new c.constructor(l.length*u);let h=0,_=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*u;for(let m=0;m<u;m++)d[_++]=c[h++]}return new Sr(d,u,f)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new li,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lf=new Z,eT=new Z,tT=new Je;class Nr{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=lf.subVectors(n,t).cross(eT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(lf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tT.getNormalMatrix(e),r=this.coplanarPoint(lf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let nT=0;class Wa extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nT++}),this.uuid=nl(),this.name="",this.type="Material",this.blending=Co,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ux,this.blendDst=Ox,this.blendEquation=ua,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ew,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hu,this.stencilZFail=Hu,this.stencilZPass=Hu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Nr().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fr=new Z,cf=new Z,Nl=new Z,Ul=new Z;class rp{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cf.copy(e).add(t).multiplyScalar(.5),Nl.copy(t).sub(e).normalize(),Ul.copy(this.origin).sub(cf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Nl),o=Ul.dot(this.direction),l=-Ul.dot(Nl),c=Ul.lengthSq(),u=Math.abs(1-a*a);let f,d,h,_;if(u>0)if(f=a*l-o,d=a*o-l,_=s*u,f>=0)if(d>=-_)if(d<=_){const x=1/u;f*=x,d*=x,h=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(cf).addScaledVector(Nl,d),h}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const n=fr.dot(this.direction),r=fr.dot(fr)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,n,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,d=e.y-a.y,h=e.z-a.z,_=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let g,y,P,R,I,L,H,D,B,V,O,ee;if(S>=E&&S>=w?(P=l,L=f,B=_,ee=m,l>=0?(g=c,y=u,R=d,I=h,H=x,D=p,V=v,O=b):(g=u,y=c,R=h,I=d,H=p,D=x,V=b,O=v)):E>=w?(P=c,L=d,B=x,ee=v,c>=0?(g=u,y=l,R=h,I=f,H=p,D=_,V=b,O=m):(g=l,y=u,R=f,I=h,H=_,D=p,V=m,O=b)):(P=u,L=h,B=p,ee=b,u>=0?(g=l,y=c,R=f,I=d,H=_,D=x,V=m,O=v):(g=c,y=l,R=d,I=f,H=x,D=_,V=v,O=m)),P===0)return null;const G=g/P,C=y/P,K=1/P,ye=R-G*L,Ce=I-C*L,$=H-G*B,ue=D-C*B,de=V-G*ee,Te=O-C*ee,ge=de*ue-Te*$,Ne=ye*Te-Ce*de,Ke=$*Ce-ue*ye;if(r){if(ge<0||Ne<0||Ke<0)return null}else if((ge<0||Ne<0||Ke<0)&&(ge>0||Ne>0||Ke>0))return null;const Re=ge+Ne+Ke;if(Re===0)return null;const He=K*(ge*L+Ne*B+Ke*ee);return(Re>0?He<0:He>0)?null:this.at(He/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sp extends Wa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=Fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zm=new Ot,fs=new rp,Ol=new lu,Jm=new Z,Fl=new Z,Bl=new Z,zl=new Z,uf=new Z,kl=new Z,Qm=new Z,Hl=new Z;class ut extends Rn{constructor(e=new li,t=new sp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],f=s[l];u!==0&&(uf.fromBufferAttribute(f,e),a?kl.addScaledVector(uf,u):kl.addScaledVector(uf.sub(t),u))}t.add(kl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(Ol.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ol,Jm)===null||fs.origin.distanceToSquared(Jm)>(e.far-e.near)**2))&&(Zm.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Zm),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const p=d[_],m=a[p.materialIndex],v=Math.max(p.start,h.start),b=Math.min(o.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=b;S<E;S+=3){const w=o.getX(S),g=o.getX(S+1),y=o.getX(S+2);r=Gl(this,m,e,n,c,u,f,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let p=_,m=x;p<m;p+=3){const v=o.getX(p),b=o.getX(p+1),S=o.getX(p+2);r=Gl(this,a,e,n,c,u,f,v,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){const p=d[_],m=a[p.materialIndex],v=Math.max(p.start,h.start),b=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let S=v,E=b;S<E;S+=3){const w=S,g=S+1,y=S+2;r=Gl(this,m,e,n,c,u,f,w,g,y),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let p=_,m=x;p<m;p+=3){const v=p,b=p+1,S=p+2;r=Gl(this,a,e,n,c,u,f,v,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function iT(i,e,t,n,r,s,a,o){let l;if(e.side===ai?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===zs,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Hl);return c<t.near||c>t.far?null:{distance:c,point:Hl.clone(),object:i}}function Gl(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Fl),i.getVertexPosition(l,Bl),i.getVertexPosition(c,zl);const u=iT(i,e,t,n,Fl,Bl,zl,Qm);if(u){const f=new Z;Fi.getBarycoord(Qm,Fl,Bl,zl,f),r&&(u.uv=Fi.getInterpolatedAttribute(r,o,l,c,f,new Ve)),s&&(u.uv1=Fi.getInterpolatedAttribute(s,o,l,c,f,new Ve)),a&&(u.normal=Fi.getInterpolatedAttribute(a,o,l,c,f,new Z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new Z,materialIndex:0};Fi.getNormal(Fl,Bl,zl,d.normal),u.face=d,u.barycoord=f}return u}class rT extends An{constructor(e=null,t=1,n=1,r,s,a,o,l,c=wn,u=wn,f,d){super(null,a,o,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ds=new lu,sT=new Ve(.5,.5),Vl=new Z;class $o{constructor(e=new Nr,t=new Nr,n=new Nr,r=new Nr,s=new Nr,a=new Nr){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],_=s[8],x=s[9],p=s[10],m=s[11],v=s[12],b=s[13],S=s[14],E=s[15];if(r[0].setComponents(c-a,h-u,m-_,E-v).normalize(),r[1].setComponents(c+a,h+u,m+_,E+v).normalize(),r[2].setComponents(c+o,h+f,m+x,E+b).normalize(),r[3].setComponents(c-o,h-f,m-x,E-b).normalize(),n)r[4].setComponents(l,d,p,S).normalize(),r[5].setComponents(c-l,h-d,m-p,E-S).normalize();else if(r[4].setComponents(c-l,h-d,m-p,E-S).normalize(),t===Bi)r[5].setComponents(c+l,h+d,m+p,E+S).normalize();else if(t===qo)r[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=sT.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Vl.x=r.normal.x>0?e.max.x:e.min.x,Vl.y=r.normal.y>0?e.max.y:e.min.y,Vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jm=new Ot;class ap{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];jm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new $o),n[r].setFromProjectionMatrix(jm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $o),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new ap().copy(this)}}class op extends Wa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const e_=new Ot,Yd=new rp,Wl=new lu,Xl=new Z;class av extends Rn{constructor(e=new li,t=new op){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wl.copy(n.boundingSphere),Wl.applyMatrix4(r),Wl.radius+=s,e.ray.intersectsSphere(Wl)===!1)return;e_.copy(r).invert(),Yd.copy(e.ray).applyMatrix4(e_);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);for(let _=d,x=h;_<x;_++){const p=c.getX(_);Xl.fromBufferAttribute(f,p),t_(Xl,p,l,r,e,t,this)}}else{const d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let _=d,x=h;_<x;_++)Xl.fromBufferAttribute(f,_),t_(Xl,_,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function t_(i,e,t,n,r,s,a){const o=Yd.distanceSqToPoint(i);if(o<t){const l=new Z;Yd.closestPointToPoint(i,l),l.applyMatrix4(n);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ov extends An{constructor(e=[],t=La,n,r,s,a,o,l,c,u){super(e,t,n,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class aT extends An{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends An{constructor(e,t,n=rr,r,s,a,o=wn,l=wn,c,u=jr,f=1){if(u!==jr&&u!==Gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:f};super(d,r,s,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new np(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class lv extends Ia{constructor(e,t=rr,n=La,r,s,a=wn,o=wn,l,c=jr){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class cv extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xa extends li{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,n,t,e,a,s,0),_("z","y","x",1,-1,n,t,-e,a,s,1),_("x","z","y",1,1,e,n,t,r,a,2),_("x","z","y",1,-1,e,n,-t,r,a,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(f,2));function _(x,p,m,v,b,S,E,w,g,y,P){const R=S/g,I=E/y,L=S/2,H=E/2,D=w/2,B=g+1,V=y+1;let O=0,ee=0;const G=new Z;for(let C=0;C<V;C++){const K=C*I-H;for(let ye=0;ye<B;ye++){const Ce=ye*R-L;G[x]=Ce*v,G[p]=K*b,G[m]=D,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=w>0?1:-1,u.push(G.x,G.y,G.z),f.push(ye/g),f.push(1-C/y),O+=1}}for(let C=0;C<y;C++)for(let K=0;K<g;K++){const ye=d+K+B*C,Ce=d+K+B*(C+1),$=d+(K+1)+B*(C+1),ue=d+(K+1)+B*C;l.push(ye,Ce,ue),l.push(Ce,$,ue),ee+=6}o.addGroup(h,ee,P),h+=ee,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Bn extends li{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],d=[],h=[];let _=0;const x=[],p=n/2;let m=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new tn(f,3)),this.setAttribute("normal",new tn(d,3)),this.setAttribute("uv",new tn(h,2));function v(){const S=new Z,E=new Z;let w=0;const g=(t-e)/n;for(let y=0;y<=s;y++){const P=[],R=y/s,I=R*(t-e)+e;for(let L=0;L<=r;L++){const H=L/r,D=H*l+o,B=Math.sin(D),V=Math.cos(D);E.x=I*B,E.y=-R*n+p,E.z=I*V,f.push(E.x,E.y,E.z),S.set(B,g,V).normalize(),d.push(S.x,S.y,S.z),h.push(H,1-R),P.push(_++)}x.push(P)}for(let y=0;y<r;y++)for(let P=0;P<s;P++){const R=x[P][y],I=x[P+1][y],L=x[P+1][y+1],H=x[P][y+1];(e>0||P!==0)&&(u.push(R,I,H),w+=3),(t>0||P!==s-1)&&(u.push(I,L,H),w+=3)}c.addGroup(m,w,0),m+=w}function b(S){const E=_,w=new Ve,g=new Z;let y=0;const P=S===!0?e:t,R=S===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,p*R,0),d.push(0,R,0),h.push(.5,.5),_++;const I=_;for(let L=0;L<=r;L++){const D=L/r*l+o,B=Math.cos(D),V=Math.sin(D);g.x=P*V,g.y=p*R,g.z=P*B,f.push(g.x,g.y,g.z),d.push(0,R,0),w.x=B*.5+.5,w.y=V*.5*R+.5,h.push(w.x,w.y),_++}for(let L=0;L<r;L++){const H=E+L,D=I+L;S===!0?u.push(D,D+1,H):u.push(D+1,D,H),y+=3}c.addGroup(m,y,S===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cu extends Bn{constructor(e=1,t=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new cu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lp extends li{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,f=new Z,d=new Ve,h=new Z,_=new Z,x=new Z;let p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-p,h.z=m*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,h.x=m*1,h.y=-p,h.z=m*0,_.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(_)}for(let v=0;v<=t;v++){const b=n+v*u*r,S=Math.sin(b),E=Math.cos(b);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*S,f.y=e[w].y,f.z=e[w].x*E,a.push(f.x,f.y,f.z),d.x=v/t,d.y=w/(e.length-1),o.push(d.x,d.y);const g=l[3*w+0]*S,y=l[3*w+1],P=l[3*w+0]*E;c.push(g,y,P)}}for(let v=0;v<t;v++)for(let b=0;b<e.length-1;b++){const S=b+v*e.length,E=S,w=S+e.length,g=S+e.length+1,y=S+1;s.push(E,w,y),s.push(g,y,w)}this.setIndex(s),this.setAttribute("position",new tn(a,3)),this.setAttribute("uv",new tn(o,2)),this.setAttribute("normal",new tn(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lp(e.points,e.segments,e.phiStart,e.phiLength)}}class rl extends li{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,u=l+1,f=e/o,d=t/l,h=[],_=[],x=[],p=[];for(let m=0;m<u;m++){const v=m*d-a;for(let b=0;b<c;b++){const S=b*f-s;_.push(S,-v,0),x.push(0,0,1),p.push(b/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const b=v+c*m,S=v+c*(m+1),E=v+1+c*(m+1),w=v+1+c*m;h.push(b,S,w),h.push(S,E,w)}this.setIndex(h),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.width,e.height,e.widthSegments,e.heightSegments)}}class Hc extends li{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new Z,d=new Z,h=[],_=[],x=[],p=[];for(let m=0;m<=n;m++){const v=[],b=m/n,S=a+b*o,E=e*Math.cos(S),w=Math.sqrt(e*e-E*E);let g=0;m===0&&a===0?g=.5/t:m===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){const P=y/t,R=r+P*s;f.x=-w*Math.cos(R),f.y=E,f.z=w*Math.sin(R),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),p.push(P+g,1-b),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const b=u[m][v+1],S=u[m][v],E=u[m+1][v],w=u[m+1][v+1];(m!==0||a>0)&&h.push(b,S,w),(m!==n-1||l<Math.PI)&&h.push(S,E,w)}this.setIndex(h),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pi extends li{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const l=[],c=[],u=[],f=[],d=new Z,h=new Z,_=new Z;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let m=0;m<=r;m++){const v=m/r*s;h.x=(e+t*Math.cos(p))*Math.cos(v),h.y=(e+t*Math.cos(p))*Math.sin(v),h.z=t*Math.sin(p),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),_.subVectors(h,d).normalize(),u.push(_.x,_.y,_.z),f.push(m/r),f.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=r;p++){const m=(r+1)*x+p-1,v=(r+1)*(x-1)+p-1,b=(r+1)*(x-1)+p,S=(r+1)*x+p;l.push(m,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Na(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(n_(r))r.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(n_(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Vn(i){const e={};for(let t=0;t<i.length;t++){const n=Na(i[t]);for(const r in n)e[r]=n[r]}return e}function n_(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function oT(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uv(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const lT={clone:Na,merge:Vn};var cT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hs extends Wa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cT,this.fragmentShader=uT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=oT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new qt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fT extends Hs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Bt extends Wa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xd,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dT extends Wa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hT extends Wa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ff={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(i_(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!i_(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function i_(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class pT{constructor(e,t,n){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){const h=c[f],_=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const mT=new pT;class cp{constructor(e){this.manager=e!==void 0?e:mT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}cp.DEFAULT_MATERIAL_NAME="__DEFAULT";const sa=new WeakMap;class _T extends cp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=ff.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=sa.get(a);f===void 0&&(f=[],sa.set(a,f)),f.push({onLoad:t,onError:r})}return a}const o=Yo("img");function l(){u(),t&&t(this);const f=sa.get(this)||[];for(let d=0;d<f.length;d++){const h=f[d];h.onLoad&&h.onLoad(this)}sa.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),ff.remove(`image:${e}`);const d=sa.get(this)||[];for(let h=0;h<d.length;h++){const _=d[h];_.onError&&_.onError(f)}sa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ff.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class up extends cp{constructor(e){super(e)}load(e,t,n,r){const s=new An,a=new _T(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class fp extends Rn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const df=new Ot,r_=new Z,s_=new Z;class fv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $o,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;r_.setFromMatrixPosition(e.matrixWorld),t.position.copy(r_),s_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(s_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===qo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ql=new Z,Yl=new Va,Vi=new Z;class dv extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Yl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ql,Yl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Dr=new Z,a_=new Ve,o_=new Ve;class Yn extends dv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qd*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qd*2*Math.atan(Math.tan(Gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dr.x,Dr.y).multiplyScalar(-e/Dr.z)}getViewSize(e,t){return this.getViewBounds(e,a_,o_),t.subVectors(o_,a_)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Gu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class gT extends fv{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Is extends fp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new gT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class hv extends dv{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xT extends fv{constructor(){super(new hv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uu extends fp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new xT}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class fu extends fp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const aa=-90,oa=1;class $d extends Rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(aa,oa,e,t);r.layers=this.layers,this.add(r);const s=new Yn(aa,oa,e,t);s.layers=this.layers,this.add(s);const a=new Yn(aa,oa,e,t);a.layers=this.layers,this.add(a);const o=new Yn(aa,oa,e,t);o.layers=this.layers,this.add(o);const l=new Yn(aa,oa,e,t);l.layers=this.layers,this.add(l);const c=new Yn(aa,oa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vT extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const l_=new Ot;class pv{constructor(e,t,n=0,r=1/0){this.ray=new rp(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ip,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):bt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l_),this}intersectObject(e,t=!0,n=[]){return Kd(e,this,n,t),n.sort(c_),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Kd(e[r],this,n,t);return n.sort(c_),n}}function c_(i,e){return i.distance-e.distance}function Kd(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let a=0,o=s.length;a<o;a++)Kd(s[a],e,t,!0)}}const vp=class vp{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};vp.prototype.isMatrix2=!0;let u_=vp;function f_(i,e,t,n){const r=ST(n);switch(t){case Kx:return i*e;case Jx:return i*e/r.components*r.byteLength;case Qh:return i*e/r.components*r.byteLength;case ks:return i*e*2/r.components*r.byteLength;case jh:return i*e*2/r.components*r.byteLength;case Zx:return i*e*3/r.components*r.byteLength;case ji:return i*e*4/r.components*r.byteLength;case ep:return i*e*4/r.components*r.byteLength;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hc:case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _d:case xd:return Math.max(i,16)*Math.max(e,8)/4;case md:case gd:return Math.max(i,8)*Math.max(e,8)/2;case vd:case Sd:case yd:case Ed:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Md:case Fc:case bd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Id:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Od:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zd:case kd:case Hd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gd:case Vd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case Wd:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ST(i){switch(i){case _i:case Xx:return{byteLength:1,components:1};case Xo:case qx:case sr:return{byteLength:2,components:1};case Zh:case Jh:return{byteLength:2,components:4};case rr:case Kh:case Qi:return{byteLength:4,components:1};case Yx:case $x:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$h}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$h);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function mv(){let i=null,e=!1,t=null,n=null;function r(s,a){n=i.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function MT(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<f.length;h++){const _=f[d],x=f[h];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,_=f.length;h<_;h++){const x=f[h];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var yT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ET=`#ifdef USE_ALPHAHASH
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
#endif`,bT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RT=`#ifdef USE_AOMAP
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
#endif`,CT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PT=`#ifdef USE_BATCHING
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
#endif`,LT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,DT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,IT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,NT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UT=`#ifdef USE_IRIDESCENCE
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
#endif`,OT=`#ifdef USE_BUMPMAP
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
#endif`,FT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,XT=`#define PI 3.141592653589793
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
} // validated`,qT=`vec3 transformedNormal = objectNormal;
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
#endif`,YT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JT="gl_FragColor = linearToOutputTexel( gl_FragColor );",QT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jT=`#ifdef USE_ENVMAP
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
#endif`,eA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tA=`#ifdef USE_ENVMAP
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
#endif`,nA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iA=`#ifdef USE_ENVMAP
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
#endif`,rA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lA=`#ifdef USE_GRADIENTMAP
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
}`,cA=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uA=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dA=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hA=`#ifdef USE_ENVMAP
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
#endif`,pA=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_A=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gA=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xA=`PhysicalMaterial material;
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
#endif`,vA=`uniform sampler2D dfgLUT;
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
}`,SA=`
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
#endif`,MA=`#if defined( RE_IndirectDiffuse )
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
#endif`,yA=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,EA=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,CA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,LA=`#if defined( USE_POINTS_UV )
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
#endif`,DA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,IA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,NA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UA=`#if defined( USE_MORPHCOLORS )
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
#endif`,OA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,FA=`#ifdef USE_MORPHTARGETS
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
#endif`,BA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,HA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WA=`#ifdef USE_NORMALMAP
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
#endif`,XA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,YA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$A=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,KA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,QA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u1=`#ifdef USE_SKINNING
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
#endif`,f1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,_1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform float backgroundBlurriness;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,R1=`#if DEPTH_PACKING == 3200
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
}`,C1=`#define DISTANCE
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
}`,P1=`#define DISTANCE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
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
}`,N1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,O1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,B1=`#define LAMBERT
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
}`,z1=`#define MATCAP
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
}`,k1=`#define MATCAP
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
}`,H1=`#define NORMAL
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
}`,G1=`#define NORMAL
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
}`,V1=`#define PHONG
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
}`,W1=`#define PHONG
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
}`,X1=`#define STANDARD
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
}`,q1=`#define STANDARD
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
}`,Y1=`#define TOON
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
}`,$1=`#define TOON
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
}`,K1=`uniform float size;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,Q1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,eR=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:yT,alphahash_pars_fragment:ET,alphamap_fragment:bT,alphamap_pars_fragment:wT,alphatest_fragment:TT,alphatest_pars_fragment:AT,aomap_fragment:RT,aomap_pars_fragment:CT,batching_pars_vertex:PT,batching_vertex:LT,begin_vertex:DT,beginnormal_vertex:IT,bsdfs:NT,iridescence_fragment:UT,bumpmap_pars_fragment:OT,clipping_planes_fragment:FT,clipping_planes_pars_fragment:BT,clipping_planes_pars_vertex:zT,clipping_planes_vertex:kT,color_fragment:HT,color_pars_fragment:GT,color_pars_vertex:VT,color_vertex:WT,common:XT,defaultnormal_vertex:qT,displacementmap_pars_vertex:YT,displacementmap_vertex:$T,emissivemap_fragment:KT,emissivemap_pars_fragment:ZT,colorspace_fragment:JT,colorspace_pars_fragment:QT,envmap_fragment:jT,envmap_common_pars_fragment:eA,envmap_pars_fragment:tA,envmap_pars_vertex:nA,envmap_physical_pars_fragment:hA,envmap_vertex:iA,fog_vertex:rA,fog_pars_vertex:sA,fog_fragment:aA,fog_pars_fragment:oA,gradientmap_pars_fragment:lA,lightmap_pars_fragment:cA,lights_lambert_fragment:uA,lights_lambert_pars_fragment:fA,lights_pars_begin:dA,lights_toon_fragment:pA,lights_toon_pars_fragment:mA,lights_phong_fragment:_A,lights_phong_pars_fragment:gA,lights_physical_fragment:xA,lights_physical_pars_fragment:vA,lights_fragment_begin:SA,lights_fragment_maps:MA,lights_fragment_end:yA,lightprobes_pars_fragment:EA,logdepthbuf_fragment:bA,logdepthbuf_pars_fragment:wA,logdepthbuf_pars_vertex:TA,logdepthbuf_vertex:AA,map_fragment:RA,map_pars_fragment:CA,map_particle_fragment:PA,map_particle_pars_fragment:LA,metalnessmap_fragment:DA,metalnessmap_pars_fragment:IA,morphinstance_vertex:NA,morphcolor_vertex:UA,morphnormal_vertex:OA,morphtarget_pars_vertex:FA,morphtarget_vertex:BA,normal_fragment_begin:zA,normal_fragment_maps:kA,normal_pars_fragment:HA,normal_pars_vertex:GA,normal_vertex:VA,normalmap_pars_fragment:WA,clearcoat_normal_fragment_begin:XA,clearcoat_normal_fragment_maps:qA,clearcoat_pars_fragment:YA,iridescence_pars_fragment:$A,opaque_fragment:KA,packing:ZA,premultiplied_alpha_fragment:JA,project_vertex:QA,dithering_fragment:jA,dithering_pars_fragment:e1,roughnessmap_fragment:t1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:r1,shadowmap_vertex:s1,shadowmask_pars_fragment:a1,skinbase_vertex:o1,skinning_pars_vertex:l1,skinning_vertex:c1,skinnormal_vertex:u1,specularmap_fragment:f1,specularmap_pars_fragment:d1,tonemapping_fragment:h1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:_1,uv_pars_fragment:g1,uv_pars_vertex:x1,uv_vertex:v1,worldpos_vertex:S1,background_vert:M1,background_frag:y1,backgroundCube_vert:E1,backgroundCube_frag:b1,cube_vert:w1,cube_frag:T1,depth_vert:A1,depth_frag:R1,distance_vert:C1,distance_frag:P1,equirect_vert:L1,equirect_frag:D1,linedashed_vert:I1,linedashed_frag:N1,meshbasic_vert:U1,meshbasic_frag:O1,meshlambert_vert:F1,meshlambert_frag:B1,meshmatcap_vert:z1,meshmatcap_frag:k1,meshnormal_vert:H1,meshnormal_frag:G1,meshphong_vert:V1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:$1,points_vert:K1,points_frag:Z1,shadow_vert:J1,shadow_frag:Q1,sprite_vert:j1,sprite_frag:eR},Le={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},$i={basic:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Vn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Vn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new mt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Vn([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Vn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Vn([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Vn([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Vn([Le.common,Le.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Vn([Le.lights,Le.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};$i.physical={uniforms:Vn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const $l={r:0,b:0,g:0},tR=new Ot,_v=new Je;_v.set(-1,0,0,0,1,0,0,0,1);function nR(i,e,t,n,r,s){const a=new mt(0);let o=r===!0?0:1,l,c,u=null,f=0,d=null;function h(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const S=v.backgroundBlurriness>0;b=e.get(b,S)}return b}function _(v){let b=!1;const S=h(v);S===null?p(a,o):S&&S.isColor&&(p(S,1),b=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,b){const S=h(b);S&&S.isCubeTexture?(c===void 0&&(c=new ut(new Xa(1,1,1),new Hs({name:"BackgroundCubeMaterial",uniforms:Na($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tR.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_v),c.material.toneMapped=pt.getTransfer(S.colorSpace)!==Pt,(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ut(new rl(2,2),new Hs({name:"BackgroundMaterial",uniforms:Na($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pt.getTransfer(S.colorSpace)!==Pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,b){v.getRGB($l,uv(i)),t.buffers.color.setClear($l.r,$l.g,$l.b,b,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:_,addToRenderList:x,dispose:m}}function iR(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,a=!1;function o(I,L,H,D,B){let V=!1;const O=f(I,D,H,L);s!==O&&(s=O,c(s.object)),V=h(I,D,H,B),V&&_(I,D,H,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,S(I,L,H,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,L,H,D){const B=D.wireframe===!0;let V=n[L.id];V===void 0&&(V={},n[L.id]=V);const O=I.isInstancedMesh===!0?I.id:0;let ee=V[O];ee===void 0&&(ee={},V[O]=ee);let G=ee[H.id];G===void 0&&(G={},ee[H.id]=G);let C=G[B];return C===void 0&&(C=d(l()),G[B]=C),C}function d(I){const L=[],H=[],D=[];for(let B=0;B<t;B++)L[B]=0,H[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:D,object:I,attributes:{},index:null}}function h(I,L,H,D){const B=s.attributes,V=L.attributes;let O=0;const ee=H.getAttributes();for(const G in ee)if(ee[G].location>=0){const K=B[G];let ye=V[G];if(ye===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ye=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ye=I.instanceColor)),K===void 0||K.attribute!==ye||ye&&K.data!==ye.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function _(I,L,H,D){const B={},V=L.attributes;let O=0;const ee=H.getAttributes();for(const G in ee)if(ee[G].location>=0){let K=V[G];K===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));const ye={};ye.attribute=K,K&&K.data&&(ye.data=K.data),B[G]=ye,O++}s.attributes=B,s.attributesNum=O,s.index=D}function x(){const I=s.newAttributes;for(let L=0,H=I.length;L<H;L++)I[L]=0}function p(I){m(I,0)}function m(I,L){const H=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;H[I]=1,D[I]===0&&(i.enableVertexAttribArray(I),D[I]=1),B[I]!==L&&(i.vertexAttribDivisor(I,L),B[I]=L)}function v(){const I=s.newAttributes,L=s.enabledAttributes;for(let H=0,D=L.length;H<D;H++)L[H]!==I[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function b(I,L,H,D,B,V,O){O===!0?i.vertexAttribIPointer(I,L,H,B,V):i.vertexAttribPointer(I,L,H,D,B,V)}function S(I,L,H,D){x();const B=D.attributes,V=H.getAttributes(),O=L.defaultAttributeValues;for(const ee in V){const G=V[ee];if(G.location>=0){let C=B[ee];if(C===void 0&&(ee==="instanceMatrix"&&I.instanceMatrix&&(C=I.instanceMatrix),ee==="instanceColor"&&I.instanceColor&&(C=I.instanceColor)),C!==void 0){const K=C.normalized,ye=C.itemSize,Ce=e.get(C);if(Ce===void 0)continue;const $=Ce.buffer,ue=Ce.type,de=Ce.bytesPerElement,Te=ue===i.INT||ue===i.UNSIGNED_INT||C.gpuType===Kh;if(C.isInterleavedBufferAttribute){const ge=C.data,Ne=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Ke=C.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Re=0;Re<G.locationSize;Re++)m(G.location+Re,ge.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Re=0;Re<G.locationSize;Re++)p(G.location+Re);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Re=0;Re<G.locationSize;Re++)b(G.location+Re,ye/G.locationSize,ue,K,Ne*de,(Ke+ye/G.locationSize*Re)*de,Te)}else{if(C.isInstancedBufferAttribute){for(let ge=0;ge<G.locationSize;ge++)m(G.location+ge,C.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let ge=0;ge<G.locationSize;ge++)p(G.location+ge);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ge=0;ge<G.locationSize;ge++)b(G.location+ge,ye/G.locationSize,ue,K,ye*de,ye/G.locationSize*ge*de,Te)}}else if(O!==void 0){const K=O[ee];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(G.location,K);break;case 3:i.vertexAttrib3fv(G.location,K);break;case 4:i.vertexAttrib4fv(G.location,K);break;default:i.vertexAttrib1fv(G.location,K)}}}}v()}function E(){P();for(const I in n){const L=n[I];for(const H in L){const D=L[H];for(const B in D){const V=D[B];for(const O in V)u(V[O].object),delete V[O];delete D[B]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const L=n[I.id];for(const H in L){const D=L[H];for(const B in D){const V=D[B];for(const O in V)u(V[O].object),delete V[O];delete D[B]}}delete n[I.id]}function g(I){for(const L in n){const H=n[L];for(const D in H){const B=H[D];if(B[I.id]===void 0)continue;const V=B[I.id];for(const O in V)u(V[O].object),delete V[O];delete B[I.id]}}}function y(I){for(const L in n){const H=n[L],D=I.isInstancedMesh===!0?I.id:0,B=H[D];if(B!==void 0){for(const V in B){const O=B[V];for(const ee in O)u(O[ee].object),delete O[ee];delete B[V]}delete H[D],Object.keys(H).length===0&&delete n[L]}}}function P(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function rR(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sR(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==ji&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const y=g===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==_i&&g!==Qi&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:w}}function aR(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Nr,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const v=s?0:n,b=v*4;let S=m.clippingState||null;l.value=S,S=u(_,d,b,h);for(let E=0;E!==b;++E)S[E]=t[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,_){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,_!==!0||p===null){const m=h+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,S=h;b!==x;++b,S+=4)a.copy(f[b]).applyMatrix4(v,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class dp extends nr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ov(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Xa(5,5,5),s=new Hs({name:"CubemapFromEquirect",uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:Ma});s.uniforms.tEquirect.value=t;const a=new ut(r,s),o=t.minFilter;return t.minFilter===Hr&&(t.minFilter=ei),new $d(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}const d_=256,oR=3,lR=20,gv=256,xv=16,cR=3,uR=new Z,fR=new mt;class Gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $d(1,10,null),this._boxMesh=new ut(new Xa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=uR}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(fR));const p=new $d(n,r,u);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=_,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=m_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=p_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(d_,Uw(e))}_fromTexture(e,t){e.mapping===La||e.mapping===Wo?this._setSize(e.image.length===0?d_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=h_(e,!1,!1),n=Math.log2(e)-oR;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=h_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===La||e.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=m_()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=p_()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dR(),this._integrationMaterial=hR());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/xv);for(let a=0;a<=n;a++){const o=Gc.lodToRoughness(a,n);if(a>n-cR)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(gv*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pR());const n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(s,0,n)}}function h_(i,e,t){return new dp(i,{minFilter:Hr,generateMipmaps:e,type:sr,colorSpace:zc,depthBuffer:t})}function sl(i,e,t){return new Hs({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:ai,blending:Ma,depthTest:!1,depthWrite:!1})}function dR(){return sl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gv}u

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
	`)}function hR(){return sl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xv}},`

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
	`)}function pR(){return sl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lR}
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
	`)}function p_(){return sl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function m_(){return sl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mR(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?a(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Bu||h===zu)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const x=new dp(_.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,_=h===Bu||h===zu,x=h===La||h===Wo;if(_||x){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gc(i)),p=_?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const v=d.image;return _&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Gc(i)),p=_?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function o(d,h){return h===Bu?d.mapping=La:h===zu&&(d.mapping=Wo),d}function l(d){let h=0;const _=6;for(let x=0;x<_;x++)d[x]!==void 0&&h++;return h===_}function c(d){const h=d.target;h.removeEventListener("dispose",c);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=t.get(h);_!==void 0&&(t.delete(h),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function _R(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&mc("WebGLRenderer: "+n+" extension not supported."),r}}}function gR(i,e,t,n){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const p in _.attributes)e.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const x=s.get(_);x&&(e.remove(x),s.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(_){const x=_.attributes;for(const p in x)e.update(x[p],i.ARRAY_BUFFER)}function f(_){const x=_.index,p=_.attributes.position;let m=0;if(p===void 0)return;const v=x!==null?x.array.length:p.array.length/3-1,b=p.count>=65535?sv:rv,S=new b(Math.ceil(v/3)*6,1),E=S.array;if(x!==null){const g=x.array;m=x.version;for(let y=0,P=0;y<v;y+=3){const R=g[y+0],I=g[y+1],L=g[y+2];E[P++]=R,E[P++]=I,E[P++]=I,E[P++]=L,E[P++]=L,E[P++]=R}}else{m=p.version;for(let g=0,y=0;g<v;g+=3){const P=g+0,R=g+1,I=g+2;E[y++]=P,E[y++]=R,E[y++]=R,E[y++]=I,E[y++]=I,E[y++]=P}}S.version=m;const w=s.get(_);w&&e.remove(w),s.set(_,S)}function d(_){const x=s.get(_);if(x){const p=_.index;p!==null&&x.version<p.version&&f(_)}else f(_);return s.get(_)}function h(){for(const _ in r){const x=r[_].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function xR(i,e,t){let n;function r(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,h){h!==0&&(i.drawElementsInstanced(n,d,s,f*a,h),t.update(d,n,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,h);let x=0;for(let p=0;p<h;p++)x+=d[p];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vR(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:bt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function SR(i,e,t){const n=new WeakMap,r=new qt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let R=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",R)};var h=R;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),x===!0&&(S=2),p===!0&&(S=3);let E=o.attributes.position.count*S,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const g=new Float32Array(E*w*4*f),y=new nv(g,E,w,f);y.type=Qi,y.needsUpdate=!0;const P=S*4;for(let I=0;I<f;I++){const L=m[I],H=v[I],D=b[I],B=E*w*4*I;for(let V=0;V<L.count;V++){const O=V*P;_===!0&&(r.fromBufferAttribute(L,V),g[B+O+0]=r.x,g[B+O+1]=r.y,g[B+O+2]=r.z,g[B+O+3]=0),x===!0&&(r.fromBufferAttribute(H,V),g[B+O+4]=r.x,g[B+O+5]=r.y,g[B+O+6]=r.z,g[B+O+7]=0),p===!0&&(r.fromBufferAttribute(D,V),g[B+O+8]=r.x,g[B+O+9]=r.y,g[B+O+10]=r.z,g[B+O+11]=D.itemSize===4?r.w:1)}}d={count:f,texture:y,size:new Ve(E,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function MR(i,e,t,n,r){let s=new WeakMap;function a(c){const u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const yR={[Bx]:"LINEAR_TONE_MAPPING",[zx]:"REINHARD_TONE_MAPPING",[kx]:"CINEON_TONE_MAPPING",[tl]:"ACES_FILMIC_TONE_MAPPING",[Gx]:"AGX_TONE_MAPPING",[Vx]:"NEUTRAL_TONE_MAPPING",[Hx]:"CUSTOM_TONE_MAPPING"};function ER(i,e,t,n,r,s){const a=new nr(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new li;u.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tn([0,2,0,0,2,0],2));const f=new fT({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(u,f),h=new hv(-1,1,1,-1,0,1);let _=null,x=null,p=!1,m,v=null,b=[],S=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let g=0;g<b.length;g++){const y=b[g];y.setSize&&y.setSize(E,w)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;const w=a.width,g=a.height;b.length>0&&o===null&&(o=new nr(w,g,{type:sr,depthBuffer:!1,stencilBuffer:!1}),l=new nr(w,g,{type:sr,depthBuffer:!1,stencilBuffer:!1}));const y=r===!0&&b.some(P=>P.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new Ia(w,g),s===!0&&(c.format=Gr,c.type=Da)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let P=0;P<b.length;P++){const R=b[P];R.setSize&&R.setSize(w,g),y&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(p||E.toneMapping===xr&&b.length===0)return!1;if(v=w,w!==null){const g=w.width,y=w.height;(a.width!==g||a.height!==y)&&this.setSize(g,y)}return S===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=xr,!0},this.hasRenderPass=function(){return S},this.end=function(E,w){E.toneMapping=m,p=!0;let g=a,y=o;for(let P=0;P<b.length;P++){const R=b[P];R.enabled!==!1&&(R.render(E,y,g,w),R.needsSwap!==!1&&(g=y,y=y===o?l:o))}if(_!==E.outputColorSpace||x!==E.toneMapping){_=E.outputColorSpace,x=E.toneMapping,f.defines={},pt.getTransfer(_)===Pt&&(f.defines.SRGB_TRANSFER="");const P=yR[x];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(v),E.render(d,h),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const vv=new An,Sv=new Ia(1,1),Mv=new lv(1),yv=new nv,Ev=new Vw,bv=new ov,__=[],g_=[],x_=new Float32Array(16),v_=new Float32Array(9),S_=new Float32Array(4);function qa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=__[r];if(s===void 0&&(s=new Float32Array(r),__[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function du(i,e){let t=g_[e];t===void 0&&(t=new Int32Array(e),g_[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function TR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function AR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function RR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,n))return;S_.set(n),i.uniformMatrix2fv(this.addr,!1,S_),pn(t,n)}}function CR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,n))return;v_.set(n),i.uniformMatrix3fv(this.addr,!1,v_),pn(t,n)}}function PR(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(hn(t,n))return;x_.set(n),i.uniformMatrix4fv(this.addr,!1,x_),pn(t,n)}}function LR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function DR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function IR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function NR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function UR(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function OR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function FR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function BR(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function hu(i){return i.version===0&&(i.compareFunction=ev,i.needsUpdate=!0),i}function zR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=hu(Sv):s=vv,t.setTexture2D(e||s,r)}function kR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ev,r)}function HR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=hu(Mv):s=bv,t.setTextureCube(e||s,r)}function GR(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||yv,r)}function VR(i){switch(i){case 5126:return bR;case 35664:return wR;case 35665:return TR;case 35666:return AR;case 35674:return RR;case 35675:return CR;case 35676:return PR;case 5124:case 35670:return LR;case 35667:case 35671:return DR;case 35668:case 35672:return IR;case 35669:case 35673:return NR;case 5125:return UR;case 36294:return OR;case 36295:return FR;case 36296:return BR;case 35678:case 36198:case 36298:case 36306:case 35682:return zR;case 35679:case 36299:case 36307:return kR;case 35680:case 36300:case 36308:case 36293:return HR;case 36289:case 36303:case 36311:case 36292:return GR}}function WR(i,e){i.uniform1fv(this.addr,e)}function XR(i,e){const t=qa(e,this.size,2);i.uniform2fv(this.addr,t)}function qR(i,e){const t=qa(e,this.size,3);i.uniform3fv(this.addr,t)}function YR(i,e){const t=qa(e,this.size,4);i.uniform4fv(this.addr,t)}function $R(i,e){const t=qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function KR(i,e){const t=qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ZR(i,e){const t=qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function JR(i,e){i.uniform1iv(this.addr,e)}function QR(i,e){i.uniform2iv(this.addr,e)}function jR(i,e){i.uniform3iv(this.addr,e)}function eC(i,e){i.uniform4iv(this.addr,e)}function tC(i,e){i.uniform1uiv(this.addr,e)}function nC(i,e){i.uniform2uiv(this.addr,e)}function iC(i,e){i.uniform3uiv(this.addr,e)}function rC(i,e){i.uniform4uiv(this.addr,e)}function sC(i,e,t){const n=this.cache,r=e.length,s=du(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=hu(Sv):a=vv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function aC(i,e,t){const n=this.cache,r=e.length,s=du(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ev,s[a])}function oC(i,e,t){const n=this.cache,r=e.length,s=du(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hu(Mv):a=bv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function lC(i,e,t){const n=this.cache,r=e.length,s=du(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),pn(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||yv,s[a])}function cC(i){switch(i){case 5126:return WR;case 35664:return XR;case 35665:return qR;case 35666:return YR;case 35674:return $R;case 35675:return KR;case 35676:return ZR;case 5124:case 35670:return JR;case 35667:case 35671:return QR;case 35668:case 35672:return jR;case 35669:case 35673:return eC;case 5125:return tC;case 36294:return nC;case 36295:return iC;case 36296:return rC;case 35678:case 36198:case 36298:case 36306:case 35682:return sC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return oC;case 36289:case 36303:case 36311:case 36292:return lC}}class uC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=VR(t.type)}}class fC{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cC(t.type)}}class dC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const hf=/(\w+)(\])?(\[|\.)?/g;function M_(i,e){i.seq.push(e),i.map[e.id]=e}function hC(i,e,t){const n=i.name,r=n.length;for(hf.lastIndex=0;;){const s=hf.exec(n),a=hf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){M_(t,c===void 0?new uC(o,i,e):new fC(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new dC(o),M_(t,f)),t=f}}}class _c{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);hC(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function y_(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const pC=37297;let mC=0;function _C(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const E_=new Je;function gC(i){pt._getMatrix(E_,pt.workingColorSpace,i);const e=`mat3( ${E_.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case kc:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function b_(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_C(i.getShaderSource(e),o)}else return s}function xC(i,e){const t=gC(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const vC={[Bx]:"Linear",[zx]:"Reinhard",[kx]:"Cineon",[tl]:"ACESFilmic",[Gx]:"AgX",[Vx]:"Neutral",[Hx]:"Custom"};function SC(i,e){const t=vC[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Kl=new Z;function MC(){pt.getLuminanceCoefficients(Kl);const i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yC(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function EC(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bC(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function mo(i){return i!==""}function w_(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function T_(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(i){return i.replace(wC,TC)}function TC(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zd(t)}const AC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A_(i){return i.replace(AC,RC)}function RC(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R_(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const CC={[uc]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};function PC(i){return CC[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const LC={[Wo]:"ENVMAP_MODE_REFRACTION"};function DC(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":LC[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const IC={[Fx]:"ENVMAP_BLENDING_MULTIPLY",[xw]:"ENVMAP_BLENDING_MIX",[vw]:"ENVMAP_BLENDING_ADD"};function NC(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":IC[i.combine]||"ENVMAP_BLENDING_NONE"}function UC(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=PC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=DC(t),f=NC(t),d=yC(t),h=EC(s),_=r.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(mo).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(x=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?st.tonemapping_pars_fragment:"",t.toneMapping!==xr?SC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,xC("linearToOutputTexel",t.outputColorSpace),MC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mo).join(`
`)),a=Zd(a),a=w_(a,t),a=T_(a,t),o=Zd(o),o=w_(o,t),o=T_(o,t),a=A_(a),o=A_(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Om?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=m+x+a,b=m+p+o,S=y_(r,r.VERTEX_SHADER,v),E=y_(r,r.FRAGMENT_SHADER,b);r.attachShader(_,S),r.attachShader(_,E),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(S)||"",H=r.getShaderInfoLog(E)||"",D=I.trim(),B=L.trim(),V=H.trim();let O=!0,ee=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,S,E);else{const G=b_(r,S,"vertex"),C=b_(r,E,"fragment");bt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+G+`
`+C)}else D!==""?Ze("WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(ee=!1);ee&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:B,prefix:x},fragmentShader:{log:V,prefix:p}})}r.deleteShader(S),r.deleteShader(E),g=new _c(r,_),y=bC(r,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(_,pC)),P},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mC++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let OC=0;class FC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new BC(e),t.set(e,n)),n}}class BC{constructor(e){this.id=OC++,this.code=e,this.usedTimes=0}}function zC(i){return i===ks||i===Fc||i===Bc}function kC(i,e,t,n,r,s){const a=new ip,o=new FC,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,y,P,R,I,L){const H=R.fog,D=I.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,O=e.get(g.envMap||B,V),ee=d[g.type];let G=n.precision;g.precision!==null&&(G=n.getMaxPrecision(g.precision),G!==g.precision&&Ze("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));const C=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,K=C!==void 0?C.length:0;let ye=0;D.morphAttributes.position!==void 0&&(ye=1),D.morphAttributes.normal!==void 0&&(ye=2),D.morphAttributes.color!==void 0&&(ye=3);let Ce,$,ue,de;if(ee){const re=$i[ee];Ce=re.vertexShader,$=re.fragmentShader}else{Ce=g.vertexShader,$=g.fragmentShader;const re=o.getVertexShaderStage(g),Pe=o.getFragmentShaderStage(g);o.update(g,re,Pe),ue=re.id,de=Pe.id}const Te=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Ne=I.isInstancedMesh===!0,Ke=I.isBatchedMesh===!0,Re=!!g.map,He=!!g.matcap,De=!!O,Ie=De&&O.isPMREMTexture===!0,We=!!g.aoMap,Xe=!!g.lightMap,J=!!g.bumpMap&&g.wireframe===!1,Ye=!!g.normalMap,gt=!!g.displacementMap,ft=!!g.emissiveMap,tt=!!g.metalnessMap,Mt=!!g.roughnessMap,yt=g.anisotropy>0,z=g.clearcoat>0,Qe=g.diffuseRoughness>0,je=g.dispersion>0,Ge=g.retroreflectivity>0,ve=g.iridescence>0,it=g.sheen>0,Ue=g.transmission>0,ke=yt&&!!g.anisotropyMap,A=z&&!!g.clearcoatMap,M=z&&!!g.clearcoatNormalMap,k=z&&!!g.clearcoatRoughnessMap,ce=Qe&&!!g.diffuseRoughnessMap,ne=ve&&!!g.iridescenceMap,pe=ve&&!!g.iridescenceThicknessMap,me=it&&!!g.sheenColorMap,U=it&&!!g.sheenRoughnessMap,X=!!g.specularMap,ae=!!g.specularColorMap,N=!!g.specularIntensityMap,te=Ue&&!!g.transmissionMap,Q=Ue&&!!g.thicknessMap,Se=!!g.gradientMap,he=!!g.alphaMap,_e=g.alphaTest>0,fe=!!g.alphaHash,xe=!!g.extensions;let oe=xr;g.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(oe=i.toneMapping);const ie=Ie?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ee={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Ce,fragmentShader:$,defines:g.defines,customVertexShaderID:ue,customFragmentShaderID:de,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:Ke,batchingColor:Ke&&I._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&I.instanceColor!==null,instancingMorph:Ne&&I.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Re,matcap:He,envMap:De,envMapMode:De&&O.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?ie.length-1:null,envMapSize:Ie?ie[0].width:null,aoMap:We,lightMap:Xe,bumpMap:J,normalMap:Ye,displacementMap:gt,emissiveMap:ft,normalMapObjectSpace:Ye&&g.normalMapType===yw,normalMapTangentSpace:Ye&&g.normalMapType===Xd,packedNormalMap:Ye&&g.normalMapType===Xd&&zC(g.normalMap.format),metalnessMap:tt,roughnessMap:Mt,anisotropy:yt,anisotropyMap:ke,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Qe,diffuseRoughnessMap:ce,dispersion:je,retroreflection:Ge,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:it,sheenColorMap:me,sheenRoughnessMap:U,specularMap:X,specularColorMap:ae,specularIntensityMap:N,transmission:Ue,transmissionMap:te,thicknessMap:Q,gradientMap:Se,opaque:g.transparent===!1&&g.blending===Co&&g.alphaToCoverage===!1,alphaMap:he,alphaTest:_e,alphaHash:fe,combine:g.combine,mapUv:Re&&h(g.map.channel),aoMapUv:We&&h(g.aoMap.channel),lightMapUv:Xe&&h(g.lightMap.channel),bumpMapUv:J&&h(g.bumpMap.channel),normalMapUv:Ye&&h(g.normalMap.channel),displacementMapUv:gt&&h(g.displacementMap.channel),emissiveMapUv:ft&&h(g.emissiveMap.channel),metalnessMapUv:tt&&h(g.metalnessMap.channel),roughnessMapUv:Mt&&h(g.roughnessMap.channel),anisotropyMapUv:ke&&h(g.anisotropyMap.channel),clearcoatMapUv:A&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:me&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:U&&h(g.sheenRoughnessMap.channel),specularMapUv:X&&h(g.specularMap.channel),specularColorMapUv:ae&&h(g.specularColorMap.channel),specularIntensityMapUv:N&&h(g.specularIntensityMap.channel),transmissionMapUv:te&&h(g.transmissionMap.channel),thicknessMapUv:Q&&h(g.thicknessMap.channel),alphaMapUv:he&&h(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ye||yt),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Re||he),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&Ye===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ye,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:L.filter(re=>re.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:oe,decodeVideoTexture:Re&&g.map.isVideoTexture===!0&&pt.getTransfer(g.map.colorSpace)===Pt,decodeVideoTextureEmissive:ft&&g.emissiveMap.isVideoTexture===!0&&pt.getTransfer(g.emissiveMap.colorSpace)===Pt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===jn,flipSided:g.side===ai,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:xe&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&g.extensions.multiDraw===!0||Ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function x(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const P in g.defines)y.push(P),y.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(p(y,g),m(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function p(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function m(g,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){const y=d[g.type];let P;if(y){const R=$i[y];P=lT.clone(R.uniforms)}else P=g.uniforms;return P}function b(g,y){let P=u.get(y);return P!==void 0?++P.usedTimes:(P=new UC(i,y,g,r),c.push(P),u.set(y,P)),P}function S(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:w}}function HC(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function GC(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function C_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function P_(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,_,x,p,m){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:m},i[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=_,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=p,v.group=m),e++,v}function l(d,h,_,x,p,m,v){v.reversedDepth===!0&&(p=-p);const b=o(d,h,_,x,p,m);_.transmission>0?n.push(b):_.transparent===!0?r.push(b):t.push(b)}function c(d,h,_,x,p,m){const v=o(d,h,_,x,p,m);_.transmission>0?n.unshift(v):_.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||GC),n.length>1&&n.sort(h||C_),r.length>1&&r.sort(h||C_)}function f(){for(let d=e,h=i.length;d<h;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function VC(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new P_,i.set(n,[a])):r>=s.length?(a=new P_,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function WC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new mt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function XC(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qC=0;function YC(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $C(i){const e=new WC,t=XC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);const r=new Z,s=new Ot,a=new Ot;function o(c){let u=0,f=0,d=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let h=0,_=0,x=0,p=0,m=0,v=0,b=0,S=0,E=0,w=0,g=0,y=0,P=0,R=0;c.sort(YC);for(let L=0,H=c.length;L<H;L++){const D=c[L],B=D.color,V=D.intensity,O=D.distance;let ee=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ks?ee=D.shadow.map.texture:ee=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=B.r*V,f+=B.g*V,d+=B.b*V;else if(D.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(D.sh.coefficients[G],V);R++}else if(D.isSunLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,K=t.get(D);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[_]=K,n.sunShadowMap[_]=ee;const ye=C.getViewportCount();for(let Ce=0;Ce<ye;Ce++)n.sunShadowMatrix[x+Ce]=C.getMatrix(Ce),n.sunShadowCascade[x+Ce]=C._cascadeData[Ce];x+=ye,_++}n.sun[h]=G,h++}else if(D.isDirectionalLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const C=D.shadow,K=t.get(D);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=G,p++}else if(D.isSpotLight){const G=e.get(D);G.position.setFromMatrixPosition(D.matrixWorld),G.color.copy(B).multiplyScalar(V),G.distance=O,G.coneCos=Math.cos(D.angle),G.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),G.decay=D.decay,n.spot[v]=G;const C=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,C.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[v]=C.matrix,D.castShadow){const K=t.get(D);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=ee,g++}v++}else if(D.isRectAreaLight){const G=e.get(D);G.color.copy(B).multiplyScalar(V),G.halfWidth.set(D.width*.5,0,0),G.halfHeight.set(0,D.height*.5,0),n.rectArea[b]=G,b++}else if(D.isPointLight){const G=e.get(D);if(G.color.copy(D.color).multiplyScalar(D.intensity),G.distance=D.distance,G.decay=D.decay,D.castShadow){const C=D.shadow,K=t.get(D);K.shadowIntensity=C.intensity,K.shadowBias=C.bias,K.shadowNormalBias=C.normalBias,K.shadowRadius=C.radius,K.shadowMapSize=C.mapSize,K.shadowCameraNear=C.camera.near,K.shadowCameraFar=C.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=G,m++}else if(D.isHemisphereLight){const G=e.get(D);G.skyColor.copy(D.color).multiplyScalar(V),G.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[S]=G,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;const I=n.hash;(I.sunLength!==h||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==S||I.numSunShadows!==_||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==y||I.numLightProbes!==R)&&(n.sun.length=h,n.directional.length=p,n.spot.length=v,n.rectArea.length=b,n.point.length=m,n.hemi.length=S,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,I.sunLength=h,I.directionalLength=p,I.pointLength=m,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=S,I.numSunShadows=_,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=y,I.numLightProbes=R,n.version=qC++)}function l(c,u){let f=0,d=0,h=0,_=0,x=0,p=0;const m=u.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){const S=c[v];if(S.isSunLight){const E=n.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),f++}else if(S.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),d++}else if(S.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),_++}else if(S.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),h++}else if(S.isHemisphereLight){const E=n.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function L_(i){const e=new $C(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function KC(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new L_(i),e.set(r,[o])):s>=a.length?(o=new L_(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const ZC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JC=`uniform sampler2D shadow_pass;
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
}`,QC=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],jC=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],D_=new Ot,ro=new Z,pf=new Z;function eP(i,e,t){let n=new $o;const r=new Ve,s=new Ve,a=new qt,o=new dT,l=new hT,c={},u=t.maxTextureSize,f={[zs]:ai,[ai]:zs,[jn]:jn},d=new Hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:ZC,fragmentShader:JC}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new li;_.setAttribute("position",new Sr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ut(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let m=this.type;this.render=function(w,g,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===jb&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uc);const P=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ma),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=m!==this.type;H&&g.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=w.length;D<B;D++){const V=w[D],O=V.shadow;if(O===void 0){Ze("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const ee=O.getFrameExtents();r.multiply(ee),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,O.mapSize.y=s.y));const G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===po){if(V.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new nr(r.x,r.y,{format:ks,type:sr,minFilter:ei,magFilter:ei,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Ia(r.x,r.y,Qi),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=jr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wn,O.map.depthTexture.magFilter=wn}else V.isPointLight?(O.map=new dp(r.x),O.map.depthTexture=new lv(r.x,rr)):(O.map=new nr(r.x,r.y),O.map.depthTexture=new Ia(r.x,r.y,rr)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=jr,this.type===uc?(O.map.depthTexture.compareFunction=G?jx:Qx,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=wn,O.map.depthTexture.magFilter=wn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const C=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,y);const K=O.camera.layers.mask&4294967294?O.camera.layers:y.layers;for(let ye=0;ye<C;ye++){const Ce=O.getCamera(ye);if(V.isPointLight){const $=O.camera,ue=O.matrix,de=V.distance||$.far;de!==$.far&&($.far=de,$.updateProjectionMatrix()),ro.setFromMatrixPosition(V.matrixWorld),$.position.copy(ro),pf.copy($.position),pf.add(QC[ye]),$.up.copy(jC[ye]),$.lookAt(pf),$.updateMatrixWorld(),ue.makeTranslation(-ro.x,-ro.y,-ro.z),D_.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(D_,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(O.map),i.clear());const $=O.getViewport(ye);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),L.viewport(a)}n=O.getFrustum(ye),S(g,y,Ce,V,K,this.type)}O.isPointLightShadow!==!0&&this.type===po&&v(O,y),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,I)};function v(w,g){const y=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new nr(r.x,r.y,{format:ks,type:sr}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(g,null,y,d,x,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(g,null,y,h,x,null)}function b(w,g,y,P){let R=null;const I=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)R=I;else if(R=y.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=R.uuid,H=g.uuid;let D=c[L];D===void 0&&(D={},c[L]=D);let B=D[H];B===void 0&&(B=R.clone(),D[H]=B,g.addEventListener("dispose",E)),R=B}if(R.visible=g.visible,R.wireframe=g.wireframe,P===po?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=i.properties.get(R);L.light=y}return R}function S(w,g,y,P,R,I){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===po)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);const D=e.update(w),B=w.material;if(Array.isArray(B)){const V=D.groups;for(let O=0,ee=V.length;O<ee;O++){const G=V[O],C=B[G.materialIndex];if(C&&C.visible){const K=b(w,C,P,I);w.onBeforeShadow(i,w,g,y,D,K,G),i.renderBufferDirect(y,null,D,K,w,G),w.onAfterShadow(i,w,g,y,D,K,G)}}}else if(B.visible){const V=b(w,B,P,I);w.onBeforeShadow(i,w,g,y,D,V,null),i.renderBufferDirect(y,null,D,V,w,null),w.onAfterShadow(i,w,g,y,D,V,null)}}const H=w.children;for(let D=0,B=H.length;D<B;D++)S(H[D],g,y,P,R,I)}function E(w){w.target.removeEventListener("dispose",E);for(const y in c){const P=c[y],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function tP(i,e){function t(){let N=!1;const te=new qt;let Q=null;const Se=new qt(0,0,0,0);return{setMask:function(he){Q!==he&&!N&&(i.colorMask(he,he,he,he),Q=he)},setLocked:function(he){N=he},setClear:function(he,_e,fe,xe,oe){oe===!0&&(he*=xe,_e*=xe,fe*=xe),te.set(he,_e,fe,xe),Se.equals(te)===!1&&(i.clearColor(he,_e,fe,xe),Se.copy(te))},reset:function(){N=!1,Q=null,Se.set(-1,0,0,0)}}}function n(){let N=!1,te=!1,Q=null,Se=null,he=null;return{setReversed:function(_e){if(te!==_e){const fe=e.get("EXT_clip_control");_e?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),te=_e;const xe=he;he=null,this.setClear(xe)}},getReversed:function(){return te},setTest:function(_e){_e?ge(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!N&&(i.depthMask(_e),Q=_e)},setFunc:function(_e){if(te&&(_e=Iw[_e]),Se!==_e){switch(_e){case ad:i.depthFunc(i.NEVER);break;case od:i.depthFunc(i.ALWAYS);break;case ld:i.depthFunc(i.LESS);break;case Vo:i.depthFunc(i.LEQUAL);break;case cd:i.depthFunc(i.EQUAL);break;case ud:i.depthFunc(i.GEQUAL);break;case fd:i.depthFunc(i.GREATER);break;case dd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=_e}},setLocked:function(_e){N=_e},setClear:function(_e){he!==_e&&(he=_e,te&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,Q=null,Se=null,he=null,te=!1}}}function r(){let N=!1,te=null,Q=null,Se=null,he=null,_e=null,fe=null,xe=null,oe=null;return{setTest:function(ie){N||(ie?ge(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(ie){te!==ie&&!N&&(i.stencilMask(ie),te=ie)},setFunc:function(ie,Ee,re){(Q!==ie||Se!==Ee||he!==re)&&(i.stencilFunc(ie,Ee,re),Q=ie,Se=Ee,he=re)},setOp:function(ie,Ee,re){(_e!==ie||fe!==Ee||xe!==re)&&(i.stencilOp(ie,Ee,re),_e=ie,fe=Ee,xe=re)},setLocked:function(ie){N=ie},setClear:function(ie){oe!==ie&&(i.clearStencil(ie),oe=ie)},reset:function(){N=!1,te=null,Q=null,Se=null,he=null,_e=null,fe=null,xe=null,oe=null}}}const s=new t,a=new n,o=new r;let l={};const c=new WeakMap;let u={},f={},d={},h=new WeakMap,_=[],x=null,p=!1,m=null,v=null,b=null,S=null,E=null,w=null,g=null,y=new mt(0,0,0),P=0,R=!1,I=null,L=null,H=null,D=null,B=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,ee=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=ee>=1):G.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=ee>=2);let C=null,K={};const ye=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),$=new qt().fromArray(ye),ue=new qt().fromArray(Ce);function de(N,te,Q,Se){const he=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<Q;fe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(te+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return _e}const Te={};Te[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Vo),J(!1),Ye(Im),ge(i.CULL_FACE),We(Ma);function ge(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ne(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Ke(N,te){return d[N]!==te?(i.bindFramebuffer(N,te),d[N]=te,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function Re(N,te){let Q=_,Se=!1;if(N){Q=h.get(te),Q===void 0&&(Q=[],h.set(te,Q));const he=N.textures;if(Q.length!==he.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,fe=he.length;_e<fe;_e++)Q[_e]=i.COLOR_ATTACHMENT0+_e;Q.length=he.length,Se=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Se=!0);Se&&i.drawBuffers(Q)}function He(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const De={[ua]:i.FUNC_ADD,[tw]:i.FUNC_SUBTRACT,[nw]:i.FUNC_REVERSE_SUBTRACT};De[iw]=i.MIN,De[rw]=i.MAX;const Ie={[sw]:i.ZERO,[aw]:i.ONE,[ow]:i.SRC_COLOR,[Ux]:i.SRC_ALPHA,[hw]:i.SRC_ALPHA_SATURATE,[fw]:i.DST_COLOR,[cw]:i.DST_ALPHA,[lw]:i.ONE_MINUS_SRC_COLOR,[Ox]:i.ONE_MINUS_SRC_ALPHA,[dw]:i.ONE_MINUS_DST_COLOR,[uw]:i.ONE_MINUS_DST_ALPHA,[pw]:i.CONSTANT_COLOR,[mw]:i.ONE_MINUS_CONSTANT_COLOR,[_w]:i.CONSTANT_ALPHA,[gw]:i.ONE_MINUS_CONSTANT_ALPHA};function We(N,te,Q,Se,he,_e,fe,xe,oe,ie){if(N===Ma){p===!0&&(Ne(i.BLEND),p=!1);return}if(p===!1&&(ge(i.BLEND),p=!0),N!==ew){if(N!==m||ie!==R){if((v!==ua||E!==ua)&&(i.blendEquation(i.FUNC_ADD),v=ua,E=ua),ie)switch(N){case Co:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFunc(i.ONE,i.ONE);break;case Nm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Um:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",N);break}else switch(N){case Co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nm:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Um:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",N);break}b=null,S=null,w=null,g=null,y.set(0,0,0),P=0,m=N,R=ie}return}he=he||te,_e=_e||Q,fe=fe||Se,(te!==v||he!==E)&&(i.blendEquationSeparate(De[te],De[he]),v=te,E=he),(Q!==b||Se!==S||_e!==w||fe!==g)&&(i.blendFuncSeparate(Ie[Q],Ie[Se],Ie[_e],Ie[fe]),b=Q,S=Se,w=_e,g=fe),(xe.equals(y)===!1||oe!==P)&&(i.blendColor(xe.r,xe.g,xe.b,oe),y.copy(xe),P=oe),m=N,R=!1}function Xe(N,te){N.side===jn?Ne(i.CULL_FACE):ge(i.CULL_FACE);let Q=N.side===ai;te&&(Q=!Q),J(Q),N.blending===Co&&N.transparent===!1?We(Ma):We(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const Se=N.stencilWrite;o.setTest(Se),Se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){I!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),I=N)}function Ye(N){N!==Jb?(ge(i.CULL_FACE),N!==L&&(N===Im?i.cullFace(i.BACK):N===Qb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),L=N}function gt(N){N!==H&&(O&&i.lineWidth(N),H=N)}function ft(N,te,Q){N?(ge(i.POLYGON_OFFSET_FILL),(D!==te||B!==Q)&&(D=te,B=Q,a.getReversed()&&(te=-te,Q=-Q),i.polygonOffset(te,Q))):Ne(i.POLYGON_OFFSET_FILL)}function tt(N){N?ge(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Mt(N){N===void 0&&(N=i.TEXTURE0+V-1),C!==N&&(i.activeTexture(N),C=N)}function yt(N,te,Q){Q===void 0&&(C===null?Q=i.TEXTURE0+V-1:Q=C);let Se=K[Q];Se===void 0&&(Se={type:void 0,texture:void 0},K[Q]=Se),(Se.type!==N||Se.texture!==te)&&(C!==Q&&(i.activeTexture(Q),C=Q),i.bindTexture(N,te||Te[N]),Se.type=N,Se.texture=te)}function z(){const N=K[C];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function Ge(){try{i.texSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function ve(){try{i.texSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function ke(){try{i.texStorage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){bt("WebGLState:",N)}}function k(){try{i.texImage3D(...arguments)}catch(N){bt("WebGLState:",N)}}function ce(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function ne(N,te){f[N]!==te&&(i.pixelStorei(N,te),f[N]=te)}function pe(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function me(N){ue.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ue.copy(N))}function U(N,te){let Q=c.get(te);Q===void 0&&(Q=new WeakMap,c.set(te,Q));let Se=Q.get(N);Se===void 0&&(Se=i.getUniformBlockIndex(te,N.name),i.uniformBlockBinding(te,Se,Se),Q.set(N,Se))}function X(N,te,Q){const he=c.get(te).get(N);l[he]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,he,Q),l[he]=Q)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},C=null,K={},d={},l={},h=new WeakMap,_=[],x=null,p=!1,m=null,v=null,b=null,S=null,E=null,w=null,g=null,y=new mt(0,0,0),P=0,R=!1,I=null,L=null,H=null,D=null,B=null,$.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:Ne,bindFramebuffer:Ke,drawBuffers:Re,useProgram:He,setBlending:We,setMaterial:Xe,setFlipSided:J,setCullFace:Ye,setLineWidth:gt,setPolygonOffset:ft,setScissorTest:tt,activeTexture:Mt,bindTexture:yt,unbindTexture:z,compressedTexImage2D:Qe,compressedTexImage3D:je,texImage2D:M,texImage3D:k,pixelStorei:ne,getParameter:ce,updateUBOMapping:U,uniformBlockBinding:X,texStorage2D:ke,texStorage3D:A,texSubImage2D:Ge,texSubImage3D:ve,compressedTexSubImage2D:it,compressedTexSubImage3D:Ue,scissor:pe,viewport:me,reset:ae}}function nP(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,u=new WeakMap,f=new Set;let d;const h=new WeakMap,_=new Set,x=new FinalizationRegistry(A=>_.delete(A));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return p?new OffscreenCanvas(A,M):Yo("canvas")}function v(A,M,k){let ce=1;const ne=ke(A);if((ne.width>k||ne.height>k)&&(ce=k/Math.max(ne.width,ne.height)),ce<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const pe=Math.floor(ce*ne.width),me=Math.floor(ce*ne.height);d===void 0&&(d=m(pe,me));const U=M?m(pe,me):d;return U.width=pe,U.height=me,U.getContext("2d").drawImage(A,0,0,pe,me),Ze("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+me+")."),U}else return"data"in A&&Ze("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function b(A){return A.generateMipmaps}function S(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,M,k,ce,ne,pe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=M;if(M===i.RED&&(k===i.FLOAT&&(U=i.R32F),k===i.HALF_FLOAT&&(U=i.R16F),k===i.UNSIGNED_BYTE&&(U=i.R8),k===i.UNSIGNED_SHORT&&me&&(U=me.R16_EXT),k===i.SHORT&&me&&(U=me.R16_SNORM_EXT)),M===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(U=i.R8UI),k===i.UNSIGNED_SHORT&&(U=i.R16UI),k===i.UNSIGNED_INT&&(U=i.R32UI),k===i.BYTE&&(U=i.R8I),k===i.SHORT&&(U=i.R16I),k===i.INT&&(U=i.R32I)),M===i.RG&&(k===i.FLOAT&&(U=i.RG32F),k===i.HALF_FLOAT&&(U=i.RG16F),k===i.UNSIGNED_BYTE&&(U=i.RG8),k===i.UNSIGNED_SHORT&&me&&(U=me.RG16_EXT),k===i.SHORT&&me&&(U=me.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(U=i.RG8UI),k===i.UNSIGNED_SHORT&&(U=i.RG16UI),k===i.UNSIGNED_INT&&(U=i.RG32UI),k===i.BYTE&&(U=i.RG8I),k===i.SHORT&&(U=i.RG16I),k===i.INT&&(U=i.RG32I)),M===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(U=i.RGB8UI),k===i.UNSIGNED_SHORT&&(U=i.RGB16UI),k===i.UNSIGNED_INT&&(U=i.RGB32UI),k===i.BYTE&&(U=i.RGB8I),k===i.SHORT&&(U=i.RGB16I),k===i.INT&&(U=i.RGB32I)),M===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),k===i.UNSIGNED_INT&&(U=i.RGBA32UI),k===i.BYTE&&(U=i.RGBA8I),k===i.SHORT&&(U=i.RGBA16I),k===i.INT&&(U=i.RGBA32I)),M===i.RGB&&(k===i.UNSIGNED_SHORT&&me&&(U=me.RGB16_EXT),k===i.SHORT&&me&&(U=me.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),M===i.RGBA){const X=pe?kc:pt.getTransfer(ne);k===i.FLOAT&&(U=i.RGBA32F),k===i.HALF_FLOAT&&(U=i.RGBA16F),k===i.UNSIGNED_BYTE&&(U=X===Pt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&me&&(U=me.RGBA16_EXT),k===i.SHORT&&me&&(U=me.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function g(A,M){let k;return A?M===null||M===rr||M===Da?k=i.DEPTH24_STENCIL8:M===Qi?k=i.DEPTH32F_STENCIL8:M===Xo&&(k=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===rr||M===Da?k=i.DEPTH_COMPONENT24:M===Qi?k=i.DEPTH_COMPONENT32F:M===Xo&&(k=i.DEPTH_COMPONENT16),k}function y(A,M){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==wn&&A.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){const M=new WeakRef(A);n.get(A).__ref=M,_.add(M),x.register(A,M,M)}function R(A){const M=n.get(A).__ref;M!==void 0&&(_.delete(M),x.unregister(M))}function I(A){H(A.target)}function L(A){D(A.target)}function H(A){A.removeEventListener("dispose",I),R(A),V(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function D(A){A.removeEventListener("dispose",L),R(A),ee(A)}function B(){for(const A of _){const M=A.deref();M!==void 0&&(M.isRenderTarget===!0?D(M):H(M))}_.clear(),f.clear()}function V(A){const M=n.get(A);if(M.__webglInit===void 0)return;const k=A.source,ce=h.get(k);if(ce){const ne=ce[M.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(A),Object.keys(ce).length===0&&h.delete(k)}n.remove(A)}function O(A){const M=n.get(A);i.deleteTexture(M.__webglTexture);const k=A.source,ce=h.get(k);delete ce[M.__cacheKey],a.memory.textures--}function ee(A){const M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&H(k),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let pe=0;pe<M.__webglFramebuffer[ne].length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[ne][pe]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ce=A.textures;for(let ne=0,pe=ce.length;ne<pe;ne++){const me=n.get(ce[ne]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ce[ne])}n.remove(A)}let G=0;function C(){G=0}function K(){return G}function ye(A){G=A}function Ce(){const A=G;return A>=r.maxTextures&&Ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,A}function $(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ue(A,M){const k=n.get(A);if(A.isVideoTexture&&it(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const ce=A.image;if(ce===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+M)}function de(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Xe(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+M)}function Te(A,M){const k=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Xe(k,A,M);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+M)}function ge(A,M){const k=n.get(A);if(A.version>0&&k.__version!==A.version){J(k,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+M)}const Ne={[hd]:i.REPEAT,[_r]:i.CLAMP_TO_EDGE,[pd]:i.MIRRORED_REPEAT},Ke={[wn]:i.NEAREST,[Sw]:i.NEAREST_MIPMAP_NEAREST,[Tl]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[ku]:i.LINEAR_MIPMAP_NEAREST,[Hr]:i.LINEAR_MIPMAP_LINEAR},Re={[bw]:i.NEVER,[ev]:i.ALWAYS,[ww]:i.LESS,[Qx]:i.LEQUAL,[Tw]:i.EQUAL,[jx]:i.GEQUAL,[Aw]:i.GREATER,[Rw]:i.NOTEQUAL};function He(A,M){if(M.type===Qi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ei||M.magFilter===ku||M.magFilter===Tl||M.magFilter===Hr||M.minFilter===ei||M.minFilter===ku||M.minFilter===Tl||M.minFilter===Hr)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Ne[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ne[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ne[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ke[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ke[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wn||M.minFilter!==Tl&&M.minFilter!==Hr||M.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function De(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",I),P(M));const ce=M.source;let ne=h.get(ce);ne===void 0&&(ne={},h.set(ce,ne));const pe=$(M);if(pe!==A.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ne[pe].usedTimes++;const me=ne[A.__cacheKey];me!==void 0&&(ne[A.__cacheKey].usedTimes--,me.usedTimes===0&&O(M)),A.__cacheKey=pe,A.__webglTexture=ne[pe].texture}return k}function Ie(A,M,k){return Math.floor(Math.floor(A/k)/M)}function We(A,M,k,ce){const pe=A.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,k,ce,M.data);else{pe.sort((N,te)=>N.start-te.start);let me=0;for(let N=1;N<pe.length;N++){const te=pe[me],Q=pe[N],Se=te.start+te.count,he=Ie(Q.start,M.width,4),_e=Ie(te.start,M.width,4);Q.start<=Se+1&&he===_e&&Ie(Q.start+Q.count-1,M.width,4)===he?te.count=Math.max(te.count,Q.start+Q.count-te.start):(++me,pe[me]=Q)}pe.length=me+1;const U=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,te=pe.length;N<te;N++){const Q=pe[N],Se=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),_e=Se%M.width,fe=Math.floor(Se/M.width),xe=he,oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,_e,fe,xe,oe,k,ce,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Xe(A,M,k){let ce=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ce=i.TEXTURE_3D);const ne=De(A,M),pe=M.source;t.bindTexture(ce,A.__webglTexture,i.TEXTURE0+k);const me=n.get(pe);if(pe.version!==me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const oe=pt.getPrimaries(pt.workingColorSpace),ie=M.colorSpace===Ur?null:pt.getPrimaries(M.colorSpace),Ee=M.colorSpace===Ur||oe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let X=v(M.image,!1,r.maxTextureSize);X=Ue(M,X);const ae=s.convert(M.format,M.colorSpace),N=s.convert(M.type);let te=w(M.internalFormat,ae,N,M.normalized,M.colorSpace,M.isVideoTexture);He(ce,M);let Q;const Se=M.mipmaps,he=M.isVideoTexture!==!0,_e=me.__version===void 0||ne===!0,fe=pe.dataReady,xe=y(M,X);if(M.isDepthTexture)te=g(M.format===Gr,M.type),_e&&(he?t.texStorage2D(i.TEXTURE_2D,1,te,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,te,X.width,X.height,0,ae,N,null));else if(M.isDataTexture)if(Se.length>0){he&&_e&&t.texStorage2D(i.TEXTURE_2D,xe,te,Se[0].width,Se[0].height);for(let oe=0,ie=Se.length;oe<ie;oe++)Q=Se[oe],he?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ae,N,Q.data):t.texImage2D(i.TEXTURE_2D,oe,te,Q.width,Q.height,0,ae,N,Q.data);M.generateMipmaps=!1}else he?(_e&&t.texStorage2D(i.TEXTURE_2D,xe,te,X.width,X.height),fe&&We(M,X,ae,N)):t.texImage2D(i.TEXTURE_2D,0,te,X.width,X.height,0,ae,N,X.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){he&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,te,Se[0].width,Se[0].height,X.depth);for(let oe=0,ie=Se.length;oe<ie;oe++)if(Q=Se[oe],M.format!==ji)if(ae!==null)if(he){if(fe)if(M.layerUpdates.size>0){const Ee=f_(Q.width,Q.height,M.format,M.type);for(const re of M.layerUpdates){const Pe=Q.data.subarray(re*Ee/Q.data.BYTES_PER_ELEMENT,(re+1)*Ee/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,re,Q.width,Q.height,1,ae,Pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,X.depth,ae,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,te,Q.width,Q.height,X.depth,0,Q.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,X.depth,ae,N,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,te,Q.width,Q.height,X.depth,0,ae,N,Q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{he&&_e&&t.texStorage2D(i.TEXTURE_2D,xe,te,Se[0].width,Se[0].height);for(let oe=0,ie=Se.length;oe<ie;oe++)Q=Se[oe],M.format!==ji?ae!==null?he?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ae,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,te,Q.width,Q.height,0,Q.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Q.width,Q.height,ae,N,Q.data):t.texImage2D(i.TEXTURE_2D,oe,te,Q.width,Q.height,0,ae,N,Q.data)}else if(M.isDataArrayTexture)if(he){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,te,X.width,X.height,X.depth),fe)if(M.layerUpdates.size>0){const oe=f_(X.width,X.height,M.format,M.type);for(const ie of M.layerUpdates){const Ee=X.data.subarray(ie*oe/X.data.BYTES_PER_ELEMENT,(ie+1)*oe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,X.width,X.height,1,ae,N,Ee)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ae,N,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,X.width,X.height,X.depth,0,ae,N,X.data);else if(M.isData3DTexture)he?(_e&&t.texStorage3D(i.TEXTURE_3D,xe,te,X.width,X.height,X.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ae,N,X.data)):t.texImage3D(i.TEXTURE_3D,0,te,X.width,X.height,X.depth,0,ae,N,X.data);else if(M.isFramebufferTexture){if(_e)if(he)t.texStorage2D(i.TEXTURE_2D,xe,te,X.width,X.height);else{let oe=X.width,ie=X.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,te,oe,ie,0,ae,N,null),oe>>=1,ie>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const oe=i.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),X.parentNode!==oe){oe.appendChild(X),f.add(M),oe.onpaint=ie=>{const Ee=ie.changedElements;for(const re of f)Ee.includes(re.image)&&(re.needsUpdate=!0)},oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{const Ee=i.RGBA,re=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ee,re,Pe,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(he&&_e){const oe=ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,xe,te,oe.width,oe.height)}for(let oe=0,ie=Se.length;oe<ie;oe++)Q=Se[oe],he?fe&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ae,N,Q):t.texImage2D(i.TEXTURE_2D,oe,te,ae,N,Q);M.generateMipmaps=!1}else if(he){if(_e){const oe=ke(X);t.texStorage2D(i.TEXTURE_2D,xe,te,oe.width,oe.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,N,X)}else t.texImage2D(i.TEXTURE_2D,0,te,ae,N,X);b(M)&&M.mipmapsAutoUpdate===!0&&S(ce),me.__version=pe.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function J(A,M,k){if(M.image.length!==6)return;const ce=De(A,M),ne=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+k);const pe=n.get(ne);if(ne.version!==pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+k);const me=pt.getPrimaries(pt.workingColorSpace),U=M.colorSpace===Ur?null:pt.getPrimaries(M.colorSpace),X=M.colorSpace===Ur||me===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ae=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,te=[];for(let re=0;re<6;re++)!ae&&!N?te[re]=v(M.image[re],!0,r.maxCubemapSize):te[re]=N?M.image[re].image:M.image[re],te[re]=Ue(M,te[re]);const Q=te[0],Se=s.convert(M.format,M.colorSpace),he=s.convert(M.type);let _e=w(M.internalFormat,Se,he,M.normalized,M.colorSpace);const fe=M.isVideoTexture!==!0,xe=pe.__version===void 0||ce===!0,oe=ne.dataReady;let ie=y(M,Q);He(i.TEXTURE_CUBE_MAP,M);let Ee;if(M.isDepthTexture){if(_e=g(M.format===Gr,M.type),xe)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Q.width,Q.height);else for(let re=0;re<6;re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,_e,Q.width,Q.height,0,Se,he,null)}else if(ae){fe&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,_e,Q.width,Q.height);for(let re=0;re<6;re++){Ee=te[re].mipmaps;for(let Pe=0;Pe<Ee.length;Pe++){const rt=Ee[Pe];M.format!==ji?Se!==null?fe?oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,rt.width,rt.height,Se,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,_e,rt.width,rt.height,0,rt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,rt.width,rt.height,Se,he,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,_e,rt.width,rt.height,0,Se,he,rt.data)}}}else{if(Ee=M.mipmaps,fe&&xe){Ee.length>0&&ie++;const re=ke(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,_e,re.width,re.height)}for(let re=0;re<6;re++)if(N){fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,te[re].width,te[re].height,Se,he,te[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,_e,te[re].width,te[re].height,0,Se,he,te[re].data);for(let Pe=0;Pe<Ee.length;Pe++){const $e=Ee[Pe].image[re].image;fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,$e.width,$e.height,Se,he,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,_e,$e.width,$e.height,0,Se,he,$e.data)}}else{fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Se,he,te[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,_e,Se,he,te[re]);for(let Pe=0;Pe<Ee.length;Pe++){const rt=Ee[Pe];fe?oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Se,he,rt.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,_e,Se,he,rt.image[re])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),pe.__version=ne.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Ye(A,M,k,ce,ne,pe){const me=s.convert(k.format,k.colorSpace),U=s.convert(k.type),X=w(k.internalFormat,me,U,k.normalized,k.colorSpace),ae=n.get(M),N=n.get(k);if(N.__renderTarget=M,!ae.__hasExternalTextures){const te=Math.max(1,M.width>>pe),Q=Math.max(1,M.height>>pe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,X,te,Q,M.depth,0,me,U,null):t.texImage2D(ne,pe,X,te,Q,0,me,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ne,N.__webglTexture,0,Ge(M)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ne,N.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(A,M,k){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){const ce=M.depthTexture,ne=ce&&ce.isDepthTexture?ce.type:null,pe=g(M.stencilBuffer,ne),me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),pe,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),pe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,pe,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{const ce=M.textures;for(let ne=0;ne<ce.length;ne++){const pe=ce[ne],me=s.convert(pe.format,pe.colorSpace),U=s.convert(pe.type),X=w(pe.internalFormat,me,U,pe.normalized,pe.colorSpace);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(M),X,M.width,M.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(M),X,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,X,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(A,M,k){const ce=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(M.depthTexture);ne.__renderTarget=M;const pe=ce?M.depthTexture.image[0]:M.depthTexture.image;(!ne.__webglTexture||pe.width!==M.width||pe.height!==M.height)&&(pe.width=M.width,pe.height=M.height,M.depthTexture.needsUpdate=!0),ce?ge(M.depthTexture,0):ue(M.depthTexture,0);const me=ne.__webglTexture,U=Ge(M),X=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ae=M.depthTexture.format===Gr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===jr)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,me,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,me,0);else if(M.depthTexture.format===Gr)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,X,me,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ae,X,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(A){const M=n.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const ce=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ce){const ne=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ce.removeEventListener("dispose",ne)};ce.addEventListener("dispose",ne),M.__depthDisposeCallback=ne}M.__boundDepthTexture=ce}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let ce=0;ce<6;ce++)ft(M.__webglFramebuffer[ce],A,ce);else A.texture.mipmaps.length>0?ft(M.__webglFramebuffer[0],A,0):ft(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ce]),M.__webglDepthbuffer[ce]===void 0)M.__webglDepthbuffer[ce]=i.createRenderbuffer(),gt(M.__webglDepthbuffer[ce],A,!1);else{const ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,pe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),gt(M.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(A,M,k){const ce=n.get(A);M!==void 0&&Ye(ce.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&tt(A)}function yt(A){const M=A.texture,k=n.get(A),ce=n.get(M);A.addEventListener("dispose",L),P(A);const ne=A.textures,pe=A.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=M.version,a.memory.textures++),pe){k.__webglFramebuffer=[];for(let U=0;U<6;U++)if(M.mipmaps.length>0){k.__webglFramebuffer[U]=[];for(let X=0;X<M.mipmaps.length;X++)k.__webglFramebuffer[U][X]=i.createFramebuffer()}else k.__webglFramebuffer[U]=i.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let U=0;U<M.mipmaps.length;U++)k.__webglFramebuffer[U]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(me)for(let U=0,X=ne.length;U<X;U++){const ae=n.get(ne[U]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let U=0;U<ne.length;U++){const X=ne[U];k.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[U]);const ae=s.convert(X.format,X.colorSpace),N=s.convert(X.type),te=w(X.internalFormat,ae,N,X.normalized,X.colorSpace,A.isXRRenderTarget===!0),Q=Ge(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,k.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),He(i.TEXTURE_CUBE_MAP,M);for(let U=0;U<6;U++)if(M.mipmaps.length>0)for(let X=0;X<M.mipmaps.length;X++)Ye(k.__webglFramebuffer[U][X],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,X);else Ye(k.__webglFramebuffer[U],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);b(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let U=0,X=ne.length;U<X;U++){const ae=ne[U],N=n.get(ae);let te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,N.__webglTexture),He(te,ae),Ye(k.__webglFramebuffer,A,ae,i.COLOR_ATTACHMENT0+U,te,0),b(ae)&&S(te)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(U=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,ce.__webglTexture),He(U,M),M.mipmaps.length>0)for(let X=0;X<M.mipmaps.length;X++)Ye(k.__webglFramebuffer[X],A,M,i.COLOR_ATTACHMENT0,U,X);else Ye(k.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,U,0);b(M)?S(U):M.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&tt(A)}function z(A){const M=A.textures;for(let k=0,ce=M.length;k<ce;k++){const ne=M[k];if(b(ne)&&ne.mipmapsAutoUpdate===!0){const pe=E(A),me=n.get(ne).__webglTexture;t.bindTexture(pe,me),S(pe),t.unbindTexture()}}}const Qe=[];function je(A){if(A.samples>0){if(ve(A)===!1){const M=A.textures,k=A.width,ce=A.height;let ne=i.COLOR_BUFFER_BIT;const pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),U=M.length>1;if(U)for(let ae=0;ae<M.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[ae]);const N=n.get(M[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,k,ce,0,0,k,ce,ne,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qe.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let ae=0;ae<M.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,me.__webglColorRenderbuffer[ae]);const N=n.get(M[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ge(A){return Math.min(r.maxSamples,A.samples)}function ve(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function it(A){const M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Ue(A,M){const k=A.colorSpace,ce=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==zc&&k!==Ur&&(pt.getTransfer(k)===Pt?(ce!==ji||ne!==_i)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",k)),M}function ke(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=C,this.getTextureUnits=K,this.setTextureUnits=ye,this.setTexture2D=ue,this.setTexture2DArray=de,this.setTexture3D=Te,this.setTextureCube=ge,this.rebindTextures=Mt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=ve,this.dispose=B}function iP(i,e){function t(n,r=Ur){let s;const a=pt.getTransfer(r);if(n===_i)return i.UNSIGNED_BYTE;if(n===Zh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yx)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$x)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xx)return i.BYTE;if(n===qx)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===Kh)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===Qi)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===Kx)return i.ALPHA;if(n===Zx)return i.RGB;if(n===ji)return i.RGBA;if(n===jr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===Jx)return i.RED;if(n===Qh)return i.RED_INTEGER;if(n===ks)return i.RG;if(n===jh)return i.RG_INTEGER;if(n===ep)return i.RGBA_INTEGER;if(n===fc||n===dc||n===hc||n===pc)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===md||n===_d||n===gd||n===xd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===md)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vd||n===Sd||n===Md||n===yd||n===Ed||n===Fc||n===bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vd||n===Sd)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Md)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===yd)return s.COMPRESSED_R11_EAC;if(n===Ed)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Fc)return s.COMPRESSED_RG11_EAC;if(n===bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wd||n===Td||n===Ad||n===Rd||n===Cd||n===Pd||n===Ld||n===Dd||n===Id||n===Nd||n===Ud||n===Od||n===Fd||n===Bd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===wd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Td)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ad)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ld)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Id)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ud)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Od)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zd||n===kd||n===Hd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===zd)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gd||n===Vd||n===Bc||n===Wd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Gd)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Vd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Da?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const rP=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sP=`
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

}`;class aP{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new cv(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Hs({vertexShader:rP,fragmentShader:sP,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new rl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class oP extends Ws{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const x=typeof XRWebGLBinding<"u",p=new aP,m={},v=t.getContextAttributes();let b=null,S=null;const E=[],w=[],g=new Ve;let y=null,P=null;const R=new Yn;R.viewport=new qt;const I=new Yn;I.viewport=new qt;const L=[R,I],H=new vT;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ue=E[$];return ue===void 0&&(ue=new Ku,E[$]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function($){let ue=E[$];return ue===void 0&&(ue=new Ku,E[$]=ue),ue.getGripSpace()},this.getHand=function($){let ue=E[$];return ue===void 0&&(ue=new Ku,E[$]=ue),ue.getHandSpace()};function V($){const ue=w.indexOf($.inputSource);if(ue===-1)return;const de=E[ue];de!==void 0&&(de.update($.inputSource,$.frame,c||a),de.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",ee);for(let $=0;$<E.length;$++){const ue=w[$];ue!==null&&(w[$]=null,E[$].disconnect(ue))}D=null,B=null,p.reset();for(const $ in m)delete m[$];if(e.setRenderTarget(b),h=null,d=null,f=null,r=null,S=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(g.width,g.height,!1),P!==null){const $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",O),r.addEventListener("inputsourceschange",ee),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Te=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?Gr:jr,Te=v.stencil?Da:rr);const Ne={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new nr(d.textureWidth,d.textureHeight,{format:ji,type:_i,depthTexture:new Ia(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new nr(h.framebufferWidth,h.framebufferHeight,{format:ji,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ce.setContext(r),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee($){for(let ue=0;ue<$.removed.length;ue++){const de=$.removed[ue],Te=w.indexOf(de);Te>=0&&(w[Te]=null,E[Te].disconnect(de))}for(let ue=0;ue<$.added.length;ue++){const de=$.added[ue];let Te=w.indexOf(de);if(Te===-1){for(let Ne=0;Ne<E.length;Ne++)if(Ne>=w.length){w.push(de),Te=Ne;break}else if(w[Ne]===null){w[Ne]=de,Te=Ne;break}if(Te===-1)break}const ge=E[Te];ge&&ge.connect(de)}}function G($,ue){ue===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ue.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ue=$.near,de=$.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(de=p.depthFar)),H.near=I.near=R.near=ue,H.far=I.far=R.far=de,(D!==H.near||B!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),D=H.near,B=H.far),H.layers.mask=$.layers.mask|6,R.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;const Te=$.parent,ge=H.cameras;G(H,Te);for(let Ne=0;Ne<ge.length;Ne++)G(ge[Ne],Te);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),C($,H,Te)};function C($,ue,de){de===null?$.matrix.copy(ue.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(ue.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ue.projectionMatrix),$.projectionMatrixInverse.copy(ue.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=qd*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function($){return m[$]};let K=null;function ye($,ue){if(u=ue.getViewerPose(c||a),_=ue,u!==null){const de=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let Te=!1;de.length!==H.cameras.length&&(H.cameras.length=0,Te=!0);for(let Re=0;Re<de.length;Re++){const He=de[Re];let De=null;if(h!==null)De=h.getViewport(He);else{const We=f.getViewSubImage(d,He);De=We.viewport,Re===0&&(e.setRenderTargetTextures(S,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(S))}let Ie=L[Re];Ie===void 0&&(Ie=new Yn,Ie.layers.enable(Re),Ie.viewport=new qt,L[Re]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(De.x,De.y,De.width,De.height),Re===0&&(H.matrix.copy(Ie.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Te===!0&&H.cameras.push(Ie)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=n.getBinding();const Re=f.getDepthInformation(de[0]);Re&&Re.isValid&&Re.texture&&p.init(Re,r.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Re=0;Re<de.length;Re++){const He=de[Re].camera;if(He){let De=m[He];De||(De=new cv,m[He]=De);const Ie=f.getCameraImage(He);De.sourceTexture=Ie}}}}for(let de=0;de<E.length;de++){const Te=w[de],ge=E[de];Te!==null&&ge!==void 0&&ge.update(Te,ue,c||a)}K&&K($,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),_=null}const Ce=new mv;Ce.setAnimationLoop(ye),this.setAnimationLoop=function($){K=$},this.dispose=function(){}}}const lP=new Ot,wv=new Je;wv.set(-1,0,0,0,1,0,0,0,1);function cP(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,uv(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,S)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,b):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ai&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ai&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),b=v.envMap,S=v.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(lP.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wv),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uP(i,e,t,n){let r={},s={};function a(v,b){const S=b.program;n.uniformBlockBinding(v,S,r[v.id])}function o(v,b){let S=r[v.id];S===void 0&&(_(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",p));const E=b.program;n.updateUBOMapping(v,E);const w=e.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){const b=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(v){const b=r[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,g=S.length;w<g;w++){const y=S[w];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)u(y[P],w,P,E);else u(y,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,b,S,E){if(d(v,b,S,E)===!0){const w=v.__offset,g=v.value;if(Array.isArray(g)){let y=0;for(let P=0;P<g.length;P++){const R=g[P],I=x(R,!0);f(R,v.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}function f(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,E){const w=v.value,g=b+"_"+S;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);const y=E[g];let P=!1;for(let R=0;R<w.length;R++)h(w[R],y,R)===!0&&(P=!0);return P}return h(w,E,g)}function h(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{const E=b[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function _(v){const b=v.uniforms;let S=0;const E=16;for(let g=0,y=b.length;g<y;g++){const P=Array.isArray(b[g])?b[g]:[b[g]];for(let R=0,I=P.length;R<I;R++){const L=P[R],H=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[g])||Array.isArray(L.value);let B=S;for(let O=0,ee=H.length;O<ee;O++){const G=H[O],C=x(G,D),K=S%E,ye=K%C.boundary,Ce=K+ye;S+=ye,Ce!==0&&E-Ce<C.storage&&(S+=E-Ce),O===0&&(B=S),S+=C.storage}const V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((S-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}const w=S%E;return w>0&&(S+=E-w),v.__size=S,v.__cache={},this}function x(v,b){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(v){const b=v.target;b.removeEventListener("dispose",p),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(const v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:m}}const fP=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function dP(){return Wi===null&&(Wi=new rT(fP,16,16,ks,sr),Wi.name="DFG_LUT",Wi.minFilter=ei,Wi.magFilter=ei,Wi.wrapS=_r,Wi.wrapT=_r,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class pu{constructor(e={}){const{canvas:t=Lw(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=_i}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const x=h,p=new Set([ep,jh,Qh]),m=new Set([_i,rr,Xo,Da,Zh,Jh]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const g=[],y=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let I=!1,L=null,H=null,D=null,B=null;this._outputColorSpace=dn;let V=0,O=0,ee=null,G=-1,C=null;const K=new qt,ye=new qt;let Ce=null;const $=new mt(0);let ue=0,de=t.width,Te=t.height,ge=1,Ne=null,Ke=null;const Re=new qt(0,0,de,Te),He=new qt(0,0,de,Te);let De=!1;const Ie=new $o,We=new ap;let Xe=!1,J=!1;const Ye=new Ot,gt=new Z,ft=new qt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function yt(){return ee===null?ge:1}let z=n;function Qe(T,F){return t.getContext(T,F)}let je,Ge,ve,it,Ue,ke,A,M,k,ce,ne,pe,me,U,X,ae,N,te,Q,Se,he,_e,fe;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$h}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),z===null){const F="webgl2";if(z=Qe(F,T),z===null)throw Qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(T){throw t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),bt("WebGLRenderer: "+T.message),T}function xe(){je=new _R(z),je.init(),he=new iP(z,je),Ge=new sR(z,je,e,he),ve=new tP(z,je),Ge.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),H=z.createFramebuffer(),D=z.createFramebuffer(),B=z.createFramebuffer(),it=new vR(z),Ue=new HC,ke=new nP(z,je,ve,Ue,Ge,he,it),A=new mR(R),M=new MT(z),_e=new iR(z,M),k=new gR(z,M,it,_e),ce=new MR(z,k,M,_e,it),te=new SR(z,Ge,ke),X=new aR(Ue),ne=new kC(R,A,je,Ge,_e,X),pe=new cP(R,Ue),me=new VC,U=new KC(je),N=new nR(R,A,ve,ce,_,l),ae=new eP(R,ce,Ge),fe=new uP(z,it,Ge,ve),Q=new rR(z,je,it),Se=new xR(z,je,it),it.programs=ne.programs,R.capabilities=Ge,R.extensions=je,R.properties=Ue,R.renderLists=me,R.shadowMap=ae,R.state=ve,R.info=it}x!==_i&&(P=new ER(x,t.width,t.height,o,r,s));const oe=new oP(R,z);this.xr=oe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const T=je.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=je.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(de,Te,!1))},this.getSize=function(T){return T.set(de,Te)},this.setSize=function(T,F,j=!0){if(oe.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}de=T,Te=F,t.width=Math.floor(T*ge),t.height=Math.floor(F*ge),j===!0&&(t.style.width=T+"px",t.style.height=F+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(de*ge,Te*ge).floor()},this.setDrawingBufferSize=function(T,F,j){de=T,Te=F,ge=j,t.width=Math.floor(T*j),t.height=Math.floor(F*j),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===_i){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Re)},this.setViewport=function(T,F,j,W){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,F,j,W),ve.viewport(K.copy(Re).multiplyScalar(yt()).round())},this.getScissor=function(T){return T.copy(He)},this.setScissor=function(T,F,j,W){T.isVector4?He.set(T.x,T.y,T.z,T.w):He.set(T,F,j,W),ve.scissor(ye.copy(He).multiplyScalar(yt()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){ve.setScissorTest(De=T)},this.setOpaqueSort=function(T){Ne=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,j=!0){let W=0;if(T){let Y=!1;if(ee!==null){const we=ee.texture.format;Y=p.has(we)}if(Y){const we=ee.texture.type,Oe=m.has(we),be=N.getClearColor(),q=N.getClearAlpha(),le=be.r,Me=be.g,ze=be.b;Oe?(v[0]=le,v[1]=Me,v[2]=ze,v[3]=q,z.clearBufferuiv(z.COLOR,0,v)):(b[0]=le,b[1]=Me,b[2]=ze,b[3]=q,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}F&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),N.dispose(),me.dispose(),U.dispose(),ke.dispose(),Ue.dispose(),A.dispose(),ce.dispose(),k.dispose(),_e.dispose(),fe.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",xt),oe.removeEventListener("sessionend",dt),It.stop()};function ie(T){T.preventDefault(),Bm("WebGLRenderer: Context Lost."),I=!0}function Ee(){Bm("WebGLRenderer: Context Restored."),I=!1;const T=it.autoReset,F=ae.enabled,j=ae.autoUpdate,W=ae.needsUpdate,Y=ae.type;xe(),it.autoReset=T,ae.enabled=F,ae.autoUpdate=j,ae.needsUpdate=W,ae.type=Y}function re(T){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pe(T){const F=T.target;F.removeEventListener("dispose",Pe),rt(F)}function rt(T){$e(T),Ue.remove(T)}function $e(T){const F=Ue.get(T).programs;F!==void 0&&(F.forEach(function(j){ne.releaseProgram(j)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,j,W,Y,we){F===null&&(F=tt);const Oe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,be=kn(T,F,j,W,Y);ve.setMaterial(W,Oe);let q=j.index,le=1;if(W.wireframe===!0){if(q=k.getWireframeAttribute(j),q===void 0)return;le=2}const Me=j.drawRange,ze=j.attributes.position;let Ae=Me.start*le,qe=(Me.start+Me.count)*le;we!==null&&(Ae=Math.max(Ae,we.start*le),qe=Math.min(qe,(we.start+we.count)*le)),q!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,q.count)):ze!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,ze.count));const Rt=qe-Ae;if(Rt<0||Rt===1/0)return;_e.setup(Y,W,be,j,q);let Et,at=Q;if(q!==null&&(Et=M.get(q),at=Se,at.setIndex(Et)),Y.isMesh)W.wireframe===!0?(ve.setLineWidth(W.wireframeLinewidth*yt()),at.setMode(z.LINES)):at.setMode(z.TRIANGLES);else if(Y.isLine){let Mn=W.linewidth;Mn===void 0&&(Mn=1),ve.setLineWidth(Mn*yt()),Y.isLineSegments?at.setMode(z.LINES):Y.isLineLoop?at.setMode(z.LINE_LOOP):at.setMode(z.LINE_STRIP)}else Y.isPoints?at.setMode(z.POINTS):Y.isSprite&&at.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(je.get("WEBGL_multi_draw"))at.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Mn=Y._multiDrawStarts,Fe=Y._multiDrawCounts,mn=Y._multiDrawCount,wt=q?M.get(q).bytesPerElement:1,ss=Ue.get(W).currentProgram.getUniforms();for(let Cn=0;Cn<mn;Cn++)ss.setValue(z,"_gl_DrawID",Cn),at.render(Mn[Cn]/wt,Fe[Cn])}else if(Y.isInstancedMesh)at.renderInstances(Ae,Rt,Y.count);else if(j.isInstancedBufferGeometry){const Mn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,Mn);at.renderInstances(Ae,Rt,Fe)}else at.render(Ae,Rt)};function Lt(T,F,j,W){L!==null&&T.isNodeMaterial&&L.setObject(W,T),Xe===!0&&X.setState(T,j,!1),T.transparent===!0&&T.side===jn&&T.forceSinglePass===!1?(T.side=ai,T.needsUpdate=!0,rn(T,F,W),T.side=zs,T.needsUpdate=!0,rn(T,F,W),T.side=jn):rn(T,F,W)}this.compile=function(T,F,j=null){j===null&&(j=T),L!==null&&L.renderStart(T,F,j),w=U.get(j),w.init(F),y.push(w),j.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),T!==j&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),J=this.localClippingEnabled,Xe=X.init(this.clippingPlanes,J),Xe===!0&&X.setGlobalState(this.clippingPlanes,F),L!==null&&ae.render(w.state.shadowsArray,j,F);const W=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const we=Y.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){const be=we[Oe];Lt(be,j,F,Y),W.add(be)}else Lt(we,j,F,Y),W.add(we)}),w=y.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(T,F,j=null){const W=this.compile(T,F,j);return new Promise(Y=>{function we(){if(W.forEach(function(Oe){const q=Ue.get(Oe).currentProgram;(q===void 0||q.isReady())&&W.delete(Oe)}),W.size===0){Y(T);return}setTimeout(we,10)}je.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let kt=null;function Tt(T){kt&&kt(T)}function xt(){It.stop()}function dt(){It.start()}const It=new mv;It.setAnimationLoop(Tt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(T){kt=T,oe.setAnimationLoop(T),T===null?It.stop():It.start()},oe.addEventListener("sessionstart",xt),oe.addEventListener("sessionend",dt),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(T,F);const j=oe.enabled===!0&&oe.isPresenting===!0,W=P!==null&&(ee===null||j)&&P.begin(R,ee);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(F),F=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,ee),w=U.get(T,y.length),w.init(F),w.state.textureUnits=ke.getTextureUnits(),y.push(w),Ye.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?We.setFromArrayCamera(F):Ie.setFromProjectionMatrix(Ye,Bi,F.reversedDepth),J=this.localClippingEnabled,Xe=X.init(this.clippingPlanes,J),E=me.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Oe=R.xr.getDepthSensingMesh();Oe!==null&&vt(Oe,F,-1/0,R.sortObjects)}vt(T,F,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ne,Ke),Mt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Mt&&N.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&X.beginShadows();const Y=w.state.shadowsArray;if(ae.render(Y,T,F),Xe===!0&&X.endShadows(),(W&&P.hasRenderPass())===!1){const Oe=E.opaque,be=E.transmissive;if(w.setupLights(),F.isArrayCamera){const q=F.cameras;if(be.length>0)for(let le=0,Me=q.length;le<Me;le++){const ze=q[le];cn(Oe,be,T,ze)}Mt&&N.render(T);for(let le=0,Me=q.length;le<Me;le++){const ze=q[le];$t(E,T,ze,ze.viewport)}}else be.length>0&&cn(Oe,be,T,F),Mt&&N.render(T),$t(E,T,F)}ee!==null&&O===0&&(ke.updateMultisampleRenderTarget(ee),ke.updateRenderTargetMipmap(ee)),W&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),_e.resetDefaultState(),G=-1,C=null,y.pop(),y.length>0?(w=y[y.length-1],ke.setTextureUnits(w.state.textureUnits),Xe===!0&&X.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,L!==null&&L.renderEnd()};function vt(T,F,j,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){const Oe=F.isArrayCamera?We:Ie;if(!T.frustumCulled||T.intersectsFrustum(Oe)){W&&ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ye);const be=ce.update(T),q=T.material;q.visible&&E.push(T,be,q,j,ft.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Oe=F.isArrayCamera?We:Ie;if(!T.frustumCulled||T.intersectsFrustum(Oe)){const be=ce.update(T),q=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ft.copy(T.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ft.copy(be.boundingSphere.center)),ft.applyMatrix4(T.matrixWorld).applyMatrix4(Ye)),Array.isArray(q)){const le=be.groups;for(let Me=0,ze=le.length;Me<ze;Me++){const Ae=le[Me],qe=q[Ae.materialIndex];qe&&qe.visible&&E.push(T,be,qe,j,ft.z,Ae,F)}}else q.visible&&E.push(T,be,q,j,ft.z,null,F)}}}const we=T.children;for(let Oe=0,be=we.length;Oe<be;Oe++)vt(we[Oe],F,j,W)}function $t(T,F,j,W){const{opaque:Y,transmissive:we,transparent:Oe}=T;w.setupLightsView(j),Xe===!0&&X.setGlobalState(R.clippingPlanes,j),W&&ve.viewport(K.copy(W)),Y.length>0&&Ft(Y,F,j),we.length>0&&Ft(we,F,j),Oe.length>0&&Ft(Oe,F,j),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function cn(T,F,j,W){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){const Ae=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new nr(1,1,{generateMipmaps:!0,type:Ae?sr:_i,minFilter:Hr,samples:Math.max(4,Ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}const we=w.state.transmissionRenderTarget[W.id],Oe=W.viewport||K;we.setSize(Oe.z*R.transmissionResolutionScale,Oe.w*R.transmissionResolutionScale);const be=R.getRenderTarget(),q=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(we),R.getClearColor($),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Mt&&N.render(j);const Me=R.toneMapping;R.toneMapping=xr;const ze=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),Xe===!0&&X.setGlobalState(R.clippingPlanes,W),Ft(T,j,W),ke.updateMultisampleRenderTarget(we),ke.updateRenderTargetMipmap(we),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let qe=0,Rt=F.length;qe<Rt;qe++){const Et=F[qe],{object:at,geometry:Mn,material:Fe,group:mn}=Et;if(Fe.side===jn&&at.layers.test(W.layers)){const wt=Fe.side;Fe.side=ai,Fe.needsUpdate=!0,Kt(at,j,W,Mn,Fe,mn),Fe.side=wt,Fe.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(we),ke.updateRenderTargetMipmap(we))}R.setRenderTarget(be,q,le),R.setClearColor($,ue),ze!==void 0&&(W.viewport=ze),R.toneMapping=Me}function Ft(T,F,j){const W=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,we=T.length;Y<we;Y++){const Oe=T[Y],{object:be,geometry:q,group:le}=Oe;let Me=Oe.material;Me.allowOverride===!0&&W!==null&&(Me=W),be.layers.test(j.layers)&&Kt(be,F,j,q,Me,le)}}function Kt(T,F,j,W,Y,we){L!==null&&Y.isNodeMaterial&&L.setObject(T,Y),T.onBeforeRender(R,F,j,W,Y,we),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,F,j,W,T,we),Y.transparent===!0&&Y.side===jn&&Y.forceSinglePass===!1?(Y.side=ai,Y.needsUpdate=!0,R.renderBufferDirect(j,F,W,Y,T,we),Y.side=zs,Y.needsUpdate=!0,R.renderBufferDirect(j,F,W,Y,T,we),Y.side=jn):R.renderBufferDirect(j,F,W,Y,T,we),T.onAfterRender(R,F,j,W,Y,we)}function Qt(T){let F=0;for(const j of T)j.texture!==null&&F++;return F}function rn(T,F,j){F.isScene!==!0&&(F=tt);const W=Ue.get(T),Y=w.state.lights,we=w.state.shadowsArray,Oe=Y.state.version,be=ne.getParameters(T,Y.state,we,F,j,w.state.lightProbeGridArray),q=ne.getProgramCacheKey(be);let le=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const Me=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=A.get(T.envMap||W.environment,Me),W.envMapRotation=W.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,le===void 0&&(T.addEventListener("dispose",Pe),le=new Map,W.programs=le,W.programVariants=new Map);let ze=le.get(q);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===Oe)return Nt(T,be),ze}else be.uniforms=ne.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,j,be),T.onBeforeCompile(be,R),ze=ne.acquireProgram(be,q),le.set(q,ze),W.uniforms=be.uniforms;const Ae=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=X.uniform),Nt(T,be),W.needsLights=rs(T),W.lightsStateVersion=Oe,W.needsLights&&(Ae.ambientLightColor.value=Y.state.ambient,Ae.lightProbe.value=Y.state.probe,Ae.sunLights.value=Y.state.sun,Ae.sunLightShadows.value=Y.state.sunShadow,Ae.directionalLights.value=Y.state.directional,Ae.directionalLightShadows.value=Y.state.directionalShadow,Ae.spotLights.value=Y.state.spot,Ae.spotLightShadows.value=Y.state.spotShadow,Ae.rectAreaLights.value=Y.state.rectArea,Ae.ltc_1.value=Y.state.rectAreaLTC1,Ae.ltc_2.value=Y.state.rectAreaLTC2,Ae.pointLights.value=Y.state.point,Ae.pointLightShadows.value=Y.state.pointShadow,Ae.hemisphereLights.value=Y.state.hemi,Ae.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ae.sunShadowCascade.value=Y.state.sunShadowCascade,Ae.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ae.spotLightMatrix.value=Y.state.spotLightMatrix,Ae.spotLightMap.value=Y.state.spotLightMap,Ae.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=Qt(w.state.lightProbeGridArray),W.currentProgram=ze,W.uniformsList=null,ze}function br(T,F,j,W,Y){const we=Ue.get(T),Oe=we.currentProgram.id+","+W+","+Y;let be=we.programVariants.get(Oe);return be===void 0?(be=rn(T,F,j),we.programVariants.set(Oe,be)):(we.currentProgram=be,we.uniformsList=null,we.outputColorSpace=W,we.toneMapping=Y),be}function Zt(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=_c.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Nt(T,F){const j=Ue.get(T);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function kn(T,F,j,W,Y){F.isScene!==!0&&(F=tt),ke.resetTextureUnits();const we=F.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,be=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pt.workingColorSpace,q=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,le=A.get(W.envMap||Oe,q),Me=W.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ze=!!j.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ae=!!j.morphAttributes.position,qe=!!j.morphAttributes.normal,Rt=!!j.morphAttributes.color;let Et=xr;W.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Et=R.toneMapping);const at=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Mn=at!==void 0?at.length:0,Fe=Ue.get(W),mn=w.state.lights;if(Xe===!0&&(J===!0||T!==C)){const Ht=T===C&&W.id===G;X.setState(W,T,Ht)}let wt=!1,ss=!1;W.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==mn.state.version||Y.isBatchedMesh&&Fe.batching===!1||!Y.isBatchedMesh&&Fe.batching===!0||Y.isBatchedMesh&&Fe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Fe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Fe.instancing===!1||!Y.isInstancedMesh&&Fe.instancing===!0||Y.isSkinnedMesh&&Fe.skinning===!1||!Y.isSkinnedMesh&&Fe.skinning===!0||Y.isInstancedMesh&&Fe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Fe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Fe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Fe.instancingMorph===!1&&Y.morphTexture!==null||Fe.envMap!==le||W.fog===!0&&Fe.fog!==we||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==X.numPlanes||Fe.numIntersection!==X.numIntersection)||Fe.vertexAlphas!==Me||Fe.vertexTangents!==ze||Fe.morphTargets!==Ae||Fe.morphNormals!==qe||Fe.morphColors!==Rt||Fe.morphTargetsCount!==Mn||Fe.numLightProbeGrids!==Qt(w.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==be||Fe.toneMapping!==Et)&&(ss=!0):(wt=!0,Fe.__version=W.version);let Cn=Fe.currentProgram;(wt===!0||ss===!0)&&(Cn=ss===!0?br(W,F,Y,be,Et):rn(W,F,Y),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Cn,Fe));let al=!1,Tr=!1,as=!1;const St=Cn.getUniforms(),yn=Fe.uniforms;if(ve.useProgram(Cn.program)&&(al=!0,Tr=!0,as=!0),W.id!==G&&(G=W.id,Tr=!0),al||C!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",T.projectionMatrix),St.setValue(z,"viewMatrix",T.matrixWorldInverse);const _n=St.map.cameraPosition;_n!==void 0&&_n.setValue(z,gt.setFromMatrixPosition(T.matrixWorld)),Ge.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),C!==T&&(C=T,Tr=!0,as=!0)}if(Fe.needsLights&&(mn.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",mn.state.sunShadowMap,ke),mn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,ke),mn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",mn.state.spotShadowMap,ke),mn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",mn.state.pointShadowMap,ke)),Y.isSkinnedMesh){St.setOptional(z,Y,"bindMatrix"),St.setOptional(z,Y,"bindMatrixInverse");const Ht=Y.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(z,"boneTexture",Ht.boneTexture,ke))}Y.isBatchedMesh&&(St.setOptional(z,Y,"batchingTexture"),St.setValue(z,"batchingTexture",Y._matricesTexture,ke),St.setOptional(z,Y,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",Y._indirectTexture,ke),St.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",Y._colorsTexture,ke));const Di=j.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&te.update(Y,j,Cn),(Tr||Fe.receiveShadow!==Y.receiveShadow)&&(Fe.receiveShadow=Y.receiveShadow,St.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(yn.envMapIntensity.value=F.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=dP()),Tr){if(St.setValue(z,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&wr(yn,as),we&&W.fog===!0&&pe.refreshFogUniforms(yn,we),pe.refreshMaterialUniforms(yn,W,ge,Te,w.state.transmissionRenderTarget[T.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Ht=S;let _n=0;for(const ar of w.state.lightProbeGridArray)ar.texture!==null&&(Ht.textures[_n]=ar.texture,Ht.min[_n]=ar.boundingBox.min,Ht.max[_n]=ar.boundingBox.max,Ht.resolution[_n]=ar.resolution,_n++);for(const ar in Ht)Ht[ar].length=_n;yn.probesSH.value=Ht.textures,yn.probesMin.value=Ht.min,yn.probesMax.value=Ht.max,yn.probesResolution.value=Ht.resolution}_c.upload(z,Zt(Fe),yn,ke)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(_c.upload(z,Zt(Fe),yn,ke),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(z,"center",Y.center),St.setValue(z,"modelViewMatrix",Y.modelViewMatrix),St.setValue(z,"normalMatrix",Y.normalMatrix),St.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){const Ht=W.uniformsGroups;for(let _n=0,ar=Ht.length;_n<ar;_n++){const Sp=Ht[_n];fe.update(Sp,Cn),fe.bind(Sp,Cn)}}return Cn}function wr(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function rs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(T,F,j){const W=Ue.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ue.get(T.texture).__webglTexture=F,Ue.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:j,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const j=Ue.get(T);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,j=0){ee=T,V=F,O=j;let W=null,Y=!1,we=!1;if(T){const be=Ue.get(T);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),K.copy(T.viewport),ye.copy(T.scissor),Ce=T.scissorTest,ve.viewport(K),ve.scissor(ye),ve.setScissorTest(Ce),G=-1;return}else if(be.__webglFramebuffer===void 0)ke.setupRenderTarget(T);else if(be.__hasExternalTextures)ke.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Me=T.depthTexture;if(be.__boundDepthTexture!==Me){if(Me!==null&&Ue.has(Me)&&(T.width!==Me.image.width||T.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(T)}}const q=T.texture;(q.isData3DTexture||q.isDataArrayTexture||q.isCompressedArrayTexture)&&(we=!0);const le=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(le[F])?W=le[F][j]:W=le[F],Y=!0):T.samples>0&&ke.useMultisampledRTT(T)===!1?W=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(le)?W=le[j]:W=le,K.copy(T.viewport),ye.copy(T.scissor),Ce=T.scissorTest}else K.copy(Re).multiplyScalar(ge).floor(),ye.copy(He).multiplyScalar(ge).floor(),Ce=De;if(j!==0&&(W=H),ve.bindFramebuffer(z.FRAMEBUFFER,W)&&ve.drawBuffers(T,W),ve.viewport(K),ve.scissor(ye),ve.setScissorTest(Ce),Y){const be=Ue.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,j)}else if(we){const be=F;for(let q=0;q<T.textures.length;q++){const le=Ue.get(T.textures[q]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+q,le.__webglTexture,j,be)}}else if(T!==null&&j!==0){const be=Ue.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,j)}G=-1};function Li(T){const F=Ue.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Ge.textureFormatReadable(T.format),F.__typeReadable=Ge.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,j,W,Y,we,Oe,be=0){if(!(T&&T.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let q=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(q=q[Oe],Array.isArray(q)&&(q=q[0])),q){ve.bindFramebuffer(z.FRAMEBUFFER,q);try{const le=T.textures[be],Me=le.format,ze=le.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const Ae=Li(le);if(Ae.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&j>=0&&j<=T.height-Y&&z.readPixels(F,j,W,Y,he.convert(Me),he.convert(ze),we)}finally{const le=ee!==null?Ue.get(ee).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(T,F,j,W,Y,we,Oe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let q=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(q=q[Oe],Array.isArray(q)&&(q=q[0])),q)if(F>=0&&F<=T.width-W&&j>=0&&j<=T.height-Y){ve.bindFramebuffer(z.FRAMEBUFFER,q);const le=T.textures[be],Me=le.format,ze=le.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);const Ae=Li(le);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.bufferData(z.PIXEL_PACK_BUFFER,we.byteLength,z.STREAM_READ),z.readPixels(F,j,W,Y,he.convert(Me),he.convert(ze),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Rt=ee!==null?Ue.get(ee).__webglFramebuffer:null;ve.bindFramebuffer(z.FRAMEBUFFER,Rt);const Et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Dw(z,Et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,we),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(qe),z.deleteSync(Et),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,j=0){const W=Math.pow(2,-j),Y=Math.floor(T.image.width*W),we=Math.floor(T.image.height*W),Oe=F!==null?F.x:0,be=F!==null?F.y:0;ke.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Oe,be,Y,we),ve.unbindTexture()},this.copyTextureToTexture=function(T,F,j=null,W=null,Y=0,we=0){let Oe,be,q,le,Me,ze,Ae,qe,Rt;const Et=T.isCompressedTexture?T.mipmaps[we]:T.image;if(j!==null)Oe=j.max.x-j.min.x,be=j.max.y-j.min.y,q=j.isBox3?j.max.z-j.min.z:1,le=j.min.x,Me=j.min.y,ze=j.isBox3?j.min.z:0;else{const St=Math.pow(2,-Y);Oe=Math.floor(Et.width*St),be=Math.floor(Et.height*St),T.isDataArrayTexture?q=Et.depth:T.isData3DTexture?q=Math.floor(Et.depth*St):q=1,le=0,Me=0,ze=0}W!==null?(Ae=W.x,qe=W.y,Rt=W.z):(Ae=0,qe=0,Rt=0);const at=he.convert(F.format),Mn=he.convert(F.type);let Fe;F.isData3DTexture?(ke.setTexture3D(F,0),Fe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ke.setTexture2DArray(F,0),Fe=z.TEXTURE_2D_ARRAY):(ke.setTexture2D(F,0),Fe=z.TEXTURE_2D),ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);const mn=ve.getParameter(z.UNPACK_ROW_LENGTH),wt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=ve.getParameter(z.UNPACK_SKIP_PIXELS),Cn=ve.getParameter(z.UNPACK_SKIP_ROWS),al=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,le),ve.pixelStorei(z.UNPACK_SKIP_ROWS,Me),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,ze);const Tr=T.isDataArrayTexture||T.isData3DTexture,as=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const St=Ue.get(T),yn=Ue.get(F),Di=Ue.get(St.__renderTarget),Ht=Ue.get(yn.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Di.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let _n=0;_n<q;_n++)Tr&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,Y,ze+_n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ue.get(F).__webglTexture,we,Rt+_n)),z.blitFramebuffer(le,Me,le+Oe,Me+be,Ae,qe,Ae+Oe,qe+be,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Ue.has(T)){const St=Ue.get(T),yn=Ue.get(F);ve.bindFramebuffer(z.READ_FRAMEBUFFER,D),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,B);for(let Di=0;Di<q;Di++)Tr?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,Y,ze+Di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,Y),as?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,we,Rt+Di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,we),Y!==0?z.blitFramebuffer(le,Me,le+Oe,Me+be,Ae,qe,Ae+Oe,qe+be,z.COLOR_BUFFER_BIT,z.NEAREST):as?z.copyTexSubImage3D(Fe,we,Ae,qe,Rt+Di,le,Me,Oe,be):z.copyTexSubImage2D(Fe,we,Ae,qe,le,Me,Oe,be);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else as?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Fe,we,Ae,qe,Rt,Oe,be,q,at,Mn,Et.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Fe,we,Ae,qe,Rt,Oe,be,q,at,Et.data):z.texSubImage3D(Fe,we,Ae,qe,Rt,Oe,be,q,at,Mn,Et):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,we,Ae,qe,Oe,be,at,Mn,Et.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,we,Ae,qe,Et.width,Et.height,at,Et.data):z.texSubImage2D(z.TEXTURE_2D,we,Ae,qe,Oe,be,at,Mn,Et);ve.pixelStorei(z.UNPACK_ROW_LENGTH,mn),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),ve.pixelStorei(z.UNPACK_SKIP_ROWS,Cn),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,al),we===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Fe),ve.unbindTexture()},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&ke.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ke.setTextureCube(T,0):T.isData3DTexture?ke.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ke.setTexture2DArray(T,0):ke.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){V=0,O=0,ee=null,ve.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}Xt.registerPlugin(et);function is(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Tv(i,e){let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}function Ua(i){return typeof i=="string"&&/^(\/(?!\/)|https?:\/\/|#)/i.test(i)?i:"#"}function hp(i,e,t="#5E6B3A"){const n=new Fn,r=new mt(t||"#5E6B3A"),s=e(new Bt({color:r.clone(),roughness:.52,metalness:.08})),a=e(new Bt({color:14268812,roughness:.24,metalness:.74})),o=e(new Bt({color:2499104,roughness:.42,metalness:.22})),l=[new Ve(.01,-.78),new Ve(.41,-.76),new Ve(.37,-.52),new Ve(.28,-.2),new Ve(.32,.04),new Ve(.42,.3),new Ve(.45,.5),new Ve(.35,.64),new Ve(.15,.73),new Ve(.01,.74)],c=i(new lp(l,36)),u=new ut(c,s);u.scale.set(1.08,1,.74),n.add(u);const f=i(new Bn(.37,.5,.34,32,1,!0)),d=new ut(f,e(new Bt({color:r.clone(),roughness:.58,metalness:.06,side:jn})));d.position.y=-.62,d.scale.set(1.08,1,.75),n.add(d);const h=i(new Hc(.16,18,14));[-.43,.43].forEach(L=>{const H=new ut(h,s);H.position.set(L,.46,0),H.scale.set(.95,.85,.85),n.add(H)});const _=i(new Pi(.295,.018,12,48)),x=new ut(_,a);x.rotation.x=Math.PI*.5,x.position.y=-.2,x.scale.set(1.08,.76,1),n.add(x);const p=i(new Pi(.17,.022,12,36)),m=new ut(p,a);m.rotation.x=Math.PI*.5,m.position.y=.73,m.scale.set(1.04,.84,1),n.add(m);const v=i(new Bn(.095,.12,.14,20)),b=new ut(v,o);b.position.y=.8,n.add(b);const S=i(new Hc(.105,20,14)),E=new ut(S,a);E.position.y=.89,n.add(E);const w=i(new Bn(.032,.038,.48,16)),g=new ut(w,a);g.position.y=-.95,n.add(g);const y=i(new Bn(.36,.42,.06,32)),P=new ut(y,o);return P.position.y=-1.18,n.add(P),{group:n,garmentMat:s,setColor:(L,H=!1)=>{try{r.set(L||"#5E6B3A"),H&&(s.color.copy(r),d.material.color.copy(r))}catch{r.set("#5E6B3A")}},update:(L,H=.1)=>{s.color.lerp(r,H),d.material.color.copy(s.color);const D=1+Math.sin(L*2.1)*.012;u.scale.set(1.08*D,1,.74*D),d.rotation.y=Math.sin(L*1.45)*.045,n.position.y=Math.sin(L*1.6)*.035}}}function pp(i,e,{arcRadius:t=4.6,arcHeight:n=2.24,arcTheta:r=.36,brassMat:s,espressoMat:a,photoMat:o,modelIndex:l=0}){const c=new Fn,u=[],f=i(new Bn(t,t,n,26,1,!0,-r/2,r)),d=new ut(f,o);d.position.z=-t+.05,d.userData.modelIndex=l,c.add(d),u.push(d);const h=i(new Bn(t-.028,t-.028,n+.1,26,1,!0,-(r+.04)/2,r+.04)),_=e(new Bt({color:s.color,roughness:s.roughness,metalness:s.metalness,side:jn})),x=new ut(h,_);x.position.z=-t+.05,x.userData.modelIndex=l,c.add(x),u.push(x);const p=i(new Bn(t-.045,t-.045,n+.03,24,1,!0,-(r+.02)/2,r+.02)),m=e(new Bt({color:a.color,roughness:a.roughness,metalness:a.metalness,side:jn})),v=new ut(p,m);return v.position.z=-t+.05,v.userData.modelIndex=l,c.add(v),u.push(v),{group:c,hitMeshes:u}}function hP(i,e,t){const n=document.createElement("canvas");n.width=512,n.height=680;const r=n.getContext("2d");if(!r)return null;r.fillStyle="#262220",r.fillRect(0,0,n.width,n.height),r.strokeStyle="#D9B98C",r.lineWidth=6,r.strokeRect(22,22,n.width-44,n.height-44),r.lineWidth=2,r.strokeRect(36,36,n.width-72,n.height-72),r.textAlign="center",r.fillStyle="#D9B98C",r.font="700 22px Cairo, sans-serif",r.fillText("SADEEM ATELIER",n.width/2,118),r.fillStyle="#B5502F",r.fillRect(n.width/2-58,146,116,4),r.fillStyle="#EFE7DA",r.font="600 20px Cairo, sans-serif",r.fillText((e||"سَديم للأزياء").slice(0,28),n.width/2,200);const a=(i||"قطعة أتيليه سَديم").trim().split(/\s+/),o=[];let l="";r.font="700 32px Cairo, sans-serif",a.forEach(u=>{const f=l?`${l} ${u}`:u;r.measureText(f).width>380&&l?(o.push(l),l=u):l=f}),l&&o.push(l),r.fillStyle="#FFFFFF",o.slice(0,2).forEach((u,f)=>{r.fillText(u,n.width/2,310+f*48)}),t&&(r.fillStyle="#B5502F",r.fillRect(n.width/2-120,456,240,62),r.fillStyle="#FFFFFF",r.font="800 26px Cairo, sans-serif",r.fillText(t,n.width/2,496)),r.fillStyle="rgba(217, 185, 140, 0.72)",r.font="600 18px Cairo, sans-serif",r.fillText("خامات طبيعية منتقاة · إصدار محدود",n.width/2,594);const c=new aT(n);return c.colorSpace=dn,c}function pP(){var be;const i=document.querySelector("[data-boutique-portal-stage]");if(!i||i.dataset.portalBound==="1")return;i.dataset.portalBound="1";const e=is(),t=i.querySelector("[data-boutique-canvas]"),n=i.querySelector("[data-showroom-fallback]"),r=(n==null?void 0:n.querySelector("img"))??null,s=Array.from(i.querySelectorAll("[data-runway-avatar]")),a=i.querySelector("[data-runway-prev]"),o=i.querySelector("[data-runway-next]"),l=i.querySelector("[data-hero-parallax-word]"),c=i.querySelector("[data-portal-outfit-tag]"),u=i.querySelector("[data-portal-outfit-title]"),f=i.querySelector("[data-portal-outfit-pieces]"),d=i.querySelector("[data-portal-outfit-price]"),h=i.querySelector("[data-portal-outfit-link]"),_=i.querySelector("[data-portal-counter]"),x=document.querySelector("[data-sticky-color-dot]"),p=document.querySelector("[data-sticky-title]"),m=document.querySelector("[data-sticky-color-name]"),v=document.querySelector("[data-sticky-price]"),b=document.querySelector("[data-sticky-buy-link]"),S=s.map(q=>({title:q.dataset.title||"",tag:q.dataset.tag||"",pieces:q.dataset.pieces||"",price:q.dataset.price||"",colorHex:q.dataset.colorHex||"#5E6B3A",colorName:q.dataset.colorName||"",image:q.dataset.image||"",url:q.dataset.url||"#"}));if(!S.length)return;const E=S.length,w=Math.PI*2/E;let g=0;const y=q=>{const le=(q%E+E)%E;g=le;const Me=S[le];s.forEach((Ae,qe)=>{const Rt=qe===le;Ae.dataset.active=Rt?"1":"0",Ae.setAttribute("aria-pressed",Rt?"true":"false")}),c&&(c.textContent=Me.tag),u&&(u.textContent=Me.title),f&&(f.textContent=Me.pieces),d&&(d.textContent=Me.price);const ze=Ua(Me.url);h&&h.setAttribute("href",ze),_&&(_.textContent=`${String(le+1).padStart(2,"0")} / ${String(E).padStart(2,"0")}`),x&&(x.style.backgroundColor=Me.colorHex),p&&(p.textContent=Me.title),m&&(m.textContent=Me.colorName),v&&(v.textContent=Me.price),b&&b.setAttribute("href",ze),r&&n&&!n.classList.contains("hidden")&&(Me.image&&(r.src=Me.image),r.alt=Me.title)};y(0);const P=()=>{t&&(t.classList.add("hidden"),t.classList.remove("showroom-3d-viewport")),s.forEach((q,le)=>{q.addEventListener("click",()=>y(le))}),a==null||a.addEventListener("click",()=>y(g-1)),o==null||o.addEventListener("click",()=>y(g+1))};if(!t||t.dataset.canvasBound==="1"){P();return}let R,I=null;try{R=new pu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{P();return}t.dataset.canvasBound="1",n&&n.classList.add("hidden");const L=new ou,H=Math.max(t.clientWidth,1),D=Math.max(t.clientHeight,1),B=new Yn(40,H/D,.1,60);let V=H<640?7.15:6.25;B.position.set(0,.45,V),B.lookAt(0,.05,0),R.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),R.setSize(H,D),R.outputColorSpace=dn,R.toneMapping=tl,R.toneMappingExposure=1.08,R.domElement.className="w-full h-full block",R.domElement.setAttribute("aria-label","صالة عرض سَديم ثلاثية الأبعاد — اسحب للتدوير"),t.innerHTML="",t.appendChild(R.domElement),L.add(new fu(16183526,1.3));const O=new uu(16774372,1.9);O.position.set(2.5,5.5,6),L.add(O);const ee=new Is(14268812,2.8,16);ee.position.set(0,3.2,2.2),L.add(ee);const G=new Is(11882543,2.3,16);G.position.set(-4.2,1,2.5),L.add(G);const C=new Is(6187834,1.4,16);C.position.set(4.2,.5,-2),L.add(C);const K=new Fn;L.add(K);const ye=[],Ce=[],$=[],ue=q=>(ye.push(q),q),de=q=>(Ce.push(q),q),Te=ue(new Bn(3.45,3.65,.26,64)),ge=de(new Bt({color:2038553,roughness:.24,metalness:.22})),Ne=new ut(Te,ge);Ne.position.set(0,-1.55,0),K.add(Ne);const Ke=ue(new Bn(2.25,2.25,.04,48)),Re=de(new Bt({color:2761761,roughness:.16,metalness:.35})),He=new ut(Ke,Re);He.position.set(0,-1.42,0),K.add(He);const De=de(new Bt({color:14268812,roughness:.24,metalness:.72})),Ie=ue(new Pi(3.48,.045,16,96)),We=new ut(Ie,De);We.rotation.x=Math.PI*.5,We.position.y=-1.41,K.add(We);const Xe=ue(new Pi(2.3,.025,12,80)),J=de(new Bt({color:11882543,roughness:.32,metalness:.4,emissive:4134153,emissiveIntensity:.35})),Ye=new ut(Xe,J);Ye.rotation.x=Math.PI*.5,Ye.position.y=-1.41,K.add(Ye);const gt=ue(new Pi(3.4,.042,16,96)),ft=new ut(gt,De);ft.rotation.x=Math.PI*.5,ft.position.y=2.02,K.add(ft);const tt=ue(new Bn(.085,.1,3.44,16)),Mt=de(new Bt({color:3551020,roughness:.45,metalness:.2})),yt=ue(new Bn(.12,.12,.08,16));[Math.PI*.66,Math.PI*.86,-Math.PI*.86,-Math.PI*.66].forEach(q=>{const le=Math.sin(q)*3.38,Me=Math.cos(q)*3.38,ze=new ut(tt,Mt);ze.position.set(le,.3,Me),K.add(ze);const Ae=new ut(yt,De);Ae.position.set(le,1.98,Me),K.add(Ae);const qe=new ut(yt,De);qe.position.set(le,-1.39,Me),K.add(qe)});const z=55,Qe=new Float32Array(z*3);for(let q=0;q<z;q+=1){const le=q/z*Math.PI*2,Me=2.5+q%5*.38;Qe[q*3]=Math.sin(le)*Me,Qe[q*3+1]=(q%9-4)*.45,Qe[q*3+2]=Math.cos(le)*Me}const je=ue(new li);je.setAttribute("position",new Sr(Qe,3));const Ge=de(new op({color:14268812,size:.055,transparent:!0,opacity:.65})),ve=new av(je,Ge);K.add(ve);const it=ue(new cu(1.55,3.8,28,1,!0)),Ue=de(new sp({color:14268812,transparent:!0,opacity:.055,blending:Oc,depthWrite:!1,side:jn})),ke=new ut(it,Ue);ke.position.set(0,.35,0),K.add(ke);const A=new ut(it,Ue);A.position.set(0,.35,2.35),A.scale.set(.85,1,.85),K.add(A);const M=hp(ue,de,((be=S[0])==null?void 0:be.colorHex)||"#5E6B3A"),k=new Fn;k.position.set(-1.32,-.22,1.82),k.add(M.group),K.add(k);const ce=new Fn;ce.position.set(.38,.14,-.25),K.add(ce);const ne=ue(new Xa(1.42,.08,.3)),pe=de(new Bt({color:2499104,roughness:.55,metalness:.15})),me=new up,U=[],X=[],ae=2.55;let N=!1,te=!1;const Q=()=>{N||R.render(L,B)};S.forEach((q,le)=>{const Me=le*w,ze=new Fn;ze.position.set(Math.sin(Me)*ae,0,Math.cos(Me)*ae),ze.rotation.y=Me;const Ae=de(new Bt({color:16183526,roughness:.36,metalness:.04}));q.image&&me.load(q.image,at=>{if(N){at.dispose();return}at.colorSpace=dn,$.push(at),Ae.map=at,Ae.color.setHex(16777215),Ae.needsUpdate=!0,e&&Q()});const qe=pp(ue,de,{arcRadius:4.4,arcHeight:2.22,arcTheta:.37,brassMat:De,espressoMat:pe,photoMat:Ae,modelIndex:le});ze.add(qe.group),U.push(...qe.hitMeshes);const Rt=de(new Bt({color:3025190,roughness:.35,metalness:.3,emissive:11882543,emissiveIntensity:le===0?.45:.05}));X.push(Rt);const Et=new ut(ne,Rt);Et.position.set(0,-1.25,.04),ze.add(Et),ce.add(ze)});const Se=q=>{X.forEach((le,Me)=>{le.emissiveIntensity=Me===q?.55:.05})};let he=0,_e=0,fe=!1,xe=0,oe=0,ie=!1,Ee=0,re=!0;const Pe=performance.now(),rt=new pv,$e=new Ve,Lt=Array.from(i.querySelectorAll("[data-hero-fabric-swatch]")),kt=Array.from(i.querySelectorAll("[data-hero-cam-preset]"));let Tt=0,xt=.45,dt=0,It=.05,vt=0,$t=.05,cn=0;const Ft=q=>{q==="mannequin"?(Tt=-1.1,xt=.25,dt=-1.32,It=.04,cn=-2.15):q==="runway"?(Tt=0,xt=-.45,dt=0,It=.3,cn=-.45):(Tt=0,xt=.45,dt=0,It=.05,cn=0),kt.forEach(le=>{const Me=le.dataset.heroCamPreset===q;le.dataset.active=Me?"1":"0",le.setAttribute("aria-pressed",Me?"true":"false")}),e&&(B.position.x=Tt,B.position.y=xt,B.position.z=Math.max(3.3,V+cn),vt=dt,$t=It,B.lookAt(vt,$t,0),Q())},Kt=kt.map(q=>{const le=()=>{Ft(q.dataset.heroCamPreset||"gallery")};return q.addEventListener("click",le),{btn:q,handler:le}}),Qt=Lt.map(q=>{const le=()=>{const Me=q.dataset.hex||"#5E6B3A",ze=q.dataset.name||"";M.setColor(Me,e),Lt.forEach(Ae=>{const qe=Ae===q;Ae.dataset.active=qe?"1":"0",Ae.setAttribute("aria-pressed",qe?"true":"false")}),x&&(x.style.backgroundColor=Me),m&&ze&&(m.textContent=ze),e&&Q()};return q.addEventListener("click",le),{btn:q,handler:le}}),rn=q=>{var ze;const le=(q%E+E)%E,Me=-le*w;_e+=Tv(Me,_e),y(le),Se(le),(ze=S[le])!=null&&ze.colorHex&&M.setColor(S[le].colorHex,e),e&&(he=_e,ce.rotation.y=he,Q())},br=s.map((q,le)=>{const Me=()=>{ie=!0,rn(le)};return q.addEventListener("click",Me),{btn:q,handler:Me}}),Zt=()=>{ie=!0,rn(g-1)},Nt=()=>{ie=!0,rn(g+1)};a==null||a.addEventListener("click",Zt),o==null||o.addEventListener("click",Nt);const kn=q=>{var le,Me;fe=!0,ie=!0,xe=q.clientX,oe=0,(Me=(le=R.domElement).setPointerCapture)==null||Me.call(le,q.pointerId)},wr=q=>{if(!fe)return;const le=q.clientX-xe;xe=q.clientX,oe+=Math.abs(le),_e+=le*.0085,e&&(he=_e,ce.rotation.y=he,Q())},rs=q=>{var Me,ze,Ae,qe,Rt,Et;if(!fe)return;if(fe=!1,(ze=(Me=R.domElement).releasePointerCapture)==null||ze.call(Me,q.pointerId),oe<7){const at=R.domElement.getBoundingClientRect();if(at.width&&at.height){$e.x=(q.clientX-at.left)/at.width*2-1,$e.y=-((q.clientY-at.top)/at.height)*2+1,rt.setFromCamera($e,B);const Fe=(Rt=(qe=(Ae=rt.intersectObjects(U,!1)[0])==null?void 0:Ae.object)==null?void 0:qe.userData)==null?void 0:Rt.modelIndex;if(typeof Fe=="number"){if(Fe===g){const mn=Ua((Et=S[g])==null?void 0:Et.url);mn!=="#"&&(window.location.href=mn)}else rn(Fe);return}}}const le=(Math.round(-_e/w)%E+E)%E;rn(le)},Li=()=>{if(!fe)return;fe=!1;const q=(Math.round(-_e/w)%E+E)%E;rn(q)};R.domElement.addEventListener("pointerdown",kn),R.domElement.addEventListener("pointermove",wr),R.domElement.addEventListener("pointerup",rs),R.domElement.addEventListener("pointercancel",Li);const T=Xt.matchMedia();T.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const q=et.create({trigger:i,start:"top top",end:"bottom top",scrub:.55,invalidateOnRefresh:!0,onUpdate:le=>{Ee=le.progress*.9,l&&(l.style.transform=`translate3d(${(le.progress*6).toFixed(2)}%, ${(-le.progress*22).toFixed(2)}px, 0)`)}});return()=>{Ee=0,l&&(l.style.transform=""),q.kill()}});const F=()=>{if(N)return;const q=Math.max(t.clientWidth,1),le=Math.max(t.clientHeight,1);V=q<640?7.15:6.25,B.aspect=q/le,B.updateProjectionMatrix(),R.setSize(q,le),e&&(B.position.z=V,Q())};window.addEventListener("resize",F,{passive:!0});const j=new IntersectionObserver(q=>{var le;re=!!((le=q[0])!=null&&le.isIntersecting),re&&!te&&!e&&!N&&I===null&&Oe()},{threshold:.05});j.observe(i);const W=()=>{N||(N=!0,I!==null&&(cancelAnimationFrame(I),I=null),j.disconnect(),T.revert(),window.removeEventListener("resize",F),window.removeEventListener("pagehide",Y),window.removeEventListener("pageshow",we),br.forEach(({btn:q,handler:le})=>q.removeEventListener("click",le)),Qt.forEach(({btn:q,handler:le})=>q.removeEventListener("click",le)),Kt.forEach(({btn:q,handler:le})=>q.removeEventListener("click",le)),a==null||a.removeEventListener("click",Zt),o==null||o.removeEventListener("click",Nt),R.domElement.removeEventListener("pointerdown",kn),R.domElement.removeEventListener("pointermove",wr),R.domElement.removeEventListener("pointerup",rs),R.domElement.removeEventListener("pointercancel",Li),ye.forEach(q=>q.dispose()),Ce.forEach(q=>q.dispose()),$.forEach(q=>q.dispose()),R.dispose())},Y=q=>{if(q.persisted){te=!0,I!==null&&(cancelAnimationFrame(I),I=null);return}W()},we=q=>{q.persisted&&!N&&(te=!1,F(),re&&!e&&I===null&&Oe())};if(window.addEventListener("pagehide",Y),window.addEventListener("pageshow",we),e){Q();return}function Oe(){var Me;if(!re||te||N){I=null;return}const q=(performance.now()-Pe)*.001;if(!fe&&!ie){_e-=.0022;const ze=(Math.round(-_e/w)%E+E)%E;ze!==g&&(y(ze),Se(ze),(Me=S[ze])!=null&&Me.colorHex&&M.setColor(S[ze].colorHex))}he+=(_e-he)*.1,ce.rotation.y=he,M.update(q,.08),k.rotation.y=-he*.35+Math.sin(q*.8)*.18;const le=Math.max(3.3,V+cn-Ee);B.position.x+=(Tt-B.position.x)*.08,B.position.z+=(le-B.position.z)*.08,B.position.y+=(xt-B.position.y)*.08,vt+=(dt-vt)*.08,$t+=(It-$t)*.08,B.lookAt(vt,$t,0),ve.rotation.y=q*.06,R.render(L,B),I=requestAnimationFrame(Oe)}Oe()}function mP(){const i=document.querySelector("[data-curtain-stage]");if(!i||i.dataset.curtainBound==="1")return;i.dataset.curtainBound="1";const e=i.querySelector("[data-curtain-left]"),t=i.querySelector("[data-curtain-right]"),n=i.querySelector("[data-curtain-overlay]"),r=i.querySelector("[data-curtain-content]"),s=document.querySelector("[data-curtain-toggle]");if(!e||!t||!n||!r)return;const a=l=>{n.style.pointerEvents=l?"none":"auto",i.classList.toggle("is-curtain-open",l),s==null||s.setAttribute("aria-expanded",l?"true":"false")};if(is()){a(!0),n.style.opacity="0";return}Xt.timeline({scrollTrigger:{trigger:i,start:"top 78%",end:"center 38%",scrub:.75,invalidateOnRefresh:!0,onUpdate:l=>{a(l.progress>.35)}}}).fromTo(e,{xPercent:0,scaleX:1,rotateY:0},{xPercent:-102,scaleX:.42,rotateY:22,ease:"power2.inOut",duration:1},0).fromTo(t,{xPercent:0,scaleX:1,rotateY:0},{xPercent:102,scaleX:.42,rotateY:-22,ease:"power2.inOut",duration:1},0).fromTo(n,{opacity:1},{opacity:.08,ease:"power2.out",duration:.9},.15).fromTo(r,{scale:.94,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.12),s&&s.addEventListener("click",()=>{const l=!i.classList.contains("is-curtain-open");a(l),Xt.to(e,{xPercent:l?-102:0,scaleX:l?.42:1,rotateY:l?22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(t,{xPercent:l?102:0,scaleX:l?.42:1,rotateY:l?-22:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(n,{opacity:l?.08:1,duration:.35,ease:"power2.out",overwrite:"auto"}),Xt.to(r,{scale:l?1:.94,opacity:l?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"})})}function _P(){const i=document.querySelector("[data-dressing-stage]");if(!i||i.dataset.dressingBound==="1")return;i.dataset.dressingBound="1";const e=Array.from(i.querySelectorAll("[data-dressing-step]")),t=Array.from(i.querySelectorAll("[data-dressing-card]")),n=Array.from(i.querySelectorAll("[data-dressing-dot]")),r=i.querySelector("[data-dressing-progress]"),s=i.querySelector("[data-dressing-counter]");if(!e.length)return;let a=0,o=null;const l=u=>{const f=Math.max(0,Math.min(e.length-1,u));if(a=f,e.forEach((d,h)=>{const _=h===f,x=h<f;d.style.opacity=_?"1":"0",d.style.zIndex=_?"10":x?"4":"1",d.style.transform=_?"perspective(1100px) translate3d(0, 0, 0) scale(1) rotateY(0deg)":x?"perspective(1100px) translate3d(0, -16px, -48px) scale(0.94) rotateY(10deg)":"perspective(1100px) translate3d(0, 18px, 34px) scale(1.03) rotateY(-10deg)",d.setAttribute("aria-hidden",_?"false":"true")}),t.forEach((d,h)=>{d.dataset.active=h===f?"1":"0"}),n.forEach((d,h)=>{const _=h===f;d.dataset.active=_?"1":"0",d.setAttribute("aria-pressed",_?"true":"false")}),r){const d=(f+1)/e.length;r.style.transform=`scaleX(${d.toFixed(3)})`}if(s){const d=String(f+1).padStart(2,"0"),h=String(e.length).padStart(2,"0");s.textContent=`${d} / ${h}`}};l(0),n.forEach((u,f)=>{u.addEventListener("click",()=>{if(o){const d=o.start+(f+.08)/e.length*(o.end-o.start);window.scrollTo({top:d,behavior:"smooth"})}else l(f)})}),Xt.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)",()=>{const u=et.create({trigger:i,start:"top top",end:"+=210%",pin:!0,scrub:.55,anticipatePin:1,invalidateOnRefresh:!0,onUpdate:f=>{const d=Math.min(e.length-1,Math.floor(f.progress*(e.length-.02)));d!==a&&l(d)}});return o=u,()=>{o=null,u.kill()}})}function gP(){const i=document.querySelector("[data-wardrobe-stage]");if(!i||i.dataset.wardrobeBound==="1")return;i.dataset.wardrobeBound="1";const e=i.querySelector("[data-wardrobe-door-left]"),t=i.querySelector("[data-wardrobe-door-right]"),n=i.querySelector("[data-wardrobe-doors-overlay]"),r=i.querySelector("[data-wardrobe-interior]"),s=Array.from(i.querySelectorAll("[data-wardrobe-rack-item]")),a=document.querySelector("[data-wardrobe-toggle]");if(!e||!t||!n||!r)return;if(is()){i.classList.add("is-wardrobe-open"),n.style.pointerEvents="none",n.style.opacity="0",a==null||a.setAttribute("aria-expanded","true");return}const o=c=>{n.style.pointerEvents=c?"none":"auto",i.classList.toggle("is-wardrobe-open",c),a==null||a.setAttribute("aria-expanded",c?"true":"false")},l=Xt.timeline({scrollTrigger:{trigger:i,start:"top 76%",end:"center 36%",scrub:.75,invalidateOnRefresh:!0,onUpdate:c=>{o(c.progress>.35)}}});l.fromTo(e,{rotateY:0},{rotateY:-106,ease:"power2.inOut",duration:1},0).fromTo(t,{rotateY:0},{rotateY:106,ease:"power2.inOut",duration:1},0).fromTo(r,{scale:.93,opacity:.35},{scale:1,opacity:1,ease:"power2.out",duration:.85},.1),s.length>0&&l.fromTo(s,{y:28,opacity:.45},{y:0,opacity:1,stagger:.08,ease:"power2.out",duration:.7},.22),a&&a.addEventListener("click",()=>{const c=!i.classList.contains("is-wardrobe-open");o(c),Xt.to(e,{rotateY:c?-106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(t,{rotateY:c?106:0,duration:.4,ease:"power3.out",overwrite:"auto"}),Xt.to(r,{scale:c?1:.94,opacity:c?1:.4,duration:.35,ease:"power2.out",overwrite:"auto"}),s.length>0&&c&&Xt.to(s,{y:0,opacity:1,stagger:.04,duration:.35,ease:"power2.out",overwrite:"auto"})})}function xP(){if(is()||window.matchMedia("(pointer: coarse)").matches)return;document.querySelectorAll("[data-tilt-3d]").forEach(e=>{if(e.dataset.tiltBound==="1")return;e.dataset.tiltBound="1";const t=Number(e.dataset.tiltMax||7),n=e.querySelectorAll("[data-depth-z]");let r=null,s=null;e.addEventListener("pointerenter",()=>{s&&(clearTimeout(s),s=null),e.classList.remove("is-tilt-resetting")}),e.addEventListener("pointermove",a=>{r!==null&&cancelAnimationFrame(r),r=requestAnimationFrame(()=>{e.classList.remove("is-tilt-resetting");const o=e.getBoundingClientRect();if(!o.width||!o.height)return;const l=(a.clientX-o.left)/o.width,c=(a.clientY-o.top)/o.height,u=(l-.5)*(t*2),f=(.5-c)*(t*2);e.style.transform=`perspective(1100px) rotateX(${f.toFixed(2)}deg) rotateY(${u.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,e.style.setProperty("--glare-x",`${(l*100).toFixed(1)}%`),e.style.setProperty("--glare-y",`${(c*100).toFixed(1)}%`),e.style.setProperty("--glare-opacity","1"),n.forEach(d=>{const h=Number(d.dataset.depthZ||24),_=(l-.5)*(h*.25),x=(c-.5)*(h*.25);d.style.transform=`translate3d(${_.toFixed(1)}px, ${x.toFixed(1)}px, ${h}px)`})})}),e.addEventListener("pointerleave",()=>{r!==null&&cancelAnimationFrame(r),e.classList.add("is-tilt-resetting"),e.style.transform="perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",e.style.setProperty("--glare-opacity","0"),n.forEach(a=>{const o=Number(a.dataset.depthZ||24);a.style.transform=`translate3d(0px, 0px, ${o}px)`}),s=setTimeout(()=>{e.classList.remove("is-tilt-resetting")},300)})})}function vP(){var me;const i=document.querySelector("[data-product-3d-viewer]");if(!i||i.dataset.viewerBound==="1")return;i.dataset.viewerBound="1";const e=Array.from(i.querySelectorAll("[data-product-3d-mode]")),t=i.querySelector("[data-product-3d-toggle]"),n=i.querySelector("[data-product-2d-stage]"),r=i.querySelector("[data-product-3d-stage]"),s=i.querySelector("[data-product-3d-canvas]"),a=i.querySelector('[data-product-3d-zoom="in"]'),o=i.querySelector('[data-product-3d-zoom="out"]'),l=i.querySelector("[data-product-3d-spin]"),c=i.querySelector("[data-product-3d-light]"),u=c==null?void 0:c.querySelector("[data-product-3d-light-label]");if(!n||!r||!s)return;const f=is(),d=((me=i.querySelector("[data-product-2d-stage] img"))==null?void 0:me.getAttribute("src"))||"";let h=Ua(d||i.dataset.initialImage||"");h==="#"&&(h="");let _=i.dataset.initialColor||"#5E6B3A",x=0,p="2d",m=!1,v=!1,b=!0,S=!f,E="warm",w=null,g=null,y=null,P=null,R=null,I=null,L=null,H=null,D=null,B=null,V=null,O=null,ee=null,G=null,C=.25,K=.25,ye=0,Ce=0,$=4.85,ue=4.85,de=!1,Te=0,ge=0,Ne=null,Ke=null;const Re=performance.now(),He=[],De=[],Ie=U=>(He.push(U),U),We=U=>(De.push(U),U),Xe=()=>{g&&y&&P&&!m&&g.render(y,P)},J=U=>{E=U,V&&O&&ee&&G&&(U==="evening"?(V.color.setHex(15722458),V.intensity=.68,O.intensity=1.35,ee.intensity=3.6,G.intensity=2.9):(V.color.setHex(16183526),V.intensity=1.38,O.intensity=1.9,ee.intensity=2.4,G.intensity=1.6)),c&&(c.dataset.active=U==="evening"?"1":"0",c.setAttribute("aria-pressed",U==="evening"?"true":"false")),u&&(u.textContent=U==="evening"?"إضاءة سهرة":"إضاءة نهارية"),f&&p!=="2d"&&Xe()},Ye=U=>{if(!U||m||!Ne||!H)return;const X=++x;Ne.load(U,ae=>{if(m||!H||X!==x){ae.dispose();return}D&&D.dispose(),ae.colorSpace=dn,D=ae,H.map=ae,H.color.setHex(16777215),H.needsUpdate=!0,(f||p==="2d")&&Xe()})},gt=()=>{if(!g||!P||m||p==="2d")return;const U=Math.max(s.clientWidth,1),X=Math.max(s.clientHeight,1);P.aspect=U/X,P.updateProjectionMatrix(),g.setSize(U,X),f&&Xe()},ft=U=>{var X,ae;de=!0,Te=U.clientX,ge=U.clientY,(ae=g==null?void 0:(X=g.domElement).setPointerCapture)==null||ae.call(X,U.pointerId)},tt=U=>{if(!de)return;const X=U.clientX-Te,ae=U.clientY-ge;Te=U.clientX,ge=U.clientY,C+=X*.011,ye=Math.max(-.34,Math.min(.34,ye+ae*.005)),f&&(K=C,Ce=ye,R&&(R.rotation.y=K,R.rotation.x=Ce),I&&(I.rotation.y=K,I.rotation.x=Ce*.6),Xe())},Mt=U=>{var X,ae;de&&(de=!1,(ae=g==null?void 0:(X=g.domElement).releasePointerCapture)==null||ae.call(X,U.pointerId))};function yt(){if(!b||v||m||p==="2d"||f){w=null;return}const U=(performance.now()-Re)*.001;!de&&S&&(C+=p==="mannequin"?.0042:.0032),K+=(C-K)*.12,Ce+=(ye-Ce)*.12,ue+=($-ue)*.12,P&&(P.position.z=ue),R&&R.visible&&(R.rotation.y=K,R.rotation.x=Ce),I&&I.visible&&(I.rotation.y=K,I.rotation.x=Ce*.6,L==null||L.update(U,.1)),Xe(),w=requestAnimationFrame(yt)}const z=()=>{if(g)return!0;try{g=new pu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return!1}const U=Math.max(s.clientWidth,1),X=Math.max(s.clientHeight,1);y=new ou,P=new Yn(38,U/X,.1,40),P.position.set(0,.1,ue),g.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),g.setSize(U,X),g.outputColorSpace=dn,g.toneMapping=tl,g.toneMappingExposure=1.08,g.domElement.className="w-full h-full block",s.innerHTML="",s.appendChild(g.domElement),V=new fu(16183526,1.38),y.add(V),O=new uu(16774372,1.9),O.position.set(3,4.5,5),y.add(O),ee=new Is(14268812,2.4,14),ee.position.set(3.5,2,-2.5),y.add(ee),G=new Is(11882543,1.6,14),G.position.set(-3.5,-1.5,2.5),y.add(G);const ae=We(new Bt({color:14268812,roughness:.25,metalness:.68})),N=We(new Bt({color:2499104,roughness:.45,metalness:.2})),te=new ut(Ie(new Bn(1.65,1.8,.16,48)),N);te.position.set(0,-1.62,0),y.add(te);const Q=new ut(Ie(new Pi(1.68,.03,12,72)),ae);Q.rotation.x=Math.PI*.5,Q.position.set(0,-1.53,0),y.add(Q);const Se=new ut(Ie(new cu(1.5,3.6,28,1,!0)),We(new sp({color:14268812,transparent:!0,opacity:.05,blending:Oc,depthWrite:!1,side:jn})));Se.position.set(0,.22,0),y.add(Se),R=new Fn,R.position.set(0,.08,0),R.rotation.y=K,y.add(R),H=We(new Bt({color:16183526,roughness:.36,metalness:.04}));const he=pp(Ie,We,{arcRadius:4.5,arcHeight:2.58,arcTheta:.43,brassMat:ae,espressoMat:N,photoMat:H,modelIndex:0});if(R.add(he.group),B=hP(i.dataset.productTitle||"",i.dataset.productBrand||"",i.dataset.productPrice||""),B){const fe=We(new Bt({map:B,roughness:.35,metalness:.14})),xe=new ut(Ie(new rl(1.78,2.38)),fe);xe.rotation.y=Math.PI,xe.position.z=-.095,R.add(xe)}I=new Fn,I.position.set(0,-.02,0),I.visible=!1,y.add(I),L=hp(Ie,We,_),L.group.scale.set(1.36,1.36,1.36),I.add(L.group);const _e=new ut(Ie(new Pi(1.05,.015,10,64)),ae);return _e.rotation.set(Math.PI*.42,.25,0),_e.position.y=.05,I.add(_e),Ne=new up,Ye(h),J(E),g.domElement.addEventListener("pointerdown",ft),g.domElement.addEventListener("pointermove",tt),g.domElement.addEventListener("pointerup",Mt),g.domElement.addEventListener("pointercancel",Mt),window.addEventListener("resize",gt,{passive:!0}),Ke=new IntersectionObserver(fe=>{var xe;b=!!((xe=fe[0])!=null&&xe.isIntersecting),b&&p!=="2d"&&!v&&!f&&w===null&&yt()},{threshold:.05}),Ke.observe(r),!0},Qe=t==null?void 0:t.querySelector("[data-product-3d-label]"),je=U=>{const X=U==="slab"||U==="mannequin"?U:"2d";if(X!=="2d"){if(n.classList.add("hidden"),r.classList.remove("hidden"),!z()){r.classList.add("hidden"),n.classList.remove("hidden"),p="2d";return}p=X,R&&(R.visible=X==="slab"),I&&(I.visible=X==="mannequin"),requestAnimationFrame(()=>{gt(),f?Xe():w===null&&yt()})}else p="2d",w!==null&&(cancelAnimationFrame(w),w=null),r.classList.add("hidden"),n.classList.remove("hidden");e.forEach(ae=>{const te=(ae.getAttribute("data-product-3d-mode")||"")===p;ae.dataset.active=te?"1":"0",ae.setAttribute("aria-pressed",te?"true":"false")}),t&&e.length<=1&&(t.dataset.active=p!=="2d"?"1":"0",t.setAttribute("aria-pressed",p!=="2d"?"true":"false"),Qe&&(Qe.textContent=p!=="2d"?"العودة لعرض الصور":"معاينة 3D تفاعلية (360°)"))},Ge=e.map(U=>{const X=()=>{const ae=U.getAttribute("data-product-3d-mode")||"2d";je(ae)};return U.addEventListener("click",X),{btn:U,handler:X}}),ve=()=>{e.length>1||je(p==="2d"?"slab":"2d")};t&&e.length<=1&&t.addEventListener("click",ve);const it=()=>{$=Math.max(3.15,$-.55),f&&P&&(ue=$,P.position.z=ue,Xe())},Ue=()=>{$=Math.min(6.3,$+.55),f&&P&&(ue=$,P.position.z=ue,Xe())},ke=()=>{S=!S,l&&(l.dataset.active=S?"1":"0",l.setAttribute("aria-pressed",S?"true":"false"))};l&&(l.dataset.active=S?"1":"0",l.setAttribute("aria-pressed",S?"true":"false"));const A=()=>{J(E==="warm"?"evening":"warm")};a==null||a.addEventListener("click",it),o==null||o.addEventListener("click",Ue),l==null||l.addEventListener("click",ke),c==null||c.addEventListener("click",A);const M=U=>{var ae;const X=Ua(((ae=U.detail)==null?void 0:ae.url)||"");X==="#"||X===h||(h=X,g&&Ye(h))},k=U=>{var ae;const X=(ae=U.detail)==null?void 0:ae.hex;typeof X=="string"&&X.trim()&&(_=X.trim(),L==null||L.setColor(_,f),f&&p==="mannequin"&&Xe())},ce=()=>{m||(m=!0,w!==null&&(cancelAnimationFrame(w),w=null),Ke==null||Ke.disconnect(),Ge.forEach(({btn:U,handler:X})=>U.removeEventListener("click",X)),t&&e.length<=1&&t.removeEventListener("click",ve),a==null||a.removeEventListener("click",it),o==null||o.removeEventListener("click",Ue),l==null||l.removeEventListener("click",ke),c==null||c.removeEventListener("click",A),window.removeEventListener("sadeem:product-image-change",M),window.removeEventListener("sadeem:product-color-change",k),window.removeEventListener("resize",gt),window.removeEventListener("pagehide",ne),window.removeEventListener("pageshow",pe),g&&(g.domElement.removeEventListener("pointerdown",ft),g.domElement.removeEventListener("pointermove",tt),g.domElement.removeEventListener("pointerup",Mt),g.domElement.removeEventListener("pointercancel",Mt),He.forEach(U=>U.dispose()),De.forEach(U=>U.dispose()),D==null||D.dispose(),B==null||B.dispose(),g.dispose()))},ne=U=>{if(U.persisted){v=!0,w!==null&&(cancelAnimationFrame(w),w=null);return}ce()},pe=U=>{U.persisted&&!m&&(v=!1,gt(),p!=="2d"&&b&&!f&&w===null&&yt())};window.addEventListener("sadeem:product-image-change",M),window.addEventListener("sadeem:product-color-change",k),window.addEventListener("pagehide",ne),window.addEventListener("pageshow",pe),window.location.hash==="#stage-3d"&&je("slab")}function SP(){const i=document.querySelector("[data-atelier-banner-3d]");if(!i||i.dataset.bannerBound==="1"||is()||getComputedStyle(i).display==="none")return;let e,t=null;try{e=new pu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return}i.dataset.bannerBound="1";const n=window.matchMedia("(pointer: coarse)").matches,r=new ou,s=Math.max(i.clientWidth,1),a=Math.max(i.clientHeight,1),o=new Yn(40,s/a,.1,60);o.position.set(0,0,5.8),e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(s,a),e.domElement.className="w-full h-full block pointer-events-none",e.domElement.setAttribute("aria-hidden","true"),i.innerHTML="",i.appendChild(e.domElement),r.add(new fu(16183526,1.25));const l=new uu(14268812,1.8);l.position.set(-2,4,4),r.add(l);const c=new Fn;c.position.set(-1.55,0,0),r.add(c);const u=new Pi(1.45,.028,14,80),f=new Bt({color:14268812,roughness:.28,metalness:.55,transparent:!0,opacity:.72}),d=new ut(u,f);d.rotation.set(Math.PI*.25,Math.PI*.18,0),c.add(d);const h=new Pi(1.1,.018,12,68),_=new Bt({color:11882543,roughness:.35,metalness:.3,transparent:!0,opacity:.65}),x=new ut(h,_);x.rotation.set(-Math.PI*.3,-Math.PI*.2,0),c.add(x);const p=32,m=new Float32Array(p*3);for(let C=0;C<p;C+=1){const K=C/p*Math.PI*2,ye=1.25+C%4*.45;m[C*3]=Math.cos(K)*ye,m[C*3+1]=(C%7-3)*.35,m[C*3+2]=Math.sin(K)*.6}const v=new li;v.setAttribute("position",new Sr(m,3));const b=new op({color:14268812,size:.048,transparent:!0,opacity:.6}),S=new av(v,b);c.add(S);let E=0,w=0,g=0,y=0,P=!0,R=!1,I=!1;const L=performance.now(),H=C=>{!P||n||R||(E=(C.clientX/window.innerWidth-.5)*2,w=(C.clientY/window.innerHeight-.5)*2)};window.addEventListener("pointermove",H,{passive:!0});const D=()=>{if(I||getComputedStyle(i).display==="none")return;const C=Math.max(i.clientWidth,1),K=Math.max(i.clientHeight,1);o.aspect=C/K,o.updateProjectionMatrix(),e.setSize(C,K)};window.addEventListener("resize",D,{passive:!0});const B=new IntersectionObserver(C=>{var K;P=!!((K=C[0])!=null&&K.isIntersecting),P&&!R&&!I&&t===null&&G()},{threshold:.05});B.observe(i);const V=()=>{I||(I=!0,t!==null&&(cancelAnimationFrame(t),t=null),B.disconnect(),window.removeEventListener("pointermove",H),window.removeEventListener("resize",D),window.removeEventListener("pagehide",O),window.removeEventListener("pageshow",ee),u.dispose(),f.dispose(),h.dispose(),_.dispose(),v.dispose(),b.dispose(),e.dispose())},O=C=>{if(C.persisted){R=!0,t!==null&&(cancelAnimationFrame(t),t=null);return}V()},ee=C=>{C.persisted&&!I&&(R=!1,D(),P&&t===null&&G())};window.addEventListener("pagehide",O),window.addEventListener("pageshow",ee);function G(){if(!P||R||I){t=null;return}const C=(performance.now()-L)*.001;g+=(E-g)*.05,y+=(w-y)*.05,d.rotation.z=C*.14+g*.25,x.rotation.z=-C*.18-y*.2,c.rotation.y=g*.18,c.rotation.x=-y*.12,S.rotation.y=C*.08,e.render(r,o),t=requestAnimationFrame(G)}G()}function MP(){if(is()||window.matchMedia("(pointer: coarse)").matches)return;const i=document.querySelector("[data-runway-coverflow]");if(!i||i.dataset.coverflowBound==="1")return;i.dataset.coverflowBound="1";const e=Array.from(i.querySelectorAll("[data-coverflow-item]"));if(!e.length)return;let t=null;const n=()=>{t=null;const s=i.getBoundingClientRect();if(!s.width)return;const a=s.left+s.width*.5,o=Math.max(s.width*.54,1);e.forEach(l=>{const c=l.getBoundingClientRect(),f=(c.left+c.width*.5-a)/o,d=Math.max(-1,Math.min(1,f)),h=Math.abs(d),_=-d*12,x=(1-h)*22-10,p=1-h*.055;l.style.transform=`perspective(1200px) rotateY(${_.toFixed(2)}deg) translateZ(${x.toFixed(1)}px) scale(${p.toFixed(3)})`})},r=()=>{t===null&&(t=requestAnimationFrame(n))};i.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r,{passive:!0}),window.addEventListener("pagehide",s=>{s.persisted||(i.removeEventListener("scroll",r),window.removeEventListener("resize",r),t!==null&&cancelAnimationFrame(t))},{once:!0}),n()}function yP(){const i=document.querySelector("[data-shop-3d-stage]");if(!i||i.dataset.shopRunwayBound==="1")return;i.dataset.shopRunwayBound="1";const e=i.querySelector("[data-shop-3d-canvas]"),t=i.querySelector("[data-shop-3d-fallback]"),n=Array.from(i.querySelectorAll("[data-shop-3d-item]")),r=i.querySelector("[data-shop-3d-prev]"),s=i.querySelector("[data-shop-3d-next]"),a=i.querySelector("[data-shop-3d-title]"),o=i.querySelector("[data-shop-3d-price]"),l=i.querySelector("[data-shop-3d-link]"),c=i.querySelector("[data-shop-3d-counter]"),u=n.map(A=>({title:A.dataset.title||"",price:A.dataset.price||"",image:A.dataset.image||"",url:A.dataset.url||"#"}));if(!e||!u.length)return;const f=is(),d=u.length,h=Math.PI*2/d;let _=0;const x=A=>{const M=(A%d+d)%d;_=M;const k=u[M];n.forEach((ne,pe)=>{const me=pe===M;ne.dataset.active=me?"1":"0",ne.setAttribute("aria-pressed",me?"true":"false")}),a&&(a.textContent=k.title),o&&(o.textContent=k.price),l&&l.setAttribute("href",Ua(k.url)),c&&(c.textContent=`${String(M+1).padStart(2,"0")} / ${String(d).padStart(2,"0")}`);const ce=t==null?void 0:t.querySelector("img");ce&&t&&!t.classList.contains("hidden")&&(k.image&&(ce.src=k.image),ce.alt=k.title)};x(0);let p;try{p=new pu({alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{n.forEach((A,M)=>A.addEventListener("click",()=>x(M))),r==null||r.addEventListener("click",()=>x(_-1)),s==null||s.addEventListener("click",()=>x(_+1));return}t&&t.classList.add("hidden");const m=new ou,v=Math.max(e.clientWidth,1),b=Math.max(e.clientHeight,1),S=new Yn(39,v/b,.1,45);let E=v<540?6.8:5.75;S.position.set(0,.42,E),S.lookAt(0,.04,0),p.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),p.setSize(v,b),p.outputColorSpace=dn,p.toneMapping=tl,p.toneMappingExposure=1.08,p.domElement.className="w-full h-full block",e.innerHTML="",e.appendChild(p.domElement),m.add(new fu(16183526,1.32));const w=new uu(16774372,1.85);w.position.set(2.5,5,5.5),m.add(w);const g=new Is(11882543,2.2,14);g.position.set(-3.8,1.2,2.2),m.add(g);const y=new Is(14268812,2.2,14);y.position.set(3.8,1.8,-1.5),m.add(y);const P=[],R=[],I=[],L=A=>(P.push(A),A),H=A=>(R.push(A),A),D=H(new Bt({color:14268812,roughness:.24,metalness:.72})),B=H(new Bt({color:2499104,roughness:.5,metalness:.18})),V=new ut(L(new Bn(3,3.2,.22,56)),H(new Bt({color:1841174,roughness:.26,metalness:.24})));V.position.y=-1.45,m.add(V);const O=new ut(L(new Pi(3.04,.036,14,84)),D);O.rotation.x=Math.PI*.5,O.position.y=-1.33,m.add(O);const ee=hp(L,H,"#B5502F"),G=new Fn;G.position.set(-1.18,-.24,1.48),G.add(ee.group),m.add(G);const C=new Fn;C.position.set(.32,.1,-.22),m.add(C);const K=new up,ye=[];let Ce=!1,$=!1,ue=!0,de=null;const Te=performance.now(),ge=()=>{Ce||p.render(m,S)},Ne=2.18;u.forEach((A,M)=>{const k=M*h,ce=new Fn;ce.position.set(Math.sin(k)*Ne,0,Math.cos(k)*Ne),ce.rotation.y=k;const ne=H(new Bt({color:16183526,roughness:.35,metalness:.04}));A.image&&K.load(A.image,me=>{if(Ce){me.dispose();return}me.colorSpace=dn,I.push(me),ne.map=me,ne.color.setHex(16777215),ne.needsUpdate=!0,f&&ge()});const pe=pp(L,H,{arcRadius:4.1,arcHeight:1.98,arcTheta:.35,brassMat:D,espressoMat:B,photoMat:ne,modelIndex:M});ce.add(pe.group),ye.push(...pe.hitMeshes),C.add(ce)});let Ke=0,Re=0,He=!1,De=0,Ie=0,We=!1;const Xe=["#B5502F","#5E6B3A","#D9B98C","#262220","#C45B38"],J=new pv,Ye=new Ve,gt=A=>{const M=(A%d+d)%d,k=-M*h;Ke+=Tv(k,Ke),x(M),ee.setColor(Xe[M%Xe.length],f),f&&(Re=Ke,C.rotation.y=Re,ge())},ft=n.map((A,M)=>{const k=()=>{We=!0,gt(M)};return A.addEventListener("click",k),{btn:A,handler:k}}),tt=()=>{We=!0,gt(_-1)},Mt=()=>{We=!0,gt(_+1)};r==null||r.addEventListener("click",tt),s==null||s.addEventListener("click",Mt);const yt=A=>{var M,k;He=!0,We=!0,De=A.clientX,Ie=0,(k=(M=p.domElement).setPointerCapture)==null||k.call(M,A.pointerId)},z=A=>{if(!He)return;const M=A.clientX-De;De=A.clientX,Ie+=Math.abs(M),Ke+=M*.009,f&&(Re=Ke,C.rotation.y=Re,ge())},Qe=A=>{var M,k,ce,ne,pe,me;if(He){if(He=!1,(k=(M=p.domElement).releasePointerCapture)==null||k.call(M,A.pointerId),Ie<7){const U=p.domElement.getBoundingClientRect();if(U.width&&U.height){Ye.x=(A.clientX-U.left)/U.width*2-1,Ye.y=-((A.clientY-U.top)/U.height)*2+1,J.setFromCamera(Ye,S);const ae=(pe=(ne=(ce=J.intersectObjects(ye,!1)[0])==null?void 0:ce.object)==null?void 0:ne.userData)==null?void 0:pe.modelIndex;if(typeof ae=="number"){if(ae===_){const N=Ua((me=u[_])==null?void 0:me.url);N!=="#"&&(window.location.href=N)}else gt(ae);return}}}gt(Math.round(-Ke/h))}};p.domElement.addEventListener("pointerdown",yt),p.domElement.addEventListener("pointermove",z),p.domElement.addEventListener("pointerup",Qe),p.domElement.addEventListener("pointercancel",Qe);const je=()=>{if(Ce)return;const A=Math.max(e.clientWidth,1),M=Math.max(e.clientHeight,1);E=A<540?6.8:5.75,S.aspect=A/M,S.updateProjectionMatrix(),S.position.z=E,p.setSize(A,M),f&&ge()};window.addEventListener("resize",je,{passive:!0});const Ge=new IntersectionObserver(A=>{var M;ue=!!((M=A[0])!=null&&M.isIntersecting),ue&&!$&&!f&&!Ce&&de===null&&ke()},{threshold:.05});Ge.observe(i);const ve=()=>{Ce||(Ce=!0,de!==null&&(cancelAnimationFrame(de),de=null),Ge.disconnect(),ft.forEach(({btn:A,handler:M})=>A.removeEventListener("click",M)),r==null||r.removeEventListener("click",tt),s==null||s.removeEventListener("click",Mt),p.domElement.removeEventListener("pointerdown",yt),p.domElement.removeEventListener("pointermove",z),p.domElement.removeEventListener("pointerup",Qe),p.domElement.removeEventListener("pointercancel",Qe),window.removeEventListener("resize",je),window.removeEventListener("pagehide",it),window.removeEventListener("pageshow",Ue),P.forEach(A=>A.dispose()),R.forEach(A=>A.dispose()),I.forEach(A=>A.dispose()),p.dispose())},it=A=>{if(A.persisted){$=!0,de!==null&&(cancelAnimationFrame(de),de=null);return}ve()},Ue=A=>{A.persisted&&!Ce&&($=!1,je(),ue&&!f&&de===null&&ke())};if(window.addEventListener("pagehide",it),window.addEventListener("pageshow",Ue),f){ge();return}function ke(){if(!ue||$||Ce){de=null;return}const A=(performance.now()-Te)*.001;if(!He&&!We){Ke-=.0024;const M=(Math.round(-Ke/h)%d+d)%d;M!==_&&(x(M),ee.setColor(Xe[M%Xe.length]))}Re+=(Ke-Re)*.1,C.rotation.y=Re,ee.update(A,.08),G.rotation.y=-Re*.4+Math.sin(A*.9)*.2,p.render(m,S),de=requestAnimationFrame(ke)}ke()}function EP(){pP(),vP(),yP(),SP(),xP(),MP(),_P(),gP(),mP(),et.sort(),et.refresh()}window.Alpine=Mh;window.gsap=Xt;Kb(Mh);Mh.start();function I_(){if(EP(),Zb(),window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const e=document.querySelectorAll('[data-animate="stagger"]');e.length>0&&Xt.from(e,{opacity:0,y:16,duration:.32,stagger:.05,ease:"power2.out",clearProps:"transform,opacity"});const t=document.querySelectorAll('[data-animate="fade-up"]');t.length>0&&Xt.from(t,{opacity:0,y:14,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})}document.readyState!=="loading"?I_():document.addEventListener("DOMContentLoaded",I_,{once:!0});
