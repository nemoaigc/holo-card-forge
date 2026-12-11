import{a as Qt}from"./chunk-XFOYYSYP.js";import{a as X,b as K,c as Ge,d as it,e as To,f as So,g as Zt}from"./chunk-XRCRXIQD.js";import{a as oe}from"./chunk-F3Q4DUOW.js";import{a as Rr,b as Ir}from"./chunk-Q2WBALNZ.js";import{k as Tt}from"./chunk-JHHEGWGO.js";import{b as te,c as Re,f as ee,h as Ao,l as Gr,n as re}from"./chunk-I2ZM75GX.js";import{j as ze,l as Pr,p as Pe,q as Er,r as Ee,w as ot}from"./chunk-XXB7WEYN.js";import{a as vt,b as k}from"./chunk-TRB2O2F4.js";import{j as Bo}from"./chunk-7PQMMIO2.js";import{a as Le}from"./chunk-YWNNKYEG.js";import{o as Lr}from"./chunk-3TSDBUWL.js";import{A as zr,C as ct,E as G,G as R,L as wt,Q as Z,R as J,T as rt,V as I,W as Pt,X as Jt,a as S,b as j,c as Xt,d as Ft,e as qt,f as H,g as zt,h as Kt,i as Yt,j as Mr,m as Dr,n as L,o as bt,q as et,r as Fr,w as Fe,y as Q}from"./chunk-E7WXTQDG.js";var Ie;function Et(r){return Ie!==void 0||(Ie=(()=>{let t={stencil:!0,failIfMajorPerformanceCaveat:r??Re.defaultOptions.failIfMajorPerformanceCaveat};try{if(!R.get().getWebGLRenderingContext())return!1;let o=R.get().createCanvas().getContext("webgl",t),s=!!o?.getContextAttributes()?.stencil;if(o){let i=o.getExtension("WEBGL_lose_context");i&&i.loseContext()}return o=null,s}catch{return!1}})()),Ie}var Ue;async function Gt(r={}){return Ue!==void 0||(Ue=await(async()=>{let t=R.get().getNavigator().gpu;if(!t)return!1;try{return await(await t.requestAdapter(r)).requestDevice(),!0}catch{return!1}})()),Ue}var Co=["webgl","webgpu","canvas"];async function Mo(r){let t=[];r.preference?Array.isArray(r.preference)?t=r.preference.slice():(t.push(r.preference),Co.forEach(i=>{i!==r.preference&&t.push(i)})):t=Co.slice();let e,o={};for(let i=0;i<t.length;i++){let n=t[i];if(n==="webgpu"&&await Gt()){let{WebGPURenderer:a}=await import("./WebGPURenderer-6AGIN3X7.js");e=a,o={...r,...r.webgpu};break}else if(n==="webgl"&&Et(r.failIfMajorPerformanceCaveat??Re.defaultOptions.failIfMajorPerformanceCaveat)){let{WebGLRenderer:a}=await import("./WebGLRenderer-AID64R3K.js");e=a,o={...r,...r.webgl};break}else if(n==="canvas"){let{CanvasRenderer:a}=await import("./CanvasRenderer-2TFAN3L7.js");e=a,o={...r,...r.canvasOptions};break}}if(delete o.webgpu,delete o.webgl,delete o.canvasOptions,!e)throw new Error("No available renderer for the current environment");let s=new e;return await s.init(o),s}var se=class{static init(t){Object.defineProperty(this,"resizeTo",{configurable:!0,set(e){globalThis.removeEventListener("resize",this.queueResize),this._resizeTo=e,e&&(globalThis.addEventListener("resize",this.queueResize),this.resize())},get(){return this._resizeTo}}),this.queueResize=()=>{this._resizeTo&&(this._cancelResize(),this._resizeId=requestAnimationFrame(()=>this.resize()))},this._cancelResize=()=>{this._resizeId&&(cancelAnimationFrame(this._resizeId),this._resizeId=null)},this.resize=()=>{if(!this._resizeTo)return;this._cancelResize();let e,o;if(this._resizeTo===globalThis.window)e=globalThis.innerWidth,o=globalThis.innerHeight;else{let{clientWidth:s,clientHeight:i}=this._resizeTo;e=s,o=i}this.renderer.resize(e,o),this.render()},this._resizeId=null,this._resizeTo=null,this.resizeTo=t.resizeTo||null}static destroy(){globalThis.removeEventListener("resize",this.queueResize),this._cancelResize(),this._cancelResize=null,this.queueResize=null,this.resizeTo=null,this.resize=null}};se.extension=S.Application;var ie=class{static init(t){t=Object.assign({autoStart:!0,sharedTicker:!1},t),Object.defineProperty(this,"ticker",{configurable:!0,set(e){this._ticker&&this._ticker.remove(this.render,this),this._ticker=e,e&&e.add(this.render,this,Er.LOW)},get(){return this._ticker}}),this.stop=()=>{this._ticker.stop()},this.start=()=>{this._ticker.start()},this._ticker=null,this.ticker=t.sharedTicker?Ee.shared:new Ee,t.autoStart&&this.start()}static destroy(){if(this._ticker){let t=this._ticker;this.ticker=null,t.destroy()}}};ie.extension=S.Application;j.add(se);j.add(ie);var Do=class Ur{constructor(...t){this.stage=new Pe,t[0]!==void 0&&Dr(Mr,"Application constructor options are deprecated, please use Application.init() instead.")}async init(t){t={...t},this.stage||(this.stage=new Pe),this.renderer=await Mo(t),Ur._plugins.forEach(e=>{e.init.call(this,t)})}render(){this.renderer.render({container:this.stage})}get canvas(){return this.renderer.canvas}get view(){return Dr(Mr,"Application.view is deprecated, please use Application.canvas instead."),this.renderer.canvas}get screen(){return this.renderer.screen}get domContainerRoot(){return this.renderer.renderPipes.dom?._domElement}destroy(t=!1,e=!1){let o=Ur._plugins.slice(0);o.reverse(),o.forEach(s=>{s.destroy.call(this)}),this.stage.destroy(e),this.stage=null,this.renderer.destroy(t),this.renderer=null}};Do._plugins=[];var Fo=Do;j.handleByList(S.Application,Fo._plugins);j.add(Ao);var ke={test(r){return typeof r=="string"&&r.startsWith("info face=")},parse(r){let t=r.match(/^[a-z]+\s+.+$/gm),e={info:[],common:[],page:[],char:[],chars:[],kerning:[],kernings:[],distanceField:[]};for(let h in t){let m=t[h].match(/^[a-z]+/gm)[0],f=t[h].match(/[a-zA-Z]+=([^\s"']+|"([^"]*)")/gm),p={};for(let d in f){let g=f[d].split("="),x=g[0],y=g[1].replace(/"/gm,""),_=parseFloat(y),b=isNaN(_)?y:_;p[x]=b}e[m].push(p)}let o={chars:{},pages:[],lineHeight:0,fontSize:0,fontFamily:"",distanceField:null,baseLineOffset:0},[s]=e.info,[i]=e.common,[n]=e.distanceField??[];n&&(o.distanceField={range:parseInt(n.distanceRange,10),type:n.fieldType}),o.fontSize=parseInt(s.size,10),o.fontFamily=s.face,o.lineHeight=parseInt(i.lineHeight,10);let a=e.page;for(let h=0;h<a.length;h++)o.pages.push({id:parseInt(a[h].id,10)||0,file:a[h].file});let c={};o.baseLineOffset=i.base===void 0?0:o.lineHeight-parseInt(i.base,10);let l=e.char;for(let h=0;h<l.length;h++){let m=l[h],f=parseInt(m.id,10),p=m.letter??m.char??String.fromCharCode(f);p==="space"&&(p=" "),c[f]=p,o.chars[p]={id:f,page:parseInt(m.page,10)||0,x:parseInt(m.x,10),y:parseInt(m.y,10),width:parseInt(m.width,10),height:parseInt(m.height,10),xOffset:parseInt(m.xoffset,10),yOffset:parseInt(m.yoffset,10),xAdvance:parseInt(m.xadvance,10),kerning:{}}}let u=e.kerning||[];for(let h=0;h<u.length;h++){let m=parseInt(u[h].first,10),f=parseInt(u[h].second,10),p=parseInt(u[h].amount,10);o.chars[c[f]]&&(o.chars[c[f]].kerning[c[m]]=p)}return o}};var kr={test(r){let t=r;return typeof t!="string"&&"getElementsByTagName"in t&&t.getElementsByTagName("page").length&&t.getElementsByTagName("info")[0].getAttribute("face")!==null},parse(r){let t={chars:{},pages:[],lineHeight:0,fontSize:0,fontFamily:"",distanceField:null,baseLineOffset:0},e=r.getElementsByTagName("info")[0],o=r.getElementsByTagName("common")[0],s=r.getElementsByTagName("distanceField")[0];s&&(t.distanceField={type:s.getAttribute("fieldType"),range:parseInt(s.getAttribute("distanceRange"),10)});let i=r.getElementsByTagName("page"),n=r.getElementsByTagName("char"),a=r.getElementsByTagName("kerning");t.fontSize=parseInt(e.getAttribute("size"),10),t.fontFamily=e.getAttribute("face"),t.lineHeight=parseInt(o.getAttribute("lineHeight"),10);for(let u=0;u<i.length;u++)t.pages.push({id:parseInt(i[u].getAttribute("id"),10)||0,file:i[u].getAttribute("file")});let c={},l=o.getAttribute("base");t.baseLineOffset=l===null?0:t.lineHeight-parseInt(l,10);for(let u=0;u<n.length;u++){let h=n[u],m=parseInt(h.getAttribute("id"),10),f=h.getAttribute("letter")??h.getAttribute("char")??String.fromCharCode(m);f==="space"&&(f=" "),c[m]=f,t.chars[f]={id:m,page:parseInt(h.getAttribute("page"),10)||0,x:parseInt(h.getAttribute("x"),10),y:parseInt(h.getAttribute("y"),10),width:parseInt(h.getAttribute("width"),10),height:parseInt(h.getAttribute("height"),10),xOffset:parseInt(h.getAttribute("xoffset"),10),yOffset:parseInt(h.getAttribute("yoffset"),10),xAdvance:parseInt(h.getAttribute("xadvance"),10),kerning:{}}}for(let u=0;u<a.length;u++){let h=parseInt(a[u].getAttribute("first"),10),m=parseInt(a[u].getAttribute("second"),10),f=parseInt(a[u].getAttribute("amount"),10);t.chars[c[m]]&&(t.chars[c[m]].kerning[c[h]]=f)}return t}};var Vr={test(r){return typeof r=="string"&&r.match(/<font(\s|>)/)?kr.test(R.get().parseXML(r)):!1},parse(r){return kr.parse(R.get().parseXML(r))}};var pn=[".xml",".fnt"],zo={extension:{type:S.CacheParser,name:"cacheBitmapFont"},test:r=>!!r?.pages&&!!r?.chars&&typeof r?.fontFamily=="string"&&r.fontFamily!=="",getCacheableAssets(r,t){let e={};return r.forEach(o=>{e[o]=t,e[`${o}-bitmap`]=t}),e[`${t.fontFamily}-bitmap`]=t,e}},Po={extension:{type:S.LoadParser,priority:X.Normal},name:"loadBitmapFont",id:"bitmap-font",test(r){return pn.includes(K.extname(r).toLowerCase())},async testParse(r){return ke.test(r)||Vr.test(r)},async parse(r,t,e){let o=ke.test(r)?ke.parse(r):Vr.parse(r),{src:s}=t,{pages:i}=o,n=[],a=o.distanceField?{scaleMode:"linear",alphaMode:"premultiply-alpha-on-upload",autoGenerateMipmaps:!1,resolution:1}:{};for(let m=0;m<i.length;++m){let f=i[m].file,p=K.join(K.dirname(s),f);p=To(p,s),n.push({src:p,data:a})}let[c,{BitmapFont:l}]=await Promise.all([e.load(n),import("./BitmapFont-H4LDJO62.js")]),u=n.map(m=>c[m.src]);return new l({data:o,textures:u},s)},async load(r,t){return await(await R.get().fetch(r)).text()},async unload(r,t,e){await Promise.all(r.pages.map(o=>e.unload(o.texture.source._sourceOrigin))),r.destroy()}};var Ve=class{constructor(t,e=!1){this._loader=t,this._assetList=[],this._isLoading=!1,this._maxConcurrent=1,this.verbose=e}add(t){t.forEach(e=>{this._assetList.push(e)}),this.verbose&&console.log("[BackgroundLoader] assets: ",this._assetList),this._isActive&&!this._isLoading&&this._next()}async _next(){if(this._assetList.length&&this._isActive){this._isLoading=!0;let t=[],e=Math.min(this._assetList.length,this._maxConcurrent);for(let o=0;o<e;o++)t.push(this._assetList.pop());await this._loader.load(t),this._isLoading=!1,this._next()}}get active(){return this._isActive}set active(t){this._isActive!==t&&(this._isActive=t,t&&!this._isLoading&&this._next())}};var Eo={extension:{type:S.CacheParser,name:"cacheTextureArray"},test:r=>Array.isArray(r)&&r.every(t=>t instanceof G),getCacheableAssets:(r,t)=>{let e={};return r.forEach(o=>{t.forEach((s,i)=>{e[o+(i===0?"":i+1)]=s})}),e}};async function Oe(r){if("Image"in globalThis)return new Promise(t=>{let e=new Image;e.onload=()=>{t(!0)},e.onerror=()=>{t(!1)},e.src=r});if("createImageBitmap"in globalThis&&"fetch"in globalThis){try{let t=await(await fetch(r)).blob();await createImageBitmap(t)}catch{return!1}return!0}return!1}var Or={extension:{type:S.DetectionParser,priority:1},test:async()=>Oe("data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A="),add:async r=>[...r,"avif"],remove:async r=>r.filter(t=>t!=="avif")};var Go=["png","jpg","jpeg"],Lo={extension:{type:S.DetectionParser,priority:-1},test:()=>Promise.resolve(!0),add:async r=>[...r,...Go],remove:async r=>r.filter(t=>!Go.includes(t))};var dn="WorkerGlobalScope"in globalThis&&globalThis instanceof globalThis.WorkerGlobalScope;function lt(r){return dn?!1:document.createElement("video").canPlayType(r)!==""}var Ro={extension:{type:S.DetectionParser,priority:0},test:async()=>lt("video/mp4"),add:async r=>[...r,"mp4","m4v"],remove:async r=>r.filter(t=>t!=="mp4"&&t!=="m4v")};var Io={extension:{type:S.DetectionParser,priority:0},test:async()=>lt("video/ogg"),add:async r=>[...r,"ogv"],remove:async r=>r.filter(t=>t!=="ogv")};var Uo={extension:{type:S.DetectionParser,priority:0},test:async()=>lt("video/webm"),add:async r=>[...r,"webm"],remove:async r=>r.filter(t=>t!=="webm")};var ko={extension:{type:S.DetectionParser,priority:0},test:async()=>Oe("data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA="),add:async r=>[...r,"webp"],remove:async r=>r.filter(t=>t!=="webp")};var Vo=class Ne{constructor(){this.loadOptions={...Ne.defaultOptions},this._parsers=[],this._parsersValidated=!1,this.parsers=new Proxy(this._parsers,{set:(t,e,o)=>(this._parsersValidated=!1,t[e]=o,!0)}),this.promiseCache={}}reset(){this._parsersValidated=!1,this.promiseCache={}}_getLoadPromiseAndParser(t,e){let o={promise:null,parser:null};return o.promise=(async()=>{let s=null,i=null;if((e.parser||e.loadParser)&&(i=this._parserHash[e.parser||e.loadParser],e.loadParser&&L(`[Assets] "loadParser" is deprecated, use "parser" instead for ${t}`),i||L(`[Assets] specified load parser "${e.parser||e.loadParser}" not found while loading ${t}`)),!i){for(let n=0;n<this.parsers.length;n++){let a=this.parsers[n];if(a.load&&a.test?.(t,e,this)){i=a;break}}if(!i)return L(`[Assets] ${t} could not be loaded as we don't know how to parse it, ensure the correct parser has been added`),null}s=await i.load(t,e,this),o.parser=i;for(let n=0;n<this.parsers.length;n++){let a=this.parsers[n];a.parse&&a.parse&&await a.testParse?.(s,e,this)&&(s=await a.parse(s,e,this)||s,o.parser=a)}return s})(),o}async load(t,e){this._parsersValidated||this._validateParsers();let o=typeof e=="function"?{...Ne.defaultOptions,...this.loadOptions,onProgress:e}:{...Ne.defaultOptions,...this.loadOptions,...e||{}},{onProgress:s,onError:i,strategy:n,retryCount:a,retryDelay:c}=o,l=0,u={},h=Ge(t),m=vt(t,d=>({alias:[d],src:d,data:{}})),f=m.reduce((d,g)=>d+(g.progressSize||1),0),p=m.map(async d=>{let g=K.toAbsolute(d.src);u[d.src]||(await this._loadAssetWithRetry(g,d,{onProgress:s,onError:i,strategy:n,retryCount:a,retryDelay:c},u),l+=d.progressSize||1,s&&s(l/f))});return await Promise.all(p),h?u[m[0].src]:u}async unload(t){let o=vt(t,s=>({alias:[s],src:s})).map(async s=>{let i=K.toAbsolute(s.src),n=this.promiseCache[i];if(n){let a=await n.promise;delete this.promiseCache[i],await n.parser?.unload?.(a,s,this)}});await Promise.all(o)}_validateParsers(){this._parsersValidated=!0,this._parserHash=this._parsers.filter(t=>t.name||t.id).reduce((t,e)=>(!e.name&&!e.id?L("[Assets] parser should have an id"):(t[e.name]||t[e.id])&&L(`[Assets] parser id conflict "${e.id}"`),t[e.name]=e,e.id&&(t[e.id]=e),t),{})}async _loadAssetWithRetry(t,e,o,s){let i=0,{onError:n,strategy:a,retryCount:c,retryDelay:l}=o,u=h=>new Promise(m=>setTimeout(m,h));for(;;)try{this.promiseCache[t]||(this.promiseCache[t]=this._getLoadPromiseAndParser(t,e)),s[e.src]=await this.promiseCache[t].promise;return}catch(h){delete this.promiseCache[t],delete s[e.src],i++;let m=a!=="retry"||i>c;if(a==="retry"&&!m){n&&n(h,e),await u(l);continue}if(a==="skip"){n&&n(h,e);return}n&&n(h,e);let f=new Error(`[Loader.load] Failed to load ${t}.
${h}`);throw h instanceof Error&&h.stack&&(f.stack=h.stack),f}}};Vo.defaultOptions={onProgress:void 0,onError:void 0,strategy:"throw",retryCount:3,retryDelay:250};var Oo=Vo;function Y(r,t){if(Array.isArray(t)){for(let e of t)if(r.startsWith(`data:${e}`))return!0;return!1}return r.startsWith(`data:${t}`)}function O(r,t){let e=r.split("?")[0],o=K.extname(e).toLowerCase();return Array.isArray(t)?t.includes(o):o===t}var xn=".json",gn="application/json",No={extension:{type:S.LoadParser,priority:X.Low},name:"loadJson",id:"json",test(r){return Y(r,gn)||O(r,xn)},async load(r){return await(await R.get().fetch(r)).json()}};var yn=".txt",_n="text/plain",$o={name:"loadTxt",id:"text",extension:{type:S.LoadParser,priority:X.Low,name:"loadTxt"},test(r){return Y(r,_n)||O(r,yn)},async load(r){return await(await R.get().fetch(r)).text()}};var bn=["normal","bold","100","200","300","400","500","600","700","800","900"],vn=[".ttf",".otf",".woff",".woff2"],wn=["font/ttf","font/otf","font/woff","font/woff2"],Tn=/^(--|-?[A-Z_])[0-9A-Z_-]*$/i;function Sn(r){let t=K.extname(r),s=K.basename(r,t).replace(/(-|_)/g," ").toLowerCase().split(" ").map(a=>a.charAt(0).toUpperCase()+a.slice(1)),i=s.length>0;for(let a of s)if(!a.match(Tn)){i=!1;break}let n=s.join(" ");return i||(n=`"${n.replace(/[\\"]/g,"\\$&")}"`),n}var An=/^[0-9A-Za-z%:/?#\[\]@!\$&'()\*\+,;=\-._~]*$/;function Bn(r){return An.test(r)?r:encodeURI(r)}var Wo={extension:{type:S.LoadParser,priority:X.Low},name:"loadWebFont",id:"web-font",test(r){return Y(r,wn)||O(r,vn)},async load(r,t){let e=R.get().getFontFaceSet();if(e){let o=[],s=t.data?.family??Sn(r),i=t.data?.weights?.filter(a=>bn.includes(a))??["normal"],n=t.data??{};for(let a=0;a<i.length;a++){let c=i[a],l=new FontFace(s,`url('${Bn(r)}')`,{...n,weight:c});await l.load(),e.add(l),o.push(l)}return k.has(`${s}-and-url`)?k.get(`${s}-and-url`).entries.push({url:r,faces:o}):k.set(`${s}-and-url`,{entries:[{url:r,faces:o}]}),o.length===1?o[0]:o}return L("[loadWebFont] FontFace API is not supported. Skipping loading font"),null},unload(r){let t=Array.isArray(r)?r:[r],e=t[0].family,o=k.get(`${e}-and-url`),s=o.entries.find(i=>i.faces.some(n=>t.indexOf(n)!==-1));s.faces=s.faces.filter(i=>t.indexOf(i)===-1),s.faces.length===0&&(o.entries=o.entries.filter(i=>i!==s)),t.forEach(i=>{R.get().getFontFaceSet().delete(i)}),o.entries.length===0&&k.remove(`${e}-and-url`)}};function ut(r,t=1){let e=it.RETINA_PREFIX?.exec(r);return e?parseFloat(e[1]):t}function ht(r,t,e){r.label=e,r._sourceOrigin=e;let o=new G({source:r,label:e}),s=()=>{delete t.promiseCache[e],k.has(e)&&k.remove(e)};return o.source.once("destroy",()=>{t.promiseCache[e]&&(L("[Assets] A TextureSource managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the TextureSource."),s())}),o.once("destroy",()=>{r.destroyed||(L("[Assets] A Texture managed by Assets was destroyed instead of unloaded! Use Assets.unload() instead of destroying the Texture."),s())}),o}var Cn=".svg",Mn="image/svg+xml",jo={extension:{type:S.LoadParser,priority:X.Low,name:"loadSVG"},name:"loadSVG",id:"svg",config:{crossOrigin:"anonymous",parseAsGraphicsContext:!1},test(r){return Y(r,Mn)||O(r,Cn)},async load(r,t,e){return t.data?.parseAsGraphicsContext??this.config.parseAsGraphicsContext?Fn(r):Dn(r,t,e,this.config.crossOrigin)},unload(r){r.destroy(!0)}};async function Dn(r,t,e,o){let s=await R.get().fetch(r),i=R.get().createImage();i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(await s.text())}`,i.crossOrigin=o,await i.decode();let n=t.data?.width??i.width,a=t.data?.height??i.height,c=t.data?.resolution||ut(r),l=Math.ceil(n*c),u=Math.ceil(a*c),h=R.get().createCanvas(l,u),m=h.getContext("2d");m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(i,0,0,n*c,a*c);let{parseAsGraphicsContext:f,...p}=t.data??{},d=new Le({resource:h,alphaMode:"premultiply-alpha-on-upload",resolution:c,...p});return ht(d,e,r)}async function Fn(r){let e=await(await R.get().fetch(r)).text(),o=new Bo;return o.svg(e),o}var zn=`(function () {
    'use strict';

    const WHITE_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=";
    async function checkImageBitmap() {
      try {
        if (typeof createImageBitmap !== "function") return false;
        const response = await fetch(WHITE_PNG);
        const imageBlob = await response.blob();
        const imageBitmap = await createImageBitmap(imageBlob);
        return imageBitmap.width === 1 && imageBitmap.height === 1;
      } catch (_e) {
        return false;
      }
    }
    void checkImageBitmap().then((result) => {
      self.postMessage(result);
    });

})();
`,Lt=null,Rt=class{constructor(){Lt||(Lt=URL.createObjectURL(new Blob([zn],{type:"application/javascript"}))),this.worker=new Worker(Lt)}};Rt.revokeObjectURL=function(){Lt&&(URL.revokeObjectURL(Lt),Lt=null)};var Pn=`(function () {
    'use strict';

    async function loadImageBitmap(url, alphaMode) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`[WorkerManager.loadImageBitmap] Failed to fetch \${url}: \${response.status} \${response.statusText}\`);
      }
      const imageBlob = await response.blob();
      return alphaMode === "premultiplied-alpha" ? createImageBitmap(imageBlob, { premultiplyAlpha: "none" }) : createImageBitmap(imageBlob);
    }
    self.onmessage = async (event) => {
      try {
        const imageBitmap = await loadImageBitmap(event.data.data[0], event.data.data[1]);
        self.postMessage({
          data: imageBitmap,
          uuid: event.data.uuid,
          id: event.data.id
        }, [imageBitmap]);
      } catch (e) {
        self.postMessage({
          error: e,
          uuid: event.data.uuid,
          id: event.data.id
        });
      }
    };

})();
`,It=null,ne=class{constructor(){It||(It=URL.createObjectURL(new Blob([Pn],{type:"application/javascript"}))),this.worker=new Worker(It)}};ne.revokeObjectURL=function(){It&&(URL.revokeObjectURL(It),It=null)};var Ho=0,Nr,$r=class{constructor(){this._initialized=!1,this._createdWorkers=0,this._workerPool=[],this._queue=[],this._resolveHash={}}isImageBitmapSupported(){return this._isImageBitmapSupported!==void 0?this._isImageBitmapSupported:(this._isImageBitmapSupported=new Promise(t=>{let{worker:e}=new Rt;e.addEventListener("message",o=>{e.terminate(),Rt.revokeObjectURL(),t(o.data)})}),this._isImageBitmapSupported)}loadImageBitmap(t,e){return this._run("loadImageBitmap",[t,e?.data?.alphaMode])}async _initWorkers(){this._initialized||(this._initialized=!0)}_getWorker(){Nr===void 0&&(Nr=navigator.hardwareConcurrency||4);let t=this._workerPool.pop();return!t&&this._createdWorkers<Nr&&(this._createdWorkers++,t=new ne().worker,t.addEventListener("message",e=>{this._complete(e.data),this._returnWorker(e.target),this._next()})),t}_returnWorker(t){this._workerPool.push(t)}_complete(t){this._resolveHash[t.uuid]&&(t.error!==void 0?this._resolveHash[t.uuid].reject(t.error):this._resolveHash[t.uuid].resolve(t.data),delete this._resolveHash[t.uuid])}async _run(t,e){await this._initWorkers();let o=new Promise((s,i)=>{this._queue.push({id:t,arguments:e,resolve:s,reject:i})});return this._next(),o}_next(){if(!this._queue.length)return;let t=this._getWorker();if(!t)return;let e=this._queue.pop(),o=e.id;this._resolveHash[Ho]={resolve:e.resolve,reject:e.reject},t.postMessage({data:e.arguments,uuid:Ho++,id:o})}reset(){this._workerPool.forEach(t=>t.terminate()),this._workerPool.length=0,Object.values(this._resolveHash).forEach(({reject:t})=>{t?.(new Error("WorkerManager has been reset before completion"))}),this._resolveHash={},this._queue.length=0,this._initialized=!1,this._createdWorkers=0}},Wr=new $r;var En=[".jpeg",".jpg",".png",".webp",".avif"],Gn=["image/jpeg","image/png","image/webp","image/avif"];async function Ln(r,t){let e=await R.get().fetch(r);if(!e.ok)throw new Error(`[loadImageBitmap] Failed to fetch ${r}: ${e.status} ${e.statusText}`);let o=await e.blob();return t?.data?.alphaMode==="premultiplied-alpha"?createImageBitmap(o,{premultiplyAlpha:"none"}):createImageBitmap(o)}var $e={name:"loadTextures",id:"texture",extension:{type:S.LoadParser,priority:X.High,name:"loadTextures"},config:{preferWorkers:!0,preferCreateImageBitmap:!0,crossOrigin:"anonymous"},test(r){return Y(r,Gn)||O(r,En)},async load(r,t,e){let o=null;globalThis.createImageBitmap&&this.config.preferCreateImageBitmap?this.config.preferWorkers&&await Wr.isImageBitmapSupported()?o=await Wr.loadImageBitmap(r,t):o=await Ln(r,t):o=await new Promise((i,n)=>{o=R.get().createImage(),o.crossOrigin=this.config.crossOrigin,o.src=r,o.complete?i(o):(o.onload=()=>{i(o)},o.onerror=n)});let s=new Le({resource:o,alphaMode:"premultiply-alpha-on-upload",resolution:t.data?.resolution||ut(r),...t.data});return ht(s,e,r)},unload(r){r.destroy(!0)}};var Rn=[".mp4",".m4v",".webm",".ogg",".ogv",".h264",".avi",".mov"],jr,Hr;function In(r,t,e){e===void 0&&!t.startsWith("data:")?r.crossOrigin=kn(t):e!==!1&&(r.crossOrigin=typeof e=="string"?e:"anonymous")}function Un(r){return new Promise((t,e)=>{r.addEventListener("canplaythrough",o),r.addEventListener("error",s),r.load();function o(){i(),t()}function s(n){i(),e(n)}function i(){r.removeEventListener("canplaythrough",o),r.removeEventListener("error",s)}})}function kn(r,t=globalThis.location){if(r.startsWith("data:"))return"";t||(t=globalThis.location);let e=new URL(r,document.baseURI);return e.hostname!==t.hostname||e.port!==t.port||e.protocol!==t.protocol?"anonymous":""}function Vn(){let r=[],t=[];for(let e of Rn){let o=Zt.MIME_TYPES[e.substring(1)]||`video/${e.substring(1)}`;lt(o)&&(r.push(e),t.includes(o)||t.push(o))}return{validVideoExtensions:r,validVideoMime:t}}var Xo={name:"loadVideo",id:"video",extension:{type:S.LoadParser,name:"loadVideo"},test(r){if(!jr||!Hr){let{validVideoExtensions:o,validVideoMime:s}=Vn();jr=o,Hr=s}let t=Y(r,Hr),e=O(r,jr);return t||e},async load(r,t,e){let o={...Zt.defaultOptions,resolution:t.data?.resolution||ut(r),alphaMode:t.data?.alphaMode||await So(),...t.data},s=document.createElement("video"),i={preload:o.autoLoad!==!1?"auto":void 0,"webkit-playsinline":o.playsinline!==!1?"":void 0,playsinline:o.playsinline!==!1?"":void 0,muted:o.muted===!0?"":void 0,loop:o.loop===!0?"":void 0,autoplay:o.autoPlay!==!1?"":void 0};Object.keys(i).forEach(c=>{let l=i[c];l!==void 0&&s.setAttribute(c,l)}),o.muted===!0&&(s.muted=!0),In(s,r,o.crossorigin);let n=document.createElement("source"),a;if(o.mime)a=o.mime;else if(r.startsWith("data:"))a=r.slice(5,r.indexOf(";"));else if(!r.startsWith("blob:")){let c=r.split("?")[0].slice(r.lastIndexOf(".")+1).toLowerCase();a=Zt.MIME_TYPES[c]||`video/${c}`}return n.src=r,a&&(n.type=a),new Promise((c,l)=>{o.preload&&!o.autoPlay&&s.load(),s.addEventListener("canplay",u),s.addEventListener("error",h),n.addEventListener("error",h),s.appendChild(n);async function u(){let f=new Zt({...o,resource:s});m(),t.data.preload&&await Un(s),c(ht(f,e,r))}function h(f){m(),l(f)}function m(){s.removeEventListener("canplay",u),s.removeEventListener("error",h),n.removeEventListener("error",h)}})},unload(r){r.destroy(!0)}};var We={extension:{type:S.ResolveParser,name:"resolveTexture"},test:$e.test,parse:r=>({resolution:parseFloat(it.RETINA_PREFIX.exec(r)?.[1]??"1"),format:r.split(".").pop(),src:r})};var qo={extension:{type:S.ResolveParser,priority:-2,name:"resolveJson"},test:r=>it.RETINA_PREFIX.test(r)&&r.endsWith(".json"),parse:We.parse};var je=class{constructor(){this._detections=[],this._initialized=!1,this.resolver=new it,this.loader=new Oo,this.cache=k,this._backgroundLoader=new Ve(this.loader),this._backgroundLoader.active=!0,this.reset()}async init(t={}){if(this._initialized){L("[Assets]AssetManager already initialized, did you load before calling this Assets.init()?");return}if(this._initialized=!0,t.defaultSearchParams&&this.resolver.setDefaultSearchParams(t.defaultSearchParams),t.basePath&&(this.resolver.basePath=t.basePath),t.bundleIdentifier&&this.resolver.setBundleIdentifier(t.bundleIdentifier),t.manifest){let i=t.manifest;typeof i=="string"&&(i=await this.load(i)),this.resolver.addManifest(i)}let e=t.texturePreference?.resolution??1,o=typeof e=="number"?[e]:e,s=await this._detectFormats({preferredFormats:t.texturePreference?.format,skipDetections:t.skipDetections,detections:this._detections});this.resolver.prefer({params:{format:s,resolution:o}}),t.preferences&&this.setPreferences(t.preferences),t.loadOptions&&(this.loader.loadOptions={...this.loader.loadOptions,...t.loadOptions})}add(t){this.resolver.add(t)}async load(t,e){this._initialized||await this.init();let o=Ge(t),s=vt(t).map(a=>{if(typeof a!="string"){let c=this.resolver.getAlias(a);return c.some(l=>!this.resolver.hasKey(l))&&this.add(a),Array.isArray(c)?c[0]:c}return this.resolver.hasKey(a)||this.add({alias:a,src:a}),a}),i=this.resolver.resolve(s),n=await this._mapLoadToResolve(i,e);return o?n[s[0]]:n}addBundle(t,e){this.resolver.addBundle(t,e)}async loadBundle(t,e){this._initialized||await this.init();let o=!1;typeof t=="string"&&(o=!0,t=[t]);let s=this.resolver.resolveBundle(t),i={},n=Object.keys(s),a=0,c=[],l=()=>{e?.(c.reduce((h,m)=>h+m,0)/a)},u=n.map((h,m)=>{let f=s[h],p=Object.values(f),g=[...new Set(p.flat())].reduce((x,y)=>x+(y.progressSize||1),0);return c.push(0),a+=g,this._mapLoadToResolve(f,x=>{c[m]=x*g,l()}).then(x=>{i[h]=x})});return await Promise.all(u),o?i[t[0]]:i}async backgroundLoad(t){this._initialized||await this.init(),typeof t=="string"&&(t=[t]);let e=this.resolver.resolve(t);this._backgroundLoader.add(Object.values(e))}async backgroundLoadBundle(t){this._initialized||await this.init(),typeof t=="string"&&(t=[t]);let e=this.resolver.resolveBundle(t);Object.values(e).forEach(o=>{this._backgroundLoader.add(Object.values(o))})}reset(){this.resolver.reset(),this.loader.reset(),this.cache.reset(),this._initialized=!1}get(t){if(typeof t=="string")return k.get(t);let e={};for(let o=0;o<t.length;o++)e[o]=k.get(t[o]);return e}async _mapLoadToResolve(t,e){let o=[...new Set(Object.values(t))];this._backgroundLoader.active=!1;let s=await this.loader.load(o,e);this._backgroundLoader.active=!0;let i={};return o.forEach(n=>{let a=s[n.src],c=[n.src];n.alias&&c.push(...n.alias),c.forEach(l=>{i[l]=a}),k.set(c,a)}),i}async unload(t){this._initialized||await this.init();let e=vt(t).map(s=>typeof s!="string"?s.src:s),o=this.resolver.resolve(e);await this._unloadFromResolved(o)}async unloadBundle(t){this._initialized||await this.init(),t=vt(t);let e=this.resolver.resolveBundle(t),o=Object.keys(e).map(s=>this._unloadFromResolved(e[s]));await Promise.all(o)}async _unloadFromResolved(t){let e=Object.values(t);e.forEach(o=>{k.remove(o.src)}),await this.loader.unload(e)}async _detectFormats(t){let e=[];t.preferredFormats&&(e=Array.isArray(t.preferredFormats)?t.preferredFormats:[t.preferredFormats]);for(let o of t.detections)t.skipDetections||await o.test()?e=await o.add(e):t.skipDetections||(e=await o.remove(e));return e=e.filter((o,s)=>e.indexOf(o)===s),e}get detections(){return this._detections}setPreferences(t){this.loader.parsers.forEach(e=>{e.config&&Object.keys(e.config).filter(o=>o in t).forEach(o=>{e.config[o]=t[o]})})}},ae=new je;j.handleByList(S.LoadParser,ae.loader.parsers).handleByList(S.ResolveParser,ae.resolver.parsers).handleByList(S.CacheParser,ae.cache.parsers).handleByList(S.DetectionParser,ae.detections);j.add(Eo,Lo,Or,ko,Ro,Io,Uo,No,$o,Wo,jo,$e,Xo,Po,zo,We,qo);var Ko={loader:S.LoadParser,resolver:S.ResolveParser,cache:S.CacheParser,detection:S.DetectionParser};j.handle(S.Asset,r=>{let t=r.ref;Object.entries(Ko).filter(([e])=>!!t[e]).forEach(([e,o])=>j.add(Object.assign(t[e],{extension:t[e].extension??o})))},r=>{let t=r.ref;Object.keys(Ko).filter(e=>!!t[e]).forEach(e=>j.remove(t[e]))});var ce={jsUrl:"https://cdn.jsdelivr.net/npm/pixi.js/transcoders/ktx/libktx.js",wasmUrl:"https://cdn.jsdelivr.net/npm/pixi.js/transcoders/ktx/libktx.wasm"};function On(r){Object.assign(ce,r)}var Yo={extension:{type:S.Environment,name:"browser",priority:-1},test:()=>!0,load:async()=>{await import("./browserAll-UNFCXPOO.js")}};var Qo={extension:{type:S.Environment,name:"webworker",priority:0},test:()=>typeof self<"u"&&self.WorkerGlobalScope!==void 0,load:async()=>{await import("./webworkerAll-FKRCZNGK.js")}};var le=class extends Q{constructor(t){super({...t,mipLevelCount:t.resource.length}),this.uploadMethodId="compressed"}};var He;function Xr(){if(He)return He;let t=R.get().createCanvas(1,1).getContext("webgl");return t?(He=[...t.getExtension("EXT_texture_compression_bptc")?["bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb"]:[],...t.getExtension("WEBGL_compressed_texture_s3tc")?["bc1-rgba-unorm","bc2-rgba-unorm","bc3-rgba-unorm"]:[],...t.getExtension("WEBGL_compressed_texture_s3tc_srgb")?["bc1-rgba-unorm-srgb","bc2-rgba-unorm-srgb","bc3-rgba-unorm-srgb"]:[],...t.getExtension("EXT_texture_compression_rgtc")?["bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm"]:[],...t.getExtension("WEBGL_compressed_texture_etc")?["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","eac-r11unorm","eac-rg11unorm"]:[],...t.getExtension("WEBGL_compressed_texture_astc")?["astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"]:[]],He):[]}var Xe;async function qr(){if(Xe)return Xe;let r=await R.get().getNavigator().gpu.requestAdapter();return Xe=[...r.features.has("texture-compression-bc")?["bc1-rgba-unorm","bc1-rgba-unorm-srgb","bc2-rgba-unorm","bc2-rgba-unorm-srgb","bc3-rgba-unorm","bc3-rgba-unorm-srgb","bc4-r-unorm","bc4-r-snorm","bc5-rg-unorm","bc5-rg-snorm","bc6h-rgb-ufloat","bc6h-rgb-float","bc7-rgba-unorm","bc7-rgba-unorm-srgb"]:[],...r.features.has("texture-compression-etc2")?["etc2-rgb8unorm","etc2-rgb8unorm-srgb","etc2-rgb8a1unorm","etc2-rgb8a1unorm-srgb","etc2-rgba8unorm","etc2-rgba8unorm-srgb","eac-r11unorm","eac-r11snorm","eac-rg11unorm","eac-rg11snorm"]:[],...r.features.has("texture-compression-astc")?["astc-4x4-unorm","astc-4x4-unorm-srgb","astc-5x4-unorm","astc-5x4-unorm-srgb","astc-5x5-unorm","astc-5x5-unorm-srgb","astc-6x5-unorm","astc-6x5-unorm-srgb","astc-6x6-unorm","astc-6x6-unorm-srgb","astc-8x5-unorm","astc-8x5-unorm-srgb","astc-8x6-unorm","astc-8x6-unorm-srgb","astc-8x8-unorm","astc-8x8-unorm-srgb","astc-10x5-unorm","astc-10x5-unorm-srgb","astc-10x6-unorm","astc-10x6-unorm-srgb","astc-10x8-unorm","astc-10x8-unorm-srgb","astc-10x10-unorm","astc-10x10-unorm-srgb","astc-12x10-unorm","astc-12x10-unorm-srgb","astc-12x12-unorm","astc-12x12-unorm-srgb"]:[]],Xe}var qe;async function Ke(){return qe!==void 0||(qe=await(async()=>{let r=await Gt(),t=Et();if(r&&t){let e=await qr(),o=Xr();return e.filter(s=>o.includes(s))}else{if(r)return await qr();if(t)return Xr()}return[]})()),qe}var Nn=["r8unorm","r8snorm","r8uint","r8sint","r16uint","r16sint","r16float","rg8unorm","rg8snorm","rg8uint","rg8sint","r32uint","r32sint","r32float","rg16uint","rg16sint","rg16float","rgba8unorm","rgba8unorm-srgb","rgba8snorm","rgba8uint","rgba8sint","bgra8unorm","bgra8unorm-srgb","rgb9e5ufloat","rgb10a2unorm","rg11b10ufloat","rg32uint","rg32sint","rg32float","rgba16uint","rgba16sint","rgba16float","rgba32uint","rgba32sint","rgba32float","stencil8","depth16unorm","depth24plus","depth24plus-stencil8","depth32float","depth32float-stencil8"],Ye;async function Zo(){if(Ye!==void 0)return Ye;let r=await Ke();return Ye=[...Nn,...r],Ye}var $n=`(function () {
    'use strict';

    const converters = {
      rgb8unorm: {
        convertedFormat: "rgba8unorm",
        convertFunction: convertRGBtoRGBA
      },
      "rgb8unorm-srgb": {
        convertedFormat: "rgba8unorm-srgb",
        convertFunction: convertRGBtoRGBA
      }
    };
    function convertFormatIfRequired(textureOptions) {
      const format = textureOptions.format;
      if (converters[format]) {
        const convertFunction = converters[format].convertFunction;
        const levelBuffers = textureOptions.resource;
        for (let i = 0; i < levelBuffers.length; i++) {
          levelBuffers[i] = convertFunction(levelBuffers[i]);
        }
        textureOptions.format = converters[format].convertedFormat;
      }
    }
    function convertRGBtoRGBA(levelBuffer) {
      const pixelCount = levelBuffer.byteLength / 3;
      const levelBufferWithAlpha = new Uint32Array(pixelCount);
      for (let i = 0; i < pixelCount; ++i) {
        levelBufferWithAlpha[i] = levelBuffer[i * 3] + (levelBuffer[i * 3 + 1] << 8) + (levelBuffer[i * 3 + 2] << 16) + 4278190080;
      }
      return new Uint8Array(levelBufferWithAlpha.buffer);
    }

    function createLevelBuffersFromKTX(ktxTexture) {
      const levelBuffers = [];
      for (let i = 0; i < ktxTexture.numLevels; i++) {
        const imageData = ktxTexture.getImageData(i, 0, 0);
        const levelBuffer = new Uint8Array(imageData.byteLength);
        levelBuffer.set(imageData);
        levelBuffers.push(levelBuffer);
      }
      return levelBuffers;
    }

    const glFormatToGPUFormatMap = {
      6408: "rgba8unorm",
      32856: "bgra8unorm",
      //
      32857: "rgb10a2unorm",
      33189: "depth16unorm",
      33190: "depth24plus",
      33321: "r8unorm",
      33323: "rg8unorm",
      33325: "r16float",
      33326: "r32float",
      33327: "rg16float",
      33328: "rg32float",
      33329: "r8sint",
      33330: "r8uint",
      33331: "r16sint",
      33332: "r16uint",
      33333: "r32sint",
      33334: "r32uint",
      33335: "rg8sint",
      33336: "rg8uint",
      33337: "rg16sint",
      33338: "rg16uint",
      33339: "rg32sint",
      33340: "rg32uint",
      33778: "bc2-rgba-unorm",
      33779: "bc3-rgba-unorm",
      34836: "rgba32float",
      34842: "rgba16float",
      35056: "depth24plus-stencil8",
      35898: "rg11b10ufloat",
      35901: "rgb9e5ufloat",
      35907: "rgba8unorm-srgb",
      // bgra8unorm-srgb
      36012: "depth32float",
      36013: "depth32float-stencil8",
      36168: "stencil8",
      36208: "rgba32uint",
      36214: "rgba16uint",
      36220: "rgba8uint",
      36226: "rgba32sint",
      36232: "rgba16sint",
      36238: "rgba8sint",
      36492: "bc7-rgba-unorm",
      36756: "r8snorm",
      36757: "rg8snorm",
      36759: "rgba8snorm",
      37496: "etc2-rgba8unorm",
      37808: "astc-4x4-unorm"
    };
    function glFormatToGPUFormat(glInternalFormat) {
      const format = glFormatToGPUFormatMap[glInternalFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported glInternalFormat: \${glInternalFormat}\`);
    }

    const vkFormatToGPUFormatMap = {
      23: "rgb8unorm",
      // VK_FORMAT_R8G8B8_UNORM
      37: "rgba8unorm",
      // VK_FORMAT_R8G8B8A8_UNORM
      43: "rgba8unorm-srgb"
      // VK_FORMAT_R8G8B8A8_SRGB
      // TODO add more!
    };
    function vkFormatToGPUFormat(vkFormat) {
      const format = vkFormatToGPUFormatMap[vkFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported VkFormat: \${vkFormat}\`);
    }

    function getTextureFormatFromKTXTexture(ktxTexture) {
      if (ktxTexture.classId === 2) {
        return vkFormatToGPUFormat(ktxTexture.vkFormat);
      }
      return glFormatToGPUFormat(ktxTexture.glInternalformat);
    }

    const gpuFormatToBasisTranscoderFormatMap = {
      "bc3-rgba-unorm": "BC3_RGBA",
      "bc7-rgba-unorm": "BC7_M5_RGBA",
      "etc2-rgba8unorm": "ETC2_RGBA",
      "astc-4x4-unorm": "ASTC_4x4_RGBA",
      // Uncompressed
      rgba8unorm: "RGBA32",
      rg11b10ufloat: "R11F_G11F_B10F"
    };
    function gpuFormatToKTXBasisTranscoderFormat(transcoderFormat) {
      const format = gpuFormatToBasisTranscoderFormatMap[transcoderFormat];
      if (format) {
        return format;
      }
      throw new Error(\`Unsupported transcoderFormat: \${transcoderFormat}\`);
    }

    const settings = {
      jsUrl: "",
      wasmUrl: ""
    };
    let basisTranscoderFormat;
    let basisTranscodedTextureFormat;
    let ktxPromise;
    async function getKTX() {
      if (!ktxPromise) {
        const absoluteJsUrl = new URL(settings.jsUrl, location.origin).href;
        const absoluteWasmUrl = new URL(settings.wasmUrl, location.origin).href;
        importScripts(absoluteJsUrl);
        ktxPromise = new Promise((resolve) => {
          LIBKTX({
            locateFile: (_file) => absoluteWasmUrl
          }).then((libktx) => {
            resolve(libktx);
          });
        });
      }
      return ktxPromise;
    }
    async function fetchKTXTexture(url, ktx) {
      const ktx2Response = await fetch(url);
      if (ktx2Response.ok) {
        const ktx2ArrayBuffer = await ktx2Response.arrayBuffer();
        return new ktx.ktxTexture(new Uint8Array(ktx2ArrayBuffer));
      }
      throw new Error(\`Failed to load KTX(2) texture: \${url}\`);
    }
    const preferredTranscodedFormat = [
      "bc7-rgba-unorm",
      "astc-4x4-unorm",
      "etc2-rgba8unorm",
      "bc3-rgba-unorm",
      "rgba8unorm"
    ];
    async function load(url) {
      const ktx = await getKTX();
      const ktxTexture = await fetchKTXTexture(url, ktx);
      let format;
      if (ktxTexture.needsTranscoding) {
        format = basisTranscodedTextureFormat;
        const transcodeFormat = ktx.TranscodeTarget[basisTranscoderFormat];
        const result = ktxTexture.transcodeBasis(transcodeFormat, 0);
        if (result !== ktx.ErrorCode.SUCCESS) {
          throw new Error("Unable to transcode basis texture.");
        }
      } else {
        format = getTextureFormatFromKTXTexture(ktxTexture);
      }
      const levelBuffers = createLevelBuffersFromKTX(ktxTexture);
      const textureOptions = {
        width: ktxTexture.baseWidth,
        height: ktxTexture.baseHeight,
        format,
        mipLevelCount: ktxTexture.numLevels,
        resource: levelBuffers,
        alphaMode: "no-premultiply-alpha"
      };
      convertFormatIfRequired(textureOptions);
      return textureOptions;
    }
    async function init(jsUrl, wasmUrl, supportedTextures) {
      if (jsUrl) settings.jsUrl = jsUrl;
      if (wasmUrl) settings.wasmUrl = wasmUrl;
      basisTranscodedTextureFormat = preferredTranscodedFormat.filter((format) => supportedTextures.includes(format))[0];
      basisTranscoderFormat = gpuFormatToKTXBasisTranscoderFormat(basisTranscodedTextureFormat);
      await getKTX();
    }
    const messageHandlers = {
      init: async (data) => {
        const { jsUrl, wasmUrl, supportedTextures } = data;
        await init(jsUrl, wasmUrl, supportedTextures);
      },
      load: async (data) => {
        try {
          const textureOptions = await load(data.url);
          return {
            type: "load",
            url: data.url,
            success: true,
            textureOptions,
            transferables: textureOptions.resource?.map((arr) => arr.buffer)
          };
        } catch (e) {
          throw e;
        }
      }
    };
    self.onmessage = (async (messageEvent) => {
      const message = messageEvent.data;
      try {
        const response = await messageHandlers[message.type]?.(message);
        if (response) {
          self.postMessage(response, response.transferables);
        }
      } catch (err) {
        self.postMessage({
          type: "error",
          err,
          url: message.url
        });
      }
    });

})();
`,Ut=null,ue=class{constructor(){Ut||(Ut=URL.createObjectURL(new Blob([$n],{type:"application/javascript"}))),this.worker=new Worker(Ut)}};ue.revokeObjectURL=function(){Ut&&(URL.revokeObjectURL(Ut),Ut=null)};var he,Jo={},ts={};function Wn(r){return he||(he=new ue().worker,he.onmessage=t=>{let{err:e,success:o,url:s,textureOptions:i}=t.data;if(e){ts[s](e);return}o||console.warn("Failed to load KTX texture",s),Jo[s](i)},he.postMessage({type:"init",jsUrl:ce.jsUrl,wasmUrl:ce.wasmUrl,supportedTextures:r})),he}function es(r,t){let e=Wn(t);return new Promise((o,s)=>{Jo[r]=o,ts[r]=s,e.postMessage({type:"load",url:r})})}var Gm={extension:{type:S.LoadParser,priority:X.High,name:"loadKTX2"},name:"loadKTX2",id:"ktx2",test(r){return O(r,".ktx2")},async load(r,t,e){let o=await Zo(),s=await es(r,o),i=new le({...s,resolution:t.data?.resolution||ut(r)});return ht(i,e,r)},async unload(r){Array.isArray(r)?r.forEach(t=>t.destroy(!0)):r.destroy(!0)}};var Qe=["basis","bc7","bc6h","astc","etc2","bc5","bc4","bc3","bc2","bc1","eac"],km={extension:S.ResolveParser,test:r=>O(r,[".ktx",".ktx2",".dds"]),parse:r=>{let t,e=r.split(".");if(e.length>2){let o=e[e.length-2];Qe.includes(o)&&(t=o)}else t=e[e.length-1];return{resolution:parseFloat(it.RETINA_PREFIX.exec(r)?.[1]??"1"),format:t,src:r}}};var Ze,Hm={extension:{type:S.DetectionParser,priority:2},test:async()=>!!(await Gt()||Et()),add:async r=>{let t=await Ke();return Ze=jn(t),[...Ze,...r]},remove:async r=>Ze?r.filter(t=>!(t in Ze)):r};function jn(r){let t=["basis"],e={};return r.forEach(o=>{let s=o.split("-")[0];s&&!e[s]&&(e[s]=!0,t.push(s))}),t.sort((o,s)=>{let i=Qe.indexOf(o),n=Qe.indexOf(s);return i===-1?1:n===-1?-1:i-n}),t}var me=class r extends Q{constructor(t){let{faces:e,...o}=t;r._validateFaces(e);let s=e.right,i=s.resolution,n=s.format,a=s.alphaMode,c=["resolution","format","alphaMode","dimensions","viewDimension"].filter(l=>o[l]!==void 0);c.length&&L(`[CubeTextureSource] Ignoring option(s) [${c.join(", ")}]; these are derived from face sources.`),super({...o,resource:e,width:s.width,height:s.height,viewDimension:"cube",arrayLayerCount:6,resolution:i,format:n,alphaMode:a}),this.uploadMethodId="cube",this.faces=e;for(let l of Object.keys(e)){let u=e[l];u.on("update",this._onFaceUpdate,this),u.on("resize",this._onFaceResize,this),u.on("unload",this._onFaceUpdate,this)}}destroy(){let t=this.faces;if(t)for(let e of Object.keys(t)){let o=t[e];o.off("update",this._onFaceUpdate,this),o.off("resize",this._onFaceResize,this),o.off("unload",this._onFaceUpdate,this)}super.destroy()}_onFaceUpdate(){this.emit("update",this)}_onFaceResize(t){r._validateFaces(this.faces),this.resize(t.width,t.height,t.resolution)}static _validateFaces(t){if(!t.right||!t.left||!t.top||!t.bottom||!t.front||!t.back)throw new Error("[CubeTextureSource] Requires { left, right, top, bottom, front, back } faces.");let e=t.right,o=e.pixelWidth,s=e.pixelHeight,i=e.format,n=e.alphaMode,a=e.resolution;for(let c of Object.keys(t)){let l=t[c];if(l.pixelWidth!==o||l.pixelHeight!==s)throw new Error(`[CubeTextureSource] Face '${String(c)}' has a different size. All faces must match.`);if(l.format!==i)throw new Error(`[CubeTextureSource] Face '${String(c)}' has a different format. All faces must match.`);if(l.alphaMode!==n)throw new Error(`[CubeTextureSource] Face '${String(c)}' has a different alphaMode. All faces must match.`);if(l.resolution!==a)throw new Error(`[CubeTextureSource] Face '${String(c)}' has a different resolution. All faces must match.`)}}};var Kr=["left","right","top","bottom","front","back"];function Hn(r,t){let e=t?{...t}:{};delete e.label;let o=Object.keys(e).sort(),s=o.length?`|${o.map(n=>`${n}=${String(e[n])}`).join("&")}`:"";return`cube:${Kr.map(n=>r[n]).join(",")}${s}`}var St=class r extends Xt{constructor(t){super(),this.uid=Yt("cubeTexture"),this.destroyed=!1;let{label:e,source:o}=t;this.label=e,this.source=o,this.source.label=this.label??this.source.label}static from(t,e=!1){if(t instanceof me)return new r({source:t});let{faces:o,...s}=t,i=null,n=Kr.every(u=>typeof o[u]=="string");if(!e&&n&&(i=Hn(o,s),k.has(i)))return k.get(i);let a=u=>u.isTexture?u:G.from(u),c={};for(let u of Kr)c[u]=a(o[u]).source;let l=new r({source:new me({...s,faces:c}),label:s.label});return i&&(k.set(i,l),l.once("destroy",()=>{k.has(i)&&k.remove(i)})),l}destroy(t=!1){this.destroyed||(this.destroyed=!0,t&&this.source.destroy(),this.emit("destroy",this),this.removeAllListeners())}};j.add(Yo,Qo);function q(r,t,e){return Math.max(t,Math.min(e,r))}var z=class rs{x=0;y=0;z=0;static get shared(){return Je.x=0,Je.y=0,Je.z=0,Je}constructor(t=0,e=0,o=0){this.x=t,this.y=e,this.z=o}set(t=0,e=t,o=t){return this.x=t,this.y=e,this.z=o,this}copyFrom(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}copyTo(t){return t.set(this.x,this.y,this.z),t}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}clone(){return new rs(this.x,this.y,this.z)}toString(){return`[@pixi/3d/math:Vector3 x=${this.x} y=${this.y} z=${this.z}]`}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}add(t,e=this){return e.x=this.x+t.x,e.y=this.y+t.y,e.z=this.z+t.z,e}subtract(t,e=this){return e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z,e}multiply(t,e=this){return e.x=this.x*t.x,e.y=this.y*t.y,e.z=this.z*t.z,e}multiplyScalar(t,e=this){return e.x=this.x*t,e.y=this.y*t,e.z=this.z*t,e}divide(t,e=this){return e.x=this.x/t.x,e.y=this.y/t.y,e.z=this.z/t.z,e}divideScalar(t,e=this){return this.multiplyScalar(1/t,e)}addScaledVector(t,e,o=this){return o.x=this.x+t.x*e,o.y=this.y+t.y*e,o.z=this.z+t.z*e,o}negate(t=this){return t.x=-this.x,t.y=-this.y,t.z=-this.z,t}min(t,e=this){return e.x=Math.min(this.x,t.x),e.y=Math.min(this.y,t.y),e.z=Math.min(this.z,t.z),e}max(t,e=this){return e.x=Math.max(this.x,t.x),e.y=Math.max(this.y,t.y),e.z=Math.max(this.z,t.z),e}clamp(t,e,o=this){return o.x=q(this.x,t.x,e.x),o.y=q(this.y,t.y,e.y),o.z=q(this.z,t.z,e.z),o}normalize(t=this){let e=1/(Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)||1);return t.x=this.x*e,t.y=this.y*e,t.z=this.z*e,t}setLength(t,e=this){let o=t/(Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)||1);return e.x=this.x*o,e.y=this.y*o,e.z=this.z*o,e}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}magnitudeSquared(){return this.x*this.x+this.y*this.y+this.z*this.z}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,o=this.y-t.y,s=this.z-t.z;return e*e+o*o+s*s}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}angleTo(t){let e=Math.sqrt(this.magnitudeSquared()*(t.x*t.x+t.y*t.y+t.z*t.z));if(e===0)return Math.PI/2;let o=this.dot(t)/e;return Math.acos(q(o,-1,1))}cross(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.x,a=t.y,c=t.z;return e.x=s*c-i*a,e.y=i*n-o*c,e.z=o*a-s*n,e}applyMatrix3(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.elements;return e.x=n[0]*o+n[3]*s+n[6]*i,e.y=n[1]*o+n[4]*s+n[7]*i,e.z=n[2]*o+n[5]*s+n[8]*i,e}applyMatrix4(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.elements,a=1/(n[3]*o+n[7]*s+n[11]*i+n[15]);return e.x=(n[0]*o+n[4]*s+n[8]*i+n[12])*a,e.y=(n[1]*o+n[5]*s+n[9]*i+n[13])*a,e.z=(n[2]*o+n[6]*s+n[10]*i+n[14])*a,e}applyAffineMatrix4(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.elements;return e.x=n[0]*o+n[4]*s+n[8]*i+n[12],e.y=n[1]*o+n[5]*s+n[9]*i+n[13],e.z=n[2]*o+n[6]*s+n[10]*i+n[14],e}applyQuaternion(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.x,a=t.y,c=t.z,l=t.w,u=l*o+a*i-c*s,h=l*s+c*o-n*i,m=l*i+n*s-a*o,f=-n*o-a*s-c*i;return e.x=u*l-f*n-h*c+m*a,e.y=h*l-f*a-m*n+u*c,e.z=m*l-f*c-u*a+h*n,e}transformDirection(t,e=this){let o=this.x,s=this.y,i=this.z,n=t.elements,a=n[0]*o+n[4]*s+n[8]*i,c=n[1]*o+n[5]*s+n[9]*i,l=n[2]*o+n[6]*s+n[10]*i,u=1/(Math.sqrt(a*a+c*c+l*l)||1);return e.x=a*u,e.y=c*u,e.z=l*u,e}setFromSpherical(t){let e=Math.sin(t.phi)*t.radius;return this.x=e*Math.sin(t.theta),this.y=Math.cos(t.phi)*t.radius,this.z=e*Math.cos(t.theta),this}setFromCylindrical(t){return this.x=t.radius*Math.sin(t.theta),this.y=t.y,this.z=t.radius*Math.cos(t.theta),this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}},Je=new z;var E=class ss{elements;elements64;array=null;static multiplyAffineTo3x4(t,e,o,s,i,n){let a=o[s+0],c=o[s+1],l=o[s+2],u=o[s+4],h=o[s+5],m=o[s+6],f=o[s+8],p=o[s+9],d=o[s+10],g=o[s+12],x=o[s+13],y=o[s+14],_=i[n+0],b=i[n+1],v=i[n+2],w=i[n+4],T=i[n+5],A=i[n+6],B=i[n+8],D=i[n+9],C=i[n+10],F=i[n+12],P=i[n+13],V=i[n+14];t[e+0]=a*_+u*b+f*v,t[e+1]=a*w+u*T+f*A,t[e+2]=a*B+u*D+f*C,t[e+3]=a*F+u*P+f*V+g,t[e+4]=c*_+h*b+p*v,t[e+5]=c*w+h*T+p*A,t[e+6]=c*B+h*D+p*C,t[e+7]=c*F+h*P+p*V+x,t[e+8]=l*_+m*b+d*v,t[e+9]=l*w+m*T+d*A,t[e+10]=l*B+m*D+d*C,t[e+11]=l*F+m*P+d*V+y}static multiplyAffine(t,e,o,s,i,n){let a=o[s+0],c=o[s+1],l=o[s+2],u=o[s+4],h=o[s+5],m=o[s+6],f=o[s+8],p=o[s+9],d=o[s+10],g=o[s+12],x=o[s+13],y=o[s+14],_=i[n+0],b=i[n+1],v=i[n+2],w=i[n+4],T=i[n+5],A=i[n+6],B=i[n+8],D=i[n+9],C=i[n+10],F=i[n+12],P=i[n+13],V=i[n+14];t[e+0]=a*_+u*b+f*v,t[e+1]=c*_+h*b+p*v,t[e+2]=l*_+m*b+d*v,t[e+3]=0,t[e+4]=a*w+u*T+f*A,t[e+5]=c*w+h*T+p*A,t[e+6]=l*w+m*T+d*A,t[e+7]=0,t[e+8]=a*B+u*D+f*C,t[e+9]=c*B+h*D+p*C,t[e+10]=l*B+m*D+d*C,t[e+11]=0,t[e+12]=a*F+u*P+f*V+g,t[e+13]=c*F+h*P+p*V+x,t[e+14]=l*F+m*P+d*V+y,t[e+15]=1}static get shared(){return Qn.identity()}static get IDENTITY(){return Zn.identity()}constructor(t){this.elements=t||new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);let e=this.elements;this.elements64=new Float64Array(e.buffer,e.byteOffset,8)}set(t,e,o,s,i,n,a,c,l,u,h,m,f,p,d,g){let x=this.elements;return x[0]=t,x[1]=i,x[2]=l,x[3]=f,x[4]=e,x[5]=n,x[6]=u,x[7]=p,x[8]=o,x[9]=a,x[10]=h,x[11]=d,x[12]=s,x[13]=c,x[14]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)}isIdentity(){let t=this.elements;return t[0]===1&&t[1]===0&&t[2]===0&&t[3]===0&&t[4]===0&&t[5]===1&&t[6]===0&&t[7]===0&&t[8]===0&&t[9]===0&&t[10]===1&&t[11]===0&&t[12]===0&&t[13]===0&&t[14]===0&&t[15]===1}copyFrom(t){let e=this.elements,o=t.elements;return e[0]=o[0],e[1]=o[1],e[2]=o[2],e[3]=o[3],e[4]=o[4],e[5]=o[5],e[6]=o[6],e[7]=o[7],e[8]=o[8],e[9]=o[9],e[10]=o[10],e[11]=o[11],e[12]=o[12],e[13]=o[13],e[14]=o[14],e[15]=o[15],this}copyTo(t){let e=t.elements,o=this.elements;return e[0]=o[0],e[1]=o[1],e[2]=o[2],e[3]=o[3],e[4]=o[4],e[5]=o[5],e[6]=o[6],e[7]=o[7],e[8]=o[8],e[9]=o[9],e[10]=o[10],e[11]=o[11],e[12]=o[12],e[13]=o[13],e[14]=o[14],e[15]=o[15],t}equals(t){let e=this.elements,o=t.elements;return e[0]===o[0]&&e[1]===o[1]&&e[2]===o[2]&&e[3]===o[3]&&e[4]===o[4]&&e[5]===o[5]&&e[6]===o[6]&&e[7]===o[7]&&e[8]===o[8]&&e[9]===o[9]&&e[10]===o[10]&&e[11]===o[11]&&e[12]===o[12]&&e[13]===o[13]&&e[14]===o[14]&&e[15]===o[15]}clone(){return new ss().copyFrom(this)}toString(){let t=this.elements;return`[@pixi/3d/math:Matrix4 [${t[0]}, ${t[4]}, ${t[8]}, ${t[12]} | ${t[1]}, ${t[5]}, ${t[9]}, ${t[13]} | ${t[2]}, ${t[6]}, ${t[10]}, ${t[14]} | ${t[3]}, ${t[7]}, ${t[11]}, ${t[15]}]]`}fromArray(t,e=0){let o=this.elements;return o[0]=t[e],o[1]=t[e+1],o[2]=t[e+2],o[3]=t[e+3],o[4]=t[e+4],o[5]=t[e+5],o[6]=t[e+6],o[7]=t[e+7],o[8]=t[e+8],o[9]=t[e+9],o[10]=t[e+10],o[11]=t[e+11],o[12]=t[e+12],o[13]=t[e+13],o[14]=t[e+14],o[15]=t[e+15],this}toArray(t,e){this.array||(this.array=new Float32Array(16));let o=e||this.array,s=this.elements;return t?(o[0]=s[0],o[1]=s[4],o[2]=s[8],o[3]=s[12],o[4]=s[1],o[5]=s[5],o[6]=s[9],o[7]=s[13],o[8]=s[2],o[9]=s[6],o[10]=s[10],o[11]=s[14],o[12]=s[3],o[13]=s[7],o[14]=s[11],o[15]=s[15]):(o[0]=s[0],o[1]=s[1],o[2]=s[2],o[3]=s[3],o[4]=s[4],o[5]=s[5],o[6]=s[6],o[7]=s[7],o[8]=s[8],o[9]=s[9],o[10]=s[10],o[11]=s[11],o[12]=s[12],o[13]=s[13],o[14]=s[14],o[15]=s[15]),o}multiply(t,e=this){return Yr(this,t,e),e}premultiply(t,e=this){return Yr(t,this,e),e}multiplyMatrices(t,e,o=this){return Yr(t,e,o),o}multiplyScalar(t,e=this){let o=e.elements,s=this.elements;return o[0]=s[0]*t,o[4]=s[4]*t,o[8]=s[8]*t,o[12]=s[12]*t,o[1]=s[1]*t,o[5]=s[5]*t,o[9]=s[9]*t,o[13]=s[13]*t,o[2]=s[2]*t,o[6]=s[6]*t,o[10]=s[10]*t,o[14]=s[14]*t,o[3]=s[3]*t,o[7]=s[7]*t,o[11]=s[11]*t,o[15]=s[15]*t,e}append(t,e=this){return this.multiply(t,e)}prepend(t,e=this){return this.premultiply(t,e)}appendFrom(t,e,o=this){return this.multiplyMatrices(t,e,o)}determinant(){let t=this.elements,e=t[0],o=t[4],s=t[8],i=t[12],n=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],m=t[10],f=t[14],p=t[3],d=t[7],g=t[11],x=t[15];return p*(i*c*h-s*l*h-i*a*m+o*l*m+s*a*f-o*c*f)+d*(e*c*f-e*l*m+i*n*m-s*n*f+s*l*u-i*c*u)+g*(e*l*h-e*a*f-i*n*h+o*n*f+i*a*u-o*l*u)+x*(-s*a*u-e*c*h+e*a*m+s*n*h-o*n*m+o*c*u)}transpose(t=this){let e=this.elements,o=t.elements,s=e[0],i=e[1],n=e[2],a=e[3],c=e[4],l=e[5],u=e[6],h=e[7],m=e[8],f=e[9],p=e[10],d=e[11],g=e[12],x=e[13],y=e[14],_=e[15];return o[0]=s,o[1]=c,o[4]=i,o[2]=m,o[8]=n,o[5]=l,o[6]=f,o[9]=u,o[10]=p,o[3]=g,o[12]=a,o[7]=x,o[13]=h,o[11]=y,o[14]=d,o[15]=_,t}getInverse(t,e,o=this){let s=o.elements,i=t.elements,n=i[0],a=i[1],c=i[2],l=i[3],u=i[4],h=i[5],m=i[6],f=i[7],p=i[8],d=i[9],g=i[10],x=i[11],y=i[12],_=i[13],b=i[14],v=i[15],w=d*b*f-_*g*f+_*m*x-h*b*x-d*m*v+h*g*v,T=y*g*f-p*b*f-y*m*x+u*b*x+p*m*v-u*g*v,A=p*_*f-y*d*f+y*h*x-u*_*x-p*h*v+u*d*v,B=y*d*m-p*_*m-y*h*g+u*_*g+p*h*b-u*d*b,D=n*w+a*T+c*A+l*B;if(D===0){let F="Matrix4: .getInverse() can't invert matrix, determinant is 0";if(e===!0)throw new Error(F);return L(F),o.identity(),o}let C=1/D;return s[0]=w*C,s[1]=(_*g*l-d*b*l-_*c*x+a*b*x+d*c*v-a*g*v)*C,s[2]=(h*b*l-_*m*l+_*c*f-a*b*f-h*c*v+a*m*v)*C,s[3]=(d*m*l-h*g*l-d*c*f+a*g*f+h*c*x-a*m*x)*C,s[4]=T*C,s[5]=(p*b*l-y*g*l+y*c*x-n*b*x-p*c*v+n*g*v)*C,s[6]=(y*m*l-u*b*l-y*c*f+n*b*f+u*c*v-n*m*v)*C,s[7]=(u*g*l-p*m*l+p*c*f-n*g*f-u*c*x+n*m*x)*C,s[8]=A*C,s[9]=(y*d*l-p*_*l-y*a*x+n*_*x+p*a*v-n*d*v)*C,s[10]=(u*_*l-y*h*l+y*a*f-n*_*f-u*a*v+n*h*v)*C,s[11]=(p*h*l-u*d*l-p*a*f+n*d*f+u*a*x-n*h*x)*C,s[12]=B*C,s[13]=(p*_*c-y*d*c+y*a*g-n*_*g-p*a*b+n*d*b)*C,s[14]=(y*h*c-u*_*c-y*a*m+n*_*m+u*a*b-n*h*b)*C,s[15]=(u*d*c-p*h*c+p*a*m-n*d*m-u*a*g+n*h*g)*C,o}compose(t,e,o,s=this){let i=s.elements,n=e.x,a=e.y,c=e.z,l=e.w,u=n+n,h=a+a,m=c+c,f=n*u,p=n*h,d=n*m,g=a*h,x=a*m,y=c*m,_=l*u,b=l*h,v=l*m,w=o.x,T=o.y,A=o.z;return i[0]=(1-(g+y))*w,i[1]=(p+v)*w,i[2]=(d-b)*w,i[3]=0,i[4]=(p-v)*T,i[5]=(1-(f+y))*T,i[6]=(x+_)*T,i[7]=0,i[8]=(d+b)*A,i[9]=(x-_)*A,i[10]=(1-(f+g))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,s}decompose(t,e,o,s=this){s!==this&&s.copyFrom(this);let i=s.elements,n=i[0],a=i[1],c=i[2],l=i[4],u=i[5],h=i[6],m=i[8],f=i[9],p=i[10],d=Math.sqrt(n*n+a*a+c*c),g=Math.sqrt(l*l+u*u+h*h),x=Math.sqrt(m*m+f*f+p*p);n*(u*p-h*f)-l*(a*p-c*f)+m*(a*h-c*u)<0&&(d=-d),t.x=i[12],t.y=i[13],t.z=i[14];let y=1/d,_=1/g,b=1/x,v=os.elements;return v[0]=n*y,v[1]=a*y,v[2]=c*y,v[4]=l*_,v[5]=u*_,v[6]=h*_,v[8]=m*b,v[9]=f*b,v[10]=p*b,e.setFromRotationMatrix(os),o.x=d,o.y=g,o.z=x,s}makeTranslation(t,e,o){return this.set(1,0,0,t,0,1,0,e,0,0,1,o,0,0,0,1)}makeScale(t,e,o){return this.set(t,0,0,0,0,e,0,0,0,0,o,0,0,0,0,1)}makeShear(t,e,o){return this.set(1,e,o,0,t,1,o,0,t,e,1,0,0,0,0,1)}makeRotationX(t){let e=Math.cos(t),o=Math.sin(t);return this.set(1,0,0,0,0,e,-o,0,0,o,e,0,0,0,0,1)}makeRotationY(t){let e=Math.cos(t),o=Math.sin(t);return this.set(e,0,o,0,0,1,0,0,-o,0,e,0,0,0,0,1)}makeRotationZ(t){let e=Math.cos(t),o=Math.sin(t);return this.set(e,-o,0,0,o,e,0,0,0,0,1,0,0,0,0,1)}makeRotationAxis(t,e){let o=Math.cos(e),s=Math.sin(e),i=1-o,n=t.x,a=t.y,c=t.z,l=i*n,u=i*a;return this.set(l*n+o,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+o,u*c-s*n,0,l*c-s*a,u*c+s*n,i*c*c+o,0,0,0,0,1)}makeRotationFromEuler(t){let e=this.elements,o=Math.cos(t.x),s=Math.sin(t.x),i=Math.cos(t.y),n=Math.sin(t.y),a=Math.cos(t.z),c=Math.sin(t.z),l=o*a,u=o*c,h=s*a,m=s*c;return e[0]=i*a,e[4]=-i*c,e[8]=n,e[1]=u+h*n,e[5]=l-m*n,e[9]=-s*i,e[2]=m-l*n,e[6]=h+u*n,e[10]=o*i,e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kn,t,Yn)}makePerspective(t,e,o,s){let i=this.elements,n=1/Math.tan(t/2);if(i[0]=n/e,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=n,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,s!==void 0&&s!==1/0){let a=1/(o-s);i[10]=(s+o)*a,i[14]=2*s*o*a}else i[10]=-1,i[14]=-2*o;return this}makeOrthographic(t,e,o,s,i,n){let a=this.elements,c=1/(t-e),l=1/(s-o),u=1/(i-n);return a[0]=-2*c,a[1]=0,a[2]=0,a[3]=0,a[4]=0,a[5]=-2*l,a[6]=0,a[7]=0,a[8]=0,a[9]=0,a[10]=2*u,a[11]=0,a[12]=(t+e)*c,a[13]=(o+s)*l,a[14]=(n+i)*u,a[15]=1,this}lookAt(t,e,o,s=this){s!==this&&s.copyFrom(this);let i=tr,n=Xn,a=qn,c=s.elements;return a.x=t.x-e.x,a.y=t.y-e.y,a.z=t.z-e.z,a.magnitudeSquared()===0&&(a.z=1),a.normalize(),i.copyFrom(o).cross(a),i.magnitudeSquared()===0&&(Math.abs(o.z)===1?a.x+=1e-4:a.z+=1e-4,a.normalize(),i.copyFrom(o).cross(a)),i.normalize(),n.copyFrom(a).cross(i),c[0]=i.x,c[4]=n.x,c[8]=a.x,c[1]=i.y,c[5]=n.y,c[9]=a.y,c[2]=i.z,c[6]=n.z,c[10]=a.z,s}setPosition(t,e=this){e!==this&&e.copyFrom(this);let o=e.elements;return o[12]=t.x,o[13]=t.y,o[14]=t.z,e}scale(t,e=this){e!==this&&e.copyFrom(this);let o=e.elements,s=t.x,i=t.y,n=t.z;return o[0]*=s,o[4]*=i,o[8]*=n,o[1]*=s,o[5]*=i,o[9]*=n,o[2]*=s,o[6]*=i,o[10]*=n,o[3]*=s,o[7]*=i,o[11]*=n,e}extractPosition(t){let e=this.elements;return t.set(e[12],e[13],e[14]),t}extractScale(t){let e=this.elements;return t.set(Math.sqrt(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]),Math.sqrt(e[4]*e[4]+e[5]*e[5]+e[6]*e[6]),Math.sqrt(e[8]*e[8]+e[9]*e[9]+e[10]*e[10])),t}extractBasis(t,e,o,s=this){return s!==this&&s.copyFrom(this),t.setFromMatrixColumn(s,0),e.setFromMatrixColumn(s,1),o.setFromMatrixColumn(s,2),s}makeBasis(t,e,o){return this.set(t.x,e.x,o.x,0,t.y,e.y,o.y,0,t.z,e.z,o.z,0,0,0,0,1)}extractRotation(t,e=this){let o=e.elements,s=t.elements,i=1/tr.setFromMatrixColumn(t,0).magnitude(),n=1/tr.setFromMatrixColumn(t,1).magnitude(),a=1/tr.setFromMatrixColumn(t,2).magnitude();return o[0]=s[0]*i,o[1]=s[1]*i,o[2]=s[2]*i,o[3]=0,o[4]=s[4]*n,o[5]=s[5]*n,o[6]=s[6]*n,o[7]=0,o[8]=s[8]*a,o[9]=s[9]*a,o[10]=s[10]*a,o[11]=0,o[12]=0,o[13]=0,o[14]=0,o[15]=1,e}extractForward(t){let e=this.elements,o=-e[8],s=-e[9],i=-e[10],n=1/(Math.sqrt(o*o+s*s+i*i)||1);return o*=n,s*=n,i*=n,t.set(o,s,i),t}extractRight(t){let e=this.elements,o=e[0],s=e[1],i=e[2],n=1/(Math.sqrt(o*o+s*s+i*i)||1);return o*=n,s*=n,i*=n,t.set(o,s,i),t}extractUp(t){let e=this.elements,o=e[4],s=e[5],i=e[6],n=1/(Math.sqrt(o*o+s*s+i*i)||1);return o*=n,s*=n,i*=n,t.set(o,s,i),t}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],o=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,o,s))}getMaxSingularValueSq(){let t=this.elements,e=t[0],o=t[1],s=t[2],i=t[4],n=t[5],a=t[6],c=t[8],l=t[9],u=t[10],h=e*e+o*o+s*s,m=i*i+n*n+a*a,f=c*c+l*l+u*u,p=e*i+o*n+s*a,d=e*c+o*l+s*u,g=i*c+n*l+a*u,x=p*p+d*d+g*g;if(x===0)return Math.max(h,m,f);let y=(h+m+f)/3,_=h-y,b=m-y,v=f-y,w=Math.sqrt((_*_+b*b+v*v+2*x)/6),T=_/w,A=b/w,B=v/w,D=p/w,C=d/w,F=g/w,P=T*(A*B-F*F)-D*(D*B-F*C)+C*(D*F-A*C),V=Math.max(-1,Math.min(1,P/2)),U=y+2*w*Math.cos(Math.acos(V)/3);return Math.max(U,0)}};function Yr(r,t,e){let o=r.elements,s=t.elements,i=e.elements,n=o[0],a=o[4],c=o[8],l=o[12],u=o[1],h=o[5],m=o[9],f=o[13],p=o[2],d=o[6],g=o[10],x=o[14],y=o[3],_=o[7],b=o[11],v=o[15],w=s[0],T=s[4],A=s[8],B=s[12],D=s[1],C=s[5],F=s[9],P=s[13],V=s[2],U=s[6],N=s[10],W=s[14],Be=s[3],Ce=s[7],Me=s[11],De=s[15];return i[0]=n*w+a*D+c*V+l*Be,i[4]=n*T+a*C+c*U+l*Ce,i[8]=n*A+a*F+c*N+l*Me,i[12]=n*B+a*P+c*W+l*De,i[1]=u*w+h*D+m*V+f*Be,i[5]=u*T+h*C+m*U+f*Ce,i[9]=u*A+h*F+m*N+f*Me,i[13]=u*B+h*P+m*W+f*De,i[2]=p*w+d*D+g*V+x*Be,i[6]=p*T+d*C+g*U+x*Ce,i[10]=p*A+d*F+g*N+x*Me,i[14]=p*B+d*P+g*W+x*De,i[3]=y*w+_*D+b*V+v*Be,i[7]=y*T+_*C+b*U+v*Ce,i[11]=y*A+_*F+b*N+v*Me,i[15]=y*B+_*P+b*W+v*De,e}var tr=new z,Xn=new z,qn=new z,os=new E,Kn=new z(0,0,0),Yn=new z(1,1,1),Qn=new E,Zn=new E;var Bt=class as{x=0;y=0;z=0;w=0;static get shared(){return fe.x=0,fe.y=0,fe.z=0,fe.w=1,fe}static slerpFlat(t,e,o,s,i,n,a){let c=o[s+0],l=o[s+1],u=o[s+2],h=o[s+3],m=i[n+0],f=i[n+1],p=i[n+2],d=i[n+3];if(h!==d||c!==m||l!==f||u!==p){let g=c*m+l*f+u*p+h*d;g<0&&(m=-m,f=-f,p=-p,d=-d,g=-g);let x=1-a,y=a;if(g<.9995){let _=Math.sin(a*Math.acos(g));y=_/Math.sqrt(1-g*g),x=Math.sqrt(1-_*_)-g*y,c=c*x+m*y,l=l*x+f*y,u=u*x+p*y,h=h*x+d*y}else{c=c*x+m*y,l=l*x+f*y,u=u*x+p*y,h=h*x+d*y;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}constructor(t=0,e=0,o=0,s=1){this.x=t,this.y=e,this.z=o,this.w=s}set(t,e,o,s){return this.x=t,this.y=e,this.z=o,this.w=s,this}copyFrom(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}copyTo(t){return t.x=this.x,t.y=this.y,t.z=this.z,t.w=this.w,t}clone(){return new as(this.x,this.y,this.z,this.w)}identity(){return this.x=0,this.y=0,this.z=0,this.w=1,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}setFromEuler(t,e=this){let o=t.x*.5,s=t.y*.5,i=t.z*.5,n=Math.cos(o),a=Math.cos(s),c=Math.cos(i),l=Math.sin(o),u=Math.sin(s),h=Math.sin(i);return e.x=l*a*c+n*u*h,e.y=n*u*c-l*a*h,e.z=n*a*h+l*u*c,e.w=n*a*c-l*u*h,e}setFromAxisAngle(t,e,o=this){let s=e/2,i=Math.sin(s);return o.x=t.x*i,o.y=t.y*i,o.z=t.z*i,o.w=Math.cos(s),o}setFromRotationMatrix(t,e=this){let o=t.elements;return is(e,o[0],o[4],o[8],o[1],o[5],o[9],o[2],o[6],o[10]),e}setFromScaledRotationMatrix(t,e=this){let o=t.elements,s=o[0],i=o[1],n=o[2],a=o[4],c=o[5],l=o[6],u=o[8],h=o[9],m=o[10],f=1/Math.sqrt(s*s+i*i+n*n),p=1/Math.sqrt(a*a+c*c+l*l),d=1/Math.sqrt(u*u+h*h+m*m);return s*=f,i*=f,n*=f,a*=p,c*=p,l*=p,u*=d,h*=d,m*=d,is(e,s,a,u,i,c,h,n,l,m),e}setFromUnitVectors(t,e,o=this){let i=t.x*e.x+t.y*e.y+t.z*e.z+1;return i<1e-6?(i=0,Math.abs(t.x)>Math.abs(t.z)?(o.x=-t.y,o.y=t.x,o.z=0):(o.x=0,o.y=-t.z,o.z=t.y)):(o.x=t.y*e.z-t.z*e.y,o.y=t.z*e.x-t.x*e.z,o.z=t.x*e.y-t.y*e.x),o.w=i,ns(o)}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}angleTo(t){return 2*Math.acos(Math.abs(q(this.dot(t),-1,1)))}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}magnitudeSquared(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}normalize(t=this){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);if(e===0)t.x=0,t.y=0,t.z=0,t.w=1;else{let o=1/e;t.x=this.x*o,t.y=this.y*o,t.z=this.z*o,t.w=this.w*o}return t}inverse(t=this){return this.conjugate(t)}conjugate(t=this){return t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}multiply(t,e=this){return At(this,t,e)}premultiply(t,e=this){return At(t,this,e)}slerp(t,e,o=this){if(e===0)return o!==this&&(o.x=this.x,o.y=this.y,o.z=this.z,o.w=this.w),o;if(e===1)return o.x=t.x,o.y=t.y,o.z=t.z,o.w=t.w,o;let s=this.x,i=this.y,n=this.z,a=this.w,c=t.x,l=t.y,u=t.z,h=t.w,m=s*c+i*l+n*u+a*h;m<0&&(c=-c,l=-l,u=-u,h=-h,m=-m);let f=1-e,p=e;if(m<.9995){let d=Math.acos(m),g=Math.sin(d);return f=Math.sin(f*d)/g,p=Math.sin(e*d)/g,o.x=s*f+c*p,o.y=i*f+l*p,o.z=n*f+u*p,o.w=a*f+h*p,o}return o.x=s*f+c*p,o.y=i*f+l*p,o.z=n*f+u*p,o.w=a*f+h*p,ns(o)}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}toString(){return`[@pixi/3d/math:Quaternion x=${this.x} y=${this.y} z=${this.z} w=${this.w}]`}};function is(r,t,e,o,s,i,n,a,c,l){let u=t+i+l,h;u>0?(h=.5/Math.sqrt(u+1),r.w=.25/h,r.x=(c-n)*h,r.y=(o-a)*h,r.z=(s-e)*h):t>i&&t>l?(h=2*Math.sqrt(1+t-i-l),r.w=(c-n)/h,r.x=.25*h,r.y=(e+s)/h,r.z=(o+a)/h):i>l?(h=2*Math.sqrt(1+i-t-l),r.w=(o-a)/h,r.x=(e+s)/h,r.y=.25*h,r.z=(n+c)/h):(h=2*Math.sqrt(1+l-t-i),r.w=(s-e)/h,r.x=(o+a)/h,r.y=(n+c)/h,r.z=.25*h)}function At(r,t,e){let o=r.x,s=r.y,i=r.z,n=r.w,a=t.x,c=t.y,l=t.z,u=t.w;return e.x=o*u+n*a+s*l-i*c,e.y=s*u+n*c+i*a-o*l,e.z=i*u+n*l+o*c-s*a,e.w=n*u-o*a-s*c-i*l,e}function ns(r){let t=Math.sqrt(r.x*r.x+r.y*r.y+r.z*r.z+r.w*r.w);if(t===0)r.x=0,r.y=0,r.z=0,r.w=1;else{let e=1/t;r.x*=e,r.y*=e,r.z*=e,r.w*=e}return r}var fe=new Bt;var cs=class ls{_x=0;_y=0;_z=0;_w=0;_observer;get x(){return this._x}set x(t){this._x!==t&&(this._x=t,this._observer._onUpdate(this))}get y(){return this._y}set y(t){this._y!==t&&(this._y=t,this._observer._onUpdate(this))}get z(){return this._z}set z(t){this._z!==t&&(this._z=t,this._observer._onUpdate(this))}get w(){return this._w}set w(t){this._w!==t&&(this._w=t,this._observer._onUpdate(this))}constructor(t,e=0,o=0,s=0,i=1){this._x=e,this._y=o,this._z=s,this._w=i,this._observer=t}set(t,e,o,s){return(this._x!==t||this._y!==e||this._z!==o||this._w!==s)&&(this._x=t,this._y=e,this._z=o,this._w=s,this._observer._onUpdate(this)),this}copyFrom(t){return(this._x!==t.x||this._y!==t.y||this._z!==t.z||this._w!==t.w)&&(this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._observer._onUpdate(this)),this}copyTo(t){return t.x=this._x,t.y=this._y,t.z=this._z,t.w=this._w,t}clone(t){return new ls(t??this._observer,this._x,this._y,this._z,this._w)}identity(){return this.set(0,0,0,1)}equals(t){return t.x===this._x&&t.y===this._y&&t.z===this._z&&t.w===this._w}setFromEuler(t,e=this){return e===this?(M.setFromEuler(t),this.set(M.x,M.y,M.z,M.w)):(M.setFromEuler(t,e),e)}setFromAxisAngle(t,e,o=this){return o===this?(M.setFromAxisAngle(t,e),this.set(M.x,M.y,M.z,M.w)):(M.setFromAxisAngle(t,e,o),o)}setFromRotationMatrix(t,e=this){return e===this?(M.setFromRotationMatrix(t),this.set(M.x,M.y,M.z,M.w)):(M.setFromRotationMatrix(t,e),e)}setFromScaledRotationMatrix(t,e=this){return e===this?(M.setFromScaledRotationMatrix(t),this.set(M.x,M.y,M.z,M.w)):(M.setFromScaledRotationMatrix(t,e),e)}setFromUnitVectors(t,e,o=this){return o===this?(M.setFromUnitVectors(t,e),this.set(M.x,M.y,M.z,M.w)):(M.setFromUnitVectors(t,e,o),o)}dot(t){return this._x*t.x+this._y*t.y+this._z*t.z+this._w*t.w}angleTo(t){return 2*Math.acos(Math.abs(q(this.dot(t),-1,1)))}magnitude(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}magnitudeSquared(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}normalize(t=this){let e=Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w),o,s,i,n;if(e===0)o=0,s=0,i=0,n=1;else{let a=1/e;o=this._x*a,s=this._y*a,i=this._z*a,n=this._w*a}return t===this?this.set(o,s,i,n):(t.x=o,t.y=s,t.z=i,t.w=n,t)}inverse(t=this){return this.conjugate(t)}conjugate(t=this){return t===this?this.set(-this._x,-this._y,-this._z,this._w):(t.x=-this._x,t.y=-this._y,t.z=-this._z,t.w=this._w,t)}multiply(t,e=this){return e===this?(At(this,t,M),this.set(M.x,M.y,M.z,M.w)):(At(this,t,e),e)}premultiply(t,e=this){return e===this?(At(t,this,M),this.set(M.x,M.y,M.z,M.w)):(At(t,this,e),e)}slerp(t,e,o=this){return M.set(this._x,this._y,this._z,this._w).slerp(t,e),o===this?this.set(M.x,M.y,M.z,M.w):(o.x=M.x,o.y=M.y,o.z=M.z,o.w=M.w,o)}fromArray(t,e=0){return this.set(t[e],t[e+1],t[e+2],t[e+3])}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}toString(){return`[@pixi/3d/math:ObservableQuaternion x=${this._x} y=${this._y} z=${this._z} w=${this._w}]`}},M=new Bt;var $=class er{min;max;type="box";constructor(t,e){this.min=t!==void 0?t:new z(1/0,1/0,1/0),this.max=e!==void 0?e:new z(-1/0,-1/0,-1/0)}static fromCenterSize(t,e){let o=(typeof e=="number"?e:e.x)*.5,s=(typeof e=="number"?e:e.y)*.5,i=(typeof e=="number"?e:e.z)*.5;return new er(new z(t.x-o,t.y-s,t.z-i),new z(t.x+o,t.y+s,t.z+i))}set(t,e){return this.min.copyFrom(t),this.max.copyFrom(e),this}copyFrom(t){return this.min.copyFrom(t.min),this.max.copyFrom(t.max),this}copyTo(t){return t.min.copyFrom(this.min),t.max.copyFrom(this.max),t}clone(){return new er().copyFrom(this)}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}expandByPoint(t,e=this){return e!==this&&e.copyFrom(this),e.min.min(t),e.max.max(t),e}union(t,e=this){return e!==this&&e.copyFrom(this),e.min.min(t.min),e.max.max(t.max),e}getCenter(t){return t||=new z,this.isEmpty()?t.set(0,0,0):(t.x=(this.min.x+this.max.x)*.5,t.y=(this.min.y+this.max.y)*.5,t.z=(this.min.z+this.max.z)*.5,t)}getSize(t){return t||=new z,this.isEmpty()?t.set(0,0,0):(t.x=this.max.x-this.min.x,t.y=this.max.y-this.min.y,t.z=this.max.z-this.min.z,t)}distanceToPoint(t){return Qr.copyFrom(t).clamp(this.min,this.max).distanceTo(t)}clampPoint(t,e){return e||=new z,e.copyFrom(t).clamp(this.min,this.max)}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return t.radius<0?!1:(this.clampPoint(t.center,Qr),Qr.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,o;return t.normal.x>0?(e=t.normal.x*this.min.x,o=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,o=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,o+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,o+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,o+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,o+=t.normal.z*this.min.z),e<=-t.constant&&o>=-t.constant}intersectsRay(t){return t.intersectsBox(this)}applyMatrix4(t,e=this){if(e!==this&&e.copyFrom(this),e.isEmpty())return e;let o=t.elements,s=(e.min.x+e.max.x)*.5,i=(e.min.y+e.max.y)*.5,n=(e.min.z+e.max.z)*.5,a=(e.max.x-e.min.x)*.5,c=(e.max.y-e.min.y)*.5,l=(e.max.z-e.min.z)*.5,u=o[0]*s+o[4]*i+o[8]*n+o[12],h=o[1]*s+o[5]*i+o[9]*n+o[13],m=o[2]*s+o[6]*i+o[10]*n+o[14],f=Math.abs(o[0])*a+Math.abs(o[4])*c+Math.abs(o[8])*l,p=Math.abs(o[1])*a+Math.abs(o[5])*c+Math.abs(o[9])*l,d=Math.abs(o[2])*a+Math.abs(o[6])*c+Math.abs(o[10])*l;return e.min.set(u-f,h-p,m-d),e.max.set(u+f,h+p,m+d),e}getBounds(t){return t||=new er,t.copyFrom(this)}get width(){return this.max.x-this.min.x}get height(){return this.max.y-this.min.y}get depth(){return this.max.z-this.min.z}toString(){return`[@pixi/3d/math:Box min=(${this.min.x}, ${this.min.y}, ${this.min.z}) max=(${this.max.x}, ${this.max.y}, ${this.max.z})]`}},Qr=new z;var us=class{_radians;constructor(r){this._radians=r}get x(){return this._radians._x*qt}set x(r){this._radians.x=r*H}get y(){return this._radians._y*qt}set y(r){this._radians.y=r*H}get z(){return this._radians._z*qt}set z(r){this._radians.z=r*H}set(r=0,t=r,e=r){return this._radians.set(r*H,t*H,e*H),this}copyFrom(r){return this.set(r.x,r.y,r.z)}copyTo(r){return r.set(this.x,this.y,this.z)}equals(r){return r.x===this.x&&r.y===this.y&&r.z===this.z}};var pe=class hs{_x=0;_y=0;_z=0;_observer;get x(){return this._x}set x(t){this._x!==t&&(this._x=t,this._observer._onUpdate(this))}get y(){return this._y}set y(t){this._y!==t&&(this._y=t,this._observer._onUpdate(this))}get z(){return this._z}set z(t){this._z!==t&&(this._z=t,this._observer._onUpdate(this))}constructor(t,e=0,o=0,s=0){this._x=e,this._y=o,this._z=s,this._observer=t}set(t=0,e=t,o=t){return(this._x!==t||this._y!==e||this._z!==o)&&(this._x=t,this._y=e,this._z=o,this._observer._onUpdate(this)),this}copyFrom(t){return(this._x!==t.x||this._y!==t.y||this._z!==t.z)&&(this._x=t.x,this._y=t.y,this._z=t.z,this._observer._onUpdate(this)),this}copyTo(t){return t.set(this._x,this._y,this._z),t}equals(t){return t.x===this._x&&t.y===this._y&&t.z===this._z}clone(t){return new hs(t??this._observer,this._x,this._y,this._z)}toString(){return`[@pixi/3d/math:ObservableVector3 x=${this._x} y=${this._y} z=${this._z}]`}fromArray(t,e=0){return this.set(t[e],t[e+1],t[e+2])}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t}add(t,e=this){let o=this._x+t.x,s=this._y+t.y,i=this._z+t.z;return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}subtract(t,e=this){let o=this._x-t.x,s=this._y-t.y,i=this._z-t.z;return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}multiply(t,e=this){let o=this._x*t.x,s=this._y*t.y,i=this._z*t.z;return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}multiplyScalar(t,e=this){let o=this._x*t,s=this._y*t,i=this._z*t;return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}divide(t,e=this){let o=this._x/t.x,s=this._y/t.y,i=this._z/t.z;return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}divideScalar(t,e=this){return this.multiplyScalar(1/t,e)}addScaledVector(t,e,o=this){let s=this._x+t.x*e,i=this._y+t.y*e,n=this._z+t.z*e;return o===this?this.set(s,i,n):(o.x=s,o.y=i,o.z=n,o)}negate(t=this){let e=-this._x,o=-this._y,s=-this._z;return t===this?this.set(e,o,s):(t.x=e,t.y=o,t.z=s,t)}min(t,e=this){let o=Math.min(this._x,t.x),s=Math.min(this._y,t.y),i=Math.min(this._z,t.z);return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}max(t,e=this){let o=Math.max(this._x,t.x),s=Math.max(this._y,t.y),i=Math.max(this._z,t.z);return e===this?this.set(o,s,i):(e.x=o,e.y=s,e.z=i,e)}clamp(t,e,o=this){let s=q(this._x,t.x,e.x),i=q(this._y,t.y,e.y),n=q(this._z,t.z,e.z);return o===this?this.set(s,i,n):(o.x=s,o.y=i,o.z=n,o)}normalize(t=this){let e=1/(Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)||1),o=this._x*e,s=this._y*e,i=this._z*e;return t===this?this.set(o,s,i):(t.x=o,t.y=s,t.z=i,t)}setLength(t,e=this){let o=t/(Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)||1),s=this._x*o,i=this._y*o,n=this._z*o;return e===this?this.set(s,i,n):(e.x=s,e.y=i,e.z=n,e)}magnitude(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z)}magnitudeSquared(){return this._x*this._x+this._y*this._y+this._z*this._z}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this._x-t.x,o=this._y-t.y,s=this._z-t.z;return e*e+o*o+s*s}dot(t){return this._x*t.x+this._y*t.y+this._z*t.z}angleTo(t){let e=Math.sqrt(this.magnitudeSquared()*(t.x*t.x+t.y*t.y+t.z*t.z));if(e===0)return Math.PI/2;let o=this.dot(t)/e;return Math.acos(q(o,-1,1))}cross(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.x,a=t.y,c=t.z,l=s*c-i*a,u=i*n-o*c,h=o*a-s*n;return e===this?this.set(l,u,h):(e.x=l,e.y=u,e.z=h,e)}applyMatrix3(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.elements,a=n[0]*o+n[3]*s+n[6]*i,c=n[1]*o+n[4]*s+n[7]*i,l=n[2]*o+n[5]*s+n[8]*i;return e===this?this.set(a,c,l):(e.x=a,e.y=c,e.z=l,e)}applyMatrix4(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.elements,a=1/(n[3]*o+n[7]*s+n[11]*i+n[15]),c=(n[0]*o+n[4]*s+n[8]*i+n[12])*a,l=(n[1]*o+n[5]*s+n[9]*i+n[13])*a,u=(n[2]*o+n[6]*s+n[10]*i+n[14])*a;return e===this?this.set(c,l,u):(e.x=c,e.y=l,e.z=u,e)}applyAffineMatrix4(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.elements,a=n[0]*o+n[4]*s+n[8]*i+n[12],c=n[1]*o+n[5]*s+n[9]*i+n[13],l=n[2]*o+n[6]*s+n[10]*i+n[14];return e===this?this.set(a,c,l):(e.x=a,e.y=c,e.z=l,e)}applyQuaternion(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.x,a=t.y,c=t.z,l=t.w,u=l*o+a*i-c*s,h=l*s+c*o-n*i,m=l*i+n*s-a*o,f=-n*o-a*s-c*i,p=u*l-f*n-h*c+m*a,d=h*l-f*a-m*n+u*c,g=m*l-f*c-u*a+h*n;return e===this?this.set(p,d,g):(e.x=p,e.y=d,e.z=g,e)}transformDirection(t,e=this){let o=this._x,s=this._y,i=this._z,n=t.elements,a=n[0]*o+n[4]*s+n[8]*i,c=n[1]*o+n[5]*s+n[9]*i,l=n[2]*o+n[6]*s+n[10]*i,u=1/(Math.sqrt(a*a+c*c+l*l)||1),h=a*u,m=c*u,f=l*u;return e===this?this.set(h,m,f):(e.x=h,e.y=m,e.z=f,e)}setFromSpherical(t){let e=Math.sin(t.phi)*t.radius;return this.set(e*Math.sin(t.theta),Math.cos(t.phi)*t.radius,e*Math.cos(t.theta))}setFromCylindrical(t){return this.set(t.radius*Math.sin(t.theta),t.y,t.radius*Math.cos(t.theta))}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}};function de(r,t){return typeof r=="boolean"?r:r?.[t]??!1}var Jn=new $,ta=[];function fs(r,t,e=!0){return t.makeEmpty(),ps(r,t,null,0,e),t.isEmpty()&&(t.min.set(0,0,0),t.max.set(0,0,0)),t}function ps(r,t,e,o,s){let i=r.boundsVolume;if(i){ms(i,t,e);return}let n=r.geometry;n&&ms(n.bounds3D,t,e);let a=r.children;if(a.length===0)return;let c=ta[o]??=new E;for(let l=0;l<a.length;l++){let u=a[l];s&&!u.visible||(u.updateLocalTransform(),e?c.copyFrom(e).multiply(u.localTransform):c.copyFrom(u.localTransform),ps(u,t,c,o+1,s))}}function ms(r,t,e){t.union(e?r.applyMatrix4(e,Jn):r)}var ea=new E,xe=[];function ge(r,t){let e=0,o=r.parent;for(;o;)xe[e++]=o,o=o.parent;for(let a=e;xe[a];a++)xe[a]=null;if(e===0)return t.identity();let s=xe[e-1];s._localTransformDirty&&(s.updateLocalTransform(),s._localTransformDirty=!1),t.copyFrom(s.localTransform);let i=t,n=ea;for(let a=e-2;a>=0;a--){let c=xe[a];c._localTransformDirty&&(c.updateLocalTransform(),c._localTransformDirty=!1),E.multiplyAffine(n.elements,0,i.elements,0,c.localTransform.elements,0);let l=i;i=n,n=l}return i!==t&&t.copyFrom(i),t}var ra=0,Zr=new E,ye=new z,Jr=new E,to=new Bt,eo=new Bt,oa={x:0,y:1,z:0},rr=new z,kt=new E,ds=new z,sa=new z,or=new E,_e=new E,ro=new z,xs=new z,gs=new Bt,mt=new $;function Vt(r,t,e){let o=Math.sign(e)||1;return t!==0?r/t*o:o}function ys(r,t){return r===null?!1:r===t||t instanceof RegExp&&t.test(r)}var ia={children:!0,hitVolume:!0,parent:!0,width:!0,height:!0,depth:!0},_s=class extends Xt{uid=ra++;label=null;rotationDirty=!1;localTransform=new E;worldTransform=new E;_position=new pe(this,0,0,0);_scale=new pe(this,1,1,1);_rotation=new pe(this,0,0,0);_quaternion=new cs(this,0,0,0,1);_angle=null;_origin=null;children=[];parent=null;_view3d=null;boundsVolume=null;destroyed=!1;didChange=!1;_worldTransformDirty=!0;_worldVisibleDirty=!0;_localTransformDirty=!1;_visible=1;_worldVisible=1;_updateTick=-1;_relativeSceneDepth=0;_storeDirty=!1;_worldTransformId=0;_lookAtForwardIsPositiveZ=!0;constructor(r={}){super(),Pr(this,r,ia);let{children:t,hitVolume:e,width:o,height:s,depth:i,parent:n}=r;if(t)for(let a=0;a<t.length;a++)this.addChild(t[a]);e!==void 0&&(this.hitVolume=e),o!==void 0&&(this.width=o),s!==void 0&&(this.height=s),i!==void 0&&(this.depth=i),n?.addChild(this)}get position(){return this._position}set position(r){this._position.copyFrom(r)}get scale(){return this._scale}set scale(r){typeof r=="number"?this._scale.set(r):this._scale.copyFrom(r)}get rotation(){return this._rotation}set rotation(r){this._rotation.copyFrom(r),this.rotationDirty||this._onUpdate(this._rotation)}get angle(){return this._angle??=new us(this._rotation)}set angle(r){this._rotation.set(r.x*H,r.y*H,r.z*H),this.rotationDirty||this._onUpdate(this._rotation)}get quaternion(){return this._quaternion}set quaternion(r){this._quaternion.copyFrom(r),this.rotationDirty&&this._onUpdate(this._quaternion)}get origin(){return this._origin??=new pe(this,0,0,0)}set origin(r){let t=this.origin;typeof r=="number"?t.set(r):t.copyFrom(r)}get x(){return this._position._x}set x(r){this._position.x=r}get y(){return this._position._y}set y(r){this._position.y=r}get z(){return this._position._z}set z(r){this._position.z=r}addChild(...r){if(r.length>1){for(let e=0;e<r.length;e++)this.addChild(r[e]);return r[0]}let t=r[0];return t.parent===this?(this.children.splice(this.children.indexOf(t),1),this.children.push(t),t):(t.parent&&t.parent.removeChild(t),this.children.push(t),t._worldTransformDirty=!0,t._worldVisibleDirty=!0,t.didChange=!0,t.parent=this,this._view3d&&this._view3d._attach(t),this.emit("childAdded",t,this,this.children.length-1),t.emit("added",this),t)}removeChild(...r){if(r.length>1){for(let o=0;o<r.length;o++)this.removeChild(r[o]);return r[0]}let t=r[0],e=this.children.indexOf(t);return e>-1&&(this.children.splice(e,1),t._view3d&&t._view3d._detach(t),t.parent=null,this.emit("childRemoved",t,this,e),t.emit("removed",this)),t}removeChildren(r=0,t){let e=t??this.children.length,o=e-r,s=[];if(o>0&&o<=e){for(let i=e-1;i>=r;i--){let n=this.children[i];n&&(s.push(n),n._view3d&&n._view3d._detach(n),n.parent=null)}this.children.splice(r,o);for(let i=0;i<s.length;i++){let n=s[i];this.emit("childRemoved",n,this,i),n.emit("removed",this)}return s}else if(o===0&&this.children.length===0)return s;throw new RangeError("removeChildren: numeric values are outside the acceptable range.")}removeChildAt(r){let t=this.getChildAt(r);return this.removeChild(t)}getChildAt(r){if(r<0||r>=this.children.length)throw new Error(`getChildAt: Index (${r}) does not exist.`);return this.children[r]}getChildIndex(r){let t=this.children.indexOf(r);if(t===-1)throw new Error("getChildIndex: The supplied Container3D must be a child of the caller.");return t}setChildIndex(r,t){if(t<0||t>=this.children.length)throw new Error(`setChildIndex: The index ${t} supplied is out of bounds ${this.children.length}.`);this.getChildIndex(r),this.addChildAt(r,t)}addChildAt(r,t){let{children:e}=this;if(t<0||t>e.length)throw new Error(`addChildAt: The index ${t} supplied is out of bounds ${e.length}.`);let o=r.parent===this;if(r.parent)if(o){let s=e.indexOf(r);if(s===t)return r;e.splice(s,1)}else r.parent.removeChild(r);return t===e.length?e.push(r):e.splice(t,0,r),o||(r._worldTransformDirty=!0,r._worldVisibleDirty=!0,r.didChange=!0,r.parent=this,this._view3d&&this._view3d._attach(r),this.emit("childAdded",r,this,t),r.emit("added",this)),r}swapChildren(r,t){if(r===t)return;let e=this.getChildIndex(r),o=this.getChildIndex(t);this.children[e]=t,this.children[o]=r}getChildByLabel(r,t=!1){let e=this.children;for(let o=0;o<e.length;o++)if(ys(e[o].label,r))return e[o];if(t)for(let o=0;o<e.length;o++){let s=e[o].getChildByLabel(r,!0);if(s)return s}return null}getChildrenByLabel(r,t=!1,e=[]){let o=this.children;for(let s=0;s<o.length;s++)ys(o[s].label,r)&&e.push(o[s]);if(t)for(let s=0;s<o.length;s++)o[s].getChildrenByLabel(r,!0,e);return e}traverse(r){let t=this.children,e=t.length;r(this);for(let o=0;o<e&&o<t.length;){let s=t[o],i=t[o+1];s.traverse(r),t[o]===i?e--:o++}}removeFromParent(){this.parent?.removeChild(this)}reparentChild(...r){if(r.length===1)return this.reparentChildAt(r[0],this.children.length);for(let t=0;t<r.length;t++)this.reparentChildAt(r[t],this.children.length);return r[0]}reparentChildAt(r,t){return r.parent===this?(this.setChildIndex(r,t),r):(ge(r,or),r._localTransformDirty&&(r.updateLocalTransform(),r._localTransformDirty=!1),or.multiply(r.localTransform),r.removeFromParent(),this.addChildAt(r,t),ge(this,_e),this._localTransformDirty&&(this.updateLocalTransform(),this._localTransformDirty=!1),_e.multiply(this.localTransform),_e.getInverse(_e),or.premultiply(_e),or.decompose(ro,gs,xs),r.scale.copyFrom(xs),r.quaternion.copyFrom(gs),r._origin!==null&&(r.updateLocalTransform(),ro.subtract(r._getOriginOffset(rr))),r.position.copyFrom(ro),r)}replaceChild(r,t){let e=this.getChildIndex(r);this.addChildAt(t,e),t.scale.copyFrom(r.scale),t.rotation.copyFrom(r.rotation),t.quaternion.copyFrom(r.quaternion),t.rotationDirty=r.rotationDirty;let o=t.position.copyFrom(r.position);r._origin!==null&&(r.updateLocalTransform(),o.add(r._getOriginOffset(rr))),t._origin!==null&&(t.updateLocalTransform(),o.subtract(t._getOriginOffset(rr))),this.removeChild(r)}updateLocalTransform(){let r=this._quaternion;if(this.rotationDirty){this.rotationDirty=!1;let v=this._rotation._x,w=this._rotation._y,T=this._rotation._z,A=Math.cos(v/2),B=Math.cos(w/2),D=Math.cos(T/2),C=Math.sin(v/2),F=Math.sin(w/2),P=Math.sin(T/2);r._x=C*B*D+A*F*P,r._y=A*F*D-C*B*P,r._z=A*B*P+C*F*D,r._w=A*B*D-C*F*P}let t=r._x,e=r._y,o=r._z,s=r._w,i=t+t,n=e+e,a=o+o,c=t*i,l=t*n,u=t*a,h=e*n,m=e*a,f=o*a,p=s*i,d=s*n,g=s*a,x=this.localTransform.elements,y=this._scale._x,_=this._scale._y,b=this._scale._z;x[0]=(1-(h+f))*y,x[1]=(l+g)*y,x[2]=(u-d)*y,x[4]=(l-g)*_,x[5]=(1-(c+f))*_,x[6]=(m+p)*_,x[8]=(u+d)*b,x[9]=(m-p)*b,x[10]=(1-(c+h))*b,x[12]=this._position._x,x[13]=this._position._y,x[14]=this._position._z,this._origin!==null&&this._addOriginOffset()}_addOriginOffset(){let r=this._getOriginOffset(rr),t=this.localTransform.elements;t[12]+=r.x,t[13]+=r.y,t[14]+=r.z}_getOriginOffset(r){let t=this.localTransform.elements,e=this._origin,o=e._x,s=e._y,i=e._z;return r.x=o-(t[0]*o+t[4]*s+t[8]*i),r.y=s-(t[1]*o+t[5]*s+t[9]*i),r.z=i-(t[2]*o+t[6]*s+t[10]*i),r}getLocalBounds(r=new $){return fs(this,r)}get width(){return Math.abs(this._scale._x*this.getLocalBounds(mt).width)}set width(r){this._scale.x=Vt(r,this.getLocalBounds(mt).width,this._scale._x)}get height(){return Math.abs(this._scale._y*this.getLocalBounds(mt).height)}set height(r){this._scale.y=Vt(r,this.getLocalBounds(mt).height,this._scale._y)}get depth(){return Math.abs(this._scale._z*this.getLocalBounds(mt).depth)}set depth(r){this._scale.z=Vt(r,this.getLocalBounds(mt).depth,this._scale._z)}getSize(r={width:0,height:0,depth:0}){let t=this.getLocalBounds(mt);return r.width=Math.abs(this._scale._x*t.width),r.height=Math.abs(this._scale._y*t.height),r.depth=Math.abs(this._scale._z*t.depth),r}setSize(r,t,e){let o;typeof r=="object"?(o=r.width,t=r.height??o,e=r.depth??o):(o=r,t??=o,e??=o);let s=this.getLocalBounds(mt),i=this._scale;i.set(Vt(o,s.width,i._x),Vt(t,s.height,i._y),Vt(e,s.depth,i._z))}lookAt(r,t=oa){ge(this,Zr.identity()),ye.copyFrom(this.position),this._origin!==null&&ye.add(this._origin),ye.applyAffineMatrix4(Zr),this._lookAtForwardIsPositiveZ?Jr.lookAt(r,ye,t):Jr.lookAt(ye,r,t),to.setFromRotationMatrix(Jr),this.parent&&(eo.setFromScaledRotationMatrix(Zr),eo.inverse(),to.premultiply(eo)),this.quaternion.copyFrom(to)}getGlobalTransform(r=new E,t=!1){return t?r.copyFrom(this.worldTransform):(ge(this,r),this._localTransformDirty&&(this.updateLocalTransform(),this._localTransformDirty=!1),r.multiply(this.localTransform))}toGlobal(r,t,e=!1){return t??=new z,this.getGlobalTransform(kt,e),ds.copyFrom(r).applyAffineMatrix4(kt,t),t}toLocal(r,t,e,o=!1){return e??=new z,t&&(r=t.toGlobal(r,sa,o)),this.getGlobalTransform(kt,o),kt.getInverse(kt),ds.copyFrom(r).applyAffineMatrix4(kt,e),e}getGlobalPosition(r=new z,t=!1){return this.parent?this.parent.toGlobal(this.position,r,t):r.copyFrom(this.position)}logHierarchy(r=0){let t="  ".repeat(r),e=this.constructor.name,o=this.label?` "${this.label}"`:"";console.log(`${t}${e}${o}`);for(let s of this.children)s.logHierarchy(r+1)}get visible(){return!!this._visible}set visible(r){let t=r?1:0;this._visible!==t&&(this._visible=t,this._worldVisibleDirty=!0,this.didChange||(this.didChange=!0,this._view3d?._onChildUpdate(this)),this.emit("visibleChanged",r))}get worldVisible(){return this._worldVisible}get view3d(){return this._view3d}_onUpdate(r){r&&(r===this._rotation?this.rotationDirty=!0:r===this._quaternion&&(this.rotationDirty=!1)),this._localTransformDirty=!0,this._worldTransformDirty=!0,!this.didChange&&(this.didChange=!0,this._view3d&&this._view3d._onChildUpdate(this))}unload(){let r=this.children;for(let t=0;t<r.length;t++)r[t].unload()}_storeWorldTransform(){}_storeWorldVisible(){}destroy(r){if(this.destroyed)return;this.destroyed=!0;let t=de(r,"children"),e=t?this.children.slice():null;if(this.removeChildren(0,this.children.length),this.removeFromParent(),this.emit("destroyed",this),this.removeAllListeners(),t&&e)for(let o=0;o<e.length;o++)e[o].destroy(r);this.parent=null,this._view3d=null}};var na=class{_bitsByName=Object.assign(Object.create(null),{shadow:1,opaque:2,transparent:4,background:8,transmission:16});_nextBit=256;getOrAllocate(r,t){let e=this._bitsByName[r];if(e!==void 0)return t!==void 0&&t!==e&&L(`[@pixi/3d] pass "${r}" already registered with bit ${e}; ignoring explicit bit ${t}.`),e;let o=t??this._nextBit;return t===void 0&&(this._nextBit<<=1),this._bitsByName[r]=o,o}get(r){return this._bitsByName[r]}nameOf(r){return Object.keys(this._bitsByName).find(t=>this._bitsByName[t]===r)}},Ct=new na;function bs(r){return r.bindGroups.map(t=>typeof t=="string"?{name:t,ubo:!1}:{name:t.name,ubo:t.ubo??!1})}var oo=new Map;function vs(r){return r._contentSnapshot??=JSON.stringify(r,(t,e)=>t.startsWith("_")?void 0:e)}function so(r){if(r._identityChecked)return;let t=oo.get(r.name);if(t===void 0||t===r){oo.set(r.name,r),r._identityChecked=!0;return}if(vs(t)===vs(r)){oo.set(r.name,r),r._identityChecked=!0;return}throw new Error(`[bitRegistry] Two different shader bits share the name '${r.name}'. Bit names are shader-cache identities, so this would silently serve one bit's compiled shader for the other. Rename one of them \u2014 or, if you didn't define a second '${r.name}', two copies of a module/library are loaded.`)}var aa=[{name:"global",ubo:!0},{name:"camera",ubo:!1},{name:"batch",ubo:!1}];function ws(r){return r.ubo?`\`{ name: '${r.name}', ubo: true }\``:`\`'${r.name}'\``}function Ed(r,t){let e=bs(t);for(let o of aa){let{name:s,ubo:i}=o,n=e.find(c=>c.name===s),a=r.find(c=>c.bindings?.[s]);if(a&&!n)throw new Error(`The shader bit '${a.name}' declares the '${s}' bind group, but the shader template doesn't list it. Add ${ws(o)} to the template's \`bindGroups\`.`);if(s==="camera"&&n&&!a)throw new Error("The shader template lists a 'camera' bind group but no bit declares it. Leave `includeCamera` on (the default), or list `cameraBit` in the descriptor.");if(n&&n.ubo!==i)throw new Error(`The shader template lists the '${s}' bind group ${i?"without":"with"} \`ubo: true\`. List it as ${ws(o)} in \`bindGroups\`, because the engine binds '${s}' as ${i?"one uniform block":"plain uniforms"} on WebGL.`)}}var ca=/^[a-z][A-Za-z0-9]*$/,la=new Set(["const uniform buffer shared coherent volatile restrict readonly writeonly layout centroid flat smooth patch sample invariant precise break continue do for while switch case default if else in out inout int void bool true false float discard return vec2 vec3 vec4 ivec2 ivec3 ivec4 bvec2 bvec3 bvec4 uint uvec2 uvec3 uvec4 mat2 mat3 mat4 mat2x2 mat2x3 mat2x4 mat3x2 mat3x3 mat3x4 mat4x2 mat4x3 mat4x4 lowp mediump highp precision sampler2D sampler2DShadow sampler2DArray sampler2DArrayShadow isampler2D isampler2DArray usampler2D usampler2DArray sampler2DMS isampler2DMS usampler2DMS sampler2DMSArray isampler2DMSArray usampler2DMSArray sampler3D isampler3D usampler3D samplerCube samplerCubeShadow isamplerCube usamplerCube samplerCubeArray samplerCubeArrayShadow isamplerCubeArray usamplerCubeArray samplerBuffer isamplerBuffer usamplerBuffer image2D iimage2D uimage2D image2DArray iimage2DArray uimage2DArray image3D iimage3D uimage3D imageCube iimageCube uimageCube imageCubeArray iimageCubeArray uimageCubeArray imageBuffer iimageBuffer uimageBuffer struct","attribute varying noperspective subroutine common partition active asm class union enum typedef template this resource goto inline noinline public static extern external interface long short half fixed unsigned superp double input output hvec2 hvec3 hvec4 fvec2 fvec3 fvec4 dvec2 dvec3 dvec4 dmat2 dmat3 dmat4 dmat2x2 dmat2x3 dmat2x4 dmat3x2 dmat3x3 dmat3x4 dmat4x2 dmat4x3 dmat4x4 filter sizeof cast namespace using sampler1D sampler1DShadow sampler1DArray sampler1DArrayShadow isampler1D isampler1DArray usampler1D usampler1DArray sampler2DRect sampler2DRectShadow isampler2DRect usampler2DRect sampler3DRect image1D iimage1D uimage1D image1DArray iimage1DArray uimage1DArray image2DRect iimage2DRect uimage2DRect image2DMS iimage2DMS uimage2DMS image2DMSArray iimage2DMSArray uimage2DMSArray","alias break case const continue continuing default diagnostic discard else enable false fn for if let loop override requires return struct switch true var while","abstract active alignas alignof as asm async attribute auto await become cast catch class coherent common compile concept consteval constexpr constinit crate debugger decltype delete demote do enum explicit export extends extern external fallthrough filter final finally friend from fxgroup get goto groupshared highp impl implements import inline instanceof interface layout lowp macro match mediump meta mod module move mut mutable namespace new nil noexcept noinline nointerpolation noncoherent noperspective null nullptr of operator package packoffset partition pass patch pixelfragment precise precision premerge priv protected pub public readonly ref regardless register require resource restrict self set shared sizeof smooth snorm static std subroutine super target template this throw trait try type typedef typeid typename typeof union unless unorm unsafe unsized use using varying virtual volatile wgsl where with writeonly yield"].join(" ").split(" "));function sr(r,t){if(!ca.test(r))throw new Error(`${t}: '${r}' can't name a fragment output. Start it with a lowercase letter and use only letters and digits, such as "velocity" or "objectId".`);if(la.has(r))throw new Error(`${t}: '${r}' can't name a fragment output, because WGSL or GLSL reserves the word. Pick another name, such as one with a prefix.`)}var Ot=Object.freeze(["color"]);function Id(r){let t=Object.create(null),e=Object.create(null);for(let o of r)if(o.outputs)for(let[s,i]of Object.entries(o.outputs)){let n=t[s];if(n===void 0)sr(s,`Bit '${o.name}'`),t[s]=i,e[s]=o.name;else if(n!==i)throw new Error(`[collectFragmentOutputs] Output "${s}" is "${n}" in bit "${e[s]}" and "${i}" in bit "${o.name}". Bits that share an output must agree on its type.`)}return t}var ua=0,Ts=new WeakMap,be=class{bitsGpu;bitsGl;template;overrides;outputLocations;includeGlobal;includeCamera;keyGpu;keyGl;constructor(r){this.bitsGpu=r.bitsGpu??[],this.bitsGl=r.bitsGl??[],this.template=r.template,this.overrides=r.overrides,this.outputLocations=r.outputLocations??Ot,this.includeGlobal=r.includeGlobal,this.includeCamera=r.includeCamera,this._updateKeys()}update(r){return this.bitsGpu=r.bitsGpu??[],this.bitsGl=r.bitsGl??[],this.template=r.template,this.overrides=r.overrides,this.outputLocations=r.outputLocations??Ot,this.includeGlobal=r.includeGlobal,this.includeCamera=r.includeCamera,this._updateKeys(),this}_updateKeys(){for(let e=0;e<this.bitsGpu.length;e++)so(this.bitsGpu[e]);for(let e=0;e<this.bitsGl.length;e++)so(this.bitsGl[e]);let r=this.bitsGpu.map(e=>e.name).join("|"),t=this.bitsGl.map(e=>e.name).join("|");if(this.overrides){let e=Object.entries(this.overrides).map(([o,s])=>`${o}=${s}`).join(",");r+=`[${e}]`,t+=`[${e}]`}if(this.outputLocations!==Ot){let e=Ts.get(this.outputLocations);e===void 0&&(e=`|out:${this.outputLocations.join(",")}`,Ts.set(this.outputLocations,e)),r+=e,t+=e}if(this.template){let e=this.template._uid??=ua++;r+=`|tpl:${e}`,t+=`|tpl:${e}`}this.keyGpu=r,this.keyGl=t}};function ir(r){return{shaderDescriptor:r.shaderDescriptor===void 0?void 0:r.shaderDescriptor instanceof be?r.shaderDescriptor:new be(r.shaderDescriptor),state:r.state,topology:r.topology}}var Ss=class{shader;mergedShader=null;state;topology;batchKey=0;lastGeometryUid=-1;lastMaterialUid=-1;constructor(r,t,e){this.shader=r,this.state=t,this.topology=e}isStaleFor(r){return this.shader._destroyed||this.lastGeometryUid!==r.geometry.uid||this.lastMaterialUid!==r.material.uid}claimBuiltFrom(r){this.lastGeometryUid=r.geometry.uid,this.lastMaterialUid=r.material.uid}};function nr(r,t){r.blendMode=t.blendMode,r.polygonOffset=t.polygonOffset,r.data=t.data}var Ms=4294967296,As=4095,ha=4096,ma=1<<24,fa=65535,pa=2**40,da=255,Ds=2**48,xa=15,ga=Ds*16,ya=8,Bs=new Map,_a=0;function ba(r){let t=Bs.get(r);return t===void 0&&(t=_a++,Bs.set(r,t)),t}var Cs=[];function Yd(r,t){let e=Math.floor(r/Ms),o=Cs[e];return o||(o=Cs[e]=new ot,nr(o,t)),o}function Fs(r,t,e){let o=ba(e),s=r.geometry,i=s._geometryAtlasAllocation;t.batchKey=o*Ms+s.uid;let n=i?i.atlas.uid<<ya|s.uid&255:s.uid,a=r.material;r._sortKey=(a.alphaMode==="mask"?ga:0)+Math.min(a._textures.length,xa)*Ds+(o&da)*pa+(a._textureSetId&fa)*ma+(n&As)*ha+(a.uid&As)}var zs=Object.keys({opaque:!0,transmission:!0,transparent:!0}),Ps=new WeakSet;function Es(r){if(Ps.has(r))return;let{name:t,bits:e}=r;if(sr(t,"SceneOutput"),t==="color")throw new Error("SceneOutput: 'color' is the scene colour's own output. Give the output another name.");for(let o in e){let s=e[o],i=s.outputs?.[t];if(!i)throw new Error(`SceneOutput '${t}': bit '${s.name}' for the ${o} pass doesn't declare it. Add \`${t}\` to the bit's \`outputs\`.`);if(o==="transparent"&&i!=="vec4<f32>"&&!r.format.includes("int"))throw new Error(`SceneOutput '${t}': bit '${s.name}' for the transparent pass writes it as ${i}. A blended surface blends what it writes, and WebGPU's blend reads the alpha, so write a float output as vec4<f32>, or give the output an integer format, which never blends.`)}Ps.add(r)}function Gs(r,t){if(r===t)return!0;if(r.name!==t.name||r.format!==t.format)return!1;let e=r.clearValue,o=t.clearValue;if(e!==o&&(!e||!o||e[0]!==o[0]||e[1]!==o[1]||e[2]!==o[2]||e[3]!==o[3]))return!1;for(let s=0;s<zs.length;s++){let i=zs[s];if(r.bits?.[i]?.name!==t.bits?.[i]?.name)return!1}return!0}function ex(r,t=[]){let e=[],o=(s,i)=>{Es(s);let n=e.find(a=>a.name===s.name);if(!(n&&Gs(n,s))){if(n)throw new Error(`${i} uses a scene output named '${s.name}', and another pass uses a different one with that name. Share one definition between them, or rename one.`);e.push(s)}};for(let s=0;s<r.length;s++){let i=r[s],n=i.enabled?i.requiredOutputs:void 0;if(n)for(let a=0;a<n.length;a++)o(n[a],i.constructor.name)}for(let s=0;s<t.length;s++)o(t[s],"createDefaultGraph3D's `sceneOutputs`");return e.sort((s,i)=>s.name<i.name?-1:s.name>i.name?1:0)}function Ls(r,t){let e=[];for(let o=0;o<r.length;o++){let s=r[o].bits?.[t];s&&e.push(s)}return e}function rx(r,t,e){if(!t||e)return;let o=t.materialBits;for(let s=0;s<o.length;s++)r.push(o[s]);return t.outputLocations}var Mt={NONE:0,SHADOW:1,OPAQUE:2,TRANSPARENT:4,BACKGROUND:8,TRANSMISSION:16,BLENDED_REFRACTION:32,MATERIAL_PASS_MASK:54},Rs=class{name;description;bit=0;pipe;descriptor;camera;_updatesViewKey=!0;attachedOutputs;materialBits;outputLocations;constructor(r){this.name=r.name,this.description=r.description,this.bit=Ct.getOrAllocate(r.name,r.bit),this.descriptor=r.descriptor?ir(r.descriptor):void 0,this.camera=r.camera??null,this.attachedOutputs=r.attachedOutputs??[],this.materialBits=Ls(this.attachedOutputs,this.name),this.outputLocations=this.attachedOutputs.length>0?["color",...this.attachedOutputs.map(t=>t.name)]:Ot,this.pipe=r.renderer.renderPipes.view3d}_writeTarget(r){r.writeColor(r.targetColor);for(let t=0;t<this.attachedOutputs.length;t++)r.writeColor(r.getSceneOutput(this.attachedOutputs[t]));r.writeDepth(r.targetDepth)}setup(r){}prepare(r){}render(r){}onRenderableDirty(r,t,e){let o=this.bit,s=t.drawLists[o],i=r.material;e||!this._updatesViewKey?s.drawDirtyId++:(s.move(r),t._editsPending=!0);let n=i._passes[o],a=this.descriptor,c=n&&n.shaderDescriptor||a&&a.shaderDescriptor;if(c){let u=r._passCache[o];if(!u||u.isStaleFor(r)){let h=this.pipe.renderer.material3d.compileShader(c,r,t),m=n&&n.state||a&&a.state||i.state,f=n&&n.topology||a&&a.topology||i.topology||r.geometry.topology;u?(u.shader=h,u.mergedShader=null,u.state=m,u.topology=f,u.claimBuiltFrom(r)):(r._passCache[o]=new Ss(h,m,f)).claimBuiltFrom(r)}}let l=r._passCache[o];l&&(Fs(r,l,this.pipe.renderer.material3d.computeBatchKey(r,o)),this._updatesViewKey&&s.view.updateKey(r.uid,r._sortKey))}destroy(){}};var Is=class Us{center;radius=0;type="sphere";constructor(t,e=-1){this.center=t!==void 0?t:new z,this.radius=e}set(t,e){return this.center.copyFrom(t),this.radius=e,this}setFromBox(t){if(t.isEmpty())return this.makeEmpty();let{min:e,max:o}=t;this.center.set((e.x+o.x)*.5,(e.y+o.y)*.5,(e.z+o.z)*.5);let s=o.x-e.x,i=o.y-e.y,n=o.z-e.z;return this.radius=.5*Math.sqrt(s*s+i*i+n*n),this}copyFrom(t){return this.center.copyFrom(t.center),this.radius=t.radius,this}copyTo(t){return t.center.copyFrom(this.center),t.radius=this.radius,t}clone(){return new Us().copyFrom(this)}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}isEmpty(){return this.radius<0}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}distanceToPoint(t){return this.center.distanceTo(t)-this.radius}containsPoint(t){return this.center.distanceToSquared(t)<=this.radius*this.radius}intersectsBox(t){return t.intersectsSphere(this)}intersectsSphere(t){if(this.radius<0||t.radius<0)return!1;let e=this.radius+t.radius;return this.center.distanceToSquared(t.center)<=e*e}intersectsPlane(t){return this.radius<0?!1:Math.abs(t.distanceToPoint(this.center))<=this.radius}intersectsRay(t){return t.intersectsSphere(this)}applyMatrix4(t,e=this){return e!==this&&e.copyFrom(this),e.isEmpty()||(e.center.applyAffineMatrix4(t),e.radius=e.radius*t.getMaxScaleOnAxis()),e}getBounds(t){return t||=new $,this.isEmpty()?t.makeEmpty():(t.min.set(this.center.x-this.radius,this.center.y-this.radius,this.center.z-this.radius),t.max.set(this.center.x+this.radius,this.center.y+this.radius,this.center.z+this.radius),t)}toString(){return`[@pixi/3d/math:Sphere center=(${this.center.x}, ${this.center.y}, ${this.center.z}) radius=${this.radius}]`}};var ks=class{items=[];_indexKey;constructor(r){this._indexKey=r}add(r){r[this._indexKey]=this.items.length,this.items.push(r)}remove(r){let t=r[this._indexKey];if(t>-1){let e=this.items.length-1,o=this.items[e];this.items[t]=o,o[this._indexKey]=t,this.items.length=e,r[this._indexKey]=-1}}clear(){for(let r=0;r<this.items.length;r++)this.items[r][this._indexKey]=-1;this.items.length=0}};function va(r){if(r)return ArrayBuffer.isView(r)?{data:r}:{data:r.buffer.data,format:r.format}}function wa(r,t,e,o,s=!1){let i=va(r);if(!i)return;if(i.format)return{data:i.data,size:wt(i.format).size,format:i.format};if(!o&&!(i.data instanceof Float32Array))throw new Error(`[Geometry3D] ${t} got ${i.data.constructor.name} data, which could be normalized or raw integers. Pass a Float32Array, or an Attribute whose format says which.`);let n=Sa(i.data,e,o!=="int",s);return{data:n.data,size:n.size,format:Aa(n.data,n.size,n.normalized)}}function Ta(r){let t=r.constructor,e=r.length/3,o=new t(e*4);for(let s=0;s<e;s++){let i=s*3,n=s*4;o[n]=r[i],o[n+1]=r[i+1],o[n+2]=r[i+2]}return o}function Sa(r,t,e,o){if(o&&r instanceof Float32Array){let s=r.length/t,i=t===3?4:t,n=new Int16Array(s*i);for(let a=0;a<s;a++){let c=a*t,l=a*i;for(let u=0;u<t;u++){let h=r[c+u];n[l+u]=(h<-1?-1:h>1?1:h)*32767}}return{data:n,size:i,normalized:!0}}return t===3&&!(r instanceof Float32Array)?{data:Ta(r),size:4,normalized:e}:{data:r,size:t,normalized:e}}function bx(r){let t=1/0,e=1/0,o=1/0,s=-1/0,i=-1/0,n=-1/0;for(let a=0;a<r.length;a+=3){let c=r[a],l=r[a+1],u=r[a+2];c<t&&(t=c),l<e&&(e=l),u<o&&(o=u),c>s&&(s=c),l>i&&(i=l),u>n&&(n=u)}return new $(new z(t,e,o),new z(s,i,n))}function Aa(r,t,e){if(r instanceof Float32Array)return t===1?"float32":t===2?"float32x2":t===3?"float32x3":"float32x4";let o=t===3?"x4":`x${t}`;if(e){if(r instanceof Int8Array)return`snorm8${o}`;if(r instanceof Uint8Array)return`unorm8${o}`;if(r instanceof Int16Array)return`snorm16${o}`;if(r instanceof Uint16Array)return`unorm16${o}`}else{if(r instanceof Int8Array)return`sint8${o}`;if(r instanceof Uint8Array)return`uint8${o}`;if(r instanceof Int16Array)return`sint16${o}`;if(r instanceof Uint16Array)return`uint16${o}`;if(r instanceof Int32Array)return`sint32${o}`;if(r instanceof Uint32Array)return`uint32${o}`}return"float32x4"}function vx(r,t){let e=[],o=(m,f,p,d,g)=>{let x=wa(m,f,p,d,g);x&&e.push({data:x.data,attribute:f,size:x.size,bytesPerElement:x.data.BYTES_PER_ELEMENT,format:x.format})};o(r.positions,"aPosition",3),o(r.uvs,"aUV",2),o(r.normals,"aNormal",3,"norm",r.quantizeNormals??!0),o(r.tangents,"aTangent",4,"norm",r.quantizeTangents??!0),o(r.joints,"aJoints",4,"int"),o(r.weights,"aWeights",4,"norm"),o(r.colors,"aColor",4,"norm"),o(r.colors1,"aColor1",4,"norm");let s=0,i=[];for(let m=0;m<e.length;m++){let f=e[m];s=ve(s),i.push(s),s+=f.size*f.bytesPerElement}s=ve(s);let n;for(let m=0;m<e.length;m++)if(e[m].attribute==="aPosition"){n=e[m];break}let a=n.data.length/n.size,c=s*a,l=new ArrayBuffer(c),u={},h=new Pt({data:new Uint8Array(l),label:"interleaved-mesh-buffer",shrinkToFit:t,usage:I.VERTEX|I.COPY_DST});for(let m=0;m<e.length;m++){let f=e[m],{data:p,attribute:d,size:g,bytesPerElement:x}=f,y=i[m],_=p.constructor,b=new _(l),v=s/x,w=y/x;if(g===2)for(let T=0;T<a;T++){let A=T*v+w,B=T*2;b[A]=p[B],b[A+1]=p[B+1]}else if(g===3)for(let T=0;T<a;T++){let A=T*v+w,B=T*3;b[A]=p[B],b[A+1]=p[B+1],b[A+2]=p[B+2]}else if(g===4)for(let T=0;T<a;T++){let A=T*v+w,B=T*4;b[A]=p[B],b[A+1]=p[B+1],b[A+2]=p[B+2],b[A+3]=p[B+3]}else for(let T=0;T<a;T++){let A=T*v+w,B=T*g;for(let D=0;D<g;D++)b[A+D]=p[B+D]}u[d]={buffer:h,format:f.format,stride:s,offset:y}}return u}function Ba(r){for(let t in r){let e=r[t];if(e.instance)continue;let o=e.stride;if(o)return e.buffer.data.byteLength/o}return 0}function wx(r,t,e){if(!r){let o=Ba(t);if(o===0)return;r=o>65536?new Uint32Array(o):new Uint16Array(o);for(let s=0;s<o;s++)r[s]=s}return r instanceof Uint16Array&&r.byteLength%4!==0&&(r=new Uint32Array(r)),new Pt({data:r,label:"index-mesh-buffer",shrinkToFit:e,usage:I.INDEX|I.COPY_DST})}function ve(r){return r+3&-4}var Vs=new Map,Ca=0;function io(r){let t=2166136261,e=2654435769;for(let i=0;i<r.length;i++){let n=r[i].source.uid;t=Math.imul(t^n,16777619),e=Math.imul(e+n,2246822507),e^=e>>>13}let o=(e>>>11)*4294967296+(t>>>0),s=Vs.get(o);return s===void 0&&(s=Ca++,Vs.set(o,s)),s}function Os(r){let t=Object.keys(r).map((a,c)=>{let l=oe[r[a]];return{name:a,align:l?.align??0,size:l?.size??0,index:c}});t.sort((a,c)=>c.align-a.align||c.size-a.size||a.index-c.index);let e=t.filter(a=>a.align>=8),o=t.filter(a=>a.align>0&&a.align<8),s=t.filter(a=>a.align===0),i={},n=0;for(let a of e)if(i[a.name]=r[a.name],a.align===16&&a.size===12&&n<o.length){let c=o[n++];i[c.name]=r[c.name]}for(let a=n;a<o.length;a++)i[o[a].name]=r[o[a].name];for(let a of s)i[a.name]=r[a.name];return i}function ar(r){return typeof r=="string"?r:r.type}function Cx(r){return typeof r=="string"?"both":r.visibility??"both"}function Ma(r){return typeof r=="object"&&typeof r.type!="string"}function*cr(r,t){for(let[e,o]of Object.entries(r))if(Ma(o))for(let[s,i]of Object.entries(o))yield{name:s,spec:i,uniformGroup:e};else yield{name:e,spec:o,uniformGroup:t}}function Mx(r){return r.charAt(0).toUpperCase()+r.slice(1)}var Ns=new Set(Object.keys({"texture_2d<f32>":!0,"texture_2d<u32>":!0,"texture_2d<i32>":!0,"texture_2d_array<f32>":!0,"texture_3d<f32>":!0,"texture_cube<f32>":!0,"texture_cube_array<f32>":!0,texture_depth_2d:!0,texture_depth_2d_array:!0,texture_depth_cube:!0,texture_depth_cube_array:!0,sampler:!0,sampler_comparison:!0}));function $s(r){return/^storage<.*>$/.test(r)}function Dx(r){let t=r.match(/^storage<(\w+(?:<\w+>)?)>$/);return t?t[1]:null}function Ws(r){return/^uniform<.*>$/.test(r)}function Fx(r){let t=r.match(/^uniform<(\w+)>$/);return t?t[1]:null}var Da=new Set(["f32","vec2<f32>","vec3<f32>","vec4<f32>","mat2x2<f32>","u32","i32"]);function ft(r){let t={};for(let e of r){let o=e.bindings?.material;if(o)for(let{name:s,spec:i}of cr(o,"material")){let n=ar(i);if(Ns.has(n)||$s(n)||Ws(n))continue;if(!Da.has(n))throw new Error(`[mergeMaterialStruct] Material field "${s}" in bit "${e.name}" is "${n}". Material fields must be f32, u32, i32, a vec2, vec3 or vec4 of f32, or mat2x2<f32>.`);let a=t[s];a===void 0?t[s]=n:a!==n&&L(`[mergeMaterialStruct] Material field "${s}" redefined by bit "${e.name}" with a different type: "${a}" \u2192 "${n}". Keeping original.`)}}return Os(t)}function lr(r){return JSON.stringify(r)}var Fa=new G({source:new ct({resource:new Uint8Array([128,128,255,255]),width:1,height:1,alphaMode:"premultiply-alpha-on-upload",label:"NORMAL"}),label:"NORMAL"}),no=new Set([G.WHITE,G.EMPTY,Fa]),Ix=St.from({faces:{left:G.EMPTY,right:G.EMPTY,top:G.EMPTY,bottom:G.EMPTY,front:G.EMPTY,back:G.EMPTY},label:"pixijs-3d-empty-skybox"}),Ux=new G({source:new ct({resource:new Uint32Array(4),width:1,height:1,format:"rgba32uint",scaleMode:"nearest",alphaMode:"no-premultiply-alpha",label:"UINT_EMPTY"}),label:"UINT_EMPTY"}),js=new G({source:new Q({width:1,height:1,format:"depth32float",scaleMode:"nearest",viewDimension:"2d-array",autoGenerateMipmaps:!1,arrayLayerCount:4,compare:"less",label:"DEPTH_EMPTY"}),label:"DEPTH_EMPTY"}),za=new G({source:new Q({width:1,height:1,format:"depth24plus-stencil8",scaleMode:"nearest",viewDimension:"2d",autoGenerateMipmaps:!1,label:"DEPTH_2D_EMPTY"}),label:"DEPTH_2D_EMPTY"}),kx=new Rr(za.source,{aspect:"depth-only"});var ao=new Set;bt.register({clear:()=>ao.clear()});function at(r,...t){ao.has(r)||(ao.add(r),L(...t))}var co=4096;var ur=co*4,lo=4095,Hs=Math.log2(co);function pt(r){return r<=ur||r%ur===0?r:r+ur-r%ur}function hr(r){let t=r/4,e=Math.min(t,co);return{width:e,height:Math.ceil(t/e)}}function we(r){let{width:t,height:e}=hr(r.length);return new ct({resource:new Uint32Array(r.buffer),width:t,height:e,format:"rgba32uint",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"})}function Pa(r,t,e){e-t>=4096&&(t&=-4096,e=e+lo&-4096),r.update(t,e)}function dt(r,t,e){Pa(r,Math.floor(t/4),Math.ceil(e/4))}function Wx(r){return`ivec2((${r}) & ${lo}, (${r}) >> ${Hs})`}function jx(r){return`vec2<i32>((${r}) & ${lo}, (${r}) >> ${Hs})`}function mr(r){let t=[],e=0;for(var o in r){let s=r[o],i=oe[s];i&&(e=Math.ceil(e/i.align)*i.align,t.push({name:o,type:s,offset:e,size:i.size,components:i.size/4}),e+=i.size)}return{elements:t,size:e}}var Xs=new Map,qs=16;function uo(r,t){let e=Xs.get(t);if(e)return e;let o=mr(r),s=Math.max(1,Math.ceil(o.size/qs))*qs;class i{_f32;_u32;_material;_views=Object.create(null);constructor(l){this._material=l;let u=new ArrayBuffer(s);this._f32=new Float32Array(u),this._u32=new Uint32Array(u)}}let n=i.prototype;for(let c of o.elements){let l=c.offset/4,{components:u}=c;if(u===1){let h=c.type==="u32"||c.type==="i32";Object.defineProperty(n,c.name,{enumerable:!0,get(){return(h?this._u32:this._f32)[l]},set(m){let f=h?this._u32:this._f32;f[l]!==(h?m:Math.fround(m))&&(f[l]=m,this._material.update())}})}else{let h=l+u,m=c.name;Object.defineProperty(n,m,{enumerable:!0,get(){return this._views[m]??=this._f32.subarray(l,h)},set(f){(this._views[m]??=this._f32.subarray(l,h)).set(f),this._material.update()}})}}let a=i;return Xs.set(t,a),a}var Ks=new Map;function Ys(r){let t=r.join(`
`),e=Ks.get(t);if(e)return e;class o{_material;constructor(i){this._material=i,Object.seal(this)}}return r.forEach((s,i)=>{Object.defineProperty(o.prototype,s,{get(){return this._material._textures[i]},set(n){this._material._setTextureSlot(i,n)},enumerable:!0,configurable:!1})}),e=o,Ks.set(t,e),e}function Qs(r){let t=r,e=t.resources,o=r._resourceKeys;for(let s=0;s<o.length;s++){let i=o[s],n=e[i];if(!n)continue;if(n.destroyed){e[i]=null,t._rekey(i,-1);continue}let a=n._resourceId;t._keyedIds[i]!==a&&t._rekey(i,a)}}function tg(r){return{structSnapshot:lr(ft(r)),textureNames:Dt(r)}}function eg(r,t){let e=r.structSnapshot;if(e!==t._materialStructSnapshot)throw new Error(`[validateMaterialStruct] Compiled Material struct does not match the material's construction-time layout.
  compiled:     ${e}
  construction: ${t._materialStructSnapshot}
Material-group struct fields may only come from construction-pinned bits \u2014 a per-mesh/per-view bit is declaring \`bindings.material\` fields, or a custom getPrimaryDescriptor diverges from its constructor.`)}function Dt(r){let t=[];for(let e of r)if(e.textures)for(let o of e.textures)t.push(o);return t}function rg(r,t){let e=r.textureNames;for(let o=0;o<e.length;o++)if(t._slotByName[e[o]]!==o)throw new Error(`[validateMaterialTextureSlots] Shader texture slots do not match the material's derived layout. Shader order: [${e.join(", ")}]; material slots: ${JSON.stringify(t._slotByName)}. Every texture-bearing bit must be part of the material's texture derivation.`);if(e.length!==t._textures.length)throw new Error(`[validateMaterialTextureSlots] Material allocates ${t._textures.length} texture slot(s) but the shader declares ${e.length} ([${e.join(", ")}]). Slots and bit declarations must derive together.`)}function Ea(){let r=new ot;return r.depthTest=!0,r.blend=!1,r.culling=!0,r}var Ga=0,Zs=new Float32Array([1,0,0,1]),La="unknown";function Js(r){if(r.rotate!==0)return!1;if(r.noFrame)return!0;let t=r.frame;return t.x===0&&t.y===0&&t.width===r.source.width&&t.height===r.source.height}function Nt(r){return Math.pow(r,2.2)}function Ra(r){return Math.pow(r,1/2.2)}function pr(r,t,e,o=1){r[t]=Nt(e.red)*o,r[t+1]=Nt(e.green)*o,r[t+2]=Nt(e.blue)*o}function bg(r,t,e,o){r[t]+=Nt(e.red)*o,r[t+1]+=Nt(e.green)*o,r[t+2]+=Nt(e.blue)*o}function ti(r){return typeof r=="object"&&r!==null&&Object.getPrototypeOf(r)===Object.prototype}var Ia=new Set(["baseColor","displayBaseColor","alphaCutoff","uvTransformRow0","uvOffset"]),vg=class fr{static _empty=null;static get EMPTY(){return fr._empty??=(()=>{let t=new fr;return t.destroy=zr,t})()}uid=Ga++;state;destroyed=!1;topology;_textures=[];_captureTick=-1;_slotByName=Object.create(null);_bindGroup=null;_mergedBindGroup=null;_textureSetId=0;_baseColorLinear=new Float32Array([1,1,1]);_baseColorTint=16777215;_alpha=1;_alphaCutoff=.5;_alphaMode="opaque";_passBit=Mt.OPAQUE;_meshes=new ks("_materialMeshIndex");_materialIndex=-1;_lastTextureDirtyId=-1;_uniformResource=null;_descriptorDirtyId=0;doubleSided;_skipsToneCurve=!1;colorSpace="linear";fog;flatShading;vertexColors=!1;lit=!0;label;_uvTransformRow0;_uvOffset;_uvTransformExplicit;_uvTransform;_initialUvTransform;_materialStructSnapshot="{}";data;textures;_uploadQueue=null;_storeQueued=!1;update(){this._uploadQueue?.enqueueDirty(this)}_variantDirty=!0;_passes={};extraBits;_descriptorOptions;_descriptor;constructor(t={}){if(t.baseColor!==void 0&&(this.baseColor=t.baseColor),this._alpha=t.alpha??1,this._alphaCutoff=t.alphaCutoff??.5,this.state=Ea(),this.alphaMode=t.alphaMode??"opaque",this.doubleSided=t.doubleSided??!1,this.state.culling=!this.doubleSided,this.flatShading=t.flatShading??!1,this.fog=t.fog??!0,this.label=t.label,this.vertexColors=t.vertexColors??!1,this.extraBits=t.extraBits??[],this._uvTransformExplicit=!!t.uvTransform,this._initialUvTransform=t.uvTransform,t.descriptor){let e=this._descriptorOptions=t.descriptor,o=this.extraBits;this._descriptor=new be(o.length===0?e:{...e,bitsGpu:[...e.bitsGpu??[],...o],bitsGl:[...e.bitsGl??[],...o]}),this._deriveLayoutFromBits(this._descriptor.bitsGpu,{baseColor:t.baseColorTexture,...t.textures});let s=Dt(this._descriptor.bitsGl).join("|"),i=Dt(this._descriptor.bitsGpu).join("|");if(s!==i)throw new Error(`[BaseMaterial3D] descriptor.bitsGl declares textures [${s}] but bitsGpu declares [${i}]. Both backends bind from the same derived slots, so the sequences must match.`)}if(t.passes)for(let e in t.passes){let o=t.passes[e];if(!o)continue;let s=Ct.getOrAllocate(e);o!==!0&&(this._passes[s]=ir(o)),this._passBit|=s}this.topology=t.topology,this.data??=new(uo({},"{}"))(this)}_getBindGroup(){let t=this._bindGroup,e=this._textures;if(t||(t=this._bindGroup=new Z,this._refreshTextureBindingsOf(t)),this._materialStructSnapshot!=="{}"){let o=this._uploadQueue;if(!o)throw new Error("[BaseMaterial3D] _getBindGroup on a material no store has registered; a mesh drawing it registers it first");let s=e.length*2,i=o.uniformResource(this);t.getResource(s)!==i&&t.setResourceUnwatched(i,s)}return t}_getMergedBindGroup(){let t=this._mergedBindGroup;return t||(t=this._mergedBindGroup=new Z,this._refreshTextureBindingsOf(t)),t}_deriveLayoutFromBits(t,e={}){let o=this._textures;o.length=0,this._slotByName=Object.create(null);let s=ft(t);this._materialStructSnapshot=lr(s),this.data=new(uo(s,this._materialStructSnapshot))(this);let i=this.data.baseColor;i&&(i.set(this._baseColorLinear),i[3]=this._alpha);let n=this.data.displayBaseColor;if(n){for(let c=0;c<3;c++)n[c]=Ra(this._baseColorLinear[c]);n[3]=this._alpha}typeof this.data.alphaCutoff=="number"&&(this.data.alphaCutoff=this._alphaCutoff),this.data.uvTransformRow0!==void 0&&(this._uvTransformRow0=this.data.uvTransformRow0,this._uvOffset=this.data.uvOffset,this._uvTransformRow0.set(Zs),this._initialUvTransform&&(this.uvTransform=this._initialUvTransform,this._initialUvTransform=void 0));let a=[];for(let c of t)if(c.textures)for(let l of c.textures){if(this._slotByName[l]!==void 0)throw new Error(`[BaseMaterial3D] Duplicate texture '${l}' \u2014 bit "${c.name}" redeclares a name another bit in this material already claimed.`);this._slotByName[l]=o.length,o.push(e[l]??G.WHITE),a.push(l)}this.textures=new(Ys(a))(this),this._textureSetId=io(o),this._deriveUvFrame()}_setTextureSlot(t,e){let o=this._textures[t];o!==e&&(this._textures[t]=e,o?.source!==e.source&&(this._textureSetId=io(this._textures),this._releaseBindGroup(),this._markDescriptorDirty()),t===this._slotByName.baseColor?this._deriveUvFrame():this._uvTransformRow0&&!Js(e)&&!this._frameMatchesTransform(e)&&at("pixijs-3d-uv-frame-secondary","[@pixi/3d] A framed texture landed in a non-baseColor slot but the material UV transform (derived from the baseColor slot, or set explicitly) doesn't match its frame. The shared transform cannot serve per-slot frames \u2014 pack secondary maps to match the baseColor frame."))}getPrimaryDescriptor(t){return this._descriptor}enablePass(t){let e=this._passBit;this._passBit|=Ct.getOrAllocate(t),this._passBit!==e&&this._markDescriptorDirty()}disablePass(t){let e=Ct.get(t);if(e===void 0||(this._passBit&e)===0)return;this._passBit&=~e;let o=this._meshes.items;for(let s=0;s<o.length;s++)o[s]._queueMeshUpdate()}_markDescriptorDirty(){this._descriptorDirtyId++;let t=this._meshes.items;for(let e=0;e<t.length;e++)t[e]._markBatchDirty()}_invalidateDescriptor(){this._variantDirty=!0,this._markDescriptorDirty()}get alphaMode(){return this._alphaMode}set alphaMode(t){if(this._alphaMode===t)return;this._alphaMode=t;let e=t==="blend";this.state.blend=e,this.state.depthMask=!e;let o=Mt.OPAQUE|Mt.TRANSPARENT;this._passBit=this._passBit&~o|(e?Mt.TRANSPARENT:Mt.OPAQUE),this.update(),this._invalidateDescriptor()}get baseColor(){return this._baseColorTint}set baseColor(t){let e=Ft.shared.setValue(t);this._baseColorTint=e.toNumber(),pr(this._baseColorLinear,0,e);let o=this.data?.baseColor;if(o){o.set(this._baseColorLinear);let s=this.data.displayBaseColor;s&&e.toRgbArray(s),this.update()}}get alpha(){return this._alpha}set alpha(t){if(this._alpha===t)return;this._alpha=t;let e=this.data?.baseColor;if(e){e[3]=t;let o=this.data.displayBaseColor;o&&(o[3]=t),this.update()}}get alphaCutoff(){return this._alphaCutoff}set alphaCutoff(t){this._alphaCutoff!==t&&(this._alphaCutoff=t,typeof this.data?.alphaCutoff=="number"&&(this.data.alphaCutoff=t))}get uvTransform(){return this._uvTransform}set uvTransform(t){if(!this._uvTransformRow0){t&&L("BaseMaterial3D: uvTransform is inert \u2014 this material's descriptor bits declare no uvTransform fields (include uvTransformBit to enable it).");return}if(!t){this._uvTransformExplicit=!1,this._uvTransform=void 0,this._uvTransformRow0.set(Zs),this._uvOffset.fill(0),this.update(),this._deriveUvFrame();return}this._uvTransformExplicit=!0,this._uvTransform??=new Kt,this._uvTransform.copyFrom(t),this._uvTransformRow0[0]=t.a,this._uvTransformRow0[1]=t.b,this._uvTransformRow0[2]=t.c,this._uvTransformRow0[3]=t.d,this._uvOffset[0]=t.tx,this._uvOffset[1]=t.ty,this.update()}_deriveUvFrame(){let t=this._uvTransformRow0,e=this._uvOffset;if(!t||!e)return;let o=this._slotByName.baseColor,s=o===void 0?void 0:this._textures[o],i=s!==void 0&&!Js(s);if(this._uvTransformExplicit){i&&at("pixijs-3d-uv-frame-explicit","[@pixi/3d] A framed baseColor texture was assigned but the material has an explicit uvTransform, which wins \u2014 the frame is not applied. Clear material.uvTransform to derive from the texture frame.");return}let n=1,a=0,c=0,l=1,u=0,h=0;if(i){s.trim&&at("pixijs-3d-uv-frame-trimmed","[@pixi/3d] The baseColor texture is trimmed. Trims describe where a sprite quad shrank and cannot map onto arbitrary mesh UVs \u2014 the trim is ignored; only the frame applies. Pack 3D textures without trimming.");let m=s.uvs;n=Math.fround(m.x1-m.x0),a=Math.fround(m.x3-m.x0),c=Math.fround(m.y1-m.y0),l=Math.fround(m.y3-m.y0),u=Math.fround(m.x0),h=Math.fround(m.y0)}t[0]===n&&t[1]===a&&t[2]===c&&t[3]===l&&e[0]===u&&e[1]===h||(t[0]=n,t[1]=a,t[2]=c,t[3]=l,e[0]=u,e[1]=h,this.update())}_frameMatchesTransform(t){let e=this._uvTransformRow0,o=this._uvOffset,s=t.uvs;return e[0]===Math.fround(s.x1-s.x0)&&e[1]===Math.fround(s.x3-s.x0)&&e[2]===Math.fround(s.y1-s.y0)&&e[3]===Math.fround(s.y3-s.y0)&&o[0]===Math.fround(s.x0)&&o[1]===Math.fround(s.y0)}clone(t){let e=this._toOptions(),o=Fe(t??{});for(let[f,p]of Object.entries(o)){let d=e[f];e[f]=f!=="descriptor"&&ti(p)&&ti(d)?{...d,...Fe(p)}:p}let s=this.extraBits,i=o.extraBits?.filter(f=>!s.some(p=>p.name===f.name))??[];e.extraBits=[...s,...i];let n=new this.constructor(e),a=n.data;if(this._toOptions===fr.prototype._toOptions){for(let p of Object.keys(Object.getPrototypeOf(this.data)))!Ia.has(p)&&p in a&&(a[p]=this.data[p]);let f=o.textures??{};for(let p in this._slotByName){let d=n._slotByName[p],g=p==="baseColor"?o.baseColorTexture??f.baseColor:f[p];d!==void 0&&g===void 0&&n._setTextureSlot(d,this._textures[this._slotByName[p]])}}else for(let f of s)for(let p in f.bindings?.material)a[p]=this.data[p];let c=n.state,{blend:l,depthMask:u,culling:h,blendMode:m}=c;return nr(c,this.state),"alphaMode"in o&&(c.blend=l,c.depthMask=u),"doubleSided"in o&&(c.culling=h),"blendMode"in o&&(c.blendMode=m),n.colorSpace=this.colorSpace,n.lit=this.lit,n}_toOptions(){let t={};for(let o=this._passBit&~Mt.MATERIAL_PASS_MASK;o;o&=o-1){let s=o&-o,i=Ct.nameOf(s);i&&(t[i]=this._passes[s]??!0)}let e={};for(let o of Dt(this.extraBits))e[o]=this._textures[this._slotByName[o]];return{label:this.label,descriptor:this._descriptorOptions,baseColor:this.baseColor,alpha:this.alpha,baseColorTexture:this._textures[this._slotByName.baseColor],textures:e,alphaMode:this.alphaMode,alphaCutoff:this.alphaCutoff,doubleSided:this.doubleSided,flatShading:this.flatShading,fog:this.fog,vertexColors:this.vertexColors,topology:this.topology,passes:t,uvTransform:this._uvTransformExplicit?this.uvTransform:void 0}}unload(){if(this.destroyed)return;this._releaseBindGroup(),this._markDescriptorDirty();let t=new Set;for(let e of this._textures){if(!e||no.has(e))continue;let o=e.source;!o||t.has(o)||(t.add(o),o.uploadMethodId!==La&&o.unload())}}destroy(t){if(!this.destroyed){if(this.destroyed=!0,this._releaseBindGroup(),de(t,"texture")){let e=de(t,"textureSource")?new Set:void 0;for(let o of this._textures)if(!(!o||no.has(o)))if(e){let s=o.source;o.destroy(!1),s&&!e.has(s)&&(e.add(s),s.destroy())}else o.destroy(!1)}this._uploadQueue?.remove(this),this._uploadQueue=null,this._storeQueued=!1,this._meshes.clear(),this._uniformResource?.destroy(!1),this._uniformResource=null,this.data=null,this.textures=null,this._textures=null,this._slotByName=null,this._descriptor=void 0,this._passes=null,this._uvTransformRow0=void 0,this._uvOffset=void 0,this._descriptorOptions=null}}_refreshTextureBindings(){this._bindGroup&&this._refreshTextureBindingsOf(this._bindGroup),this._mergedBindGroup&&this._refreshTextureBindingsOf(this._mergedBindGroup)}_refreshTextureBindingsOf(t){let e=this._textures;for(let o=0;o<e.length;o++){let s=e[o].source;t.setResourceUnwatched(s,o*2),s.style&&t.setResourceUnwatched(s.style,o*2+1)}Qs(t)}_releaseBindGroup(){this._bindGroup=null,this._mergedBindGroup=null}};var dr={name:"derivativeTangentFrame",gpu:{header:`
fn calculateTBN(surfaceNormal: vec3<f32>, position: vec3<f32>, texCoord: vec2<f32>) -> mat3x3<f32> {
  let dp1 = dpdx(position);
  let dp2 = dpdy(position);
  let duv1 = dpdx(texCoord);
  let duv2 = dpdy(texCoord);

  let dp2perp = cross(dp2, surfaceNormal);
  let dp1perp = cross(surfaceNormal, dp1);
  let tangent = dp2perp * duv1.x + dp1perp * duv2.x;
  let bitangent = -(dp2perp * duv1.y + dp1perp * duv2.y);

  let invmax = inverseSqrt(max(dot(tangent, tangent), dot(bitangent, bitangent)));
  let scale = select(invmax, -invmax, dot(dp1, dp2perp) < 0.0);
  return mat3x3<f32>(tangent * scale, bitangent * scale, surfaceNormal);
}
`},gl:{fragment:{header:`
mat3 calculateTBN(highp vec3 surfaceNormal, highp vec3 position, highp vec2 texCoord) {
  highp vec3 dp1 = dFdx(position);
  highp vec3 dp2 = dFdy(position);
  highp vec2 duv1 = dFdx(texCoord);
  highp vec2 duv2 = dFdy(texCoord);

  highp vec3 dp2perp = cross(dp2, surfaceNormal);
  highp vec3 dp1perp = cross(surfaceNormal, dp1);
  highp vec3 tangent = dp2perp * duv1.x + dp1perp * duv2.x;
  highp vec3 bitangent = -(dp2perp * duv1.y + dp1perp * duv2.y);

  highp float invmax = inversesqrt(max(dot(tangent, tangent), dot(bitangent, bitangent)));
  highp float scale = dot(dp1, dp2perp) < 0.0 ? -invmax : invmax;
  return mat3(tangent * scale, bitangent * scale, surfaceNormal);
}
`}}};var Te={name:"mathConstants",gpu:{header:`
const PI: f32 = 3.14159265359;
const INV_PI: f32 = 0.31830988618;
`},gl:{header:`
const float PI = 3.14159265359;
const float INV_PI = 0.31830988618;
`}};function xr(r,t){let e=`anisotropy${r?":texture":""}${t?":tangent":""}`,o=r?`
  let anisoSample = sampleAnisotropy(input.vUV);
  let anisoDirRaw = anisoSample.rg * 2.0 - 1.0;
  let anisoTexStrength = anisoSample.b;
`:`
  let anisoDirRaw = vec2<f32>(1.0, 0.0);
  let anisoTexStrength = 1.0;
`,s=r?`
  vec4 anisoSample = sampleAnisotropy(vUV);
  vec2 anisoDirRaw = anisoSample.rg * 2.0 - 1.0;
  float anisoTexStrength = anisoSample.b;
`:`
  vec2 anisoDirRaw = vec2(1.0, 0.0);
  float anisoTexStrength = 1.0;
`,i=t?`
  let anisoTw = normalize(input.vAnisoTangent);
  let anisoBw = normalize(input.vAnisoBitangent);
  let anisoT = normalize(anisoDir.x * anisoTw + anisoDir.y * anisoBw);
`:`
  let anisoTBN = calculateTBN(anisoGeoN, input.vPosition, input.vUV);
  let anisoT = normalize(anisoTBN * vec3<f32>(anisoDir, 0.0));
`,n=t?`
  vec3 anisoTw = normalize(vAnisoTangent);
  vec3 anisoBw = normalize(vAnisoBitangent);
  vec3 anisoT = normalize(anisoDir.x * anisoTw + anisoDir.y * anisoBw);
`:`
  mat3 anisoTBN = calculateTBN(anisoGeoN, vPosition, vUV);
  vec3 anisoT = normalize(anisoTBN * vec3(anisoDir, 0.0));
`,a={name:e,requires:t?[Te]:[Te,dr],textures:r?["anisotropy"]:[],bindings:{material:{anisotropyParams:"vec4<f32>"}},gpu:{fragment:{material:`
${o}
  let anisoRot = material.anisotropyParams.y;
  let anisoC = cos(anisoRot);
  let anisoS = sin(anisoRot);
  let anisoDir = vec2<f32>(
    anisoDirRaw.x * anisoC - anisoDirRaw.y * anisoS,
    anisoDirRaw.x * anisoS + anisoDirRaw.y * anisoC,
  );
  let anisoStrength = clamp(material.anisotropyParams.x * anisoTexStrength, 0.0, 1.0);

  let anisoGeoN = normalize(select(-input.vNormal, input.vNormal, input.frontFacing));
${i}
  let anisoB = normalize(cross(anisoGeoN, anisoT));

  let anisoBentCross = cross(cross(anisoB, viewDir), anisoB);
  let anisoBentLenSq = dot(anisoBentCross, anisoBentCross);
  var anisoBentN = normal;
  if (anisoBentLenSq > 1e-8) {
    anisoBentN = anisoBentCross * inverseSqrt(anisoBentLenSq);
  }
  let anisoBend = 1.0 - anisoStrength * (1.0 - roughness);
  let anisoBend4 = anisoBend * anisoBend * anisoBend * anisoBend;
  specularNormal = normalize(mix(anisoBentN, normal, anisoBend4));
`,lobePreLighting:`
  let anisoAlphaB = a;
  let anisoAlphaT = mix(a, 1.0, anisoStrength * anisoStrength);
  let anisoTdotV = dot(anisoT, viewDir);
  let anisoBdotV = dot(anisoB, viewDir);
`,lobePerLight:`
    {
      let anisoTdotL = dot(anisoT, lightDir);
      let anisoBdotL = dot(anisoB, lightDir);
      let anisoTdotH = dot(anisoT, halfVector);
      let anisoBdotH = dot(anisoB, halfVector);

      let anisoA2 = anisoAlphaT * anisoAlphaB;
      let anisoFv = vec3<f32>(anisoAlphaB * anisoTdotH, anisoAlphaT * anisoBdotH, anisoA2 * nDotH);
      let anisoW2 = anisoA2 / dot(anisoFv, anisoFv);
      let anisoD = anisoA2 * anisoW2 * anisoW2 * INV_PI;

      let anisoGGXV = nDotL * length(vec3<f32>(anisoAlphaT * anisoTdotV, anisoAlphaB * anisoBdotV, nDotV));
      let anisoGGXL = nDotV * length(vec3<f32>(anisoAlphaT * anisoTdotL, anisoAlphaB * anisoBdotL, nDotL));
      let anisoVis = 0.5 / max(anisoGGXV + anisoGGXL, 1e-5);

      let anisoSpec = anisoD * fresnel * anisoVis;
      directLight += (anisoSpec - specular) * radiance * nDotL * shadow;
    }
`}},gl:{fragment:{material:`
${s}
  float anisoRot = material.anisotropyParams.y;
  float anisoC = cos(anisoRot);
  float anisoS = sin(anisoRot);
  vec2 anisoDir = vec2(
    anisoDirRaw.x * anisoC - anisoDirRaw.y * anisoS,
    anisoDirRaw.x * anisoS + anisoDirRaw.y * anisoC
  );
  float anisoStrength = clamp(material.anisotropyParams.x * anisoTexStrength, 0.0, 1.0);

  vec3 anisoGeoN = normalize(gl_FrontFacing ? vNormal : -vNormal);
${n}
  vec3 anisoB = normalize(cross(anisoGeoN, anisoT));

  vec3 anisoBentCross = cross(cross(anisoB, viewDir), anisoB);
  float anisoBentLenSq = dot(anisoBentCross, anisoBentCross);
  vec3 anisoBentN = anisoBentLenSq > 1e-8 ? anisoBentCross * inversesqrt(anisoBentLenSq) : normal;
  float anisoBend = 1.0 - anisoStrength * (1.0 - roughness);
  float anisoBend4 = anisoBend * anisoBend * anisoBend * anisoBend;
  specularNormal = normalize(mix(anisoBentN, normal, anisoBend4));
`,lobePreLighting:`
  float anisoAlphaB = a;
  float anisoAlphaT = mix(a, 1.0, anisoStrength * anisoStrength);
  float anisoTdotV = dot(anisoT, viewDir);
  float anisoBdotV = dot(anisoB, viewDir);
`,lobePerLight:`
    {
      float anisoTdotL = dot(anisoT, lightDir);
      float anisoBdotL = dot(anisoB, lightDir);
      float anisoTdotH = dot(anisoT, halfVector);
      float anisoBdotH = dot(anisoB, halfVector);

      float anisoA2 = anisoAlphaT * anisoAlphaB;
      vec3 anisoFv = vec3(anisoAlphaB * anisoTdotH, anisoAlphaT * anisoBdotH, anisoA2 * nDotH);
      float anisoW2 = anisoA2 / dot(anisoFv, anisoFv);
      float anisoD = anisoA2 * anisoW2 * anisoW2 * INV_PI;

      float anisoGGXV = nDotL * length(vec3(anisoAlphaT * anisoTdotV, anisoAlphaB * anisoBdotV, nDotV));
      float anisoGGXL = nDotV * length(vec3(anisoAlphaT * anisoTdotL, anisoAlphaB * anisoBdotL, nDotL));
      float anisoVis = 0.5 / max(anisoGGXV + anisoGGXL, 1e-5);

      vec3 anisoSpec = anisoD * fresnel * anisoVis;
      directLight += (anisoSpec - specular) * radiance * nDotL * shadow;
    }
`}}};return t&&(a.attributes={aTangent:"float32x4"},a.interStage={vAnisoTangent:"vec3<f32>",vAnisoBitangent:"vec3<f32>"},a.gpu.vertex={input:"  tangent = input.aTangent.xyz;",end:`
  let anisoWorldT = normalize(modelMatrix3 * tangent);
  output.vAnisoTangent = anisoWorldT;
  output.vAnisoBitangent = cross(worldNormal, anisoWorldT) * input.aTangent.w;
`},a.gl.vertex={input:"  tangent = aTangent.xyz;",end:`
  vec3 anisoWorldT = normalize(modelMatrix3 * tangent);
  vAnisoTangent = anisoWorldT;
  vAnisoBitangent = cross(worldNormal, anisoWorldT) * aTangent.w;
`}),a}var Ua=xr(!1,!1),ka=xr(!0,!1),Va=xr(!1,!0),Oa=xr(!0,!0);function Cg(r){return r===Ua?Va:r===ka?Oa:r}var gr=Math.ceil(36);var yr=Math.ceil(8),tt=new Float32Array(108);function ei(r,t,e,o){for(let s=0;s<e;s++){let i=2*s/(e-1)-1,n=r[t]-i*r[3],a=r[t+4]-i*r[7],c=r[t+8]-i*r[11],l=1/Math.sqrt(n*n+a*a+c*c),u=o+s*4;tt[u]=n*l,tt[u+1]=a*l,tt[u+2]=c*l,tt[u+3]=(r[t+12]-i*r[15])*l}}function Na(r,t,e,o,s,i,n){let a=o.elements,c=68,l=s.elements,u=Math.hypot(l[2],l[6],l[10]),h=0,m=0,f=1/0,p=-1/0;r.fill(0),ei(a,0,17,0),ei(a,1,10,c);let d=Math.sqrt(a[3]*a[3]+a[7]*a[7]+a[11]*a[11]);for(let y=0;y<e;y++){let _=y*16,b=1<<y,v=Math.sqrt(t[_+7]);if(t[_+3]===0||v<=0||!Number.isFinite(v)){h|=b;continue}let w=t[_],T=t[_+1],A=t[_+2];if(a[3]*w+a[7]*T+a[11]*A+a[15]<=-v*d)continue;let B=0,D=15;for(let U=0;U<=16;U++){let N=U*4,W=tt[N]*w+tt[N+1]*T+tt[N+2]*A+tt[N+3];W>=v?B=Math.max(B,U):W<=-v&&(D=Math.min(D,U-1))}if(B>D)continue;let C=0,F=8;for(let U=0;U<=9;U++){let N=c+U*4,W=tt[N]*w+tt[N+1]*T+tt[N+2]*A+tt[N+3];W>=v?C=Math.max(C,U):W<=-v&&(F=Math.min(F,U-1))}if(C>F)continue;m|=b;let P=-(l[2]*w+l[6]*T+l[10]*A+l[14]),V=v*u;f=Math.min(f,P-V),p=Math.max(p,P+V);for(let U=C;U<=F;U++){let N=U*16;for(let W=B;W<=D;W++)r[N+W]|=b}}if(h!==0)for(let _=0;_<144;_++)r[_]|=h;if(i.fill(h),n.fill(0),m===0)return;d>0&&(f=Math.max(f,0));let g=32/Math.max(p-f,1e-6);n[0]=-l[2]*g,n[1]=-l[6]*g,n[2]=-l[10]*g,n[3]=(-l[14]-f)*g;let x=Math.hypot(n[0],n[1],n[2]);for(let y=0;y<e;y++){let _=1<<y;if((m&_)===0)continue;let b=y*16,v=t[b]*n[0],w=t[b+1]*n[1],T=t[b+2]*n[2],A=v+w+T+n[3],B=Math.sqrt(t[b+7])*x,D=(Math.abs(v)+Math.abs(w)+Math.abs(T)+Math.abs(n[3])+B)*1e-6+1e-5,C=Math.max(0,Math.min(31,Math.floor(A-B-D))),F=Math.max(0,Math.min(31,Math.floor(A+B+D)));for(let P=C;P<=F;P++)i[P]|=_}}var ri=class{masks=new Int32Array(144).fill(-1);depthMasks=new Int32Array(32).fill(-1);depthPlane=new Float32Array(4);tileTransform=new Float32Array(4);_session=null;prepare(r,t,e){if(this._session===r)return!1;this._session=r;let o=r.view3d._lightDataList;return Na(this.masks,o.data,o.count,t,e,this.depthMasks,this.depthPlane),!0}setViewport(r,t){let e=this.tileTransform,o=Math.fround(16/r.width),s=Math.fround((t?-9:9)/r.height),i=Math.fround(-r.x*o),n=Math.fround((t?9:0)-r.y*s);return e[0]===o&&e[1]===s&&e[2]===i&&e[3]===n?!1:(e[0]=o,e[1]=s,e[2]=i,e[3]=n,!0)}invalidate(){this._session=null}destroy(){this.invalidate()}};var _r;bt.register({clear:()=>{_r?.destroy(!0),_r=void 0}});function $t(){return _r??=new Jt({attributes:{aPosition:new Float32Array([-1,-1,3,-1,-1,3])}}),_r}var $a={name:"decodeToLinearSrgb",gpu:{header:"fn decodeToLinear(c: vec3<f32>) -> vec3<f32> { return pow(c, vec3<f32>(2.2)); }"},gl:{header:"vec3 decodeToLinear(vec3 c) { return pow(c, vec3(2.2)); }"}},Wa={name:"decodeToLinearNone",gpu:{header:"fn decodeToLinear(c: vec3<f32>) -> vec3<f32> { return c; }"},gl:{header:"vec3 decodeToLinear(vec3 c) { return c; }"}};function oi(r){return r?$a:Wa}function si(r){return r.includes("float")||r.endsWith("-srgb")}var br={name:"iblSamplingFuncs",requires:[Te],gpu:{header:`
fn radicalInverseVdC(bits_in: u32) -> f32 {
  var bits = bits_in;
  bits = (bits << 16u) | (bits >> 16u);
  bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
  bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
  bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
  bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
  return f32(bits) * 2.3283064365386963e-10;
}

fn hammersley(i: u32, N: u32) -> vec2<f32> {
  return vec2<f32>(f32(i) / f32(N), radicalInverseVdC(i));
}

fn importanceSampleGGX(Xi: vec2<f32>, N: vec3<f32>, roughness: f32) -> vec3<f32> {
  let a = roughness * roughness;

  let phi = 2.0 * PI * Xi.x;
  let cosTheta = sqrt((1.0 - Xi.y) / (1.0 + (a * a - 1.0) * Xi.y));
  let sinTheta = sqrt(1.0 - cosTheta * cosTheta);

  let H = vec3<f32>(
    cos(phi) * sinTheta,
    sin(phi) * sinTheta,
    cosTheta
  );

  var up: vec3<f32>;
  if abs(N.z) < 0.999 {
    up = vec3<f32>(0.0, 0.0, 1.0);
  } else {
    up = vec3<f32>(1.0, 0.0, 0.0);
  }

  let tangent = normalize(cross(up, N));
  let bitangent = cross(N, tangent);

  let sampleVec = tangent * H.x + bitangent * H.y + N * H.z;
  return normalize(sampleVec);
}
`},gl:{header:`
float radicalInverseVdC(uint bits) {
    bits = (bits << 16u) | (bits >> 16u);
    bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
    bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
    bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
    bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
    return float(bits) * 2.3283064365386963e-10;
}

vec2 hammersley(uint i, uint N) {
    return vec2(float(i) / float(N), radicalInverseVdC(i));
}

vec3 importanceSampleGGX(vec2 Xi, vec3 N, float roughness) {
    float a = roughness * roughness;

    float phi = 2.0 * PI * Xi.x;
    float cosTheta = sqrt((1.0 - Xi.y) / (1.0 + (a * a - 1.0) * Xi.y));
    float sinTheta = sqrt(1.0 - cosTheta * cosTheta);

    vec3 H = vec3(
        cos(phi) * sinTheta,
        sin(phi) * sinTheta,
        cosTheta
    );

    vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
    vec3 tangent = normalize(cross(up, N));
    vec3 bitangent = cross(N, tangent);

    vec3 sampleVec = tangent * H.x + bitangent * H.y + N * H.z;
    return normalize(sampleVec);
}
`}};function ii(r,t){if(!(r.type!==J.WEBGL||r.context.extensions.colorBufferFloat))throw new Error(`${t}: this WebGL 2 device has no EXT_color_buffer_float, so it cannot draw into a float texture.`)}function ni(r){return r.type!==J.WEBGPU||r.gpu.device.features.has("rg11b10ufloat-renderable")?"rg11b10ufloat":"rgba16float"}var vr=64512;function ja(r){return r.autoGenerateMipmaps?Math.floor(Math.log2(Math.max(r.pixelWidth,r.pixelHeight)))+1:r.mipLevelCount}function $g(r){let{renderer:t,sourceTexture:e}=r,o=r.size??Math.min(256,Math.max(128,e.source.pixelWidth)),s=r.sampleCount??1024,i=r.label??"ibl-specular";ii(t,"View3D environment, for the cube a cubemap environment is prefiltered into");let n=ni(t),a=r.mipLevelCount??5,c={bindGroups:["local"],gpu:`
     {{header}}

     fn getDirection(face: i32, pos: vec2<f32>) -> vec3<f32> {
        let u = pos.x;
        let v = -pos.y;
        
        var dir = vec3<f32>(0.0);
        
        switch face {
            case 0: { dir = vec3<f32>(1.0, -v, -u); }
            case 1: { dir = vec3<f32>(-1.0, -v, u); }
            case 2: { dir = vec3<f32>(u, 1.0, v); }
            case 3: { dir = vec3<f32>(u, -1.0, -v); }
            case 4: { dir = vec3<f32>(u, -v, 1.0); }
            default: { dir = vec3<f32>(-u, -v, -1.0); }
        }

        return dir;
     }

     fn sourceLod(NdotH: f32, roughness: f32, solidAnglePerTexel: f32) -> f32 {
        let a2 = roughness * roughness * roughness * roughness;
        let d = NdotH * NdotH * (a2 - 1.0) + 1.0;
        let pdf = a2 / (PI * d * d) * 0.25;
        let solidAnglePerSample = 1.0 / (local.sampleCount * pdf + 1e-4);
        return clamp(0.5 * log2(solidAnglePerSample / solidAnglePerTexel) + 1.0, 0.0, local.sourceMaxMip);
     }

     @vertex
     fn mainVertex(input: VertexInput) -> VertexOutput {
       var output: VertexOutput;
       output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
       output.vDir = getDirection(i32(local.layer + 0.5), input.aPosition);
       return output;
     }

     @fragment
     fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
        let N = normalize(input.vDir);
        let R = N;
        let V = R;
        
        let maxMipLevel = f32(local.mipLevelCount) - 1.0;
        let roughness = local.mipLevel / maxMipLevel;
        
        if roughness < 0.01 {
            let s = textureSampleLevel(uSourceTexture, uSampler, N, 0.0).rgb;
            return vec4<f32>(min(decodeToLinear(s), vec3<f32>(${vr}.0)), 1.0);
        }
        
        var prefilteredColor = vec3<f32>(0.0);
        var totalWeight = 0.0;
        
        let sampleCount = u32(local.sampleCount);
        let solidAnglePerTexel = 4.0 * PI / (6.0 * local.sourceSize * local.sourceSize);
        
        for (var i = 0u; i < sampleCount; i++) {
            let Xi = hammersley(i, sampleCount);
            let H = importanceSampleGGX(Xi, N, roughness);
            let L = normalize(2.0 * dot(V, H) * H - V);
            
            let NdotL = max(dot(N, L), 0.0);
            let lod = sourceLod(dot(N, H), roughness, solidAnglePerTexel);
            let sampleColor = decodeToLinear(textureSampleLevel(uSourceTexture, uSampler, L, lod).rgb);
            
            let weight = NdotL * step(0.0001, NdotL);
            prefilteredColor += sampleColor * weight;
            totalWeight += weight;
        }
        
        prefilteredColor = prefilteredColor / max(totalWeight, 1e-4);
        
        return vec4<f32>(min(prefilteredColor, vec3<f32>(${vr}.0)), 1.0);
     }
  `,gl:{vertex:`#version 300 es
        {{header}}

        vec3 getDirection(int face, vec2 pos) {
            float u = pos.x;
            float v = pos.y;
            
            vec3 dir = vec3(0.0);
            
            switch(face) {
                case 0: dir = vec3(1.0, -v, -u); break;
                case 1: dir = vec3(-1.0, -v, u); break;
                case 2: dir = vec3(u, 1.0, v); break;
                case 3: dir = vec3(u, -1.0, -v); break;
                case 4: dir = vec3(u, -v, 1.0); break;
                default: dir = vec3(-u, -v, -1.0); break;
            }

            return dir;
        }

        void main() {
            gl_Position = vec4(aPosition, 0.0, 1.0);
            vDir = getDirection(int(layer + 0.5), aPosition);
        }
      `,fragment:`#version 300 es
        {{header}}

        out vec4 fragColor;

        float sourceLod(float NdotH, float roughness, float solidAnglePerTexel) {
            float a2 = roughness * roughness * roughness * roughness;
            float d = NdotH * NdotH * (a2 - 1.0) + 1.0;
            float pdf = a2 / (PI * d * d) * 0.25;
            float solidAnglePerSample = 1.0 / (sampleCount * pdf + 1e-4);
            return clamp(0.5 * log2(solidAnglePerSample / solidAnglePerTexel) + 1.0, 0.0, sourceMaxMip);
        }

        void main() {
            vec3 N = normalize(vDir);
            vec3 R = N;
            vec3 V = R;
            
            float maxMipLevel = mipLevelCount - 1.0;
            float roughness = mipLevel / maxMipLevel;
            
            if (roughness < 0.01) {
                vec3 s = textureLod(uSourceTexture, N, 0.0).rgb;
                fragColor = vec4(min(decodeToLinear(s), vec3(${vr}.0)), 1.0);
                return;
            }
            
            vec3 prefilteredColor = vec3(0.0);
            float totalWeight = 0.0;
            
            uint sampleCountUint = uint(sampleCount);
            float solidAnglePerTexel = 4.0 * PI / (6.0 * sourceSize * sourceSize);
            
            for (uint i = 0u; i < sampleCountUint; i++) {
                vec2 Xi = hammersley(i, sampleCountUint);
                vec3 H = importanceSampleGGX(Xi, N, roughness);
                vec3 L = normalize(2.0 * dot(V, H) * H - V);
                
                float NdotL = max(dot(N, L), 0.0);
                float lod = sourceLod(dot(N, H), roughness, solidAnglePerTexel);
                vec3 sampleColor = decodeToLinear(textureLod(uSourceTexture, L, lod).rgb);
                
                float weight = NdotL * step(0.0001, NdotL);
                prefilteredColor += sampleColor * weight;
                totalWeight += weight;
            }
            
            prefilteredColor = prefilteredColor / max(totalWeight, 1e-4);
            fragColor = vec4(min(prefilteredColor, vec3(${vr}.0)), 1.0);
        }
      `}},l={name:"iblPrefilter",requires:[br,oi(!si(e.source.format))],attributes:{aPosition:"float32x2"},interStage:{vDir:"vec3<f32>"},bindings:{local:{uSourceTexture:"texture_cube<f32>",uSampler:"sampler",layer:"f32",mipLevel:"f32",mipLevelCount:"f32",sampleCount:"f32",sourceSize:"f32",sourceMaxMip:"f32"}}},u=new Q({label:i,width:o,height:o,viewDimension:"cube",arrayLayerCount:6,mipLevelCount:a,format:n}),h=new rt({layer:{value:0,type:"f32"},mipLevel:{value:0,type:"f32"},mipLevelCount:{value:a,type:"f32"},sampleCount:{value:s,type:"f32"},sourceSize:{value:e.source.pixelWidth,type:"f32"},sourceMaxMip:{value:ja(e.source)-1,type:"f32"}}),m=new Z({local:h,uSourceTexture:e.source,uSampler:e.source.style}),f=t.material3d.compileIsolatedShader([l],c,{0:m}),p=$t(),d=new re({colorTextures:[u]}),g=f.resources.local,x=t.renderTarget.renderTarget?t.renderTarget.getBindState():null;for(let y=0;y<6;y++)for(let _=0;_<a;_++){g.uniforms.layer=y,g.uniforms.mipLevel=_;let b="uniformBatch"in t.renderPipes?t.renderPipes.uniformBatch.getUboResource(g):g;m.setResource(b,"local"),t.renderTarget.bind({target:d,clear:!0,mipLevel:_,layer:y}),t.encoder.draw({geometry:p,shader:f,state:ot.default2d})}return x&&t.renderTarget.bind(x),m.destroy(),f.destroy(),d.destroy(),new St({source:u})}var st=class extends Pt{constructor(r){super(r),this.autoGarbageCollect=!1}};var ai=8192;var wr=Qt.android.device?4194304:0,Ha=768,Xa=4294967295,ci=class{min=1/0;max=-1/0;spanOnly=!1;runs=new Int32Array(64);runCount=0;runSlots=0;_bits;_slotBytes=0;_hasBits=!1;_collected=!1;constructor(r,t){this._bits=new Uint32Array(r+31>>>5),this._slotBytes=t}get isEmpty(){return this.min>this.max}mark(r){if(r<this.min&&(this.min=r),r>this.max&&(this.max=r),this.spanOnly)return;let t=r>>>5,e=1<<(r&31),o=this._bits[t];(o&e)===0&&(this._bits[t]=o|e,this._hasBits=!0)}markRange(r,t){r<this.min&&(this.min=r),t>this.max&&(this.max=t),this.spanOnly=!0}planRuns(){if(this.spanOnly||this.isEmpty)return;let r=this._bits,t=Math.floor(Ha/this._slotBytes),e=this.max>>>5,o=0,s=0,i=-1,n=-1;for(let a=this.min>>>5;a<=e;a++){let c=r[a];if(c!==0){if(r[a]=0,c===Xa){let l=a<<5;n>=0&&l-n<=t||(n>=0&&(s+=n-i,o=this._pushRun(o,i,n)),i=l),n=l+32;continue}for(;c!==0;){let l=a<<5|31-Math.clz32(c&-c);c&=c-1,n>=0&&l-n<=t||(n>=0&&(s+=n-i,o=this._pushRun(o,i,n)),i=l),n=l+1}}}n>=0&&(s+=n-i,o=this._pushRun(o,i,n)),this.runCount=o,this.runSlots=s,this._collected=!0}runsBeatSpan(r,t=0){if(this.spanOnly||!this._collected)return!1;let e=this._slotBytes,o=(this.max-this.min+1)*e;return o>=t&&this.runCount*r+this.runSlots*e<o}clear(){!this._collected&&this._hasBits&&this._bits.fill(0,this.min>>>5,(this.max>>>5)+1),this.min=1/0,this.max=-1/0,this.spanOnly=!1,this.runCount=0,this.runSlots=0,this._hasBits=!1,this._collected=!1}grow(r){let t=r+31>>>5;if(t<=this._bits.length)return;let e=new Uint32Array(t);e.set(this._bits),this._bits=e}_pushRun(r,t,e){if(r*2+2>this.runs.length){let o=new Int32Array(this.runs.length*2);o.set(this.runs),this.runs=o}return this.runs[r*2]=t,this.runs[r*2+1]=e,r+1}};var Tr=class{data;u32Data;fl64Data;_buffer=null;_bufferResource=null;_retiredBuffers=[];_retiredTextures=[];_texture=null;_textureSource=null;_indexKey;_freeList;_freeCount=0;_stride=0;_count=0;_copier;_dirty;bufferVersion=0;constructor(r){this._stride=r.stride,this._indexKey=r.indexKey;let t=r.initialSize||100,e=t*this._stride;e%4!==0&&(e+=4-e%4),e=pt(e),this.data=new Float32Array(e),this.u32Data=new Uint32Array(this.data.buffer),this.fl64Data=new Float64Array(this.data.buffer),this._freeList=new Uint32Array(t),this._dirty=new ci(Math.floor(e/this._stride),this._stride*4),this._copier=r.copier}get buffer(){return this._buffer??=new st({data:this.data,usage:I.STORAGE|I.COPY_DST|I.COPY_SRC,label:"RenderDataBuffer"})}get bufferResource(){return this._bufferResource??=new Tt({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){return this._stride%4!==0&&L(`DataStoreBuffer: Stride (${this._stride}) is not a multiple of 4. This will cause issues when sampling from a texture.`),this._textureSource=we(this.data),this._texture=new G({source:this._textureSource}),this._texture}update(){let r=this._dirty;if(r.isEmpty)return;let t=this._buffer,e=this._textureSource;if(t||e){r.planRuns();let o=this._stride,s=r.runs;if(t)if(r.runsBeatSpan(8192,wr))for(let i=0;i<r.runCount;i++){let n=s[i*2]*o;t.update((s[i*2+1]*o-n)*4,n*4)}else{let i=r.min*o;t.update(((r.max+1)*o-i)*4,i*4)}if(e)if(r.runsBeatSpan(16384))for(let i=0;i<r.runCount;i++)dt(e,s[i*2]*o,s[i*2+1]*o);else dt(e,r.min*o,(r.max+1)*o)}r.clear()}allocate(r){let t=r,e=t[this._indexKey];return e<0&&(this._freeCount>0?e=this._freeList[--this._freeCount]:((this._count+1)*this._stride>this.data.length&&this._expand(),e=this._count++),t[this._indexKey]=e),e}set(r){if(!this.data)return-1;let t=this.allocate(r),e=this._stride;return this._copier(r,this.data,this.u32Data,this.fl64Data,t*e,e),this._dirty.mark(t),t}remove(r){let t=r,e=t[this._indexKey];if(!(e<0)&&(t[this._indexKey]=-1,!!this.data)){if(this._freeCount>=this._freeList.length){let o=new Uint32Array(this._freeList.length*2);o.set(this._freeList),this._freeList=o}this._freeList[this._freeCount++]=e}}get stride(){return this._stride}allocateBlock(r,t){let e=r[this._indexKey];if(e>=0)return e;let o=(this._count+t)*this._stride;o>this.data.length&&this._expand(o);let s=this._count;return r[this._indexKey]=s,this._count+=t,this._dirty.markRange(s,s+t-1),s}markDirty(r){this._dirty.mark(r)}markDirtyRange(r,t){this._dirty.markRange(r,t)}_freeRetired(){for(let r=0;r<this._retiredBuffers.length;r++)this._retiredBuffers[r].destroy();this._retiredBuffers.length=0;for(let r=0;r<this._retiredTextures.length;r++)this._retiredTextures[r].destroy(!0);this._retiredTextures.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this.u32Data=null,this.fl64Data=null,this._buffer=null,this._bufferResource=null,this._freeList=null,this._texture=null,this._textureSource=null)}_expand(r){let t=this.data.length*2;r!==void 0&&t<r&&(t=r),t=pt(t);let e=new Float32Array(t);e.set(this.data),this.data=e,this.u32Data=new Uint32Array(this.data.buffer),this.fl64Data=new Float64Array(this.data.buffer);let o=t/this._stride;if(this._dirty.grow(Math.floor(o)),o>this._freeList.length){let s=new Uint32Array(o);s.set(this._freeList),this._freeList=s}this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this._texture&&(this._retiredTextures.push(this._texture),this._texture=null,this._textureSource=null),this.bufferVersion++}};var li=(r,t,e)=>{r[t]=e[0],r[t+1]=e[1],r[t+2]=e[2],r[t+3]=e[3],r[t+4]=e[4],r[t+5]=e[5],r[t+6]=e[6],r[t+7]=e[7]},qa=(r,t,e,o,s)=>{li(o,s/2,r.worldTransform.elements64),r.skeleton&&(e[s+16]=r.skeleton._bonePitIndex),e[s+17]=r.material._materialIndex,e[s+18]=r.geometry._geometryDataIndex,e[s+20]=r._morph?r._morph._weightIndex:0};function Ka(r,t,e,o,s,i){let n=s.boundsSphere,a=n.radius;if(s.dynamic||a<0){r[t]=0,r[t+1]=0,r[t+2]=0,r[t+3]=-1;return}let c=n.center,l=c.x,u=c.y,h=c.z,m=e[o],f=e[o+1],p=e[o+2],d=e[o+4],g=e[o+5],x=e[o+6],y=e[o+8],_=e[o+9],b=e[o+10];r[t]=m*l+d*u+y*h+e[o+12],r[t+1]=f*l+g*u+_*h+e[o+13],r[t+2]=p*l+x*u+b*h+e[o+14];let v=m*m+f*f+p*p,w=d*d+g*g+x*x,T=y*y+_*_+b*b;r[t+3]=(a+i)*Math.sqrt(Math.max(v,w,T))}var sy=class extends Tr{boundingSpheres=null;writesSpheres=!1;visible;constructor(r=100){super({stride:24,initialSize:r,indexKey:"_storeIndex",copier:qa}),this.visible=new Uint8Array(Math.floor(this.data.length/24))}enableSphereWrites(r){this.writesSpheres=r,r&&this.boundingSpheres===null&&this.data&&(this.boundingSpheres=new Float32Array(Math.floor(this.data.length/24)*4))}set(r){let t=super.set(r);if(t>=0){this._storeVisibility(t,r._worldVisible);let e=r.geometry;this.writeBoundingSphere(t,this.data,t*24,e,r._morph?e._morphBoundsExpansion:0)}return t}writeBoundingSphere(r,t,e,o,s){this.writesSpheres&&Ka(this.boundingSpheres,r*4,t,e,o,s)}writeWorldTransform(r,t){li(this.fl64Data,r*12,t),this.markDirty(r)}writeVisibility(r,t){this._storeVisibility(r,t),this.markDirty(r)}writeVisibilityRange(r,t,e){for(let o=r,s=r+t;o<s;o++)this._storeVisibility(o,e)}_storeVisibility(r,t){this.u32Data[r*24+19]=t,this.visible[r]=t}destroy(){super.destroy(),this.visible=null,this.boundingSpheres=null}_expand(r){super._expand(r);let t=new Uint8Array(Math.floor(this.data.length/24));if(t.set(this.visible),this.visible=t,this.boundingSpheres===null)return;let e=new Float32Array(Math.floor(this.data.length/24)*4);e.set(this.boundingSpheres),this.boundingSpheres=e}};var Ya=(r,t,e,o,s)=>{let{center:i,radius:n}=r.boundsSphere;if(t[s]=i.x,t[s+1]=i.y,t[s+2]=i.z,t[s+3]=r.dynamic?-1:n+r._morphBoundsExpansion,r.morphTargetCount>0){let a=r._morphDeltaBase>=0;e[s+4]=a?r._morphDeltaBase:0,e[s+5]=a?r.morphTargetCount:0,e[s+6]=a&&r._geometryAtlasAllocation?.baseVertex||0}},cy=class extends Tr{constructor(r=100){super({stride:8,indexKey:"_geometryDataIndex",copier:Ya,initialSize:r})}set(r){let t=r._geometryDataStore;return t!==this&&(t?.remove(r),r._geometryDataStore=this),super.set(r)}};var ui=class extends Tt{constructor(r){super(r),this.buffer.off("change",this.onBufferChange,this)}};var Qa=1024,ho=16;function Za(r,t){let e=r,o=t;for(;o;)[e,o]=[o,e%o];return r/e*t}var _y=class{data;_retiredTextures=[];texture;_buffer=null;_retiredBuffers=[];_alignment=0;_texelsPerUnit=0;_end=0;_freePlaces=new Map;_dirtyQueue=[];_dirtyCount=0;_ranges=new Uint32Array(64);bufferVersion=0;_bufferCallBytes=0;constructor(r){let{alignment:t,rendererType:e}=r;if(!(t>0))throw new Error(`MaterialDataStoreBuffer: renderer.limits.minUniformBufferOffsetAlignment is ${t}; the limits system fills it in after the renderer has a context`);this._alignment=Za(t,ho),this._texelsPerUnit=this._alignment/ho,this._bufferCallBytes=e===J.WEBGPU?ai:1/0,this.data=new Float32Array(pt(Qa*4)),this.texture=new G({source:we(this.data)})}enqueueDirty(r){!this.data||r._storeQueued||(r._storeQueued=!0,this._dirtyQueue[this._dirtyCount++]=r)}register(r){let t=r._uploadQueue;t===this&&r._materialIndex!==-1||(t&&t!==this&&t.remove(r),r._uploadQueue=this,r._storeQueued=!1,this._allocate(r),this.enqueueDirty(r))}remove(r){let t=r._materialIndex;if(t<0||(r._materialIndex=-1,!this.data))return;let e=this._units(r),o=this._freePlaces.get(e);o||this._freePlaces.set(e,o=[]),o.push(t)}uniformResource(r){let t=this._buffer??=new st({data:this.data,usage:I.UNIFORM|I.COPY_DST,label:"MaterialStore"}),e=r._materialIndex*ho,o=r._uniformResource;return o&&o.buffer===t&&o.offset===e||(o?.destroy(!1),o=r._uniformResource=new ui({buffer:t,offset:e,size:this._units(r)*this._alignment})),o}update(){let r=this._dirtyQueue,t=this._dirtyCount;if(t===0)return;this._dirtyCount=0;let e=this.data,o=0,s=0,i=1/0,n=-1/0;for(let m=0;m<t;m++){let f=r[m];if(r[m]=null,f._uploadQueue!==this)continue;f._storeQueued=!1;let p=f.data._f32,d=f._materialIndex*4,g=d+p.length;if(e.set(p,d),o*2+2>this._ranges.length){let x=new Uint32Array(this._ranges.length*2);x.set(this._ranges),this._ranges=x}this._ranges[o*2]=d,this._ranges[o*2+1]=g,o++,s+=g-d,d<i&&(i=d),g>n&&(n=g)}if(o===0)return;let a=this._ranges,c=(n-i)*4,l=s*4,u=this.texture.source;if(o*16384+l<c)for(let m=0;m<o;m++)dt(u,a[m*2],a[m*2+1]);else dt(u,i,n);let h=this._buffer;if(h)if(c>=wr&&o*this._bufferCallBytes+l<c)for(let m=0;m<o;m++){let f=a[m*2];h.update((a[m*2+1]-f)*4,f*4)}else h.update(c,i*4)}destroy(){if(this.data){this._buffer?.destroy();for(let r=0;r<this._retiredBuffers.length;r++)this._retiredBuffers[r].destroy();for(let r=0;r<this._retiredTextures.length;r++)this._retiredTextures[r].destroy(!0);this.texture.destroy(!0),this.data=null,this._buffer=null,this._retiredBuffers=null,this._retiredTextures=null,this.texture=null,this._freePlaces=null,this._dirtyQueue=null,this._dirtyCount=0,this._ranges=null}}_units(r){return Math.ceil(r.data._f32.byteLength/this._alignment)}_allocate(r){if(r._materialIndex>=0)return;let t=this._units(r),e=this._freePlaces.get(t)?.pop();if(e===void 0){let o=(this._end+t)*this._alignment;o>this.data.byteLength&&this._expand(o/4),e=this._end*this._texelsPerUnit,this._end+=t}r._materialIndex=e}_expand(r){let t=this.data.length*2;t<r&&(t=r),t=pt(t);let e=new Float32Array(t);e.set(this.data),this.data=e,this._retiredTextures.push(this.texture),this.texture=new G({source:we(this.data)}),this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null),this.bufferVersion++}};var Ja=4,Ay=class{data;_buffer=null;_bufferResource=null;bufferVersion=0;_deltaCursor=0;_deltaCapacity=0;_weightCursor=0;_freeSlots=new Map;_freeDeltaBlocks=new Map;_minDirty=1/0;_maxDirty=-1/0;_retiredBuffers=[];_texture=null;_textureSource=null;constructor(r={}){this._deltaCapacity=r.deltaCapacity??4096;let t=mi(this._deltaCapacity,r.weightCapacity??1024);this.data=new Float32Array(this._deltaCapacity+t)}get buffer(){return this._buffer??=new st({data:this.data,usage:I.STORAGE|I.COPY_DST|I.COPY_SRC,label:"MorphStoreBuffer",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new Tt({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}uploadDeltas(r){let t=r._morphStore;if(t===this)return;if(t){t.freeDeltas(r),L(`MorphStoreBuffer: geometry #${r.uid} was packed by another renderer and draws unmorphed here`);return}let e=r._morphTargets;if(!e||e.length===0)return;let o=r.hasMorphNormals,s=o?8:Ja,i=e.length,n=e[0].positions.length/3,a=n*i*s,c=this._freeDeltaBlocks.get(a),l;c&&c.length>0?l=c.pop():(l=this._deltaCursor,l+a>this._deltaCapacity&&this._growArena(l+a),this._deltaCursor+=a);let u=new Float64Array(i),h=this.data;for(let f=0;f<n;f++){let p=f*3;for(let d=0;d<i;d++){let g=l+(f*i+d)*s,x=e[d].positions,y=x[p],_=x[p+1],b=x[p+2];h[g]=y,h[g+1]=_,h[g+2]=b,h[g+3]=0;let v=y*y+_*_+b*b;if(v>u[d]&&(u[d]=v),o){let w=e[d].normals;h[g+4]=w[p],h[g+5]=w[p+1],h[g+6]=w[p+2],h[g+7]=0}}}let m=0;for(let f=0;f<i;f++)m+=Math.sqrt(u[f]);r._morphBoundsExpansion=m,r._morphDeltaBase=l,r._morphDeltaFloats=a,r._morphStore=this,r._morphTargets=null,this._markDirty(l,l+a-1)}freeDeltas(r){let t=r._morphDeltaBase;if(t<0)return;let e=r._morphDeltaFloats;r._morphDeltaBase=-1,r._morphDeltaFloats=0,r._morphStore=null,this.data&&hi(this._freeDeltaBlocks,e,t)}sync(r){for(let e=0;e<r.length;e++)this.uploadDeltas(r[e].geometry);let t=this._deltaCapacity;for(let e=0;e<r.length;e++){let o=r[e],s=o._morph;s._store!==this&&(s._store?.freeSlot(s),this.allocSlot(s));let i=t+s._slot;s._weightIndex!==i&&(s._weightIndex=i,o._markStoreDirty()),this.writeWeights(s)}this.update()}allocSlot(r){let t=1;for(;t<r.weights.length;)t<<=1;let e=this._freeSlots.get(t),o;e&&e.length>0?o=e.pop():(o=this._weightCursor,this._deltaCapacity+o+t>this.data.length&&this._growWeights(o+t),this._weightCursor+=t),r._slot=o,r._slotSize=t,r._store=this}freeSlot(r){let t=r._slot;if(t<0)return;let e=r._slotSize;r._slot=-1,r._slotSize=0,r._store=null,this.data&&hi(this._freeSlots,e,t)}writeWeights(r){let t=r.weights,e=this.data,o=this._deltaCapacity+r._slot,s=Math.min(t.length,r._slotSize),i=!1;for(let n=0;n<s;n++){let a=t[n];e[o+n]!==a&&(e[o+n]=a,i=!0)}i&&this._markDirty(o,o+s-1)}update(){this._minDirty>this._maxDirty||(this._buffer?.update((this._maxDirty-this._minDirty+1)*4,this._minDirty*4),this._textureSource&&dt(this._textureSource,this._minDirty,this._maxDirty+1),this._minDirty=1/0,this._maxDirty=-1/0)}_freeRetired(){for(let r=0;r<this._retiredBuffers.length;r++)this._retiredBuffers[r].destroy();this._retiredBuffers.length=0}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this._texture=null,this._textureSource=null,this.data=null,this._buffer=null,this._bufferResource=null)}_markDirty(r,t){r<this._minDirty&&(this._minDirty=r),t>this._maxDirty&&(this._maxDirty=t)}_growArena(r){let t=this._deltaCapacity;for(;t<r;)t*=2;this._reallocate(t,this.data.length-this._deltaCapacity)}_growWeights(r){let t=this.data.length-this._deltaCapacity;for(;t<r;)t*=2;this._reallocate(this._deltaCapacity,t)}_reallocate(r,t){t=mi(r,t);let e=new Float32Array(r+t);if(e.set(this.data.subarray(0,this._deltaCursor),0),e.set(this.data.subarray(this._deltaCapacity,this._deltaCapacity+this._weightCursor),r),this.data=e,this._deltaCapacity=r,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:o,height:s}=hr(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==o||this._textureSource.height!==s)&&this._textureSource.resize(o,s),this._textureSource.update()}}_initTexture(){let{width:r,height:t}=hr(this.data.length);return this._textureSource=new ct({resource:this.data,width:r,height:t,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new G({source:this._textureSource}),this._texture}};function hi(r,t,e){let o=r.get(t);o||(o=[],r.set(t,o)),o.push(e)}function mi(r,t){let e=r+t;return t+(pt(e)-e)}var fi=class pi{normal;constant=0;type="plane";constructor(t,e=0){this.normal=t!==void 0?t:new z(1,0,0),this.constant=e}set(t,e){return this.normal.copyFrom(t),this.constant=e,this}setComponents(t,e,o,s){return this.normal.set(t,e,o),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copyFrom(t),this.constant=-(e.x*this.normal.x+e.y*this.normal.y+e.z*this.normal.z),this}copyFrom(t){return this.normal.copyFrom(t.normal),this.constant=t.constant,this}copyTo(t){return t.normal.copyFrom(this.normal),t.constant=this.constant,t}clone(){return new pi().copyFrom(this)}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}normalize(t=this){t!==this&&t.copyFrom(this);let e=1/t.normal.magnitude();return t.normal.multiplyScalar(e),t.constant*=e,t}distanceToPoint(t){return this.normal.x*t.x+this.normal.y*t.y+this.normal.z*t.z+this.constant}projectPoint(t,e){return e||=new z,e.copyFrom(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}intersectsRay(t){return t.intersectsPlane(this)}applyMatrix4(t,e=this){e!==this&&e.copyFrom(this);let o=t.elements,s=o[0],i=o[1],n=o[2],a=o[4],c=o[5],l=o[6],u=o[8],h=o[9],m=o[10],f=e.normal.x,p=e.normal.y,d=e.normal.z,g=(c*m-l*h)*f+(n*h-i*m)*p+(i*l-n*c)*d,x=(l*u-a*m)*f+(s*m-n*u)*p+(n*a-s*l)*d,y=(a*h-c*u)*f+(i*u-s*h)*p+(s*c-i*a)*d,_=1/(Math.sqrt(g*g+x*x+y*y)||1),b=g*_,v=x*_,w=y*_,T=-e.constant*f,A=-e.constant*p,B=-e.constant*d,D=s*T+a*A+u*B+o[12],C=i*T+c*A+h*B+o[13],F=n*T+l*A+m*B+o[14];return e.normal.set(b,v,w),e.constant=-(D*b+C*v+F*w),e}toString(){return`[@pixi/3d/math:Plane normal=(${this.normal.x}, ${this.normal.y}, ${this.normal.z}) constant=${this.constant}]`}};var di=class xi{_planes;constructor(t,e,o,s,i,n){this._planes=new Float32Array(24);for(let a=0;a<24;a+=4)this._planes[a]=1;t!==void 0&&this._writePlane(0,t),e!==void 0&&this._writePlane(1,e),o!==void 0&&this._writePlane(2,o),s!==void 0&&this._writePlane(3,s),i!==void 0&&this._writePlane(4,i),n!==void 0&&this._writePlane(5,n)}get planesData(){return this._planes}set(t,e,o,s,i,n){return this._writePlane(0,t),this._writePlane(1,e),this._writePlane(2,o),this._writePlane(3,s),this._writePlane(4,i),this._writePlane(5,n),this}setFromProjectionMatrix(t){let e=t.elements,o=e[0],s=e[1],i=e[2],n=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],m=e[9],f=e[10],p=e[11],d=e[12],g=e[13],x=e[14],y=e[15],_=this._planes;return Wt(_,0,n-o,u-a,p-h,y-d),Wt(_,4,n+o,u+a,p+h,y+d),Wt(_,8,n+s,u+c,p+m,y+g),Wt(_,12,n-s,u-c,p-m,y-g),Wt(_,16,n-i,u-l,p-f,y-x),Wt(_,20,n+i,u+l,p+f,y+x),this}copyFrom(t){return this._planes.set(t._planes),this}copyTo(t){return t._planes.set(this._planes),t}clone(){return new xi().copyFrom(this)}equals(t){let e=this._planes,o=t._planes;for(let s=0;s<24;s++)if(e[s]!==o[s])return!1;return!0}getPlane(t,e){e||=new fi;let o=t*4;return e.normal.set(this._planes[o],this._planes[o+1],this._planes[o+2]),e.constant=this._planes[o+3],e}containsPoint(t){let e=this._planes,o=t.x,s=t.y,i=t.z;for(let n=0;n<24;n+=4)if(e[n]*o+e[n+1]*s+e[n+2]*i+e[n+3]<0)return!1;return!0}intersectsBox(t){let e=this._planes,o=t.min.x,s=t.min.y,i=t.min.z,n=t.max.x,a=t.max.y,c=t.max.z;for(let l=0;l<24;l+=4){let u=e[l],h=e[l+1],m=e[l+2],f=u>0?n:o,p=h>0?a:s,d=m>0?c:i;if(u*f+h*p+m*d+e[l+3]<0)return!1}return!0}intersectsSphere(t){if(t.radius<0)return!1;let e=this._planes,o=t.center.x,s=t.center.y,i=t.center.z,n=-t.radius;for(let a=0;a<24;a+=4)if(e[a]*o+e[a+1]*s+e[a+2]*i+e[a+3]<n)return!1;return!0}toString(){return"[@pixi/3d/math:Frustum]"}_writePlane(t,e){let o=t*4;this._planes[o]=e.normal.x,this._planes[o+1]=e.normal.y,this._planes[o+2]=e.normal.z,this._planes[o+3]=e.constant}};function Wt(r,t,e,o,s,i){let n=1/Math.sqrt(e*e+o*o+s*s);r[t]=e*n,r[t+1]=o*n,r[t+2]=s*n,r[t+3]=i*n}var gi=new z,mo=new zt,tc={x:0,y:0};function ec(r){let t=r.elements;t[1]=-t[1],t[5]=-t[5],t[9]=-t[9],t[13]=-t[13]}function rc(r,t,e){let o=r.elements;o[0]+=t*o[3],o[4]+=t*o[7],o[8]+=t*o[11],o[12]+=t*o[15],o[1]+=e*o[3],o[5]+=e*o[7],o[9]+=e*o[11],o[13]+=e*o[15]}function oc(r){let t=r.elements;t[2]=.5*(t[2]+t[3]),t[6]=.5*(t[6]+t[7]),t[10]=.5*(t[10]+t[11]),t[14]=.5*(t[14]+t[15])}function yi(r,t,e,o){rc(r,t.x,t.y),e&&ec(r),o&&oc(r)}var fo=class{uniformGroup;bindGroup;position=new z;view=new E;projection=new E;viewProjection=new E;previousViewProjection=new E;viewportUvScale=new zt(1,1);lightTiles=new ri;frustum;frame=new et;_currentSession=null;_lastViewProjection=new E;_hasHistory=!1;constructor(r=new di){this.frustum=r,this.uniformGroup=new rt({uCameraPosition:{value:this.position,type:"vec3<f32>"},uViewMatrix:{value:this.view,type:"mat4x4<f32>"},uProjectionMatrix:{value:this.projection,type:"mat4x4<f32>"},uViewProjectionMatrix:{value:this.viewProjection,type:"mat4x4<f32>"},uPreviousViewProjectionMatrix:{value:this.previousViewProjection,type:"mat4x4<f32>"},uViewportUVScale:{value:this.viewportUvScale,type:"vec2<f32>"},uLightTileTransform:{value:this.lightTiles.tileTransform,type:"vec4<f32>"},uLightTiles:{value:this.lightTiles.masks,type:"vec4<i32>",size:gr},uLightDepthMasks:{value:this.lightTiles.depthMasks,type:"vec4<i32>",size:yr},uLightDepthPlane:{value:this.lightTiles.depthPlane,type:"vec4<f32>"}}),this.uniformGroup.isStatic=!0,this.uniformGroup.ubo=!1,this.bindGroup=new Z({camera:this.uniformGroup})}set(r,t,e,o=!1,s=!1,i=tc){return this.position.copyFrom(r),this.view.copyFrom(t),this.projection.copyFrom(e),yi(this.projection,i,o,s),this.viewProjection.multiplyMatrices(this.projection,t),this.lightTiles.invalidate(),this.uniformGroup.update(),this}setViewportUvScale(r,t){return this.viewportUvScale.set(r,t),this.uniformGroup.update(),this}setViewport(r,t=!1){return this.lightTiles.setViewport(r,t)&&this.uniformGroup.update(),this}prepareLightTiles(r){this.lightTiles.prepare(r,this.viewProjection,this.view)&&this.uniformGroup.update()}syncFromCamera(r,t=!1,e=!1,o){r.worldTransform.extractPosition(gi);let{x:s,y:i}=r.jitter,n=o&&o.width>0&&o.height>0;mo.set(n?2*s/o.width:0,n?-2*i/o.height:0),this.set(gi,r.view,r.projection,t,e,mo);let a=this.previousViewProjection;return a.copyFrom(this._hasHistory?this._lastViewProjection:r.viewProjection),yi(a,mo,t,e),this._lastViewProjection.copyFrom(r.viewProjection),this._hasHistory=!0,this}destroy(){this.lightTiles.destroy(),this._currentSession=null,this.bindGroup.destroy(),this.uniformGroup.buffer?.destroy()}};function nt(r){return r._cameraData??=new fo(r.frustum)}function Vy(r,t){return r==="gpu"&&!t?"cpu":r}var sc={},ic={forward:5e4,shadow:2e4},_i;function Oy(r){let t=sc[r];return t!==void 0?t:(_i??=Qt.apple.device||Ir(),_i?ic[r]:0)}var Se=new Float32Array(24);function Ny(r,t){let e=t[0],o=t[1],s=t[2],i=t[4],n=t[5],a=t[6],c=t[8],l=t[9],u=t[10],h=t[12],m=t[13],f=t[14];if(e===1&&n===1&&u===1&&o===0&&s===0&&i===0&&a===0&&c===0&&l===0&&h===0&&m===0&&f===0)return r;for(let p=0;p<6;p++){let d=p*4,g=r[d],x=r[d+1],y=r[d+2],_=e*g+o*x+s*y,b=i*g+n*x+a*y,v=c*g+l*x+u*y,w=1/Math.sqrt(_*_+b*b+v*v);Se[d]=_*w,Se[d+1]=b*w,Se[d+2]=v*w,Se[d+3]=(h*g+m*x+f*y+r[d+3])*w}return Se}function Wy(r,t,e,o,s){let i=!1;return e.lastAtlasBufferVersion!==r.bufferVersion&&(e.lastAtlasBufferVersion=r.bufferVersion,i=!0),e.lastMaterialStoreBufferVersion!==t.bufferVersion&&(e.lastMaterialStoreBufferVersion=t.bufferVersion,i=!0),e.lastMorphStoreBufferVersion!==o.bufferVersion&&(e.lastMorphStoreBufferVersion=o.bufferVersion,i=!0),s&&e.lastGeometryStoreBufferVersion!==s.bufferVersion&&(e.lastGeometryStoreBufferVersion=s.bufferVersion,i=!0),i}var qy=.1,bi=new E,Ti=new E,xt=new Float64Array(4);function Si(r,t,e,o,s){s.length=e;for(let i=1;i<=e;i++){let n=i/e,a=r*Math.pow(t/r,n),c=r+(t-r)*n;s[i-1]=o*a+(1-o)*c}return s}function Ai(r,t){bi.getInverse(r.viewProjection),Ti.multiplyMatrices(t,bi)}function nc(r,t){let e=Ti.elements,o=1/0,s=-1/0,i=0,n=0;for(let a=0;a<2;a++){let c=a===0?r:t;for(let l=-1;l<=1;l+=2)for(let u=-1;u<=1;u+=2){let h=e[0]*u+e[4]*l+e[8]*c+e[12],m=e[1]*u+e[5]*l+e[9]*c+e[13],f=e[2]*u+e[6]*l+e[10]*c+e[14],p=e[3]*u+e[7]*l+e[11]*c+e[15],d=f/p;i+=h/p,n+=m/p,d<o&&(o=d),d>s&&(s=d)}}xt[0]=o,xt[1]=s,xt[2]=i*.125,xt[3]=n*.125}function vi(r,t){let e=r.projection.elements;return(e[10]*-t+e[14])/(e[11]*-t+e[15])}function Bi(r,t,e){let o=r.elements,s=1/(t-e);o[10]=s,o[14]=t*s}function Sr(r,t,e){let o=2*t/e;return Math.floor(r/o)*o}function Ci(r,t,e,o,s,i=!0){nc(vi(r,t),vi(r,e));let n=r.projection.elements,a=r.mode==="orthographic"?1:e,c=a/n[5],l=a/n[0],u=(e-t)*.5,h=Math.sqrt(l*l+c*c+u*u),m=-xt[1]-h*Mi,f=-xt[0],p=Sr(xt[2],h,s),d=Sr(xt[3],h,s);o.makeOrthographic(p-h,p+h,d+h,d-h,m,f),i&&Bi(o,m,f)}var wi=new $,Mi=4;function Di(r,t,e,o,s=!0){r.applyMatrix4(t,wi);let{min:i,max:n}=wi,a=(n.x-i.x)*.5*1.1,c=(n.y-i.y)*.5*1.1,l=Sr((i.x+n.x)*.5,a,o),u=Sr((i.y+n.y)*.5,c,o),h=-n.z-Math.max(a,c)*Mi,m=-i.z;e.makeOrthographic(l-a,l+a,u+c,u-c,h,m),s&&Bi(e,h,m)}var po={low:512,medium:1024,high:2048,ultra:4096};function Qy(r){return!!(r.castShadow&&r._gpuShadowData&&r._worldVisible&&r._shadowDataIndex>=0)}function Zy(r){let t=r.cascades;if(t)for(let e=0;e<t.length;e++)t[e]?.cameraData.destroy();r.cullResults?.release()}function xo(r,t,e){return!e&&(r===0||r>1&&t%r!==0)}function go(r,t){return r==="manual"?0:typeof r=="number"?r:r[t]??1}var jt=16;function yo(r){return r.type!=="directional"||r.shadow.cascades===void 0?1:Math.min(Math.max(r.shadow.cascades,1),4)}function Fi(r,t){let e=po[r],o=new Q({width:e,height:e,format:"depth32float",scaleMode:"linear",viewDimension:"2d-array",autoGenerateMipmaps:!1,arrayLayerCount:t,compare:"less"});return new re({colorTextures:0,depthStencilTexture:o})}function zi(r,t,e,o){t.getInverse(r.worldTransform);let s=r.range||1e3,i=1,n=s;if(e.makePerspective(r.coneAngle*2*H,1,i,n),o){let a=e.elements;a[10]=n/(i-n),a[14]=n*i/(i-n)}}function r_(r,t,e){return new rt({uGlobalLightParams:{value:new Float32Array([0,0,0,0]),type:"vec4<f32>"},uTime:{value:0,type:"f32"},uFogColor:{value:new Float32Array([0,0,0]),type:"vec3<f32>"},uDisplayExposure:{value:1,type:"f32"},uFogParams:{value:new Float32Array([0,0,0]),type:"vec3<f32>"},uExposure:{value:1,type:"f32"},uHemisphereSky:{value:new Float32Array([0,0,0]),type:"vec3<f32>"},uHemisphereGround:{value:new Float32Array([0,0,0]),type:"vec3<f32>"},uHemisphereUp:{value:new Float32Array([0,1,0]),type:"vec3<f32>"},...e,uLightData:{value:r,type:"vec4<f32>",size:128},uShadowData:{value:t,type:"vec4<f32>",size:jt*6}},{isStatic:!0,ubo:!0})}var Pi={bindGroups:["local"],gl:{vertex:`#version 300 es
      {{header}}
      void main() {
          gl_Position = vec4(aPosition, 0.0, 1.0);
          vUv = aPosition * 0.5 + 0.5;
      }
    `,fragment:`#version 300 es
      {{header}}

      float geometrySchlickGGX(float NdotV, float roughness) {
          float a = roughness;
          float k = (a * a) / 2.0;
          return NdotV / (NdotV * (1.0 - k) + k);
      }

      float geometrySmith(vec3 N, vec3 V, vec3 L, float roughness) {
          float NdotV = max(dot(N, V), 0.0);
          float NdotL = max(dot(N, L), 0.0);
          float ggx1 = geometrySchlickGGX(NdotV, roughness);
          float ggx2 = geometrySchlickGGX(NdotL, roughness);
          return ggx1 * ggx2;
      }

      vec2 integrateBRDF(float NdotV, float roughness, uint sampleCount) {
          vec3 V = vec3(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
          vec3 N = vec3(0.0, 0.0, 1.0);

          float A = 0.0;
          float B = 0.0;

          for(uint i = 0u; i < sampleCount; i++) {
              vec2 Xi = hammersley(i, sampleCount);
              vec3 H = importanceSampleGGX(Xi, N, roughness);
              vec3 L = normalize(2.0 * dot(V, H) * H - V);

              float NdotL = max(L.z, 0.0);
              float NdotH = max(H.z, 0.0);
              float VdotH = max(dot(V, H), 0.0);

              if(NdotL > 0.0) {
                  float G = geometrySmith(N, V, L, roughness);
                  float G_Vis = (G * VdotH) / (NdotH * NdotV);
                  float Fc = pow(1.0 - VdotH, 5.0);

                  A += (1.0 - Fc) * G_Vis;
                  B += Fc * G_Vis;
              }
          }

          return vec2(A / float(sampleCount), B / float(sampleCount));
      }

      out vec4 fragColor;

      void main() {
          float NdotV = vUv.x;
          float roughness = vUv.y;
          float clampedNdotV = max(NdotV, 0.001);
          float clampedRoughness = max(roughness, 0.01);
          
          vec2 result = integrateBRDF(clampedNdotV, clampedRoughness, uint(sampleCount));
          fragColor = vec4(result.x, result.y, 0.0, 1.0);
      }
    `}};var Ei={bindGroups:["local"],gpu:`
{{header}}

fn geometrySchlickGGX(NdotV: f32, roughness: f32) -> f32 {
   let a = roughness;
   let k = (a * a) / 2.0;
   
   return NdotV / (NdotV * (1.0 - k) + k);
}

fn geometrySmith(N: vec3<f32>, V: vec3<f32>, L: vec3<f32>, roughness: f32) -> f32 {
   let NdotV = max(dot(N, V), 0.0);
   let NdotL = max(dot(N, L), 0.0);
   let ggx1 = geometrySchlickGGX(NdotV, roughness);
   let ggx2 = geometrySchlickGGX(NdotL, roughness);
   
   return ggx1 * ggx2;
}

fn integrateBRDF(NdotV: f32, roughness: f32, sampleCount: u32) -> vec2<f32> {
   let V = vec3<f32>(sqrt(1.0 - NdotV * NdotV), 0.0, NdotV);
   let N = vec3<f32>(0.0, 0.0, 1.0);
   
   var A = 0.0;
   var B = 0.0;
   
   for (var i = 0u; i < sampleCount; i++) {
       let Xi = hammersley(i, sampleCount);
       let H = importanceSampleGGX(Xi, N, roughness);
       let L = normalize(2.0 * dot(V, H) * H - V);
       
       let NdotL = max(L.z, 0.0);
       let NdotH = max(H.z, 0.0);
       let VdotH = max(dot(V, H), 0.0);
       
       if NdotL > 0.0 {
           let G = geometrySmith(N, V, L, roughness);
           let G_Vis = (G * VdotH) / (NdotH * NdotV);
           let Fc = pow(1.0 - VdotH, 5.0);
           
           A += (1.0 - Fc) * G_Vis;
           B += Fc * G_Vis;
       }
   }
   
   A = A / f32(sampleCount);
   B = B / f32(sampleCount);
   
   return vec2<f32>(A, B);
}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  output.vUv = vec2<f32>(input.aPosition.x * 0.5 + 0.5, -input.aPosition.y * 0.5 + 0.5);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
   let NdotV = input.vUv.x;
   let roughness = input.vUv.y;
   
   let clampedNdotV = max(NdotV, 0.001);
   
   let clampedRoughness = max(roughness, 0.01);
   
   let result = integrateBRDF(clampedNdotV, clampedRoughness, u32(local.sampleCount));
   
   return vec4<f32>(result.x, result.y, 0.0, 1.0);
}
`};var ac={bindGroups:["local"],gpu:Ei.gpu,gl:Pi.gl};function h_(r){let{renderer:t}=r,e=r.size??256,o=r.sampleCount??1024,s={name:"brdfLut",requires:[br],attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{local:{sampleCount:"f32"}}},i=new Z({local:new rt({sampleCount:{value:o,type:"f32"}})}),n=t.material3d.compileIsolatedShader([s],ac,{0:i}),a=Gr.create({width:e,height:e,format:"rg16float"}).source,c=new G({source:a}),l=$t(),u=t.renderTarget.renderTarget?t.renderTarget.getBindState():null;return t.renderTarget.bind({target:a,clear:!0}),t.encoder.draw({geometry:l,shader:n,state:ot.default2d}),u&&t.renderTarget.bind(u),i.destroy(),n.destroy(),c}var cc=new et,_o={x:0,y:0,width:0,height:0};function Ar(r){return r+.5|0}function Gi(r,t,e,o,s,i,n){let a=Ar((r.x-e)*t),c=Ar((r.y-o)*t),l=Ar(r.width*t),u=Ar(r.height*t);return a<0&&(l+=a,a=0),c<0&&(u+=c,c=0),a>s.width-1&&(a=s.width-1),c>s.height-1&&(c=s.height-1),l>s.width-a&&(l=s.width-a),u>s.height-c&&(u=s.height-c),l<1&&(l=1),u<1&&(u=1),i&&(c=s.height-u-c),n.x=s.x+a,n.y=s.y+c,n.width=l,n.height=u,n}function Li(r,t,e,o){let s=t.colorTexture.source;_o.width=s.pixelWidth,_o.height=s.pixelHeight;let i=e.type===J.WEBGL&&t.isRoot;return Gi(r,s.resolution,0,0,_o,i,o)}function Ri(r,t,e,o){let s=nt(r).frame;if(s.width<=0||s.height<=0)return null;let i=r.renderTexture!==null,n=i?1:o,a=nt(t.view3d.camera).frame;return Gi(s,n,i?0:a.x,i?0:a.y,e,!i&&t.renderer.type===J.WEBGL&&t.defaultTarget.isRoot,cc)}var Ii=new E,Ui=new E,ki=new E,Ae=new et,yt=new et,bo=new zt,Ht=new et,_t=new Kt,gt=new Fr;function lc(r,t,e){let{width:o,height:s}=r,{x:i,y:n}=r.anchor,{x:a,y:c,width:l,height:u}=t.viewport;Ht.set((a-i)*o,(c-n)*s,l*o,u*s),_t.copyFrom(r.worldTransform),_t.tx-=e.x,_t.ty-=e.y}function Vi(r,t,e,o){return gt.clear(),gt.addFrame(r.x,r.y,r.x+r.width,r.y+r.height,t),o.x=gt.minX,o.y=gt.minY,o.width=gt.maxX-gt.minX,o.height=gt.maxY-gt.minY,o.fit(e)}function uc(r){let t=r.clippingPlane;if(!t)return;let e=r.projection.elements,{x:o,y:s,z:i}=t.normal,n=t.constant,a=(Math.sign(o)+e[8])/e[0],c=(Math.sign(s)+e[9])/e[5],l=-1,u=(1+e[10])/e[14],h=2/(o*a+s*c+i*l+n*u);e[2]=o*h,e[6]=s*h,e[10]=i*h+1,e[14]=n*h}function Oi(r,t,e,o){r.view.getInverse(r.worldTransform),r.computeProjection(t.width/t.height,r.projection);let{x:s,y:i,width:n,height:a}=t,{a:c,b:l,c:u,d:h,tx:m,ty:f}=e,{x:p,y:d,width:g,height:x}=o;Ii.set(n/2,0,0,s+n/2,0,-a/2,0,i+a/2,0,0,1,0,0,0,0,1),Ui.set(c,u,0,m,l,h,0,f,0,0,1,0,0,0,0,1),ki.set(2/g,0,0,-(2*p)/g-1,0,-2/x,0,2*d/x+1,0,0,1,0,0,0,0,1),r.projection.premultiply(ki.multiply(Ui).multiply(Ii)),uc(r),r.viewProjection.multiplyMatrices(r.projection,r.view),r.frustum.setFromProjectionMatrix(r.viewProjection)}function hc(r,t,e,o){lc(r,t,o);let s=Vi(Ht,_t,e,nt(t).frame);if(!(s.width<=0||s.height<=0))return Oi(t,Ht,_t,s),s}function mc(r,t,e){let{x:o,y:s,width:i,height:n}=r.viewport;Ht.set(o*t,s*e,i*t,n*e),_t.identity(),yt.set(0,0,t,e);let a=Vi(Ht,_t,yt,nt(r).frame);if(!(a.width<=0||a.height<=0))return Oi(r,Ht,_t,a),a}function Ni(r,t){let e=nt(r);if(e._currentSession===t)return;e._currentSession=t;let{view3d:o,renderer:s}=t;if(r.view3d!==o)throw new Error("A render pass camera must live in the View3D it draws from. Add it to the view first, e.g. `view.root.addChild(camera)`.");let i=s.type===J.WEBGPU,n=r.renderTexture;if(n){let{frame:u,source:h}=n,m=Math.round(u.width*h.resolution),f=Math.round(u.height*h.resolution);mc(r,m,f),e.setViewportUvScale(1,1),yt.set(0,0,m,f)}else Ae.x=0,Ae.y=0,Ae.width=t.defaultTarget.width,Ae.height=t.defaultTarget.height,hc(o,r,Ae,s.globalUniforms.globalUniformData.offset),r===o.camera&&Li(e.frame,t.defaultTarget,s,t.viewport),o._graph.sceneViewport(t,yt),o._graph.setViewportUvScale(yt.width,yt.height,bo),e.setViewportUvScale(bo.x,bo.y);let a=r===o.camera?yt:Ri(r,t,yt,o._graph.resolution);i&&a&&e.setViewport(a,!0);let c=n?s.renderTarget.getRenderTarget(n):t.defaultTarget,l=s.renderTarget.isFrontFaceInverted(c,t.defaultTarget.flipY);e.syncFromCamera(r,l,i,a)}function b_(r,t){let e=nt(r);e.prepareLightTiles(t);let{renderer:o}=t;o.type===J.WEBGPU&&o.ubo.updateUniformGroup(e.uniformGroup)}var $i={x:0,y:1,z:0};var fc=new Ft,pc=new Ft;function B_(r,t,e,o){let s=r.intensity??1;pr(t,0,fc.setValue(r.skyColor),s),pr(e,0,pc.setValue(r.groundColor),s);let i=r.up??$i,n=i.x*i.x+i.y*i.y+i.z*i.z,a=n>0?1/Math.sqrt(n):0;o[0]=i.x*a,o[1]=i.y*a,o[2]=i.z*a}var Wi={name:"acesToneMapping",gpu:{header:`
fn acesTonemap(linearColor: vec3<f32>) -> vec3<f32> {
  let inMat = mat3x3<f32>(
    vec3<f32>(0.59719, 0.07600, 0.02840),
    vec3<f32>(0.35458, 0.90834, 0.13383),
    vec3<f32>(0.04823, 0.01566, 0.83777),
  );
  let outMat = mat3x3<f32>(
    vec3<f32>(1.60475, -0.10208, -0.00327),
    vec3<f32>(-0.53108, 1.10813, -0.07276),
    vec3<f32>(-0.07367, -0.00605, 1.07602),
  );

  var color = inMat * (linearColor * (1.0 / 0.6));

  let a = color * (color + vec3<f32>(0.0245786)) - vec3<f32>(0.000090537);
  let b = color * (0.983729 * color + vec3<f32>(0.4329510)) + vec3<f32>(0.238081);
  color = a / b;

  return clamp(outMat * color, vec3<f32>(0.0), vec3<f32>(1.0));
}
`,fragment:{end:`
  finalColor = acesTonemap(finalColor);
  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{header:`
vec3 acesTonemap(vec3 linearColor) {
  const mat3 inMat = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  const mat3 outMat = mat3(
    vec3(1.60475, -0.10208, -0.00327),
    vec3(-0.53108, 1.10813, -0.07276),
    vec3(-0.07367, -0.00605, 1.07602)
  );

  vec3 color = inMat * (linearColor * (1.0 / 0.6));

  vec3 a = color * (color + 0.0245786) - 0.000090537;
  vec3 b = color * (0.983729 * color + 0.4329510) + 0.238081;
  color = a / b;

  return clamp(outMat * color, 0.0, 1.0);
}
`,fragment:{end:`
  finalColor = acesTonemap(finalColor);
  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}};var ji={name:"reinhardToneMapping",gpu:{fragment:{end:`
  finalColor = finalColor / (finalColor + vec3<f32>(1.0));

  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{fragment:{end:`
  finalColor = finalColor / (finalColor + vec3(1.0));

  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}};var Br={name:"srgbEncode",gpu:{fragment:{end:`
  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{fragment:{end:`
  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}};var Hi={name:"uncharted2ToneMapping",gpu:{header:`
fn uncharted2Curve(x: vec3<f32>) -> vec3<f32> {
  let A = 0.15;
  let B = 0.50;
  let C = 0.10;
  let D = 0.20;
  let E = 0.02;
  let F = 0.30;
  return ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F;
}

fn uncharted2Tonemap(color: vec3<f32>) -> vec3<f32> {
  let exposureBias = 2.0;
  let W = vec3<f32>(11.2);
  let curr = uncharted2Curve(color * exposureBias);
  let whiteScale = vec3<f32>(1.0) / uncharted2Curve(W);
  return curr * whiteScale;
}
`,fragment:{end:`
  finalColor = uncharted2Tonemap(finalColor);

  finalColor = pow(finalColor, vec3<f32>(1.0 / 2.2));
`}},gl:{header:`
vec3 uncharted2Curve(vec3 x) {
  float A = 0.15;
  float B = 0.50;
  float C = 0.10;
  float D = 0.20;
  float E = 0.02;
  float F = 0.30;
  return ((x * (A * x + C * B) + D * E) / (x * (A * x + B) + D * F)) - E / F;
}

vec3 uncharted2Tonemap(vec3 color) {
  float exposureBias = 2.0;
  vec3 W = vec3(11.2);
  vec3 curr = uncharted2Curve(color * exposureBias);
  vec3 whiteScale = vec3(1.0) / uncharted2Curve(W);
  return curr * whiteScale;
}
`,fragment:{end:`
  finalColor = uncharted2Tonemap(finalColor);

  finalColor = pow(finalColor, vec3(1.0 / 2.2));
`}}};var dc={aces:Wi,reinhard:ji,uncharted2:Hi,none:Br,custom:null},xc={name:"outputStraightColor",gpu:{fragment:{end:"finalColor = select(finalColor, finalColor / fxColor.a, fxColor.a > 0.0001);"}},gl:{fragment:{end:"finalColor = fxColor.a > 0.0001 ? finalColor / fxColor.a : finalColor;"}}},gc={name:"outputPremultiplyColor",gpu:{fragment:{end:"finalColor = select(finalColor, finalColor * fxColor.a, fxColor.a > 0.0001);"}},gl:{fragment:{end:"finalColor = fxColor.a > 0.0001 ? finalColor * fxColor.a : finalColor;"}}},yc={name:"outputDither",gpu:{fragment:{end:"finalColor += (fract(52.9829189 * fract(dot(input.position.xy, vec2<f32>(0.06711056, 0.00583715)))) - 0.5) / 255.0 * fxColor.a;"}},gl:{fragment:{end:"finalColor += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0 * fxColor.a;"}}};function Xi(r){let t=r?dc[r]:null;return t?[xc,t,gc,yc]:[]}var Cr={target:null,clear:te.NONE},_c=new et,bc={name:"colorOutputDraw",attributes:{aPosition:"float32x2"},bindings:{local:{uSource:"texture_2d<f32>",uOffset:"vec2<f32>"}}},vc={bindGroups:["local"],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = textureLoad(uSource, vec2<i32>(input.position.xy + local.uOffset), 0);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = texelFetch(uSource, ivec2(gl_FragCoord.xy + uOffset), 0);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},V_=class{_renderer;_uniforms=new rt({uOffset:{value:new Float32Array(2),type:"vec2<f32>"}});_bindGroup;_shaders=new Map;_state;constructor(r){this._renderer=r,this._bindGroup=new Z({local:this._uniforms,uSource:G.WHITE.source});let t=new ot;t.blend=!1,t.depthTest=!1,t.depthMask=!1,t.culling=!1,this._state=t}draw(r,t,e,o){let s=this._renderer,{viewport:i}=t,n=e.frame,a=e.source.resolution,c=Math.round(n.x*a),l=Math.round(n.y*a),u=this._uniforms.uniforms.uOffset;u[0]=i.x-c,u[1]=i.y-l,this._uniforms.update();let h="uniformBatch"in s.renderPipes?s.renderPipes.uniformBatch.getUboResource(this._uniforms):this._uniforms;this._bindGroup.setResource(h,"local"),this._bindGroup.setResource(t.target.colorTexture,"uSource");let m=this._shaders.get(o);m||(m=s.material3d.compileIsolatedShader([bc,...Xi(o)],vc,{0:this._bindGroup}),this._shaders.set(o,m)),Cr.target=e,Cr.clear=e.noFrame?te.COLOR:te.NONE,s.renderTarget.bind(Cr),Cr.target=null,r.setViewport(_c.set(c,l,i.width,i.height)),r.renderGeometry($t(),m,this._state),this._bindGroup.setResource(G.WHITE.source,"uSource")}destroy(){for(let r of this._shaders.values())r.destroy();this._shaders=null,this._bindGroup.destroy()}};function $_(r){return(r.cache??(r.sort==="key"?"auto":"never"))==="auto"}var qi=new E,Ki=new z,wc=new Is,Tc=new $,Sc=new z,Ac=.001,Bc=.15,Cc=3,Mc=50,Dc=.15,vo=256,Fc="Shadow: shadow.bounds and shadow.cascades are both set \u2014 cascades take precedence and the bounds box is ignored. Use bounds for a fixed region or cascades for a camera-following shadow, not both.",zc="Shadow auto-fit box spans a large scene, so shadows may look soft. Raise view3d.shadowQuality, set light.shadow.bounds to the area that needs shadows, or, for a scene the camera roams across, enable cascades: light.shadow.cascades = 3.",Pc=`Too many shadow maps for the shadow budget of ${jt}: each shadow-casting light takes one, or one per cascade. Lights past the budget render without shadows.`,e0=class extends Rs{_renderTarget=null;_layerCount=0;_quality="medium";_frameCount=0;_hasCastersValue=!1;_hasCastersFrame=-1;_sceneCasterBounds=new $;_sceneBoundsFrame=-1;_destroyed=!1;targetVersion=0;_view3d=null;shadowMapHandle;constructor(r){super(r),this.shadowMapHandle=r.shadowMapHandle}get renderTarget(){return this._renderTarget===null&&(this._renderTarget=Fi(this._quality,Math.max(this._layerCount,1))),this._renderTarget}_growAtlas(r){r<=this._layerCount||(this._layerCount=Math.min(r,jt),this._releaseTarget())}set quality(r){r!==this._quality&&(this._quality=r,this._releaseTarget())}get quality(){return this._quality}beginFrame(r){this._view3d=r,this.quality=r.shadowQuality,this._frameCount++,r._shadowDataList.reset()}unload(){this._releaseTarget()}_releaseTarget(){let r=this._renderTarget;if(!r)return;this._renderTarget=null,this.targetVersion++,this._view3d&&this._bindShadowSource(this._view3d,js.source);let t=r.depthStencilTexture;r.destroy(),t.destroy()}_bindShadowSource(r,t){let{group:e,slot:o}=r._graph.globalTextureBindings.shadowMap;e.getResource(o)!==t&&(e.setResource(t,o),r._invalidateBundleCaches())}setup(r){r.produce(this.shadowMapHandle)}condition(r){let t=r.lights;for(let e=0;e<t.length;e++)if(t[e].canCastShadow)return this._hasCasters(r.view3d);return!1}_hasCasters(r){if(this._hasCastersFrame===this._frameCount)return this._hasCastersValue;this._hasCastersFrame=this._frameCount;let t=r._meshBatches,e=!1;for(let o=0;o<t.length&&!e;o++)e=(t[o].drawLists[this.bit]?.view.count??0)>0;return this._hasCastersValue=e,e}getShadowGPUData(r){return r._gpuShadowData??={inverseLightMatrix:new E,lightProjectionMatrix:new E,targetVersion:this.targetVersion}}_cascadeSlot(r,t){let e=this.getShadowGPUData(r).cascades??=[];return e[t]??={cameraData:new fo,bias:0,normalBias:0,mapSize:0,cascadeCount:0,splits:null,needsRender:!0}}_commitCascadeCamera(r,t,e){qi.getInverse(t),qi.extractPosition(Ki);let o=r.cameraData;o.set(Ki,t,e),o.frustum.setFromProjectionMatrix(o.viewProjection)}updateLightShadowData(r,t){if(!r.canCastShadow)return;let e=t.camera,o=this.getShadowGPUData(r),{inverseLightMatrix:s,lightProjectionMatrix:i}=o,n=o.targetVersion!==this.targetVersion,a=po[this._quality],c=r._shadowRefreshRequested,l=r.shadow.update,u=r.shadow.bias??Ac;if(r.type==="spot"||r.shadow.cascades===void 0){let g=this._cascadeSlot(r,0),x=xo(go(l,0),this._frameCount,c);if(!x)if(r.type==="spot")zi(r,s,i,this._applyZRangeFix),this._commitCascadeCamera(g,s,i),g.normalBias=r.shadow.normalBias??Bc;else{let y=r.shadow.bounds??this._resolveAutoShadowBounds(r,t,a);y!==void 0&&!y.isEmpty()&&(s.getInverse(r.worldTransform),Di(y,s,i,a,this._applyZRangeFix),this._commitCascadeCamera(g,s,i),g.normalBias=this._resolveNormalBias(r,i,a))}g.bias=u,g.mapSize=a,g.cascadeCount=0,g.splits=null,g.needsRender=n||!x;return}r.shadow.bounds!==void 0&&at("pixijs-3d-shadow-bounds-cascades",Fc),s.getInverse(r.worldTransform);let h=yo(r),m=r.shadow.lambda,f=Math.min(r.shadow.maxDistance??Mc,e.far),p=this._cascadeSlot(r,0),d=p.splits??=[];Si(e.near,f,h,m,d),Ai(e,s);for(let g=0;g<h;g++){let x=g===0?p:this._cascadeSlot(r,g),y=xo(go(l,g),this._frameCount,c);if(!y){let _=g===0?e.near:d[g-1];Ci(e,_,d[g],i,a,this._applyZRangeFix),this._commitCascadeCamera(x,s,i),x.normalBias=this._resolveNormalBias(r,i,a)}x.bias=u,x.mapSize=a,x.cascadeCount=g===0&&h>1?h:0,g>0&&(x.splits=null),x.needsRender=n||!y}}_completeShadowUpdate(r){r._gpuShadowData&&(r._gpuShadowData.targetVersion=this.targetVersion),r._shadowRefreshRequested=!1}_resolveAutoShadowBounds(r,t,e){let o=this._countSceneCasters(t),s=r._autoShadowBounds;if(o>vo&&r._autoShadowBoundsFrozen)return s??void 0;let i=this._ensureSceneCasterBounds(t);if(i.isEmpty())return s??void 0;let n=s??(r._autoShadowBounds=new $);return n.copyFrom(i),o<=vo?r._autoShadowBoundsFrozen=!1:(r._autoShadowBoundsFrozen=!0,at("pixijs-3d-shadow-autofit-cap",`Shadow auto-fit: ${o} shadow casters is over the auto-measure cap (${vo}), so the shadow box was fitted once and frozen. If casters move or spawn outside it, set shadow.bounds, enable shadow.cascades, or call light.fitShadowBounds() after changes.`)),this._warnIfShadowBoxLarge(n,e),n}_countSceneCasters(r){let t=0,e=r._meshBatches;for(let o=0;o<e.length;o++){let s=e[o];if(!s.renderData._worldVisible)continue;let i=s.drawLists[this.bit];i&&(t+=i.view.count)}return t}_ensureSceneCasterBounds(r){if(this._sceneBoundsFrame===this._frameCount)return this._sceneCasterBounds;this._sceneBoundsFrame=this._frameCount;let t=this._sceneCasterBounds.makeEmpty(),e=r._meshBatches;for(let o=0;o<e.length;o++){let s=e[o];if(!s.renderData._worldVisible)continue;let i=s.drawLists[this.bit];if(!i||i.view.count===0)continue;let n=o===0?null:s.renderData.worldTransform,a=i.view.items,c=i.view.renderableIndices;for(let l=0;l<i.view.count;l++){let u=a[c[l]];if(u._worldVisible===0)continue;let h=u.boundingSphere;if(h.radius<0)continue;let m=n?h.applyMatrix4(n,wc):h;t.union(m.getBounds(Tc))}}return t}_warnIfShadowBoxLarge(r,t){if(r.isEmpty())return;let e=r.getSize(Sc);Math.max(e.x,e.y,e.z)/t>Dc&&at("pixijs-3d-shadow-autofit-large",zc)}_resolveNormalBias(r,t,e){if(r.shadow.normalBias!==void 0)return r.shadow.normalBias;let o=2/(t.elements[0]*e);return Cc*o}prepareShadow(r,t){let e=t._shadowDataList,o=this._claimShadowSlots(r,t,e.count);if(o===0)return;this._growAtlas(e.count+o),this.updateLightShadowData(r,t);let s=this.getShadowGPUData(r).cascades;for(let i=0;i<o;i++)e.add(s[i])}_claimShadowSlots(r,t,e){let o=r.canCastShadow&&this._hasCasters(t),s=yo(r);return o&&e+s<=jt?(r._shadowDataIndex=e,s):(o&&at("pixijs-3d-shadow-budget",Pc),r._shadowDataIndex=-1,0)}destroy(){this._destroyed||(this._destroyed=!0,this._view3d=null,this._releaseTarget(),super.destroy())}};function s0(r,t,e){let o=e.x,s=e.y,i=e.z,n=r.items,a=r.renderableIndices,c=r.count;for(let l=0;l<c;l++){let u=n[a[l]],h=u._storeIndex*24,m=t[h+12]-o,f=t[h+13]-s,p=t[h+14]-i;u._sortKey=-(m*m+f*f+p*p)}r.sortForced(l=>l._sortKey)}function i0(r,t){let e=t.x,o=t.y,s=t.z,i=r.items,n=r.renderableIndices,a=r.count;for(let c=0;c<a;c++){let l=i[n[c]],u=l.worldTransform.elements,h=u[12]-e,m=u[13]-o,f=u[14]-s;l._sortKey=-(h*h+m*m+f*f)}r.sortForced(c=>c._sortKey)}function n0(r,t,e,o){let s=t.x,i=t.y,n=t.z,a=o.elements,c=r.items,l=r.renderableIndices,u=r.count;for(let h=0;h<u;h++){let m=c[l[h]],f=m._storeIndex*24,p=e[f+12],d=e[f+13],g=e[f+14],x=a[0]*p+a[4]*d+a[8]*g+a[12],y=a[1]*p+a[5]*d+a[9]*g+a[13],_=a[2]*p+a[6]*d+a[10]*g+a[14],b=x-s,v=y-i,w=_-n;m._sortKey=-(b*b+v*v+w*w)}r.sortForced(h=>h._sortKey)}var c0={name:"alphaOpaque",gpu:{fragment:{end:`
  alpha = 1.0;
`}},gl:{fragment:{end:`
  alpha = 1.0;
`}}};var h0={name:"camera",bindings:{camera:{uCameraPosition:"vec3<f32>",uViewMatrix:"mat4x4<f32>",uProjectionMatrix:"mat4x4<f32>",uViewProjectionMatrix:"mat4x4<f32>",uPreviousViewProjectionMatrix:"mat4x4<f32>",uViewportUVScale:"vec2<f32>",uLightTileTransform:"vec4<f32>",uLightTiles:`array<vec4<i32>, ${gr}>`,uLightDepthMasks:`array<vec4<i32>, ${yr}>`,uLightDepthPlane:"vec4<f32>"}}};function wo(r,t,e,o){let s=`
fn decodeColor(c: vec3<f32>) -> vec3<f32> { return ${t.replace("VEC3","vec3<f32>")}; }
fn inputTint(linearTint: vec4<f32>, displayTint: vec4<f32>) -> vec4<f32> { return ${e}Tint; }
fn inputExposure(linearExposure: f32, displayExposure: f32) -> f32 { return ${e}Exposure; }
fn decodeFrame(c: vec3<f32>) -> vec3<f32> { return ${o.replace("VEC3","vec3<f32>")}; }
`,i=`
vec3 decodeColor(vec3 c) { return ${t.replace("VEC3","vec3")}; }
vec4 inputTint(vec4 linearTint, vec4 displayTint) { return ${e}Tint; }
float inputExposure(float linearExposure, float displayExposure) { return ${e}Exposure; }
vec3 decodeFrame(vec3 c) { return ${o.replace("VEC3","vec3")}; }
`;return{name:r,gpu:{header:s},gl:{header:i}}}var Ec=wo("colorSpaceLinear","pow(c, VEC3(2.2))","linear","pow(c, VEC3(2.2))"),Gc=wo("colorSpaceLinearFrames","pow(c, VEC3(2.2))","linear","c"),Lc=wo("colorSpaceDisplay","c","display","c");function p0(r,t,e){if(!t)return Gc;let o=r._skipsToneCurve||t===Br;return r.colorSpace==="display"&&!r.lit&&o&&!e?Lc:Ec}var x0={name:"doubleSidedNormal",gpu:{fragment:{material:`
  normal = select(-normal, normal, input.frontFacing);
`}},gl:{fragment:{material:`
  if (!gl_FrontFacing) {
    normal = -normal;
  }
`}}};var y0={name:"flatShading",gpu:{fragment:{material:`
  let flatNormal = normalize(cross(dpdx(input.vPosition), dpdy(input.vPosition)));
  normal = select(-flatNormal, flatNormal, dot(flatNormal, normal) >= 0.0);
`}},gl:{fragment:{material:`
  vec3 flatNormal = normalize(cross(dFdx(vPosition), dFdy(vPosition)));
  normal = dot(flatNormal, normal) >= 0.0 ? flatNormal : -flatNormal;
`}}};var Yi=new Map;function w0(r,t){let e=Dt(r).length,o=t==="direct"&&Object.keys(ft(r)).length>0,s=`${e}|${t}|${o}`,i=Yi.get(s);if(i)return i;let n=Object.fromEntries(Array.from({length:e},(a,c)=>c).flatMap(a=>[[`uMaterialTexture${a}`,"texture_2d<f32>"],[`uMaterialSampler${a}`,"sampler"]]));return o&&(n.material="uniform<Material>"),i={name:`materialBindings:${e}:${t}${o?":material":""}`,bindings:{batch:n}},Yi.set(s,i),i}var Zi=`
  worldNormal = bbRight * normal.x + bbUp * normal.y + bbNormal * normal.z;
`,Ji=`
  worldNormal = bbRight * normal.x + bbUp * normal.y + bbNormal * normal.z;
`;function Rc(r){return`
  let bbRight = vec3<f32>(camera.uViewMatrix[0][0], camera.uViewMatrix[1][0], camera.uViewMatrix[2][0]);
  let bbUp    = vec3<f32>(camera.uViewMatrix[0][1], camera.uViewMatrix[1][1], camera.uViewMatrix[2][1]);
  let bbNormal = cross(bbRight, bbUp);

  let bbScaleX = length(modelMatrix[0].xyz);
  let bbScaleY = length(modelMatrix[1].xyz);
  let bbScaleZ = length(modelMatrix[2].xyz);

  worldPosition = vec4<f32>(
    modelMatrix[3].xyz
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
${r?Zi:""}`}function Ic(r){return`
  vec3 bbRight = vec3(uViewMatrix[0][0], uViewMatrix[1][0], uViewMatrix[2][0]);
  vec3 bbUp    = vec3(uViewMatrix[0][1], uViewMatrix[1][1], uViewMatrix[2][1]);
  vec3 bbNormal = cross(bbRight, bbUp);

  float bbScaleX = length(modelMatrix[0].xyz);
  float bbScaleY = length(modelMatrix[1].xyz);
  float bbScaleZ = length(modelMatrix[2].xyz);

  worldPosition = vec4(
    modelMatrix[3].xyz
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  gl_Position = uViewProjectionMatrix * worldPosition;
${r?Ji:""}`}function Uc(r){return`
  let bbColX = modelMatrix[0].xyz;
  let bbColY = modelMatrix[1].xyz;
  let bbScaleX = length(bbColX);
  let bbScaleY = length(bbColY);
  let bbScaleZ = length(modelMatrix[2].xyz);
  let bbCentre = modelMatrix[3].xyz;

  var bbUp = vec3<f32>(0.0, 1.0, 0.0);
  if (bbScaleY > 1e-8) { bbUp = bbColY / bbScaleY; }

  let bbToCam = camera.uCameraPosition - bbCentre;
  let bbFlat = bbToCam - bbUp * dot(bbToCam, bbUp);
  let bbFlatLenSq = dot(bbFlat, bbFlat);

  var bbRight = vec3<f32>(1.0, 0.0, 0.0);
  if (bbFlatLenSq > 1e-8) {
    bbRight = cross(bbUp, bbFlat) * inverseSqrt(bbFlatLenSq);
  } else if (bbScaleX > 1e-8) {
    bbRight = bbColX / bbScaleX;
  }

  let bbNormal = cross(bbRight, bbUp);

  worldPosition = vec4<f32>(
    bbCentre
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  clipPosition = camera.uViewProjectionMatrix * worldPosition;
${r?Zi:""}`}function kc(r){return`
  vec3 bbColX = modelMatrix[0].xyz;
  vec3 bbColY = modelMatrix[1].xyz;
  float bbScaleX = length(bbColX);
  float bbScaleY = length(bbColY);
  float bbScaleZ = length(modelMatrix[2].xyz);
  vec3 bbCentre = modelMatrix[3].xyz;

  vec3 bbUp = vec3(0.0, 1.0, 0.0);
  if (bbScaleY > 1e-8) { bbUp = bbColY / bbScaleY; }

  vec3 bbToCam = uCameraPosition - bbCentre;
  vec3 bbFlat = bbToCam - bbUp * dot(bbToCam, bbUp);
  float bbFlatLenSq = dot(bbFlat, bbFlat);

  vec3 bbRight = vec3(1.0, 0.0, 0.0);
  if (bbFlatLenSq > 1e-8) {
    bbRight = cross(bbUp, bbFlat) * inversesqrt(bbFlatLenSq);
  } else if (bbScaleX > 1e-8) {
    bbRight = bbColX / bbScaleX;
  }

  vec3 bbNormal = cross(bbRight, bbUp);

  worldPosition = vec4(
    bbCentre
      + bbRight * (position.x * bbScaleX)
      + bbUp * (position.y * bbScaleY)
      + bbNormal * (position.z * bbScaleZ),
    1.0
  );
  gl_Position = uViewProjectionMatrix * worldPosition;
${r?Ji:""}`}var Qi=Object.create(null);function S0(r,t){let e=`${r}:${t}`,o=Qi[e];if(o)return o;if(r==="none")throw new Error("[meshBillboardBits] billboardMode 'none' has no bit \u2014 the caller must skip injection.");let s=r==="spherical",i={name:`meshBillboard${s?"Spherical":"Cylindrical"}${t?"Lit":""}`,gpu:{vertex:{afterTransform:s?Rc(t):Uc(t)}},gl:{vertex:{afterTransform:s?Ic(t):kc(t)}}};return Qi[e]=i,i}var B0={name:"normal",attributes:{aNormal:"float32x3"},gpu:{vertex:{input:"normal = input.aNormal;"}},gl:{vertex:{input:"normal = aNormal;"}}};var D0={name:"normalMapping",requires:[dr],gpu:{fragment:{material:`
  let normalMapSample = sampleNormal(input.vUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = calculateTBN(normal, input.vPosition, input.vUV);
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{fragment:{material:`
  {
  vec3 normalMapSample = sampleNormal(vUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = calculateTBN(normal, vPosition, vUV);
  normal = normalize(tbnMatrix * tangentNormal);
  }
`}}};var z0={name:"no-shadow",gpu:{header:`
    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      return 1.0;
    }
    `},gl:{header:`
    float calculateShadow(
      Light light,
      vec3 worldPos,
      vec3 normal,
      float NdotL
    ) {
      return 1.0;
    }
    `}};var tn=Object.create(null);function G0(r){let t=tn[r];if(t)return t;if(wt(r).size<3)throw new Error(`[positionBit] aPosition needs three components, got ${r}`);let e=r==="float32x3"?"aPosition":"aPosition.xyz",o={name:`position:${r}`,attributes:{aPosition:r},gpu:{vertex:{input:`position = vec4<f32>(vec3<f32>(input.${e}), 1.0);`}},gl:{vertex:{input:`position = vec4(vec3(${e}), 1.0);`}}};return tn[r]=o,o}var R0={transform:"mat4x4<f32>",bonePitIndex:"u32",materialIndex:"u32",geometryDataIndex:"u32",visibility:"u32",morphWeightIndex:"u32"},I0={boundsCenter:"vec3<f32>",boundsRadius:"f32",morphDeltaBase:"u32",morphTargetCount:"u32",baseVertex:"u32",_pad:"u32"},U0={id:"u32"},k0={rows:"mat3x4<f32>"},V0={position:"vec3<f32>",kind:"f32",color:"vec3<f32>",rangeSq:"f32",direction:"vec3<f32>",coneCos:"f32",innerConeCos:"f32",shadowDataIndex:"f32",cascadeCount:"f32",radiusPow4:"f32"},O0={position:"vec3<f32>",type:"f32",color:"vec3<f32>",rangeSq:"f32",direction:"vec3<f32>",coneCos:"f32",innerConeCos:"f32",shadowDataIndex:"f32",radiusPow4:"f32"},N0={lightSpaceMatrix:"mat4x4<f32>",shadowParams:"vec4<f32>",cascadeSplits:"vec4<f32>"};var W0={hard:[[0,0]],pcf:[[-1,-1],[1,-1],[-1,1],[1,1]],"pcf-high":[[-2,-2],[0,-2],[2,-2],[-2,0],[0,0],[2,0],[-2,2],[0,2],[2,2]]};var H0={name:"tangentNormalMapping",attributes:{aTangent:"float32x4"},interStage:{vTangent:"vec3<f32>",vBitangent:"vec3<f32>"},gpu:{vertex:{input:`
    tangent = input.aTangent.xyz;
  `,end:`
  let worldTangent = normalize(modelMatrix3 * tangent);
  let worldBitangent = cross(worldNormal, worldTangent) * input.aTangent.w;
  output.vTangent = worldTangent;
  output.vBitangent = worldBitangent;
`},fragment:{material:`
  let normalMapSample = sampleNormal(input.vUV).rgb;
  var tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal = vec3<f32>(tangentNormal.xy * material.normalScale, tangentNormal.z);
  let tbnMatrix = mat3x3<f32>(
    normalize(input.vTangent),
    normalize(input.vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}},gl:{vertex:{input:`
    tangent = aTangent.xyz;
  `,end:`
  vec3 worldTangent = normalize(modelMatrix3 * tangent);
  vec3 worldBitangent = cross(worldNormal, worldTangent) * aTangent.w;
  vTangent = worldTangent;
  vBitangent = worldBitangent;
`},fragment:{material:`
  vec3 normalMapSample = sampleNormal(vUV).rgb;
  vec3 tangentNormal = normalMapSample * 2.0 - 1.0;
  tangentNormal.xy *= material.normalScale;
  mat3 tbnMatrix = mat3(
    normalize(vTangent),
    normalize(vBitangent),
    normal
  );
  normal = normalize(tbnMatrix * tangentNormal);
`}}};var en=Object.create(null);function q0(r){let t=en[r];if(t)return t;let e={name:`uvs:${r}`,overrideDefs:{HAS_UVS:{type:"u32",required:!0}},attributes:{aUV:r},gpu:{vertex:{input:"uv = vec2<f32>(input.aUV);"}},gl:{vertex:{input:"uv = vec2(aUV);"}}};return en[r]=e,e}var Y0={name:"vertexColor",attributes:{aColor:"float32x4"},interStage:{vColor:"vec4<f32>"},gpu:{vertex:{end:"output.vColor = input.aColor;"},fragment:{material:`albedo *= input.vColor.rgb;
  alpha *= input.vColor.a;`}},gl:{vertex:{end:"vColor = aColor;"},fragment:{material:`albedo *= vColor.rgb;
  alpha *= vColor.a;`}}};function Z0(r,t,e){let o={};for(let s of r){let i=s[t]?.[e];if(i)for(let[n,a]of Object.entries(i))a&&(o[n]??=[],o[n].push(a))}return o}var rn=/\{\{(.*?)\}\}/g;function on(r,t){let e=r;for(let s=0;s<8;s++){let i=e.replace(rn,(n,a)=>{let c=t[a];return c?c.join(`
`):""});if(i===e)break;e=i}let o=e.match(rn);if(o){let s=[...new Set(o)].join(", ");throw new Error(`[fillTemplateSlots] Slot markers still present after 8 substitution passes: ${s}. A slot's code reintroduces its own marker (directly or via another slot) \u2014 break the cycle.`)}return e}var Vc=/\{\{(.*?)\}\}/g;function Oc(r){let t={};return(r.match(Vc)?.map(e=>e.replace(/[{()}]/g,""))??[]).forEach(e=>{t[e]=[]}),t}var sn=new Map;function eb(r){let t=sn.get(r);return t||(t=new Set(Object.keys(Oc(r))),sn.set(r,t)),t}function sb(r){for(let t=0;t<r.length;t++)if(r[t].bindings?.instance)return!0;return!1}function ib(r){return`vInstance_${r}`}var Nc=/\binstance\b(?:\s*\.\s*([A-Za-z]\w*))?/g,$c=/\/\/[^\n]*|\/\*[\s\S]*?\*\//g;function nn(r,t,e,o,s){for(let i of r){let n=i[t]?.[e];if(n)for(let a in n){let c=n[a];if(c)for(let l of c.replace($c,"").matchAll(Nc))if(l[1]===void 0)for(let u in o)s.add(u);else l[1]in o&&s.add(l[1])}}}function nb(r,t,e,o){if(!e){let c=r.find(l=>l.bindings?.instance);throw new Error(`[instanceData] Bit "${c?.name}" reads instance data, but the mesh it draws has none. Draw it as a BatchedMesh3D slot and declare the fields in the batch's instanceData option.`)}let s={};for(let c of r){let l=c.bindings?.instance;if(l)for(let{name:u,spec:h}of cr(l,"instance")){let m=ar(h),f=e.struct[u];if(f!==m)throw new Error(`[instanceData] Bit "${c.name}" reads instance.${u} as ${m}, but the batch `+(f?`declares it as ${f}.`:`has no such field. Its instanceData is: ${e.key}.`));s[u]=f}}let i=new Set;nn(r,t,"fragment",s,i);let n=new Set(i);nn(r,t,"vertex",s,n);let a={layout:e,loaded:n,varyings:[...i]};return Wc(o,t,a),a}function Wc(r,t,e){let o=e.varyings.length>0,s=null;if(t==="gpu"){let i=r.gpu??"";i.includes("{{vertexStoreAccess}}")?o&&!i.includes("{{fragmentStoreAccess}}")&&(s="{{fragmentStoreAccess}}"):s="{{vertexStoreAccess}}"}else r.gl?.vertex.includes("{{storeAccess}}")?o&&!r.gl.fragment.includes("{{storeAccess}}")&&(s="{{storeAccess}} in its fragment source"):s="{{storeAccess}} in its vertex source";if(s)throw new Error(`[instanceData] A bit reads instance data, but the shader template has no ${s}. Add the slot where the draw's store row is in scope, or use the material's own template.`)}var lb={preCompile(r){let t=r.data.structs;t?.Material&&(t.Material=ft(r.bits))}};function jc(r){return r.includes("u32")?"u32":r.includes("i32")?"i32":"f32"}function mb(r,t){let e=mr(r),o=new Map;for(let s of e.elements){if(t&&!t.has(s.name))continue;let i=s.offset/4,n=Math.floor(i/4),a=i%4,c=s.components===4?"":`.${"xyzw".slice(a,a+s.components)}`,l=o.get(n);l||o.set(n,l=[]),l.push({name:s.name,type:s.type,scalar:jc(s.type),swizzle:c})}return o}function Hc(r,t,e){let o=e;if(!o?.type)throw new Error(`[ShaderBit:${r}] overrideDefs.${t} missing 'type'.`);let s=Object.prototype.hasOwnProperty.call(o,"default"),i=o.required===!0;if(s&&i)throw new Error(`[ShaderBit:${r}] overrideDefs.${t} cannot specify both 'default' and 'required: true'.`);if(!s&&!i)throw new Error(`[ShaderBit:${r}] overrideDefs.${t} must specify either 'default' or 'required: true'.`);if(i)return{type:o.type,required:!0};if(typeof o.default!="number"||!Number.isFinite(o.default))throw new Error(`[ShaderBit:${r}] overrideDefs.${t}.default must be a finite number.`);return{type:o.type,default:o.default,required:!1}}function pb(r){let t=Object.create(null);for(let e of r)if(e.overrideDefs)for(let[o,s]of Object.entries(e.overrideDefs)){let i=Hc(e.name,o,s),n=t[o];if(n&&(n.type!==i.type||n.required!==i.required||!n.required&&n.default!==i.default))throw new Error(`[ShaderBit overrides] Duplicate override '${o}' has conflicting definitions.
Existing: ${JSON.stringify(n)}
New (from '${e.name}'): ${JSON.stringify(i)}`);t[o]=n??i}return t}function Xc(r,t){return r==="u32"?`${Math.trunc(t)}u`:r==="i32"?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function db(r){let t=[];for(let e of Object.keys(r).sort()){let o=r[e];if(o.required)t.push(`override ${e}: ${o.type};`);else{let s=Xc(o.type,o.default);t.push(`override ${e}: ${o.type} = ${s};`)}}return t.length?t.join(`
`):""}function qc(r,t){return r==="u32"?`${Math.trunc(t)}`:r==="i32"?`${Math.trunc(t)}`:Number.isInteger(t)?`${t}.0`:`${t}`}function xb(r,t){let e=[];for(let o of Object.keys(r).sort()){let s=r[o],i=t[o],n=i!==void 0;if(s.required&&!n)throw new Error(`[glslOverrides] required override '${o}' has no value supplied via descriptor.overrides.`);let a=n?i:s.default;e.push(`#define ${o} ${qc(s.type,a)}`)}return e.length?e.join(`
`):""}function _b(r,t){for(let o of t)o.collectData?.(r);for(let o of t)o.preCompile?.(r);let e={};for(let o of t){let s=o.injectCode?.(r);if(s)for(let[i,n]of Object.entries(s))!n||!/\S/.test(n)||(e[i]??=[],e[i].push(n))}return on(r.templateString,e)}function an(r,t,e){if(e.has(r))return;e.add(r);let o=r.requires;if(o)for(let s=0;s<o.length;s++)an(o[s],t,e);t.push(r)}function vb(r){let t=[],e=new Set;for(let o=0;o<r.length;o++)an(r[o],t,e);return t}function cn(r){let{camera:t}=r;if(t._view3d!==r)throw new Error("Camera3D is no longer in the View3D scene graph. Don't remove an assigned camera from its parent without reassigning view3d.camera.");if(t.renderTexture)throw new Error("The View3D's own camera draws the view, not a texture. Put the render texture on a second camera and draw from it with a pass that names that camera.");if(!t.visible||t._worldVisible===0)throw new Error("Camera3D is hidden (visible=false or an ancestor is hidden). Cannot render with a hidden camera.")}var Ab=class{_managedViews;constructor(r){this._managedViews=new Lr({renderer:r,type:"renderable",name:"view3d"}),ze.on("evict",this._releasePooledTextures)}_releasePooledTextures=()=>{let r=this._managedViews.items;for(let t in r){let e=r[t];e&&e._releasePooledTextures()}};track(r){this._managedViews.add(r)}destroy(){ze.off("evict",this._releasePooledTextures);let r=Object.values(this._managedViews.items);for(let t=0;t<r.length;t++)r[t]?.unload();this._managedViews.destroy()}};var Kc=1024,Yc=2048,ln=class{uid=Yt("geometryAtlas");attributeKey;vertexStride=0;_vertexBuffer;_indexBuffer;_retiredBuffers=[];_retiredGeometries=[];_vertexCount=0;_indexCount=0;_deadVertexCount=0;_deadIndexCount=0;_liveAllocations=[];_vertexDirtyMin=1/0;_vertexDirtyMax=-1/0;_indexDirtyMin=1/0;_indexDirtyMax=-1/0;_bufferVersion=0;geometry;_attributeInfo;rebaseIndices;constructor(r){let{referenceGeometry:t,initialVertexCapacity:e=Kc,initialIndexCapacity:o=Yc,rebaseIndices:s=!1}=r;this.rebaseIndices=s,this.attributeKey=t.attributeKey;let i=t.attributes,n=Object.keys(i).sort();if(!n.some(c=>!i[c].instance))throw new Error("GeometryAtlas: reference geometry has no vertex attributes");let a=0;this._attributeInfo=[];for(let c of n){let l=i[c];if(l.instance)continue;let u=l.format,h=wt(u).stride;a=ve(a);let m=a;a+=h,this._attributeInfo.push({name:c,format:u,offset:m,byteSize:h})}this.vertexStride=ve(a),this._vertexBuffer=new st({data:new Uint8Array(e*this.vertexStride),usage:I.VERTEX|I.COPY_DST,label:"GeometryAtlas-vertex",shrinkToFit:!1}),this._indexBuffer=new st({data:new Uint32Array(o),usage:I.INDEX|I.COPY_DST,label:"GeometryAtlas-index",shrinkToFit:!1}),this.geometry=this._buildMergedGeometry()}add(r){let t=r._geometryAtlasAllocation;if(t&&t.atlas===this)return t;for(let x in r.attributes)if(r.attributes[x].instance)throw new Error(`GeometryAtlas: Cannot add geometry with instance attribute "${x}". The Atlas is for merging vertex data only; instance data would be lost.`);if(r.attributeKey!==this.attributeKey)throw new Error(`GeometryAtlas: attribute structure mismatch. Expected "${this.attributeKey}", got "${r.attributeKey}"`);let e=r.vertexCount,o=r.indexBuffer.data,s=o.length,i=this._vertexBuffer.data.byteLength/this.vertexStride,n=this._indexBuffer.data.length,a=this._vertexCount+e>i,c=this._indexCount+s>n;if(a||c){let x=this._vertexCount-this._deadVertexCount,y=this._indexCount-this._deadIndexCount,_=x+e<=i,b=y+s<=n;_&&b?this.defragment():((this._deadVertexCount>0||this._deadIndexCount>0)&&this.defragment(),this._ensureVertexCapacity(this._vertexCount+e),this._ensureIndexCapacity(this._indexCount+s))}let l=this._vertexCount,u=this._indexCount;this._vertexCount+=e,this._indexCount+=s;let h=this._vertexBuffer.data,m=this._indexBuffer.data,f=this.vertexStride,p=l*f,d=e*f;if(this._matchesAtlasLayout(r)){let x=r.attributes[this._attributeInfo[0].name].buffer.data;h.set(new Uint8Array(x.buffer,x.byteOffset,d),p)}else{let x=new Uint32Array(h.buffer);for(let{name:y,offset:_,byteSize:b}of this._attributeInfo){let v=r.attributes[y],w=v.buffer.data,T=v.stride??b,A=v.offset??0;if(((w.byteOffset|A|T|b)&3)===0){let B=new Uint32Array(w.buffer,w.byteOffset,w.byteLength>>2),D=T>>2,C=f>>2,F=A>>2,P=p+_>>2;for(let V=0;V<e;V++)x[P]=B[F],b>4&&(x[P+1]=B[F+1]),b>8&&(x[P+2]=B[F+2]),b>12&&(x[P+3]=B[F+3]),F+=D,P+=C}else{let B=new Uint8Array(w.buffer,w.byteOffset,w.byteLength),D=A,C=p+_;for(let F=0;F<e;F++){for(let P=0;P<b;P++)h[C+P]=B[D+P];D+=T,C+=f}}}}if(this._markVertexDirty(p,p+d),this.rebaseIndices)for(let x=0;x<s;x++)m[u+x]=o[x]+l;else m.set(o,u);this._markIndexDirty(u,u+s);let g={atlas:this,baseVertex:l,firstIndex:u,indexCount:s,vertexCount:e};return r._geometryAtlasAllocation=g,r._atlasVacated=!1,this._liveAllocations.push(g),g}remove(r){let t=r._geometryAtlasAllocation;if(!t||(r._geometryAtlasAllocation=null,r._atlasVacated=!0,this._vertexBuffer===null))return;this._deadVertexCount+=t.vertexCount,this._deadIndexCount+=t.indexCount;let e=this._liveAllocations.indexOf(t);e!==-1&&this._liveAllocations.splice(e,1)}update(){if(this._vertexDirtyMin<this._vertexDirtyMax){let r=this._vertexDirtyMax-this._vertexDirtyMin;this._vertexBuffer.update(r,this._vertexDirtyMin),this._vertexDirtyMin=1/0,this._vertexDirtyMax=-1/0}if(this._indexDirtyMin<this._indexDirtyMax){let r=this._indexDirtyMin*4,t=(this._indexDirtyMax-this._indexDirtyMin)*4;this._indexBuffer.update(t,r),this._indexDirtyMin=1/0,this._indexDirtyMax=-1/0}}_matchesAtlasLayout(r){let t=r.attributes,e=t[this._attributeInfo[0].name].buffer;for(let o of this._attributeInfo){let s=t[o.name];if(s.buffer!==e||s.stride!==this.vertexStride||(s.offset??0)!==o.offset)return!1}return!0}_buildMergedGeometry(){let r=new Jt;for(let{name:t,format:e,offset:o}of this._attributeInfo)r.addAttribute(t,{buffer:this._vertexBuffer,format:e,stride:this.vertexStride,offset:o});return r.addIndex(this._indexBuffer),r}_markVertexDirty(r,t){r<this._vertexDirtyMin&&(this._vertexDirtyMin=r),t>this._vertexDirtyMax&&(this._vertexDirtyMax=t)}_markIndexDirty(r,t){r<this._indexDirtyMin&&(this._indexDirtyMin=r),t>this._indexDirtyMax&&(this._indexDirtyMax=t)}_retireCurrentGeometry(){this.geometry&&(this.geometry.indexBuffer=null,this._retiredGeometries.push(this.geometry))}_ensureVertexCapacity(r){let t=this._vertexBuffer.data,e=t.byteLength/this.vertexStride;if(r<=e)return;for(;e<r;)e*=2;let o=new Uint8Array(e*this.vertexStride);o.set(t),this._retiredBuffers.push(this._vertexBuffer),this._vertexBuffer=new st({data:o,usage:I.VERTEX|I.COPY_DST,label:"GeometryAtlas-vertex",shrinkToFit:!1}),this._markVertexDirty(0,this._vertexCount*this.vertexStride),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}_ensureIndexCapacity(r){let t=this._indexBuffer.data,e=t.length;if(r<=e)return;for(;e<r;)e*=2;let o=new Uint32Array(e);o.set(t),this._retiredBuffers.push(this._indexBuffer),this._indexBuffer=new st({data:o,usage:I.INDEX|I.COPY_DST,label:"GeometryAtlas-index",shrinkToFit:!1}),this._markIndexDirty(0,this._indexCount),this._retireCurrentGeometry(),this.geometry=this._buildMergedGeometry(),this._bufferVersion++}destroy(){if(this._vertexBuffer!==null){this.geometry&&(this.geometry.indexBuffer=null),this.geometry?.destroy(!1),this.geometry=null,this._vertexBuffer.destroy(),this._indexBuffer.destroy();for(let r=0;r<this._retiredGeometries.length;r++)this._retiredGeometries[r].destroy(!1);this._retiredGeometries=null;for(let r=0;r<this._retiredBuffers.length;r++)this._retiredBuffers[r].destroy();this._retiredBuffers=null,this._vertexBuffer=null,this._indexBuffer=null,this._liveAllocations=null}}defragment(){if(this._deadVertexCount===0&&this._deadIndexCount===0)return;let r=this.vertexStride,t=this._vertexBuffer.data,e=this._indexBuffer.data,o=0,s=0,i=this.rebaseIndices;for(let n of this._liveAllocations){let a=n.baseVertex;if(a!==o){let c=a*r,l=o*r,u=n.vertexCount*r;t.copyWithin(l,c,c+u),n.baseVertex=o}if(o+=n.vertexCount,n.firstIndex!==s&&(e.copyWithin(s,n.firstIndex,n.firstIndex+n.indexCount),n.firstIndex=s),i&&a!==n.baseVertex){let c=n.baseVertex-a;for(let l=0;l<n.indexCount;l++)e[n.firstIndex+l]+=c}s+=n.indexCount}this._markVertexDirty(0,o*r),this._markIndexDirty(0,s),this._vertexCount=o,this._indexCount=s,this._deadVertexCount=0,this._deadIndexCount=0,this._bufferVersion++}};var un=Object.create(null),Lb=class hn{_atlases=Object.create(null);_rebaseIndices;_bufferVersion=0;constructor(t){this._rebaseIndices=t.rebaseIndices}static from(t){let e=t.rebaseIndices?"rebased":"geometryLocal",o=un[e];return o||(o=new hn(t),un[e]=o,bt.register(o)),o}get bufferVersion(){return this._bufferVersion}allocate(t){let e=t.attributeKey,o=this._atlases[e],s=t._geometryAtlasAllocation;if(s&&s.atlas===o)return s;o||(o=new ln({referenceGeometry:t,rebaseIndices:this._rebaseIndices}),this._atlases[e]=o);let i=o._bufferVersion,n=o.add(t);return o._bufferVersion!==i&&this._bufferVersion++,n}update(){for(let t in this._atlases)this._atlases[t].update()}clear(){for(let t in this._atlases)this._atlases[t].destroy();this._atlases=Object.create(null)}};var Qc=(()=>{let r=new _s;return r._worldVisible=1,r})();function mn(r){let t=r._childrenToUpdate,e=r._updateTick++;for(let o in t){let s=Number(o),i=t[o],n=i.list,a=i.index;for(let c=0;c<a;c++){let l=n[c];l._view3d===r&&l._relativeSceneDepth===s&&fn(l,l.parent??Qc,e,!1,!1)}ee(n,a),i.index=0}}function fn(r,t,e,o,s){if(e===r._updateTick)return;r._updateTick=e,r.didChange=!1,o||=r._worldTransformDirty,s||=r._worldVisibleDirty,s&&(r._worldVisible=t._worldVisible*r._visible,r._storeWorldVisible()),r._worldVisible&&o&&(r._localTransformDirty&&(r.updateLocalTransform(),r._localTransformDirty=!1),E.multiplyAffine(r.worldTransform.elements,0,t.worldTransform.elements,0,r.localTransform.elements,0),r._worldTransformId++,r._storeWorldTransform()),r._worldVisibleDirty=!1,r._worldTransformDirty=r._worldVisible?!1:o;let i=r.children,n=i.length;for(let a=0;a<n;a++)fn(i[a],r,e,o,s)}function Hb(r,t,e){mn(r),cn(r),Ni(r.camera,e);let o=nt(r.camera).frame;if(o.width<=0||o.height<=0)return!1;r._syncShadowSampling(),Zc(r),t._morphStoreBuffer.sync(r._morphedMeshes.items),Jc(r,t),tl(r,t),el(r,t),rl(r);let s=r._meshBatches;for(let i=0;i<s.length;i++)s[i].applyEdits();return!0}function Zc(r){r._bonePit.clear();let t=r._skinnedMeshes.items;for(let e=0;e<r._skinnedMeshes.items.length;e++){let o=t[e],s=o.skeleton;s.updateWorld();let i=r._bonePit.add(s);o._lastBonePitIndex!==i&&(o._lastBonePitIndex=i,o._markStoreDirty())}r._bonePit.update()}function Jc(r,t){let e=t.geometryDataStoreBuffer,o=r._renderablesToUpdate,s=o.list,i=o.index;for(let a=0;a<i;a++){let c=s[a];if(c.didRenderableUpdate=!1,c._view3d!==r)continue;let l=c.material,u=c.renderPassMask;u!==c._lastRenderPass&&r._sceneBatch.setPassesAt(r._meshSlots.getIndex(c),u);let h=!1;if(c._lastDescriptorDirtyId!==l._descriptorDirtyId&&(h=c._lastDescriptorDirtyId!==-1,c._lastDescriptorDirtyId=l._descriptorDirtyId,c._batchDirty=!0),c._lastRenderPass===0)continue;let m=c.geometry,f=m._geometryAtlasAllocation===null&&!m.dynamic;if(c._batchDirty||f){c._batchDirty=!1,h||=f&&m._atlasVacated,t.renderer.material3d.ensureMaterial(c,r._sceneBatch,r),m.dynamic||(m._geometryAtlasAllocation=t.atlasPool.allocate(m)),e.set(m);let p=c.renderPassMask&r._dirtyHookBits;for(;p;){let d=p&-p;r.passByBit[d].onRenderableDirty(c,r._sceneBatch,h),p^=d}}c._storeDirty&&(c._storeDirty=!1,r._sceneBatch.storeBuffer.set(c))}let n=o.index-i;for(let a=0;a<n;a++)s[a]=s[i+a];ee(s,n),o.index=n,r._sceneBatch.storeBuffer.update()}function tl(r,t){let e=t.geometryDataStoreBuffer;for(let o=1;o<r._meshBatches.length;o++){let s=r._meshBatches[o];s.writeBatchWorldMatrix(s.renderData.worldTransform);let i=s._dirtyIndices,n=s._dirtyCount;for(let a=0;a<n;a++){let c=s.items[i[a]];c._batchDirty=!1;let l=c._lastRenderPass;if(l===0)continue;let u=c.material,h=c.geometry._geometryAtlasAllocation===null&&!c.geometry.dynamic&&c.geometry._atlasVacated;c._lastDescriptorDirtyId!==u._descriptorDirtyId&&(h||=c._lastDescriptorDirtyId!==-1,c._lastDescriptorDirtyId=u._descriptorDirtyId),t.renderer.material3d.ensureMaterial(c,s,r),c.geometry.dynamic||(c.geometry._geometryAtlasAllocation=t.atlasPool.allocate(c.geometry)),e.set(c.geometry),s.storeBuffer.u32Data[c._storeIndex*24+17]=u._materialIndex,s.storeBuffer.u32Data[c._storeIndex*24+18]=c.geometry._geometryDataIndex,s.storeBuffer.markDirty(c._storeIndex);let m=l&r._dirtyHookBits;for(;m;){let f=m&-m;r.passByBit[f].onRenderableDirty(c,s,h),m^=f}}s._dirtyCount=0,s.storeBuffer.update(),s.instanceStoreBuffer?.update()}}function el(r,t){let e=t.geometryDataStoreBuffer,o=t.atlasPool.bufferVersion;if(r._lastAtlasBufferVersion!==o){r._lastAtlasBufferVersion=o;let s=r._morphedMeshes.items;for(let i=0;i<s.length;i++)e.set(s[i].geometry)}}function rl(r){for(let e=0;e<r._meshBatches.length;e++){let o=r._meshBatches[e],s=o.storeBuffer.bufferVersion;o._lastStoreBufferVersion!==s&&(o._lastStoreBufferVersion=s,o.invalidateDrawCaches())}let t=r._bonePit.bufferVersion;r._lastBonePitBufferVersion!==t&&(r._lastBonePitBufferVersion=t,r._invalidateDrawCaches())}var qb=class{globalUniformGroup;globalBindGroup;globalTextureBindings;lastMaterialStoreBufferVersion=-1;lastAtlasBufferVersion=-1;lastMorphStoreBufferVersion=-1;lastGeometryStoreBufferVersion=-1;_destroyed=!1;constructor(r,t,e){this.globalUniformGroup=r,this.globalBindGroup=t,this.globalTextureBindings=e}destroy(){this._destroyed||(this._destroyed=!0,this.globalBindGroup.destroy(),this.globalUniformGroup.buffer?.destroy())}};export{q as a,z as b,Fo as c,Or as d,Y as e,O as f,ae as g,le as h,On as i,Gm as j,km as k,Hm as l,St as m,E as n,Bt as o,cs as p,$ as q,pe as r,de as s,fs as t,_s as u,Ct as v,bs as w,so as x,Ed as y,Ot as z,Id as A,be as B,Ss as C,Yd as D,Es as E,Gs as F,ex as G,rx as H,Mt as I,Rs as J,Is as K,ks as L,va as M,wa as N,Ta as O,bx as P,vx as Q,Ba as R,wx as S,ar as T,Cx as U,cr as V,Mx as W,Ns as X,$s as Y,Dx as Z,Ws as _,Fx as $,Fa as aa,no as ba,Ix as ca,Ux as da,js as ea,kx as fa,at as ga,co as ha,pt as ia,hr as ja,Pa as ka,dt as la,Wx as ma,jx as na,mr as oa,tg as pa,eg as qa,Dt as ra,rg as sa,Ea as ta,Ra as ua,pr as va,bg as wa,vg as xa,dr as ya,Te as za,Ua as Aa,ka as Ba,Cg as Ca,$t as Da,oi as Ea,si as Fa,ii as Ga,ni as Ha,vr as Ia,$g as Ja,st as Ka,Tr as La,Ka as Ma,sy as Na,cy as Oa,_y as Pa,Ay as Qa,di as Ra,nt as Sa,Vy as Ta,Oy as Ua,Ny as Va,Wy as Wa,qy as Xa,Qy as Ya,Zy as Za,jt as _a,yo as $a,r_ as ab,h_ as bb,Ri as cb,Ni as db,b_ as eb,B_ as fb,Br as gb,dc as hb,Xi as ib,V_ as jb,$_ as kb,e0 as lb,s0 as mb,i0 as nb,n0 as ob,c0 as pb,h0 as qb,Lc as rb,p0 as sb,x0 as tb,y0 as ub,w0 as vb,S0 as wb,B0 as xb,D0 as yb,z0 as zb,G0 as Ab,R0 as Bb,I0 as Cb,U0 as Db,k0 as Eb,V0 as Fb,O0 as Gb,N0 as Hb,W0 as Ib,H0 as Jb,q0 as Kb,Y0 as Lb,Z0 as Mb,eb as Nb,sb as Ob,ib as Pb,nb as Qb,lb as Rb,mb as Sb,pb as Tb,db as Ub,xb as Vb,_b as Wb,vb as Xb,Ab as Yb,Lb as Zb,Hb as _b,qb as $b};
