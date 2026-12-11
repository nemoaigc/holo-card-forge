import"./chunk-XQSJHLC6.js";import{a as xi,b as yi,e as Ii}from"./chunk-PY6ND5M5.js";import{$a as Di,A as $s,Aa as di,B as Ys,Ba as Et,C as Xs,Ca as ui,Da as mi,E as N,Ea as fi,F as pe,G as ie,Ga as hr,H as _t,Ha as pi,I as Qs,Ia as gi,J as Zs,Ja as _i,K as Js,L as ei,M as ti,N as ri,Na as vi,O as si,Oa as nt,Va as bi,Wa as wi,Xa as Ti,Y as ii,Z as At,_ as Ft,_a as Ci,a as Ur,ab as Wr,b as H,ba as lr,bb as Si,c as Gs,ca as Me,d as zs,db as dr,e as nr,ea as qr,eb as Bi,f as He,fa as Kr,g as Hs,h as ar,ha as oi,i as ke,j as X,k as qe,ka as ni,l as qs,m as de,n as Ks,o as Ke,p as Ws,q as j,qa as We,r as Hr,ra as je,ta as ot,ua as ai,va as Re,wa as ci,x as cr,xa as li,z as js,za as hi}from"./chunk-A5OQPICQ.js";import{a as Pi,g as ki}from"./chunk-CYRJEPGU.js";import{e as Ls,f as sr}from"./chunk-E2JWUPPD.js";import{b as ir}from"./chunk-U3UCW3EU.js";import"./chunk-BB76F7QN.js";import{a as Us}from"./chunk-EO2HAOKK.js";import{g as Rt,k as Ns}from"./chunk-DSBOEI6O.js";import"./chunk-WFIA3I6S.js";import{b as ze,n as Vs}from"./chunk-SLBTUNF5.js";import{a as Ms,j as rr,p as As,q as Fs,r as zr,s as Es,t as Os,w as or}from"./chunk-PEE4JJGG.js";import"./chunk-JFC6TBOJ.js";import"./chunk-TGNDFMRA.js";import"./chunk-D34V4TSW.js";import"./chunk-GNIFIZQ5.js";import"./chunk-SF56NG2G.js";import"./chunk-AZGUU7K7.js";import{A as tr,C as Rs,E as Z,Q as pt,R as Pe,T as Ge,V as Te,W as Mt,X as gt,a as ye,b as it,d as ve,e as Xt,f as Qt,g as Zt,h as Jt,n as Y,o as er,q as ft,w as Q,x as Gr}from"./chunk-GCN35RRR.js";import"./chunk-EK7ODJWE.js";var Mi=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};var ee=class ur extends gt{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return ur._empty??=(()=>{let e=new ur({attributes:{}});return e.destroy=tr,e})()}bounds3D;boundsSphere;get vertexCount(){return ri(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new _t("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let i=0;i<r.length;i++){let o=r[i],n=e[o];n.instance||(s+=`${o}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...ur.defaultOptions,...e};let{positions:r,uvs:s,normals:i,tangents:o,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=ti(e,d);else{let u=(m,p,f,x,_)=>{let v=Zs(m,p,f,x,_);if(!v)return;let y=new Mt({data:v.data,label:`attribute-mesh-${p.toLowerCase().substring(1)}`,shrinkToFit:d,usage:Te.VERTEX|Te.COPY_DST});h[p]={buffer:y,format:v.format,stride:v.size*v.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(s,"aUV",2),u(i,"aNormal",3,"norm",e.quantizeNormals??!0),u(o,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof Mt?e.indices:si(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=Qs(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=ei(u)}else this.bounds3D=new de;this.boundsSphere=new ie().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let i=0;i<r.length;i++)r[i].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let i=0;i<s.length;i++)s[i]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function Ri(t){return t.geometry instanceof ee}function mr(t,e){return e===null?null:typeof e=="string"?e==="box"?Ri(t)?t.geometry.bounds3D:Ws(t,new de,!1):e==="geometry"?Ri(t)?t.geometry:(Y("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(Y(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof de?e:e instanceof ie?e.radius<0?(Y("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof ee||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(Y("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var jr=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var $r=new ie,ae=class Ai extends j{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=ee.EMPTY,material:s=ot.EMPTY,skeleton:i,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:u,parent:m,...p}={...Ai.defaultOptions,...Q(e)};super({label:"Mesh3D",...p}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=i,o&&(this._enabledPassBits=N.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new jr(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=mr(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new jr(new Float32Array(r)):void 0;this._morph=s;let i=this._view3d;i&&(e&&!s?i._morphedMeshes.remove(this):!e&&s&&i._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===ee.EMPTY||this._material===ot.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&N.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(N.SHADOW):this._disablePassBit(N.SHADOW)}enablePass(e){this._enablePassBit(Hr.getOrAllocate(e))}disablePass(e){let r=Hr.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(N.TRANSPARENT|N.TRANSMISSION)?r&~N.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new ie;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?($r.copyFrom(r.boundsSphere),$r.radius+=r._morphBoundsExpansion,$r.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let i=this._geometry;r.writeBoundingSphere(e,s.elements,0,i,this._morph?i._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Ke(e,"geometry")&&this._destroyGeometry(),Ke(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var Fi=class fr{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>fr._scratchBuffer.length&&(fr._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let i=this.weight;if(i===0)return;let o=fr._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let u=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,u,h.values),h.weight=i,h.dirty=!0;else{c[l]=d.evaluate(this.time,u,o);let m=h.weight+i;m>0&&d.blendInto(h.values,o,i/m),h.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let i=0;i<e.length;i++){let o=r[i];s[i]=e[i].evaluate(this.time,s[i],o.values),o.binding.apply(o.values)}}};var ce=class{};var Ei=class extends ce{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var Li=class extends ce{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var Oi=class extends ce{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],i=t[3],o=e*e+r*r+s*s+i*i;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,s*n,i*n)}};var Vi=class extends ce{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Ni=class extends ce{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],i=t[1],o=t[2],n=t[3],a=s*s+i*i+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=i*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var Ui=class extends ce{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Gi=class extends ce{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var zi=class extends ce{apply(){}};function Hi(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let i=t.boneIndex;switch(t.channel){case"position":return new Vi(t.skeleton,i*3);case"quaternion":return new Ni(t.skeleton,i*4);case"scale":return new Ui(t.skeleton,i*3)}}let e=t.target;if(!e)return new zi;let r=t.channel,s=e[r];return s instanceof H||s instanceof Ks?new Gi(s):s instanceof qe||s instanceof qs?new Oi(s):typeof s=="number"?new Li(e,r):Wa(s)?new Ei(s):new zi}function Wa(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var qi=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Ki=class Wi{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:i,autoUpdate:o,autoPlay:n}={...Wi.defaultOptions,...Q(e)};this.target=r,this._nodeMap=i,this._autoUpdate=o,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new Fi(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,i=s.length;this._updating=!0;for(let a=0;a<i;a++)s[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<i;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(zr.shared.add(this._onTick,void 0,Fs.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(zr.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),i=s.pop(),o=s.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(o,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof j?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let h=ji(this.target,o);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=Hi({target:n,channel:i,skeleton:a,boneIndex:c}),d=new qi(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function ji(t,e){if(t.label===e)return{node:t};if(t instanceof ae&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=ji(r,e);if(s)return s}}function ja(t,e,r){let s=0,i=r;for(;i-s>1;){let o=s+i>>1;t[o]<=e?s=o:i=o}return s}var xt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let i=0;i<s;i++)t[i]+=(e[i]-t[i])*r}evaluate(t,e,r){let s=this.times,i=this.values,o=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)r[u]=i[h+u]}else for(let h=0;h<n;h++)r[h]=i[h];return 0}if(t>=s[o-1]){if(this.interpolation==="CUBICSPLINE"){let h=(o-1)*3*n+n;for(let u=0;u<n;u++)r[u]=i[h+u]}else{let h=(o-1)*n;for(let u=0;u<n;u++)r[u]=i[h+u]}return o-2}for(s[e]>t&&(e=ja(s,t,e));e<o-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)r[u]=i[h+u];return e}let c=s[e],l=s[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,s,i){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,u=3*d-2*h,m=h-d,p=1-u,f=m-d+r;for(let x=0;x<n;x++){let _=o[c+n+x],v=o[c+n*2+x]*s,y=o[l+x]*s,b=o[l+n+x];i[x]=p*_+f*v+u*b+m*y}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=o[a+l],h=o[c+l];i[l]=d+(h-d)*r}}}};var $i=class extends xt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],i=t[1],o=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];s*a+i*c+o*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=s+(a-s)*r,t[1]=i+(c-i)*r,t[2]=o+(l-o)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);let o=i[0],n=i[1],a=i[2],c=i[3],l=1/Math.sqrt(o*o+n*n+a*a+c*c);i[0]*=l,i[1]*=l,i[2]*=l,i[3]*=l}else qe.slerpFlat(i,0,this.values,t*4,this.values,e*4,r)}};var pr=class extends xt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);return}let o=this.values,n=t*3,a=e*3,c=o[n],l=o[n+1],d=o[n+2];i[0]=c+(o[a]-c)*r,i[1]=l+(o[a+1]-l)*r,i[2]=d+(o[a+2]-d)*r}};var Yi=["right","left","top","bottom","front","back"],Xi={extension:{type:ye.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return He(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(Yi.map(async c=>{let l=i+s[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(o),a=ir.basename(t,".cubemap");return ke.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,i=Yi.map(o=>s[o]._sourceOrigin);t.destroy(!0),await r.unload(i)}};var gr={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function _r(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,i=new r(s*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;i[c]=t[a],i[c+1]=t[a+1],i[c+2]=t[a+2],i[c+3]=o}return i}var Yr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var $a="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Ya;function Qi(){return Ya??=URL.createObjectURL(new Blob([$a],{type:"text/javascript;charset=utf-8"}))}var Ae,Xa=0,xr={},yt={};function Zi(t){for(let e in yt)yt[e](new Error(`Draco worker: ${t}`)),delete xr[e],delete yt[e];Ae?.terminate(),Ae=void 0}function Qa(){return Ae||(Ae=new Worker(Qi()),Ae.onmessage=t=>{let{id:e,success:r,indices:s,attributes:i,error:o}=t.data;r&&s&&i?xr[e]?.({indices:s,attributes:i}):yt[e]?.(new Error(o??"Draco decode failed")),delete xr[e],delete yt[e]},Ae.onerror=t=>Zi(t.message||"uncaught error"),Ae.onmessageerror=()=>Zi("message deserialization failed"),Ae.postMessage({type:"init",jsUrl:Yr.jsUrl,wasmUrl:Yr.wasmUrl})),Ae}function Ji(t,e){let r=Qa(),s=Xa++;return new Promise((i,o)=>{xr[s]=i,yt[s]=o,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function eo(t,e,r,s){let i=t.bufferViews[s.bufferView],o=e[i.buffer],n=i.byteOffset??0,a=o.slice(n,n+i.byteLength),c={},l=Object.keys(s.attributes);for(let u=0;u<l.length;u++){let m=l[u],p=r.attributes[m];if(p===void 0)continue;let f=t.accessors[p];c[m]={dracoId:s.attributes[m],componentType:f.componentType}}let d=await Ji(a,c),h={indices:d.indices};for(let u=0;u<l.length;u++){let m=l[u];if(!d.attributes[m])continue;let p=gr[m];if(p){let f=d.attributes[m];h[p]=p==="colors"||p==="colors1"?_r(f,t.accessors[r.attributes[m]].type==="VEC3"?3:4):f}else Me(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return h}var Xr;function Za(){return Xr||(Xr=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-GNFIZOD2.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Xr}async function to(t,e){let r=t.bufferViews;if(!r)return;let s=await Za();await Promise.all(r.map(async i=>{let o=i.extensions?.EXT_meshopt_compression??i.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await s.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),l=e.length;e.push(c.buffer),i.buffer=l,i.byteOffset=0,i.byteLength=o.count*o.byteStride,delete i.extensions?.EXT_meshopt_compression,delete i.extensions?.KHR_meshopt_compression}))}async function yr(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await to(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,i=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;s.has(n)||(s.set(n,i.length),i.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=s.get(r[o].buffer);e.length=0;for(let o=0;o<i.length;o++)e.push(i[o])}var vr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!At.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},ec={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},br={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function ro(t){let e=Ja[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=ec[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,i=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${i}`}var Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tc={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},so={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Fe(t,e,r,s=!1){let i=t.accessors[r];if(i.sparse)return rc(t,e,r);let o=t.bufferViews[i.bufferView],n=e[o.buffer],a=i.componentType,c=Qr[a],l=so[i.type],d=(o.byteOffset??0)+(i.byteOffset??0),h=tc[a],u=l*h,m=o.byteStride??u,p=i.count;if(m===u){let b=new c(n,d,p*l);return s?b.slice():b}let f=new c(n),x=d/h,_=m/h,v=new c(p*l),y=0;for(let b=0;b<p;b++){let C=x+b*_;for(let w=0;w<l;w++)v[y++]=f[C+w]}return v}function rc(t,e,r){let s=t.accessors[r],i=s.sparse,o=s.componentType,n=Qr[o],a=so[s.type],c=s.count*a,l=new n(c);if(s.bufferView!==void 0){let f=t.bufferViews[s.bufferView],x=(f.byteOffset??0)+(s.byteOffset??0);l.set(new n(e[f.buffer],x,c))}let d=t.bufferViews[i.indices.bufferView],h=Qr[i.indices.componentType],u=new h(e[d.buffer],(d.byteOffset??0)+(i.indices.byteOffset??0),i.count),m=t.bufferViews[i.values.bufferView],p=new n(e[m.buffer],(m.byteOffset??0)+(i.values.byteOffset??0),i.count*a);if(a===3)for(let f=0;f<i.count;f++){let x=u[f]*3,_=f*3;l[x]=p[_],l[x+1]=p[_+1],l[x+2]=p[_+2]}else for(let f=0;f<i.count;f++){let x=u[f]*a,_=f*a;for(let v=0;v<a;v++)l[x+v]=p[_+v]}return l}var sc={translation:pr,rotation:$i,scale:pr},ic={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function oo(t,e,r){t.animations&&t.animations.forEach((s,i)=>{let o=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],l=a.target,d=oc(l,c,t,e);d&&o.push(d)});let n=s.name||`anim_${i}`;r.animations[n]=new Mi({label:n,tracks:o})})}function io(t,e,r){let s=Fe(t,e,r);if(s instanceof Float32Array)return s;let i=t.accessors[r],o=s,n=new Float32Array(o.length);if(i.normalized===!0){let a=br[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let c=0;c<o.length;c++){let l=o[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function oc(t,e,r,s){let i=io(r,s,e.input),o=io(r,s,e.output),n=`${t.node.toString()}.${ic[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=i.length>0?o.length/i.length:1,l=a==="CUBICSPLINE"?c/3:c;return new xt({label:n,times:i,values:o,interpolation:a,valueSize:l})}return new(sc[t.path]??pr)({label:n,times:i,values:o,interpolation:a})}function no(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let i=r.perspective;return{fov:i.yfov*Xt,near:i.znear,far:i.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var Lt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var at={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Zr={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
  var baseColor = inputTint(material.baseColor, material.displayBaseColor);

  let baseTex = sampleBaseColor(input.vUV);
  baseColor *= vec4<f32>(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}},gl:{fragment:{material:`
  vec4 baseColor = inputTint(material.baseColor, material.displayBaseColor);

  vec4 baseTex = sampleBaseColor(vUV);
  baseColor *= vec4(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;
`}}};var ao=class extends ot{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new cr({});let e=[Zr,at,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Zr,at];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(Lt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var co={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Ee(t){let e=Object.entries(t),r=e.filter(([,i])=>i.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=ve.shared.setValue([We(c[0]),We(c[1]),We(c[2])]).toNumber()}}}for(let[i,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[i]},set(a){let c=ve.shared.setValue(a);this._tints[i]=c.toNumber(),je(this._colours[i],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,i,n)}return s}function $e(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var lo=Ee({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var ho="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",uo="normalize(gl_FrontFacing ? vNormal : -vNormal)";function mo(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${ho}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${ho};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${uo}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${uo};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[Re,ai]:[Re],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
`,fragment:{lobePreLighting:`
  let ccFactor = material.clearcoatParams.x * sampleClearcoat(input.vUV).r;
  let ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(input.vUV).g;
  let ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  let ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${e}
  let ccA = ccRoughness * ccRoughness;
  let ccA2 = ccA * ccA;
  let ccA2InvPi = ccA2 * INV_PI;
  let ccOneMinusA = 1.0 - ccA;
  let ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  let ccVisV = ccNDotV * ccOneMinusA + ccA;

  var clearcoatLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let ccHalfVector = normalize(viewDir + lightDir);
      let ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        let ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        let ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        let ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        let ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        let ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        let ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        let ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  let ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  let ccR = reflect(-viewDir, ccNormal);
  let ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  let ccBrdf = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(ccNDotV, ccRoughnessIBL), 0.0).rg;
  let clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  let ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  let ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}},gl:{fragment:{header:`
#define CLEARCOAT_F0 0.04
`,lobePreLighting:`
  float ccFactor = material.clearcoatParams.x * sampleClearcoat(vUV).r;
  float ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(vUV).g;
  float ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  float ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${r}
  float ccA = ccRoughness * ccRoughness;
  float ccA2 = ccA * ccA;
  float ccA2InvPi = ccA2 * INV_PI;
  float ccOneMinusA = 1.0 - ccA;
  float ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  float ccVisV = ccNDotV * ccOneMinusA + ccA;

  vec3 clearcoatLight = vec3(0.0);
`,lobePerLight:`
    {
      vec3 ccHalfVector = normalize(viewDir + lightDir);
      float ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        float ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        float ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        float ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        float ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        float ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        float ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        float ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  float ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  vec3 ccR = reflect(-viewDir, ccNormal);
  vec3 ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  vec2 ccBrdf = texture(uBrdfLutTexture, vec2(ccNDotV, ccRoughnessIBL)).rg;
  vec3 clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  float ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  float ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}}}}var fo=mo(!1),po=mo(!0);var Jr={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
  {
    let NdotV_ibl = max(dot(normal, viewDir), 0.0);
    let R_ibl = reflect(-viewDir, specularNormal);

    let radiance = sampleEnvironment(R_ibl, roughness);
    let irradiance = sampleEnvironment(normal, 1.0);

    let f_ab = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(NdotV_ibl, roughness), 0.0).rg;

    let Fr = max(vec3<f32>(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    let k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    let FssEss = k_S * f_ab.x + f90 * f_ab.y;

    let Ems = 1.0 - (f_ab.x + f_ab.y);
    let F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    let Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    let FmsEms = Fms * Ems;

    let k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}},gl:{fragment:{lighting:`
  {
    float NdotV_ibl = max(dot(normal, viewDir), 0.0);
    vec3 R_ibl = reflect(-viewDir, specularNormal);

    vec3 radiance = sampleEnvironment(R_ibl, roughness);
    vec3 irradiance = sampleEnvironment(normal, 1.0);

    vec2 f_ab = texture(uBrdfLutTexture, vec2(NdotV_ibl, roughness)).rg;

    vec3 Fr = max(vec3(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    vec3 k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    vec3 FssEss = k_S * f_ab.x + f90 * f_ab.y;

    float Ems = 1.0 - (f_ab.x + f_ab.y);
    vec3 F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    vec3 Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    vec3 FmsEms = Fms * Ems;

    vec3 k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}}};var go={name:"iridescence",requires:[Re],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
const XYZ_TO_REC709 = mat3x3<f32>(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252,
);

fn evalSensitivity(OPD: f32, shift: vec3<f32>) -> vec3<f32> {
  let phase = 2.0 * PI * OPD * 1e-9;
  let val = vec3<f32>(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let pos = vec3<f32>(1.6810e+06, 1.7953e+06, 2.2084e+06);
  let vr  = vec3<f32>(4.3278e+09, 9.3046e+09, 6.6121e+09);
  var xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  let srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

fn IorToFresnel0(transmittedIor: f32, incidentIor: f32) -> f32 {
  let r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

fn IorToFresnel0v(transmittedIor: vec3<f32>, incidentIor: f32) -> vec3<f32> {
  let r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

fn Fresnel0ToIorV(f0: vec3<f32>) -> vec3<f32> {
  let sqrtF0 = sqrt(clamp(f0, vec3(0.0), vec3(0.9999)));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

fn F_Schlick_scalar(f0: f32, f90: f32, VdotH: f32) -> f32 {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

fn F_Schlick_v(f0: vec3<f32>, f90: f32, VdotH: f32) -> vec3<f32> {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

fn evalIridescence(outsideIor: f32, iridescenceIor: f32, cosTheta: f32,
                    thinFilmThickness: f32, baseF0: vec3<f32>) -> vec3<f32> {
  let iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  let sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                     * (1.0 - cosTheta * cosTheta);
  let cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3<f32>(1.0); }
  let cosTheta2 = sqrt(cosTheta2Sq);

  let R12 = IorToFresnel0(iridIor, outsideIor);
  let R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  let T121 = 1.0 - R12s;
  var phi12: f32 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  let phi21 = PI - phi12;

  let baseIor = Fresnel0ToIorV(baseF0);
  let R23 = IorToFresnel0v(baseIor, iridIor);
  let R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  var phi23 = vec3<f32>(0.0);
  if (baseIor.x < iridIor) { phi23.x = PI; }
  if (baseIor.y < iridIor) { phi23.y = PI; }
  if (baseIor.z < iridIor) { phi23.z = PI; }

  let OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  let phi = vec3<f32>(phi21) + phi23;

  let R123 = clamp(R12s * R23s, vec3(1e-5), vec3(0.9999));
  let r123 = sqrt(R123);
  let Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  var I = vec3<f32>(R12s) + Rs;

  var Cm = Rs - vec3<f32>(T121);
  for (var m: i32 = 1; m <= 2; m = m + 1) {
    Cm *= r123;
    let mf = f32(m);
    let Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I = I + Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    let iridTex = sampleIridescence(input.vUV);
    let iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    let iridescenceIor = material.attenuationColorIrid.w;
    let iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g,
    );
    let iridNdotV = max(dot(normal, viewDir), 0.001);
    let iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}},gl:{header:`
const mat3 XYZ_TO_REC709 = mat3(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252
);

vec3 evalSensitivity(float OPD, vec3 shift) {
  float phase = 2.0 * PI * OPD * 1e-9;
  vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
  vec3 vr  = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
  vec3 xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  vec3 srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

float IorToFresnel0(float transmittedIor, float incidentIor) {
  float r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

vec3 IorToFresnel0v(vec3 transmittedIor, float incidentIor) {
  vec3 r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

vec3 Fresnel0ToIorV(vec3 f0) {
  vec3 sqrtF0 = sqrt(clamp(f0, 0.0, 0.9999));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

float F_Schlick_scalar(float f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

vec3 F_Schlick_v(vec3 f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

vec3 evalIridescence(float outsideIor, float iridescenceIor, float cosTheta,
                      float thinFilmThickness, vec3 baseF0) {
  float iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  float sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                       * (1.0 - cosTheta * cosTheta);
  float cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3(1.0); }
  float cosTheta2 = sqrt(cosTheta2Sq);

  float R12 = IorToFresnel0(iridIor, outsideIor);
  float R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  float T121 = 1.0 - R12s;
  float phi12 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  float phi21 = PI - phi12;

  vec3 baseIor = Fresnel0ToIorV(baseF0);
  vec3 R23 = IorToFresnel0v(baseIor, iridIor);
  vec3 R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  vec3 phi23 = vec3(0.0);
  if (baseIor.x < iridIor) phi23.x = PI;
  if (baseIor.y < iridIor) phi23.y = PI;
  if (baseIor.z < iridIor) phi23.z = PI;

  float OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  vec3 phi = vec3(phi21) + phi23;

  vec3 R123 = clamp(R12s * R23s, 1e-5, 0.9999);
  vec3 r123 = sqrt(R123);
  vec3 Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  vec3 I = vec3(R12s) + Rs;

  vec3 Cm = Rs - vec3(T121);
  for (int m = 1; m <= 2; m++) {
    Cm *= r123;
    float mf = float(m);
    vec3 Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I += Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    vec4 iridTex = sampleIridescence(vUV);
    float iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    float iridescenceIor = material.attenuationColorIrid.w;
    float iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g
    );

    float iridNdotV = max(dot(normal, viewDir), 0.001);
    vec3 iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}}};var nc=`
#ifndef PIXIJS_3D_GET_LIGHT_DEFINED
#define PIXIJS_3D_GET_LIGHT_DEFINED
Light getLight(int index) {
  int offset = index * 4;
  vec4 d0 = uLightData[offset + 0];
  vec4 d1 = uLightData[offset + 1];
  vec4 d2 = uLightData[offset + 2];
  vec4 d3 = uLightData[offset + 3];

  Light l;
  l.position = d0.xyz;
  l.type = d0.w;
  l.color = d1.xyz;
  l.rangeSq = d1.w;
  l.direction = d2.xyz;
  l.coneCos = d2.w;
  l.innerConeCos = d3.x;
  l.shadowDataIndex = d3.y;
  l.radiusPow4 = d3.w;
  return l;
}
#endif
`;function _o(t){let e=`
{
${t.preLighting?.gpu??""}
{{fragmentLobePreLighting}}

  let lightTile = clamp(
    vec2<i32>(input.position.xy * camera.uLightTileTransform.xy + camera.uLightTileTransform.zw),
    vec2<i32>(0),
    vec2<i32>(15, 8)
  );
  let lightTileIndex = lightTile.y * 16 + lightTile.x;
  let lightDepthIndex = i32(clamp(
    dot(camera.uLightDepthPlane, vec4<f32>(input.vPosition, 1.0)), 0.0, 31.0
  ));
  var lightMask = u32(camera.uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    u32(camera.uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (var n: i32 = 0; n < 32; n++) {
    if (lightMask == 0u) { break; }
    let i = i32(firstTrailingBit(lightMask));
    lightMask &= lightMask - 1u;

    let lightOffset = i * 4;
    let light0 = global.uLightData[lightOffset];
    let light1 = global.uLightData[lightOffset + 1];
    let light2 = global.uLightData[lightOffset + 2];
    let light3 = global.uLightData[lightOffset + 3];
    let light = Light(light0.xyz, light0.w, light1.xyz, light1.w, light2.xyz, light2.w, light3.x, light3.y, light3.z, light3.w);

    var lightDir: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (light.kind == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      let toLight = light.position - input.vPosition;
      let distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) { continue; }

        let distRatio = distanceSq / light.rangeSq;
        let windowFalloff = saturate(1.0 - distRatio * distRatio);
        attenuation = windowFalloff * windowFalloff * inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inverseSqrt(distanceSq);

      if (light.kind == LIGHT_SPOT) {
        let spotCos = dot(-lightDir, light.direction);
        let spotAtten = saturate((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6));
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) { continue; }

    let nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) { continue; }

    let shadow = calculateShadow(light.shadowDataIndex, light.cascadeCount, input.vPosition, normal, nDotL);

${t.perLight.gpu??""}
{{fragmentLobePerLight}}
  }

${t.postLighting?.gpu??""}
{{fragmentLobePostLighting}}
}
`,r=`
{
${t.preLighting?.gl??""}
{{lobePreLighting}}

  ivec2 lightTile = clamp(
    ivec2(gl_FragCoord.xy * uLightTileTransform.xy + uLightTileTransform.zw),
    ivec2(0),
    ivec2(15, 8)
  );
  int lightTileIndex = lightTile.y * 16 + lightTile.x;
  int lightDepthIndex = int(clamp(
    dot(uLightDepthPlane, vec4(vPosition, 1.0)), 0.0, 31.0
  ));
  uint lightMask = uint(uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    uint(uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (int n = 0; n < 32; n++) {
    if (lightMask == 0u) break;
    uint lowestBit = lightMask & (0u - lightMask);
    int i = int(floatBitsToUint(float(lowestBit)) >> 23u) - 127;
    lightMask &= lightMask - 1u;

    Light light = getLight(i);

    vec3 lightDir;
    float attenuation = 1.0;

    if (light.type == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      vec3 toLight = light.position - vPosition;
      float distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) continue;

        float distRatio = distanceSq / light.rangeSq;
        float windowFalloff = clamp(1.0 - distRatio * distRatio, 0.0, 1.0);
        attenuation = windowFalloff * windowFalloff * inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inversesqrt(distanceSq);

      if (light.type == LIGHT_SPOT) {
        float spotCos = dot(-lightDir, light.direction);
        float spotAtten = clamp((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6), 0.0, 1.0);
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) continue;

    float nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) continue;

    float shadow = calculateShadow(light, vPosition, normal, nDotL);

${t.perLight.gl??""}
{{lobePerLight}}
  }

${t.postLighting?.gl??""}
{{lobePostLighting}}
}
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${nc}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var es=_o({name:"pbrLighting",requires:[Re],preLighting:{gpu:`
  directLight = vec3<f32>(0.0);

  ambient += global.uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  let nDotV = max(dot(normal, viewDir), 0.0);
  let a = roughness * roughness;
  let a2 = a * a;
  let a2_inv_pi = a2 * INV_PI;
  let oneMinusA = 1.0 - a;
  let visV = nDotV * oneMinusA + a;
  let albedoOverPI = albedo * INV_PI;
`,gl:`
  directLight = vec3(0.0);

  ambient += uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  float nDotV = max(dot(normal, viewDir), 0.0);
  float a = roughness * roughness;
  float a2 = a * a;
  float a2_inv_pi = a2 * INV_PI;
  float oneMinusA = 1.0 - a;
  float visV = nDotV * oneMinusA + a;
  vec3 albedoOverPI = albedo * INV_PI;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let hDotV = max(dot(halfVector, viewDir), 0.0);

    let nDotH = max(dot(normal, halfVector), 0.0);
    let dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    let distribution = a2_inv_pi / (dDenom * dDenom);

    let vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    let fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    let fresnel = fresnelF0 + (vec3<f32>(f90) - fresnelF0) * fc5;

    let specular = distribution * fresnel * vis;
    let diffuseWeight = (vec3<f32>(1.0) - fresnel) * (1.0 - metallic);

    let radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float hDotV = max(dot(halfVector, viewDir), 0.0);

    float nDotH = max(dot(normal, halfVector), 0.0);
    float dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    float distribution = a2_inv_pi / (dDenom * dDenom);

    float vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    float fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    vec3 fresnel = fresnelF0 + (vec3(f90) - fresnelF0) * fc5;

    vec3 specular = distribution * fresnel * vis;
    vec3 diffuseWeight = (vec3(1.0) - fresnel) * (1.0 - metallic);

    vec3 radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`},postLighting:{gpu:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`,gl:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`}});var wr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
  var viewDir: vec3<f32>;
  var metallic: f32 = 0.0;
  var roughness: f32 = 1.0;
  var fresnelF0: vec3<f32>;
  var f90: f32 = 1.0;
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var occlusion: f32 = 1.0;
  var directLight: vec3<f32> = vec3<f32>(0.0);
  var ambient: vec3<f32> = vec3<f32>(0.0);

  var baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  let ior = material.pbrParams.w;
  let iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3<f32>(iorRatio * iorRatio);

  var baseTex = sampleBaseColor(input.vUV);
  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex = vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);
  baseColor *= baseTex;

  let mrTex = sampleMetallicRoughness(input.vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(input.vUV).r;

  let dNdx = abs(dpdx(normal));
  let dNdy = abs(dpdy(normal));
  let dN = max(dNdx, dNdy);
  let geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  var specularNormal = normal;
`}},gl:{fragment:{material:`
  vec3 viewDir;
  float metallic = 0.0;
  float roughness = 1.0;
  vec3 fresnelF0;
  float f90 = 1.0;
  vec3 emissive = vec3(0.0);
  float occlusion = 1.0;
  vec3 directLight = vec3(0.0);
  vec3 ambient = vec3(0.0);

  vec4 baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  float ior = material.pbrParams.w;
  float iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3(iorRatio * iorRatio);

  vec4 baseTex = sampleBaseColor(vUV);
  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseTex.rgb = pow(baseTexLinear, vec3(2.2));
  baseColor *= baseTex;

  vec4 mrTex = sampleMetallicRoughness(vUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(vUV).r;

  vec3 dNdx = abs(dFdx(normal));
  vec3 dNdy = abs(dFdy(normal));
  vec3 dN = max(dNdx, dNdy);
  float geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;
  alpha *= baseColor.a;

  viewDir = normalize(uCameraPosition.xyz - vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  vec3 specularNormal = normal;
`}}};var xo={name:"sheen",requires:[Re],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
fn charlieD(charlieScale: f32, invAlphaHalf: f32, NdotH: f32) -> f32 {
  let cos2h = NdotH * NdotH;
  let sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

fn ashikhminV(NdotL: f32, NdotV: f32) -> f32 {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

fn sheenE(NdotV: f32, sheenRoughness: f32) -> f32 {
  let r = sheenRoughness;
  let a = mix(21.5473, 25.3245, r);
  let b = mix(3.82987, 3.32435, r);
  let c = mix(0.19823, 0.16801, r);
  let d = mix(-1.97760, -1.27393, r);
  let e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,fragment:{lobePreLighting:`
  let sheenTex = sampleSheen(input.vUV);
  let sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  let sheenTexColor = pow(sheenTexStraight, vec3<f32>(2.2));
  let sheenColor = material.sheenParams.rgb * sheenTexColor;

  let sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  let sheenRoughness = max(sheenRoughnessIBL, 0.07);
  let sheenAlpha = sheenRoughness * sheenRoughness;
  let sheenInvAlpha = 1.0 / sheenAlpha;
  let sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  let sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  let sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  var sheenLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      let shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  let shR = reflect(-viewDir, normal);
  let shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  let shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  let sheenIBL = sheenColor * shPref * shE;
  let sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}},gl:{fragment:{header:`
float charlieD(float charlieScale, float invAlphaHalf, float NdotH) {
  float cos2h = NdotH * NdotH;
  float sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

float ashikhminV(float NdotL, float NdotV) {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

float sheenE(float NdotV, float sheenRoughness) {
  float r = sheenRoughness;
  float a = mix(21.5473, 25.3245, r);
  float b = mix(3.82987, 3.32435, r);
  float c = mix(0.19823, 0.16801, r);
  float d = mix(-1.97760, -1.27393, r);
  float e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,lobePreLighting:`
  vec4 sheenTex = sampleSheen(vUV);
  vec3 sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  vec3 sheenTexColor = pow(sheenTexStraight, vec3(2.2));
  vec3 sheenColor = material.sheenParams.rgb * sheenTexColor;

  float sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  float sheenRoughness = max(sheenRoughnessIBL, 0.07);
  float sheenAlpha = sheenRoughness * sheenRoughness;
  float sheenInvAlpha = 1.0 / sheenAlpha;
  float sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  float sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  float sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  vec3 sheenLight = vec3(0.0);
`,lobePerLight:`
    {
      float shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      float shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  vec3 shR = reflect(-viewDir, normal);
  vec3 shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  float shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  vec3 sheenIBL = sheenColor * shPref * shE;
  float sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}}};var yo={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
  {
    let specTex = sampleSpecular(input.vUV);
    let specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    let specTexColor = pow(specTexStraight, vec3<f32>(2.2));
    let specColor = material.specularParams.rgb * specTexColor;
    let specFactor = material.specularParams.w * specTex.a;

    let ior = material.pbrParams.w;
    let iorRatio = (ior - 1.0) / (ior + 1.0);
    let iorF0 = vec3<f32>(iorRatio * iorRatio);
    let dielectricF0 = min(iorF0 * specColor, vec3<f32>(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}},gl:{fragment:{material:`
  {
    vec4 specTex = sampleSpecular(vUV);
    vec3 specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    vec3 specTexColor = pow(specTexStraight, vec3(2.2));
    vec3 specColor = material.specularParams.rgb * specTexColor;
    float specFactor = material.specularParams.w * specTex.a;

    float ior = material.pbrParams.w;
    float iorRatio = (ior - 1.0) / (ior + 1.0);
    vec3 iorF0 = vec3(iorRatio * iorRatio);
    vec3 dielectricF0 = min(iorF0 * specColor, vec3(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}}};var vo={name:"screenSpaceFuncs",gpu:{header:`
fn screenUVFromWorld(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  let uv = vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5)) * camera.uViewportUVScale;
  return clamp(uv, vec2<f32>(0.0), camera.uViewportUVScale);
}

fn sampleScreenCopy(tex: texture_2d<f32>, samp: sampler, worldPos: vec3<f32>, lod: f32) -> vec4<f32> {
  let texDims = vec2<f32>(textureDimensions(tex));
  let inset = min(exp2(lod) * 0.5 / texDims, camera.uViewportUVScale * 0.5);
  let uv = clamp(screenUVFromWorld(worldPos), inset, camera.uViewportUVScale - inset);
  return textureSampleLevel(tex, samp, uv, lod);
}
`},gl:{header:`
vec2 screenUVFromWorld(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 uv = (clip.xy / clip.w * 0.5 + 0.5) * uViewportUVScale;
  return clamp(uv, vec2(0.0), uViewportUVScale);
}

vec4 sampleScreenCopy(sampler2D tex, vec3 worldPos, float lod) {
  vec2 texDims = vec2(textureSize(tex, 0));
  vec2 inset = min(exp2(lod) * 0.5 / texDims, uViewportUVScale * 0.5);
  vec2 uv = clamp(screenUVFromWorld(worldPos), inset, uViewportUVScale - inset);
  return textureLod(tex, uv, lod);
}
`}};var bo={name:"transmission",requires:[vo],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
  output.vModelScale = vec3<f32>(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    let transmissionFactor = material.transmissionVolume.x;
    let thicknessFactor = material.transmissionVolume.y;
    let ior = material.pbrParams.w;

    let txFactor = transmissionFactor * sampleTransmission(input.vUV).r;
    let thickness = thicknessFactor * sampleThickness(input.vUV).g;

    let colorTexDims = vec2<f32>(textureDimensions(uOpaqueColorTexture));

    let refractedDir = refract(-viewDir, normal, 1.0 / ior);
    let transmissionRay = normalize(refractedDir) * thickness * input.vModelScale;
    let exitPoint = input.vPosition + transmissionRay;

    let txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    let txLod = log2(colorTexDims.x) * txRoughness;

    var transmittedColor = sampleScreenCopy(uOpaqueColorTexture, uBrdfLutSampler, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    let attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      let attenuationColor = material.attenuationColorIrid.rgb;
      let attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    let txIorRatio = (ior - 1.0) / (ior + 1.0);
    let txF0 = txIorRatio * txIorRatio;
    let txNdotV = max(dot(normal, viewDir), 0.0);
    let txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    let txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    let effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}},gl:{vertex:{end:`
  vModelScale = vec3(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    float transmissionFactor = material.transmissionVolume.x;
    float thicknessFactor = material.transmissionVolume.y;
    float ior = material.pbrParams.w;

    float txFactor = transmissionFactor * sampleTransmission(vUV).r;
    float thickness = thicknessFactor * sampleThickness(vUV).g;

    vec2 colorTexDims = vec2(textureSize(uOpaqueColorTexture, 0));

    vec3 refractedDir = refract(-viewDir, normal, 1.0 / ior);
    vec3 transmissionRay = normalize(refractedDir) * thickness * vModelScale;
    vec3 exitPoint = vPosition + transmissionRay;

    float txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    float txLod = log2(colorTexDims.x) * txRoughness;

    vec3 transmittedColor = sampleScreenCopy(uOpaqueColorTexture, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    float attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      vec3 attenuationColor = material.attenuationColorIrid.rgb;
      vec3 attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    float txIorRatio = (ior - 1.0) / (ior + 1.0);
    float txF0 = txIorRatio * txIorRatio;
    float txNdotV = max(dot(normal, viewDir), 0.0);
    float txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    float txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    float effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}}};var ac=Ee({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),cc=Ee({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),lc=Ee({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),hc=Ee({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),dc=Ee({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),uc=Ee({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Ce=class extends ot{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:i,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),i&&(this._passBit=this._passBit&~N.MATERIAL_PASS_MASK|N.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??ii,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(co)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(yo)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(go)),i&&(c.transmission=i.texture,c.thickness=i.thicknessTexture,this._featureBits.push(bo)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(po)):this._featureBits.push(fo)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(xo)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(li)):this._featureBits.push(ci)),this._deriveLayoutFromBits([wr,at,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(je(d,0,ve.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new lo(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new ac(this);h.color=r.color??16777215,h.factor=r.factor??1}if(s){let h=this.iridescence=new cc(this);h.factor=s.factor??1,h.ior=s.ior??1.3,h.thicknessMaximum=s.thicknessMaximum??400,h.thicknessMinimum=s.thicknessMinimum??0}if(i){let h=this.transmission=new lc(this);h.factor=i.factor??1,h.thickness=i.thickness??0,h.attenuationDistance=i.attenuationDistance??1e10,h.attenuationColor=i.attenuationColor??16777215}if(o){let h=this.clearcoat=new hc(this);h.factor=o.factor??1,h.roughness=o.roughness??0,h.normalScale=o.normalScale??1}if(n){let h=this.sheen=new dc(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new uc(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let i=[wr,e],o=[wr,e];return t.environment!==null&&(i.push(Jr),o.push(Jr)),i.push(es),o.push(es),i.push(at),o.push(at),i.push(...this._featureBits),o.push(...this._featureBits),i.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(i.push(Lt),o.push(Lt)),s=new cr({}),s.update({bitsGpu:i,bitsGl:o}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:i,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&$e(t),specular:e&&$e(e),iridescence:r&&$e(r),transmission:s&&$e(s),clearcoat:i&&$e(i),sheen:o&&$e(o),anisotropy:n&&$e(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function mc(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let i of s){let o=i?.extensions?.KHR_texture_transform;if(o)return o}}var Tr=new Set;function le(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let o=`binding:${t}:${s}`;Tr.has(o)||(Tr.add(o),Y(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=e.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==s){let o=`transform:${t}:${i}`;Tr.has(o)||(Tr.add(o),Y(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function fc(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;le("baseColorTexture",r?.baseColorTexture,e),le("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),le("normalTexture",t.normalTexture,e),le("occlusionTexture",t.occlusionTexture,e),le("emissiveTexture",t.emissiveTexture,e),le("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),le("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),le("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),le("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),le("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),le("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),le("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),le("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),le("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),le("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function pc(t){let e=t.name??"<unnamed>";le("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function wo(t){let[e,r]=t.offset??[0,0],[s,i]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new Jt(s*n,s*a,-i*a,i*n,e,r)}function To(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function Ye(t){return[We(t[0]),We(t[1]),We(t[2])]}function gc(t,e){pc(t);let r={alphaMode:To(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=Ye(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let i=s?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(r.uvTransform=wo(i)),new ao(r)}function _c(t,e){fc(t);let r={alphaMode:To(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:Ye(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=Ye(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let s=mc(t);s&&(r.uvTransform=wo(s));let i=t.extensions?.KHR_materials_transmission;if(i){let h={factor:i.transmissionFactor??0};i.transmissionTexture&&(h.texture=e.textures[i.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(h.thickness=u.thicknessFactor??0,h.attenuationDistance=u.attenuationDistance??1/0,h.attenuationColor=Ye(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(h.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(Y(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.thicknessTexture=e.textures[m]),r.iridescence=h,u!==void 0&&m!==void 0&&u!==m&&Y(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:Ye(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.roughnessTexture=e.textures[m]),r.sheen=h,u!==void 0&&m!==void 0&&u!==m&&Y(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:Ye(l.specularColorFactor??[1,1,1])},u=l.specularColorTexture?.index,m=l.specularTexture?.index;u!==void 0&&(h.colorTexture=e.textures[u]),m!==void 0&&(h.texture=e.textures[m]),r.specular=h,u!==void 0&&m!==void 0&&u!==m&&Y(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(h.texture=e.textures[u]),r.anisotropy=h}return new Ce(r)}function xc(t,e){return t.extensions?.KHR_materials_unlit?gc(t,e):_c(t,e)}function Co(t,e){let r=t.materials??[];r.forEach((s,i)=>{let o=xc(s,e);o.label=s.name,e.materials[i]=o,s.name&&(e.material[s.name]=o)}),t.meshes?.some(s=>s.primitives.some(i=>i.material===void 0))&&(e.materials[r.length]=new Ce({metallic:1,roughness:1}))}var yc={directional:0,point:1,spot:2};function Do(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,i=r.spot?.innerConeAngle??0;return{name:r.name,color:Ye(r.color??[1,1,1]),intensity:r.intensity,type:yc[r.type],range:r.range??0,coneAngle:s*Xt,penumbra:s>0?Math.max(0,Math.min(1,1-i/s)):0}}))}var Cr=5126,vc={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function bc(t,e,r){let s={},i=r.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(s,await eo(t,e,r,i));else{if(r.indices!==void 0){let a=Fe(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=gr[a];if(c){let l=r.attributes[a],d=Fe(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){s[c]=_r(d,h.type==="VEC3"?3:4);continue}s[c]=d}else Me(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=wc(t,e,r.targets);a&&(s.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(s.uvs=So(s.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=So(s.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?br[a.componentType]:1;s.bounds3D=new de(new H(c[0]*d,c[1]*d,c[2]*d),new H(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==Cr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=vc[r.mode??4],new ee(s)}function So(t,e){return e.componentType===Cr||!ArrayBuffer.isView(t)?t:{buffer:new Mt({data:e.type==="VEC3"?Js(t):t,usage:Te.VERTEX|Te.COPY_DST}),format:ro(e)}}function wc(t,e,r){let s=[],i=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){Y(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==Cr){Y(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Fe(t,e,n,!0)},l=r[o].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==Cr?Y(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Fe(t,e,l,!0),i++)}s.push(c)}if(i>0&&i<s.length){Y("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of s)o.normals=void 0}return s.length>0?s:void 0}async function Io(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,i)=>{let o=await Promise.all(s.primitives.map(a=>bc(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&Y(`[@pixi/3d] mesh ${i} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[i]=o,s.name&&o.length>0&&(r.geometry[s.name]=o[0])}))}function Bo(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let i=r.children??[],o={label:r.name||`node_${s}`,children:i};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),Tc(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function Tc(t,e,r,s){let i=t,o=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),n=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),a=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(o=-o),e[0]=i[12],e[1]=i[13],e[2]=i[14];let c=1/o,l=1/n,d=1/a,h=i[0]*c,u=i[1]*c,m=i[2]*c,p=i[4]*l,f=i[5]*l,x=i[6]*l,_=i[8]*d,v=i[9]*d,y=i[10]*d,b=h+f+y;if(b>0){let C=.5/Math.sqrt(b+1);r[3]=.25/C,r[0]=(x-v)*C,r[1]=(_-m)*C,r[2]=(u-p)*C}else if(h>f&&h>y){let C=2*Math.sqrt(1+h-f-y);r[3]=(x-v)/C,r[0]=.25*C,r[1]=(p+u)/C,r[2]=(_+m)/C}else if(f>y){let C=2*Math.sqrt(1+f-h-y);r[3]=(_-m)/C,r[0]=(p+u)/C,r[1]=.25*C,r[2]=(v+x)/C}else{let C=2*Math.sqrt(1+y-h-f);r[3]=(u-p)/C,r[0]=(_+m)/C,r[1]=(v+x)/C,r[2]=.25*C}s[0]=o,s[1]=n,s[2]=a}function Po(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var Xe=new X,Cc=new X,Dc=new X,Ot=new H,Vt=new qe,ts=new H,Sc=new H(1,1,1),Ic=1e-6;function Mo(t,e,r){if(!t.skins){r.skins=[];return}let s=Pc(t.nodes),i=new Map,o=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:kc(d.joints,s),nodes:[]})),c=d=>{if(d.nodes=Rc(d.skinRaw.joints,d.parentNode,s),!!r.nodes)for(let h of d.nodes){if(Ro(t.nodes,h,i))continue;let u=r.nodes[h];u&&(u.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=Mc(d.parentNode,s,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let m=Fe(t,e,d.inverseBindMatrices),p=d.joints,f=new Map;u.forEach((w,B)=>f.set(w,B));let x=u.length,_=new Int16Array(x),v=new Int32Array(x);for(let w=0;w<x;w++){let B=u[w],P=s[B];v[w]=B;let g=f.get(P);_[w]=g!==void 0?g:-1}let y=new Int16Array(p.length);for(let w=0;w<p.length;w++)y[w]=f.get(p[w]);let b=u.map(w=>t.nodes?.[w]?.name||`node_${w}`),C=o.findIndex(w=>ko(w.skeletonNodes,v)&&ko(w.inverseBindMatrices,m));if(C!==-1){n.push(C);continue}n.push(o.length),o.push({name:d.name,inverseBindMatrices:m,skeletonParent:_,skeletonNodes:v,skeletonJoints:y,skeletonLabels:b,parentNode:h,bindShapeMatrix:Bc(p[0],h,s,r.nodes,m)})}if(r.skins=o,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function Bc(t,e,r,s,i){if(t===void 0||!s)return;Xe.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=s[c];l&&(l.position?Ot.fromArray(l.position):Ot.set(0,0,0),l.rotation?Vt.fromArray(l.rotation):Vt.set(0,0,0,1),Xe.premultiply(Cc.compose(Ot,Vt,l.scale?ts.fromArray(l.scale):Sc)))}Xe.multiply(Dc.fromArray(i));let o=Xe.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<Ic;if(n)return;let a=Xe.determinant();if(!(a===0||!Number.isFinite(a)))return Xe.decompose(Ot,Vt,ts),Xe.compose(Ot,Vt,ts),new Float32Array(Xe.elements)}function ko(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function Pc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(i=>{e[i]=s})}),e}function Ro(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let i=t?.[e],o=i?.mesh!==void 0;if(!o&&i?.children){for(let n of i.children)if(Ro(t,n,r)){o=!0;break}}return r.set(e,o),o}function kc(t,e){let r=new Set(t),s;for(let i of t){let o=e[i];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function Mc(t,e,r,s){let i=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||s?.[o]?.isJoint)&&(i=e[o])}return i}function Rc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let i=new Map,o=n=>{if(i.has(n))return i.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return i.set(n,a),a};return Array.from(s).sort((n,a)=>o(n)-o(a))}var Ac={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Fo(t,e,r){t.textures&&t.textures.forEach((s,i)=>{let o=e[s.source],n={...Ac,...t.samplers?.[s.sampler]},a=o.source.style;a.addressModeU=Ao(n.wrapS),a.addressModeV=Ao(n.wrapT),a.magFilter=Fc(n.magFilter),a.minFilter=Ec(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof ar)&&Lc(n.minFilter),r.textures[i]=o,s.name&&(r.texture[s.name]=o)})}function Ao(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Fc(t){return t===9728?"nearest":"linear"}function Ec(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function Lc(t){return t!==9728&&t!==9729}async function Dr(t,e=[],r=[]){let s={};Bo(t,s),Po(t,s),Do(t,s),no(t,s);let i=new vr(s);return oo(t,e,i),Mo(t,e,s),Fo(t,r,i),await Io(t,e,i),Co(t,i),i}function Eo(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let o,n=[],a=12;for(;a<i;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var Lo;er.register({clear:()=>{Lo=void 0}});async function Sr(t,e,r,s){let i=t.images??[],o=[],n=[],a=Array.from(await Vc(t,s),async([l,d])=>{let h=i[l];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;o.push(u),n[l]=await s.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Nc(h.bufferView,h.mimeType,t,await r);o.push(u);try{n[l]=await s.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await s.unload(o),c.reason;return{textures:n,urls:o}}var Oc=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function Vc(t,e){let r=new Map,s=t.textures??[],i={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:s.some(o=>o.extensions?.EXT_texture_avif)&&await(Lo??=zs.test()),EXT_texture_webp:!0};return s.forEach((o,n)=>{let a=o.extensions??{},c=Oc.find(({name:l})=>i[l]&&a[l]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Nc(t,e,r,s){let i=r.bufferViews[t],o=s[i.buffer],n=new Blob([new Uint8Array(o,i.byteOffset||0,i.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var Oo={extension:{type:ye.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return nr(t,"model/gltf-binary")||He(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),i=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=Eo(s);Uc(o.buffers??[],n),await yr(o,n);let a=await Sr(o,i,n,r),c=await Dr(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function Uc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||Y(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Vo={extension:{type:ye.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return nr(t,"model/gltf+json")||He(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=(s.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=i+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async l=>(await yr(s,l),l)),a=await Sr(s,i,n,r),c=await Dr(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var Uo=new Float32Array(1),Gc=new Uint32Array(Uo.buffer);function rs(t,e){if(!(t>0))return 0;Uo[0]=Math.min(t,fi);let r=Gc[0],s=(r>>>23&255)-112;if(s<=0)return 0;let i=23-e;return(s<<e|r>>>i&(1<<e)-1)+(r>>>i-1&1)}function zc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function Hc(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let i=0;i<r;i++){let o=(s*2*e+i*2)*3,n=o+e*3,a=(s*r+i)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function No(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(rs(t[s*3],6)|rs(t[s*3+1],6)<<11|rs(t[s*3+2],5)<<22)>>>0;return r}function Go(t,e,r){let{width:s,height:i,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let _=0;_<e;_++){let v=(_+.5)/e*2-1;for(let y=0;y<e;y++){let b=(y+.5)/e*2-1;zc(f,b,v,n);let C=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),w=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,B=(.5-Math.asin(n[1]/C)/Math.PI)*i-.5,P=Math.floor(w),g=Math.max(0,Math.floor(B)),D=w-P,S=Math.min(1,Math.max(0,B-g)),M=(P%s+s)%s,k=(M+1)%s,q=Math.min(g,i-1)*s,R=Math.min(g+1,i-1)*s,A=(_*e+y)*3;for(let F=0;F<3;F++){let G=o[(q+M)*3+F]*(1-D)+o[(q+k)*3+F]*D,$=o[(R+M)*3+F]*(1-D)+o[(R+k)*3+F]*D;a[A+F]=G*(1-S)+$*S}}}let x=[No(a,e*e)];for(let _=e;_>1;_>>=1)Hc(a,_),x.push(No(a,(_>>1)**2));c.push(new ar({resource:x,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,u,m,p]=c;return ke.from({faces:{right:l,left:d,top:h,bottom:u,front:m,back:p},label:r,mipLevelCount:l.mipLevelCount})}var qc=new TextDecoder("latin1");function zo(t){let e=new Uint8Array(t),r=0,s=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let u=qc.decode(e.subarray(h,r));return r++,u};for(let h=s();h!=="";h=s())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!i)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(i[1]),n=Number(i[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<o;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let p=0;for(;p<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let x=e[r++];for(let _=0;_<f;_++)c[p++*4+m]=x}else for(let x=0;x<f;x++)c[p++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=h*n*3;for(let m=0;m<n;m++){let p=d[c[m*4+3]];a[u]=(c[m*4]+.5)*p,a[u+1]=(c[m*4+1]+.5)*p,a[u+2]=(c[m*4+2]+.5)*p,u+=3}}return{width:n,height:o,data:a}}function Kc(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var Ho={extension:{type:ye.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return He(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=zo(await r.arrayBuffer()),i=e?.data?.faceSize??Kc(s.width);return Go(s,i,ir.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var qo=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var Ko=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let i=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(i,i+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var Wo=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var jo=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var Ir=0;function $o(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var Wc={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Yo=0,Xo=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Yo;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)gt.prototype.unload.call(r);else $o(t),Ir++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Wo;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)At.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,i=e.buffers;for(let n=0;n<i.length;n++){let a=this._capture(i[n],e,!0);a&&s.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(At.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let o=this.bodyCount;o<this.count&&!s;o++){let n=this.commands[o];s=n!==t&&n.geometry===r&&n.captures.length>0}let i=s||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!i&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==Ir&&(t._lastTextureDirtyId=Ir,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof hr)return;let s=r?-1:this.captureTick,i=this._captures.get(t);return i===void 0?(i=new jo(t,s,e),this._captures.set(t,i),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&i.generation!==s&&(i.generation=s,i.geometries&&(i.geometries.length=0)),e&&i.geometries&&!i.geometries.includes(e)&&i.geometries.push(e)),r&&i.tailOwners++,i}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),$o(t)&&Ir++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Yo,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:i}=r,o=Wc;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=i,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),o.geometry=l.geometry,o.shader=l.shader,o.state=l.state,o.topology=l.topology,o.size=s[a],o.instanceCount=c,o.start=s[a+2],o.baseVertex=s[a+3],o.firstInstance=s[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,s,i=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=i;c<o;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var jc=/^[A-Za-z][A-Za-z0-9_]*$/,Qo=["vec4<f32>","vec4<u32>","vec4<i32>"];function Zo(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!jc.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Qo.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${Qo.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=ni(r),i=new Uint32Array(s.size/4),o=new Float32Array(i.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?o:i;n[a.name]=c;for(let u=0;u<4;u++)h[c+u]=d[u]}return{struct:r,offsets:n,stride:i.length,defaults:i,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var $c=()=>{},Jo=class extends pi{layout;constructor(t,e,r){let s=Zo(t),i=e+r;super({stride:s.stride,initialSize:i,indexKey:"_instanceStoreIndex",copier:$c}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:o,stride:n}=s,a=this.u32Data;for(let c=e;c<i;c++)a.set(o,c*n)}};var en=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let i=this.renderableIndices[s],o=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=i,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,i=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)i[n]=t(s[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,i=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];i[n]=s[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,i=this._sortedKeys;for(let a=0;a<e;a++)i[a]=t(r[s[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=i[a];if(i[a-1]<=c)continue;let l=s[a],d=a-1;do i[d+1]=i[d],s[d+1]=s[d],d--;while(d>=0&&i[d]>c);if(i[d+1]=c,s[d+1]=l,n+=a-1-d,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,i=this._localIndices,o=0;for(let p=0;p<this._pendingCount;p++){let f=this._uidToLocal.get(this._pending[p]);if(f===void 0)continue;let x=r[f];(s[x]&2)!==0&&(s[x]&=-3,i[o++]=f)}o>1&&i.subarray(0,o).sort((p,f)=>e[p]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,u=0,m=0;for(;;){for(;h<c&&(s[n[h]]&1)!==0;)h++;if(h<c&&(u===o||a[h]<=e[i[u]]))l[m]=n[h],d[m++]=a[h++];else if(u<o){let p=i[u++];l[m]=r[p],d[m++]=e[p]}else break}return m!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var ss=new Uint32Array(0),is=new Uint32Array(0),Br=-1,tn=-2,os=64,Yc=60;function rn(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var sn=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Xo;drawData=new xi;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new en(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new yi(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Yc))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,i=this.view.count,o=e+os;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Br);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:i;n[c]=d-l;for(let h=l;h<d;h++){let u=s[h];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Br);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Br,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,i=this._rowCommand,o=this._firstEdited,n=0;for(let g=0;g<this._joiningCount;g++){let D=e[s[g]];if(!D||(D._lastRenderPass&r)===0)continue;let S=D._storeIndex;if(S>=i.length&&(i=this._growRows(S+1)),i[S]!==Br)continue;let M=D._passCache[r];if(!M)return!1;let k=this._find(D,M);if(k<0&&(k=this._record(D,M),k<0))return!1;this._memberCounts[k]++===0&&k<this.commandList.bodyCount&&this._deadCount--,i[S]=tn-k,s[n++]=S,k<o&&(o=k)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(o===1/0)return!0;o>h&&(o=h);let u=t.count;ss.length<u&&(ss=new Uint32Array(Math.ceil(u*1.5))),is.length<h&&(is=new Uint32Array(h*2));let m=ss,p=is,f=this.records,x=this._recordCount,_=a.commands,v=this.drawData.drawCalls,y=this._left,b=v[o*5+4],C=b,w=!1;for(let g=o;g<h;g++){let D=_[g],S=l[g],M=v[g*5+4],k=g+1<d?v[(g+1)*5+4]:x;if(v[g*5+4]=C,v[g*5+1]=S,y[g]===0)for(let q=M;q<k;q++)m[C++]=f[q];else{y[g]=0;for(let q=M;q<k;q++){let R=f[q];i[R]>=0&&(m[C++]=R)}}p[g]=C,C=v[g*5+4]+S,D.leftOut&&S>0&&g<c&&(w=!0,D.leftOut=!1),D.dead=S===0}if(C!==u)return!1;for(let g=0;g<n;g++){let D=s[g],S=tn-i[D];i[D]=S,m[p[S]++]=D}let B=m.subarray(b,u),P=this.glData;if(P.indexStaging){let g=P.indexTexture;g.ensureCapacity(u),f.length<g.data.length&&(P.indexStaging=new Uint32Array(g.data.length),P.indexStaging.set(f.subarray(0,b))),P.indexStaging.set(B,b),P.lastVisibilityDirtyId=-1}else{if(u>b){let g=this.gpuData.instanceBuffer,D=g.ensureSize(u);D!==f&&D.set(f.subarray(0,b)),D.set(B,b),g.upload(u,D!==f?0:b)}w&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,i=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=rn(e.batchKey,i)&s;;o=o+1&s){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+os)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],i=rn(s.batchKey,s.textureSetId)&r;for(;e[i]!==0;)i=i+1&r;e[i]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,i=s.commands[t];if(r.batchKey!==i.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(i.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=i.batchBindGroup;return n?i.merged?i.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,i=r.bodyCount;for(;i<r.count&&this._memberCounts[i]>0;)i++;if(i===r.count){if(i-r.bodyCount===os)return-1;r.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=s[i];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=s[0].globalBindGroup,d.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=js(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&o,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[i*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[i*5+2]=c?c.firstIndex:0,h[i*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var Xc=new Float32Array(4),on=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new ie,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let i=this.geometry;if(i===void 0)return t.makeEmpty();r=Xc,s=0,gi(r,0,e.data,this._storeIndex*24,i,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var Qc=0,nn=new X,Zc={worldTransform:nn,_worldVisible:1},Pr=class{uid=++Qc;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Zc,this.storeBuffer=new _i;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let i=[],o=new Uint32Array(r);for(let n=0;n<r;n++)i.push(new on(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=i,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new Jo(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(nn)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,i=e*12;r[i]=s[0],r[i+1]=s[1],r[i+2]=s[2],r[i+3]=s[3],r[i+4]=s[4],r[i+5]=s[5],r[i+6]=s[6],r[i+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,i=e.elements64,o=r*12;s[o]=i[0],s[o+1]=i[1],s[o+2]=i[2],s[o+3]=i[3],s[o+4]=i[4],s[o+5]=i[5],s[o+6]=i[6],s[o+7]=i[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new Ko(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new qo(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,i,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=s,h[d+2]=i,h[d+3]=o,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,i=e&~s,o=s&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=i;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new sn({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,i|o&&(this._editsPending=!0),i&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let i=r[s];if(i===null)continue;let o=i._storeIndex,n=i.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,i._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var an=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(qr(e*12))}get buffer(){return this._buffer??=new hr({data:this.data,usage:Te.STORAGE|Te.COPY_DST|Te.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new Ns({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=Kr(this.data.length);return this._textureSource=new Rs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new Z({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&oi(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=qr(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:i,height:o}=Kr(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==i||this._textureSource.height!==o)&&this._textureSource.resize(i,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var cn=.01,ln=t=>t>0?t*t:0,hn=t=>{let e=t>cn?t:cn,r=e*e;return r*r},dn=(t,e,r)=>{let s=-r[8],i=-r[9],o=-r[10],n=1/Math.sqrt(s*s+i*i+o*o);t[e+8]=s*n,t[e+9]=i*n,t[e+10]=o*n},Jc=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],je(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,dn(e,r,s);else if(t.type==="point"){e[r+3]=1;let i=t;e[r+7]=ln(i.range),e[r+15]=hn(i.radius)}else if(t.type==="spot"){e[r+3]=2;let i=t;e[r+7]=ln(i.range),e[r+15]=hn(i.radius),dn(e,r,s);let o=i.coneAngle*Qt;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-i.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=Ti(t)},un=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Jc(t,this.data,this._count*16),this._count++}};var mn={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function fn(t,e,r){let s,i=1/0;if(r.type===Pe.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,i=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=mn[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>i){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${mn[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var pn=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var gn=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new Vs(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var kr="depth24plus-stencil8",el=new ft,tl={target:null,flipY:!1,frame:null},ns={},as=[{texture:Z.EMPTY.source}],cs={texture:Z.EMPTY.source},Mr={target:null,viewport:new ft,colorSource:null,depthSource:null};function ls(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var _n=class{_resources=[];_passes=[];_builder;_renderTargetCache=new gn;_defaultCacheKey={colors:[{texture:Z.EMPTY.source}],depth:{texture:Z.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&Et(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:ze.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){$s(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new pn(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Ys(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:kr,label:"cameraTargetDepth"},i=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,i(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,i(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],i=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(s,e),n=this._liveSource(i,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(as[0].texture=o),n&&(cs.texture=n),ns.colors=o?as:void 0,ns.depth=n?cs:void 0;let l=this._renderTargetCache.get(ns);as[0].texture=Z.EMPTY.source,cs.texture=Z.EMPTY.source,a===null?(a={target:l,viewport:new ft,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=o,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(i.kind==="transient"?i.texture:null);return c?ls(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=rr.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let i=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/i,n=t.height??r.viewport.height/i;return s.width=Math.max(1,Math.round(o*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),i={width:0,height:0,format:kr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(i.scaleMode=s),e.antialias&&(i.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,i),i.format=e.format??(r?kr:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),i}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];i.dependsOn.length=0,i.isAnchored=i.record.hasSideEffect,i.attachments=null,i.colorHandles.length=0,i.depthHandle=null,i.sampleAccesses.length=0,i.lastSampleSourceUids.length=0,i.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let i=this._passes[s],o=i.record.accesses,n=!1,a=!1;for(let l=0;l<o.length;l++){let d=o[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[h]??(t[h]=[]),m=u[u.length-1];m&&m!==i&&!i.dependsOn.includes(m)&&i.dependsOn.push(m),u.push(i),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(i.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let p=o[m];if(m!==l&&(p.mode==="write_attachment"||p.mode==="produce")&&p.handle._id===h)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[h];if(u)for(let m=0;m<u.length;m++){let p=u[m];p!==i&&!i.dependsOn.includes(p)&&i.dependsOn.push(p)}d.mode==="sample"&&(i.sampleAccesses.push(d),i.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?i.colorHandles.push(d.handle):i.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,i.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=i)}if(!n)continue;let c={};if(i.colorHandles.length>0){let l=[];for(let d=0;d<i.colorHandles.length;d++)l.push({texture:Z.EMPTY.source});c.colors=l}i.depthHandle!==null&&(c.depth={texture:Z.EMPTY.source},a&&(c.depthReadOnly=!0)),i.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];for(let o=0;o<i.sampleAccesses.length;o++){let n=i.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let p=this._passes[m];(p.pass.condition?.(t)??!0)&&(p.candidateTick=e,r.push(p))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let m=0;m<r.length;m++){let p=r[m];p.isAnchored&&(p.neededTick=e,s.push(p))}for(;s.length>0;){let m=s.pop().dependsOn;for(let p=0;p<m.length;p++){let f=m[p];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,s.push(f))}}for(let m=0;m<this._passes.length;m++){let p=this._passes[m];p.neededTick===e&&this._activePasses.push(p)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<i;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),l.fill(-1,0,o),h.fill(-1,0,o);for(let m=0;m<i;m++){let p=this._activePasses[m].record.accesses;for(let f=0;f<p.length;f++){let x=p[f],_=x.handle._id,v=this._resources[_];if(v.kind==="transient"&&(n[_]===-1&&(n[_]=m),a[_]=m),x.mode==="write_attachment"||x.mode==="produce")c[_]===-1&&(c[_]=m),l[_]=m,v.type==="color"&&(d[_]=x.handle);else if(x.mode==="sample"&&x.handle._kind==="depth"&&v.kind==="transient"&&l[_]!==-1&&v.describe(t).antialias){let y=l[_],b=this._depthResolveByResId[_]._id;h[_]!==y&&(h[_]=y,this._activePasses[y].depthResolves.push(x.handle),n[b]===-1&&(n[b]=y)),a[b]=m}else x.mode==="sample"&&x.handle._kind==="color"&&v.kind==="transient"&&l[_]!==-1&&!this._activePasses[l[_]].resolvesColor&&v.describe(t).antialias&&(this._activePasses[l[_]].resolvesColor=!0)}}for(let m=0;m<o;m++){let p=n[m];p!==-1&&(this._acquireAt[p].push(m),this._releaseAt[a[m]].push(m));let f=l[m];f!==-1&&this._resources[m].type==="color"&&this._activePasses[f].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=i-1;m>=0;m--){let p=this._activePasses[m],f=p.pass.camera;if(!f?.renderTexture||u.has(f))continue;let x=this._cameraTarget(f);l[x.color._id]===m&&(u.add(f),p.copyCameras.push(f),p.finishedColors.push(x.texture))}}prepareCameras(t){Wr(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(Di(r,t),Wr(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),i=s.target,o=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===Pe.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,u=this._acquireAt[l];for(let g=0;g<u.length;g++){let D=this._resources[u[g]],S=D.describe(t),M=rr.getOptimalTexture(S);S.label&&(M.source.label=S.label),D.texture=M}let{target:m,flipY:p,frame:f}=this._resolveTarget(d,l,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=i,n.clear=ze.NONE,n.frame=nt(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let g=this._resolveClear(d,l);if(n.target=m,n.clear=g,n.frame=f??void 0,n.flipY=p,e.renderTarget.bind(n),(g&ze.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,f){let D=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=ls(f,D,el)}}let x=d.sampleAccesses,_=d.lastSampleSourceUids;for(let g=0;g<x.length;g++){let D=x[g],S=D.binding,M=D.handle;M._kind==="depth"&&this._depthResolvedAtByResId[M._id]!==-1&&(M=this._depthResolveByResId[M._id]);let k=this._bindResource(M,t);S.group.setResource(k,S.slot),S.styleSlot!==void 0&&S.group.setResource(k.style,S.styleSlot);let q=k,R=q?.source?.uid??q?.uid??-1;if(R!==_[g]&&(_[g]=R,e.type===Pe.WEBGPU&&h.bit!==void 0)){let A=t.view3d._meshBatches;for(let F=0;F<A.length;F++){let G=A[F].drawLists[h.bit];G&&G.gpuData.bundleDirtyId++}}}let v=m!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,y=v&&Ci(v,t,t.activeViewport,this.resolution);if(v===null)h.render(t);else if(y){let g=t.activeViewport;r.setViewport(y),t.activeViewport=y,h.render(t),t.activeViewport=g,r.setViewport(g)}let b=d.depthResolves;for(let g=0;g<b.length;g++)this._resolveDepth(d,b[g],m,r,t);let C=b.length>0;!C&&d.resolvesColor&&(r.resolveColor(),C=!0);let w=d.copyCameras;for(let g=0;g<w.length;g++){let D=w[g],S=D.renderTexture,M=this._drawTarget(D,t),k=S.source.format;this._cameraTargetFormat(D)===k?r.copyColor(M,S,t):(!C&&M.target.colorTexture.source.antialias&&(r.resolveColor(),C=!0),r.outputColor(M,S,t,Et(k)?null:t.view3d.toneMapping))}let B=d.finishedColors;for(let g=0;g<B.length;g++){let D=B[g],S=this.getTexture(D,t).source;!C&&S.antialias&&this._resources[D._id].kind==="transient"&&!this._cameraTargetColors.has(D._id)&&(r.resolveColor(),C=!0),S.autoGenerateMipmaps&&r.generateMips(D,t)}let P=this._releaseAt[l];for(let g=0;g<P.length;g++){let D=this._resources[P[g]];rr.returnTexture(D.texture),D.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new Us(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof Z)return s;let i=s.source;return(!r.cachedTexture||r.cachedTexture.source!==i)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new Z({source:i})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let i=[];for(let o=0;o<s.colorHandles.length;o++){let n=this._resources[s.colorHandles[o]._id];i.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}fn(s.pass.name,i,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:kr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",i=>{let o=r.describe(i);return s.width=o.width,s.height=o.height,s.format=o.format,s.label??=`${o.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,i){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,i),a=this.getTexture(this._depthResolveByResId[e._id],i);Mr.target=r,ls(o,n.resolution,Mr.viewport),s.copyDepth(Mr,a,i),Mr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,i){let o=tl,n=t.attachments;if(n===null)return o.target=null,o.flipY=i,o.frame=null,o;let a=t.colorHandles,c=!1,l=null,d=i;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,m=this._resources[u],p=this._attachmentSource(m,r);l===null&&m.kind==="transient"&&(l=m.texture.frame,d=this._cameraTargetColors.has(u)?i:s),n.colors[h].texture!==p&&(n.colors[h].texture=p,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],u=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=s),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return o.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=l,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:i}=this.getTexture(t,e),o=.5/i.pixelWidth,n=.5/i.pixelHeight;r[0]=o,r[1]=n,r[2]=s.width/i.pixelWidth-o,r[3]=s.height/i.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,i=s.length>1;for(let o=0;o<s.length;o++){let n=s[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),i){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,i=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(i=!0))}return s&&i?ze.ALL:s?ze.COLOR:i?ze.DEPTH:ze.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,i=r?r.uid:-1,o=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&i!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=Z.EMPTY.source,this._defaultCacheKey.depth.texture=Z.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=i,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let i=s.binding,o=s.handle._kind==="depth"?lr:Z.EMPTY.source;i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(Z.EMPTY.source.style,i.styleSlot)}}}};var xn={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},hs={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},yn=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,vn={vertex:yn,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},bn={vertex:yn,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function wn(){let e=[],r=s=>{let i=[0,1,2,0,2,3];for(let o=0;o<i.length;o++){let n=s[i[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new gt({attributes:{aPosition:e}})}function Tn(){let t=new or;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var Cn=`
@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  output.vDir = input.aPosition;

  var view = camera.uViewMatrix;
  view[3] = vec4<f32>(0.0, 0.0, 0.0, view[3].w);

  let clip = camera.uProjectionMatrix * view * vec4<f32>(input.aPosition, 1.0);
  output.position = vec4<f32>(clip.x, clip.y, clip.w, clip.w);

  return output;
}
`,rl={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Cn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:vn},sl={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Cn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:bn},Dn=class extends pe{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:N.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=wn(),this._state=Tn(),this._cubeBindGroup=new pt({uCube:Ft.source,uCubeSampler:Ft.source.style}),this._gradientUniforms=new Ge({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new pt({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,i,o,n=null;r instanceof ke?(s=xn,n=di(!Et(r.source.format)),i=rl,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(s=hs,i=sl,typeof r=="number"?(je(this._skyColor,0,ve.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):Si(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,i),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===hs&&(this._cubeBindGroup.setResource(Ft.source,"uCube"),this._cubeBindGroup.setResource(Ft.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=nt(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var Qe=class extends pe{_forward;cullResults=new Ii;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&N.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var Sn=class extends Qe{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:N.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var In=class extends pe{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:N.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var Bn=class extends pe{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:N.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===Pe.WEBGL&&!r.backBuffer.useBackBuffer&&Me(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var Pn=class extends pe{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:N.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var kn=class extends Qe{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:N.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Mn=class extends Qe{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:N.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var Rn=class extends Qe{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:N.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var An={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var ds={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var Fn={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var En={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogD = global.uFogParams.z * input.vFogDepth;
  let fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogD = uFogParams.z * vFogDepth;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Ln={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var On={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Vn=24;function il(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var Nn=class{data=new Float32Array(wi*Vn);_count=0;get count(){return this._count}reset(){this._count=0}add(t){il(t,this.data,this._count*Vn),this._count++}};var ol=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Un(t,e){return e==="rgba8unorm"&&t.type===Pe.WEBGL?!1:ol.has(e)}var ct=class Gn{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new H,this.direction=r!==void 0?r:new H(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Gn().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new H,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new H;let s=e.x-this.origin.x,i=e.y-this.origin.y,o=e.z-this.origin.z,n=s*this.direction.x+i*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,i=e.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,i=e.center.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z,n=r*r+s*s+i*i-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=o-c,d=o+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new H,r.copyFrom(this.origin)):null;let i=-e.distanceToPoint(this.origin)/s;return i<0?null:this.at(i,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,i=1/this.direction.z,o=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),s>=0?(c=(e.min.y-o.y)*s,l=(e.max.y-o.y)*s):(c=(e.max.y-o.y)*s,l=(e.min.y-o.y)*s),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),i>=0?(d=(e.min.z-o.z)*i,h=(e.max.z-o.z)*i):(d=(e.max.z-o.z)*i,h=(e.min.z-o.z)*i),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var vt=class zn{x=0;y=0;static get shared(){return us.x=0,us.y=0,us}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new zn(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=Ur(this.x,e.x,r.x),s.y=Ur(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,i=this.y,o=e.elements;return r.x=o[0]*s+o[3]*i+o[6],r.y=o[1]*s+o[4]*i+o[7],r}rotate(e,r=this){let s=Math.cos(e),i=Math.sin(e),o=this.x,n=this.y;return r.x=o*s-n*i,r.y=o*i+n*s,r}rotateAround(e,r,s=this){let i=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*i-a*o+e.x,s.y=n*o+a*i+e.y,s}},us=new vt;function Hn(){return{point:new H,normal:new H,uv:new vt,distance:-1,triangleIndex:-1}}function bt(){return{target:null,point:new H,localPoint:new H,normal:new H,uv:new vt,distance:-1,triangleIndex:-1}}function qn(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Kn(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let i=e.bounds3D,o=t.intersectBoxT(i);if(o===-1||o>=s&&!i.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,u=t.origin.y,m=t.origin.z,p=t.direction.x,f=t.direction.y,x=t.direction.z,_=s,v=-1,y=0,b=0,C=0,w=0,B=0;for(let D=0;D<d;D++){let S=l?l[D*3]:D*3,M=l?l[D*3+1]:D*3+1,k=l?l[D*3+2]:D*3+2,q=a[S*3],R=a[S*3+1],A=a[S*3+2],F=a[M*3],G=a[M*3+1],$=a[M*3+2],oe=a[k*3],re=a[k*3+1],ht=a[k*3+2],E=F-q,_e=G-R,ue=$-A,me=oe-q,ne=re-R,be=ht-A,Ie=f*be-x*ne,fe=x*me-p*be,st=p*ne-f*me,K=E*Ie+_e*fe+ue*st;if(K>-1e-7&&K<1e-7)continue;let J=1/K,W=h-q,we=u-R,xe=m-A,Be=J*(W*Ie+we*fe+xe*st);if(Be<0||Be>1)continue;let dt=we*ue-xe*_e,It=xe*E-W*ue,Bt=W*_e-we*E,ut=J*(p*dt+f*It+x*Bt);if(ut<0||Be+ut>1)continue;let Pt=J*(me*dt+ne*It+be*Bt);Pt<1e-7||Pt>=_||(_=Pt,v=D,y=Be,b=ut,C=_e*be-ue*ne,w=ue*me-E*be,B=E*ne-_e*me)}if(v<0)return-1;let P=Math.sqrt(C*C+w*w+B*B);P>0?r.normal.set(C/P,w/P,B/P):r.normal.set(0,0,0),r.point.set(h+p*_,u+f*_,m+x*_),r.distance=_,r.triangleIndex=v;let g=e.attributes.aUV?.buffer.data;if(g instanceof Float32Array&&l){let D=l[v*3],S=l[v*3+1],M=l[v*3+2],k=1-y-b;r.uv.x=g[D*2]*k+g[S*2]*y+g[M*2]*b,r.uv.y=g[D*2+1]*k+g[S*2+1]*y+g[M*2+1]*b}else if(g instanceof Float32Array){let D=v*3,S=v*3+1,M=v*3+2,k=1-y-b;r.uv.x=g[D*2]*k+g[S*2]*y+g[M*2]*b,r.uv.y=g[D*2+1]*k+g[S*2+1]*y+g[M*2+1]*b}else r.uv.x=y,r.uv.y=b;return _}function Wn(t){if(t instanceof ie){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof de||t instanceof ee){let{min:e,max:r}=t instanceof ee?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),i=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return s+i+o}return t.boundingRadiusSq}function jn(t,e,r,s=1/0){if(e instanceof de){let i=t.intersectBoxT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}if(e instanceof ie){let i=t.intersectSphereT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}return e instanceof ee?Kn(t,e,r,s):e.raycast(t,r)}var lt={};function Le(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:lt,hit:bt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,$n)),r}var $n={hit3D:{configurable:!0,get(){let t=Le(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=Le(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=Le(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(Ls.prototype,$n);var Qn=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],Yn=200,nl=6e4,Zn=Object.create(null);for(let t of[...Qn,"mouseover","mouseout","wheel"])t.endsWith("outside")||(Zn[t]={onKey:"on"+t,captureKey:t+"capture"});function ge(t,e,r){let s=t,i=t._events[e];if(i)if("fn"in i)i.once&&s.removeListener(e,i.fn,void 0,!0),i.fn.call(i.context,r);else for(let o=0,n=i.length;o<n&&!r.propagationImmediatelyStopped;o++)i[o].once&&s.removeListener(e,i[o].fn,void 0,!0),i[o].fn.call(i[o].context,r)}var al=0,cl=1,Xn=2,ms=3;function De(t,e){return t[e]}var ps=!1;er.register({clear:()=>{ps=!1}});function fs(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Jn=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=lt;_movePick3D=null;_cursorFallback;_lastHit=bt();_raycastHit=bt();_scratchWorldRay=new ct;_scratchGlobal=new vt;_scratchLocalRay=new ct;_scratchNormalMatrix=new X;_scratchWorldPoint=new H;_scratchCenter=new H;_scratchHit=Hn();_scratchClipRay=new ct;_scratchClipPoint=new H;constructor(t){this._view=t,t.eventMode="static";for(let e of Qn)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=lt,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!ps&&sr.defaultEventMode!==void 0&&(ps=!0,sr.defaultEventMode!=="passive"&&Y(`The renderer eventMode default ('${sr.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,i=r.height,o=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*i)/i;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let i=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(e||(this._raycastHit=bt()),i):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,i=s.pop();i!==t&&(s[r]=i,i._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,i=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++al:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let u=r[h],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let p=u.worldTransform.elements;this._scratchCenter.set(p[12],p[13],p[14]);let f=Wn(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let x=this._toLocalRay(t,u._getInverseWorldTransform());if(jn(this._scratchLocalRay,m,this._scratchHit,a*x)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let _=this._scratchWorldPoint.x-s,v=this._scratchWorldPoint.y-i,y=this._scratchWorldPoint.z-o,b=Math.sqrt(_*_+v*v+y*y);if(b>=a)continue;let C=this._resolvePickTarget(u,this._scratchWorldPoint);C&&(a=b,c=C,l=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,i=e.elements,o=i[0]*s.x+i[4]*s.y+i[8]*s.z,n=i[1]*s.x+i[5]*s.y+i[9]*s.z,a=i[2]*s.x+i[6]*s.y+i[10]*s.z,c=Math.sqrt(o*o+n*n+a*a)||1,l=1/c;return r.direction.x=o*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,i=t.parent;for(;i;){if(!i._interactiveChildren||i._eventMode==="none"||r&&i._hitVolumeInput!==null&&!this._clipContains(i,e))return null;s===null&&i.isInteractive()&&(s=i),i=i.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let i=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(i!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let o=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);i instanceof de?s._clipRayHit=o.intersectBoxT(i)!==-1:i instanceof ie?s._clipRayHit=o.intersectSphereT(i)!==-1:i instanceof ee?s._clipRayHit=o.intersectBoxT(i.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof de||r instanceof ie?r.containsPoint(s):r instanceof ee?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let i=r.overPath?fs(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,i,null),i){let o=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._emitEnterLeaveWalk(e,i,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);i&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,i),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.button??0,o=s.pressPathByButton[i];o?this._releasePath(o):s.heldPressCount++,s.pressPathByButton[i]=r?this._capturePath(r):this._acquirePath(),s.clickToken=lt,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let i=s.overPath?fs(s.overPath):null;if(i!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";i&&(this._writeFields(e,i,r),this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._isInChain(i,r)||this._emitEnterLeaveWalk(e,i,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!i||!this._isInChain(r,i))&&this._emitEnterLeaveWalk(e,r,i,!0,o)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,i=!1;this._writeFields(e,r,r),r&&(i=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),i&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let i=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,s)}finally{e.detail=i}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let i=t.button??0,o=s?s.pressPathByButton[i]:null;if(!s||!o)return;let n=fs(o);s.pressPathByButton[i]=null,s.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,i,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,i=null,o="";s==="touch"?(i="touchendoutside",o="ontouchendoutside"):(s==="mouse"||s==="pen")&&(i=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=Le(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,u=n.currentTarget,m=t.path,p=t.eventPhase,f=t.propagationStopped,x=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=ms,t.target=e,n.target=e;let _=e;try{for(;_&&(r===null||!r.includes(_));)_.isInteractive()&&(t.currentTarget=_,n.currentTarget=_,a.type="pointerupoutside",De(_,"onpointerupoutside")?.call(_,t),ge(_,"pointerupoutside",t),i&&(a.type=i,De(_,o)?.call(_,t),ge(_,i,t))),_=_.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=u,t.path=m,t.eventPhase=p,t.propagationStopped=f,t.propagationImmediatelyStopped=x}return _}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),i=this._clickHistories.get(t);i||(this._sweepClickHistories(s),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,i)),i.lastClickTime=s;let o=i.byButton[e];return o||(o=i.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&s-o.timeStamp<Yn?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=s,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=Yn){let s=r.byButton;for(let i=0;i<s.length;i++){let o=s[i];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:lt},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=nl&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let i=r[s];i&&(this._releasePath(i),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=lt,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=Le(t);r!==null&&qn(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let i=Le(t),o=t,n=o.type,a=t.target,c=t.currentTarget,l=i.currentTarget,d=t.path,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:p,captureKey:f}=Zn[e],x=s==null,_=s??this._capturePath(r);t.path=_;let v=!1;try{t.eventPhase=cl;for(let y=0,b=_.length-1;y<b;y++){let C=_[y];if(C.isInteractive()&&(t.currentTarget=C,i.currentTarget=C,De(C,p)?.call(C,t),ge(C,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){v=!0;break}}if(!v&&r.isInteractive()&&(t.eventPhase=Xn,t.currentTarget=r,i.currentTarget=r,De(r,p)?.call(r,t),ge(r,f,t),ge(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(v=!0)),!v){t.eventPhase=ms;for(let y=_.length-2;y>=0;y--){let b=_[y];if(b.isInteractive()&&(t.currentTarget=b,i.currentTarget=b,De(b,p)?.call(b,t),ge(b,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){v=!0;break}}}}finally{x&&this._releasePath(_),o.type=n,t.target=a,t.currentTarget=c,i.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return v}_emitEnterLeaveWalk(t,e,r,s,i){let o=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",l=s?"mouseentercapture":"mouseleavecapture",d=s?"onmouseenter":"onmouseleave",h=Le(t),u=t,m=u.type,p=t.target,f=t.currentTarget,x=t.path,_=t.eventPhase,v=t.propagationStopped,y=t.propagationImmediatelyStopped,b=h.target,C=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Xn;let w=e;try{for(;w&&(s?w!==r:!this._isInChain(w,r));)w.isInteractive()&&(h.target=w,h.currentTarget=w,t.target=w,t.currentTarget=w,u.type=o,De(w,a)?.call(w,t),ge(w,n,t),ge(w,o,t),i&&(u.type=c,De(w,d)?.call(w,t),ge(w,l,t),ge(w,c,t))),w=w.parent}finally{h.target=b,h.currentTarget=C,u.type=m,t.target=p,t.currentTarget=f,t.path=x,t.eventPhase=_,t.propagationStopped=v,t.propagationImmediatelyStopped=y}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=Le(t),i=t.pointerType,o=null,n="";i==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(i==="mouse"||i==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=s.currentTarget,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=ms;try{for(let p=0;p<e.length;p++){let f=e[p],x=f._events;x.globalpointermove===void 0&&!f.onglobalpointermove&&(o===null||x[o]===void 0&&!De(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,s.currentTarget=f,a.type="globalpointermove",De(f,"onglobalpointermove")?.call(f,t),ge(f,"globalpointermove",t),o&&(a.type=o,De(f,n)?.call(f,t),ge(f,o,t)))}}finally{a.type=c,t.currentTarget=l,s.currentTarget=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function wt(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function gs(t,e,r){let s=t.children;for(let i=0;i<s.length;i++){let o=s[i],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&gs(o,e,r||a)}}function _s(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i._pickIndex!==-1&&e._removeInteractive(i),i._eventMode!=="none"&&i._interactiveChildren&&_s(i,e)}}function ea(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._hasPickVolume()&&e._addInteractive(i),i._interactiveChildren&&ea(i,e)))}}function ta(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._pickIndex!==-1&&e._removeInteractive(i),i._interactiveChildren&&ta(i,e)))}}var ra={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",i=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(i=wt(this),i!==0&&(o=this._isPickCandidate()||i===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(i===-1&&(i=wt(this)),i!==0&&(d?_s(this,r):l?gs(this,r,c||i===2):i!==2&&(c?ea(this,r):ta(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=wt(this);if(r===0)return;let s=this._view3d.events;t?gs(this,s,this.isInteractive()||r===2):_s(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=mr(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&wt(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new X,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var sa={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function xs(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var Nt=class Rr extends ee{static defaultOptions={...ee.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return Rr._spriteQuad??=(()=>{let e=new Rr({flipV:!0});return e.destroy=tr,e})()}constructor(e={}){let r={...Rr.defaultOptions,...e},{width:s,height:i,flipV:o}=r,n=xs(r.widthSegments,1),a=xs(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),p=s*.5,f=i*.5,x=1/n,_=1/a,v=0,y=0,b=0;for(let B=0;B<=a;++B){let P=B*_;for(let g=0;g<=n;++g){let D=g*x;d[v++]=D*s-p,d[v++]=P*i-f,d[v++]=0,h[y++]=0,h[y++]=0,h[y++]=1,u[b++]=D,u[b++]=o?1-P:P}}let C=n+1,w=0;for(let B=0;B<a;++B){let P=(B+0)*C,g=(B+1)*C;for(let D=0;D<n;++D){let S=P+D,M=g+D;m[w++]=S,m[w++]=S+1,m[w++]=M,m[w++]=M,m[w++]=S+1,m[w++]=M+1}}super({...r,positions:d,normals:h,uvs:u,indices:m})}};var ia={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
fn linearDepth(d: f32) -> f32 {
  let n = fxh.uFxClip.x;
  let f = fxh.uFxClip.y;
  let z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
fn texel() -> vec2<f32> {
  return fxh.uFxTexel.xy;
}
fn viewTexel() -> vec2<f32> {
  return fxh.uFxTexel.xy * fxh.uFxTexel.w;
}
fn fxInputUv(uv: vec2<f32>, clampRect: vec4<f32>) -> vec2<f32> {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`},gl:{header:`
float linearDepth(float d) {
  float n = uFxClip.x;
  float f = uFxClip.y;
  float z = d * 2.0 - 1.0;
  return 2.0 * n * f / (f + n - z * (f - n));
}
vec2 texel() {
  return uFxTexel.xy;
}
vec2 viewTexel() {
  return uFxTexel.xy * uFxTexel.w;
}
vec2 fxInputUv(vec2 uv, vec4 clampRect) {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`}},oa={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
fn sampleColor(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), 0.0);
}
fn sampleColorLod(uv: vec2<f32>, lod: f32) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), lod);
}
fn inputTexel() -> vec2<f32> {
  return 1.0 / (vec2<f32>(textureDimensions(uTexture, 0)) * (fxh.uFxInputClamp.xy + fxh.uFxInputClamp.zw));
}
`},gl:{header:`
vec4 sampleColor(vec2 uv) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), 0.0);
}
vec4 sampleColorLod(vec2 uv, float lod) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), lod);
}
vec2 inputTexel() {
  return 1.0 / (vec2(textureSize(uTexture, 0)) * (uFxInputClamp.xy + uFxInputClamp.zw));
}
`}},na={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},aa={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
fn fxDepthContent() -> vec2<f32> {
  return round(camera.uViewportUVScale * vec2<f32>(textureDimensions(uFxDepthTexture, 0)));
}
fn depthTexel() -> vec2<f32> {
  return 1.0 / fxDepthContent();
}
fn sampleDepth(uv: vec2<f32>) -> f32 {
  let content = fxDepthContent();
  let coord = min(vec2<i32>(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)) * content), vec2<i32>(content) - 1);
  return textureLoad(uFxDepthTexture, coord, 0);
}
fn viewPos(uv: vec2<f32>) -> vec3<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let ndc = uv * 2.0 - 1.0;
  return vec3<f32>(ndc.x * lz / fxh.uFxClip.z, ndc.y * lz / fxh.uFxClip.w, -lz);
}
`}},ca={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
vec2 fxDepthContent() {
  return round(uViewportUVScale * vec2(textureSize(uFxDepthTexture, 0)));
}
vec2 depthTexel() {
  return 1.0 / fxDepthContent();
}
float sampleDepth(vec2 uv) {
  vec2 content = fxDepthContent();
  ivec2 coord = min(ivec2(clamp(uv, 0.0, 1.0) * content), ivec2(content) - 1);
  return texelFetch(uFxDepthTexture, coord, 0).r;
}
vec3 viewPos(vec2 uv) {
  float lz = linearDepth(sampleDepth(uv));
  vec2 ndc = uv * 2.0 - 1.0;
  return vec3(ndc.x * lz / uFxClip.z, ndc.y * lz / uFxClip.w, -lz);
}
`}},la={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  let uv = input.aPosition * 0.5 + 0.5;
  output.vUv = vec2<f32>(uv.x, mix(uv.y, 1.0 - uv.y, fxh.uFxTexel.z));
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = effect(input.vUv);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  vec2 uv = aPosition * 0.5 + 0.5;
  vUv = vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFxTexel.z));
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = effect(vUv);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}};var ua={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},ha=new WeakMap,ll=0;function hl(t,e){let r=ha.get(t);if(r)return r;let s=Object.create(null);if(e)for(let i in e.uniformStructures)s[i]=e.uniformStructures[i].type;return r={name:`effectFragment:${ll++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},ha.set(t,r),r}function dl(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=Z.WHITE.source,r.uTextureSampler=new Gr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=Z.WHITE.source,r.uTexture2Sampler=new Gr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=lr);let s=new pt(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var da=[0,0,1,1],Oe=class extends pe{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:N.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new or;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=dl(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new Ge({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(da),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(da),type:"vec4<f32>"}}),this._fxhBindGroup=new pt({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=nt(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(hi(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=nt(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/t.activeViewport.width,i[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();i[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),i[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[ia];this._reads.color&&t.push(oa),this._reads.color2&&t.push(na),this._reads.depth&&t.push(this._isWebGL?ca:aa),t.push(hl(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,la)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var ma=class extends Oe{constructor(t){super({renderer:t.renderer,label:"output",fragment:ua,reads:{color:t.source},writes:t.writes??null,extraBits:Bi(t.toneMapping)})}};var fa=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var pa=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Ut=class extends fa{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=pa.test(r.gpu)||pa.test(r.gl);t.addPass(new Oe({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};var Gt=class extends j{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:i,...o}=Q(t);super({label:"BatchedMesh3D",...o}),this.batch=new Pr({size:e,renderData:this,instanceData:i}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,i,o){this.batch.setInstanceDataAt(t,e,r,s,i,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Ke(t,"geometry"),r=Ke(t,"material");if(e||r){let s=new Set,i=new Set;for(let o of this.batch.items)e&&o.geometry&&!s.has(o.geometry)&&(s.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!i.has(o.material)&&(i.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var Ar=class Ze extends j{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new X;view=new X;viewProjection=new X;frustum=new vi;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new ft(0,0,1,1);jitter=new Zt;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:i,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={...Ze.defaultOptions,...Q(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=s,this.zoom=i,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=Ze.defaultOptions.fov,r=Ze.defaultOptions.near,s=Ze.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=Ze.defaultOptions.orthographicSize,r=Ze.defaultOptions.near,s=Ze.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*Qt/2)/this.zoom}};var Ve=class extends j{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:i,...o}=t;super(o),this._color=new ve(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(bi(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var Je=class ga extends Ve{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...ga.defaultOptions,...Q(e)})}};var _a=class xa extends Ve{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...i}={...xa.defaultOptions,...Q(e)};super({label:"PointLight",...i}),this.range=r,this.radius=s,this.castShadow&&Y("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var ya=class va extends Ve{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:i,penumbra:o,...n}={...va.defaultOptions,...Q(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=i,this.penumbra=o}};var ys=new X,ba=0,wa=class Ta{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++ba;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...Ta.defaultOptions,...Q(e)};let{parent:r,joints:s,inverseBindMatrices:i,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(ys.fromArray(n).getInverse(ys,!0),this._bindShapeInverse=new Float32Array(ys.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,i,o,n,a,c,l=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=s,this.localPosition[u+2]=i;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let p=e*3;this.localScale[p+0]=l,this.localScale[p+1]=d,this.localScale[p+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?X.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&X.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];X.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++ba,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:i}=e[r];i._localTransformDirty&&(i.updateLocalTransform(),i._localTransformDirty=!1);let o=i.localTransform.elements,n=i.quaternion,a=i.scale,c=s*3,l=s*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[c]!==o[12]||d[c+1]!==o[13]||d[c+2]!==o[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=o[12],d[c+1]=o[13],d[c+2]=o[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,i=e*4,o=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],l=this.localPosition[s+2],d=this.localRotation[i+0],h=this.localRotation[i+1],u=this.localRotation[i+2],m=this.localRotation[i+3],p=this.localScale[o+0],f=this.localScale[o+1],x=this.localScale[o+2],_=d+d,v=h+h,y=u+u,b=d*_,C=d*v,w=d*y,B=h*v,P=h*y,g=u*y,D=m*_,S=m*v,M=m*y;r[n+0]=(1-(B+g))*p,r[n+1]=(C+M)*p,r[n+2]=(w-S)*p,r[n+3]=0,r[n+4]=(C-M)*f,r[n+5]=(1-(b+g))*f,r[n+6]=(P+D)*f,r[n+7]=0,r[n+8]=(w+S)*x,r[n+9]=(P-D)*x,r[n+10]=(1-(b+B))*x,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var ul=new X,Ca=new H,Da=new qe,Sa=new H;function Ba(t,e){if(t instanceof ae)e.add(t.material);else if(t instanceof Gt){let s=t.batch.items;for(let i=0;i<s.length;i++)s[i].material&&e.add(s[i].material)}let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i instanceof bs||Ba(i,e)}}function Ia(t,e){if(typeof e=="function"){let s=new Map;return t.map(i=>{let o=s.get(i);return o||s.set(i,o=e(i)),o})}if(Array.isArray(e))return t.map((s,i)=>e[i]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var bs=class vs extends j{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof vr&&(e={source:e});let{source:r,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:u,materials:m,...p}={...vs.defaultOptions,...Q(e)};super({label:"Model3D",...p}),this.source=r,m&&(this._materials=Ia(r.materials,m));let f=r._descriptor,x=this.skeletons,_={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:o},{nodeMap:v,detachedSkinnedNodes:y}=_;if(f.skins&&f.skins.forEach(b=>{let C=new wa({parent:b.skeletonParent,joints:b.skeletonJoints,inverseBindMatrices:b.inverseBindMatrices,labels:b.skeletonLabels,bindShapeMatrix:b.bindShapeMatrix});if(x.push(C),!!b.skeletonNodes)for(let w=0;w<b.skeletonNodes.length;w++){let B=b.skeletonNodes[w],P=f.nodes?.[B];if(P){let g=P.position,D=P.rotation,S=P.scale;C.setLocalTRS(w,g?.[0]??0,g?.[1]??0,g?.[2]??0,D?.[0]??0,D?.[1]??0,D?.[2]??0,D?.[3]??1,S?.[0]??1,S?.[1]??1,S?.[2]??1)}v[B]={skeleton:C,boneIndex:w}}}),f.scenes&&f.scenes.length>0){let b=f.scenes[f.defaultScene??0];s&&(b=r.scene[s]||b),b.children&&b.children.forEach(C=>{let w=this._createNode(C,_);w.length&&this.addChild(...w)})}else if(f.nodes&&f.nodes.length>0){let b=this._createNode(0,_);b.length&&this.addChild(...b)}for(let[b,C]of y){let w=v[C];(w instanceof j?w:this).addChild(v[b])}if(f.skins)for(let b=0;b<f.skins.length;b++){let C=x[b],w=f.skins[b].skeletonNodes;if(w)for(let B=0;B<w.length;B++){let P=w[B];if(y.has(P))continue;let g=v[P];g instanceof j&&C.bindContainerBone(B,g)}}Object.keys(r.animations).length&&(this.player=new Ki({target:this,animations:r.animations,nodeMap:v,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new j;let i=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let u=i[h],m=new ae({geometry:d,material:this.materials[u],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(s.length===1)return c(s[0],0);let l=new j;return s.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new j;let{type:s,color:i,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return s===0?new Je({color:i,intensity:o}):s===1?new _a({color:i,intensity:o,range:n}):s===2?new ya({color:i,intensity:o,range:n,coneAngle:a,penumbra:c}):new j}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new j;let{mode:s,fov:i,near:o,far:n,orthographicSize:a}=r,c=new Ar({mode:s===1?"orthographic":"perspective",fov:i,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,i=s.nodes?.[e];if(!i)return[];let o=i.children?.flatMap(l=>this._createNode(l,r))??[];if(i.isJoint)return o;let n;i.geometry!==void 0?n=this._createMesh(i,r):i.light!==void 0?n=this._createLight(i):i.camera!==void 0?n=this._createCamera(i):n=new j;let a=i.skin!==void 0?s.skins?.[i.skin]:void 0,c=a!==void 0&&i.geometry!==void 0;return c?a.bindShapeMatrix&&(ul.fromArray(a.bindShapeMatrix).decompose(Ca,Da,Sa),n.position.copyFrom(Ca),n.quaternion.copyFrom(Da),n.scale.copyFrom(Sa)):(i.position&&n.position.fromArray(i.position),i.scale&&n.scale.fromArray(i.scale),i.rotation&&n.quaternion.fromArray(i.rotation)),i.label&&(n.label=i.label),i.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&Ia(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:i}of this._builtMeshes){let o=s.parent;for(;o&&o!==this;)o=o.parent;o&&(s.material=r[i])}}static from(e,r){return new vs({...r,source:e})}unload(){super.unload();let e=new Set;Ba(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function Pa(t,e){let r=e.passes?.filter(g=>g.enabled)??[],s=r.filter(g=>g.stage==="beforeOpaque"),i=r.filter(g=>g.stage==="afterOpaque"),o=r.filter(g=>g.stage==="afterTransparent"),n=r.filter(g=>g.stage==="beforeToneMapping"),a=r.filter(g=>g.stage==="afterToneMapping");ml(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=Xs(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||h.length>0,p=d||m&&u===0?["outputPass"]:[],f=[...n,...p,...a],x=f[0],_=x instanceof Ut&&x.inputMips,v=t.view.antialias&&h.every(g=>Un(t,g.format)),y=new _n({globalTextureBindings:e.globalTextureBindings,defaultColor:g=>g.defaultTarget.colorTexture,defaultDepth:g=>g.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:v,autoGenerateMipmaps:_,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:v,label:"sceneDepth"}:void 0,sceneOutputs:h}),b=y.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),C=y.createDepth({label:"opaqueDepthCopy"}),w={renderer:t,opaqueColor:b,opaqueDepth:C},B=fl(y,t);for(let g of s)g.build(y,w);y.addPass(new Pn({renderer:t,attachedOutputs:h})),y.addPass(new Dn({renderer:t,attachedOutputs:h})),y.addPass(new kn({renderer:t,attachedOutputs:h}));for(let g of i)g.build(y,w);y.addPass(new In({renderer:t,opaqueDepthHandle:C})),y.addPass(new Bn({renderer:t,opaqueColorHandle:b})),y.addPass(new Mn({renderer:t,opaqueColorHandle:b,attachedOutputs:h})),y.addPass(new Sn({renderer:t,opaqueColorHandle:b,opaqueDepthHandle:C})),y.addPass(new Rn({renderer:t,attachedOutputs:h}));for(let g of o)g.build(y,w);let P=y.sceneColor;for(let g=0;g<f.length;g++){let D=f[g],S=f[g+1],M=S===void 0?null:y.createColor({autoGenerateMipmaps:S!=="outputPass"&&S.inputMips,format:d&&g>=n.length?"rgba8unorm":void 0,label:"effectChain"});D==="outputPass"?y.addPass(new ma({renderer:t,source:P,toneMapping:d,writes:M})):D.build(y,{...w,input:P,output:M}),M&&(P=M)}return y.compile(),{graph:y,handles:{opaqueColor:b,opaqueDepth:C,shadowMap:B}}}function ml(t,e,r){for(let s of[...e,...r])if(!(s instanceof Ut))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&ui(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function fl(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var pl=new de,gl=new ie;function ws(t,e,r){let{center:s,radius:i}=gl.setFromBox(e.getLocalBounds(pl)),o=i>0?i:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=o/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(s.x,s.y,s.z+l)}var ka=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var _l={linear:On,exponential:Ln,exp2:En},xl=-1,Ma=new Jt,Tt=new Zt,Ct=new X,Ne=new X,Se=new H,yl=new ct,zt=class Ts extends Es{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new Ms({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=dr.none;_fog=null;_fogBit=null;_environment=null;_envBit=ds;_meshSlots=new ka;meshes=new _t("_allMeshIndex");_skinnedMeshes=new _t("_skinnedMeshIndex");_morphedMeshes=new _t("_morphedMeshIndex");_sceneBatch=new Pr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new un;_shadowDataList=new Nn;_hasShadows=!1;_bonePit=new an;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:i,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:u,fog:m,cull:p,composite:f,resolution:x,graph:_,passes:v,parent:y,autoResize:b,...C}={...Ts.defaultOptions,...Q(e)};this.events=new Jn(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=f??!1,this.resolution=x??"inherit",this._buildGraph=_,v&&(this._passes=v.slice()),m&&(this.fog=m),this.anchor=n,this._width=i,this._height=o,this.autoResize=b,this.root=r??new j,this._attach(this.root),this._sceneBatch.cull=p??"gpu",this.camera=s??new Ar,Object.assign(this,C),y?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new bs({source:e,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??h.cameras[0],m=new Ts({...d,root:h,camera:u});return u||(m.autoResize?m._frameOnResize=!0:ws(m.camera,h,m.width/m.height)),l!==!1&&!m.lights.length&&m.camera.addChild(new Je),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,ws(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let i=this._camera;if(i.getGlobalTransform(Ne,s),Ne.getInverse(Ne),Se.copyFrom(e).applyAffineMatrix4(Ne),i.mode==="perspective"&&Se.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=i.viewport,h=l*o,u=d*n;return!(h>0)||!(u>0)?(Me("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(i.computeProjection(h/u,Ct),Se.applyMatrix4(Ct),Tt.x=(a-this._anchor.x)*o+(Se.x*.5+.5)*h,Tt.y=(c-this._anchor.y)*n+(.5-Se.y*.5)*u,this.getGlobalTransform(Ma,s).apply(Tt,r))}screenToRay(e,r=new ct,s=!1){let i=this._camera,o=this._width,n=this._height,{x:a,y:c,width:l,height:d}=i.viewport,h=l*o,u=d*n;if(!(h>0)||!(u>0))return Me("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(Ma,s).applyInverse(e,Tt);let m=(Tt.x-(a-this._anchor.x)*o)/h*2-1,p=1-(Tt.y-(c-this._anchor.y)*n)/u*2;return i.computeProjection(h/u,Ct),Ct.getInverse(Ct),Se.set(m,p,xl).applyMatrix4(Ct),i.getGlobalTransform(Ne,s),i.mode==="perspective"?(Ne.extractPosition(r.origin),Se.applyAffineMatrix4(Ne),r.direction.copyFrom(Se).subtract(r.origin).normalize()):(Se.z=0,Se.applyAffineMatrix4(Ne,r.origin),r.direction.set(0,0,-1).transformDirection(Ne)),r}screenToWorld(e,r,s,i=!1){let o=this.screenToRay(e,yl,i);return typeof r=="number"?o.at(r,s):o.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=dr[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?_l[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?ds:e instanceof ke?An:Fn;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof ke||typeof e=="object"&&"skyColor"in e?e:ve.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let i=e[s];if(!(!i._worldVisible||i.type==="ambient")){if(r>=32)return;if(r++,!!i.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],i=s.items;for(let o=0;o<i.length;o++)i[o]._batchDirty=!0;if(s._dirtyIndices){for(let o=0;o<i.length;o++)s._dirtyIndices[o]=o;s._dirtyCount=i.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:i,y:o}=this._anchor;e.minX=-i*r,e.maxX=e.minX+r,e.minY=-o*s,e.maxY=e.minY+s}_attach(e,r=wt(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,i=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],i);e instanceof Gt?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof ae?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Ve&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof Gt){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof ae){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Ve){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let i=this.resolution==="inherit"?s:this.resolution,o=this._composite||i!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):Pa(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:dr[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===N.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===N.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:i}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof ae&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Ke(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let i=0;i<s.length;i++){let o=s[i]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function Ra(){Rt.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),Rt.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
        gl.uniformMatrix3fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];
    `}),Rt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.z)
        {
            cv[0] = v.x;
            cv[1] = v.y;
            cv[2] = v.z;
            gl.uniform3f(ud[name].location, v.x, v.y, v.z);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.x;
        data[offset + 1] = v.y;
        data[offset + 2] = v.z;
    `}),Rt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.r || cv[1] !== v.g || cv[2] !== v.b)
        {
            cv[0] = v.r;
            cv[1] = v.g;
            cv[2] = v.b;
            gl.uniform3f(ud[name].location, v.r, v.g, v.b);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.r;
        data[offset + 1] = v.g;
        data[offset + 2] = v.b;
    `})}it.add(Vo,Oo,Xi,Ho);it.mixin(j,ra);it.mixin(zt,sa);var vl=[{extension:{type:ye.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-RVAKJCNS.js")},{extension:{type:ye.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-CMD4X5DI.js")}];Ra();it.add(...vl);var bl={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let t = inputTexel();
  let c = 0.25 * (sampleColor(uv + vec2<f32>(-t.x, -t.y)) + sampleColor(uv + vec2<f32>(t.x, -t.y))
    + sampleColor(uv + vec2<f32>(-t.x, t.y)) + sampleColor(uv + vec2<f32>(t.x, t.y)));
  let threshold = fx.uBloom.x;
  let knee = fx.uBloom.y;
  let brightness = max(c.r, max(c.g, c.b));
  var soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 0.00001);
  let contribution = max(soft, brightness - threshold) / max(brightness, 0.00001);
  return vec4<f32>(c.rgb * contribution, 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 t = inputTexel();
  vec4 c = 0.25 * (sampleColor(uv + vec2(-t.x, -t.y)) + sampleColor(uv + vec2(t.x, -t.y))
    + sampleColor(uv + vec2(-t.x, t.y)) + sampleColor(uv + vec2(t.x, t.y)));
  float threshold = uBloom.x;
  float knee = uBloom.y;
  float brightness = max(c.r, max(c.g, c.b));
  float soft = clamp(brightness - threshold + knee, 0.0, 2.0 * knee);
  soft = soft * soft / (4.0 * knee + 0.00001);
  float contribution = max(soft, brightness - threshold) / max(brightness, 0.00001);
  return vec4(c.rgb * contribution, 1.0);
}
`},wl={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let t = inputTexel();
  let a = sampleColor(uv + vec2<f32>(-2.0, 2.0) * t).rgb;
  let b = sampleColor(uv + vec2<f32>(0.0, 2.0) * t).rgb;
  let c = sampleColor(uv + vec2<f32>(2.0, 2.0) * t).rgb;
  let d = sampleColor(uv + vec2<f32>(-2.0, 0.0) * t).rgb;
  let e = sampleColor(uv).rgb;
  let f = sampleColor(uv + vec2<f32>(2.0, 0.0) * t).rgb;
  let g = sampleColor(uv + vec2<f32>(-2.0, -2.0) * t).rgb;
  let h = sampleColor(uv + vec2<f32>(0.0, -2.0) * t).rgb;
  let i = sampleColor(uv + vec2<f32>(2.0, -2.0) * t).rgb;
  let j = sampleColor(uv + vec2<f32>(-1.0, 1.0) * t).rgb;
  let k = sampleColor(uv + vec2<f32>(1.0, 1.0) * t).rgb;
  let l = sampleColor(uv + vec2<f32>(-1.0, -1.0) * t).rgb;
  let m = sampleColor(uv + vec2<f32>(1.0, -1.0) * t).rgb;
  let color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  return vec4<f32>(color, 1.0);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 t = inputTexel();
  vec3 a = sampleColor(uv + vec2(-2.0, 2.0) * t).rgb;
  vec3 b = sampleColor(uv + vec2(0.0, 2.0) * t).rgb;
  vec3 c = sampleColor(uv + vec2(2.0, 2.0) * t).rgb;
  vec3 d = sampleColor(uv + vec2(-2.0, 0.0) * t).rgb;
  vec3 e = sampleColor(uv).rgb;
  vec3 f = sampleColor(uv + vec2(2.0, 0.0) * t).rgb;
  vec3 g = sampleColor(uv + vec2(-2.0, -2.0) * t).rgb;
  vec3 h = sampleColor(uv + vec2(0.0, -2.0) * t).rgb;
  vec3 i = sampleColor(uv + vec2(2.0, -2.0) * t).rgb;
  vec3 j = sampleColor(uv + vec2(-1.0, 1.0) * t).rgb;
  vec3 k = sampleColor(uv + vec2(1.0, 1.0) * t).rgb;
  vec3 l = sampleColor(uv + vec2(-1.0, -1.0) * t).rgb;
  vec3 m = sampleColor(uv + vec2(1.0, -1.0) * t).rgb;
  vec3 color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
  return vec4(color, 1.0);
}
`},Tl={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let o = 0.5 * inputTexel();
  let tent = 0.25 * (sampleColor(uv + vec2<f32>(-o.x, -o.y)) + sampleColor(uv + vec2<f32>(o.x, -o.y))
    + sampleColor(uv + vec2<f32>(-o.x, o.y)) + sampleColor(uv + vec2<f32>(o.x, o.y)));
  let radius = fx.uBloomUp.x;
  return vec4<f32>(tent.rgb * radius, radius);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec2 o = 0.5 * inputTexel();
  vec4 tent = 0.25 * (sampleColor(uv + vec2(-o.x, -o.y)) + sampleColor(uv + vec2(o.x, -o.y))
    + sampleColor(uv + vec2(-o.x, o.y)) + sampleColor(uv + vec2(o.x, o.y)));
  float radius = uBloomUp.x;
  return vec4(tent.rgb * radius, radius);
}
`},Cl={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},Cs=class Aa extends Ut{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new Ge({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new Ge({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new Ge({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:s,radius:i,levels:o,resolution:n,...a}={...Aa.defaultOptions,...Q(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=s,this.radius=i}build(e,r){let s=e.sceneIsLinear?mi(r.renderer):void 0,i=[];for(let o=0;o<this.levels;o++)i.push(e.createColor({resolution:this.resolution/2**o,format:s,label:`bloomLevel${o}`}));e.addPass(new Oe({renderer:r.renderer,label:"bloom:bright",fragment:bl,uniforms:this._brightUniforms,reads:{color:r.input},writes:i[0]}));for(let o=1;o<this.levels;o++)e.addPass(new Oe({renderer:r.renderer,label:`bloom:down${o}`,fragment:wl,reads:{color:i[o-1]},writes:i[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new Oe({renderer:r.renderer,label:`bloom:up${o}`,fragment:Tl,uniforms:this._upUniforms,reads:{color:i[o+1]},writes:i[o],blendMode:"normal"}));e.addPass(new Oe({renderer:r.renderer,label:"bloom:combine",fragment:Cl,uniforms:this._combineUniforms,reads:{color:r.input,color2:i[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};function Dl(t=64){let e=document.createElement("canvas");e.width=e.height=t;let r=e.getContext("2d"),s=t/2,i=r.createRadialGradient(s,s,0,s,s,s);return i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,.55)"),i.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=i,r.fillRect(0,0,t,t),Z.from(e)}var Fa={dust:{tint:[10129280,8221800,11773846],alpha:.42,size:[16,46],life:[1.4,2.6],speed:[.12,.45],up:[.08,.3],drag:1.6,rise:.05,blend:"normal"},spark:{tint:[16769712,16761466,16774104],alpha:.95,size:[3,9],life:[.45,1],speed:[.4,1.3],up:[-.2,.5],drag:2.4,rise:-.3,blend:"add"}},Fr=class{constructor(e,r=1,s=160){this.layer=new As,e.addChild(this.layer),this.tex=Dl(),this.list=[],this.max=s,this.seed=1234567}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}burst(e,r,s,i=.5){let o=Fa[e],n=()=>this.rnd(),a=([c,l])=>c+(l-c)*n();for(let c=0;c<s&&this.list.length<this.max;c++){let l=new Os(this.tex);l.anchor.set(.5),l.tint=o.tint[Math.floor(n()*o.tint.length)],l.blendMode=o.blend,this.layer.addChild(l);let d=n()*Math.PI*2,h=a(o.speed)*(.6+i*.6);this.list.push({s:l,K:o,p:[r[0]+(n()-.5)*.12,r[1]+(n()-.2)*.05,r[2]+(n()-.5)*.1],v:[Math.cos(d)*h,a(o.up)*(.5+i),Math.sin(d)*h*.5],t:0,life:a(o.life),size:a(o.size)*(.7+i*.4)})}}update(e,r){this.list=this.list.filter(s=>{if(s.t+=e,s.t>s.life)return s.s.destroy(),!1;let i=Math.exp(-s.K.drag*e);s.v[0]*=i,s.v[2]*=i,s.v[1]=s.v[1]*i+s.K.rise*e;for(let l=0;l<3;l++)s.p[l]+=s.v[l]*e;let[o,n]=r(s.p),a=s.t/s.life;s.s.position.set(o,n);let c=s.K===Fa.dust?1+a*1.4:1-a*.5;return s.s.width=s.s.height=s.size*c,s.s.alpha=s.K.alpha*Math.min(1,s.t/.12)*(1-a)*(1-a*.3),!0})}};var Sl=`{
  vec3 R = reflect(-viewDir, normal);
  vec2 fuv = vUV;
  float m = dot(sampleFoilMask(fuv).rgb, material.foilMix.rgb);
  float phase = dot(fuv, vec2(.9, .55 * material.foilMix.w)) * 1.6 + R.x * 2.2 + R.y * 1.4;
  float wide = pow(max(0., 1. - abs(fract(phase) - .5) * 2.), 1.6);
  vec2 q = fuv * vec2(1., material.foilMix.w);
  float l1 = .5 + .5 * sin(dot(q, vec2(.7071, -.7071)) * 260.);
  float l2 = .5 + .5 * sin(dot(q, vec2(.7071, .7071)) * 260.);
  float pat = pow(max(l1, l2), 3.);
  vec3 rb = clamp(abs(fract(phase * 2.3 + fuv.y * 1.5 + vec3(0., .333, .667)) * 6. - 3.) - 1., 0., 1.);
  finalColor = mix(finalColor, finalColor * (.5 + rb * .8) + rb * .18, pat * (.3 + .7 * wide) * .85 * material.foil * m);
}`,Il=`{
  let R = reflect(-viewDir, normal);
  let fuv = input.vUV;
  let m = dot(sampleFoilMask(fuv).rgb, material.foilMix.rgb);
  let phase = dot(fuv, vec2<f32>(.9, .55 * material.foilMix.w)) * 1.6 + R.x * 2.2 + R.y * 1.4;
  let wide = pow(max(0., 1. - abs(fract(phase) - .5) * 2.), 1.6);
  let q = fuv * vec2<f32>(1., material.foilMix.w);
  let l1 = .5 + .5 * sin(dot(q, vec2<f32>(.7071, -.7071)) * 260.);
  let l2 = .5 + .5 * sin(dot(q, vec2<f32>(.7071, .7071)) * 260.);
  let pat = pow(max(l1, l2), 3.);
  let rb = clamp(abs(fract(vec3<f32>(phase * 2.3 + fuv.y * 1.5) + vec3<f32>(0., .333, .667)) * 6. - 3.) - 1., vec3<f32>(0.), vec3<f32>(1.));
  finalColor = mix(finalColor, finalColor * (.5 + rb * .8) + rb * .18, pat * (.3 + .7 * wide) * .85 * material.foil * m);
}`,Ht={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Sl}},gpu:{fragment:{lobePostLighting:Il}}},qt={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
    vec3 P = vec3(dot(material.clipR0.xyz, vPosition), dot(material.clipR1.xyz, vPosition), dot(material.clipR2.xyz, vPosition));
    vec3 C = material.clipCam.xyz;
    if (P.z < -.002) {
      vec2 X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
      if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) discard;
    }
  }`}},gpu:{fragment:{material:`{
    let P = vec3<f32>(dot(material.clipR0.xyz, input.vPosition), dot(material.clipR1.xyz, input.vPosition), dot(material.clipR2.xyz, input.vPosition));
    let C = material.clipCam.xyz;
    if (P.z < -.002) {
      let X = C.xy + (P.xy - C.xy) * (C.z / (C.z - P.z));
      if (X.x < material.clipWin.x || X.x > material.clipWin.z || X.y > material.clipWin.y || X.y < material.clipWin.w) { discard; }
    }
  }`}}};var Oa=[],Dt=[],Ss={};function Va(t){Oa=t.bones,Dt=t.planes,Ss=Object.fromEntries(Dt.map(e=>[e.id,e]))}function Is(t,e,r,s,i){if(t.parent){let u=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),m=u*u*(3-2*u);return Is(Ss[t.parent],e,r,s,i)+t.eps+t.lift*m}let o=Bl(t,e,r)+t.relief*(s-(i.mean[t.id]??.5));if(!t.join)return o;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=Ss[l],h=d.z+n.off+d.relief*(s-(i.mean[l]??.5));return h+(o-h)*c}var Or=2,tt=7.3,Er=t=>(tt-t)/tt;function Bl(t,e,r){if(!t.root)return t.z;let s=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,i=Math.min(1,s),o=i*i*(3-2*i);return t.rootZ+(t.z-t.rootZ)*o}var et=13,Ea=95,La=-.05;function Na(t){let[e,r]=t.card,[s,i,o,n]=t.art_rect,a=Or/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:o,ah:n,ox:l,oy:d,full:!!t.space,x:h=>(s+h-e/2)*a,y:h=>(r/2-i-h)*a,artRect:[(s-e/2)*a,(r/2-i)*a,o*a,n*a]}}function Pl(t,e,r,s){let i=Math.cos(t),o=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),l=Math.sin(r);return s[0]=c*n,s[1]=c*a*o-l*i,s[2]=c*a*i+l*o,s[3]=l*n,s[4]=l*a*o+c*i,s[5]=l*a*i-c*o,s[6]=-a,s[7]=n*o,s[8]=n*i,s}function kl(t,e,r){let s=t.r,i=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=s[n*3]*i[a]+s[n*3+1]*i[3+a]+s[n*3+2]*i[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var Ds=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),Lr=class{constructor(e,r={mean:{}},s=()=>!0){this.bones=Oa.map(([i,o,n,a])=>{let c=Dt.find(p=>s(p.id)&&p.bones.includes(i))||Dt.find(p=>p.bones.includes(i)),[l,d]=n,[h,u]=a,m=c?Is(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:i,parent:o,headPx:[l,d],tailPx:[h,u],pivot:[e.x(l)*Er(m),e.y(d)*Er(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:Ds(),local:Ds()}}),this.byId=Object.fromEntries(this.bones.map(i=>[i.id,i]));for(let i of this.bones)i.p=i.parent?this.byId[i.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=Ds();for(let r of this.bones){let s=r.local,[i,o,n]=r.pivot;if(Pl(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=i+r.tx-(s.r[0]*i+s.r[1]*o+s.r[2]*n),s.t[1]=o+r.ty-(s.r[3]*i+s.r[4]*o+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*i+s.r[7]*o+s.r[8]*n),r.p?(kl(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function Ml(t,e,r,s){let i=s[0]-r[0],o=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*i+(e-r[1])*o)/(i*i+o*o||1)));return Math.hypot(t-r[0]-n*i,e-r[1]-n*o)}function Ua(t,e,r,s,i,o,n){let[a,c,l,d]=e,h=l-a,u=d-c,m=Math.ceil(h/et),p=Math.ceil(u/et),f=new Uint8Array(m*p);for(let R=0;R<p;R++)for(let A=0;A<m;A++){let F=0;for(let G=R*et;G<Math.min(u,(R+1)*et)&&!F;G+=2)for(let $=A*et;$<Math.min(h,(A+1)*et);$+=2)if(r[G*h+$]>40){F=1;break}f[R*m+A]=F}let x=new Uint8Array(m*p);for(let R=0;R<p;R++)for(let A=0;A<m;A++){let F=0;for(let G=-1;G<=1;G++)for(let $=-1;$<=1;$++){let oe=A+$,re=R+G;oe>=0&&re>=0&&oe<m&&re<p&&f[re*m+oe]&&(F=1)}x[R*m+A]=F}let _=new Int32Array((m+1)*(p+1)).fill(-1),v=0;for(let R=0;R<p;R++)for(let A=0;A<m;A++)if(x[R*m+A])for(let[F,G]of[[A,R],[A+1,R],[A,R+1],[A+1,R+1]])_[G*(m+1)+F]<0&&(_[G*(m+1)+F]=v++);let y=new Float32Array(v*3),b=new Float32Array(v*3),C=new Float32Array(v*2),w=new Float32Array(v),B=n.field,P=B?B.bones.map(R=>o.byId[R]):t.bones.map(R=>o.byId[R]),g=Math.min(B?4:3,P.length),D=new Uint8Array(v*g),S=new Float32Array(v*g),M=(R,A)=>s[Math.min(u-1,Math.max(0,Math.round(A)))*h+Math.min(h-1,Math.max(0,Math.round(R)))]/255,k=(R,A)=>Is(t,a+R-i.ox,c+A-i.oy,M(R,A),n);for(let R=0;R<=p;R++)for(let A=0;A<=m;A++){let F=_[R*(m+1)+A];if(F<0)continue;let G=Math.min(h,A*et),$=Math.min(u,R*et),oe=a+G-i.ox,re=c+$-i.oy,ht=i.full?Ea:Math.min(oe,re,i.aw-oe,i.ah-re),E=Math.max(0,Math.min(1,ht/Ea)),_e=E*E*(3-2*E),ue=k(G,$);ue=Math.min(ue,La+(ue-La)*_e),y[F*3]=i.x(oe)*Er(ue),y[F*3+1]=i.y(re)*Er(ue),y[F*3+2]=ue,w[F]=1-_e,C[F*2]=G/h,C[F*2+1]=$/u;let me=6,ne=(k(G+me,$)-k(G-me,$))/(2*me*i.s),be=-(k(G,$+me)-k(G,$-me))/(2*me*i.s),Ie=1/Math.hypot(ne,be,1);if(b[F*3]=-ne*Ie,b[F*3+1]=-be*Ie,b[F*3+2]=Ie,B){let K=B.sample(oe,re);for(let J=0;J<g;J++)D[F*g+J]=K[J][0],S[F*g+J]=K[J][1];continue}let fe=P.map((K,J)=>[J,Math.pow(1/(Ml(oe,re,K.headPx,K.tailPx)+35),4)]);if(t.join){let K=t.join,J=Math.min(1,Math.hypot(oe-K.at[0],re-K.at[1])/K.reach),W=J*J*(3-2*J),we=fe.reduce((xe,Be)=>xe+Be[1],0);for(let xe of fe)xe[1]=xe[1]/we*W;fe[0][1]+=1-W}fe.sort((K,J)=>J[1]-K[1]);let st=0;for(let K=0;K<g;K++)st+=fe[K][1];for(let K=0;K<g;K++)D[F*g+K]=fe[K][0],S[F*g+K]=fe[K][1]/st}let q=[];for(let R=0;R<p;R++)for(let A=0;A<m;A++)if(x[R*m+A]){let F=_[R*(m+1)+A],G=_[R*(m+1)+A+1],$=_[(R+1)*(m+1)+A],oe=_[(R+1)*(m+1)+A+1];q.push(F,$,G,G,$,oe)}return{rest:y,nrm:b,uvs:C,pin:w,wIdx:D,wVal:S,K:g,bones:P,indices:new Uint32Array(q),count:v}}function Ga(t,e,r){let{rest:s,nrm:i,pin:o,wIdx:n,wVal:a,K:c,bones:l,count:d}=t;for(let h=0;h<d;h++){let u=s[h*3],m=s[h*3+1],p=s[h*3+2],f=i[h*3],x=i[h*3+1],_=i[h*3+2],v=0,y=0,b=0,C=0,w=0,B=0;for(let D=0;D<c;D++){let S=a[h*c+D];if(S<.001)continue;let M=l[n[h*c+D]].world,k=M.r,q=M.t;v+=S*(k[0]*u+k[1]*m+k[2]*p+q[0]),y+=S*(k[3]*u+k[4]*m+k[5]*p+q[1]),b+=S*(k[6]*u+k[7]*m+k[8]*p+q[2]),C+=S*(k[0]*f+k[1]*x+k[2]*_),w+=S*(k[3]*f+k[4]*x+k[5]*_),B+=S*(k[6]*f+k[7]*x+k[8]*_)}let P=o[h];if(P>0){let D=Math.min(1,P*2.5);v+=(u-v)*P,y+=(m-y)*P,b+=(p-b)*D,C+=(f-C)*P,w+=(x-w)*P,B+=(_-B)*P}let g=1/(Math.hypot(C,w,B)||1);e[h*3]=v,e[h*3+1]=y,e[h*3+2]=b,r[h*3]=C*g,r[h*3+1]=w*g,r[h*3+2]=B*g}}function Rl(t,e,r){let s=!1;for(let i=0,o=r.length-1;i<r.length;o=i++){let[n,a]=r[i],[c,l]=r[o];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(s=!s)}return s}function Al(t,e,r,s){let i=Float32Array.from(t),o=new Float32Array(e*r);if(s<1)return i;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-s;d<=s;d++)l+=i[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)o[c+d]=l/(2*s+1),l+=i[c+Math.min(e-1,d+s+1)]-i[c+Math.max(0,d-s)]}for(let a=0;a<e;a++){let c=0;for(let l=-s;l<=s;l++)c+=o[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)i[l*e+a]=c/(2*s+1),c+=o[Math.min(r-1,l+s+1)*e+a]-o[Math.max(0,l-s)*e+a]}}return i}function za(t,e){let r=t.cell||4,[s,i]=e.space||e.art,[o,n]=e.offset||[0,0],a=Math.ceil(s/r),c=Math.ceil(i/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let x=f.poly.map(v=>v[0]),_=f.poly.map(v=>v[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(...x),Math.min(..._),Math.max(...x),Math.max(..._)]}});for(let f=0;f<c;f++)for(let x=0;x<a;x++){let _=(x+.5)*r-o,v=(f+.5)*r-n;for(let y of h)if(!(_<y.bb[0]||_>y.bb[2]||v<y.bb[1]||v>y.bb[3])&&Rl(_,v,y.poly)){l[f*a+x]=y.k;break}}let u=f=>f===0?t.default_blend??40:Math.max(...h.filter(x=>x.k===f).map(x=>x.blend??40)),m=d.map((f,x)=>{let _=new Float32Array(a*c);for(let v=0;v<_.length;v++)_[v]=l[v]===x||x===0&&l[v]<0?1:0;return Al(_,a,c,Math.round(u(x)/r/1.7))}),p=(f,x,_)=>{let v=Math.min(a-1.001,Math.max(0,(x+o)/r-.5)),y=Math.min(c-1.001,Math.max(0,(_+n)/r-.5)),b=Math.floor(v),C=Math.floor(y),w=v-b,B=y-C,P=C*a+b;return(f[P]*(1-w)+f[P+1]*w)*(1-B)+(f[P+a]*(1-w)+f[P+a+1]*w)*B};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,x){let _=m.map((y,b)=>[b,p(y,f,x)]).sort((y,b)=>b[1]-y[1]).slice(0,4);for(let y of _)y[1]<.02&&(y[1]=0);let v=_.reduce((y,b)=>y+b[1],0)||1;return _[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:_.map(([y,b])=>[y,b/v]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}var rt=new URLSearchParams(location.search),Kt=location.hash.slice(1)||rt.get("card")||"blue-eyes-white-dragon",Fl=`../../cards/pixi3d/${Kt}.json`;addEventListener("hashchange",()=>location.reload());var Ka=`../../cards/jobs/${Kt}/`,St=`${Ka}layers/pixi3d/`,Bs=rt.has("capture"),Ue=.6,Ps=Math.PI/180,El=Number(new URLSearchParams(location.search).get("self"))||.1,Ll={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function Ha(t){return new Promise((e,r)=>{let s=new Image;s.onload=()=>{let i=document.createElement("canvas");i.width=s.width,i.height=s.height;let o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0);let n=o.getImageData(0,0,s.width,s.height).data;e({w:s.width,h:s.height,d:n})},s.onerror=()=>r(new Error("load "+t)),s.src=t})}var qa=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let s=0;s<r.length;s++)r[s]=t.d[s*4+e];return r};async function Ol(){let t=document.getElementById("stage"),e=await fetch(St+"layers.json").then(T=>{if(!T.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return T.json()}),s=(await fetch(Fl).then(T=>{if(!T.ok)throw new Error("\u7F3A\u5C11\u914D\u7F6E\uFF1Acards/pixi3d/"+Kt+".json");return T.json()})).viewer;Va(s),s.title&&(document.title=`${s.title} \xB7 PixiJS 3D`),document.querySelector(".bar a")?.setAttribute("href",`../#${Kt}`);let i=Na(e),o=Number(rt.get("dpr"))||Math.min(2,devicePixelRatio||1),n=new Gs;await n.init({preference:rt.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:o,autoDensity:!0,autoStart:!Bs}),t.appendChild(n.canvas),document.body.dataset.renderer=n.renderer.name;let a=new Cs({intensity:.7,radius:.55}),c=new zt({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[a],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});n.stage.addChild(c);let l=new Fr(n.stage,o),d=c.camera;d.fov=28,d.position.set(0,0,tt),d.lookAt({x:0,y:0,z:0});let h={x:0,y:0,z:0},u={y:1.1,back:-.5,look:.12,fov:2},m=T=>(T=Math.max(0,Math.min(1,T)),T*T*(3-2*T)),p=new Je({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});p.position.set(-2.6,3.4,6),p.lookAt({x:0,y:0,z:0});let f=new Je({color:10467583,intensity:1.3});f.position.set(5,1.5,1.2),f.lookAt({x:0,y:0,z:0}),c.root.addChild(p,f);let x=new j;c.root.addChild(x);let _=T=>Hs.load(T),v=(rt.get("finish")||"secret")==="secret",[y,b,C,w]=await Promise.all(["face.png","../fx.png","../background.png","bg_n.png"].map(T=>_(St+T))),B=new Ce({baseColorTexture:y,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[Ht]});B.textures.foilMask=b,B.data.foilMix=[1,1,.35,i.H/Or];let P=new ae({geometry:new Nt({width:Or,height:i.H,flipV:!0}),material:B,castShadow:!1});x.addChild(P);let[g,D,S,M]=i.artRect,k=g+S/2,q=D-M/2,R=new Ce({baseColor:2763318,roughness:.85,metallic:0,extraBits:[qt]}),A=(T,I,L,O)=>x.addChild(new ae({geometry:new Nt({width:T,height:I}),material:R,position:L,rotation:O,castShadow:!1}));A(Ue,M,{x:g,y:q,z:-Ue/2},{x:0,y:Math.PI/2,z:0}),A(Ue,M,{x:g+S,y:q,z:-Ue/2},{x:0,y:-Math.PI/2,z:0}),A(S,Ue,{x:k,y:D,z:-Ue/2},{x:Math.PI/2,y:0,z:0}),A(S,Ue,{x:k,y:D-M,z:-Ue/2},{x:-Math.PI/2,y:0,z:0});let F=new Ce({baseColorTexture:C,normalTexture:w,roughness:.75,emissive:{texture:C,color:16777215,strength:.5},extraBits:[Ht,qt]});F.data.foilMix=[.34,.33,.33,M/S];let G=new ae({geometry:new Nt({width:S,height:M,flipV:!0}),material:F,position:{x:k,y:q,z:-Ue},castShadow:!1});x.addChild(G);let $={mean:Object.fromEntries(e.planes.map(T=>[T.id,T.depth_mean]))};s.weights&&($.field=za(s.weights,e));let oe=T=>e.planes.some(I=>I.id===T),re=new Lr(i,$,oe),ht=Number(rt.get("seed"))||Math.random()*1e9|0,E;if(s.motion==="giant"){let{Giant:T,configure:I}=await import("./giant-TMVIV5WM.js");I(s),E=new T(re,ht)}else Pi(s),E=new ki(re,ht);let _e=s.eye?.plane??"neck",ue=s.eye?.color??[1.6,.45,1.8],me=new Set(s.cross_shadow||[]),ne=[],be=new Ce({alphaMode:"mask",alpha:0,doubleSided:!0});for(let T of Dt){let I=e.planes.find(mt=>mt.id===T.id);if(!I)continue;let[L,O,V,te]=await Promise.all([_(`${St}${T.id}.png`),_(`${St}${T.id}_n.png`),Ha(`${St}${T.id}.png`),Ha(`${St}${T.id}_d.png`)]),U=Ua(T,I.box,qa(V,3),qa(te,0),i,re,$),se=new ee({positions:Float32Array.from(U.rest),normals:Float32Array.from(U.nrm),uvs:U.uvs,indices:U.indices,dynamic:!0,quantizeNormals:!1}),z=T.id===_e,he=new Ce({baseColorTexture:L,normalTexture:O,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:T.rough,metallic:.1,emissive:{texture:L,color:16777215,strength:El},extraBits:z?[Ht,qt,Ll]:[Ht,qt]}),Wt=new ae({geometry:se,material:be,castShadow:!0,receiveShadow:!1});if(x.addChild(Wt),he.data.foilMix=[.34,.33,.33,1],z&&e.eye){let[mt,$t,kt]=e.eye,[Yt,Vr,Nr,ks]=I.box;he.data.eye=[(mt-Yt)/(Nr-Yt),($t-Vr)/(ks-Vr),kt/(Nr-Yt),0],he.data.eyeColor=[...ue,(ks-Vr)/(Nr-Yt)]}let jt=new ae({geometry:se,material:he,castShadow:!1,receiveShadow:!0});x.addChild(jt),ne.push({p:T,pl:U,geometry:se,mat:he,mesh:jt,caster:Wt})}window.__verts=ne.reduce((T,I)=>T+I.pl.count,0);let Ie=ne.find(T=>T.p.id===_e).mat,fe=[R,F,...ne.map(T=>T.mat)],st=[g,D,g+S,D-M],K=()=>{let T=x.getGlobalTransform?x.getGlobalTransform():x.worldTransform,I=T.elements??T.data??T,L=[I[0],I[1],I[2],0],O=[I[4],I[5],I[6],0],V=[I[8],I[9],I[10],0],te=d.position,U=[L[0]*te.x+L[1]*te.y+L[2]*te.z,O[0]*te.x+O[1]*te.y+O[2]*te.z,V[0]*te.x+V[1]*te.y+V[2]*te.z,0];for(let se of fe)se.data.clipR0=L,se.data.clipR1=O,se.data.clipR2=V,se.data.clipCam=U,se.data.clipWin=st},J=T=>{B.data.foil=T?.75:0,F.data.foil=T?.55:0;for(let I of ne)I.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.finish==="secret"===T)))};if(J(v),document.querySelectorAll("[data-finish]").forEach(T=>T.addEventListener("click",()=>J(T.dataset.finish==="secret"))),rt.get("spine")==="1")try{let{createSpineDriver:T}=await import(new URL("../src/spine-driver.js",import.meta.url).href);E.spine=await T(Ka,Kt,i,E),document.body.dataset.spine="1"}catch(T){console.warn("Spine unavailable, own skeleton only:",T.message),document.body.dataset.spine="missing"}let W={x:0,y:0,tx:0,ty:0},we=rt.get("pose")?.split(",").map(Number),xe=-1e9;t.addEventListener("pointermove",T=>{let I=t.getBoundingClientRect(),L=(T.clientX-I.left)/I.width*2-1,O=(T.clientY-I.top)/I.height*2-1;W.ty=L*24,W.tx=O*16,xe=performance.now(),E.pointer=[L,O]}),t.addEventListener("pointerleave",()=>{E.pointer=null}),t.addEventListener("click",()=>E.poke());let Be=window.__prof={ms:0,verts:0},dt=(T,I)=>{let L=performance.now();if(!we&&!Bs&&I-xe>2500){let z=E.camK!=null?1-.55*E.camK:1;W.tx=Math.sin(I/1500)*8*z,W.ty=Math.sin(I/2100)*18*z}let O=1-Math.exp(-T*7);W.x+=(W.tx-W.x)*O,W.y+=(W.ty-W.y)*O,x.rotation.set(W.x*Ps,W.y*Ps,0),E.spine?.update(T),E.step(T),re.update();for(let z of ne)Ga(z.pl,z.geometry.positions,z.geometry.normals),z.geometry.attributes.aPosition.buffer.update(),z.geometry.attributes.aNormal.buffer.update();Be.ms+=(performance.now()-L-Be.ms)*.05;let V=Ie.data.eye;V&&(Ie.data.eye=[V[0],V[1],V[2],.4+E.glow*3.2]);let te=E.P[2]>.03&&E.P[2]<.45;for(let z of ne)me.has(z.p.id)&&(z.caster.castShadow=!te);let U=E.flashOut??E.flash;if(F.emissive&&(F.emissive.strength=.5+U*1.4),a.intensity=.7+U*.5,E.camK==null)d.position.set(E.shake.x*.03,E.shake.y*.03,tt);else{let z=m(E.camK);d.position.set(E.shake.x*.03,E.shake.y*.03-u.y*z,tt-u.back*z),h.y=u.look*z,h.x=0,h.z=0,d.lookAt(h),d.fov=28+u.fov*z-2.2*E.fovKick,x.position.y=-.025*E.jolt}if(K(),E.events?.length)for(let z of E.events.splice(0))Pt(z);l.update(T,ut);let se=E.t;p.position.set(-2.6+Math.sin(se*.23)*1.2,3.4+Math.cos(se*.17)*.6,6),p.lookAt({x:0,y:0,z:0})};we&&(W.x=W.tx=we[0],W.y=W.ty=we[1]);function It(T,I,L){if(!T)return[i.x(I),i.y(L),.01];let O=re.byId[T],V=O.pivot[2],te=(tt-V)/tt,U=O.world,se=[i.x(I)*te,i.y(L)*te,V];return[0,1,2].map(z=>U.r[z*3]*se[0]+U.r[z*3+1]*se[1]+U.r[z*3+2]*se[2]+U.t[z])}function Bt(T){let I=x.getGlobalTransform?x.getGlobalTransform():x.worldTransform,L=I.elements??I.data??I;return[0,1,2].map(O=>L[O]*T[0]+L[4+O]*T[1]+L[8+O]*T[2]+L[12+O])}function ut(T){let I=t.getBoundingClientRect(),L=d.position,O=h,V=[O.x-L.x,O.y-L.y,O.z-L.z],te=Math.hypot(...V);V=V.map(kt=>kt/te);let U=[V[1]*0-V[2]*1,V[2]*0-V[0]*0,V[0]*1-V[1]*0],se=Math.hypot(...U);U=U.map(kt=>kt/se);let z=[U[1]*V[2]-U[2]*V[1],U[2]*V[0]-U[0]*V[2],U[0]*V[1]-U[1]*V[0]],he=[T[0]-L.x,T[1]-L.y,T[2]-L.z],Wt=he[0]*U[0]+he[1]*U[1]+he[2]*U[2],jt=he[0]*z[0]+he[1]*z[1]+he[2]*z[2],mt=he[0]*V[0]+he[1]*V[1]+he[2]*V[2],$t=Math.tan(d.fov*Ps/2);return[I.width/2+Wt/(mt*$t*I.width/I.height)*I.width/2,I.height/2-jt/(mt*$t)*I.height/2]}function Pt(T){let I=s.giant||{},L=T.at==="feet"?(I.feet||[]).map(O=>["root",...O]):T.at==="window"?(I.window||[]).map(O=>[null,...O]):I.fists?.[T.at]?[[T.at,...I.fists[T.at]]]:[];for(let[O,V,te]of L){let U=Bt(It(O,V,te));T.dust&&l.burst("dust",U,Math.round(T.dust/L.length),T.s||.5),T.spark&&l.burst("spark",U,Math.round(T.spark/L.length),T.s||.5)}}Bs?(window.cap={motion:E,rot:W,step(T,I=1){for(let L=0;L<I;L++)dt(T,0);n.render()},setRot(T,I){W.x=W.tx=T,W.y=W.ty=I},poke:()=>E.poke(),trigger:(T,I)=>E.trigger(T,I,1),auto(T){E.auto=T},pose(T){E.pose=T},screen(T,I,L){let O=It(T,I,L);return[...ut(Bt(O)),O[2]]},config:()=>s},dt(0,0),n.render(),window.captureReady=!0):n.ticker.add(T=>dt(Math.min(T.deltaMS,50)/1e3,performance.now())),window.__fps={frames:0,t0:performance.now()},n.ticker.add(()=>{window.__fps.frames++})}Ol().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message});
