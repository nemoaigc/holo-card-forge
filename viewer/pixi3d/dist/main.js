import"./chunk-YLX3L5WR.js";import{a as Co,b as Do,e as Ao}from"./chunk-XVALAC6X.js";import{$a as Mo,A as Js,Aa as _o,B as eo,Ba as Ot,C as to,Ca as xo,Da as yo,E as U,Ea as vo,F as _e,G as ie,Ga as hr,H as vt,Ha as bo,I as ro,Ia as wo,J as so,Ja as To,K as oo,L as io,M as no,N as ao,Na as So,O as co,Oa as dt,Va as Io,Wa as Bo,Xa as Po,Y as lo,Z as Et,_ as Lt,_a as ko,a as Hr,ab as Yr,b as H,ba as lr,bb as Ro,c as Ws,ca as Ae,d as js,db as dr,e as nr,ea as jr,eb as Fo,f as $e,fa as $r,g as $s,h as ar,ha as ho,i as Re,j as Q,k as Ye,ka as uo,l as Ys,m as fe,n as Xs,o as Xe,p as Qs,q as j,qa as Qe,r as Wr,ra as Ze,ta as ht,ua as mo,va as Fe,wa as fo,x as cr,xa as po,z as Zs,za as go}from"./chunk-KSPA4U2K.js";import{a as Eo,g as Lo}from"./chunk-CYRJEPGU.js";import{e as Gs,f as sr}from"./chunk-XFOYYSYP.js";import{b as or}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as Ks}from"./chunk-Q2WBALNZ.js";import{g as Ft,k as qs}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as je,n as Hs}from"./chunk-I2ZM75GX.js";import{a as Ls,j as rr,p as Vs,q as Ns,r as Kr,s as Us,t as zs,w as ir}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as tr,C as Os,E as ee,Q as xt,R as Me,T as We,V as Ie,W as At,X as yt,a as ve,b as lt,d as be,e as Xt,f as Qt,g as Zt,h as Jt,n as X,o as er,q as _t,w as J,x as qr}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var Oo=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};var te=class ur extends yt{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return ur._empty??=(()=>{let e=new ur({attributes:{}});return e.destroy=tr,e})()}bounds3D;boundsSphere;get vertexCount(){return ao(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new vt("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let o=0;o<r.length;o++){let i=r[o],n=e[i];n.instance||(s+=`${i}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...ur.defaultOptions,...e};let{positions:r,uvs:s,normals:o,tangents:i,joints:n,weights:a,colors:c,colors1:l}=e,d=e.shrinkBuffersToFit,h={};if(e.attributes)h=e.attributes;else if(e.interleave)h=no(e,d);else{let u=(m,p,f,v,g)=>{let x=so(m,p,f,v,g);if(!x)return;let y=new At({data:x.data,label:`attribute-mesh-${p.toLowerCase().substring(1)}`,shrinkToFit:d,usage:Ie.VERTEX|Ie.COPY_DST});h[p]={buffer:y,format:x.format,stride:x.size*x.data.BYTES_PER_ELEMENT,offset:0}};u(r,"aPosition",3),u(s,"aUV",2),u(o,"aNormal",3,"norm",e.quantizeNormals??!0),u(i,"aTangent",4,"norm",e.quantizeTangents??!0),u(n,"aJoints",4,"int"),u(a,"aWeights",4,"norm"),u(c,"aColor",4,"norm"),u(l,"aColor1",4,"norm")}if(super({attributes:h,indexBuffer:e.indices instanceof At?e.indices:co(e.indices,h,d),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(u=>!!u.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:u,format:m}=ro(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=io(u)}else this.bounds3D=new fe;this.boundsSphere=new ie().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let o=0;o<r.length;o++)r[o].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let o=0;o<s.length;o++)s[o]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function Vo(t){return t.geometry instanceof te}function mr(t,e){return e===null?null:typeof e=="string"?e==="box"?Vo(t)?t.geometry.bounds3D:Qs(t,new fe,!1):e==="geometry"?Vo(t)?t.geometry:(X("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(X(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof fe?e:e instanceof ie?e.radius<0?(X("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof te||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(X("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Xr=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var Qr=new ie,ne=class No extends j{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=te.EMPTY,material:s=ht.EMPTY,skeleton:o,castShadow:i,receiveShadow:n,billboardMode:a,weights:c,hitVolume:l,width:d,height:h,depth:u,parent:m,...p}={...No.defaultOptions,...J(e)};super({label:"Mesh3D",...p}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=o,i&&(this._enabledPassBits=U.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Xr(c??new Float32Array(r.morphTargetCount))),l!==void 0&&(this.hitVolume=l),d!==void 0&&(this.width=d),h!==void 0&&(this.height=h),u!==void 0&&(this.depth=u),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=mr(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new Xr(new Float32Array(r)):void 0;this._morph=s;let o=this._view3d;o&&(e&&!s?o._morphedMeshes.remove(this):!e&&s&&o._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===te.EMPTY||this._material===ht.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&U.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(U.SHADOW):this._disablePassBit(U.SHADOW)}enablePass(e){this._enablePassBit(Wr.getOrAllocate(e))}disablePass(e){let r=Wr.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(U.TRANSPARENT|U.TRANSMISSION)?r&~U.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new ie;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(Qr.copyFrom(r.boundsSphere),Qr.radius+=r._morphBoundsExpansion,Qr.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let o=this._geometry;r.writeBoundingSphere(e,s.elements,0,o,this._morph?o._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Xe(e,"geometry")&&this._destroyGeometry(),Xe(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var Uo=class fr{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>fr._scratchBuffer.length&&(fr._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let o=this.weight;if(o===0)return;let i=fr._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let l=0;l<n.length;l++){let d=n[l],h=a[l];if(!h)continue;let u=c[l];if(!h.dirty)c[l]=d.evaluate(this.time,u,h.values),h.weight=o,h.dirty=!0;else{c[l]=d.evaluate(this.time,u,i);let m=h.weight+o;m>0&&d.blendInto(h.values,i,o/m),h.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let o=0;o<e.length;o++){let i=r[o];s[o]=e[o].evaluate(this.time,s[o],i.values),i.binding.apply(i.values)}}};var he=class{};var Go=class extends he{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var zo=class extends he{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var Ho=class extends he{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],o=t[3],i=e*e+r*r+s*s+o*o;if(i===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(i);this._target.set(e*n,r*n,s*n,o*n)}};var qo=class extends he{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var Ko=class extends he{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],o=t[1],i=t[2],n=t[3],a=s*s+o*o+i*i+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=o*c,r[e+2]=i*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var Wo=class extends he{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var jo=class extends he{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var $o=class extends he{apply(){}};function Yo(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let o=t.boneIndex;switch(t.channel){case"position":return new qo(t.skeleton,o*3);case"quaternion":return new Ko(t.skeleton,o*4);case"scale":return new Wo(t.skeleton,o*3)}}let e=t.target;if(!e)return new $o;let r=t.channel,s=e[r];return s instanceof H||s instanceof Xs?new jo(s):s instanceof Ye||s instanceof Ys?new Ho(s):typeof s=="number"?new zo(e,r):Ja(s)?new Go(s):new $o}function Ja(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var Xo=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Qo=class Zo{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:o,autoUpdate:i,autoPlay:n}={...Zo.defaultOptions,...J(e)};this.target=r,this._nodeMap=o,this._autoUpdate=i,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new Uo(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,o=s.length;this._updating=!0;for(let a=0;a<o;a++)s[a]._update(r);let i=this._accumulatorList,n=i.length;for(let a=0;a<n;a++){let c=i[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<o;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(Kr.shared.add(this._onTick,void 0,Ns.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(Kr.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),o=s.pop(),i=s.join("."),n,a,c=-1;if(this._nodeMap){let h=parseInt(i,10);if(!isNaN(h)){let u=this._nodeMap[h];u&&(u instanceof j?n=u:(a=u.skeleton,c=u.boneIndex))}}if(!n&&!a){let h=Jo(this.target,i);n=h?.node,a=h?.skeleton,c=h?.boneIndex??-1}let l=Yo({target:n,channel:o,skeleton:a,boneIndex:c}),d=new Xo(l,e.valueSize);return this._accumulators[r]=d,this._accumulatorList.push(d),d}};function Jo(t,e){if(t.label===e)return{node:t};if(t instanceof ne&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=Jo(r,e);if(s)return s}}function ec(t,e,r){let s=0,o=r;for(;o-s>1;){let i=s+o>>1;t[i]<=e?s=i:o=i}return s}var bt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let o=0;o<s;o++)t[o]+=(e[o]-t[o])*r}evaluate(t,e,r){let s=this.times,o=this.values,i=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let h=n;for(let u=0;u<n;u++)r[u]=o[h+u]}else for(let h=0;h<n;h++)r[h]=o[h];return 0}if(t>=s[i-1]){if(this.interpolation==="CUBICSPLINE"){let h=(i-1)*3*n+n;for(let u=0;u<n;u++)r[u]=o[h+u]}else{let h=(i-1)*n;for(let u=0;u<n;u++)r[u]=o[h+u]}return i-2}for(s[e]>t&&(e=ec(s,t,e));e<i-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let h=e*n;for(let u=0;u<n;u++)r[u]=o[h+u];return e}let c=s[e],l=s[a]-c,d=(t-c)/l;return this.interpolate(e,a,d,l,r),e}interpolate(t,e,r,s,o){let i=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,l=e*a,d=r*r,h=d*r,u=3*d-2*h,m=h-d,p=1-u,f=m-d+r;for(let v=0;v<n;v++){let g=i[c+n+v],x=i[c+n*2+v]*s,y=i[l+v]*s,b=i[l+n+v];o[v]=p*g+f*x+u*b+m*y}}else{let a=t*n,c=e*n;for(let l=0;l<n;l++){let d=i[a+l],h=i[c+l];o[l]=d+(h-d)*r}}}};var ei=class extends bt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],o=t[1],i=t[2],n=t[3],a=e[0],c=e[1],l=e[2],d=e[3];s*a+o*c+i*l+n*d<0&&(a=-a,c=-c,l=-l,d=-d),t[0]=s+(a-s)*r,t[1]=o+(c-o)*r,t[2]=i+(l-i)*r,t[3]=n+(d-n)*r}interpolate(t,e,r,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,o);let i=o[0],n=o[1],a=o[2],c=o[3],l=1/Math.sqrt(i*i+n*n+a*a+c*c);o[0]*=l,o[1]*=l,o[2]*=l,o[3]*=l}else Ye.slerpFlat(o,0,this.values,t*4,this.values,e*4,r)}};var pr=class extends bt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,o);return}let i=this.values,n=t*3,a=e*3,c=i[n],l=i[n+1],d=i[n+2];o[0]=c+(i[a]-c)*r,o[1]=l+(i[a+1]-l)*r,o[2]=d+(i[a+2]-d)*r}};var ti=["right","left","top","bottom","front","back"],ri={extension:{type:ve.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return $e(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),o=t.substring(0,t.lastIndexOf("/")+1),i=await Promise.all(ti.map(async c=>{let l=o+s[c];return[c,await r.load({src:l,parser:"texture"})]})),n=Object.fromEntries(i),a=or.basename(t,".cubemap");return Re.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,o=ti.map(i=>s[i]._sourceOrigin);t.destroy(!0),await r.unload(o)}};var gr={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function _r(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,o=new r(s*4),i=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;o[c]=t[a],o[c+1]=t[a+1],o[c+2]=t[a+2],o[c+3]=i}return o}var Zr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var tc="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",rc;function si(){return rc??=URL.createObjectURL(new Blob([tc],{type:"text/javascript;charset=utf-8"}))}var Ee,sc=0,xr={},wt={};function oi(t){for(let e in wt)wt[e](new Error(`Draco worker: ${t}`)),delete xr[e],delete wt[e];Ee?.terminate(),Ee=void 0}function oc(){return Ee||(Ee=new Worker(si()),Ee.onmessage=t=>{let{id:e,success:r,indices:s,attributes:o,error:i}=t.data;r&&s&&o?xr[e]?.({indices:s,attributes:o}):wt[e]?.(new Error(i??"Draco decode failed")),delete xr[e],delete wt[e]},Ee.onerror=t=>oi(t.message||"uncaught error"),Ee.onmessageerror=()=>oi("message deserialization failed"),Ee.postMessage({type:"init",jsUrl:Zr.jsUrl,wasmUrl:Zr.wasmUrl})),Ee}function ii(t,e){let r=oc(),s=sc++;return new Promise((o,i)=>{xr[s]=o,wt[s]=i,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function ni(t,e,r,s){let o=t.bufferViews[s.bufferView],i=e[o.buffer],n=o.byteOffset??0,a=i.slice(n,n+o.byteLength),c={},l=Object.keys(s.attributes);for(let u=0;u<l.length;u++){let m=l[u],p=r.attributes[m];if(p===void 0)continue;let f=t.accessors[p];c[m]={dracoId:s.attributes[m],componentType:f.componentType}}let d=await ii(a,c),h={indices:d.indices};for(let u=0;u<l.length;u++){let m=l[u];if(!d.attributes[m])continue;let p=gr[m];if(p){let f=d.attributes[m];h[p]=p==="colors"||p==="colors1"?_r(f,t.accessors[r.attributes[m]].type==="VEC3"?3:4):f}else Ae(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return h}var Jr;function ic(){return Jr||(Jr=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Jr}async function ai(t,e){let r=t.bufferViews;if(!r)return;let s=await ic();await Promise.all(r.map(async o=>{let i=o.extensions?.EXT_meshopt_compression??o.extensions?.KHR_meshopt_compression;if(!i)return;let n=e[i.buffer],a=new Uint8Array(n,i.byteOffset??0,i.byteLength),c=await s.decodeGltfBufferAsync(i.count,i.byteStride,a,i.mode,i.filter??"NONE"),l=e.length;e.push(c.buffer),o.buffer=l,o.byteOffset=0,o.byteLength=i.count*i.byteStride,delete o.extensions?.EXT_meshopt_compression,delete o.extensions?.KHR_meshopt_compression}))}async function yr(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await ai(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,o=[];for(let i=0;i<r.length;i++){let n=r[i].buffer;s.has(n)||(s.set(n,o.length),o.push(e[n]))}for(let i=0;i<r.length;i++)r[i].buffer=s.get(r[i].buffer);e.length=0;for(let i=0;i<o.length;i++)e.push(o[i])}var vr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!Et.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var nc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},ac={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},br={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function ci(t){let e=nc[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=ac[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,o=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${o}`}var es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cc={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},li={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Le(t,e,r,s=!1){let o=t.accessors[r];if(o.sparse)return lc(t,e,r);let i=t.bufferViews[o.bufferView],n=e[i.buffer],a=o.componentType,c=es[a],l=li[o.type],d=(i.byteOffset??0)+(o.byteOffset??0),h=cc[a],u=l*h,m=i.byteStride??u,p=o.count;if(m===u){let b=new c(n,d,p*l);return s?b.slice():b}let f=new c(n),v=d/h,g=m/h,x=new c(p*l),y=0;for(let b=0;b<p;b++){let D=v+b*g;for(let T=0;T<l;T++)x[y++]=f[D+T]}return x}function lc(t,e,r){let s=t.accessors[r],o=s.sparse,i=s.componentType,n=es[i],a=li[s.type],c=s.count*a,l=new n(c);if(s.bufferView!==void 0){let f=t.bufferViews[s.bufferView],v=(f.byteOffset??0)+(s.byteOffset??0);l.set(new n(e[f.buffer],v,c))}let d=t.bufferViews[o.indices.bufferView],h=es[o.indices.componentType],u=new h(e[d.buffer],(d.byteOffset??0)+(o.indices.byteOffset??0),o.count),m=t.bufferViews[o.values.bufferView],p=new n(e[m.buffer],(m.byteOffset??0)+(o.values.byteOffset??0),o.count*a);if(a===3)for(let f=0;f<o.count;f++){let v=u[f]*3,g=f*3;l[v]=p[g],l[v+1]=p[g+1],l[v+2]=p[g+2]}else for(let f=0;f<o.count;f++){let v=u[f]*a,g=f*a;for(let x=0;x<a;x++)l[v+x]=p[g+x]}return l}var hc={translation:pr,rotation:ei,scale:pr},dc={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function di(t,e,r){t.animations&&t.animations.forEach((s,o)=>{let i=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],l=a.target,d=uc(l,c,t,e);d&&i.push(d)});let n=s.name||`anim_${o}`;r.animations[n]=new Oo({label:n,tracks:i})})}function hi(t,e,r){let s=Le(t,e,r);if(s instanceof Float32Array)return s;let o=t.accessors[r],i=s,n=new Float32Array(i.length);if(o.normalized===!0){let a=br[o.componentType]??1;if(o.componentType===5120||o.componentType===5122)for(let c=0;c<i.length;c++){let l=i[c]*a;n[c]=l<-1?-1:l}else for(let c=0;c<i.length;c++)n[c]=i[c]*a}else n.set(i);return n}function uc(t,e,r,s){let o=hi(r,s,e.input),i=hi(r,s,e.output),n=`${t.node.toString()}.${dc[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=o.length>0?i.length/o.length:1,l=a==="CUBICSPLINE"?c/3:c;return new bt({label:n,times:o,values:i,interpolation:a,valueSize:l})}return new(hc[t.path]??pr)({label:n,times:o,values:i,interpolation:a})}function ui(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let o=r.perspective;return{fov:o.yfov*Xt,near:o.znear,far:o.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var Vt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var ut={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var ts={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var mi=class extends ht{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new cr({});let e=[ts,ut,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[ts,ut];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(Vt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var fi={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Oe(t){let e=Object.entries(t),r=e.filter(([,o])=>o.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(i){this._material=i,this._data=i.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=be.shared.setValue([Qe(c[0]),Qe(c[1]),Qe(c[2])]).toNumber()}}}for(let[o,i]of e){let n;switch(i.kind){case"lane":{let{field:a,lane:c}=i;n={get(){return this._data[a][c]},set(l){let d=this._data[a];d[c]!==Math.fround(l)&&(d[c]=l,this._material.update())}};break}case"scalar":{let{field:a}=i;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[o]},set(a){let c=be.shared.setValue(a);this._tints[o]=c.toNumber(),Ze(this._colours[o],0,c),this._material.update()}};break;case"texture":{let{slot:a}=i;n={get(){return this._material.textures[a]}},i.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,o,n)}return s}function Je(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var pi=Oe({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var gi="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",_i="normalize(gl_FrontFacing ? vNormal : -vNormal)";function xi(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${gi}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${gi};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${_i}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${_i};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[Fe,mo]:[Fe],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var yi=xi(!1),vi=xi(!0);var rs={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var bi={name:"iridescence",requires:[Fe],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var mc=`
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
`;function wi(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${mc}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var ss=wi({name:"pbrLighting",requires:[Fe],preLighting:{gpu:`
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
`}}};var Ti={name:"sheen",requires:[Fe],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var Ci={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var Di={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var Si={name:"transmission",requires:[Di],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var fc=Oe({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),pc=Oe({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),gc=Oe({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),_c=Oe({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),xc=Oe({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),yc=Oe({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),we=class extends ht{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:o,clearcoat:i,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),o&&(this._passBit=this._passBit&~U.MATERIAL_PASS_MASK|U.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??lo,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(fi)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(Ci)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(bi)),o&&(c.transmission=o.texture,c.thickness=o.thicknessTexture,this._featureBits.push(Si)),i&&(c.clearcoat=i.texture,c.clearcoatRoughness=i.roughnessTexture,i.normalTexture?(c.clearcoatNormal=i.normalTexture,this._featureBits.push(vi)):this._featureBits.push(yi)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(Ti)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(po)):this._featureBits.push(fo)),this._deriveLayoutFromBits([wr,ut,...this._featureBits,...this.extraBits],c);let l=this.data;l.pbrParams[0]=t.metallic??0,l.pbrParams[1]=t.roughness??1,l.pbrParams[2]=t.occlusionStrength??1,l.pbrParams[3]=t.ior??1.5,l.normalScale=t.normalScale??1,l.transmissionVolume[2]=1e10;let d=l.attenuationColorIrid;if(Ze(d,0,be.shared.setValue(16777215)),d[3]=1.3,e){let h=this.emissive=new pi(this);h.color=e.color??16777215,h.strength=e.strength??1}if(r){let h=this.specular=new fc(this);h.color=r.color??16777215,h.factor=r.factor??1}if(s){let h=this.iridescence=new pc(this);h.factor=s.factor??1,h.ior=s.ior??1.3,h.thicknessMaximum=s.thicknessMaximum??400,h.thicknessMinimum=s.thicknessMinimum??0}if(o){let h=this.transmission=new gc(this);h.factor=o.factor??1,h.thickness=o.thickness??0,h.attenuationDistance=o.attenuationDistance??1e10,h.attenuationColor=o.attenuationColor??16777215}if(i){let h=this.clearcoat=new _c(this);h.factor=i.factor??1,h.roughness=i.roughness??0,h.normalScale=i.normalScale??1}if(n){let h=this.sheen=new xc(this);h.color=n.color??16777215,h.roughness=n.roughness??0}if(a){let h=this.anisotropy=new yc(this);h.strength=a.strength??1,h.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let o=[wr,e],i=[wr,e];return t.environment!==null&&(o.push(rs),i.push(rs)),o.push(ss),i.push(ss),o.push(ut),i.push(ut),o.push(...this._featureBits),i.push(...this._featureBits),o.push(...this.extraBits),i.push(...this.extraBits),this._alphaMode==="mask"&&(o.push(Vt),i.push(Vt)),s=new cr({}),s.update({bitsGpu:o,bitsGl:i}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:o,sheen:i,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&Je(t),specular:e&&Je(e),iridescence:r&&Je(r),transmission:s&&Je(s),clearcoat:o&&Je(o),sheen:i&&Je(i),anisotropy:n&&Je(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function vc(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let o of s){let i=o?.extensions?.KHR_texture_transform;if(i)return i}}var Tr=new Set;function de(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let i=`binding:${t}:${s}`;Tr.has(i)||(Tr.add(i),X(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let o=e.extensions?.KHR_texture_transform?.texCoord;if(o!==void 0&&o!==s){let i=`transform:${t}:${o}`;Tr.has(i)||(Tr.add(i),X(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${o}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function bc(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;de("baseColorTexture",r?.baseColorTexture,e),de("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),de("normalTexture",t.normalTexture,e),de("occlusionTexture",t.occlusionTexture,e),de("emissiveTexture",t.emissiveTexture,e),de("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),de("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),de("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),de("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),de("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),de("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),de("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),de("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),de("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),de("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function wc(t){let e=t.name??"<unnamed>";de("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function Ii(t){let[e,r]=t.offset??[0,0],[s,o]=t.scale??[1,1],i=t.rotation??0,n=Math.cos(i),a=Math.sin(i);return new Jt(s*n,s*a,-o*a,o*n,e,r)}function Bi(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function et(t){return[Qe(t[0]),Qe(t[1]),Qe(t[2])]}function Tc(t,e){wc(t);let r={alphaMode:Bi(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=et(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let o=s?.baseColorTexture?.extensions?.KHR_texture_transform;return o&&(r.uvTransform=Ii(o)),new mi(r)}function Cc(t,e){bc(t);let r={alphaMode:Bi(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let h={color:et(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(h.texture=e.textures[t.emissiveTexture.index]),r.emissive=h}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let h=t.pbrMetallicRoughness;h.baseColorFactor!==void 0&&(r.baseColor=et(h.baseColorFactor),r.alpha=h.baseColorFactor[3]),h.metallicFactor!==void 0&&(r.metallic=h.metallicFactor),h.roughnessFactor!==void 0&&(r.roughness=h.roughnessFactor),h.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[h.baseColorTexture.index]),h.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[h.metallicRoughnessTexture.index])}let s=vc(t);s&&(r.uvTransform=Ii(s));let o=t.extensions?.KHR_materials_transmission;if(o){let h={factor:o.transmissionFactor??0};o.transmissionTexture&&(h.texture=e.textures[o.transmissionTexture.index]);let u=t.extensions?.KHR_materials_volume;u&&(h.thickness=u.thicknessFactor??0,h.attenuationDistance=u.attenuationDistance??1/0,h.attenuationColor=et(u.attenuationColor??[1,1,1]),u.thicknessTexture&&(h.thicknessTexture=e.textures[u.thicknessTexture.index])),r.transmission=h,((h.factor??0)>0||h.texture!==void 0)&&r.alphaMode!=="opaque"&&(X(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let i=t.extensions?.KHR_materials_ior;i&&(r.ior=i.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let h={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},u=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.thicknessTexture=e.textures[m]),r.iridescence=h,u!==void 0&&m!==void 0&&u!==m&&X(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let h={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(h.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(h.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(h.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(h.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=h}let c=t.extensions?.KHR_materials_sheen;if(c){let h={color:et(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},u=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;u!==void 0&&(h.texture=e.textures[u]),m!==void 0&&(h.roughnessTexture=e.textures[m]),r.sheen=h,u!==void 0&&m!==void 0&&u!==m&&X(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let l=t.extensions?.KHR_materials_specular;if(l){let h={factor:l.specularFactor??1,color:et(l.specularColorFactor??[1,1,1])},u=l.specularColorTexture?.index,m=l.specularTexture?.index;u!==void 0&&(h.colorTexture=e.textures[u]),m!==void 0&&(h.texture=e.textures[m]),r.specular=h,u!==void 0&&m!==void 0&&u!==m&&X(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let d=t.extensions?.KHR_materials_anisotropy;if(d){let h={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0},u=d.anisotropyTexture?.index;u!==void 0&&(h.texture=e.textures[u]),r.anisotropy=h}return new we(r)}function Dc(t,e){return t.extensions?.KHR_materials_unlit?Tc(t,e):Cc(t,e)}function Pi(t,e){let r=t.materials??[];r.forEach((s,o)=>{let i=Dc(s,e);i.label=s.name,e.materials[o]=i,s.name&&(e.material[s.name]=i)}),t.meshes?.some(s=>s.primitives.some(o=>o.material===void 0))&&(e.materials[r.length]=new we({metallic:1,roughness:1}))}var Sc={directional:0,point:1,spot:2};function ki(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,o=r.spot?.innerConeAngle??0;return{name:r.name,color:et(r.color??[1,1,1]),intensity:r.intensity,type:Sc[r.type],range:r.range??0,coneAngle:s*Xt,penumbra:s>0?Math.max(0,Math.min(1,1-o/s)):0}}))}var Cr=5126,Ic={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function Bc(t,e,r){let s={},o=r.extensions?.KHR_draco_mesh_compression;if(o)Object.assign(s,await ni(t,e,r,o));else{if(r.indices!==void 0){let a=Le(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=gr[a];if(c){let l=r.attributes[a],d=Le(t,e,l),h=t.accessors?.[l];if((c==="colors"||c==="colors1")&&h){s[c]=_r(d,h.type==="VEC3"?3:4);continue}s[c]=d}else Ae(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=Pc(t,e,r.targets);a&&(s.morphTargets=a)}}let i=r.attributes.TEXCOORD_0;i!==void 0&&t.accessors&&(s.uvs=Mi(s.uvs,t.accessors[i]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=Mi(s.positions,a);let{min:c,max:l}=a;if(c&&l){let d=a.normalized?br[a.componentType]:1;s.bounds3D=new fe(new H(c[0]*d,c[1]*d,c[2]*d),new H(l[0]*d,l[1]*d,l[2]*d))}else if(a.componentType!==Cr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=Ic[r.mode??4],new te(s)}function Mi(t,e){return e.componentType===Cr||!ArrayBuffer.isView(t)?t:{buffer:new At({data:e.type==="VEC3"?oo(t):t,usage:Ie.VERTEX|Ie.COPY_DST}),format:ci(e)}}function Pc(t,e,r){let s=[],o=0;for(let i=0;i<r.length;i++){let n=r[i].POSITION;if(n===void 0){X(`[@pixi/3d] morph target ${i} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==Cr){X(`[@pixi/3d] morph target ${i} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Le(t,e,n,!0)},l=r[i].NORMAL;if(l!==void 0){let d=t.accessors?.[l];d&&d.componentType!==Cr?X(`[@pixi/3d] morph target ${i} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Le(t,e,l,!0),o++)}s.push(c)}if(o>0&&o<s.length){X("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let i of s)i.normals=void 0}return s.length>0?s:void 0}async function Ri(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,o)=>{let i=await Promise.all(s.primitives.map(a=>Bc(t,e,a))),n=i[0]?.morphTargetCount??0;for(let a=1;a<i.length;a++)i[a].morphTargetCount!==n&&X(`[@pixi/3d] mesh ${o} primitive ${a} has ${i[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[o]=i,s.name&&i.length>0&&(r.geometry[s.name]=i[0])}))}function Ai(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let o=r.children??[],i={label:r.name||`node_${s}`,children:o};if(r.matrix&&r.matrix.length===16?(i.position=new Float32Array(3),i.rotation=new Float32Array(4),i.scale=new Float32Array(3),kc(r.matrix,i.position,i.rotation,i.scale)):(r.translation&&(i.position=new Float32Array(r.translation)),r.scale&&(i.scale=new Float32Array(r.scale)),r.rotation&&(i.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(i.camera=r.camera),r.mesh!==void 0){i.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;i.materials=n.primitives.map(l=>l.material??a);let c=r.weights??n.weights;c&&(i.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(i.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(i.visible=!1)),r.skin!==void 0&&(i.skin=r.skin),i}))}function kc(t,e,r,s){let o=t,i=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),n=Math.sqrt(o[4]*o[4]+o[5]*o[5]+o[6]*o[6]),a=Math.sqrt(o[8]*o[8]+o[9]*o[9]+o[10]*o[10]);o[0]*(o[5]*o[10]-o[9]*o[6])-o[4]*(o[1]*o[10]-o[9]*o[2])+o[8]*(o[1]*o[6]-o[5]*o[2])<0&&(i=-i),e[0]=o[12],e[1]=o[13],e[2]=o[14];let c=1/i,l=1/n,d=1/a,h=o[0]*c,u=o[1]*c,m=o[2]*c,p=o[4]*l,f=o[5]*l,v=o[6]*l,g=o[8]*d,x=o[9]*d,y=o[10]*d,b=h+f+y;if(b>0){let D=.5/Math.sqrt(b+1);r[3]=.25/D,r[0]=(v-x)*D,r[1]=(g-m)*D,r[2]=(u-p)*D}else if(h>f&&h>y){let D=2*Math.sqrt(1+h-f-y);r[3]=(v-x)/D,r[0]=.25*D,r[1]=(p+u)/D,r[2]=(g+m)/D}else if(f>y){let D=2*Math.sqrt(1+f-h-y);r[3]=(g-m)/D,r[0]=(p+u)/D,r[1]=.25*D,r[2]=(x+v)/D}else{let D=2*Math.sqrt(1+y-h-f);r[3]=(u-p)/D,r[0]=(g+m)/D,r[1]=(x+v)/D,r[2]=.25*D}s[0]=i,s[1]=n,s[2]=a}function Fi(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var tt=new Q,Mc=new Q,Rc=new Q,Nt=new H,Ut=new Ye,os=new H,Ac=new H(1,1,1),Fc=1e-6;function Li(t,e,r){if(!t.skins){r.skins=[];return}let s=Lc(t.nodes),o=new Map,i=[],n=[],a=t.skins.map(d=>({skinRaw:d,parentNode:Oc(d.joints,s),nodes:[]})),c=d=>{if(d.nodes=Nc(d.skinRaw.joints,d.parentNode,s),!!r.nodes)for(let h of d.nodes){if(Oi(t.nodes,h,o))continue;let u=r.nodes[h];u&&(u.isJoint=!0)}};a.forEach(c);let l=!0;for(;l;){l=!1;for(let d of a){let h=Vc(d.parentNode,s,t.nodes,r.nodes);h!==d.parentNode&&(d.parentNode=h,c(d),l=!0)}}for(let{skinRaw:d,parentNode:h,nodes:u}of a){let m=Le(t,e,d.inverseBindMatrices),p=d.joints,f=new Map;u.forEach((T,k)=>f.set(T,k));let v=u.length,g=new Int16Array(v),x=new Int32Array(v);for(let T=0;T<v;T++){let k=u[T],B=s[k];x[T]=k;let _=f.get(B);g[T]=_!==void 0?_:-1}let y=new Int16Array(p.length);for(let T=0;T<p.length;T++)y[T]=f.get(p[T]);let b=u.map(T=>t.nodes?.[T]?.name||`node_${T}`),D=i.findIndex(T=>Ei(T.skeletonNodes,x)&&Ei(T.inverseBindMatrices,m));if(D!==-1){n.push(D);continue}n.push(i.length),i.push({name:d.name,inverseBindMatrices:m,skeletonParent:g,skeletonNodes:x,skeletonJoints:y,skeletonLabels:b,parentNode:h,bindShapeMatrix:Ec(p[0],h,s,r.nodes,m)})}if(r.skins=i,r.nodes)for(let d of r.nodes)d.skin!==void 0&&(d.skin=n[d.skin])}function Ec(t,e,r,s,o){if(t===void 0||!s)return;tt.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let l=s[c];l&&(l.position?Nt.fromArray(l.position):Nt.set(0,0,0),l.rotation?Ut.fromArray(l.rotation):Ut.set(0,0,0,1),tt.premultiply(Mc.compose(Nt,Ut,l.scale?os.fromArray(l.scale):Ac)))}tt.multiply(Rc.fromArray(o));let i=tt.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(i[c]-(c%5===0?1:0))<Fc;if(n)return;let a=tt.determinant();if(!(a===0||!Number.isFinite(a)))return tt.decompose(Nt,Ut,os),tt.compose(Nt,Ut,os),new Float32Array(tt.elements)}function Ei(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function Lc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(o=>{e[o]=s})}),e}function Oi(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let o=t?.[e],i=o?.mesh!==void 0;if(!i&&o?.children){for(let n of o.children)if(Oi(t,n,r)){i=!0;break}}return r.set(e,i),i}function Oc(t,e){let r=new Set(t),s;for(let o of t){let i=e[o];if(r.has(i))continue;let n=[];for(let a=i;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function Vc(t,e,r,s){let o=t;for(let i=t;i!==-1;i=e[i]){let n=r?.[i];(n?.mesh!==void 0&&n.skin!==void 0||s?.[i]?.isJoint)&&(o=e[i])}return o}function Nc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let o=new Map,i=n=>{if(o.has(n))return o.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return o.set(n,a),a};return Array.from(s).sort((n,a)=>i(n)-i(a))}var Uc={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Ni(t,e,r){t.textures&&t.textures.forEach((s,o)=>{let i=e[s.source],n={...Uc,...t.samplers?.[s.sampler]},a=i.source.style;a.addressModeU=Vi(n.wrapS),a.addressModeV=Vi(n.wrapT),a.magFilter=Gc(n.magFilter),a.minFilter=zc(n.minFilter),i.source.autoGenerateMipmaps=!(i.source instanceof ar)&&Hc(n.minFilter),r.textures[o]=i,s.name&&(r.texture[s.name]=i)})}function Vi(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Gc(t){return t===9728?"nearest":"linear"}function zc(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function Hc(t){return t!==9728&&t!==9729}async function Dr(t,e=[],r=[]){let s={};Ai(t,s),Fi(t,s),ki(t,s),ui(t,s);let o=new vr(s);return di(t,e,o),Li(t,e,s),Ni(t,r,o),await Ri(t,e,o),Pi(t,o),o}function Ui(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),o=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let i,n=[],a=12;for(;a<o;){let c=e.getUint32(a,!0),l=e.getUint32(a+4,!0);if(a+=8,l===1313821514){let d=new TextDecoder().decode(new Uint8Array(t,a,c));i=JSON.parse(d)}else if(l===5130562){let d=t.slice(a,a+c);n.push(d)}a+=c}if(!i)throw new Error("GLB file contains no JSON chunk");return{json:i,buffers:n}}var Gi;er.register({clear:()=>{Gi=void 0}});async function Sr(t,e,r,s){let o=t.images??[],i=[],n=[],a=Array.from(await Kc(t,s),async([l,d])=>{let h=o[l];if(h.uri){let u=h.uri.startsWith("data:")?h.uri:e+h.uri;i.push(u),n[l]=await s.load({src:u,parser:d})}else if(h.bufferView!==void 0){let u=await Wc(h.bufferView,h.mimeType,t,await r);i.push(u);try{n[l]=await s.load({src:u,parser:d})}finally{URL.revokeObjectURL(u)}}}),c=(await Promise.allSettled([...a,r])).find(l=>l.status==="rejected");if(c)throw await s.unload(i),c.reason;return{textures:n,urls:i}}var qc=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function Kc(t,e){let r=new Map,s=t.textures??[],o={KHR_texture_basisu:e.parsers.some(i=>i.id==="ktx2"),EXT_texture_avif:s.some(i=>i.extensions?.EXT_texture_avif)&&await(Gi??=js.test()),EXT_texture_webp:!0};return s.forEach((i,n)=>{let a=i.extensions??{},c=qc.find(({name:l})=>o[l]&&a[l]);if(c)i.source=a[c.name].source,r.set(i.source,c.parser);else if(i.source!==void 0)r.set(i.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function Wc(t,e,r,s){let o=r.bufferViews[t],i=s[o.buffer],n=new Blob([new Uint8Array(i,o.byteOffset||0,o.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var zi={extension:{type:ve.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return nr(t,"model/gltf-binary")||$e(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),o=t.substring(0,t.lastIndexOf("/")+1),{json:i,buffers:n}=Ui(s);jc(i.buffers??[],n),await yr(i,n);let a=await Sr(i,o,n,r),c=await Dr(i,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function jc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||X(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var Hi={extension:{type:ve.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return nr(t,"model/gltf+json")||$e(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),o=t.substring(0,t.lastIndexOf("/")+1),i=(s.buffers||[]).map(async l=>{if(l.uri){if(l.uri.startsWith("data:"))return await(await fetch(l.uri)).arrayBuffer();let d=o+l.uri;return await(await fetch(d)).arrayBuffer()}if(l.extensions?.EXT_meshopt_compression?.fallback===!0||l.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(i).then(async l=>(await yr(s,l),l)),a=await Sr(s,o,n,r),c=await Dr(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var Ki=new Float32Array(1),$c=new Uint32Array(Ki.buffer);function is(t,e){if(!(t>0))return 0;Ki[0]=Math.min(t,vo);let r=$c[0],s=(r>>>23&255)-112;if(s<=0)return 0;let o=23-e;return(s<<e|r>>>o&(1<<e)-1)+(r>>>o-1&1)}function Yc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function Xc(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let o=0;o<r;o++){let i=(s*2*e+o*2)*3,n=i+e*3,a=(s*r+o)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[i+c]+t[i+3+c]+t[n+c]+t[n+3+c])}}function qi(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(is(t[s*3],6)|is(t[s*3+1],6)<<11|is(t[s*3+2],5)<<22)>>>0;return r}function Wi(t,e,r){let{width:s,height:o,data:i}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let f=0;f<6;f++){for(let g=0;g<e;g++){let x=(g+.5)/e*2-1;for(let y=0;y<e;y++){let b=(y+.5)/e*2-1;Yc(f,b,x,n);let D=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),T=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,k=(.5-Math.asin(n[1]/D)/Math.PI)*o-.5,B=Math.floor(T),_=Math.max(0,Math.floor(k)),C=T-B,S=Math.min(1,Math.max(0,k-_)),M=(B%s+s)%s,P=(M+1)%s,W=Math.min(_,o-1)*s,R=Math.min(_+1,o-1)*s,F=(g*e+y)*3;for(let O=0;O<3;O++){let z=i[(W+M)*3+O]*(1-C)+i[(W+P)*3+O]*C,$=i[(R+M)*3+O]*(1-C)+i[(R+P)*3+O]*C;a[F+O]=z*(1-S)+$*S}}}let v=[qi(a,e*e)];for(let g=e;g>1;g>>=1)Xc(a,g),v.push(qi(a,(g>>1)**2));c.push(new ar({resource:v,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[l,d,h,u,m,p]=c;return Re.from({faces:{right:l,left:d,top:h,bottom:u,front:m,back:p},label:r,mipLevelCount:l.mipLevelCount})}var Qc=new TextDecoder("latin1");function ji(t){let e=new Uint8Array(t),r=0,s=()=>{let h=r;for(;r<e.length&&e[r]!==10;)r++;let u=Qc.decode(e.subarray(h,r));return r++,u};for(let h=s();h!=="";h=s())if(h.startsWith("FORMAT=")&&h!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${h.slice(7)}"; only 32-bit_rle_rgbe is read.`);let o=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!o)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let i=Number(o[1]),n=Number(o[2]),a=new Float32Array(n*i*3),c=new Uint8Array(n*4),l=n>=8&&n<32768,d=new Float64Array(256);for(let h=1;h<256;h++)d[h]=2**(h-136);for(let h=0;h<i;h++){if(l&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let p=0;for(;p<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=e[r++];if(f>128){f-=128;let v=e[r++];for(let g=0;g<f;g++)c[p++*4+m]=v}else for(let v=0;v<f;v++)c[p++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let u=h*n*3;for(let m=0;m<n;m++){let p=d[c[m*4+3]];a[u]=(c[m*4]+.5)*p,a[u+1]=(c[m*4+1]+.5)*p,a[u+2]=(c[m*4+2]+.5)*p,u+=3}}return{width:n,height:i,data:a}}function Zc(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var $i={extension:{type:ve.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return $e(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=ji(await r.arrayBuffer()),o=e?.data?.faceSize??Zc(s.width);return Wi(s,o,or.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var Yi=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var Xi=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let o=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(o,o+e-1),r.storeBuffer.writesSpheres)for(let i=t,n=t+e;i<n;i++)r._writeSlotSphere(i)}destroy(){this._batch=null}};var Qi=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var Zi=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var Ir=0;function Ji(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var Jc={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},en=0,tn=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++en;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)yt.prototype.unload.call(r);else Ji(t),Ir++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Qi;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)Et.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,o=e.buffers;for(let n=0;n<o.length;n++){let a=this._capture(o[n],e,!0);a&&s.push(a)}if(!r)return;let i=r._textures;for(let n=0;n<i.length;n++){if(Et.has(i[n]))continue;let a=this._capture(i[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let i=this.bodyCount;i<this.count&&!s;i++){let n=this.commands[i];s=n!==t&&n.geometry===r&&n.captures.length>0}let o=s||r._captureTick===this.captureTick;for(let i=0;i<e.length;i++){let n=e[i];if(--n.tailOwners>0||n.generation===this.captureTick){if(!o&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==Ir&&(t._lastTextureDirtyId=Ir,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof hr)return;let s=r?-1:this.captureTick,o=this._captures.get(t);return o===void 0?(o=new Zi(t,s,e),this._captures.set(t,o),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&o.generation!==s&&(o.generation=s,o.geometries&&(o.geometries.length=0)),e&&o.geometries&&!o.geometries.includes(e)&&o.geometries.push(e)),r&&o.tailOwners++,o}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),Ji(t)&&Ir++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++en,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:o}=r,i=Jc;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let l=this.commands[n];l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=o,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),i.geometry=l.geometry,i.shader=l.shader,i.state=l.state,i.topology=l.topology,i.size=s[a],i.instanceCount=c,i.start=s[a+2],i.baseVertex=s[a+3],i.firstInstance=s[a+4],t.draw(i)}i.geometry=null,i.shader=null,i.state=null}replay(t,e,r,s,o=0,i=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=o;c<i;c++){let l=this.commands[c];if(l.dead){l.leftOut=!0;continue}l.shader.groups[0]=l.globalBindGroup,l.shader.groups[1]=a,l.batchBindGroup&&(l.shader.groups[2]=l.batchBindGroup),t.drawIndirect({geometry:l.geometry,shader:l.shader,state:l.state,topology:l.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var el=/^[A-Za-z][A-Za-z0-9_]*$/,rn=["vec4<f32>","vec4<u32>","vec4<i32>"];function sn(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!el.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!rn.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${rn.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=uo(r),o=new Uint32Array(s.size/4),i=new Float32Array(o.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:l,value:d}=t[a.name],h=l==="vec4<f32>"?i:o;n[a.name]=c;for(let u=0;u<4;u++)h[c+u]=d[u]}return{struct:r,offsets:n,stride:o.length,defaults:o,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var tl=()=>{},on=class extends bo{layout;constructor(t,e,r){let s=sn(t),o=e+r;super({stride:s.stride,initialSize:o,indexKey:"_instanceStoreIndex",copier:tl}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},o);let{defaults:i,stride:n}=s,a=this.u32Data;for(let c=e;c<o;c++)a.set(i,c*n)}};var nn=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let o=this.renderableIndices[s],i=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=o,this._sortKeys[e]=i,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,o=this._sortKeys,i=this.renderableIndices;for(let n=0;n<e;n++)o[n]=t(s[i[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,o=this.indices,i=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];o[n]=s[a],i[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,o=this._sortedKeys;for(let a=0;a<e;a++)o[a]=t(r[s[a]]);let i=e*32,n=0;for(let a=1;a<e;a++){let c=o[a];if(o[a-1]<=c)continue;let l=s[a],d=a-1;do o[d+1]=o[d],s[d+1]=s[d],d--;while(d>=0&&o[d]>c);if(o[d+1]=c,s[d+1]=l,n+=a-1-d,n>i)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,o=this._localIndices,i=0;for(let p=0;p<this._pendingCount;p++){let f=this._uidToLocal.get(this._pending[p]);if(f===void 0)continue;let v=r[f];(s[v]&2)!==0&&(s[v]&=-3,o[i++]=f)}i>1&&o.subarray(0,i).sort((p,f)=>e[p]-e[f]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,l=this._mergeIndices,d=this._mergeKeys,h=0,u=0,m=0;for(;;){for(;h<c&&(s[n[h]]&1)!==0;)h++;if(h<c&&(u===i||a[h]<=e[o[u]]))l[m]=n[h],d[m++]=a[h++];else if(u<i){let p=o[u++];l[m]=r[p],d[m++]=e[p]}else break}return m!==t?!1:(this.indices=l,this._mergeIndices=n,this._sortedKeys=d,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var ns=new Uint32Array(0),as=new Uint32Array(0),Br=-1,an=-2,cs=64,rl=60;function cn(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var ln=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new tn;drawData=new Co;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new nn(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new Do(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<rl))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,o=this.view.count,i=e+cs;this._memberCounts.length<i&&(this._memberCounts=new Uint32Array(i*2),this._left=new Uint8Array(i*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(Br);for(let c=0;c<e;c++){let l=r[c*5+4],d=c+1<e?r[(c+1)*5+4]:o;n[c]=d-l;for(let h=l;h<d;h++){let u=s[h];u>=a.length&&(a=this._growRows(u+1)),a[u]=c}}this._recordCount=o,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(Br);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=Br,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,o=this._rowCommand,i=this._firstEdited,n=0;for(let _=0;_<this._joiningCount;_++){let C=e[s[_]];if(!C||(C._lastRenderPass&r)===0)continue;let S=C._storeIndex;if(S>=o.length&&(o=this._growRows(S+1)),o[S]!==Br)continue;let M=C._passCache[r];if(!M)return!1;let P=this._find(C,M);if(P<0&&(P=this._record(C,M),P<0))return!1;this._memberCounts[P]++===0&&P<this.commandList.bodyCount&&this._deadCount--,o[S]=an-P,s[n++]=S,P<i&&(i=P)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,l=this._memberCounts,d=a.count;for(;a.count>c&&l[a.count-1]===0;)a.count--;let h=a.count;if(i===1/0)return!0;i>h&&(i=h);let u=t.count;ns.length<u&&(ns=new Uint32Array(Math.ceil(u*1.5))),as.length<h&&(as=new Uint32Array(h*2));let m=ns,p=as,f=this.records,v=this._recordCount,g=a.commands,x=this.drawData.drawCalls,y=this._left,b=x[i*5+4],D=b,T=!1;for(let _=i;_<h;_++){let C=g[_],S=l[_],M=x[_*5+4],P=_+1<d?x[(_+1)*5+4]:v;if(x[_*5+4]=D,x[_*5+1]=S,y[_]===0)for(let W=M;W<P;W++)m[D++]=f[W];else{y[_]=0;for(let W=M;W<P;W++){let R=f[W];o[R]>=0&&(m[D++]=R)}}p[_]=D,D=x[_*5+4]+S,C.leftOut&&S>0&&_<c&&(T=!0,C.leftOut=!1),C.dead=S===0}if(D!==u)return!1;for(let _=0;_<n;_++){let C=s[_],S=an-o[C];o[C]=S,m[p[S]++]=C}let k=m.subarray(b,u),B=this.glData;if(B.indexStaging){let _=B.indexTexture;_.ensureCapacity(u),f.length<_.data.length&&(B.indexStaging=new Uint32Array(_.data.length),B.indexStaging.set(f.subarray(0,b))),B.indexStaging.set(k,b),B.lastVisibilityDirtyId=-1}else{if(u>b){let _=this.gpuData.instanceBuffer,C=_.ensureSize(u);C!==f&&C.set(f.subarray(0,b)),C.set(k,b),_.upload(u,C!==f?0:b)}T&&this.gpuData.bundleDirtyId++}return this._recordCount=u,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,o=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let i=cn(e.batchKey,o)&s;;i=i+1&s){let n=r[i];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+cs)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],o=cn(s.batchKey,s.textureSetId)&r;for(;e[o]!==0;)o=o+1&r;e[o]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,o=s.commands[t];if(r.batchKey!==o.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let i=e.geometry._geometryAtlasAllocation;if(o.geometry!==(i?i.atlas.geometry:e.geometry))return!1;if(i){let a=this.drawData.drawCalls;if(a[t*5]!==i.indexCount||a[t*5+2]!==i.firstIndex)return!1}let n=o.batchBindGroup;return n?o.merged?o.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,o=r.bodyCount;for(;o<r.count&&this._memberCounts[o]>0;)o++;if(o===r.count){if(o-r.bodyCount===cs)return-1;r.next(),this._memberCounts[o]=0,this.drawData.ensureCapacity(o+1)[o*5+4]=this._recordCount}let i=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,l=c?c.atlas.geometry:t.geometry,d=s[o];r.captureTail(d,l,n?a:null),d.geometry=l,d.shader=e.shader,d.globalBindGroup=s[0].globalBindGroup,d.batchBindGroup=n?i?a._getMergedBindGroup():a._getBindGroup():void 0,d.state=Zs(e.batchKey,e.state),d.topology=e.topology,d.batchKey=e.batchKey,d.textureSetId=n?a._textureSetId:0,d.merged=n&&i,d.dead=!1,d.leftOut=!1;let h=this.drawData.drawCalls;return h[o*5]=c?c.indexCount:l.indexCount||l.indexBuffer.data.length,h[o*5+2]=c?c.firstIndex:0,h[o*5+3]=c&&!i?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(o),this._quietFrames=0,o}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var sl=new Float32Array(4),hn=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new ie,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let o=this.geometry;if(o===void 0)return t.makeEmpty();r=sl,s=0,wo(r,0,e.data,this._storeIndex*24,o,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var ol=0,dn=new Q,il={worldTransform:dn,_worldVisible:1},Pr=class{uid=++ol;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??il,this.storeBuffer=new To;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let o=[],i=new Uint32Array(r);for(let n=0;n<r;n++)o.push(new hn(n,this._baseIndex+n,this)),i[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=o,this._dirtyIndices=i,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new on(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(dn)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,o=e*12;r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2],r[o+3]=s[3],r[o+4]=s[4],r[o+5]=s[5],r[o+6]=s[6],r[o+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,o=e.elements64,i=r*12;s[i]=o[0],s[i+1]=o[1],s[i+2]=o[2],s[i+3]=o[3],s[i+4]=o[4],s[i+5]=o[5],s[i+6]=o[6],s[i+7]=o[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new Xi(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new Yi(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,o,i){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let u=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${u}`)}let{layout:c}=n,l=this._baseIndex+t,d=l*c.stride+a,h=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;h[d]=r,h[d+1]=s,h[d+2]=o,h[d+3]=i,n.markDirty(l)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,o=e&~s,i=s&~e,n=i;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=o;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new ln({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,o|i&&(this._editsPending=!0),o&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let o=r[s];if(o===null)continue;let i=o._storeIndex,n=o.geometry;i<0||n===void 0||t.writeBoundingSphere(i,e,i*24,n,o._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var un=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(jr(e*12))}get buffer(){return this._buffer??=new hr({data:this.data,usage:Ie.STORAGE|Ie.COPY_DST|Ie.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new qs({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=$r(this.data.length);return this._textureSource=new Os({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new ee({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&ho(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=jr(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:o,height:i}=$r(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==o||this._textureSource.height!==i)&&this._textureSource.resize(o,i),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var mn=.01,fn=t=>t>0?t*t:0,pn=t=>{let e=t>mn?t:mn,r=e*e;return r*r},gn=(t,e,r)=>{let s=-r[8],o=-r[9],i=-r[10],n=1/Math.sqrt(s*s+o*o+i*i);t[e+8]=s*n,t[e+9]=o*n,t[e+10]=i*n},nl=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],Ze(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,gn(e,r,s);else if(t.type==="point"){e[r+3]=1;let o=t;e[r+7]=fn(o.range),e[r+15]=pn(o.radius)}else if(t.type==="spot"){e[r+3]=2;let o=t;e[r+7]=fn(o.range),e[r+15]=pn(o.radius),gn(e,r,s);let i=o.coneAngle*Qt;e[r+11]=Math.cos(i),e[r+12]=Math.cos(i*(1-o.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=Po(t)},_n=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){nl(t,this.data,this._count*16),this._count++}};var xn={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function yn(t,e,r){let s,o=1/0;if(r.type===Me.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,o=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let i=0;for(let n=0;n<e.length;n++){let a=xn[e[n].format];a&&(i=Math.ceil(i/a[1])*a[1]+a[0])}if(i>o){let n=e.map((a,c)=>{let{label:l,format:d}=a;return`${l??`attachment ${c}`} (${d}, ${xn[d]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${i} bytes per pixel for its colour textures, over WebGPU's limit of ${o}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var vn=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var bn=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new Hs(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var kr="depth24plus-stencil8",al=new _t,cl={target:null,flipY:!1,frame:null},ls={},hs=[{texture:ee.EMPTY.source}],ds={texture:ee.EMPTY.source},Mr={target:null,viewport:new _t,colorSource:null,depthSource:null};function us(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var wn=class{_resources=[];_passes=[];_builder;_renderTargetCache=new bn;_defaultCacheKey={colors:[{texture:ee.EMPTY.source}],depth:{texture:ee.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&Ot(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:je.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Js(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new vn(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&eo(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:kr,label:"cameraTargetDepth"},o=i=>{let{frame:n,source:a}=t.renderTexture;return i.width=Math.max(1,Math.round(n.width*a.resolution)),i.height=Math.max(1,Math.round(n.height*a.resolution)),i};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,o(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,o(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],o=this._resources[(r?.depth??this.sceneDepth)._id],i=this._liveSource(s,e),n=this._liveSource(o,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==i||a.depthSource!==n){i&&(hs[0].texture=i),n&&(ds.texture=n),ls.colors=i?hs:void 0,ls.depth=n?ds:void 0;let l=this._renderTargetCache.get(ls);hs[0].texture=ee.EMPTY.source,ds.texture=ee.EMPTY.source,a===null?(a={target:l,viewport:new _t,colorSource:i,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=l,a.colorSource=i,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(o.kind==="transient"?o.texture:null);return c?us(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=rr.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let o=r.defaultTarget.colorTexture.source.resolution,i=t.width??r.viewport.width/o,n=t.height??r.viewport.height/o;return s.width=Math.max(1,Math.round(i*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),o={width:0,height:0,format:kr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(o.scaleMode=s),e.antialias&&(o.antialias=!0),i=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,i,o),o.format=e.format??(r?kr:i.defaultTarget.colorTexture.source.format??"bgra8unorm"),o}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];o.dependsOn.length=0,o.isAnchored=o.record.hasSideEffect,o.attachments=null,o.colorHandles.length=0,o.depthHandle=null,o.sampleAccesses.length=0,o.lastSampleSourceUids.length=0,o.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let o=this._passes[s],i=o.record.accesses,n=!1,a=!1;for(let l=0;l<i.length;l++){let d=i[l],h=d.handle._id;if(d.mode==="write_attachment"||d.mode==="produce"){let u=t[h]??(t[h]=[]),m=u[u.length-1];m&&m!==o&&!o.dependsOn.includes(m)&&o.dependsOn.push(m),u.push(o),(this._resources[h].kind==="imported"||this._cameraTargetColors.has(h))&&(o.isAnchored=!0)}else{for(let m=0;m<i.length;m++){let p=i[m];if(m!==l&&(p.mode==="write_attachment"||p.mode==="produce")&&p.handle._id===h)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" both writes and reads (mode=${d.mode}) the same resource (id ${h}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let u=t[h];if(u)for(let m=0;m<u.length;m++){let p=u[m];p!==o&&!o.dependsOn.includes(p)&&o.dependsOn.push(p)}d.mode==="sample"&&(o.sampleAccesses.push(d),o.lastSampleSourceUids.push(-1),d.handle._kind==="depth"&&this._resources[h].kind==="transient"&&this._ensureDepthResolve(d.handle))}if(d.mode==="write_attachment")n=!0,d.handle._kind==="color"?o.colorHandles.push(d.handle):o.depthHandle=d.handle;else if(d.mode==="read_attachment")n=!0,o.depthHandle=d.handle,a=!0;else continue;this._resources[h].kind==="transient"&&(e[h]??=o)}if(!n)continue;let c={};if(o.colorHandles.length>0){let l=[];for(let d=0;d<o.colorHandles.length;d++)l.push({texture:ee.EMPTY.source});c.colors=l}o.depthHandle!==null&&(c.depth={texture:ee.EMPTY.source},a&&(c.depthReadOnly=!0)),o.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];for(let i=0;i<o.sampleAccesses.length;i++){let n=o.sampleAccesses[i],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let p=this._passes[m];(p.pass.condition?.(t)??!0)&&(p.candidateTick=e,r.push(p))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let m=0;m<r.length;m++){let p=r[m];p.isAnchored&&(p.neededTick=e,s.push(p))}for(;s.length>0;){let m=s.pop().dependsOn;for(let p=0;p<m.length;p++){let f=m[p];f.candidateTick!==e||f.neededTick===e||(f.neededTick=e,s.push(f))}}for(let m=0;m<this._passes.length;m++){let p=this._passes[m];p.neededTick===e&&this._activePasses.push(p)}let o=this._activePasses.length;for(;this._acquireAt.length<o;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<o;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let i=this._resources.length;this._firstUseByResId.length<i&&(this._firstUseByResId=new Int32Array(i),this._lastUseByResId=new Int32Array(i),this._firstWriterByResId=new Int32Array(i),this._lastWriterByResId=new Int32Array(i),this._lastWrittenHandleByResId.length=i,this._depthResolvedAtByResId=new Int32Array(i));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,l=this._lastWriterByResId,d=this._lastWrittenHandleByResId,h=this._depthResolvedAtByResId;n.fill(-1,0,i),a.fill(-1,0,i),c.fill(-1,0,i),l.fill(-1,0,i),h.fill(-1,0,i);for(let m=0;m<o;m++){let p=this._activePasses[m].record.accesses;for(let f=0;f<p.length;f++){let v=p[f],g=v.handle._id,x=this._resources[g];if(x.kind==="transient"&&(n[g]===-1&&(n[g]=m),a[g]=m),v.mode==="write_attachment"||v.mode==="produce")c[g]===-1&&(c[g]=m),l[g]=m,x.type==="color"&&(d[g]=v.handle);else if(v.mode==="sample"&&v.handle._kind==="depth"&&x.kind==="transient"&&l[g]!==-1&&x.describe(t).antialias){let y=l[g],b=this._depthResolveByResId[g]._id;h[g]!==y&&(h[g]=y,this._activePasses[y].depthResolves.push(v.handle),n[b]===-1&&(n[b]=y)),a[b]=m}else v.mode==="sample"&&v.handle._kind==="color"&&x.kind==="transient"&&l[g]!==-1&&!this._activePasses[l[g]].resolvesColor&&x.describe(t).antialias&&(this._activePasses[l[g]].resolvesColor=!0)}}for(let m=0;m<i;m++){let p=n[m];p!==-1&&(this._acquireAt[p].push(m),this._releaseAt[a[m]].push(m));let f=l[m];f!==-1&&this._resources[m].type==="color"&&this._activePasses[f].finishedColors.push(d[m])}let u=this._camerasSeen;u.clear();for(let m=o-1;m>=0;m--){let p=this._activePasses[m],f=p.pass.camera;if(!f?.renderTexture||u.has(f))continue;let v=this._cameraTarget(f);l[v.color._id]===m&&(u.add(f),p.copyCameras.push(f),p.finishedColors.push(v.texture))}}prepareCameras(t){Yr(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(Mo(r,t),Yr(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),o=s.target,i=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,i),c=a!==(e.type===Me.WEBGL);t.defaultFrontFaceInverted=a;for(let l=0;l<this._activePasses.length;l++)this._activePasses[l].pass.prepare?.(t);for(let l=0;l<this._activePasses.length;l++){let d=this._activePasses[l],{pass:h}=d,u=this._acquireAt[l];for(let _=0;_<u.length;_++){let C=this._resources[u[_]],S=C.describe(t),M=rr.getOptimalTexture(S);S.label&&(M.source.label=S.label),C.texture=M}let{target:m,flipY:p,frame:f}=this._resolveTarget(d,l,t,c,i);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=o,n.clear=je.NONE,n.frame=dt(t.view3d.camera).frame,n.flipY=i,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let _=this._resolveClear(d,l);if(n.target=m,n.clear=_,n.frame=f??void 0,n.flipY=p,e.renderTarget.bind(n),(_&je.DEPTH)!==0&&d.depthHandle!==null&&d.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,f){let C=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=us(f,C,al)}}let v=d.sampleAccesses,g=d.lastSampleSourceUids;for(let _=0;_<v.length;_++){let C=v[_],S=C.binding,M=C.handle;M._kind==="depth"&&this._depthResolvedAtByResId[M._id]!==-1&&(M=this._depthResolveByResId[M._id]);let P=this._bindResource(M,t);S.group.setResource(P,S.slot),S.styleSlot!==void 0&&S.group.setResource(P.style,S.styleSlot);let W=P,R=W?.source?.uid??W?.uid??-1;if(R!==g[_]&&(g[_]=R,e.type===Me.WEBGPU&&h.bit!==void 0)){let F=t.view3d._meshBatches;for(let O=0;O<F.length;O++){let z=F[O].drawLists[h.bit];z&&z.gpuData.bundleDirtyId++}}}let x=m!==null&&h.camera&&h.camera!==t.view3d.camera?h.camera:null,y=x&&ko(x,t,t.activeViewport,this.resolution);if(x===null)h.render(t);else if(y){let _=t.activeViewport;r.setViewport(y),t.activeViewport=y,h.render(t),t.activeViewport=_,r.setViewport(_)}let b=d.depthResolves;for(let _=0;_<b.length;_++)this._resolveDepth(d,b[_],m,r,t);let D=b.length>0;!D&&d.resolvesColor&&(r.resolveColor(),D=!0);let T=d.copyCameras;for(let _=0;_<T.length;_++){let C=T[_],S=C.renderTexture,M=this._drawTarget(C,t),P=S.source.format;this._cameraTargetFormat(C)===P?r.copyColor(M,S,t):(!D&&M.target.colorTexture.source.antialias&&(r.resolveColor(),D=!0),r.outputColor(M,S,t,Ot(P)?null:t.view3d.toneMapping))}let k=d.finishedColors;for(let _=0;_<k.length;_++){let C=k[_],S=this.getTexture(C,t).source;!D&&S.antialias&&this._resources[C._id].kind==="transient"&&!this._cameraTargetColors.has(C._id)&&(r.resolveColor(),D=!0),S.autoGenerateMipmaps&&r.generateMips(C,t)}let B=this._releaseAt[l];for(let _=0;_<B.length;_++){let C=this._resources[B[_]];rr.returnTexture(C.texture),C.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new Ks(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof ee)return s;let o=s.source;return(!r.cachedTexture||r.cachedTexture.source!==o)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new ee({source:o})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let o=[];for(let i=0;i<s.colorHandles.length;i++){let n=this._resources[s.colorHandles[i]._id];o.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}yn(s.pass.name,o,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:kr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",o=>{let i=r.describe(o);return s.width=i.width,s.height=i.height,s.format=i.format,s.label??=`${i.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,o){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:i,source:n}=this.getTexture(e,o),a=this.getTexture(this._depthResolveByResId[e._id],o);Mr.target=r,us(i,n.resolution,Mr.viewport),s.copyDepth(Mr,a,o),Mr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,o){let i=cl,n=t.attachments;if(n===null)return i.target=null,i.flipY=o,i.frame=null,i;let a=t.colorHandles,c=!1,l=null,d=o;if(n.colors)for(let h=0;h<a.length;h++){let u=a[h]._id,m=this._resources[u],p=this._attachmentSource(m,r);l===null&&m.kind==="transient"&&(l=m.texture.frame,d=this._cameraTargetColors.has(u)?o:s),n.colors[h].texture!==p&&(n.colors[h].texture=p,c=!0)}if(t.depthHandle!==null){let h=this._resources[t.depthHandle._id],u=this._attachmentSource(h,r);l===null&&h.kind==="transient"&&(l=h.texture.frame,d=s),n.depth.texture!==u&&(n.depth.texture=u,c=!0)}return i.flipY=d,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),i.target=t.cachedTarget,n.colors&&i.target!==r.defaultTarget&&this._setColorAttachments(i.target,t,e),i.frame=l,i}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:o}=this.getTexture(t,e),i=.5/o.pixelWidth,n=.5/o.pixelHeight;r[0]=i,r[1]=n,r[2]=s.width/o.pixelWidth-i,r[3]=s.height/o.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,o=s.length>1;for(let i=0;i<s.length;i++){let n=s[i],a=e.colorHandles[i]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),o){let l=this._effectiveLoadOp(a,r);n.loadOp!==l&&(n.loadOp=l)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,o=!1;for(let i=0;i<r.length;i++){let n=r[i];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(o=!0))}return s&&o?je.ALL:s?je.COLOR:o?je.DEPTH:je.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,o=r?r.uid:-1,i=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&o!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(i||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=ee.EMPTY.source,this._defaultCacheKey.depth.texture=ee.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=o,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let o=s.binding,i=s.handle._kind==="depth"?lr:ee.EMPTY.source;o.group.setResource(i,o.slot),o.styleSlot!==void 0&&o.group.setResource(ee.EMPTY.source.style,o.styleSlot)}}}};var Tn={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},ms={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},Cn=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,Dn={vertex:Cn,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},Sn={vertex:Cn,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function In(){let e=[],r=s=>{let o=[0,1,2,0,2,3];for(let i=0;i<o.length;i++){let n=s[o[i]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new yt({attributes:{aPosition:e}})}function Bn(){let t=new ir;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var Pn=`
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
`,ll={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Pn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:Dn},hl={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Pn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:Sn},kn=class extends _e{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:U.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=In(),this._state=Bn(),this._cubeBindGroup=new xt({uCube:Lt.source,uCubeSampler:Lt.source.style}),this._gradientUniforms=new We({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new xt({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,o,i,n=null;r instanceof Re?(s=Tn,n=_o(!Ot(r.source.format)),o=ll,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),i=this._cubeBindGroup):(s=ms,o=hl,typeof r=="number"?(Ze(this._skyColor,0,be.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):Ro(r,this._skyColor,this._groundColor,this._up),i=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,o),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===ms&&(this._cubeBindGroup.setResource(Lt.source,"uCube"),this._cubeBindGroup.setResource(Lt.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=dt(this.camera??e.camera).bindGroup,this._shader.groups[2]=i,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var rt=class extends _e{_forward;cullResults=new Ao;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&U.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var Mn=class extends rt{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:U.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var Rn=class extends _e{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:U.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var An=class extends _e{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:U.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===Me.WEBGL&&!r.backBuffer.useBackBuffer&&Ae(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var Fn=class extends _e{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:U.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var En=class extends rt{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:U.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Ln=class extends rt{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:U.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var On=class extends rt{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:U.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var Vn={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var fs={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var Nn={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var Un={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var Gn={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var zn={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var Hn=24;function dl(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var qn=class{data=new Float32Array(Bo*Hn);_count=0;get count(){return this._count}reset(){this._count=0}add(t){dl(t,this.data,this._count*Hn),this._count++}};var ul=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Kn(t,e){return e==="rgba8unorm"&&t.type===Me.WEBGL?!1:ul.has(e)}var mt=class Wn{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new H,this.direction=r!==void 0?r:new H(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new Wn().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new H,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new H;let s=e.x-this.origin.x,o=e.y-this.origin.y,i=e.z-this.origin.z,n=s*this.direction.x+o*this.direction.y+i*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,i=r*this.direction.x+s*this.direction.y+o*this.direction.z;if(i<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*i,a=this.origin.y+this.direction.y*i,c=this.origin.z+this.direction.z*i,l=n-e.x,d=a-e.y,h=c-e.z;return l*l+d*d+h*h}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,o=e.center.z-this.origin.z,i=r*this.direction.x+s*this.direction.y+o*this.direction.z,n=r*r+s*s+o*o-i*i,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),l=i-c,d=i+c;return d<0?-1:l<0?d:l}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new H,r.copyFrom(this.origin)):null;let o=-e.distanceToPoint(this.origin)/s;return o<0?null:this.at(o,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,o=1/this.direction.z,i=this.origin,n,a,c,l,d,h;return r>=0?(n=(e.min.x-i.x)*r,a=(e.max.x-i.x)*r):(n=(e.max.x-i.x)*r,a=(e.min.x-i.x)*r),s>=0?(c=(e.min.y-i.y)*s,l=(e.max.y-i.y)*s):(c=(e.max.y-i.y)*s,l=(e.min.y-i.y)*s),n>l||c>a||((c>n||Number.isNaN(n))&&(n=c),(l<a||Number.isNaN(a))&&(a=l),o>=0?(d=(e.min.z-i.z)*o,h=(e.max.z-i.z)*o):(d=(e.max.z-i.z)*o,h=(e.min.z-i.z)*o),n>h||d>a)||((d>n||Number.isNaN(n))&&(n=d),(h<a||Number.isNaN(a))&&(a=h),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var Tt=class jn{x=0;y=0;static get shared(){return ps.x=0,ps.y=0,ps}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new jn(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=Hr(this.x,e.x,r.x),s.y=Hr(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,o=this.y,i=e.elements;return r.x=i[0]*s+i[3]*o+i[6],r.y=i[1]*s+i[4]*o+i[7],r}rotate(e,r=this){let s=Math.cos(e),o=Math.sin(e),i=this.x,n=this.y;return r.x=i*s-n*o,r.y=i*o+n*s,r}rotateAround(e,r,s=this){let o=Math.cos(r),i=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*o-a*i+e.x,s.y=n*i+a*o+e.y,s}},ps=new Tt;function $n(){return{point:new H,normal:new H,uv:new Tt,distance:-1,triangleIndex:-1}}function Ct(){return{target:null,point:new H,localPoint:new H,normal:new H,uv:new Tt,distance:-1,triangleIndex:-1}}function Yn(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Xn(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let o=e.bounds3D,i=t.intersectBoxT(o);if(i===-1||i>=s&&!o.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,l=c?c.data:null,d=l?l.length/3:a.length/9,h=t.origin.x,u=t.origin.y,m=t.origin.z,p=t.direction.x,f=t.direction.y,v=t.direction.z,g=s,x=-1,y=0,b=0,D=0,T=0,k=0;for(let C=0;C<d;C++){let S=l?l[C*3]:C*3,M=l?l[C*3+1]:C*3+1,P=l?l[C*3+2]:C*3+2,W=a[S*3],R=a[S*3+1],F=a[S*3+2],O=a[M*3],z=a[M*3+1],$=a[M*3+2],se=a[P*3],ue=a[P*3+1],ze=a[P*3+2],ce=O-W,Ce=z-R,le=$-F,pe=se-W,ge=ue-R,ye=ze-F,V=f*ye-v*ge,me=v*pe-p*ye,at=p*ge-f*pe,K=ce*V+Ce*me+le*at;if(K>-1e-7&&K<1e-7)continue;let q=1/K,He=h-W,ct=u-R,De=m-F,qe=q*(He*V+ct*me+De*at);if(qe<0||qe>1)continue;let jt=ct*le-De*Ce,Mt=De*ce-He*le,Y=He*Ce-ct*ce,Ke=q*(p*jt+f*Mt+v*Y);if(Ke<0||qe+Ke>1)continue;let pt=q*(pe*jt+ge*Mt+ye*Y);pt<1e-7||pt>=g||(g=pt,x=C,y=qe,b=Ke,D=Ce*ye-le*ge,T=le*pe-ce*ye,k=ce*ge-Ce*pe)}if(x<0)return-1;let B=Math.sqrt(D*D+T*T+k*k);B>0?r.normal.set(D/B,T/B,k/B):r.normal.set(0,0,0),r.point.set(h+p*g,u+f*g,m+v*g),r.distance=g,r.triangleIndex=x;let _=e.attributes.aUV?.buffer.data;if(_ instanceof Float32Array&&l){let C=l[x*3],S=l[x*3+1],M=l[x*3+2],P=1-y-b;r.uv.x=_[C*2]*P+_[S*2]*y+_[M*2]*b,r.uv.y=_[C*2+1]*P+_[S*2+1]*y+_[M*2+1]*b}else if(_ instanceof Float32Array){let C=x*3,S=x*3+1,M=x*3+2,P=1-y-b;r.uv.x=_[C*2]*P+_[S*2]*y+_[M*2]*b,r.uv.y=_[C*2+1]*P+_[S*2+1]*y+_[M*2+1]*b}else r.uv.x=y,r.uv.y=b;return g}function Qn(t){if(t instanceof ie){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof fe||t instanceof te){let{min:e,max:r}=t instanceof te?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),o=Math.max(e.y*e.y,r.y*r.y),i=Math.max(e.z*e.z,r.z*r.z);return s+o+i}return t.boundingRadiusSq}function Zn(t,e,r,s=1/0){if(e instanceof fe){let o=t.intersectBoxT(e);return o===-1?-1:(t.at(o,r.point),r.distance=o,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,o)}if(e instanceof ie){let o=t.intersectSphereT(e);return o===-1?-1:(t.at(o,r.point),r.distance=o,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,o)}return e instanceof te?Xn(t,e,r,s):e.raycast(t,r)}var ft={};function Ve(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:ft,hit:Ct(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Jn)),r}var Jn={hit3D:{configurable:!0,get(){let t=Ve(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=Ve(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=Ve(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(Gs.prototype,Jn);var ra=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],ea=200,ml=6e4,sa=Object.create(null);for(let t of[...ra,"mouseover","mouseout","wheel"])t.endsWith("outside")||(sa[t]={onKey:"on"+t,captureKey:t+"capture"});function xe(t,e,r){let s=t,o=t._events[e];if(o)if("fn"in o)o.once&&s.removeListener(e,o.fn,void 0,!0),o.fn.call(o.context,r);else for(let i=0,n=o.length;i<n&&!r.propagationImmediatelyStopped;i++)o[i].once&&s.removeListener(e,o[i].fn,void 0,!0),o[i].fn.call(o[i].context,r)}var fl=0,pl=1,ta=2,gs=3;function Be(t,e){return t[e]}var xs=!1;er.register({clear:()=>{xs=!1}});function _s(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var oa=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=ft;_movePick3D=null;_cursorFallback;_lastHit=Ct();_raycastHit=Ct();_scratchWorldRay=new mt;_scratchGlobal=new Tt;_scratchLocalRay=new mt;_scratchNormalMatrix=new Q;_scratchWorldPoint=new H;_scratchCenter=new H;_scratchHit=$n();_scratchClipRay=new mt;_scratchClipPoint=new H;constructor(t){this._view=t,t.eventMode="static";for(let e of ra)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=ft,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!xs&&sr.defaultEventMode!==void 0&&(xs=!0,sr.defaultEventMode!=="passive"&&X(`The renderer eventMode default ('${sr.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,o=r.height,i=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*o)/o;return i>=0&&i<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let o=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,o)?(e||(this._raycastHit=Ct()),o):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,o=s.pop();o!==t&&(s[r]=o,o._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,o=t.origin.y,i=t.origin.z,n=this._clipVolumeCount>0?++fl:0,a=1/0,c=null,l=null,d=!1;for(let h=0;h<r.length;h++){let u=r[h],m=u._hitVolumeResolved??u._getDefaultHitVolume();if(!m||u._worldVisible===0)continue;let p=u.worldTransform.elements;this._scratchCenter.set(p[12],p[13],p[14]);let f=Qn(m)*u._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>f||n!==0&&!this._passesClipPrefilter(u,t,n))continue;let v=this._toLocalRay(t,u._getInverseWorldTransform());if(Zn(this._scratchLocalRay,m,this._scratchHit,a*v)<0)continue;this._scratchHit.point.applyAffineMatrix4(u.worldTransform,this._scratchWorldPoint);let g=this._scratchWorldPoint.x-s,x=this._scratchWorldPoint.y-o,y=this._scratchWorldPoint.z-i,b=Math.sqrt(g*g+x*x+y*y);if(b>=a)continue;let D=this._resolvePickTarget(u,this._scratchWorldPoint);D&&(a=b,c=D,l=u,d=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(d?(l._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,o=e.elements,i=o[0]*s.x+o[4]*s.y+o[8]*s.z,n=o[1]*s.x+o[5]*s.y+o[9]*s.z,a=o[2]*s.x+o[6]*s.y+o[10]*s.z,c=Math.sqrt(i*i+n*n+a*a)||1,l=1/c;return r.direction.x=i*l,r.direction.y=n*l,r.direction.z=a*l,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,o=t.parent;for(;o;){if(!o._interactiveChildren||o._eventMode==="none"||r&&o._hitVolumeInput!==null&&!this._clipContains(o,e))return null;s===null&&o.isInteractive()&&(s=o),o=o.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let o=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(o!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let i=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);o instanceof fe?s._clipRayHit=i.intersectBoxT(o)!==-1:o instanceof ie?s._clipRayHit=i.intersectSphereT(o)!==-1:o instanceof te?s._clipRayHit=i.intersectBoxT(o.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof fe||r instanceof ie?r.containsPoint(s):r instanceof te?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let o=r.overPath?_s(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,o,null),o){let i=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o),this._emitEnterLeaveWalk(e,o,null,!1,i)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let i=this._emit3DChain(e,"pointerover",r);o&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,o),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),i&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.button??0,i=s.pressPathByButton[o];i?this._releasePath(i):s.heldPressCount++,s.pressPathByButton[o]=r?this._capturePath(r):this._acquirePath(),s.clickToken=ft,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let o=s.overPath?_s(s.overPath):null;if(o!==r){let i=e.pointerType==="mouse"||e.pointerType==="pen";o&&(this._writeFields(e,o,r),this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o),this._isInChain(o,r)||this._emitEnterLeaveWalk(e,o,r,!1,i)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),i&&this._emit3DChain(e,"mouseover",r),(!o||!this._isInChain(r,o))&&this._emitEnterLeaveWalk(e,r,o,!0,i)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,o=!1;this._writeFields(e,r,r),r&&(o=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),o&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let o=e.detail;e.detail=r.clickDetail;let i;try{i=this._emit3DChain(e,t,s)}finally{e.detail=o}i&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let o=t.button??0,i=s?s.pressPathByButton[o]:null;if(!s||!i)return;let n=_s(i);s.pressPathByButton[o]=null,s.heldPressCount--,this._releasePath(i);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,o,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,o=null,i="";s==="touch"?(o="touchendoutside",i="ontouchendoutside"):(s==="mouse"||s==="pen")&&(o=t.button===2?"rightupoutside":"mouseupoutside",i=t.button===2?"onrightupoutside":"onmouseupoutside");let n=Ve(t),a=t,c=a.type,l=t.target,d=t.currentTarget,h=n.target,u=n.currentTarget,m=t.path,p=t.eventPhase,f=t.propagationStopped,v=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=gs,t.target=e,n.target=e;let g=e;try{for(;g&&(r===null||!r.includes(g));)g.isInteractive()&&(t.currentTarget=g,n.currentTarget=g,a.type="pointerupoutside",Be(g,"onpointerupoutside")?.call(g,t),xe(g,"pointerupoutside",t),o&&(a.type=o,Be(g,i)?.call(g,t),xe(g,o,t))),g=g.parent}finally{a.type=c,t.target=l,t.currentTarget=d,n.target=h,n.currentTarget=u,t.path=m,t.eventPhase=p,t.propagationStopped=f,t.propagationImmediatelyStopped=v}return g}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),o=this._clickHistories.get(t);o||(this._sweepClickHistories(s),o=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,o)),o.lastClickTime=s;let i=o.byButton[e];return i||(i=o.byButton[e]={clickCount:0,target:null,timeStamp:0}),i.target===r&&s-i.timeStamp<ea?i.clickCount++:i.clickCount=1,i.target=r,i.timeStamp=s,i.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=ea){let s=r.byButton;for(let o=0;o<s.length;o++){let i=s[o];i&&(i.clickCount=0,i.target=null,i.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:ft},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=ml&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let o=r[s];o&&(this._releasePath(o),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=ft,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=Ve(t);r!==null&&Yn(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let o=Ve(t),i=t,n=i.type,a=t.target,c=t.currentTarget,l=o.currentTarget,d=t.path,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,i.type=e,t.target=r;let{onKey:p,captureKey:f}=sa[e],v=s==null,g=s??this._capturePath(r);t.path=g;let x=!1;try{t.eventPhase=pl;for(let y=0,b=g.length-1;y<b;y++){let D=g[y];if(D.isInteractive()&&(t.currentTarget=D,o.currentTarget=D,Be(D,p)?.call(D,t),xe(D,f,t),t.propagationStopped||t.propagationImmediatelyStopped)){x=!0;break}}if(!x&&r.isInteractive()&&(t.eventPhase=ta,t.currentTarget=r,o.currentTarget=r,Be(r,p)?.call(r,t),xe(r,f,t),xe(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(x=!0)),!x){t.eventPhase=gs;for(let y=g.length-2;y>=0;y--){let b=g[y];if(b.isInteractive()&&(t.currentTarget=b,o.currentTarget=b,Be(b,p)?.call(b,t),xe(b,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){x=!0;break}}}}finally{v&&this._releasePath(g),i.type=n,t.target=a,t.currentTarget=c,o.currentTarget=l,t.path=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}return x}_emitEnterLeaveWalk(t,e,r,s,o){let i=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",l=s?"mouseentercapture":"mouseleavecapture",d=s?"onmouseenter":"onmouseleave",h=Ve(t),u=t,m=u.type,p=t.target,f=t.currentTarget,v=t.path,g=t.eventPhase,x=t.propagationStopped,y=t.propagationImmediatelyStopped,b=h.target,D=h.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=ta;let T=e;try{for(;T&&(s?T!==r:!this._isInChain(T,r));)T.isInteractive()&&(h.target=T,h.currentTarget=T,t.target=T,t.currentTarget=T,u.type=i,Be(T,a)?.call(T,t),xe(T,n,t),xe(T,i,t),o&&(u.type=c,Be(T,d)?.call(T,t),xe(T,l,t),xe(T,c,t))),T=T.parent}finally{h.target=b,h.currentTarget=D,u.type=m,t.target=p,t.currentTarget=f,t.path=v,t.eventPhase=g,t.propagationStopped=x,t.propagationImmediatelyStopped=y}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=Ve(t),o=t.pointerType,i=null,n="";o==="touch"?(i="globaltouchmove",n="onglobaltouchmove"):(o==="mouse"||o==="pen")&&(i="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,l=t.currentTarget,d=s.currentTarget,h=t.eventPhase,u=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=gs;try{for(let p=0;p<e.length;p++){let f=e[p],v=f._events;v.globalpointermove===void 0&&!f.onglobalpointermove&&(i===null||v[i]===void 0&&!Be(f,n))||f.isInteractive()&&f._worldVisible!==0&&this._resolvePickTarget(f)&&(t.currentTarget=f,s.currentTarget=f,a.type="globalpointermove",Be(f,"onglobalpointermove")?.call(f,t),xe(f,"globalpointermove",t),i&&(a.type=i,Be(f,n)?.call(f,t),xe(f,i,t)))}}finally{a.type=c,t.currentTarget=l,s.currentTarget=d,t.eventPhase=h,t.propagationStopped=u,t.propagationImmediatelyStopped=m}}};function Dt(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function ys(t,e,r){let s=t.children;for(let o=0;o<s.length;o++){let i=s[o],n=i._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&i._hasPickVolume())&&e._addInteractive(i),i._interactiveChildren&&ys(i,e,r||a)}}function vs(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s];o._pickIndex!==-1&&e._removeInteractive(o),o._eventMode!=="none"&&o._interactiveChildren&&vs(o,e)}}function ia(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._hasPickVolume()&&e._addInteractive(o),o._interactiveChildren&&ia(o,e)))}}function na(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._pickIndex!==-1&&e._removeInteractive(o),o._interactiveChildren&&na(o,e)))}}var aa={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",o=-1,i=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(o=Dt(this),o!==0&&(i=this._isPickCandidate()||o===2));let n=this._pickIndex!==-1;i!==n?i?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",l=e==="none"||!this._interactiveChildren,d=t==="none"||!this._interactiveChildren;a===c&&l===d||l&&d||this.children.length===0||(o===-1&&(o=Dt(this)),o!==0&&(d?vs(this,r):l?ys(this,r,c||o===2):o!==2&&(c?ia(this,r):na(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=Dt(this);if(r===0)return;let s=this._view3d.events;t?ys(this,s,this.isInteractive()||r===2):vs(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=mr(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&Dt(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new Q,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var ca={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function bs(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var Gt=class Rr extends te{static defaultOptions={...te.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return Rr._spriteQuad??=(()=>{let e=new Rr({flipV:!0});return e.destroy=tr,e})()}constructor(e={}){let r={...Rr.defaultOptions,...e},{width:s,height:o,flipV:i}=r,n=bs(r.widthSegments,1),a=bs(r.heightSegments,1),c=(n+1)*(a+1),l=n*a*2,d=new Float32Array(c*3),h=new Float32Array(c*3),u=new Float32Array(c*2),m=c>65536?new Uint32Array(l*3):new Uint16Array(l*3),p=s*.5,f=o*.5,v=1/n,g=1/a,x=0,y=0,b=0;for(let k=0;k<=a;++k){let B=k*g;for(let _=0;_<=n;++_){let C=_*v;d[x++]=C*s-p,d[x++]=B*o-f,d[x++]=0,h[y++]=0,h[y++]=0,h[y++]=1,u[b++]=C,u[b++]=i?1-B:B}}let D=n+1,T=0;for(let k=0;k<a;++k){let B=(k+0)*D,_=(k+1)*D;for(let C=0;C<n;++C){let S=B+C,M=_+C;m[T++]=S,m[T++]=S+1,m[T++]=M,m[T++]=M,m[T++]=S+1,m[T++]=M+1}}super({...r,positions:d,normals:h,uvs:u,indices:m})}};var la={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},ha={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},da={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},ua={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},ma={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},fa={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var _a={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},pa=new WeakMap,gl=0;function _l(t,e){let r=pa.get(t);if(r)return r;let s=Object.create(null);if(e)for(let o in e.uniformStructures)s[o]=e.uniformStructures[o].type;return r={name:`effectFragment:${gl++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},pa.set(t,r),r}function xl(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=ee.WHITE.source,r.uTextureSampler=new qr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=ee.WHITE.source,r.uTexture2Sampler=new qr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=lr);let s=new xt(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var ga=[0,0,1,1],Ne=class extends _e{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:U.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new ir;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=xl(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new We({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(ga),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(ga),type:"vec4<f32>"}}),this._fxhBindGroup=new xt({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=dt(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(go(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=dt(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let o=this._fxhUniforms.uniforms.uFxTexel;o[0]=1/t.activeViewport.width,o[1]=1/t.activeViewport.height;let i=t.renderer.renderTarget.isFrontFaceInverted();o[2]=(this._isWebGL?0:1)^(i!==t.defaultFrontFaceInverted?1:0),o[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[la];this._reads.color&&t.push(ha),this._reads.color2&&t.push(da),this._reads.depth&&t.push(this._isWebGL?ma:ua),t.push(_l(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,fa)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var xa=class extends Ne{constructor(t){super({renderer:t.renderer,label:"output",fragment:_a,reads:{color:t.source},writes:t.writes??null,extraBits:Fo(t.toneMapping)})}};var ya=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var va=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,zt=class extends ya{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=va.test(r.gpu)||va.test(r.gl);t.addPass(new Ne({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};var Ht=class extends j{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:o,...i}=J(t);super({label:"BatchedMesh3D",...i}),this.batch=new Pr({size:e,renderData:this,instanceData:o}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,o,i){this.batch.setInstanceDataAt(t,e,r,s,o,i)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Xe(t,"geometry"),r=Xe(t,"material");if(e||r){let s=new Set,o=new Set;for(let i of this.batch.items)e&&i.geometry&&!s.has(i.geometry)&&(s.add(i.geometry),i.geometry.destroy(!0)),r&&i.material&&!o.has(i.material)&&(o.add(i.material),i.material.destroy(t))}this.batch.destroy()}};var Ar=class st extends j{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new Q;view=new Q;viewProjection=new Q;frustum=new So;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new _t(0,0,1,1);jitter=new Zt;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:o,near:i,far:n,orthographicSize:a,clippingPlane:c,renderTexture:l,...d}={...st.defaultOptions,...J(e)};super({label:"Camera3D",...d}),this.mode=r,this.fov=s,this.zoom=o,this.near=i,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=l??null}usePerspective(e=st.defaultOptions.fov,r=st.defaultOptions.near,s=st.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=st.defaultOptions.orthographicSize,r=st.defaultOptions.near,s=st.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*Qt/2)/this.zoom}};var Ue=class extends j{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:o,...i}=t;super(i),this._color=new be(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},o&&(o.bounds!==void 0&&(this.shadow.bounds=o.bounds),o.cascades!==void 0&&(this.shadow.cascades=o.cascades),o.update!==void 0&&(this.shadow.update=o.update),o.maxDistance!==void 0&&(this.shadow.maxDistance=o.maxDistance),o.lambda!==void 0&&(this.shadow.lambda=o.lambda),o.bias!==void 0&&(this.shadow.bias=o.bias),o.normalBias!==void 0&&(this.shadow.normalBias=o.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(Io(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var ot=class ba extends Ue{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...ba.defaultOptions,...J(e)})}};var wa=class Ta extends Ue{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...o}={...Ta.defaultOptions,...J(e)};super({label:"PointLight",...o}),this.range=r,this.radius=s,this.castShadow&&X("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var Ca=class Da extends Ue{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:o,penumbra:i,...n}={...Da.defaultOptions,...J(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=o,this.penumbra=i}};var ws=new Q,Sa=0,Ia=class Ba{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++Sa;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...Ba.defaultOptions,...J(e)};let{parent:r,joints:s,inverseBindMatrices:o,labels:i,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=o,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(i){this._labelToIndex=Object.create(null);for(let a=0;a<i.length;a++)this._labelToIndex[i[a]]=a}n&&(ws.fromArray(n).getInverse(ws,!0),this._bindShapeInverse=new Float32Array(ws.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,o,i,n,a,c,l=1,d=1,h=1){let u=e*3;this.localPosition[u+0]=r,this.localPosition[u+1]=s,this.localPosition[u+2]=o;let m=e*4;this.localRotation[m+0]=i,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let p=e*3;this.localScale[p+0]=l,this.localScale[p+1]=d,this.localScale[p+2]=h,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?Q.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&Q.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];Q.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++Sa,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:o}=e[r];o._localTransformDirty&&(o.updateLocalTransform(),o._localTransformDirty=!1);let i=o.localTransform.elements,n=o.quaternion,a=o.scale,c=s*3,l=s*4,d=this.localPosition,h=this.localRotation,u=this.localScale;(d[c]!==i[12]||d[c+1]!==i[13]||d[c+2]!==i[14]||h[l]!==Math.fround(n.x)||h[l+1]!==Math.fround(n.y)||h[l+2]!==Math.fround(n.z)||h[l+3]!==Math.fround(n.w)||u[c]!==Math.fround(a.x)||u[c+1]!==Math.fround(a.y)||u[c+2]!==Math.fround(a.z))&&(d[c]=i[12],d[c+1]=i[13],d[c+2]=i[14],h[l]=n.x,h[l+1]=n.y,h[l+2]=n.z,h[l+3]=n.w,u[c]=a.x,u[c+1]=a.y,u[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,o=e*4,i=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],l=this.localPosition[s+2],d=this.localRotation[o+0],h=this.localRotation[o+1],u=this.localRotation[o+2],m=this.localRotation[o+3],p=this.localScale[i+0],f=this.localScale[i+1],v=this.localScale[i+2],g=d+d,x=h+h,y=u+u,b=d*g,D=d*x,T=d*y,k=h*x,B=h*y,_=u*y,C=m*g,S=m*x,M=m*y;r[n+0]=(1-(k+_))*p,r[n+1]=(D+M)*p,r[n+2]=(T-S)*p,r[n+3]=0,r[n+4]=(D-M)*f,r[n+5]=(1-(b+_))*f,r[n+6]=(B+C)*f,r[n+7]=0,r[n+8]=(T+S)*v,r[n+9]=(B-C)*v,r[n+10]=(1-(b+k))*v,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=l,r[n+15]=1}};var yl=new Q,Pa=new H,ka=new Ye,Ma=new H;function Aa(t,e){if(t instanceof ne)e.add(t.material);else if(t instanceof Ht){let s=t.batch.items;for(let o=0;o<s.length;o++)s[o].material&&e.add(s[o].material)}let r=t.children;for(let s=0;s<r.length;s++){let o=r[s];o instanceof Cs||Aa(o,e)}}function Ra(t,e){if(typeof e=="function"){let s=new Map;return t.map(o=>{let i=s.get(o);return i||s.set(o,i=e(o)),i})}if(Array.isArray(e))return t.map((s,o)=>e[o]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var Cs=class Ts extends j{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof vr&&(e={source:e});let{source:r,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,hitVolume:c,width:l,height:d,depth:h,parent:u,materials:m,...p}={...Ts.defaultOptions,...J(e)};super({label:"Model3D",...p}),this.source=r,m&&(this._materials=Ra(r.materials,m));let f=r._descriptor,v=this.skeletons,g={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:o,receiveShadow:i},{nodeMap:x,detachedSkinnedNodes:y}=g;if(f.skins&&f.skins.forEach(b=>{let D=new Ia({parent:b.skeletonParent,joints:b.skeletonJoints,inverseBindMatrices:b.inverseBindMatrices,labels:b.skeletonLabels,bindShapeMatrix:b.bindShapeMatrix});if(v.push(D),!!b.skeletonNodes)for(let T=0;T<b.skeletonNodes.length;T++){let k=b.skeletonNodes[T],B=f.nodes?.[k];if(B){let _=B.position,C=B.rotation,S=B.scale;D.setLocalTRS(T,_?.[0]??0,_?.[1]??0,_?.[2]??0,C?.[0]??0,C?.[1]??0,C?.[2]??0,C?.[3]??1,S?.[0]??1,S?.[1]??1,S?.[2]??1)}x[k]={skeleton:D,boneIndex:T}}}),f.scenes&&f.scenes.length>0){let b=f.scenes[f.defaultScene??0];s&&(b=r.scene[s]||b),b.children&&b.children.forEach(D=>{let T=this._createNode(D,g);T.length&&this.addChild(...T)})}else if(f.nodes&&f.nodes.length>0){let b=this._createNode(0,g);b.length&&this.addChild(...b)}for(let[b,D]of y){let T=x[D];(T instanceof j?T:this).addChild(x[b])}if(f.skins)for(let b=0;b<f.skins.length;b++){let D=v[b],T=f.skins[b].skeletonNodes;if(T)for(let k=0;k<T.length;k++){let B=T[k];if(y.has(B))continue;let _=x[B];_ instanceof j&&D.bindContainerBone(k,_)}}Object.keys(r.animations).length&&(this.player=new Qo({target:this,animations:r.animations,nodeMap:x,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),l!==void 0&&(this.width=l),d!==void 0&&(this.height=d),h!==void 0&&(this.depth=h),u?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new j;let o=e.materials||[],i=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(d,h)=>{let u=o[h],m=new ne({geometry:d,material:this.materials[u],skeleton:i,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:u}),m};if(s.length===1)return c(s[0],0);let l=new j;return s.forEach((d,h)=>l.addChild(c(d,h))),a&&(l.weights=a),l}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new j;let{type:s,color:o,intensity:i,range:n,coneAngle:a,penumbra:c}=r;return s===0?new ot({color:o,intensity:i}):s===1?new wa({color:o,intensity:i,range:n}):s===2?new Ca({color:o,intensity:i,range:n,coneAngle:a,penumbra:c}):new j}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new j;let{mode:s,fov:o,near:i,far:n,orthographicSize:a}=r,c=new Ar({mode:s===1?"orthographic":"perspective",fov:o,near:i,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,o=s.nodes?.[e];if(!o)return[];let i=o.children?.flatMap(l=>this._createNode(l,r))??[];if(o.isJoint)return i;let n;o.geometry!==void 0?n=this._createMesh(o,r):o.light!==void 0?n=this._createLight(o):o.camera!==void 0?n=this._createCamera(o):n=new j;let a=o.skin!==void 0?s.skins?.[o.skin]:void 0,c=a!==void 0&&o.geometry!==void 0;return c?a.bindShapeMatrix&&(yl.fromArray(a.bindShapeMatrix).decompose(Pa,ka,Ma),n.position.copyFrom(Pa),n.quaternion.copyFrom(ka),n.scale.copyFrom(Ma)):(o.position&&n.position.fromArray(o.position),o.scale&&n.scale.fromArray(o.scale),o.rotation&&n.quaternion.fromArray(o.rotation)),o.label&&(n.label=o.label),o.visible===!1&&(n.visible=!1),i.length&&n.addChild(...i),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&Ra(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:o}of this._builtMeshes){let i=s.parent;for(;i&&i!==this;)i=i.parent;i&&(s.material=r[o])}}static from(e,r){return new Ts({...r,source:e})}unload(){super.unload();let e=new Set;Aa(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function Fa(t,e){let r=e.passes?.filter(_=>_.enabled)??[],s=r.filter(_=>_.stage==="beforeOpaque"),o=r.filter(_=>_.stage==="afterOpaque"),i=r.filter(_=>_.stage==="afterTransparent"),n=r.filter(_=>_.stage==="beforeToneMapping"),a=r.filter(_=>_.stage==="afterToneMapping");vl(t,n,a);let c=n.length>0,l=e.toneMapping,d=c&&l!=="custom"?l:void 0,h=to(e.passes??[],e.sceneOutputs),u=n.length+a.length,m=(e.composite??!1)||u>0||h.length>0,p=d||m&&u===0?["outputPass"]:[],f=[...n,...p,...a],v=f[0],g=v instanceof zt&&v.inputMips,x=t.view.antialias&&h.every(_=>Kn(t,_.format)),y=new wn({globalTextureBindings:e.globalTextureBindings,defaultColor:_=>_.defaultTarget.colorTexture,defaultDepth:_=>_.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:x,autoGenerateMipmaps:g,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:x,label:"sceneDepth"}:void 0,sceneOutputs:h}),b=y.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),D=y.createDepth({label:"opaqueDepthCopy"}),T={renderer:t,opaqueColor:b,opaqueDepth:D},k=bl(y,t);for(let _ of s)_.build(y,T);y.addPass(new Fn({renderer:t,attachedOutputs:h})),y.addPass(new kn({renderer:t,attachedOutputs:h})),y.addPass(new En({renderer:t,attachedOutputs:h}));for(let _ of o)_.build(y,T);y.addPass(new Rn({renderer:t,opaqueDepthHandle:D})),y.addPass(new An({renderer:t,opaqueColorHandle:b})),y.addPass(new Ln({renderer:t,opaqueColorHandle:b,attachedOutputs:h})),y.addPass(new Mn({renderer:t,opaqueColorHandle:b,opaqueDepthHandle:D})),y.addPass(new On({renderer:t,attachedOutputs:h}));for(let _ of i)_.build(y,T);let B=y.sceneColor;for(let _=0;_<f.length;_++){let C=f[_],S=f[_+1],M=S===void 0?null:y.createColor({autoGenerateMipmaps:S!=="outputPass"&&S.inputMips,format:d&&_>=n.length?"rgba8unorm":void 0,label:"effectChain"});C==="outputPass"?y.addPass(new xa({renderer:t,source:B,toneMapping:d,writes:M})):C.build(y,{...T,input:B,output:M}),M&&(B=M)}return y.compile(),{graph:y,handles:{opaqueColor:b,opaqueDepth:D,shadowMap:k}}}function vl(t,e,r){for(let s of[...e,...r])if(!(s instanceof zt))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&xo(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function bl(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var wl=new fe,Tl=new ie;function Ds(t,e,r){let{center:s,radius:o}=Tl.setFromBox(e.getLocalBounds(wl)),i=o>0?o:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),l=i/Math.sin(Math.min(c,a));t.near=l/100,t.far=l*100,t.position.set(s.x,s.y,s.z+l)}var Ea=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var Cl={linear:zn,exponential:Gn,exp2:Un},Dl=-1,La=new Jt,St=new Zt,It=new Q,Ge=new Q,Pe=new H,Sl=new mt,qt=class Ss extends Us{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new Ls({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=dr.none;_fog=null;_fogBit=null;_environment=null;_envBit=fs;_meshSlots=new Ea;meshes=new vt("_allMeshIndex");_skinnedMeshes=new vt("_skinnedMeshIndex");_morphedMeshes=new vt("_morphedMeshIndex");_sceneBatch=new Pr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new _n;_shadowDataList=new qn;_hasShadows=!1;_bonePit=new un;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:o,height:i,anchor:n,shadowQuality:a,shadowFilter:c,environment:l,background:d,toneMapping:h,exposure:u,fog:m,cull:p,composite:f,resolution:v,graph:g,passes:x,parent:y,autoResize:b,...D}={...Ss.defaultOptions,...J(e)};this.events=new oa(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=l??null,this.background=d??null,this._toneMapping=h,this.exposure=u,this._composite=f??!1,this.resolution=v??"inherit",this._buildGraph=g,x&&(this._passes=x.slice()),m&&(this.fog=m),this.anchor=n,this._width=o,this._height=i,this.autoResize=b,this.root=r??new j,this._attach(this.root),this._sceneBatch.cull=p??"gpu",this.camera=s??new Ar,Object.assign(this,D),y?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:c,light:l,...d}=r,h=new Cs({source:e,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:c}),u=d.camera??h.cameras[0],m=new Ss({...d,root:h,camera:u});return u||(m.autoResize?m._frameOnResize=!0:Ds(m.camera,h,m.width/m.height)),l!==!1&&!m.lights.length&&m.camera.addChild(new ot),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,Ds(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let o=this._camera;if(o.getGlobalTransform(Ge,s),Ge.getInverse(Ge),Pe.copyFrom(e).applyAffineMatrix4(Ge),o.mode==="perspective"&&Pe.z>=0)return null;let i=this._width,n=this._height,{x:a,y:c,width:l,height:d}=o.viewport,h=l*i,u=d*n;return!(h>0)||!(u>0)?(Ae("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(o.computeProjection(h/u,It),Pe.applyMatrix4(It),St.x=(a-this._anchor.x)*i+(Pe.x*.5+.5)*h,St.y=(c-this._anchor.y)*n+(.5-Pe.y*.5)*u,this.getGlobalTransform(La,s).apply(St,r))}screenToRay(e,r=new mt,s=!1){let o=this._camera,i=this._width,n=this._height,{x:a,y:c,width:l,height:d}=o.viewport,h=l*i,u=d*n;if(!(h>0)||!(u>0))return Ae("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(La,s).applyInverse(e,St);let m=(St.x-(a-this._anchor.x)*i)/h*2-1,p=1-(St.y-(c-this._anchor.y)*n)/u*2;return o.computeProjection(h/u,It),It.getInverse(It),Pe.set(m,p,Dl).applyMatrix4(It),o.getGlobalTransform(Ge,s),o.mode==="perspective"?(Ge.extractPosition(r.origin),Pe.applyAffineMatrix4(Ge),r.direction.copyFrom(Pe).subtract(r.origin).normalize()):(Pe.z=0,Pe.applyAffineMatrix4(Ge,r.origin),r.direction.set(0,0,-1).transformDirection(Ge)),r}screenToWorld(e,r,s,o=!1){let i=this.screenToRay(e,Sl,o);return typeof r=="number"?i.at(r,s):i.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=dr[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?Cl[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?fs:e instanceof Re?Vn:Nn;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof Re||typeof e=="object"&&"skyColor"in e?e:be.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let o=e[s];if(!(!o._worldVisible||o.type==="ambient")){if(r>=32)return;if(r++,!!o.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],o=s.items;for(let i=0;i<o.length;i++)o[i]._batchDirty=!0;if(s._dirtyIndices){for(let i=0;i<o.length;i++)s._dirtyIndices[i]=i;s._dirtyCount=o.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:o,y:i}=this._anchor;e.minX=-o*r,e.maxX=e.minX+r,e.minY=-i*s,e.maxY=e.minY+s}_attach(e,r=Dt(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,o=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,i=e.children;for(let n=0;n<i.length;n++)this._attach(i[n],o);e instanceof Ht?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof ne?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Ue&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof Ht){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof ne){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Ue){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let o=this.resolution==="inherit"?s:this.resolution,i=this._composite||o!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=i!==this._compositeRequested&&!(i&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:i,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):Fa(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:dr[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=i;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===U.NONE)continue;let l=this.passByBit[c.bit];if(c.camera){if(l)continue}else if(l&&!l.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===U.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:o}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof ne&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Xe(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let o=0;o<s.length;o++){let i=s[o]._morph;i._store?.freeSlot(i)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function Oa(){Ft.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),Ft.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),Ft.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),Ft.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}lt.add(Hi,zi,ri,$i);lt.mixin(j,aa);lt.mixin(qt,ca);var Il=[{extension:{type:ve.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-AZ2EBIAV.js")},{extension:{type:ve.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-BQGAPLXZ.js")}];Oa();lt.add(...Il);var Bl={gpu:`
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
`},Pl={gpu:`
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
`},kl={gpu:`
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
`},Ml={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},Is=class Va extends zt{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new We({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new We({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new We({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:s,radius:o,levels:i,resolution:n,...a}={...Va.defaultOptions,...J(e)};super(a),this.levels=Math.max(1,Math.round(i)),this.resolution=n,this.threshold=r,this.intensity=s,this.radius=o}build(e,r){let s=e.sceneIsLinear?yo(r.renderer):void 0,o=[];for(let i=0;i<this.levels;i++)o.push(e.createColor({resolution:this.resolution/2**i,format:s,label:`bloomLevel${i}`}));e.addPass(new Ne({renderer:r.renderer,label:"bloom:bright",fragment:Bl,uniforms:this._brightUniforms,reads:{color:r.input},writes:o[0]}));for(let i=1;i<this.levels;i++)e.addPass(new Ne({renderer:r.renderer,label:`bloom:down${i}`,fragment:Pl,reads:{color:o[i-1]},writes:o[i]}));for(let i=this.levels-2;i>=0;i--)e.addPass(new Ne({renderer:r.renderer,label:`bloom:up${i}`,fragment:kl,uniforms:this._upUniforms,reads:{color:o[i+1]},writes:o[i],blendMode:"normal"}));e.addPass(new Ne({renderer:r.renderer,label:"bloom:combine",fragment:Ml,uniforms:this._combineUniforms,reads:{color:r.input,color2:o[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};function Rl(t=64){let e=document.createElement("canvas");e.width=e.height=t;let r=e.getContext("2d"),s=t/2,o=r.createRadialGradient(s,s,0,s,s,s);return o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.35,"rgba(255,255,255,.55)"),o.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=o,r.fillRect(0,0,t,t),ee.from(e)}var Na={dust:{tint:[10129280,8221800,11773846],alpha:.42,size:[16,46],life:[1.4,2.6],speed:[.12,.45],up:[.08,.3],drag:1.6,rise:.05,blend:"normal"},spark:{tint:[16769712,16761466,16774104],alpha:.95,size:[3,9],life:[.45,1],speed:[.4,1.3],up:[-.2,.5],drag:2.4,rise:-.3,blend:"add"}},Fr=class{constructor(e,r=1,s=160){this.layer=new Vs,e.addChild(this.layer),this.tex=Rl(),this.list=[],this.max=s,this.seed=1234567}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}burst(e,r,s,o=.5){let i=Na[e],n=()=>this.rnd(),a=([c,l])=>c+(l-c)*n();for(let c=0;c<s&&this.list.length<this.max;c++){let l=new zs(this.tex);l.anchor.set(.5),l.tint=i.tint[Math.floor(n()*i.tint.length)],l.blendMode=i.blend,this.layer.addChild(l);let d=n()*Math.PI*2,h=a(i.speed)*(.6+o*.6);this.list.push({s:l,K:i,p:[r[0]+(n()-.5)*.12,r[1]+(n()-.2)*.05,r[2]+(n()-.5)*.1],v:[Math.cos(d)*h,a(i.up)*(.5+o),Math.sin(d)*h*.5],t:0,life:a(i.life),size:a(i.size)*(.7+o*.4)})}}update(e,r){this.list=this.list.filter(s=>{if(s.t+=e,s.t>s.life)return s.s.destroy(),!1;let o=Math.exp(-s.K.drag*e);s.v[0]*=o,s.v[2]*=o,s.v[1]=s.v[1]*o+s.K.rise*e;for(let l=0;l<3;l++)s.p[l]+=s.v[l]*e;let[i,n]=r(s.p),a=s.t/s.life;s.s.position.set(i,n);let c=s.K===Na.dust?1+a*1.4:1-a*.5;return s.s.width=s.s.height=s.size*c,s.s.alpha=s.K.alpha*Math.min(1,s.t/.12)*(1-a)*(1-a*.3),!0})}};var Al=`{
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
}`,Fl=`{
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
}`,Kt={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Al}},gpu:{fragment:{lobePostLighting:Fl}}},Bt={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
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
  }`}}};var za=[],Pt=[],Er={};function Ha(t){za=t.bones,Pt=t.summon_overlays?t.planes.flatMap(e=>[e,{id:`${e.id}_u`,over:e.id,eps:.002,fade:"out",bones:e.bones,rough:e.rough}]):t.planes,Er=Object.fromEntries(Pt.map(e=>[e.id,e]))}function Lr(t,e,r,s,o){if(t.over)return Lr(Er[t.over],e,r,s,o)+t.eps;if(t.parent){let u=Math.min(1,Math.hypot(e-t.pivot[0],r-t.pivot[1])/t.reach),m=u*u*(3-2*u);return Lr(Er[t.parent],e,r,s,o)+t.eps+t.lift*m}let i=El(t,e,r)+t.relief*(s-(o.mean[t.id]??.5));if(!t.join)return i;let n=t.join,a=Math.min(1,Math.hypot(e-n.at[0],r-n.at[1])/n.reach),c=a*a*(3-2*a),l=n.to||"torso",d=Er[l],h=d.z+n.off+d.relief*(s-(o.mean[l]??.5));return h+(i-h)*c}var Nr=2,nt=7.3,Or=t=>(nt-t)/nt;function El(t,e,r){if(!t.root)return t.z;let s=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,o=Math.min(1,s),i=o*o*(3-2*o);return t.rootZ+(t.z-t.rootZ)*i}var it=13,Ua=95,Ga=-.05;function qa(t){let[e,r]=t.card,[s,o,i,n]=t.art_rect,a=Nr/e,c=r*a,[l,d]=t.offset||[0,0];return{s:a,H:c,aw:i,ah:n,ox:l,oy:d,full:!!t.space,x:u=>(s+u-e/2)*a,y:u=>(r/2-o-u)*a,artRect:[(s-e/2)*a,(r/2-o)*a,i*a,n*a],win:t.window?h(t.window):[(s-e/2)*a,(r/2-o)*a,i*a,n*a],bgRect:t.bg_box?h(t.bg_box):[(s-e/2)*a,(r/2-o)*a,i*a,n*a]};function h([u,m,p,f]){return[(u-e/2)*a,(r/2-m)*a,(p-u)*a,(f-m)*a]}}function Ll(t,e,r,s){let o=Math.cos(t),i=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),l=Math.sin(r);return s[0]=c*n,s[1]=c*a*i-l*o,s[2]=c*a*o+l*i,s[3]=l*n,s[4]=l*a*i+c*o,s[5]=l*a*o-c*i,s[6]=-a,s[7]=n*i,s[8]=n*o,s}function Ol(t,e,r){let s=t.r,o=e.r,i=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)i[n*3+a]=s[n*3]*o[a]+s[n*3+1]*o[3+a]+s[n*3+2]*o[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var Bs=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),Vr=class{constructor(e,r={mean:{}},s=()=>!0){this.bones=za.map(([o,i,n,a])=>{let c=Pt.find(p=>s(p.id)&&p.bones.includes(o))||Pt.find(p=>p.bones.includes(o)),[l,d]=n,[h,u]=a,m=c?Lr(c,l,d,r.mean[c.id]??r.mean.torso??.5,r):.05;return{id:o,parent:i,headPx:[l,d],tailPx:[h,u],pivot:[e.x(l)*Or(m),e.y(d)*Or(m),m],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:Bs(),local:Bs()}}),this.byId=Object.fromEntries(this.bones.map(o=>[o.id,o]));for(let o of this.bones)o.p=o.parent?this.byId[o.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=Bs();for(let r of this.bones){let s=r.local,[o,i,n]=r.pivot;if(Ll(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=o+r.tx-(s.r[0]*o+s.r[1]*i+s.r[2]*n),s.t[1]=i+r.ty-(s.r[3]*o+s.r[4]*i+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*o+s.r[7]*i+s.r[8]*n),r.p?(Ol(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function Vl(t,e,r,s){let o=s[0]-r[0],i=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*o+(e-r[1])*i)/(o*o+i*i||1)));return Math.hypot(t-r[0]-n*o,e-r[1]-n*i)}function Ka(t,e,r,s,o,i,n){let[a,c,l,d]=e,h=l-a,u=d-c,m=Math.ceil(h/it),p=Math.ceil(u/it),f=new Uint8Array(m*p);for(let R=0;R<p;R++)for(let F=0;F<m;F++){let O=0;for(let z=R*it;z<Math.min(u,(R+1)*it)&&!O;z+=2)for(let $=F*it;$<Math.min(h,(F+1)*it);$+=2)if(r[z*h+$]>40){O=1;break}f[R*m+F]=O}let v=new Uint8Array(m*p);for(let R=0;R<p;R++)for(let F=0;F<m;F++){let O=0;for(let z=-1;z<=1;z++)for(let $=-1;$<=1;$++){let se=F+$,ue=R+z;se>=0&&ue>=0&&se<m&&ue<p&&f[ue*m+se]&&(O=1)}v[R*m+F]=O}let g=new Int32Array((m+1)*(p+1)).fill(-1),x=0;for(let R=0;R<p;R++)for(let F=0;F<m;F++)if(v[R*m+F])for(let[O,z]of[[F,R],[F+1,R],[F,R+1],[F+1,R+1]])g[z*(m+1)+O]<0&&(g[z*(m+1)+O]=x++);let y=new Float32Array(x*3),b=new Float32Array(x*3),D=new Float32Array(x*2),T=new Float32Array(x),k=n.field,B=k?k.bones.map(R=>i.byId[R]):t.bones.map(R=>i.byId[R]),_=Math.min(k?4:3,B.length),C=new Uint8Array(x*_),S=new Float32Array(x*_),M=(R,F)=>s[Math.min(u-1,Math.max(0,Math.round(F)))*h+Math.min(h-1,Math.max(0,Math.round(R)))]/255,P=(R,F)=>Lr(t,a+R-o.ox,c+F-o.oy,M(R,F),n);for(let R=0;R<=p;R++)for(let F=0;F<=m;F++){let O=g[R*(m+1)+F];if(O<0)continue;let z=Math.min(h,F*it),$=Math.min(u,R*it),se=a+z-o.ox,ue=c+$-o.oy,ze=o.full?Ua:Math.min(se,ue,o.aw-se,o.ah-ue),ce=Math.max(0,Math.min(1,ze/Ua)),Ce=ce*ce*(3-2*ce),le=P(z,$);le=Math.min(le,Ga+(le-Ga)*Ce),y[O*3]=o.x(se)*Or(le),y[O*3+1]=o.y(ue)*Or(le),y[O*3+2]=le,T[O]=1-Ce,D[O*2]=z/h,D[O*2+1]=$/u;let pe=6,ge=(P(z+pe,$)-P(z-pe,$))/(2*pe*o.s),ye=-(P(z,$+pe)-P(z,$-pe))/(2*pe*o.s),V=1/Math.hypot(ge,ye,1);if(b[O*3]=-ge*V,b[O*3+1]=-ye*V,b[O*3+2]=V,k){let K=k.sample(se,ue);for(let q=0;q<_;q++)C[O*_+q]=K[q][0],S[O*_+q]=K[q][1];continue}let me=B.map((K,q)=>[q,Math.pow(1/(Vl(se,ue,K.headPx,K.tailPx)+35),4)]);if(t.join){let K=t.join,q=Math.min(1,Math.hypot(se-K.at[0],ue-K.at[1])/K.reach),He=q*q*(3-2*q),ct=me.reduce((De,qe)=>De+qe[1],0);for(let De of me)De[1]=De[1]/ct*He;me[0][1]+=1-He}me.sort((K,q)=>q[1]-K[1]);let at=0;for(let K=0;K<_;K++)at+=me[K][1];for(let K=0;K<_;K++)C[O*_+K]=me[K][0],S[O*_+K]=me[K][1]/at}let W=[];for(let R=0;R<p;R++)for(let F=0;F<m;F++)if(v[R*m+F]){let O=g[R*(m+1)+F],z=g[R*(m+1)+F+1],$=g[(R+1)*(m+1)+F],se=g[(R+1)*(m+1)+F+1];W.push(O,$,z,z,$,se)}return{rest:y,nrm:b,uvs:D,pin:T,wIdx:C,wVal:S,K:_,bones:B,indices:new Uint32Array(W),count:x}}function Wa(t,e,r){let{rest:s,nrm:o,pin:i,wIdx:n,wVal:a,K:c,bones:l,count:d}=t;for(let h=0;h<d;h++){let u=s[h*3],m=s[h*3+1],p=s[h*3+2],f=o[h*3],v=o[h*3+1],g=o[h*3+2],x=0,y=0,b=0,D=0,T=0,k=0;for(let C=0;C<c;C++){let S=a[h*c+C];if(S<.001)continue;let M=l[n[h*c+C]].world,P=M.r,W=M.t;x+=S*(P[0]*u+P[1]*m+P[2]*p+W[0]),y+=S*(P[3]*u+P[4]*m+P[5]*p+W[1]),b+=S*(P[6]*u+P[7]*m+P[8]*p+W[2]),D+=S*(P[0]*f+P[1]*v+P[2]*g),T+=S*(P[3]*f+P[4]*v+P[5]*g),k+=S*(P[6]*f+P[7]*v+P[8]*g)}let B=i[h];if(B>0){let C=Math.min(1,B*2.5);x+=(u-x)*B,y+=(m-y)*B,b+=(p-b)*C,D+=(f-D)*B,T+=(v-T)*B,k+=(g-k)*B}let _=1/(Math.hypot(D,T,k)||1);e[h*3]=x,e[h*3+1]=y,e[h*3+2]=b,r[h*3]=D*_,r[h*3+1]=T*_,r[h*3+2]=k*_}}function Nl(t,e,r){let s=!1;for(let o=0,i=r.length-1;o<r.length;i=o++){let[n,a]=r[o],[c,l]=r[i];a>e!=l>e&&t<(c-n)*(e-a)/(l-a)+n&&(s=!s)}return s}function Ul(t,e,r,s){let o=Float32Array.from(t),i=new Float32Array(e*r);if(s<1)return o;for(let n=0;n<3;n++){for(let a=0;a<r;a++){let c=a*e,l=0;for(let d=-s;d<=s;d++)l+=o[c+Math.min(e-1,Math.max(0,d))];for(let d=0;d<e;d++)i[c+d]=l/(2*s+1),l+=o[c+Math.min(e-1,d+s+1)]-o[c+Math.max(0,d-s)]}for(let a=0;a<e;a++){let c=0;for(let l=-s;l<=s;l++)c+=i[Math.min(r-1,Math.max(0,l))*e+a];for(let l=0;l<r;l++)o[l*e+a]=c/(2*s+1),c+=i[Math.min(r-1,l+s+1)*e+a]-i[Math.max(0,l-s)*e+a]}}return o}function ja(t,e){let r=t.cell||4,[s,o]=e.space||e.art,[i,n]=e.offset||[0,0],a=Math.ceil(s/r),c=Math.ceil(o/r),l=new Int16Array(a*c).fill(-1),d=[t.default||"body"],h=t.regions.map(f=>{d.includes(f.bone)||d.push(f.bone);let v=f.poly.map(x=>x[0]),g=f.poly.map(x=>x[1]);return{...f,k:d.indexOf(f.bone),bb:[Math.min(...v),Math.min(...g),Math.max(...v),Math.max(...g)]}});for(let f=0;f<c;f++)for(let v=0;v<a;v++){let g=(v+.5)*r-i,x=(f+.5)*r-n;for(let y of h)if(!(g<y.bb[0]||g>y.bb[2]||x<y.bb[1]||x>y.bb[3])&&Nl(g,x,y.poly)){l[f*a+v]=y.k;break}}let u=f=>f===0?t.default_blend??40:Math.max(...h.filter(v=>v.k===f).map(v=>v.blend??40)),m=d.map((f,v)=>{let g=new Float32Array(a*c);for(let x=0;x<g.length;x++)g[x]=l[x]===v||v===0&&l[x]<0?1:0;return Ul(g,a,c,Math.round(u(v)/r/1.7))}),p=(f,v,g)=>{let x=Math.min(a-1.001,Math.max(0,(v+i)/r-.5)),y=Math.min(c-1.001,Math.max(0,(g+n)/r-.5)),b=Math.floor(x),D=Math.floor(y),T=x-b,k=y-D,B=D*a+b;return(f[B]*(1-T)+f[B+1]*T)*(1-k)+(f[B+a]*(1-T)+f[B+a+1]*T)*k};return{bones:d,label:l,gw:a,gh:c,cell:r,sample(f,v){let g=m.map((y,b)=>[b,p(y,f,v)]).sort((y,b)=>b[1]-y[1]).slice(0,4);for(let y of g)y[1]<.02&&(y[1]=0);let x=g.reduce((y,b)=>y+b[1],0)||1;return g[0][1]===0?[[0,1],[0,0],[0,0],[0,0]]:g.map(([y,b])=>[y,b/x]).concat([[0,0],[0,0],[0,0]]).slice(0,4)}}}var Te=new URLSearchParams(location.search),Wt=location.hash.slice(1)||Te.get("card")||"blue-eyes-white-dragon",Gl=`../../cards/pixi3d/${Wt}.json`;addEventListener("hashchange",()=>location.reload());var Qa=`../../cards/jobs/${Wt}/`,kt=`${Qa}layers/pixi3d/`,Ps=Te.has("capture"),ae=.6,ks=Math.PI/180,$a=Number(new URLSearchParams(location.search).get("self"))||.1,zl={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function Ya(t){return new Promise((e,r)=>{let s=new Image;s.onload=()=>{let o=document.createElement("canvas");o.width=s.width,o.height=s.height;let i=o.getContext("2d",{willReadFrequently:!0});i.drawImage(s,0,0);let n=i.getImageData(0,0,s.width,s.height).data;e({w:s.width,h:s.height,d:n})},s.onerror=()=>r(new Error("load "+t)),s.src=t})}var Xa=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let s=0;s<r.length;s++)r[s]=t.d[s*4+e];return r};async function Hl(){let t=document.getElementById("stage"),e=await fetch(kt+"layers.json").then(w=>{if(!w.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return w.json()}),s=(await fetch(Gl).then(w=>{if(!w.ok)throw new Error("\u7F3A\u5C11\u914D\u7F6E\uFF1Acards/pixi3d/"+Wt+".json");return w.json()})).viewer;Ha(s),s.title&&(document.title=`${s.title} \xB7 PixiJS 3D`),document.querySelector(".bar a")?.setAttribute("href",`../#${Wt}`);let o=Te.get("window")==="0"&&e.window;o&&(delete e.window,delete e.bg_box);let i=qa(e),n=Number(Te.get("dpr"))||Math.min(2,devicePixelRatio||1),a=new Ws;await a.init({preference:Te.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:n,autoDensity:!0,autoStart:!Ps}),t.appendChild(a.canvas),document.body.dataset.renderer=a.renderer.name;let c=new Is({intensity:.7,radius:.55}),l=new qt({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[c],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});a.stage.addChild(l);let d=new Fr(a.stage,n),h=l.camera;h.fov=28,h.position.set(0,0,nt),h.lookAt({x:0,y:0,z:0});let u={x:0,y:0,z:0},m={y:1.1,back:-.5,look:.12,fov:2},p=w=>(w=Math.max(0,Math.min(1,w)),w*w*(3-2*w)),f=new ot({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});f.position.set(-2.6,3.4,6),f.lookAt({x:0,y:0,z:0});let v=new ot({color:10467583,intensity:1.3});v.position.set(5,1.5,1.2),v.lookAt({x:0,y:0,z:0}),l.root.addChild(f,v);let g=new j;l.root.addChild(g);let x=w=>$s.load(w),y=(Te.get("finish")||"secret")==="secret",[b,D,T,k]=await Promise.all([o?"face_artrect.png":"face.png","../fx.png",e.window?"bg.png":"../background.png","bg_n.png"].map(w=>x(kt+w))),B=new we({baseColorTexture:b,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[Kt]});B.textures.foilMask=D,B.data.foilMix=[1,1,.35,i.H/Nr];let _=new ne({geometry:new Gt({width:Nr,height:i.H,flipV:!0}),material:B,castShadow:!1});g.addChild(_);let[C,S,M,P]=i.win,W=C+M/2,R=S-P/2,[F,O,z,$]=i.bgRect,se=new we({baseColor:2763318,roughness:.85,metallic:0,extraBits:[Bt]}),ue=[],ze=(w,I,E,L)=>g.addChild(new ne({geometry:new Gt({width:w,height:I}),material:se,position:E,rotation:L,castShadow:!1}));if(s.window_walls==="background"){let w=new we({baseColorTexture:T,roughness:.8,doubleSided:!0,emissive:{texture:T,color:16777215,strength:.5},extraBits:[Bt]}),I=.015,E=S-P,L=C+M,N=(Z,G,A)=>g.addChild(new ne({castShadow:!1,material:w,geometry:new te({positions:Float32Array.from(Z.flat()),normals:Float32Array.from([A,A,A,A].flat()),uvs:Float32Array.from(G.flat()),indices:new Uint32Array([0,1,2,0,2,3])})}));N([[C,S,0],[C,S,-ae],[C,E,-ae],[C,E,0]],[[I,0],[0,0],[0,1],[I,1]],[1,0,0]),N([[L,S,0],[L,E,0],[L,E,-ae],[L,S,-ae]],[[1-I,0],[1-I,1],[1,1],[1,0]],[-1,0,0]),N([[C,S,0],[L,S,0],[L,S,-ae],[C,S,-ae]],[[0,I],[1,I],[1,0],[0,0]],[0,-1,0]),N([[C,E,0],[C,E,-ae],[L,E,-ae],[L,E,0]],[[0,1-I],[0,1],[1,1],[1,1-I]],[0,1,0]),ue.push(w)}else ze(ae,P,{x:C,y:R,z:-ae/2},{x:0,y:Math.PI/2,z:0}),ze(ae,P,{x:C+M,y:R,z:-ae/2},{x:0,y:-Math.PI/2,z:0}),ze(M,ae,{x:W,y:S,z:-ae/2},{x:Math.PI/2,y:0,z:0}),ze(M,ae,{x:W,y:S-P,z:-ae/2},{x:-Math.PI/2,y:0,z:0});let ce=new we({baseColorTexture:T,normalTexture:k,roughness:.75,emissive:{texture:T,color:16777215,strength:.5},extraBits:[Kt,Bt]});ce.data.foilMix=[.34,.33,.33,$/z];let Ce=new ne({geometry:new Gt({width:z,height:$,flipV:!0}),material:ce,position:{x:F+z/2,y:O-$/2,z:-ae},castShadow:!1});g.addChild(Ce);let le={mean:Object.fromEntries(e.planes.map(w=>[w.id,w.depth_mean]))};s.weights&&(le.field=ja(s.weights,e));let pe=w=>e.planes.some(I=>I.id===w),ge=new Vr(i,le,pe),ye=Number(Te.get("seed"))||Math.random()*1e9|0,V;if(s.motion==="giant"){let{Giant:w,configure:I}=await import("./giant-JO3HKLRJ.js");I(s),V=new w(ge,ye)}else Eo(s),V=new Lo(ge,ye);let me=s.eye?.plane??"neck",at=s.eye?.color??[1.6,.45,1.8],K=new Set(s.cross_shadow||[]),q=[],He=new we({alphaMode:"mask",alpha:0,doubleSided:!0});for(let w of Pt){let I=e.planes.find(gt=>gt.id===w.id);if(!I)continue;let[E,L,N,Z]=await Promise.all([x(`${kt}${w.id}.png`),x(`${kt}${w.id}_n.png`),Ya(`${kt}${w.id}.png`),Ya(`${kt}${w.id}_d.png`)]),G=Ka(w,I.box,Xa(N,3),Xa(Z,0),i,ge,le),A=new te({positions:Float32Array.from(G.rest),normals:Float32Array.from(G.nrm),uvs:G.uvs,indices:G.indices,dynamic:!0,quantizeNormals:!1}),re=w.id===me||w.over===me,oe=new we({baseColorTexture:E,normalTexture:L,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:w.rough,metallic:.1,emissive:{texture:E,color:16777215,strength:$a},extraBits:re?[Kt,Bt,zl]:[Kt,Bt]}),ke=new ne({geometry:A,material:He,castShadow:!w.over,receiveShadow:!1});if(w.over||g.addChild(ke),oe.data.foilMix=[.34,.33,.33,1],re&&e.eye){let[gt,$t,Rt]=e.eye,[Yt,Gr,zr,Es]=I.box;oe.data.eye=[(gt-Yt)/(zr-Yt),($t-Gr)/(Es-Gr),Rt/(zr-Yt),0],oe.data.eyeColor=[...at,(Es-Gr)/(zr-Yt)]}let Se=new ne({geometry:A,material:oe,castShadow:!1,receiveShadow:!0});s.summon_overlays&&(Se.position.z=q.length*5e-4,ke.position.z=Se.position.z),g.addChild(Se),q.push({p:w,pl:G,geometry:A,mat:oe,mesh:Se,caster:ke})}if(window.__verts=q.reduce((w,I)=>w+I.pl.count,0),Te.has("nomonster"))for(let w of q)w.mesh.visible=w.caster.visible=!1;let ct=q.filter(w=>w.p.id===me||w.p.over===me).map(w=>w.mat),De=[se,ce,...ue,...q.map(w=>w.mat)],qe=[C,S,C+M,S-P],jt=()=>{let w=g.getGlobalTransform?g.getGlobalTransform():g.worldTransform,I=w.elements??w.data??w,E=[I[0],I[1],I[2],0],L=[I[4],I[5],I[6],0],N=[I[8],I[9],I[10],0],Z=h.position,G=[E[0]*Z.x+E[1]*Z.y+E[2]*Z.z,L[0]*Z.x+L[1]*Z.y+L[2]*Z.z,N[0]*Z.x+N[1]*Z.y+N[2]*Z.z,0];for(let A of De)A.data.clipR0=E,A.data.clipR1=L,A.data.clipR2=N,A.data.clipCam=G,A.data.clipWin=qe},Mt=w=>{B.data.foil=w?.75:0,ce.data.foil=w?.55:0;for(let I of q)I.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.finish==="secret"===w)))};if(Mt(y),document.querySelectorAll("[data-finish]").forEach(w=>w.addEventListener("click",()=>Mt(w.dataset.finish==="secret"))),Te.get("spine")==="1")try{let{createSpineDriver:w}=await import(new URL("../src/spine-driver.js",import.meta.url).href);V.spine=await w(Qa,Wt,i,V),document.body.dataset.spine="1"}catch(w){console.warn("Spine unavailable, own skeleton only:",w.message),document.body.dataset.spine="missing"}let Y={x:0,y:0,tx:0,ty:0},Ke=Te.get("pose")?.split(",").map(Number),pt=-1e9;t.addEventListener("pointermove",w=>{let I=t.getBoundingClientRect(),E=(w.clientX-I.left)/I.width*2-1,L=(w.clientY-I.top)/I.height*2-1;Y.ty=E*24,Y.tx=L*16,pt=performance.now(),V.pointer=[E,L]}),t.addEventListener("pointerleave",()=>{V.pointer=null}),t.addEventListener("click",()=>V.poke());let Ms=window.__prof={ms:0,verts:0},Ur=(w,I)=>{let E=performance.now();if(!Ke&&!Ps&&I-pt>2500){let A=V.camK!=null?1-.55*V.camK:1;Y.tx=Math.sin(I/1500)*8*A,Y.ty=Math.sin(I/2100)*18*A}let L=1-Math.exp(-w*7);Y.x+=(Y.tx-Y.x)*L,Y.y+=(Y.ty-Y.y)*L,g.rotation.set(Y.x*ks,Y.y*ks*(1-.75*(V.faceOn||0)),0),V.spine?.update(w),V.step(w),ge.update();for(let A of q)Wa(A.pl,A.geometry.positions,A.geometry.normals),A.geometry.attributes.aPosition.buffer.update(),A.geometry.attributes.aNormal.buffer.update();Ms.ms+=(performance.now()-E-Ms.ms)*.05;for(let A of ct){let re=A.data.eye;re&&(A.data.eye=[re[0],re[1],re[2],.4+V.glow*3.2])}let N=V.P[2]>.03&&V.P[2]<.45;for(let A of q)K.has(A.p.id)&&(A.caster.castShadow=!N);for(let A of q)if(A.p.fade==="out"){if(Te.get("relit")==="0"){A.mesh.visible=!1;continue}let[re,oe]=s.summon_fade||[.15,.55],ke=Math.max(0,Math.min(1,(V.P[2]-re)/(oe-re))),Se=ke*ke*(3-2*ke);A.mat.data.baseColor=[1,1,1,Se],A.mat.emissive&&(A.mat.emissive.strength=$a*Se),A.mesh.visible=Se>.002}let Z=V.flashOut??V.flash;if(ce.emissive&&(ce.emissive.strength=.5+Z*1.4),c.intensity=.7+Z*.5,V.camK==null)h.position.set(V.shake.x*.03,V.shake.y*.03,nt);else{let A=p(V.camK);h.position.set(V.shake.x*.03,V.shake.y*.03-m.y*A,nt-m.back*A),u.y=m.look*A,u.x=0,u.z=0,h.lookAt(u),h.fov=28+m.fov*A-2.2*V.fovKick,g.position.y=-.025*V.jolt}if(jt(),V.events?.length)for(let A of V.events.splice(0))Za(A);d.update(w,Fs);let G=V.t;f.position.set(-2.6+Math.sin(G*.23)*1.2,3.4+Math.cos(G*.17)*.6,6),f.lookAt({x:0,y:0,z:0})};Ke&&(Y.x=Y.tx=Ke[0],Y.y=Y.ty=Ke[1]);function Rs(w,I,E){if(!w)return[i.x(I),i.y(E),.01];let L=ge.byId[w],N=L.pivot[2],Z=(nt-N)/nt,G=L.world,A=[i.x(I)*Z,i.y(E)*Z,N];return[0,1,2].map(re=>G.r[re*3]*A[0]+G.r[re*3+1]*A[1]+G.r[re*3+2]*A[2]+G.t[re])}function As(w){let I=g.getGlobalTransform?g.getGlobalTransform():g.worldTransform,E=I.elements??I.data??I;return[0,1,2].map(L=>E[L]*w[0]+E[4+L]*w[1]+E[8+L]*w[2]+E[12+L])}function Fs(w){let I=t.getBoundingClientRect(),E=h.position,L=u,N=[L.x-E.x,L.y-E.y,L.z-E.z],Z=Math.hypot(...N);N=N.map(Rt=>Rt/Z);let G=[N[1]*0-N[2]*1,N[2]*0-N[0]*0,N[0]*1-N[1]*0],A=Math.hypot(...G);G=G.map(Rt=>Rt/A);let re=[G[1]*N[2]-G[2]*N[1],G[2]*N[0]-G[0]*N[2],G[0]*N[1]-G[1]*N[0]],oe=[w[0]-E.x,w[1]-E.y,w[2]-E.z],ke=oe[0]*G[0]+oe[1]*G[1]+oe[2]*G[2],Se=oe[0]*re[0]+oe[1]*re[1]+oe[2]*re[2],gt=oe[0]*N[0]+oe[1]*N[1]+oe[2]*N[2],$t=Math.tan(h.fov*ks/2);return[I.width/2+ke/(gt*$t*I.width/I.height)*I.width/2,I.height/2-Se/(gt*$t)*I.height/2]}function Za(w){let I=s.giant||{},E=w.at==="feet"?(I.feet||[]).map(L=>["root",...L]):w.at==="window"?(I.window||[]).map(L=>[null,...L]):I.points?.[w.at]?[[w.at,...I.points[w.at]]]:[];for(let[L,N,Z]of E){let G=As(Rs(L,N,Z));w.dust&&d.burst("dust",G,Math.round(w.dust/E.length),w.s||.5),w.spark&&d.burst("spark",G,Math.round(w.spark/E.length),w.s||.5)}}Ps?(window.cap={motion:V,rot:Y,step(w,I=1){for(let E=0;E<I;E++)Ur(w,0);a.render()},setRot(w,I){Y.x=Y.tx=w,Y.y=Y.ty=I},poke:()=>V.poke(),trigger:(w,I)=>V.trigger(w,I,1),auto(w){V.auto=w},pose(w){V.pose=w},screen(w,I,E){let L=Rs(w,I,E);return[...Fs(As(L)),L[2]]},config:()=>s},Ur(0,0),a.render(),window.captureReady=!0):a.ticker.add(w=>Ur(Math.min(w.deltaMS,50)/1e3,performance.now())),window.__fps={frames:0,t0:performance.now()},a.ticker.add(()=>{window.__fps.frames++})}Hl().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message});
