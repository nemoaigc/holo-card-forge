import"./chunk-QCZRRIGP.js";import{a as js,b as Ys,e as si}from"./chunk-UY6RMRNI.js";import{$a as ti,A as Cs,Aa as Us,B as Ds,Ba as yt,C as Ss,Ca as Gs,Da as Hs,E as A,Ea as qs,F as ae,G as Q,Ga as Kt,H as nt,Ha as Ks,I as Is,Ia as Ws,J as Bs,Ja as $s,K as Ps,L as ks,M as Rs,N as Ms,Na as Xs,O as Fs,Oa as Qe,Va as Qs,Wa as Js,Xa as Zs,Y as Es,Z as _t,_ as xt,_a as ei,a as xr,ab as Cr,b as V,ba as qt,bb as ri,c as _s,ca as ye,d as xs,db as Wt,e as Ut,ea as wr,eb as ii,f as Fe,fa as Tr,g as ys,h as Gt,ha as Ls,i as xe,j as q,k as Ee,ka as As,l as vs,m as re,n as bs,o as Le,p as ws,q as U,qa as Ae,r as br,ra as Oe,ta as Xe,ua as Os,va as ve,wa as Vs,x as Ht,xa as Ns,z as Ts,za as zs}from"./chunk-IYZTZ7FL.js";import{e as ms,f as Vt}from"./chunk-XFOYYSYP.js";import{b as Nt}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as gs}from"./chunk-Q2WBALNZ.js";import{g as gt,k as ps}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as Me,n as fs}from"./chunk-I2ZM75GX.js";import{a as ls,j as Ot,q as us,r as vr,s as ds,w as zt}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as At,C as hs,E as Y,Q as it,R as _e,T as Re,V as me,W as pt,X as ot,a as he,b as Ye,d as ue,e as Rt,f as Mt,g as Ft,h as Et,n as H,o as Lt,q as st,w as W,x as yr}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var oi=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};var j=class $t extends ot{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return $t._empty??=(()=>{let e=new $t({attributes:{}});return e.destroy=At,e})()}bounds3D;boundsSphere;get vertexCount(){return Ms(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new nt("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let i=0;i<r.length;i++){let o=r[i],n=e[o];n.instance||(s+=`${o}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...$t.defaultOptions,...e};let{positions:r,uvs:s,normals:i,tangents:o,joints:n,weights:a,colors:c,colors1:h}=e,u=e.shrinkBuffersToFit,l={};if(e.attributes)l=e.attributes;else if(e.interleave)l=Rs(e,u);else{let d=(m,f,p,b,_)=>{let w=Bs(m,f,p,b,_);if(!w)return;let y=new pt({data:w.data,label:`attribute-mesh-${f.toLowerCase().substring(1)}`,shrinkToFit:u,usage:me.VERTEX|me.COPY_DST});l[f]={buffer:y,format:w.format,stride:w.size*w.data.BYTES_PER_ELEMENT,offset:0}};d(r,"aPosition",3),d(s,"aUV",2),d(i,"aNormal",3,"norm",e.quantizeNormals??!0),d(o,"aTangent",4,"norm",e.quantizeTangents??!0),d(n,"aJoints",4,"int"),d(a,"aWeights",4,"norm"),d(c,"aColor",4,"norm"),d(h,"aColor1",4,"norm")}if(super({attributes:l,indexBuffer:e.indices instanceof pt?e.indices:Fs(e.indices,l,u),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(d=>!!d.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:d,format:m}=Is(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=ks(d)}else this.bounds3D=new re;this.boundsSphere=new Q().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let i=0;i<r.length;i++)r[i].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let i=0;i<s.length;i++)s[i]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function ni(t){return t.geometry instanceof j}function jt(t,e){return e===null?null:typeof e=="string"?e==="box"?ni(t)?t.geometry.bounds3D:ws(t,new re,!1):e==="geometry"?ni(t)?t.geometry:(H("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(H(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof re?e:e instanceof Q?e.radius<0?(H("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof j||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(H("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Dr=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var Sr=new Q,se=class ai extends U{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=j.EMPTY,material:s=Xe.EMPTY,skeleton:i,castShadow:o,receiveShadow:n,billboardMode:a,weights:c,hitVolume:h,width:u,height:l,depth:d,parent:m,...f}={...ai.defaultOptions,...W(e)};super({label:"Mesh3D",...f}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=i,o&&(this._enabledPassBits=A.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Dr(c??new Float32Array(r.morphTargetCount))),h!==void 0&&(this.hitVolume=h),u!==void 0&&(this.width=u),l!==void 0&&(this.height=l),d!==void 0&&(this.depth=d),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=jt(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new Dr(new Float32Array(r)):void 0;this._morph=s;let i=this._view3d;i&&(e&&!s?i._morphedMeshes.remove(this):!e&&s&&i._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===j.EMPTY||this._material===Xe.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&A.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(A.SHADOW):this._disablePassBit(A.SHADOW)}enablePass(e){this._enablePassBit(br.getOrAllocate(e))}disablePass(e){let r=br.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(A.TRANSPARENT|A.TRANSMISSION)?r&~A.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new Q;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(Sr.copyFrom(r.boundsSphere),Sr.radius+=r._morphBoundsExpansion,Sr.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let i=this._geometry;r.writeBoundingSphere(e,s.elements,0,i,this._morph?i._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Le(e,"geometry")&&this._destroyGeometry(),Le(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var ci=class Yt{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>Yt._scratchBuffer.length&&(Yt._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let i=this.weight;if(i===0)return;let o=Yt._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let h=0;h<n.length;h++){let u=n[h],l=a[h];if(!l)continue;let d=c[h];if(!l.dirty)c[h]=u.evaluate(this.time,d,l.values),l.weight=i,l.dirty=!0;else{c[h]=u.evaluate(this.time,d,o);let m=l.weight+i;m>0&&u.blendInto(l.values,o,i/m),l.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let i=0;i<e.length;i++){let o=r[i];s[i]=e[i].evaluate(this.time,s[i],o.values),o.binding.apply(o.values)}}};var ee=class{};var li=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var hi=class extends ee{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var ui=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],i=t[3],o=e*e+r*r+s*s+i*i;if(o===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(o);this._target.set(e*n,r*n,s*n,i*n)}};var di=class extends ee{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var mi=class extends ee{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],i=t[1],o=t[2],n=t[3],a=s*s+i*i+o*o+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=i*c,r[e+2]=o*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var fi=class extends ee{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var pi=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var gi=class extends ee{apply(){}};function _i(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let i=t.boneIndex;switch(t.channel){case"position":return new di(t.skeleton,i*3);case"quaternion":return new mi(t.skeleton,i*4);case"scale":return new fi(t.skeleton,i*3)}}let e=t.target;if(!e)return new gi;let r=t.channel,s=e[r];return s instanceof V||s instanceof bs?new pi(s):s instanceof Ee||s instanceof vs?new ui(s):typeof s=="number"?new hi(e,r):va(s)?new li(s):new gi}function va(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var xi=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var yi=class vi{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:i,autoUpdate:o,autoPlay:n}={...vi.defaultOptions,...W(e)};this.target=r,this._nodeMap=i,this._autoUpdate=o,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new ci(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,i=s.length;this._updating=!0;for(let a=0;a<i;a++)s[a]._update(r);let o=this._accumulatorList,n=o.length;for(let a=0;a<n;a++){let c=o[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<i;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(vr.shared.add(this._onTick,void 0,us.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(vr.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),i=s.pop(),o=s.join("."),n,a,c=-1;if(this._nodeMap){let l=parseInt(o,10);if(!isNaN(l)){let d=this._nodeMap[l];d&&(d instanceof U?n=d:(a=d.skeleton,c=d.boneIndex))}}if(!n&&!a){let l=bi(this.target,o);n=l?.node,a=l?.skeleton,c=l?.boneIndex??-1}let h=_i({target:n,channel:i,skeleton:a,boneIndex:c}),u=new xi(h,e.valueSize);return this._accumulators[r]=u,this._accumulatorList.push(u),u}};function bi(t,e){if(t.label===e)return{node:t};if(t instanceof se&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=bi(r,e);if(s)return s}}function ba(t,e,r){let s=0,i=r;for(;i-s>1;){let o=s+i>>1;t[o]<=e?s=o:i=o}return s}var at=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let i=0;i<s;i++)t[i]+=(e[i]-t[i])*r}evaluate(t,e,r){let s=this.times,i=this.values,o=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let l=n;for(let d=0;d<n;d++)r[d]=i[l+d]}else for(let l=0;l<n;l++)r[l]=i[l];return 0}if(t>=s[o-1]){if(this.interpolation==="CUBICSPLINE"){let l=(o-1)*3*n+n;for(let d=0;d<n;d++)r[d]=i[l+d]}else{let l=(o-1)*n;for(let d=0;d<n;d++)r[d]=i[l+d]}return o-2}for(s[e]>t&&(e=ba(s,t,e));e<o-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let l=e*n;for(let d=0;d<n;d++)r[d]=i[l+d];return e}let c=s[e],h=s[a]-c,u=(t-c)/h;return this.interpolate(e,a,u,h,r),e}interpolate(t,e,r,s,i){let o=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,h=e*a,u=r*r,l=u*r,d=3*u-2*l,m=l-u,f=1-d,p=m-u+r;for(let b=0;b<n;b++){let _=o[c+n+b],w=o[c+n*2+b]*s,y=o[h+b]*s,x=o[h+n+b];i[b]=f*_+p*w+d*x+m*y}}else{let a=t*n,c=e*n;for(let h=0;h<n;h++){let u=o[a+h],l=o[c+h];i[h]=u+(l-u)*r}}}};var wi=class extends at{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],i=t[1],o=t[2],n=t[3],a=e[0],c=e[1],h=e[2],u=e[3];s*a+i*c+o*h+n*u<0&&(a=-a,c=-c,h=-h,u=-u),t[0]=s+(a-s)*r,t[1]=i+(c-i)*r,t[2]=o+(h-o)*r,t[3]=n+(u-n)*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);let o=i[0],n=i[1],a=i[2],c=i[3],h=1/Math.sqrt(o*o+n*n+a*a+c*c);i[0]*=h,i[1]*=h,i[2]*=h,i[3]*=h}else Ee.slerpFlat(i,0,this.values,t*4,this.values,e*4,r)}};var Xt=class extends at{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,i){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,i);return}let o=this.values,n=t*3,a=e*3,c=o[n],h=o[n+1],u=o[n+2];i[0]=c+(o[a]-c)*r,i[1]=h+(o[a+1]-h)*r,i[2]=u+(o[a+2]-u)*r}};var Ti=["right","left","top","bottom","front","back"],Ci={extension:{type:he.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return Fe(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=await Promise.all(Ti.map(async c=>{let h=i+s[c];return[c,await r.load({src:h,parser:"texture"})]})),n=Object.fromEntries(o),a=Nt.basename(t,".cubemap");return xe.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,i=Ti.map(o=>s[o]._sourceOrigin);t.destroy(!0),await r.unload(i)}};var Qt={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function Jt(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,i=new r(s*4),o=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;i[c]=t[a],i[c+1]=t[a+1],i[c+2]=t[a+2],i[c+3]=o}return i}var Ir={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var wa="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Ta;function Di(){return Ta??=URL.createObjectURL(new Blob([wa],{type:"text/javascript;charset=utf-8"}))}var be,Ca=0,Zt={},ct={};function Si(t){for(let e in ct)ct[e](new Error(`Draco worker: ${t}`)),delete Zt[e],delete ct[e];be?.terminate(),be=void 0}function Da(){return be||(be=new Worker(Di()),be.onmessage=t=>{let{id:e,success:r,indices:s,attributes:i,error:o}=t.data;r&&s&&i?Zt[e]?.({indices:s,attributes:i}):ct[e]?.(new Error(o??"Draco decode failed")),delete Zt[e],delete ct[e]},be.onerror=t=>Si(t.message||"uncaught error"),be.onmessageerror=()=>Si("message deserialization failed"),be.postMessage({type:"init",jsUrl:Ir.jsUrl,wasmUrl:Ir.wasmUrl})),be}function Ii(t,e){let r=Da(),s=Ca++;return new Promise((i,o)=>{Zt[s]=i,ct[s]=o,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function Bi(t,e,r,s){let i=t.bufferViews[s.bufferView],o=e[i.buffer],n=i.byteOffset??0,a=o.slice(n,n+i.byteLength),c={},h=Object.keys(s.attributes);for(let d=0;d<h.length;d++){let m=h[d],f=r.attributes[m];if(f===void 0)continue;let p=t.accessors[f];c[m]={dracoId:s.attributes[m],componentType:p.componentType}}let u=await Ii(a,c),l={indices:u.indices};for(let d=0;d<h.length;d++){let m=h[d];if(!u.attributes[m])continue;let f=Qt[m];if(f){let p=u.attributes[m];l[f]=f==="colors"||f==="colors1"?Jt(p,t.accessors[r.attributes[m]].type==="VEC3"?3:4):p}else ye(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return l}var Br;function Sa(){return Br||(Br=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Br}async function Pi(t,e){let r=t.bufferViews;if(!r)return;let s=await Sa();await Promise.all(r.map(async i=>{let o=i.extensions?.EXT_meshopt_compression??i.extensions?.KHR_meshopt_compression;if(!o)return;let n=e[o.buffer],a=new Uint8Array(n,o.byteOffset??0,o.byteLength),c=await s.decodeGltfBufferAsync(o.count,o.byteStride,a,o.mode,o.filter??"NONE"),h=e.length;e.push(c.buffer),i.buffer=h,i.byteOffset=0,i.byteLength=o.count*o.byteStride,delete i.extensions?.EXT_meshopt_compression,delete i.extensions?.KHR_meshopt_compression}))}async function er(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Pi(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,i=[];for(let o=0;o<r.length;o++){let n=r[o].buffer;s.has(n)||(s.set(n,i.length),i.push(e[n]))}for(let o=0;o<r.length;o++)r[o].buffer=s.get(r[o].buffer);e.length=0;for(let o=0;o<i.length;o++)e.push(i[o])}var tr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!_t.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Ia={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Ba={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},rr={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function ki(t){let e=Ia[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=Ba[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,i=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${i}`}var Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pa={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Ri={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function we(t,e,r,s=!1){let i=t.accessors[r];if(i.sparse)return ka(t,e,r);let o=t.bufferViews[i.bufferView],n=e[o.buffer],a=i.componentType,c=Pr[a],h=Ri[i.type],u=(o.byteOffset??0)+(i.byteOffset??0),l=Pa[a],d=h*l,m=o.byteStride??d,f=i.count;if(m===d){let x=new c(n,u,f*h);return s?x.slice():x}let p=new c(n),b=u/l,_=m/l,w=new c(f*h),y=0;for(let x=0;x<f;x++){let T=b+x*_;for(let v=0;v<h;v++)w[y++]=p[T+v]}return w}function ka(t,e,r){let s=t.accessors[r],i=s.sparse,o=s.componentType,n=Pr[o],a=Ri[s.type],c=s.count*a,h=new n(c);if(s.bufferView!==void 0){let p=t.bufferViews[s.bufferView],b=(p.byteOffset??0)+(s.byteOffset??0);h.set(new n(e[p.buffer],b,c))}let u=t.bufferViews[i.indices.bufferView],l=Pr[i.indices.componentType],d=new l(e[u.buffer],(u.byteOffset??0)+(i.indices.byteOffset??0),i.count),m=t.bufferViews[i.values.bufferView],f=new n(e[m.buffer],(m.byteOffset??0)+(i.values.byteOffset??0),i.count*a);if(a===3)for(let p=0;p<i.count;p++){let b=d[p]*3,_=p*3;h[b]=f[_],h[b+1]=f[_+1],h[b+2]=f[_+2]}else for(let p=0;p<i.count;p++){let b=d[p]*a,_=p*a;for(let w=0;w<a;w++)h[b+w]=f[_+w]}return h}var Ra={translation:Xt,rotation:wi,scale:Xt},Ma={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Fi(t,e,r){t.animations&&t.animations.forEach((s,i)=>{let o=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],h=a.target,u=Fa(h,c,t,e);u&&o.push(u)});let n=s.name||`anim_${i}`;r.animations[n]=new oi({label:n,tracks:o})})}function Mi(t,e,r){let s=we(t,e,r);if(s instanceof Float32Array)return s;let i=t.accessors[r],o=s,n=new Float32Array(o.length);if(i.normalized===!0){let a=rr[i.componentType]??1;if(i.componentType===5120||i.componentType===5122)for(let c=0;c<o.length;c++){let h=o[c]*a;n[c]=h<-1?-1:h}else for(let c=0;c<o.length;c++)n[c]=o[c]*a}else n.set(o);return n}function Fa(t,e,r,s){let i=Mi(r,s,e.input),o=Mi(r,s,e.output),n=`${t.node.toString()}.${Ma[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=i.length>0?o.length/i.length:1,h=a==="CUBICSPLINE"?c/3:c;return new at({label:n,times:i,values:o,interpolation:a,valueSize:h})}return new(Ra[t.path]??Xt)({label:n,times:i,values:o,interpolation:a})}function Ei(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let i=r.perspective;return{fov:i.yfov*Rt,near:i.znear,far:i.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var vt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Je={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var kr={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var Li=class extends Xe{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new Ht({});let e=[kr,Je,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[kr,Je];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(vt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var Ai={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Te(t){let e=Object.entries(t),r=e.filter(([,i])=>i.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(o){this._material=o,this._data=o.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=ue.shared.setValue([Ae(c[0]),Ae(c[1]),Ae(c[2])]).toNumber()}}}for(let[i,o]of e){let n;switch(o.kind){case"lane":{let{field:a,lane:c}=o;n={get(){return this._data[a][c]},set(h){let u=this._data[a];u[c]!==Math.fround(h)&&(u[c]=h,this._material.update())}};break}case"scalar":{let{field:a}=o;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[i]},set(a){let c=ue.shared.setValue(a);this._tints[i]=c.toNumber(),Oe(this._colours[i],0,c),this._material.update()}};break;case"texture":{let{slot:a}=o;n={get(){return this._material.textures[a]}},o.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,i,n)}return s}function Ve(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var Oi=Te({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var Vi="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",Ni="normalize(gl_FrontFacing ? vNormal : -vNormal)";function zi(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Vi}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Vi};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${Ni}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${Ni};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[ve,Os]:[ve],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var Ui=zi(!1),Gi=zi(!0);var Rr={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var Hi={name:"iridescence",requires:[ve],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var Ea=`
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
`;function qi(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${Ea}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var Mr=qi({name:"pbrLighting",requires:[ve],preLighting:{gpu:`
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
`}});var sr={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var Ki={name:"sheen",requires:[ve],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var Wi={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var $i={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var ji={name:"transmission",requires:[$i],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var La=Te({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),Aa=Te({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),Oa=Te({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),Va=Te({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),Na=Te({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),za=Te({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),Ce=class extends Xe{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:i,clearcoat:o,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),i&&(this._passBit=this._passBit&~A.MATERIAL_PASS_MASK|A.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??Es,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(Ai)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(Wi)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(Hi)),i&&(c.transmission=i.texture,c.thickness=i.thicknessTexture,this._featureBits.push(ji)),o&&(c.clearcoat=o.texture,c.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(c.clearcoatNormal=o.normalTexture,this._featureBits.push(Gi)):this._featureBits.push(Ui)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(Ki)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(Ns)):this._featureBits.push(Vs)),this._deriveLayoutFromBits([sr,Je,...this._featureBits,...this.extraBits],c);let h=this.data;h.pbrParams[0]=t.metallic??0,h.pbrParams[1]=t.roughness??1,h.pbrParams[2]=t.occlusionStrength??1,h.pbrParams[3]=t.ior??1.5,h.normalScale=t.normalScale??1,h.transmissionVolume[2]=1e10;let u=h.attenuationColorIrid;if(Oe(u,0,ue.shared.setValue(16777215)),u[3]=1.3,e){let l=this.emissive=new Oi(this);l.color=e.color??16777215,l.strength=e.strength??1}if(r){let l=this.specular=new La(this);l.color=r.color??16777215,l.factor=r.factor??1}if(s){let l=this.iridescence=new Aa(this);l.factor=s.factor??1,l.ior=s.ior??1.3,l.thicknessMaximum=s.thicknessMaximum??400,l.thicknessMinimum=s.thicknessMinimum??0}if(i){let l=this.transmission=new Oa(this);l.factor=i.factor??1,l.thickness=i.thickness??0,l.attenuationDistance=i.attenuationDistance??1e10,l.attenuationColor=i.attenuationColor??16777215}if(o){let l=this.clearcoat=new Va(this);l.factor=o.factor??1,l.roughness=o.roughness??0,l.normalScale=o.normalScale??1}if(n){let l=this.sheen=new Na(this);l.color=n.color??16777215,l.roughness=n.roughness??0}if(a){let l=this.anisotropy=new za(this);l.strength=a.strength??1,l.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let i=[sr,e],o=[sr,e];return t.environment!==null&&(i.push(Rr),o.push(Rr)),i.push(Mr),o.push(Mr),i.push(Je),o.push(Je),i.push(...this._featureBits),o.push(...this._featureBits),i.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(i.push(vt),o.push(vt)),s=new Ht({}),s.update({bitsGpu:i,bitsGl:o}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:i,sheen:o,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&Ve(t),specular:e&&Ve(e),iridescence:r&&Ve(r),transmission:s&&Ve(s),clearcoat:i&&Ve(i),sheen:o&&Ve(o),anisotropy:n&&Ve(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function Ua(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let i of s){let o=i?.extensions?.KHR_texture_transform;if(o)return o}}var ir=new Set;function te(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let o=`binding:${t}:${s}`;ir.has(o)||(ir.add(o),H(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let i=e.extensions?.KHR_texture_transform?.texCoord;if(i!==void 0&&i!==s){let o=`transform:${t}:${i}`;ir.has(o)||(ir.add(o),H(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${i}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function Ga(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;te("baseColorTexture",r?.baseColorTexture,e),te("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),te("normalTexture",t.normalTexture,e),te("occlusionTexture",t.occlusionTexture,e),te("emissiveTexture",t.emissiveTexture,e),te("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),te("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),te("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),te("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),te("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),te("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),te("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),te("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),te("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),te("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function Ha(t){let e=t.name??"<unnamed>";te("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function Yi(t){let[e,r]=t.offset??[0,0],[s,i]=t.scale??[1,1],o=t.rotation??0,n=Math.cos(o),a=Math.sin(o);return new Et(s*n,s*a,-i*a,i*n,e,r)}function Xi(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function Ne(t){return[Ae(t[0]),Ae(t[1]),Ae(t[2])]}function qa(t,e){Ha(t);let r={alphaMode:Xi(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=Ne(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let i=s?.baseColorTexture?.extensions?.KHR_texture_transform;return i&&(r.uvTransform=Yi(i)),new Li(r)}function Ka(t,e){Ga(t);let r={alphaMode:Xi(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let l={color:Ne(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(l.texture=e.textures[t.emissiveTexture.index]),r.emissive=l}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let l=t.pbrMetallicRoughness;l.baseColorFactor!==void 0&&(r.baseColor=Ne(l.baseColorFactor),r.alpha=l.baseColorFactor[3]),l.metallicFactor!==void 0&&(r.metallic=l.metallicFactor),l.roughnessFactor!==void 0&&(r.roughness=l.roughnessFactor),l.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[l.baseColorTexture.index]),l.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[l.metallicRoughnessTexture.index])}let s=Ua(t);s&&(r.uvTransform=Yi(s));let i=t.extensions?.KHR_materials_transmission;if(i){let l={factor:i.transmissionFactor??0};i.transmissionTexture&&(l.texture=e.textures[i.transmissionTexture.index]);let d=t.extensions?.KHR_materials_volume;d&&(l.thickness=d.thicknessFactor??0,l.attenuationDistance=d.attenuationDistance??1/0,l.attenuationColor=Ne(d.attenuationColor??[1,1,1]),d.thicknessTexture&&(l.thicknessTexture=e.textures[d.thicknessTexture.index])),r.transmission=l,((l.factor??0)>0||l.texture!==void 0)&&r.alphaMode!=="opaque"&&(H(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let o=t.extensions?.KHR_materials_ior;o&&(r.ior=o.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let l={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},d=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;d!==void 0&&(l.texture=e.textures[d]),m!==void 0&&(l.thicknessTexture=e.textures[m]),r.iridescence=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let l={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(l.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(l.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(l.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(l.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=l}let c=t.extensions?.KHR_materials_sheen;if(c){let l={color:Ne(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},d=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;d!==void 0&&(l.texture=e.textures[d]),m!==void 0&&(l.roughnessTexture=e.textures[m]),r.sheen=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let h=t.extensions?.KHR_materials_specular;if(h){let l={factor:h.specularFactor??1,color:Ne(h.specularColorFactor??[1,1,1])},d=h.specularColorTexture?.index,m=h.specularTexture?.index;d!==void 0&&(l.colorTexture=e.textures[d]),m!==void 0&&(l.texture=e.textures[m]),r.specular=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let u=t.extensions?.KHR_materials_anisotropy;if(u){let l={strength:u.anisotropyStrength??0,rotation:u.anisotropyRotation??0},d=u.anisotropyTexture?.index;d!==void 0&&(l.texture=e.textures[d]),r.anisotropy=l}return new Ce(r)}function Wa(t,e){return t.extensions?.KHR_materials_unlit?qa(t,e):Ka(t,e)}function Qi(t,e){let r=t.materials??[];r.forEach((s,i)=>{let o=Wa(s,e);o.label=s.name,e.materials[i]=o,s.name&&(e.material[s.name]=o)}),t.meshes?.some(s=>s.primitives.some(i=>i.material===void 0))&&(e.materials[r.length]=new Ce({metallic:1,roughness:1}))}var $a={directional:0,point:1,spot:2};function Ji(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,i=r.spot?.innerConeAngle??0;return{name:r.name,color:Ne(r.color??[1,1,1]),intensity:r.intensity,type:$a[r.type],range:r.range??0,coneAngle:s*Rt,penumbra:s>0?Math.max(0,Math.min(1,1-i/s)):0}}))}var or=5126,ja={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function Ya(t,e,r){let s={},i=r.extensions?.KHR_draco_mesh_compression;if(i)Object.assign(s,await Bi(t,e,r,i));else{if(r.indices!==void 0){let a=we(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Qt[a];if(c){let h=r.attributes[a],u=we(t,e,h),l=t.accessors?.[h];if((c==="colors"||c==="colors1")&&l){s[c]=Jt(u,l.type==="VEC3"?3:4);continue}s[c]=u}else ye(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=Xa(t,e,r.targets);a&&(s.morphTargets=a)}}let o=r.attributes.TEXCOORD_0;o!==void 0&&t.accessors&&(s.uvs=Zi(s.uvs,t.accessors[o]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=Zi(s.positions,a);let{min:c,max:h}=a;if(c&&h){let u=a.normalized?rr[a.componentType]:1;s.bounds3D=new re(new V(c[0]*u,c[1]*u,c[2]*u),new V(h[0]*u,h[1]*u,h[2]*u))}else if(a.componentType!==or)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=ja[r.mode??4],new j(s)}function Zi(t,e){return e.componentType===or||!ArrayBuffer.isView(t)?t:{buffer:new pt({data:e.type==="VEC3"?Ps(t):t,usage:me.VERTEX|me.COPY_DST}),format:ki(e)}}function Xa(t,e,r){let s=[],i=0;for(let o=0;o<r.length;o++){let n=r[o].POSITION;if(n===void 0){H(`[@pixi/3d] morph target ${o} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==or){H(`[@pixi/3d] morph target ${o} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:we(t,e,n,!0)},h=r[o].NORMAL;if(h!==void 0){let u=t.accessors?.[h];u&&u.componentType!==or?H(`[@pixi/3d] morph target ${o} has non-float NORMAL deltas; morphing positions only.`):(c.normals=we(t,e,h,!0),i++)}s.push(c)}if(i>0&&i<s.length){H("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let o of s)o.normals=void 0}return s.length>0?s:void 0}async function eo(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,i)=>{let o=await Promise.all(s.primitives.map(a=>Ya(t,e,a))),n=o[0]?.morphTargetCount??0;for(let a=1;a<o.length;a++)o[a].morphTargetCount!==n&&H(`[@pixi/3d] mesh ${i} primitive ${a} has ${o[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[i]=o,s.name&&o.length>0&&(r.geometry[s.name]=o[0])}))}function to(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let i=r.children??[],o={label:r.name||`node_${s}`,children:i};if(r.matrix&&r.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),Qa(r.matrix,o.position,o.rotation,o.scale)):(r.translation&&(o.position=new Float32Array(r.translation)),r.scale&&(o.scale=new Float32Array(r.scale)),r.rotation&&(o.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(o.camera=r.camera),r.mesh!==void 0){o.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;o.materials=n.primitives.map(h=>h.material??a);let c=r.weights??n.weights;c&&(o.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(o.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(o.visible=!1)),r.skin!==void 0&&(o.skin=r.skin),o}))}function Qa(t,e,r,s){let i=t,o=Math.sqrt(i[0]*i[0]+i[1]*i[1]+i[2]*i[2]),n=Math.sqrt(i[4]*i[4]+i[5]*i[5]+i[6]*i[6]),a=Math.sqrt(i[8]*i[8]+i[9]*i[9]+i[10]*i[10]);i[0]*(i[5]*i[10]-i[9]*i[6])-i[4]*(i[1]*i[10]-i[9]*i[2])+i[8]*(i[1]*i[6]-i[5]*i[2])<0&&(o=-o),e[0]=i[12],e[1]=i[13],e[2]=i[14];let c=1/o,h=1/n,u=1/a,l=i[0]*c,d=i[1]*c,m=i[2]*c,f=i[4]*h,p=i[5]*h,b=i[6]*h,_=i[8]*u,w=i[9]*u,y=i[10]*u,x=l+p+y;if(x>0){let T=.5/Math.sqrt(x+1);r[3]=.25/T,r[0]=(b-w)*T,r[1]=(_-m)*T,r[2]=(d-f)*T}else if(l>p&&l>y){let T=2*Math.sqrt(1+l-p-y);r[3]=(b-w)/T,r[0]=.25*T,r[1]=(f+d)/T,r[2]=(_+m)/T}else if(p>y){let T=2*Math.sqrt(1+p-l-y);r[3]=(_-m)/T,r[0]=(f+d)/T,r[1]=.25*T,r[2]=(w+b)/T}else{let T=2*Math.sqrt(1+y-l-p);r[3]=(d-f)/T,r[0]=(_+m)/T,r[1]=(w+b)/T,r[2]=.25*T}s[0]=o,s[1]=n,s[2]=a}function ro(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var ze=new q,Ja=new q,Za=new q,bt=new V,wt=new Ee,Fr=new V,ec=new V(1,1,1),tc=1e-6;function io(t,e,r){if(!t.skins){r.skins=[];return}let s=sc(t.nodes),i=new Map,o=[],n=[],a=t.skins.map(u=>({skinRaw:u,parentNode:ic(u.joints,s),nodes:[]})),c=u=>{if(u.nodes=nc(u.skinRaw.joints,u.parentNode,s),!!r.nodes)for(let l of u.nodes){if(oo(t.nodes,l,i))continue;let d=r.nodes[l];d&&(d.isJoint=!0)}};a.forEach(c);let h=!0;for(;h;){h=!1;for(let u of a){let l=oc(u.parentNode,s,t.nodes,r.nodes);l!==u.parentNode&&(u.parentNode=l,c(u),h=!0)}}for(let{skinRaw:u,parentNode:l,nodes:d}of a){let m=we(t,e,u.inverseBindMatrices),f=u.joints,p=new Map;d.forEach((v,M)=>p.set(v,M));let b=d.length,_=new Int16Array(b),w=new Int32Array(b);for(let v=0;v<b;v++){let M=d[v],B=s[M];w[v]=M;let g=p.get(B);_[v]=g!==void 0?g:-1}let y=new Int16Array(f.length);for(let v=0;v<f.length;v++)y[v]=p.get(f[v]);let x=d.map(v=>t.nodes?.[v]?.name||`node_${v}`),T=o.findIndex(v=>so(v.skeletonNodes,w)&&so(v.inverseBindMatrices,m));if(T!==-1){n.push(T);continue}n.push(o.length),o.push({name:u.name,inverseBindMatrices:m,skeletonParent:_,skeletonNodes:w,skeletonJoints:y,skeletonLabels:x,parentNode:l,bindShapeMatrix:rc(f[0],l,s,r.nodes,m)})}if(r.skins=o,r.nodes)for(let u of r.nodes)u.skin!==void 0&&(u.skin=n[u.skin])}function rc(t,e,r,s,i){if(t===void 0||!s)return;ze.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let h=s[c];h&&(h.position?bt.fromArray(h.position):bt.set(0,0,0),h.rotation?wt.fromArray(h.rotation):wt.set(0,0,0,1),ze.premultiply(Ja.compose(bt,wt,h.scale?Fr.fromArray(h.scale):ec)))}ze.multiply(Za.fromArray(i));let o=ze.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(o[c]-(c%5===0?1:0))<tc;if(n)return;let a=ze.determinant();if(!(a===0||!Number.isFinite(a)))return ze.decompose(bt,wt,Fr),ze.compose(bt,wt,Fr),new Float32Array(ze.elements)}function so(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function sc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(i=>{e[i]=s})}),e}function oo(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let i=t?.[e],o=i?.mesh!==void 0;if(!o&&i?.children){for(let n of i.children)if(oo(t,n,r)){o=!0;break}}return r.set(e,o),o}function ic(t,e){let r=new Set(t),s;for(let i of t){let o=e[i];if(r.has(o))continue;let n=[];for(let a=o;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function oc(t,e,r,s){let i=t;for(let o=t;o!==-1;o=e[o]){let n=r?.[o];(n?.mesh!==void 0&&n.skin!==void 0||s?.[o]?.isJoint)&&(i=e[o])}return i}function nc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let i=new Map,o=n=>{if(i.has(n))return i.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return i.set(n,a),a};return Array.from(s).sort((n,a)=>o(n)-o(a))}var ac={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function ao(t,e,r){t.textures&&t.textures.forEach((s,i)=>{let o=e[s.source],n={...ac,...t.samplers?.[s.sampler]},a=o.source.style;a.addressModeU=no(n.wrapS),a.addressModeV=no(n.wrapT),a.magFilter=cc(n.magFilter),a.minFilter=lc(n.minFilter),o.source.autoGenerateMipmaps=!(o.source instanceof Gt)&&hc(n.minFilter),r.textures[i]=o,s.name&&(r.texture[s.name]=o)})}function no(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function cc(t){return t===9728?"nearest":"linear"}function lc(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function hc(t){return t!==9728&&t!==9729}async function nr(t,e=[],r=[]){let s={};to(t,s),ro(t,s),Ji(t,s),Ei(t,s);let i=new tr(s);return Fi(t,e,i),io(t,e,s),ao(t,r,i),await eo(t,e,i),Qi(t,i),i}function co(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let o,n=[],a=12;for(;a<i;){let c=e.getUint32(a,!0),h=e.getUint32(a+4,!0);if(a+=8,h===1313821514){let u=new TextDecoder().decode(new Uint8Array(t,a,c));o=JSON.parse(u)}else if(h===5130562){let u=t.slice(a,a+c);n.push(u)}a+=c}if(!o)throw new Error("GLB file contains no JSON chunk");return{json:o,buffers:n}}var lo;Lt.register({clear:()=>{lo=void 0}});async function ar(t,e,r,s){let i=t.images??[],o=[],n=[],a=Array.from(await dc(t,s),async([h,u])=>{let l=i[h];if(l.uri){let d=l.uri.startsWith("data:")?l.uri:e+l.uri;o.push(d),n[h]=await s.load({src:d,parser:u})}else if(l.bufferView!==void 0){let d=await mc(l.bufferView,l.mimeType,t,await r);o.push(d);try{n[h]=await s.load({src:d,parser:u})}finally{URL.revokeObjectURL(d)}}}),c=(await Promise.allSettled([...a,r])).find(h=>h.status==="rejected");if(c)throw await s.unload(o),c.reason;return{textures:n,urls:o}}var uc=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function dc(t,e){let r=new Map,s=t.textures??[],i={KHR_texture_basisu:e.parsers.some(o=>o.id==="ktx2"),EXT_texture_avif:s.some(o=>o.extensions?.EXT_texture_avif)&&await(lo??=xs.test()),EXT_texture_webp:!0};return s.forEach((o,n)=>{let a=o.extensions??{},c=uc.find(({name:h})=>i[h]&&a[h]);if(c)o.source=a[c.name].source,r.set(o.source,c.parser);else if(o.source!==void 0)r.set(o.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function mc(t,e,r,s){let i=r.bufferViews[t],o=s[i.buffer],n=new Blob([new Uint8Array(o,i.byteOffset||0,i.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var ho={extension:{type:he.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Ut(t,"model/gltf-binary")||Fe(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),i=t.substring(0,t.lastIndexOf("/")+1),{json:o,buffers:n}=co(s);fc(o.buffers??[],n),await er(o,n);let a=await ar(o,i,n,r),c=await nr(o,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function fc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||H(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var uo={extension:{type:he.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Ut(t,"model/gltf+json")||Fe(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),i=t.substring(0,t.lastIndexOf("/")+1),o=(s.buffers||[]).map(async h=>{if(h.uri){if(h.uri.startsWith("data:"))return await(await fetch(h.uri)).arrayBuffer();let u=i+h.uri;return await(await fetch(u)).arrayBuffer()}if(h.extensions?.EXT_meshopt_compression?.fallback===!0||h.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(o).then(async h=>(await er(s,h),h)),a=await ar(s,i,n,r),c=await nr(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var fo=new Float32Array(1),pc=new Uint32Array(fo.buffer);function Er(t,e){if(!(t>0))return 0;fo[0]=Math.min(t,qs);let r=pc[0],s=(r>>>23&255)-112;if(s<=0)return 0;let i=23-e;return(s<<e|r>>>i&(1<<e)-1)+(r>>>i-1&1)}function gc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function _c(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let i=0;i<r;i++){let o=(s*2*e+i*2)*3,n=o+e*3,a=(s*r+i)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[o+c]+t[o+3+c]+t[n+c]+t[n+3+c])}}function mo(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(Er(t[s*3],6)|Er(t[s*3+1],6)<<11|Er(t[s*3+2],5)<<22)>>>0;return r}function po(t,e,r){let{width:s,height:i,data:o}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let p=0;p<6;p++){for(let _=0;_<e;_++){let w=(_+.5)/e*2-1;for(let y=0;y<e;y++){let x=(y+.5)/e*2-1;gc(p,x,w,n);let T=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),v=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,M=(.5-Math.asin(n[1]/T)/Math.PI)*i-.5,B=Math.floor(v),g=Math.max(0,Math.floor(M)),C=v-B,S=Math.min(1,Math.max(0,M-g)),k=(B%s+s)%s,P=(k+1)%s,D=Math.min(g,i-1)*s,R=Math.min(g+1,i-1)*s,L=(_*e+y)*3;for(let E=0;E<3;E++){let N=o[(D+k)*3+E]*(1-C)+o[(D+P)*3+E]*C,J=o[(R+k)*3+E]*(1-C)+o[(R+P)*3+E]*C;a[L+E]=N*(1-S)+J*S}}}let b=[mo(a,e*e)];for(let _=e;_>1;_>>=1)_c(a,_),b.push(mo(a,(_>>1)**2));c.push(new Gt({resource:b,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[h,u,l,d,m,f]=c;return xe.from({faces:{right:h,left:u,top:l,bottom:d,front:m,back:f},label:r,mipLevelCount:h.mipLevelCount})}var xc=new TextDecoder("latin1");function go(t){let e=new Uint8Array(t),r=0,s=()=>{let l=r;for(;r<e.length&&e[r]!==10;)r++;let d=xc.decode(e.subarray(l,r));return r++,d};for(let l=s();l!=="";l=s())if(l.startsWith("FORMAT=")&&l!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${l.slice(7)}"; only 32-bit_rle_rgbe is read.`);let i=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!i)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let o=Number(i[1]),n=Number(i[2]),a=new Float32Array(n*o*3),c=new Uint8Array(n*4),h=n>=8&&n<32768,u=new Float64Array(256);for(let l=1;l<256;l++)u[l]=2**(l-136);for(let l=0;l<o;l++){if(h&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let f=0;for(;f<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let p=e[r++];if(p>128){p-=128;let b=e[r++];for(let _=0;_<p;_++)c[f++*4+m]=b}else for(let b=0;b<p;b++)c[f++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let d=l*n*3;for(let m=0;m<n;m++){let f=u[c[m*4+3]];a[d]=(c[m*4]+.5)*f,a[d+1]=(c[m*4+1]+.5)*f,a[d+2]=(c[m*4+2]+.5)*f,d+=3}}return{width:n,height:o,data:a}}function yc(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var _o={extension:{type:he.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return Fe(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=go(await r.arrayBuffer()),i=e?.data?.faceSize??yc(s.width);return po(s,i,Nt.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var xo=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var yo=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let i=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(i,i+e-1),r.storeBuffer.writesSpheres)for(let o=t,n=t+e;o<n;o++)r._writeSlotSphere(o)}destroy(){this._batch=null}};var vo=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var bo=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var cr=0;function wo(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var vc={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},To=0,Co=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++To;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)ot.prototype.unload.call(r);else wo(t),cr++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new vo;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)_t.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,i=e.buffers;for(let n=0;n<i.length;n++){let a=this._capture(i[n],e,!0);a&&s.push(a)}if(!r)return;let o=r._textures;for(let n=0;n<o.length;n++){if(_t.has(o[n]))continue;let a=this._capture(o[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let o=this.bodyCount;o<this.count&&!s;o++){let n=this.commands[o];s=n!==t&&n.geometry===r&&n.captures.length>0}let i=s||r._captureTick===this.captureTick;for(let o=0;o<e.length;o++){let n=e[o];if(--n.tailOwners>0||n.generation===this.captureTick){if(!i&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==cr&&(t._lastTextureDirtyId=cr,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Kt)return;let s=r?-1:this.captureTick,i=this._captures.get(t);return i===void 0?(i=new bo(t,s,e),this._captures.set(t,i),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&i.generation!==s&&(i.generation=s,i.geometries&&(i.geometries.length=0)),e&&i.geometries&&!i.geometries.includes(e)&&i.geometries.push(e)),r&&i.tailOwners++,i}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),wo(t)&&cr++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++To,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:i}=r,o=vc;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let h=this.commands[n];h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=i,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),o.geometry=h.geometry,o.shader=h.shader,o.state=h.state,o.topology=h.topology,o.size=s[a],o.instanceCount=c,o.start=s[a+2],o.baseVertex=s[a+3],o.firstInstance=s[a+4],t.draw(o)}o.geometry=null,o.shader=null,o.state=null}replay(t,e,r,s,i=0,o=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=i;c<o;c++){let h=this.commands[c];if(h.dead){h.leftOut=!0;continue}h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=a,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),t.drawIndirect({geometry:h.geometry,shader:h.shader,state:h.state,topology:h.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var bc=/^[A-Za-z][A-Za-z0-9_]*$/,Do=["vec4<f32>","vec4<u32>","vec4<i32>"];function So(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!bc.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Do.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${Do.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=As(r),i=new Uint32Array(s.size/4),o=new Float32Array(i.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:h,value:u}=t[a.name],l=h==="vec4<f32>"?o:i;n[a.name]=c;for(let d=0;d<4;d++)l[c+d]=u[d]}return{struct:r,offsets:n,stride:i.length,defaults:i,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var wc=()=>{},Io=class extends Ks{layout;constructor(t,e,r){let s=So(t),i=e+r;super({stride:s.stride,initialSize:i,indexKey:"_instanceStoreIndex",copier:wc}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},i);let{defaults:o,stride:n}=s,a=this.u32Data;for(let c=e;c<i;c++)a.set(o,c*n)}};var Bo=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let i=this.renderableIndices[s],o=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=i,this._sortKeys[e]=o,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,i=this._sortKeys,o=this.renderableIndices;for(let n=0;n<e;n++)i[n]=t(s[o[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,i=this.indices,o=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];i[n]=s[a],o[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,i=this._sortedKeys;for(let a=0;a<e;a++)i[a]=t(r[s[a]]);let o=e*32,n=0;for(let a=1;a<e;a++){let c=i[a];if(i[a-1]<=c)continue;let h=s[a],u=a-1;do i[u+1]=i[u],s[u+1]=s[u],u--;while(u>=0&&i[u]>c);if(i[u+1]=c,s[u+1]=h,n+=a-1-u,n>o)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,i=this._localIndices,o=0;for(let f=0;f<this._pendingCount;f++){let p=this._uidToLocal.get(this._pending[f]);if(p===void 0)continue;let b=r[p];(s[b]&2)!==0&&(s[b]&=-3,i[o++]=p)}o>1&&i.subarray(0,o).sort((f,p)=>e[f]-e[p]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,h=this._mergeIndices,u=this._mergeKeys,l=0,d=0,m=0;for(;;){for(;l<c&&(s[n[l]]&1)!==0;)l++;if(l<c&&(d===o||a[l]<=e[i[d]]))h[m]=n[l],u[m++]=a[l++];else if(d<o){let f=i[d++];h[m]=r[f],u[m++]=e[f]}else break}return m!==t?!1:(this.indices=h,this._mergeIndices=n,this._sortedKeys=u,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var Lr=new Uint32Array(0),Ar=new Uint32Array(0),lr=-1,Po=-2,Or=64,Tc=60;function ko(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var Ro=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Co;drawData=new js;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new Bo(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new Ys(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Tc))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,i=this.view.count,o=e+Or;this._memberCounts.length<o&&(this._memberCounts=new Uint32Array(o*2),this._left=new Uint8Array(o*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(lr);for(let c=0;c<e;c++){let h=r[c*5+4],u=c+1<e?r[(c+1)*5+4]:i;n[c]=u-h;for(let l=h;l<u;l++){let d=s[l];d>=a.length&&(a=this._growRows(d+1)),a[d]=c}}this._recordCount=i,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(lr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=lr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,i=this._rowCommand,o=this._firstEdited,n=0;for(let g=0;g<this._joiningCount;g++){let C=e[s[g]];if(!C||(C._lastRenderPass&r)===0)continue;let S=C._storeIndex;if(S>=i.length&&(i=this._growRows(S+1)),i[S]!==lr)continue;let k=C._passCache[r];if(!k)return!1;let P=this._find(C,k);if(P<0&&(P=this._record(C,k),P<0))return!1;this._memberCounts[P]++===0&&P<this.commandList.bodyCount&&this._deadCount--,i[S]=Po-P,s[n++]=S,P<o&&(o=P)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,h=this._memberCounts,u=a.count;for(;a.count>c&&h[a.count-1]===0;)a.count--;let l=a.count;if(o===1/0)return!0;o>l&&(o=l);let d=t.count;Lr.length<d&&(Lr=new Uint32Array(Math.ceil(d*1.5))),Ar.length<l&&(Ar=new Uint32Array(l*2));let m=Lr,f=Ar,p=this.records,b=this._recordCount,_=a.commands,w=this.drawData.drawCalls,y=this._left,x=w[o*5+4],T=x,v=!1;for(let g=o;g<l;g++){let C=_[g],S=h[g],k=w[g*5+4],P=g+1<u?w[(g+1)*5+4]:b;if(w[g*5+4]=T,w[g*5+1]=S,y[g]===0)for(let D=k;D<P;D++)m[T++]=p[D];else{y[g]=0;for(let D=k;D<P;D++){let R=p[D];i[R]>=0&&(m[T++]=R)}}f[g]=T,T=w[g*5+4]+S,C.leftOut&&S>0&&g<c&&(v=!0,C.leftOut=!1),C.dead=S===0}if(T!==d)return!1;for(let g=0;g<n;g++){let C=s[g],S=Po-i[C];i[C]=S,m[f[S]++]=C}let M=m.subarray(x,d),B=this.glData;if(B.indexStaging){let g=B.indexTexture;g.ensureCapacity(d),p.length<g.data.length&&(B.indexStaging=new Uint32Array(g.data.length),B.indexStaging.set(p.subarray(0,x))),B.indexStaging.set(M,x),B.lastVisibilityDirtyId=-1}else{if(d>x){let g=this.gpuData.instanceBuffer,C=g.ensureSize(d);C!==p&&C.set(p.subarray(0,x)),C.set(M,x),g.upload(d,C!==p?0:x)}v&&this.gpuData.bundleDirtyId++}return this._recordCount=d,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,i=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let o=ko(e.batchKey,i)&s;;o=o+1&s){let n=r[o];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+Or)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],i=ko(s.batchKey,s.textureSetId)&r;for(;e[i]!==0;)i=i+1&r;e[i]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,i=s.commands[t];if(r.batchKey!==i.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let o=e.geometry._geometryAtlasAllocation;if(i.geometry!==(o?o.atlas.geometry:e.geometry))return!1;if(o){let a=this.drawData.drawCalls;if(a[t*5]!==o.indexCount||a[t*5+2]!==o.firstIndex)return!1}let n=i.batchBindGroup;return n?i.merged?i.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,i=r.bodyCount;for(;i<r.count&&this._memberCounts[i]>0;)i++;if(i===r.count){if(i-r.bodyCount===Or)return-1;r.next(),this._memberCounts[i]=0,this.drawData.ensureCapacity(i+1)[i*5+4]=this._recordCount}let o=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,h=c?c.atlas.geometry:t.geometry,u=s[i];r.captureTail(u,h,n?a:null),u.geometry=h,u.shader=e.shader,u.globalBindGroup=s[0].globalBindGroup,u.batchBindGroup=n?o?a._getMergedBindGroup():a._getBindGroup():void 0,u.state=Ts(e.batchKey,e.state),u.topology=e.topology,u.batchKey=e.batchKey,u.textureSetId=n?a._textureSetId:0,u.merged=n&&o,u.dead=!1,u.leftOut=!1;let l=this.drawData.drawCalls;return l[i*5]=c?c.indexCount:h.indexCount||h.indexBuffer.data.length,l[i*5+2]=c?c.firstIndex:0,l[i*5+3]=c&&!o?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(i),this._quietFrames=0,i}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var Cc=new Float32Array(4),Mo=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new Q,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let i=this.geometry;if(i===void 0)return t.makeEmpty();r=Cc,s=0,Ws(r,0,e.data,this._storeIndex*24,i,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var Dc=0,Fo=new q,Sc={worldTransform:Fo,_worldVisible:1},hr=class{uid=++Dc;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Sc,this.storeBuffer=new $s;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let i=[],o=new Uint32Array(r);for(let n=0;n<r;n++)i.push(new Mo(n,this._baseIndex+n,this)),o[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=i,this._dirtyIndices=o,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new Io(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(Fo)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,i=e*12;r[i]=s[0],r[i+1]=s[1],r[i+2]=s[2],r[i+3]=s[3],r[i+4]=s[4],r[i+5]=s[5],r[i+6]=s[6],r[i+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,i=e.elements64,o=r*12;s[o]=i[0],s[o+1]=i[1],s[o+2]=i[2],s[o+3]=i[3],s[o+4]=i[4],s[o+5]=i[5],s[o+6]=i[6],s[o+7]=i[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new yo(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new xo(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,i,o){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let d=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${d}`)}let{layout:c}=n,h=this._baseIndex+t,u=h*c.stride+a,l=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;l[u]=r,l[u+1]=s,l[u+2]=i,l[u+3]=o,n.markDirty(h)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,i=e&~s,o=s&~e,n=o;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=i;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new Ro({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,i|o&&(this._editsPending=!0),i&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let i=r[s];if(i===null)continue;let o=i._storeIndex,n=i.geometry;o<0||n===void 0||t.writeBoundingSphere(o,e,o*24,n,i._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var Eo=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(wr(e*12))}get buffer(){return this._buffer??=new Kt({data:this.data,usage:me.STORAGE|me.COPY_DST|me.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new ps({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=Tr(this.data.length);return this._textureSource=new hs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new Y({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&Ls(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=wr(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:i,height:o}=Tr(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==i||this._textureSource.height!==o)&&this._textureSource.resize(i,o),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Lo=.01,Ao=t=>t>0?t*t:0,Oo=t=>{let e=t>Lo?t:Lo,r=e*e;return r*r},Vo=(t,e,r)=>{let s=-r[8],i=-r[9],o=-r[10],n=1/Math.sqrt(s*s+i*i+o*o);t[e+8]=s*n,t[e+9]=i*n,t[e+10]=o*n},Ic=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],Oe(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,Vo(e,r,s);else if(t.type==="point"){e[r+3]=1;let i=t;e[r+7]=Ao(i.range),e[r+15]=Oo(i.radius)}else if(t.type==="spot"){e[r+3]=2;let i=t;e[r+7]=Ao(i.range),e[r+15]=Oo(i.radius),Vo(e,r,s);let o=i.coneAngle*Mt;e[r+11]=Math.cos(o),e[r+12]=Math.cos(o*(1-i.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=Zs(t)},No=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Ic(t,this.data,this._count*16),this._count++}};var zo={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function Uo(t,e,r){let s,i=1/0;if(r.type===_e.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,i=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let o=0;for(let n=0;n<e.length;n++){let a=zo[e[n].format];a&&(o=Math.ceil(o/a[1])*a[1]+a[0])}if(o>i){let n=e.map((a,c)=>{let{label:h,format:u}=a;return`${h??`attachment ${c}`} (${u}, ${zo[u]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${o} bytes per pixel for its colour textures, over WebGPU's limit of ${i}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var Go=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var Ho=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new fs(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var ur="depth24plus-stencil8",Bc=new st,Pc={target:null,flipY:!1,frame:null},Vr={},Nr=[{texture:Y.EMPTY.source}],zr={texture:Y.EMPTY.source},dr={target:null,viewport:new st,colorSource:null,depthSource:null};function Ur(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var qo=class{_resources=[];_passes=[];_builder;_renderTargetCache=new Ho;_defaultCacheKey={colors:[{texture:Y.EMPTY.source}],depth:{texture:Y.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&yt(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:Me.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Cs(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new Go(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Ds(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:ur,label:"cameraTargetDepth"},i=o=>{let{frame:n,source:a}=t.renderTexture;return o.width=Math.max(1,Math.round(n.width*a.resolution)),o.height=Math.max(1,Math.round(n.height*a.resolution)),o};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,i(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,i(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],i=this._resources[(r?.depth??this.sceneDepth)._id],o=this._liveSource(s,e),n=this._liveSource(i,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==o||a.depthSource!==n){o&&(Nr[0].texture=o),n&&(zr.texture=n),Vr.colors=o?Nr:void 0,Vr.depth=n?zr:void 0;let h=this._renderTargetCache.get(Vr);Nr[0].texture=Y.EMPTY.source,zr.texture=Y.EMPTY.source,a===null?(a={target:h,viewport:new st,colorSource:o,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=h,a.colorSource=o,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(i.kind==="transient"?i.texture:null);return c?Ur(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=Ot.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let i=r.defaultTarget.colorTexture.source.resolution,o=t.width??r.viewport.width/i,n=t.height??r.viewport.height/i;return s.width=Math.max(1,Math.round(o*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),i={width:0,height:0,format:ur,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(i.scaleMode=s),e.antialias&&(i.antialias=!0),o=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,o,i),i.format=e.format??(r?ur:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),i}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];i.dependsOn.length=0,i.isAnchored=i.record.hasSideEffect,i.attachments=null,i.colorHandles.length=0,i.depthHandle=null,i.sampleAccesses.length=0,i.lastSampleSourceUids.length=0,i.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let i=this._passes[s],o=i.record.accesses,n=!1,a=!1;for(let h=0;h<o.length;h++){let u=o[h],l=u.handle._id;if(u.mode==="write_attachment"||u.mode==="produce"){let d=t[l]??(t[l]=[]),m=d[d.length-1];m&&m!==i&&!i.dependsOn.includes(m)&&i.dependsOn.push(m),d.push(i),(this._resources[l].kind==="imported"||this._cameraTargetColors.has(l))&&(i.isAnchored=!0)}else{for(let m=0;m<o.length;m++){let f=o[m];if(m!==h&&(f.mode==="write_attachment"||f.mode==="produce")&&f.handle._id===l)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" both writes and reads (mode=${u.mode}) the same resource (id ${l}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let d=t[l];if(d)for(let m=0;m<d.length;m++){let f=d[m];f!==i&&!i.dependsOn.includes(f)&&i.dependsOn.push(f)}u.mode==="sample"&&(i.sampleAccesses.push(u),i.lastSampleSourceUids.push(-1),u.handle._kind==="depth"&&this._resources[l].kind==="transient"&&this._ensureDepthResolve(u.handle))}if(u.mode==="write_attachment")n=!0,u.handle._kind==="color"?i.colorHandles.push(u.handle):i.depthHandle=u.handle;else if(u.mode==="read_attachment")n=!0,i.depthHandle=u.handle,a=!0;else continue;this._resources[l].kind==="transient"&&(e[l]??=i)}if(!n)continue;let c={};if(i.colorHandles.length>0){let h=[];for(let u=0;u<i.colorHandles.length;u++)h.push({texture:Y.EMPTY.source});c.colors=h}i.depthHandle!==null&&(c.depth={texture:Y.EMPTY.source},a&&(c.depthReadOnly=!0)),i.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let i=this._passes[s];for(let o=0;o<i.sampleAccesses.length;o++){let n=i.sampleAccesses[o],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${i.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let f=this._passes[m];(f.pass.condition?.(t)??!0)&&(f.candidateTick=e,r.push(f))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let m=0;m<r.length;m++){let f=r[m];f.isAnchored&&(f.neededTick=e,s.push(f))}for(;s.length>0;){let m=s.pop().dependsOn;for(let f=0;f<m.length;f++){let p=m[f];p.candidateTick!==e||p.neededTick===e||(p.neededTick=e,s.push(p))}}for(let m=0;m<this._passes.length;m++){let f=this._passes[m];f.neededTick===e&&this._activePasses.push(f)}let i=this._activePasses.length;for(;this._acquireAt.length<i;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<i;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let o=this._resources.length;this._firstUseByResId.length<o&&(this._firstUseByResId=new Int32Array(o),this._lastUseByResId=new Int32Array(o),this._firstWriterByResId=new Int32Array(o),this._lastWriterByResId=new Int32Array(o),this._lastWrittenHandleByResId.length=o,this._depthResolvedAtByResId=new Int32Array(o));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,h=this._lastWriterByResId,u=this._lastWrittenHandleByResId,l=this._depthResolvedAtByResId;n.fill(-1,0,o),a.fill(-1,0,o),c.fill(-1,0,o),h.fill(-1,0,o),l.fill(-1,0,o);for(let m=0;m<i;m++){let f=this._activePasses[m].record.accesses;for(let p=0;p<f.length;p++){let b=f[p],_=b.handle._id,w=this._resources[_];if(w.kind==="transient"&&(n[_]===-1&&(n[_]=m),a[_]=m),b.mode==="write_attachment"||b.mode==="produce")c[_]===-1&&(c[_]=m),h[_]=m,w.type==="color"&&(u[_]=b.handle);else if(b.mode==="sample"&&b.handle._kind==="depth"&&w.kind==="transient"&&h[_]!==-1&&w.describe(t).antialias){let y=h[_],x=this._depthResolveByResId[_]._id;l[_]!==y&&(l[_]=y,this._activePasses[y].depthResolves.push(b.handle),n[x]===-1&&(n[x]=y)),a[x]=m}else b.mode==="sample"&&b.handle._kind==="color"&&w.kind==="transient"&&h[_]!==-1&&!this._activePasses[h[_]].resolvesColor&&w.describe(t).antialias&&(this._activePasses[h[_]].resolvesColor=!0)}}for(let m=0;m<o;m++){let f=n[m];f!==-1&&(this._acquireAt[f].push(m),this._releaseAt[a[m]].push(m));let p=h[m];p!==-1&&this._resources[m].type==="color"&&this._activePasses[p].finishedColors.push(u[m])}let d=this._camerasSeen;d.clear();for(let m=i-1;m>=0;m--){let f=this._activePasses[m],p=f.pass.camera;if(!p?.renderTexture||d.has(p))continue;let b=this._cameraTarget(p);h[b.color._id]===m&&(d.add(p),f.copyCameras.push(p),f.finishedColors.push(b.texture))}}prepareCameras(t){Cr(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(ti(r,t),Cr(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),i=s.target,o=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,o),c=a!==(e.type===_e.WEBGL);t.defaultFrontFaceInverted=a;for(let h=0;h<this._activePasses.length;h++)this._activePasses[h].pass.prepare?.(t);for(let h=0;h<this._activePasses.length;h++){let u=this._activePasses[h],{pass:l}=u,d=this._acquireAt[h];for(let g=0;g<d.length;g++){let C=this._resources[d[g]],S=C.describe(t),k=Ot.getOptimalTexture(S);S.label&&(k.source.label=S.label),C.texture=k}let{target:m,flipY:f,frame:p}=this._resolveTarget(u,h,t,c,o);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=i,n.clear=Me.NONE,n.frame=Qe(t.view3d.camera).frame,n.flipY=o,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let g=this._resolveClear(u,h);if(n.target=m,n.clear=g,n.frame=p??void 0,n.flipY=f,e.renderTarget.bind(n),(g&Me.DEPTH)!==0&&u.depthHandle!==null&&u.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,p){let C=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Ur(p,C,Bc)}}let b=u.sampleAccesses,_=u.lastSampleSourceUids;for(let g=0;g<b.length;g++){let C=b[g],S=C.binding,k=C.handle;k._kind==="depth"&&this._depthResolvedAtByResId[k._id]!==-1&&(k=this._depthResolveByResId[k._id]);let P=this._bindResource(k,t);S.group.setResource(P,S.slot),S.styleSlot!==void 0&&S.group.setResource(P.style,S.styleSlot);let D=P,R=D?.source?.uid??D?.uid??-1;if(R!==_[g]&&(_[g]=R,e.type===_e.WEBGPU&&l.bit!==void 0)){let L=t.view3d._meshBatches;for(let E=0;E<L.length;E++){let N=L[E].drawLists[l.bit];N&&N.gpuData.bundleDirtyId++}}}let w=m!==null&&l.camera&&l.camera!==t.view3d.camera?l.camera:null,y=w&&ei(w,t,t.activeViewport,this.resolution);if(w===null)l.render(t);else if(y){let g=t.activeViewport;r.setViewport(y),t.activeViewport=y,l.render(t),t.activeViewport=g,r.setViewport(g)}let x=u.depthResolves;for(let g=0;g<x.length;g++)this._resolveDepth(u,x[g],m,r,t);let T=x.length>0;!T&&u.resolvesColor&&(r.resolveColor(),T=!0);let v=u.copyCameras;for(let g=0;g<v.length;g++){let C=v[g],S=C.renderTexture,k=this._drawTarget(C,t),P=S.source.format;this._cameraTargetFormat(C)===P?r.copyColor(k,S,t):(!T&&k.target.colorTexture.source.antialias&&(r.resolveColor(),T=!0),r.outputColor(k,S,t,yt(P)?null:t.view3d.toneMapping))}let M=u.finishedColors;for(let g=0;g<M.length;g++){let C=M[g],S=this.getTexture(C,t).source;!T&&S.antialias&&this._resources[C._id].kind==="transient"&&!this._cameraTargetColors.has(C._id)&&(r.resolveColor(),T=!0),S.autoGenerateMipmaps&&r.generateMips(C,t)}let B=this._releaseAt[h];for(let g=0;g<B.length;g++){let C=this._resources[B[g]];Ot.returnTexture(C.texture),C.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new gs(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof Y)return s;let i=s.source;return(!r.cachedTexture||r.cachedTexture.source!==i)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new Y({source:i})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let i=[];for(let o=0;o<s.colorHandles.length;o++){let n=this._resources[s.colorHandles[o]._id];i.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}Uo(s.pass.name,i,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:ur,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",i=>{let o=r.describe(i);return s.width=o.width,s.height=o.height,s.format=o.format,s.label??=`${o.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,i){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:o,source:n}=this.getTexture(e,i),a=this.getTexture(this._depthResolveByResId[e._id],i);dr.target=r,Ur(o,n.resolution,dr.viewport),s.copyDepth(dr,a,i),dr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,i){let o=Pc,n=t.attachments;if(n===null)return o.target=null,o.flipY=i,o.frame=null,o;let a=t.colorHandles,c=!1,h=null,u=i;if(n.colors)for(let l=0;l<a.length;l++){let d=a[l]._id,m=this._resources[d],f=this._attachmentSource(m,r);h===null&&m.kind==="transient"&&(h=m.texture.frame,u=this._cameraTargetColors.has(d)?i:s),n.colors[l].texture!==f&&(n.colors[l].texture=f,c=!0)}if(t.depthHandle!==null){let l=this._resources[t.depthHandle._id],d=this._attachmentSource(l,r);h===null&&l.kind==="transient"&&(h=l.texture.frame,u=s),n.depth.texture!==d&&(n.depth.texture=d,c=!0)}return o.flipY=u,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),o.target=t.cachedTarget,n.colors&&o.target!==r.defaultTarget&&this._setColorAttachments(o.target,t,e),o.frame=h,o}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:i}=this.getTexture(t,e),o=.5/i.pixelWidth,n=.5/i.pixelHeight;r[0]=o,r[1]=n,r[2]=s.width/i.pixelWidth-o,r[3]=s.height/i.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,i=s.length>1;for(let o=0;o<s.length;o++){let n=s[o],a=e.colorHandles[o]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),i){let h=this._effectiveLoadOp(a,r);n.loadOp!==h&&(n.loadOp=h)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,i=!1;for(let o=0;o<r.length;o++){let n=r[o];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(i=!0))}return s&&i?Me.ALL:s?Me.COLOR:i?Me.DEPTH:Me.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,i=r?r.uid:-1,o=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&i!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(o||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=Y.EMPTY.source,this._defaultCacheKey.depth.texture=Y.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=i,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let i=s.binding,o=s.handle._kind==="depth"?qt:Y.EMPTY.source;i.group.setResource(o,i.slot),i.styleSlot!==void 0&&i.group.setResource(Y.EMPTY.source.style,i.styleSlot)}}}};var Ko={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Gr={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},Wo=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,$o={vertex:Wo,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},jo={vertex:Wo,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Yo(){let e=[],r=s=>{let i=[0,1,2,0,2,3];for(let o=0;o<i.length;o++){let n=s[i[o]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new ot({attributes:{aPosition:e}})}function Xo(){let t=new zt;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var Qo=`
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
`,kc={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Qo}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:$o},Rc={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${Qo}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:jo},Jo=class extends ae{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:A.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=Yo(),this._state=Xo(),this._cubeBindGroup=new it({uCube:xt.source,uCubeSampler:xt.source.style}),this._gradientUniforms=new Re({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new it({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,i,o,n=null;r instanceof xe?(s=Ko,n=Us(!yt(r.source.format)),i=kc,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),o=this._cubeBindGroup):(s=Gr,i=Rc,typeof r=="number"?(Oe(this._skyColor,0,ue.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):ri(r,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,i),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===Gr&&(this._cubeBindGroup.setResource(xt.source,"uCube"),this._cubeBindGroup.setResource(xt.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Qe(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var Ue=class extends ae{_forward;cullResults=new si;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&A.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var Zo=class extends Ue{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:A.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var en=class extends ae{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:A.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var tn=class extends ae{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:A.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===_e.WEBGL&&!r.backBuffer.useBackBuffer&&ye(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var rn=class extends ae{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:A.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var sn=class extends Ue{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:A.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var on=class extends Ue{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:A.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var nn=class extends Ue{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:A.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var an={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var Hr={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var cn={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var ln={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var hn={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var un={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var dn=24;function Mc(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var mn=class{data=new Float32Array(Js*dn);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Mc(t,this.data,this._count*dn),this._count++}};var Fc=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function fn(t,e){return e==="rgba8unorm"&&t.type===_e.WEBGL?!1:Fc.has(e)}var Ze=class pn{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new V,this.direction=r!==void 0?r:new V(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new pn().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new V,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new V;let s=e.x-this.origin.x,i=e.y-this.origin.y,o=e.z-this.origin.z,n=s*this.direction.x+i*this.direction.y+o*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,i=e.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z;if(o<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*o,a=this.origin.y+this.direction.y*o,c=this.origin.z+this.direction.z*o,h=n-e.x,u=a-e.y,l=c-e.z;return h*h+u*u+l*l}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,i=e.center.z-this.origin.z,o=r*this.direction.x+s*this.direction.y+i*this.direction.z,n=r*r+s*s+i*i-o*o,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),h=o-c,u=o+c;return u<0?-1:h<0?u:h}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new V,r.copyFrom(this.origin)):null;let i=-e.distanceToPoint(this.origin)/s;return i<0?null:this.at(i,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,i=1/this.direction.z,o=this.origin,n,a,c,h,u,l;return r>=0?(n=(e.min.x-o.x)*r,a=(e.max.x-o.x)*r):(n=(e.max.x-o.x)*r,a=(e.min.x-o.x)*r),s>=0?(c=(e.min.y-o.y)*s,h=(e.max.y-o.y)*s):(c=(e.max.y-o.y)*s,h=(e.min.y-o.y)*s),n>h||c>a||((c>n||Number.isNaN(n))&&(n=c),(h<a||Number.isNaN(a))&&(a=h),i>=0?(u=(e.min.z-o.z)*i,l=(e.max.z-o.z)*i):(u=(e.max.z-o.z)*i,l=(e.min.z-o.z)*i),n>l||u>a)||((u>n||Number.isNaN(n))&&(n=u),(l<a||Number.isNaN(a))&&(a=l),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var lt=class gn{x=0;y=0;static get shared(){return qr.x=0,qr.y=0,qr}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new gn(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=xr(this.x,e.x,r.x),s.y=xr(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,i=this.y,o=e.elements;return r.x=o[0]*s+o[3]*i+o[6],r.y=o[1]*s+o[4]*i+o[7],r}rotate(e,r=this){let s=Math.cos(e),i=Math.sin(e),o=this.x,n=this.y;return r.x=o*s-n*i,r.y=o*i+n*s,r}rotateAround(e,r,s=this){let i=Math.cos(r),o=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*i-a*o+e.x,s.y=n*o+a*i+e.y,s}},qr=new lt;function _n(){return{point:new V,normal:new V,uv:new lt,distance:-1,triangleIndex:-1}}function ht(){return{target:null,point:new V,localPoint:new V,normal:new V,uv:new lt,distance:-1,triangleIndex:-1}}function xn(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function yn(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let i=e.bounds3D,o=t.intersectBoxT(i);if(o===-1||o>=s&&!i.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,h=c?c.data:null,u=h?h.length/3:a.length/9,l=t.origin.x,d=t.origin.y,m=t.origin.z,f=t.direction.x,p=t.direction.y,b=t.direction.z,_=s,w=-1,y=0,x=0,T=0,v=0,M=0;for(let C=0;C<u;C++){let S=h?h[C*3]:C*3,k=h?h[C*3+1]:C*3+1,P=h?h[C*3+2]:C*3+2,D=a[S*3],R=a[S*3+1],L=a[S*3+2],E=a[k*3],N=a[k*3+1],J=a[k*3+2],ie=a[P*3],G=a[P*3+1],de=a[P*3+2],le=E-D,oe=N-R,Z=J-L,I=ie-D,F=G-R,z=de-L,K=p*z-b*F,X=b*I-f*z,O=f*F-p*I,$=le*K+oe*X+Z*O;if($>-1e-7&&$<1e-7)continue;let ne=1/$,tt=l-D,ge=d-R,rt=m-L,ke=ne*(tt*K+ge*X+rt*O);if(ke<0||ke>1)continue;let Pt=ge*Z-rt*oe,kt=rt*le-tt*Z,We=tt*oe-ge*le,$e=ne*(f*Pt+p*kt+b*We);if($e<0||ke+$e>1)continue;let je=ne*(I*Pt+F*kt+z*We);je<1e-7||je>=_||(_=je,w=C,y=ke,x=$e,T=oe*z-Z*F,v=Z*I-le*z,M=le*F-oe*I)}if(w<0)return-1;let B=Math.sqrt(T*T+v*v+M*M);B>0?r.normal.set(T/B,v/B,M/B):r.normal.set(0,0,0),r.point.set(l+f*_,d+p*_,m+b*_),r.distance=_,r.triangleIndex=w;let g=e.attributes.aUV?.buffer.data;if(g instanceof Float32Array&&h){let C=h[w*3],S=h[w*3+1],k=h[w*3+2],P=1-y-x;r.uv.x=g[C*2]*P+g[S*2]*y+g[k*2]*x,r.uv.y=g[C*2+1]*P+g[S*2+1]*y+g[k*2+1]*x}else if(g instanceof Float32Array){let C=w*3,S=w*3+1,k=w*3+2,P=1-y-x;r.uv.x=g[C*2]*P+g[S*2]*y+g[k*2]*x,r.uv.y=g[C*2+1]*P+g[S*2+1]*y+g[k*2+1]*x}else r.uv.x=y,r.uv.y=x;return _}function vn(t){if(t instanceof Q){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof re||t instanceof j){let{min:e,max:r}=t instanceof j?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),i=Math.max(e.y*e.y,r.y*r.y),o=Math.max(e.z*e.z,r.z*r.z);return s+i+o}return t.boundingRadiusSq}function bn(t,e,r,s=1/0){if(e instanceof re){let i=t.intersectBoxT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}if(e instanceof Q){let i=t.intersectSphereT(e);return i===-1?-1:(t.at(i,r.point),r.distance=i,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,i)}return e instanceof j?yn(t,e,r,s):e.raycast(t,r)}var et={};function De(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:et,hit:ht(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,wn)),r}var wn={hit3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(ms.prototype,wn);var Dn=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],Tn=200,Ec=6e4,Sn=Object.create(null);for(let t of[...Dn,"mouseover","mouseout","wheel"])t.endsWith("outside")||(Sn[t]={onKey:"on"+t,captureKey:t+"capture"});function ce(t,e,r){let s=t,i=t._events[e];if(i)if("fn"in i)i.once&&s.removeListener(e,i.fn,void 0,!0),i.fn.call(i.context,r);else for(let o=0,n=i.length;o<n&&!r.propagationImmediatelyStopped;o++)i[o].once&&s.removeListener(e,i[o].fn,void 0,!0),i[o].fn.call(i[o].context,r)}var Lc=0,Ac=1,Cn=2,Kr=3;function fe(t,e){return t[e]}var $r=!1;Lt.register({clear:()=>{$r=!1}});function Wr(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var In=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=et;_movePick3D=null;_cursorFallback;_lastHit=ht();_raycastHit=ht();_scratchWorldRay=new Ze;_scratchGlobal=new lt;_scratchLocalRay=new Ze;_scratchNormalMatrix=new q;_scratchWorldPoint=new V;_scratchCenter=new V;_scratchHit=_n();_scratchClipRay=new Ze;_scratchClipPoint=new V;constructor(t){this._view=t,t.eventMode="static";for(let e of Dn)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=et,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!$r&&Vt.defaultEventMode!==void 0&&($r=!0,Vt.defaultEventMode!=="passive"&&H(`The renderer eventMode default ('${Vt.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,i=r.height,o=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*i)/i;return o>=0&&o<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let i=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,i)?(e||(this._raycastHit=ht()),i):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,i=s.pop();i!==t&&(s[r]=i,i._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,i=t.origin.y,o=t.origin.z,n=this._clipVolumeCount>0?++Lc:0,a=1/0,c=null,h=null,u=!1;for(let l=0;l<r.length;l++){let d=r[l],m=d._hitVolumeResolved??d._getDefaultHitVolume();if(!m||d._worldVisible===0)continue;let f=d.worldTransform.elements;this._scratchCenter.set(f[12],f[13],f[14]);let p=vn(m)*d._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>p||n!==0&&!this._passesClipPrefilter(d,t,n))continue;let b=this._toLocalRay(t,d._getInverseWorldTransform());if(bn(this._scratchLocalRay,m,this._scratchHit,a*b)<0)continue;this._scratchHit.point.applyAffineMatrix4(d.worldTransform,this._scratchWorldPoint);let _=this._scratchWorldPoint.x-s,w=this._scratchWorldPoint.y-i,y=this._scratchWorldPoint.z-o,x=Math.sqrt(_*_+w*w+y*y);if(x>=a)continue;let T=this._resolvePickTarget(d,this._scratchWorldPoint);T&&(a=x,c=T,h=d,u=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(u?(h._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,i=e.elements,o=i[0]*s.x+i[4]*s.y+i[8]*s.z,n=i[1]*s.x+i[5]*s.y+i[9]*s.z,a=i[2]*s.x+i[6]*s.y+i[10]*s.z,c=Math.sqrt(o*o+n*n+a*a)||1,h=1/c;return r.direction.x=o*h,r.direction.y=n*h,r.direction.z=a*h,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,i=t.parent;for(;i;){if(!i._interactiveChildren||i._eventMode==="none"||r&&i._hitVolumeInput!==null&&!this._clipContains(i,e))return null;s===null&&i.isInteractive()&&(s=i),i=i.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let i=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(i!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let o=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);i instanceof re?s._clipRayHit=o.intersectBoxT(i)!==-1:i instanceof Q?s._clipRayHit=o.intersectSphereT(i)!==-1:i instanceof j?s._clipRayHit=o.intersectBoxT(i.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof re||r instanceof Q?r.containsPoint(s):r instanceof j?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let i=r.overPath?Wr(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,i,null),i){let o=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._emitEnterLeaveWalk(e,i,null,!1,o)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let o=this._emit3DChain(e,"pointerover",r);i&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,i),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),o&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),i=e.button??0,o=s.pressPathByButton[i];o?this._releasePath(o):s.heldPressCount++,s.pressPathByButton[i]=r?this._capturePath(r):this._acquirePath(),s.clickToken=et,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let i=s.overPath?Wr(s.overPath):null;if(i!==r){let o=e.pointerType==="mouse"||e.pointerType==="pen";i&&(this._writeFields(e,i,r),this._emit3DChain(e,"pointerout",i),o&&this._emit3DChain(e,"mouseout",i),this._isInChain(i,r)||this._emitEnterLeaveWalk(e,i,r,!1,o)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),o&&this._emit3DChain(e,"mouseover",r),(!i||!this._isInChain(r,i))&&this._emitEnterLeaveWalk(e,r,i,!0,o)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,i=!1;this._writeFields(e,r,r),r&&(i=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),i&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let i=e.detail;e.detail=r.clickDetail;let o;try{o=this._emit3DChain(e,t,s)}finally{e.detail=i}o&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let i=t.button??0,o=s?s.pressPathByButton[i]:null;if(!s||!o)return;let n=Wr(o);s.pressPathByButton[i]=null,s.heldPressCount--,this._releasePath(o);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,i,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,i=null,o="";s==="touch"?(i="touchendoutside",o="ontouchendoutside"):(s==="mouse"||s==="pen")&&(i=t.button===2?"rightupoutside":"mouseupoutside",o=t.button===2?"onrightupoutside":"onmouseupoutside");let n=De(t),a=t,c=a.type,h=t.target,u=t.currentTarget,l=n.target,d=n.currentTarget,m=t.path,f=t.eventPhase,p=t.propagationStopped,b=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Kr,t.target=e,n.target=e;let _=e;try{for(;_&&(r===null||!r.includes(_));)_.isInteractive()&&(t.currentTarget=_,n.currentTarget=_,a.type="pointerupoutside",fe(_,"onpointerupoutside")?.call(_,t),ce(_,"pointerupoutside",t),i&&(a.type=i,fe(_,o)?.call(_,t),ce(_,i,t))),_=_.parent}finally{a.type=c,t.target=h,t.currentTarget=u,n.target=l,n.currentTarget=d,t.path=m,t.eventPhase=f,t.propagationStopped=p,t.propagationImmediatelyStopped=b}return _}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),i=this._clickHistories.get(t);i||(this._sweepClickHistories(s),i=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,i)),i.lastClickTime=s;let o=i.byButton[e];return o||(o=i.byButton[e]={clickCount:0,target:null,timeStamp:0}),o.target===r&&s-o.timeStamp<Tn?o.clickCount++:o.clickCount=1,o.target=r,o.timeStamp=s,o.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=Tn){let s=r.byButton;for(let i=0;i<s.length;i++){let o=s[i];o&&(o.clickCount=0,o.target=null,o.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:et},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=Ec&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let i=r[s];i&&(this._releasePath(i),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=et,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=De(t);r!==null&&xn(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let i=De(t),o=t,n=o.type,a=t.target,c=t.currentTarget,h=i.currentTarget,u=t.path,l=t.eventPhase,d=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,o.type=e,t.target=r;let{onKey:f,captureKey:p}=Sn[e],b=s==null,_=s??this._capturePath(r);t.path=_;let w=!1;try{t.eventPhase=Ac;for(let y=0,x=_.length-1;y<x;y++){let T=_[y];if(T.isInteractive()&&(t.currentTarget=T,i.currentTarget=T,fe(T,f)?.call(T,t),ce(T,p,t),t.propagationStopped||t.propagationImmediatelyStopped)){w=!0;break}}if(!w&&r.isInteractive()&&(t.eventPhase=Cn,t.currentTarget=r,i.currentTarget=r,fe(r,f)?.call(r,t),ce(r,p,t),ce(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(w=!0)),!w){t.eventPhase=Kr;for(let y=_.length-2;y>=0;y--){let x=_[y];if(x.isInteractive()&&(t.currentTarget=x,i.currentTarget=x,fe(x,f)?.call(x,t),ce(x,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){w=!0;break}}}}finally{b&&this._releasePath(_),o.type=n,t.target=a,t.currentTarget=c,i.currentTarget=h,t.path=u,t.eventPhase=l,t.propagationStopped=d,t.propagationImmediatelyStopped=m}return w}_emitEnterLeaveWalk(t,e,r,s,i){let o=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",h=s?"mouseentercapture":"mouseleavecapture",u=s?"onmouseenter":"onmouseleave",l=De(t),d=t,m=d.type,f=t.target,p=t.currentTarget,b=t.path,_=t.eventPhase,w=t.propagationStopped,y=t.propagationImmediatelyStopped,x=l.target,T=l.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Cn;let v=e;try{for(;v&&(s?v!==r:!this._isInChain(v,r));)v.isInteractive()&&(l.target=v,l.currentTarget=v,t.target=v,t.currentTarget=v,d.type=o,fe(v,a)?.call(v,t),ce(v,n,t),ce(v,o,t),i&&(d.type=c,fe(v,u)?.call(v,t),ce(v,h,t),ce(v,c,t))),v=v.parent}finally{l.target=x,l.currentTarget=T,d.type=m,t.target=f,t.currentTarget=p,t.path=b,t.eventPhase=_,t.propagationStopped=w,t.propagationImmediatelyStopped=y}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=De(t),i=t.pointerType,o=null,n="";i==="touch"?(o="globaltouchmove",n="onglobaltouchmove"):(i==="mouse"||i==="pen")&&(o="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,h=t.currentTarget,u=s.currentTarget,l=t.eventPhase,d=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Kr;try{for(let f=0;f<e.length;f++){let p=e[f],b=p._events;b.globalpointermove===void 0&&!p.onglobalpointermove&&(o===null||b[o]===void 0&&!fe(p,n))||p.isInteractive()&&p._worldVisible!==0&&this._resolvePickTarget(p)&&(t.currentTarget=p,s.currentTarget=p,a.type="globalpointermove",fe(p,"onglobalpointermove")?.call(p,t),ce(p,"globalpointermove",t),o&&(a.type=o,fe(p,n)?.call(p,t),ce(p,o,t)))}}finally{a.type=c,t.currentTarget=h,s.currentTarget=u,t.eventPhase=l,t.propagationStopped=d,t.propagationImmediatelyStopped=m}}};function ut(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function jr(t,e,r){let s=t.children;for(let i=0;i<s.length;i++){let o=s[i],n=o._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&o._hasPickVolume())&&e._addInteractive(o),o._interactiveChildren&&jr(o,e,r||a)}}function Yr(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i._pickIndex!==-1&&e._removeInteractive(i),i._eventMode!=="none"&&i._interactiveChildren&&Yr(i,e)}}function Bn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._hasPickVolume()&&e._addInteractive(i),i._interactiveChildren&&Bn(i,e)))}}function Pn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let i=r[s],o=i._eventMode;o!=="none"&&(o==="static"||o==="dynamic"||(o!=="auto"&&i._pickIndex!==-1&&e._removeInteractive(i),i._interactiveChildren&&Pn(i,e)))}}var kn={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",i=-1,o=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(i=ut(this),i!==0&&(o=this._isPickCandidate()||i===2));let n=this._pickIndex!==-1;o!==n?o?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",h=e==="none"||!this._interactiveChildren,u=t==="none"||!this._interactiveChildren;a===c&&h===u||h&&u||this.children.length===0||(i===-1&&(i=ut(this)),i!==0&&(u?Yr(this,r):h?jr(this,r,c||i===2):i!==2&&(c?Bn(this,r):Pn(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=ut(this);if(r===0)return;let s=this._view3d.events;t?jr(this,s,this.isInteractive()||r===2):Yr(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=jt(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&ut(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new q,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Rn={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function Xr(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var Tt=class mr extends j{static defaultOptions={...j.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return mr._spriteQuad??=(()=>{let e=new mr({flipV:!0});return e.destroy=At,e})()}constructor(e={}){let r={...mr.defaultOptions,...e},{width:s,height:i,flipV:o}=r,n=Xr(r.widthSegments,1),a=Xr(r.heightSegments,1),c=(n+1)*(a+1),h=n*a*2,u=new Float32Array(c*3),l=new Float32Array(c*3),d=new Float32Array(c*2),m=c>65536?new Uint32Array(h*3):new Uint16Array(h*3),f=s*.5,p=i*.5,b=1/n,_=1/a,w=0,y=0,x=0;for(let M=0;M<=a;++M){let B=M*_;for(let g=0;g<=n;++g){let C=g*b;u[w++]=C*s-f,u[w++]=B*i-p,u[w++]=0,l[y++]=0,l[y++]=0,l[y++]=1,d[x++]=C,d[x++]=o?1-B:B}}let T=n+1,v=0;for(let M=0;M<a;++M){let B=(M+0)*T,g=(M+1)*T;for(let C=0;C<n;++C){let S=B+C,k=g+C;m[v++]=S,m[v++]=S+1,m[v++]=k,m[v++]=k,m[v++]=S+1,m[v++]=k+1}}super({...r,positions:u,normals:l,uvs:d,indices:m})}};var Mn={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},Fn={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},En={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Ln={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},An={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},On={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var zn={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Vn=new WeakMap,Oc=0;function Vc(t,e){let r=Vn.get(t);if(r)return r;let s=Object.create(null);if(e)for(let i in e.uniformStructures)s[i]=e.uniformStructures[i].type;return r={name:`effectFragment:${Oc++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},Vn.set(t,r),r}function Nc(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=Y.WHITE.source,r.uTextureSampler=new yr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=Y.WHITE.source,r.uTexture2Sampler=new yr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=qt);let s=new it(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var Nn=[0,0,1,1],Se=class extends ae{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:A.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new zt;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=Nc(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new Re({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Nn),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Nn),type:"vec4<f32>"}}),this._fxhBindGroup=new it({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=Qe(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(zs(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=Qe(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let i=this._fxhUniforms.uniforms.uFxTexel;i[0]=1/t.activeViewport.width,i[1]=1/t.activeViewport.height;let o=t.renderer.renderTarget.isFrontFaceInverted();i[2]=(this._isWebGL?0:1)^(o!==t.defaultFrontFaceInverted?1:0),i[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[Mn];this._reads.color&&t.push(Fn),this._reads.color2&&t.push(En),this._reads.depth&&t.push(this._isWebGL?An:Ln),t.push(Vc(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,On)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var Un=class extends Se{constructor(t){super({renderer:t.renderer,label:"output",fragment:zn,reads:{color:t.source},writes:t.writes??null,extraBits:ii(t.toneMapping)})}};var Gn=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var Hn=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Ct=class extends Gn{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=Hn.test(r.gpu)||Hn.test(r.gl);t.addPass(new Se({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};var Dt=class extends U{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:i,...o}=W(t);super({label:"BatchedMesh3D",...o}),this.batch=new hr({size:e,renderData:this,instanceData:i}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,i,o){this.batch.setInstanceDataAt(t,e,r,s,i,o)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Le(t,"geometry"),r=Le(t,"material");if(e||r){let s=new Set,i=new Set;for(let o of this.batch.items)e&&o.geometry&&!s.has(o.geometry)&&(s.add(o.geometry),o.geometry.destroy(!0)),r&&o.material&&!i.has(o.material)&&(i.add(o.material),o.material.destroy(t))}this.batch.destroy()}};var fr=class Ge extends U{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new q;view=new q;viewProjection=new q;frustum=new Xs;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new st(0,0,1,1);jitter=new Ft;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:i,near:o,far:n,orthographicSize:a,clippingPlane:c,renderTexture:h,...u}={...Ge.defaultOptions,...W(e)};super({label:"Camera3D",...u}),this.mode=r,this.fov=s,this.zoom=i,this.near=o,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=h??null}usePerspective(e=Ge.defaultOptions.fov,r=Ge.defaultOptions.near,s=Ge.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=Ge.defaultOptions.orthographicSize,r=Ge.defaultOptions.near,s=Ge.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*Mt/2)/this.zoom}};var Ie=class extends U{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:i,...o}=t;super(o),this._color=new ue(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},i&&(i.bounds!==void 0&&(this.shadow.bounds=i.bounds),i.cascades!==void 0&&(this.shadow.cascades=i.cascades),i.update!==void 0&&(this.shadow.update=i.update),i.maxDistance!==void 0&&(this.shadow.maxDistance=i.maxDistance),i.lambda!==void 0&&(this.shadow.lambda=i.lambda),i.bias!==void 0&&(this.shadow.bias=i.bias),i.normalBias!==void 0&&(this.shadow.normalBias=i.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(Qs(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var He=class qn extends Ie{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...qn.defaultOptions,...W(e)})}};var Kn=class Wn extends Ie{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...i}={...Wn.defaultOptions,...W(e)};super({label:"PointLight",...i}),this.range=r,this.radius=s,this.castShadow&&H("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var $n=class jn extends Ie{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:i,penumbra:o,...n}={...jn.defaultOptions,...W(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=i,this.penumbra=o}};var Qr=new q,Yn=0,Xn=class Qn{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++Yn;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...Qn.defaultOptions,...W(e)};let{parent:r,joints:s,inverseBindMatrices:i,labels:o,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=i,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(o){this._labelToIndex=Object.create(null);for(let a=0;a<o.length;a++)this._labelToIndex[o[a]]=a}n&&(Qr.fromArray(n).getInverse(Qr,!0),this._bindShapeInverse=new Float32Array(Qr.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,i,o,n,a,c,h=1,u=1,l=1){let d=e*3;this.localPosition[d+0]=r,this.localPosition[d+1]=s,this.localPosition[d+2]=i;let m=e*4;this.localRotation[m+0]=o,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let f=e*3;this.localScale[f+0]=h,this.localScale[f+1]=u,this.localScale[f+2]=l,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?q.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&q.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];q.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++Yn,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:i}=e[r];i._localTransformDirty&&(i.updateLocalTransform(),i._localTransformDirty=!1);let o=i.localTransform.elements,n=i.quaternion,a=i.scale,c=s*3,h=s*4,u=this.localPosition,l=this.localRotation,d=this.localScale;(u[c]!==o[12]||u[c+1]!==o[13]||u[c+2]!==o[14]||l[h]!==Math.fround(n.x)||l[h+1]!==Math.fround(n.y)||l[h+2]!==Math.fround(n.z)||l[h+3]!==Math.fround(n.w)||d[c]!==Math.fround(a.x)||d[c+1]!==Math.fround(a.y)||d[c+2]!==Math.fround(a.z))&&(u[c]=o[12],u[c+1]=o[13],u[c+2]=o[14],l[h]=n.x,l[h+1]=n.y,l[h+2]=n.z,l[h+3]=n.w,d[c]=a.x,d[c+1]=a.y,d[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,i=e*4,o=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],h=this.localPosition[s+2],u=this.localRotation[i+0],l=this.localRotation[i+1],d=this.localRotation[i+2],m=this.localRotation[i+3],f=this.localScale[o+0],p=this.localScale[o+1],b=this.localScale[o+2],_=u+u,w=l+l,y=d+d,x=u*_,T=u*w,v=u*y,M=l*w,B=l*y,g=d*y,C=m*_,S=m*w,k=m*y;r[n+0]=(1-(M+g))*f,r[n+1]=(T+k)*f,r[n+2]=(v-S)*f,r[n+3]=0,r[n+4]=(T-k)*p,r[n+5]=(1-(x+g))*p,r[n+6]=(B+C)*p,r[n+7]=0,r[n+8]=(v+S)*b,r[n+9]=(B-C)*b,r[n+10]=(1-(x+M))*b,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=h,r[n+15]=1}};var zc=new q,Jn=new V,Zn=new Ee,ea=new V;function ra(t,e){if(t instanceof se)e.add(t.material);else if(t instanceof Dt){let s=t.batch.items;for(let i=0;i<s.length;i++)s[i].material&&e.add(s[i].material)}let r=t.children;for(let s=0;s<r.length;s++){let i=r[s];i instanceof Zr||ra(i,e)}}function ta(t,e){if(typeof e=="function"){let s=new Map;return t.map(i=>{let o=s.get(i);return o||s.set(i,o=e(i)),o})}if(Array.isArray(e))return t.map((s,i)=>e[i]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var Zr=class Jr extends U{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof tr&&(e={source:e});let{source:r,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,hitVolume:c,width:h,height:u,depth:l,parent:d,materials:m,...f}={...Jr.defaultOptions,...W(e)};super({label:"Model3D",...f}),this.source=r,m&&(this._materials=ta(r.materials,m));let p=r._descriptor,b=this.skeletons,_={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:i,receiveShadow:o},{nodeMap:w,detachedSkinnedNodes:y}=_;if(p.skins&&p.skins.forEach(x=>{let T=new Xn({parent:x.skeletonParent,joints:x.skeletonJoints,inverseBindMatrices:x.inverseBindMatrices,labels:x.skeletonLabels,bindShapeMatrix:x.bindShapeMatrix});if(b.push(T),!!x.skeletonNodes)for(let v=0;v<x.skeletonNodes.length;v++){let M=x.skeletonNodes[v],B=p.nodes?.[M];if(B){let g=B.position,C=B.rotation,S=B.scale;T.setLocalTRS(v,g?.[0]??0,g?.[1]??0,g?.[2]??0,C?.[0]??0,C?.[1]??0,C?.[2]??0,C?.[3]??1,S?.[0]??1,S?.[1]??1,S?.[2]??1)}w[M]={skeleton:T,boneIndex:v}}}),p.scenes&&p.scenes.length>0){let x=p.scenes[p.defaultScene??0];s&&(x=r.scene[s]||x),x.children&&x.children.forEach(T=>{let v=this._createNode(T,_);v.length&&this.addChild(...v)})}else if(p.nodes&&p.nodes.length>0){let x=this._createNode(0,_);x.length&&this.addChild(...x)}for(let[x,T]of y){let v=w[T];(v instanceof U?v:this).addChild(w[x])}if(p.skins)for(let x=0;x<p.skins.length;x++){let T=b[x],v=p.skins[x].skeletonNodes;if(v)for(let M=0;M<v.length;M++){let B=v[M];if(y.has(B))continue;let g=w[B];g instanceof U&&T.bindContainerBone(M,g)}}Object.keys(r.animations).length&&(this.player=new yi({target:this,animations:r.animations,nodeMap:w,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),h!==void 0&&(this.width=h),u!==void 0&&(this.height=u),l!==void 0&&(this.depth=l),d?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new U;let i=e.materials||[],o=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(u,l)=>{let d=i[l],m=new se({geometry:u,material:this.materials[d],skeleton:o,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:d}),m};if(s.length===1)return c(s[0],0);let h=new U;return s.forEach((u,l)=>h.addChild(c(u,l))),a&&(h.weights=a),h}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new U;let{type:s,color:i,intensity:o,range:n,coneAngle:a,penumbra:c}=r;return s===0?new He({color:i,intensity:o}):s===1?new Kn({color:i,intensity:o,range:n}):s===2?new $n({color:i,intensity:o,range:n,coneAngle:a,penumbra:c}):new U}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new U;let{mode:s,fov:i,near:o,far:n,orthographicSize:a}=r,c=new fr({mode:s===1?"orthographic":"perspective",fov:i,near:o,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,i=s.nodes?.[e];if(!i)return[];let o=i.children?.flatMap(h=>this._createNode(h,r))??[];if(i.isJoint)return o;let n;i.geometry!==void 0?n=this._createMesh(i,r):i.light!==void 0?n=this._createLight(i):i.camera!==void 0?n=this._createCamera(i):n=new U;let a=i.skin!==void 0?s.skins?.[i.skin]:void 0,c=a!==void 0&&i.geometry!==void 0;return c?a.bindShapeMatrix&&(zc.fromArray(a.bindShapeMatrix).decompose(Jn,Zn,ea),n.position.copyFrom(Jn),n.quaternion.copyFrom(Zn),n.scale.copyFrom(ea)):(i.position&&n.position.fromArray(i.position),i.scale&&n.scale.fromArray(i.scale),i.rotation&&n.quaternion.fromArray(i.rotation)),i.label&&(n.label=i.label),i.visible===!1&&(n.visible=!1),o.length&&n.addChild(...o),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&ta(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:i}of this._builtMeshes){let o=s.parent;for(;o&&o!==this;)o=o.parent;o&&(s.material=r[i])}}static from(e,r){return new Jr({...r,source:e})}unload(){super.unload();let e=new Set;ra(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function sa(t,e){let r=e.passes?.filter(g=>g.enabled)??[],s=r.filter(g=>g.stage==="beforeOpaque"),i=r.filter(g=>g.stage==="afterOpaque"),o=r.filter(g=>g.stage==="afterTransparent"),n=r.filter(g=>g.stage==="beforeToneMapping"),a=r.filter(g=>g.stage==="afterToneMapping");Uc(t,n,a);let c=n.length>0,h=e.toneMapping,u=c&&h!=="custom"?h:void 0,l=Ss(e.passes??[],e.sceneOutputs),d=n.length+a.length,m=(e.composite??!1)||d>0||l.length>0,f=u||m&&d===0?["outputPass"]:[],p=[...n,...f,...a],b=p[0],_=b instanceof Ct&&b.inputMips,w=t.view.antialias&&l.every(g=>fn(t,g.format)),y=new qo({globalTextureBindings:e.globalTextureBindings,defaultColor:g=>g.defaultTarget.colorTexture,defaultDepth:g=>g.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:w,autoGenerateMipmaps:_,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:w,label:"sceneDepth"}:void 0,sceneOutputs:l}),x=y.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),T=y.createDepth({label:"opaqueDepthCopy"}),v={renderer:t,opaqueColor:x,opaqueDepth:T},M=Gc(y,t);for(let g of s)g.build(y,v);y.addPass(new rn({renderer:t,attachedOutputs:l})),y.addPass(new Jo({renderer:t,attachedOutputs:l})),y.addPass(new sn({renderer:t,attachedOutputs:l}));for(let g of i)g.build(y,v);y.addPass(new en({renderer:t,opaqueDepthHandle:T})),y.addPass(new tn({renderer:t,opaqueColorHandle:x})),y.addPass(new on({renderer:t,opaqueColorHandle:x,attachedOutputs:l})),y.addPass(new Zo({renderer:t,opaqueColorHandle:x,opaqueDepthHandle:T})),y.addPass(new nn({renderer:t,attachedOutputs:l}));for(let g of o)g.build(y,v);let B=y.sceneColor;for(let g=0;g<p.length;g++){let C=p[g],S=p[g+1],k=S===void 0?null:y.createColor({autoGenerateMipmaps:S!=="outputPass"&&S.inputMips,format:u&&g>=n.length?"rgba8unorm":void 0,label:"effectChain"});C==="outputPass"?y.addPass(new Un({renderer:t,source:B,toneMapping:u,writes:k})):C.build(y,{...v,input:B,output:k}),k&&(B=k)}return y.compile(),{graph:y,handles:{opaqueColor:x,opaqueDepth:T,shadowMap:M}}}function Uc(t,e,r){for(let s of[...e,...r])if(!(s instanceof Ct))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&Gs(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function Gc(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var Hc=new re,qc=new Q;function es(t,e,r){let{center:s,radius:i}=qc.setFromBox(e.getLocalBounds(Hc)),o=i>0?i:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),h=o/Math.sin(Math.min(c,a));t.near=h/100,t.far=h*100,t.position.set(s.x,s.y,s.z+h)}var ia=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var Kc={linear:un,exponential:hn,exp2:ln},Wc=-1,oa=new Et,dt=new Ft,mt=new q,Be=new q,pe=new V,$c=new Ze,St=class ts extends ds{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new ls({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=Wt.none;_fog=null;_fogBit=null;_environment=null;_envBit=Hr;_meshSlots=new ia;meshes=new nt("_allMeshIndex");_skinnedMeshes=new nt("_skinnedMeshIndex");_morphedMeshes=new nt("_morphedMeshIndex");_sceneBatch=new hr({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new No;_shadowDataList=new mn;_hasShadows=!1;_bonePit=new Eo;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:i,height:o,anchor:n,shadowQuality:a,shadowFilter:c,environment:h,background:u,toneMapping:l,exposure:d,fog:m,cull:f,composite:p,resolution:b,graph:_,passes:w,parent:y,autoResize:x,...T}={...ts.defaultOptions,...W(e)};this.events=new In(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=h??null,this.background=u??null,this._toneMapping=l,this.exposure=d,this._composite=p??!1,this.resolution=b??"inherit",this._buildGraph=_,w&&(this._passes=w.slice()),m&&(this.fog=m),this.anchor=n,this._width=i,this._height=o,this.autoResize=x,this.root=r??new U,this._attach(this.root),this._sceneBatch.cull=f??"gpu",this.camera=s??new fr,Object.assign(this,T),y?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c,light:h,...u}=r,l=new Zr({source:e,scene:s,castShadow:i,receiveShadow:o,autoUpdate:n,autoPlay:a,materials:c}),d=u.camera??l.cameras[0],m=new ts({...u,root:l,camera:d});return d||(m.autoResize?m._frameOnResize=!0:es(m.camera,l,m.width/m.height)),h!==!1&&!m.lights.length&&m.camera.addChild(new He),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,es(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let i=this._camera;if(i.getGlobalTransform(Be,s),Be.getInverse(Be),pe.copyFrom(e).applyAffineMatrix4(Be),i.mode==="perspective"&&pe.z>=0)return null;let o=this._width,n=this._height,{x:a,y:c,width:h,height:u}=i.viewport,l=h*o,d=u*n;return!(l>0)||!(d>0)?(ye("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(i.computeProjection(l/d,mt),pe.applyMatrix4(mt),dt.x=(a-this._anchor.x)*o+(pe.x*.5+.5)*l,dt.y=(c-this._anchor.y)*n+(.5-pe.y*.5)*d,this.getGlobalTransform(oa,s).apply(dt,r))}screenToRay(e,r=new Ze,s=!1){let i=this._camera,o=this._width,n=this._height,{x:a,y:c,width:h,height:u}=i.viewport,l=h*o,d=u*n;if(!(l>0)||!(d>0))return ye("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(oa,s).applyInverse(e,dt);let m=(dt.x-(a-this._anchor.x)*o)/l*2-1,f=1-(dt.y-(c-this._anchor.y)*n)/d*2;return i.computeProjection(l/d,mt),mt.getInverse(mt),pe.set(m,f,Wc).applyMatrix4(mt),i.getGlobalTransform(Be,s),i.mode==="perspective"?(Be.extractPosition(r.origin),pe.applyAffineMatrix4(Be),r.direction.copyFrom(pe).subtract(r.origin).normalize()):(pe.z=0,pe.applyAffineMatrix4(Be,r.origin),r.direction.set(0,0,-1).transformDirection(Be)),r}screenToWorld(e,r,s,i=!1){let o=this.screenToRay(e,$c,i);return typeof r=="number"?o.at(r,s):o.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Wt[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?Kc[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?Hr:e instanceof xe?an:cn;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof xe||typeof e=="object"&&"skyColor"in e?e:ue.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let i=e[s];if(!(!i._worldVisible||i.type==="ambient")){if(r>=32)return;if(r++,!!i.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],i=s.items;for(let o=0;o<i.length;o++)i[o]._batchDirty=!0;if(s._dirtyIndices){for(let o=0;o<i.length;o++)s._dirtyIndices[o]=o;s._dirtyCount=i.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:i,y:o}=this._anchor;e.minX=-i*r,e.maxX=e.minX+r,e.minY=-o*s,e.maxY=e.minY+s}_attach(e,r=ut(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,i=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,o=e.children;for(let n=0;n<o.length;n++)this._attach(o[n],i);e instanceof Dt?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof se?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Ie&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof Dt){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof se){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Ie){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let i=this.resolution==="inherit"?s:this.resolution,o=this._composite||i!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:o,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):sa(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Wt[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===A.NONE)continue;let h=this.passByBit[c.bit];if(c.camera){if(h)continue}else if(h&&!h.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===A.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:i}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof se&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Le(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let i=0;i<s.length;i++){let o=s[i]._morph;o._store?.freeSlot(o)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function na(){gt.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),gt.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),gt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),gt.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}Ye.add(uo,ho,Ci,_o);Ye.mixin(U,kn);Ye.mixin(St,Rn);var jc=[{extension:{type:he.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-VLKOH4J5.js")},{extension:{type:he.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-KFGZVANN.js")}];na();Ye.add(...jc);var Yc={gpu:`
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
`},Xc={gpu:`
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
`},Qc={gpu:`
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
`},Jc={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},rs=class aa extends Ct{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new Re({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new Re({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new Re({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:s,radius:i,levels:o,resolution:n,...a}={...aa.defaultOptions,...W(e)};super(a),this.levels=Math.max(1,Math.round(o)),this.resolution=n,this.threshold=r,this.intensity=s,this.radius=i}build(e,r){let s=e.sceneIsLinear?Hs(r.renderer):void 0,i=[];for(let o=0;o<this.levels;o++)i.push(e.createColor({resolution:this.resolution/2**o,format:s,label:`bloomLevel${o}`}));e.addPass(new Se({renderer:r.renderer,label:"bloom:bright",fragment:Yc,uniforms:this._brightUniforms,reads:{color:r.input},writes:i[0]}));for(let o=1;o<this.levels;o++)e.addPass(new Se({renderer:r.renderer,label:`bloom:down${o}`,fragment:Xc,reads:{color:i[o-1]},writes:i[o]}));for(let o=this.levels-2;o>=0;o--)e.addPass(new Se({renderer:r.renderer,label:`bloom:up${o}`,fragment:Qc,uniforms:this._upUniforms,reads:{color:i[o+1]},writes:i[o],blendMode:"normal"}));e.addPass(new Se({renderer:r.renderer,label:"bloom:combine",fragment:Jc,uniforms:this._combineUniforms,reads:{color:r.input,color2:i[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};var Zc=`{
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
}`,el=`{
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
}`,It={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:Zc}},gpu:{fragment:{lobePostLighting:el}}},Bt={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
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
  }`}}};var ss=["rx","ry","rz","tx","ty","tz"],tl={root:[1.6,.62],body:[2.4,.55],chest:[3,.5],neck1:[2.6,.42],neck2:[3.2,.4],head:[4.2,.38],jaw:[7,.45],arm1:[3.4,.42],arm2:[4.2,.36],tail1:[2.2,.34],tail2:[2,.28,.22],tail3:[1.8,.24,.3],leg_b:[2.6,.4],leg_b2:[2.6,.32,.15],leg_f:[3,.4],l_arm:[2.8,.48],l_up:[2.6,.3,.18],l_mid:[2.4,.28,.22],l_low:[2.2,.26,.26],r_arm:[2.8,.48],r_up:[2.6,.3,.18],r_mid:[2.4,.28,.22],r_low:[2.2,.26,.26]};function la(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function rl(t){let e=la(t),r=new Float32Array(256).map(()=>e()*2-1),s=i=>{let o=Math.floor(i),n=i-o,a=n*n*(3-2*n);return r[o&255]*(1-a)+r[o+1&255]*a};return i=>s(i)*.6+s(i*2.1+17)*.28+s(i*4.3+41)*.12}var sl={lin:t=>t,in:t=>t*t*t,out:t=>1-Math.pow(1-t,3),io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};function ca(t,e){if(e<=t[0][0])return t[0][1];for(let r=1;r<t.length;r++){let[s,i,o="io"]=t[r];if(e<=s){let[n,a]=t[r-1];return a+(i-a)*sl[o]((e-n)/(s-n||1))}}return t[t.length-1][1]}var ha={roar(t,e){let r=.4+t()*.15,s=r+.18,i=s+.7+t()*.5,o=i+.9;return{dur:o,keys:{"neck1.rx":[[0,0],[r,-.1*e,"in"],[s,.16*e,"out"],[i,.12*e],[o,0,"io"]],"neck1.tz":[[0,0],[r,-.06*e,"in"],[s,.24*e,"out"],[i,.18*e],[o,0,"io"]],"neck1.rz":[[0,0],[r,-.08*e,"in"],[s,.1*e,"out"],[i,.08*e],[o,0,"io"]],"neck2.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[i,.08*e],[o,0]],"head.rx":[[0,0],[r,-.08*e,"in"],[s,.1*e,"out"],[i,.06*e],[o,0]],"head.tz":[[0,0],[s,.08*e,"out"],[i,.06*e],[o,0]],"head.rz":[[0,0],[r,-.06*e,"in"],[s,.12*e,"out"],[i,.1*e],[o,0]],"jaw.rz":[[0,0],[r,.03,"in"],[s,-.2*e,"out"],[i,-.16*e],[o,0]],"chest.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[i,.06*e],[o,0]],"root.tz":[[0,0],[r,-.04*e,"in"],[s,.1*e,"out"],[i,.07*e],[o,0]],"arm1.rz":[[0,0],[r,.1*e,"in"],[s,-.18*e,"out"],[i,-.12*e],[o,0]],"arm1.rx":[[0,0],[s,.25*e,"out"],[i,.2*e],[o,0]],"l_arm.rz":[[0,0],[r,-.12*e,"in"],[s,.1*e,"out"],[o,0]],"r_arm.rz":[[0,0],[r,.12*e,"in"],[s,-.1*e,"out"],[o,0]],"l_arm.ry":[[0,0],[s,.25*e,"out"],[i,.2*e],[o,0]],"r_arm.ry":[[0,0],[s,-.25*e,"out"],[i,-.2*e],[o,0]]},glow:[[0,0],[r,.2],[s,1,"out"],[i,.8],[o,0]],tremor:[s,i,.025*e],shake:[[s,.5*e]]}},flap(t,e){let r=2+Math.floor(t()*3),s=.62+t()*.25,i={},o=[],n=(c,h)=>(i[c]||=[[0,0]]).push(h);for(let c=0;c<r;c++){let h=.1+c*s,u=h+s*.55,l=h+s,d=e*(1-c*.08);n("l_arm.rz",[u,-.3*d,"io"]),n("l_arm.rz",[l,.2*d,"out"]),n("r_arm.rz",[u,.3*d,"io"]),n("r_arm.rz",[l,-.2*d,"out"]),n("l_arm.ry",[u,-.3*d,"io"]),n("l_arm.ry",[l,.45*d,"out"]),n("r_arm.ry",[u,.3*d,"io"]),n("r_arm.ry",[l,-.45*d,"out"]),n("root.ty",[u,-.03*d,"io"]),n("root.ty",[l+.08,.05*d,"out"]),n("chest.rx",[u,-.05*d]),n("chest.rx",[l,.06*d,"out"]),o.push([u+s*.2,"root.ty",.25*d])}let a=.1+r*s;for(let c of Object.keys(i))i[c].push([a+.7,0,"io"]);return{dur:a+.8,keys:i,impulses:o}},lunge(t,e){let r=.32+t()*.1,s=r+.2,i=s+.5+t()*.5,o=i+1.1;return{dur:o,keys:{"root.tz":[[0,0],[r,-.1*e,"in"],[s,.62*e,"out"],[i,.52*e],[o,0,"io"]],"root.ty":[[0,0],[r,-.05*e,"in"],[s,.06*e,"out"],[i,.04*e],[o,0]],"root.rx":[[0,0],[r,-.08*e,"in"],[s,.12*e,"out"],[i,.08*e],[o,0]],"neck1.rx":[[0,0],[r,-.15*e,"in"],[s,.16*e,"out"],[i,.12*e],[o,0]],"neck1.tz":[[0,0],[r,-.06*e,"in"],[s,.14*e,"out"],[i,.1*e],[o,0]],"head.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[i,.08*e],[o,0]],"jaw.rz":[[0,0],[s,-.22*e,"out"],[i,-.12*e],[o,0]],"arm1.rx":[[0,0],[r,-.2*e,"in"],[s,.55*e,"out"],[i,.45*e],[o,0]],"arm2.rx":[[0,0],[s,.35*e,"out"],[i,.25*e],[o,0]],"arm1.rz":[[0,0],[r,.15*e,"in"],[s,-.2*e,"out"],[o,0]],"l_arm.ry":[[0,0],[r,-.4*e,"in"],[s,.55*e,"out"],[i,.4*e],[o,0]],"r_arm.ry":[[0,0],[r,.4*e,"in"],[s,-.55*e,"out"],[i,-.4*e],[o,0]],"l_arm.rz":[[0,0],[r,-.2*e,"in"],[s,.15*e,"out"],[o,0]],"r_arm.rz":[[0,0],[r,.2*e,"in"],[s,-.15*e,"out"],[o,0]],"tail1.ry":[[0,0],[s,-.3*e,"out"],[o,0]]},glow:[[0,0],[s,.8,"out"],[i,.5],[o,0]],shake:[[s,.8*e]]}},tail(t,e){let r=.3+t()*.15,s=r+.16,i=s+1.4,o=t()<.5?1:-1;return{dur:i,keys:{"tail1.rz":[[0,0],[r,.22*e*o,"in"],[s,-.4*e*o,"out"],[s+.5,-.1*e*o],[i,0]],"tail1.ry":[[0,0],[r,-.2*e,"in"],[s,.5*e,"out"],[i,0]],"tail2.rz":[[0,0],[s,-.2*e*o,"out"],[i,0]],"body.rz":[[0,0],[r,-.03*e*o,"in"],[s,.05*e*o,"out"],[i,0]],"leg_b.rz":[[0,0],[s,.15*e,"out"],[i,0]]}}},look(t,e){let r=(t()*2-1)*.35*e,s=(t()*2-1)*.18*e,i=.18+t()*.1,o=.8+t()*1.4;return{dur:i+o+.6,overlay:!0,keys:{"neck2.ry":[[0,0],[i,r*.5,"out"],[i+o,r*.45],[i+o+.6,0]],"head.ry":[[0,0],[i,r,"out"],[i+o,r*.9],[i+o+.6,0]],"head.rx":[[0,0],[i,s,"out"],[i+o,s],[i+o+.6,0]],"head.rz":[[0,0],[i,-r*.2,"out"],[i+o+.6,0]]}}},claw(t,e){let r=.3+t()*.1,s=r+.12,i=s+1;return{dur:i,keys:{"arm1.rz":[[0,0],[r,.35*e,"in"],[s,-.4*e,"out"],[i,0]],"arm1.rx":[[0,0],[r,-.1*e,"in"],[s,.45*e,"out"],[s+.3,.3*e],[i,0]],"arm2.rz":[[0,0],[r,.2*e,"in"],[s,-.3*e,"out"],[i,0]],"chest.rz":[[0,0],[r,.03*e],[s,-.05*e,"out"],[i,0]],"neck1.rx":[[0,0],[s,.12*e,"out"],[i,0]]},shake:[[s,.25*e]]}}},is={roar:2,flap:3,tail:2,look:2.5,claw:1.5},pr=class{constructor(e,r=1,s={}){this.skel=e,this.r=la(r),this.t=0,this.active=[],this.last=null,this.next=.6+this.r()*1.2,this.nextLook=2+this.r()*3,this.glow=0,this.shake={x:0,y:0,vx:0,vy:0},this.pointer=null,this.external=null,this.noise=ss.map((i,o)=>rl(r*7+o)),this.s={};for(let i of e.bones){let[o,n,a=0]=tl[i.id]||[3,.5];this.s[i.id]={w:2*Math.PI*o,z:n,drag:a,x:new Float32Array(6),v:new Float32Array(6),tgt:new Float32Array(6)}}this.log=[],this.auto=s.auto??!0}trigger(e,r=.8+this.r()*.45,s=.85+this.r()*.3){let i=ha[e](this.r,r);this.active.push({name:e,a:i,t0:this.t,speed:s}),i.overlay||(this.last=e),this.log.push([+this.t.toFixed(2),e,+r.toFixed(2)]);for(let[o,n]of i.shake||[])i.shakeAt=(i.shakeAt||[]).concat([[o,n]]);return i}busy(){return this.active.some(e=>!e.a.overlay)}schedule(){if(this.auto){if(this.t>=this.next&&!this.busy()){let e=Object.keys(is).filter(n=>n!==this.last&&n!=="look"),r=e.reduce((n,a)=>n+is[a],0),s=this.r()*r,i=e[0];for(let n of e)if(s-=is[n],s<=0){i=n;break}let o=this.trigger(i);this.next=this.t+o.dur/.9+.6+this.r()*2.6}this.t>=this.nextLook&&(this.active.some(e=>e.name==="look")||this.trigger("look"),this.nextLook=this.t+2.5+this.r()*4)}}poke(){this.active.some(e=>e.name==="lunge")||(this.active=this.active.filter(e=>e.a.overlay),this.trigger("lunge",1+this.r()*.2,1),this.next=this.t+3.2+this.r()*1.5)}step(e){let r=Math.max(1,Math.ceil(e/.008333333333333333)),s=e/r;for(let i=0;i<r;i++)this.tick(s);this.apply()}tick(e){this.t+=e,this.schedule();let r=this.t,s=this.s,i=this.noise;for(let l in s)s[l].tgt.fill(0);let o=i[4](r*.35+3);s.root.tgt[4]=.018*Math.sin(r*2.3+o*2)+.012*o,s.root.tgt[0]=.03*i[0](r*.2),s.root.tgt[1]=.05*i[1](r*.17),s.chest.tgt[0]=.02*Math.sin(r*1.9),s.neck1.tgt[0]=.05*i[2](r*.3+5),s.neck2.tgt[1]=.08*i[3](r*.25+9),s.head.tgt[0]=.05*i[5](r*.4+1),s.head.tgt[2]=.04*i[2](r*.33+20);let n=Math.sin(r*2.3+o*2);s.l_arm.tgt[2]=-.05*n,s.r_arm.tgt[2]=.05*n,s.l_arm.tgt[1]=.06*n,s.r_arm.tgt[1]=-.06*n,s.tail1.tgt[2]=.06*i[1](r*.3+11),s.tail1.tgt[1]=.1*i[3](r*.23+2),this.pointer&&(s.head.tgt[1]+=this.pointer[0]*.25,s.neck2.tgt[0]+=-this.pointer[1]*.12);let a=0;this.active=this.active.filter(l=>{let d=(r-l.t0)*l.speed,m=l.a;if(d>m.dur)return!1;for(let f in m.keys){let[p,b]=f.split(".");s[p].tgt[ss.indexOf(b)]+=ca(m.keys[f],d)}if(m.glow&&(a=Math.max(a,ca(m.glow,d))),m.tremor&&d>m.tremor[0]&&d<m.tremor[1]&&(s.head.tgt[2]+=m.tremor[2]*Math.sin(d*150)*(1-(d-m.tremor[0])/(m.tremor[1]-m.tremor[0])),s.neck2.tgt[0]+=m.tremor[2]*.6*Math.sin(d*131+1)),m.impulses){for(let f of m.impulses)if(!f.done&&d>=f[0]){f.done=!0;let[p,b]=f[1].split(".");s[p].v[ss.indexOf(b)]+=f[2]}}if(m.shakeAt){for(let f of m.shakeAt)if(!f.done&&d>=f[0]){f.done=!0;let p=this.r()*Math.PI*2;this.shake.vx+=Math.cos(p)*f[1],this.shake.vy+=Math.sin(p)*f[1]}}return!0}),this.glow+=(a-this.glow)*Math.min(1,e*10);for(let l of this.skel.bones){let d=s[l.id];if(d.drag&&l.p){let m=s[l.p.id].v;d.tgt[0]-=d.drag*m[0],d.tgt[1]-=d.drag*m[1],d.tgt[2]-=d.drag*m[2]}(l.id==="tail1"||l.id==="l_up"||l.id==="r_up")&&(d.tgt[0]-=.5*s.root.v[4]+.3*s.root.v[5]);for(let m=0;m<6;m++){let f=d.w*d.w*(d.tgt[m]-d.x[m])-2*d.z*d.w*d.v[m];d.v[m]+=f*e,d.x[m]+=d.v[m]*e}}let c=900,h=18,u=this.shake;u.vx+=(-c*u.x-h*u.vx)*e,u.vy+=(-c*u.y-h*u.vy)*e,u.x+=u.vx*e,u.y+=u.vy*e}apply(){let e=this.external;for(let r of this.skel.bones){let s=this.s[r.id].x;if(r.rx=s[0],r.ry=s[1],r.rz=s[2],r.tx=s[3],r.ty=s[4],r.tz=s[5],e&&e[r.id]){let i=e[r.id];r.rz=i.rz+s[2]*.25,r.tx=i.tx,r.ty=i.ty+(r.id==="root"?s[4]:0),(r.id==="l_arm"||r.id==="r_arm")&&(r.ry+=i.rz*1.1)}}this.skel.byId.chest.sc=1+.01*Math.sin(this.t*1.9)}},mx=Object.keys(ha);var il=[["root",null,[.5,.66],[.5,.6]],["body","root",[.4,.72],[.52,.52]],["chest","body",[.52,.52],[.54,.42]],["neck1","chest",[.53,.43],[.47,.32]],["neck2","neck1",[.47,.32],[.49,.245]],["head","neck2",[.49,.245],[.76,.13]],["jaw","head",[.575,.25],[.75,.27]],["arm1","chest",[.62,.5],[.7,.63]],["arm2","arm1",[.7,.63],[.85,.57]],["tail1","body",[.32,.66],[.16,.65]],["tail2","tail1",[.16,.65],[.05,.69]],["tail3","tail2",[.05,.69],[.05,.79]],["leg_b","body",[.25,.74],[.15,.84]],["leg_b2","leg_b",[.15,.84],[.05,.93]],["leg_f","body",[.4,.78],[.41,.88]],["l_arm","chest",[.375,.47],[.285,.225]],["l_up","l_arm",[.285,.225],[.06,.1]],["l_mid","l_arm",[.285,.225],[.04,.44]],["l_low","l_arm",[.285,.225],[.21,.56]],["r_arm","chest",[.64,.45],[.845,.13]],["r_up","r_arm",[.845,.13],[.99,.07]],["r_mid","r_arm",[.845,.13],[.94,.38]],["r_low","r_arm",[.8,.2],[.79,.46]]],ns=[{id:"wing_far",z:-.3,relief:.1,bones:["r_arm","r_up","r_mid","r_low"],rough:.55},{id:"wing_back",z:-.12,relief:.1,bones:["l_arm","l_up","l_mid","l_low"],rough:.55},{id:"tail",z:-.03,relief:.14,bones:["body","tail1","tail2","tail3","leg_b","leg_b2"],rough:.4},{id:"torso",z:.07,relief:.16,bones:["body","chest","leg_f"],rough:.38},{id:"neck",z:.17,relief:.14,bones:["chest","neck1","neck2","head","jaw"],rough:.35},{id:"arm",z:.26,relief:.12,bones:["chest","arm1","arm2"],rough:.38}],_r=2,qe=11,ol=95,ua=-.05;function da(t){let[e,r]=t.card,[s,i,o,n]=t.art_rect,a=_r/e,c=r*a;return{s:a,H:c,aw:o,ah:n,x:h=>(s+h-e/2)*a,y:h=>(r/2-i-h)*a,artRect:[(s-e/2)*a,(r/2-i)*a,o*a,n*a]}}function nl(t,e,r,s){let i=Math.cos(t),o=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),h=Math.sin(r);return s[0]=c*n,s[1]=c*a*o-h*i,s[2]=c*a*i+h*o,s[3]=h*n,s[4]=h*a*o+c*i,s[5]=h*a*i-c*o,s[6]=-a,s[7]=n*o,s[8]=n*i,s}function al(t,e,r){let s=t.r,i=e.r,o=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)o[n*3+a]=s[n*3]*i[a]+s[n*3+1]*i[3+a]+s[n*3+2]*i[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var os=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),gr=class{constructor(e){this.bones=il.map(([r,s,i,o])=>{let n=ns.find(d=>d.bones.includes(r)),a=n?n.z:.05,c=i[0]*e.aw,h=i[1]*e.ah,u=o[0]*e.aw,l=o[1]*e.ah;return{id:r,parent:s,headPx:[c,h],tailPx:[u,l],pivot:[e.x(c),e.y(h),a],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:os(),local:os()}}),this.byId=Object.fromEntries(this.bones.map(r=>[r.id,r]));for(let r of this.bones)r.p=r.parent?this.byId[r.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=os();for(let r of this.bones){let s=r.local,[i,o,n]=r.pivot;if(nl(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=i+r.tx-(s.r[0]*i+s.r[1]*o+s.r[2]*n),s.t[1]=o+r.ty-(s.r[3]*i+s.r[4]*o+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*i+s.r[7]*o+s.r[8]*n),r.p?(al(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function cl(t,e,r,s){let i=s[0]-r[0],o=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*i+(e-r[1])*o)/(i*i+o*o||1)));return Math.hypot(t-r[0]-n*i,e-r[1]-n*o)}function ma(t,e,r,s,i,o,n){let[a,c,h,u]=e,l=h-a,d=u-c,m=Math.ceil(l/qe),f=Math.ceil(d/qe),p=new Uint8Array(m*f);for(let D=0;D<f;D++)for(let R=0;R<m;R++){let L=0;for(let E=D*qe;E<Math.min(d,(D+1)*qe)&&!L;E+=2)for(let N=R*qe;N<Math.min(l,(R+1)*qe);N+=2)if(r[E*l+N]>40){L=1;break}p[D*m+R]=L}let b=new Uint8Array(m*f);for(let D=0;D<f;D++)for(let R=0;R<m;R++){let L=0;for(let E=-1;E<=1;E++)for(let N=-1;N<=1;N++){let J=R+N,ie=D+E;J>=0&&ie>=0&&J<m&&ie<f&&p[ie*m+J]&&(L=1)}b[D*m+R]=L}let _=new Int32Array((m+1)*(f+1)).fill(-1),w=0;for(let D=0;D<f;D++)for(let R=0;R<m;R++)if(b[D*m+R])for(let[L,E]of[[R,D],[R+1,D],[R,D+1],[R+1,D+1]])_[E*(m+1)+L]<0&&(_[E*(m+1)+L]=w++);let y=new Float32Array(w*3),x=new Float32Array(w*3),T=new Float32Array(w*2),v=new Float32Array(w),M=t.bones.map(D=>n.byId[D]),B=Math.min(3,M.length),g=new Uint8Array(w*B),C=new Float32Array(w*B),S=(D,R)=>s[Math.min(d-1,Math.max(0,Math.round(R)))*l+Math.min(l-1,Math.max(0,Math.round(D)))]/255,k=(D,R)=>t.z+t.relief*(S(D,R)-i);for(let D=0;D<=f;D++)for(let R=0;R<=m;R++){let L=_[D*(m+1)+R];if(L<0)continue;let E=Math.min(l,R*qe),N=Math.min(d,D*qe),J=a+E,ie=c+N,G=Math.min(J,ie,o.aw-J,o.ah-ie),de=Math.max(0,Math.min(1,G/ol)),le=de*de*(3-2*de),oe=k(E,N);oe=Math.min(oe,ua+(oe-ua)*le),y[L*3]=o.x(J),y[L*3+1]=o.y(ie),y[L*3+2]=oe,v[L]=1-le,T[L*2]=E/l,T[L*2+1]=N/d;let Z=6,I=(k(E+Z,N)-k(E-Z,N))/(2*Z*o.s),F=-(k(E,N+Z)-k(E,N-Z))/(2*Z*o.s),z=1/Math.hypot(I,F,1);x[L*3]=-I*z,x[L*3+1]=-F*z,x[L*3+2]=z;let K=M.map((O,$)=>[$,Math.pow(1/(cl(J,ie,O.headPx,O.tailPx)+35),4)]);K.sort((O,$)=>$[1]-O[1]);let X=0;for(let O=0;O<B;O++)X+=K[O][1];for(let O=0;O<B;O++)g[L*B+O]=K[O][0],C[L*B+O]=K[O][1]/X}let P=[];for(let D=0;D<f;D++)for(let R=0;R<m;R++)if(b[D*m+R]){let L=_[D*(m+1)+R],E=_[D*(m+1)+R+1],N=_[(D+1)*(m+1)+R],J=_[(D+1)*(m+1)+R+1];P.push(L,N,E,E,N,J)}return{rest:y,nrm:x,uvs:T,pin:v,wIdx:g,wVal:C,K:B,bones:M,indices:new Uint32Array(P),count:w}}function fa(t,e,r){let{rest:s,nrm:i,pin:o,wIdx:n,wVal:a,K:c,bones:h,count:u}=t;for(let l=0;l<u;l++){let d=s[l*3],m=s[l*3+1],f=s[l*3+2],p=i[l*3],b=i[l*3+1],_=i[l*3+2],w=0,y=0,x=0,T=0,v=0,M=0;for(let C=0;C<c;C++){let S=a[l*c+C];if(S<.001)continue;let k=h[n[l*c+C]].world,P=k.r,D=k.t;w+=S*(P[0]*d+P[1]*m+P[2]*f+D[0]),y+=S*(P[3]*d+P[4]*m+P[5]*f+D[1]),x+=S*(P[6]*d+P[7]*m+P[8]*f+D[2]),T+=S*(P[0]*p+P[1]*b+P[2]*_),v+=S*(P[3]*p+P[4]*b+P[5]*_),M+=S*(P[6]*p+P[7]*b+P[8]*_)}let B=o[l];if(B>0){let C=Math.min(1,B*2.5);w+=(d-w)*B,y+=(m-y)*B,x+=(f-x)*C,T+=(p-T)*B,v+=(b-v)*B,M+=(_-M)*B}let g=1/(Math.hypot(T,v,M)||1);e[l*3]=w,e[l*3+1]=y,e[l*3+2]=x,r[l*3]=T*g,r[l*3+1]=v*g,r[l*3+2]=M*g}}var Ke=new URLSearchParams(location.search),xa=Ke.get("card")||"blue-eyes-white-dragon",ya=`../../cards/jobs/${xa}/`,ft=`${ya}layers/pixi3d/`,as=Ke.has("capture"),Pe=.6,pa=Math.PI/180,ll={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function ga(t){return new Promise((e,r)=>{let s=new Image;s.onload=()=>{let i=document.createElement("canvas");i.width=s.width,i.height=s.height;let o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0);let n=o.getImageData(0,0,s.width,s.height).data;e({w:s.width,h:s.height,d:n})},s.onerror=()=>r(new Error("load "+t)),s.src=t})}var _a=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let s=0;s<r.length;s++)r[s]=t.d[s*4+e];return r};async function hl(){let t=document.getElementById("stage"),e=await fetch(ft+"layers.json").then(I=>{if(!I.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return I.json()}),r=da(e),s=Number(Ke.get("dpr"))||Math.min(2,devicePixelRatio||1),i=new _s;await i.init({preference:Ke.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:s,autoDensity:!0,autoStart:!as}),t.appendChild(i.canvas),document.body.dataset.renderer=i.renderer.name;let o=new rs({intensity:.7,radius:.55}),n=new St({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[o],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});i.stage.addChild(n);let a=n.camera;a.fov=28,a.position.set(0,0,7.3),a.lookAt({x:0,y:0,z:0});let c=new He({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});c.position.set(-2.6,3.4,6),c.lookAt({x:0,y:0,z:0});let h=new He({color:10467583,intensity:1.3});h.position.set(5,1.5,1.2),h.lookAt({x:0,y:0,z:0}),n.root.addChild(c,h);let u=new U;n.root.addChild(u);let l=I=>ys.load(I),d=(Ke.get("finish")||"secret")==="secret",[m,f,p,b]=await Promise.all(["face.png","../fx.png","../background.png","bg_n.png"].map(I=>l(ft+I))),_=new Ce({baseColorTexture:m,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[It]});_.textures.foilMask=f,_.data.foilMix=[1,1,.35,r.H/_r];let w=new se({geometry:new Tt({width:_r,height:r.H,flipV:!0}),material:_,castShadow:!1});u.addChild(w);let[y,x,T,v]=r.artRect,M=y+T/2,B=x-v/2,g=new Ce({baseColor:2763318,roughness:.85,metallic:0,extraBits:[Bt]}),C=(I,F,z,K)=>u.addChild(new se({geometry:new Tt({width:I,height:F}),material:g,position:z,rotation:K,castShadow:!1}));C(Pe,v,{x:y,y:B,z:-Pe/2},{x:0,y:Math.PI/2,z:0}),C(Pe,v,{x:y+T,y:B,z:-Pe/2},{x:0,y:-Math.PI/2,z:0}),C(T,Pe,{x:M,y:x,z:-Pe/2},{x:Math.PI/2,y:0,z:0}),C(T,Pe,{x:M,y:x-v,z:-Pe/2},{x:-Math.PI/2,y:0,z:0});let S=new Ce({baseColorTexture:p,normalTexture:b,roughness:.75,emissive:{texture:p,color:16777215,strength:.5},extraBits:[It,Bt]});S.data.foilMix=[.34,.33,.33,v/T];let k=new se({geometry:new Tt({width:T,height:v,flipV:!0}),material:S,position:{x:M,y:B,z:-Pe},castShadow:!1});u.addChild(k);let P=new gr(r),D=new pr(P,Number(Ke.get("seed"))||Math.random()*1e9|0),R=[];for(let I of ns){let F=e.planes.find(ke=>ke.id===I.id),[z,K,X,O]=await Promise.all([l(`${ft}${I.id}.png`),l(`${ft}${I.id}_n.png`),ga(`${ft}${I.id}.png`),ga(`${ft}${I.id}_d.png`)]),$=ma(I,F.box,_a(X,3),_a(O,0),F.depth_mean,r,P),ne=new j({positions:Float32Array.from($.rest),normals:Float32Array.from($.nrm),uvs:$.uvs,indices:$.indices,dynamic:!0,quantizeNormals:!1}),tt=I.id==="neck",ge=new Ce({baseColorTexture:z,normalTexture:K,normalScale:1,alphaMode:"mask",alphaCutoff:.45,doubleSided:!0,roughness:I.rough,metallic:.15,emissive:{texture:z,color:16777215,strength:.4},extraBits:tt?[It,Bt,ll]:[It,Bt]});if(ge.data.foilMix=[.34,.33,.33,1],tt&&e.eye){let[ke,Pt,kt]=e.eye,[We,$e,je,cs]=F.box;ge.data.eye=[(ke-We)/(je-We),(Pt-$e)/(cs-$e),kt/(je-We),0],ge.data.eyeColor=[1.6,.45,1.8,(cs-$e)/(je-We)]}let rt=new se({geometry:ne,material:ge,castShadow:!0,receiveShadow:!0});u.addChild(rt),R.push({p:I,pl:$,geometry:ne,mat:ge,mesh:rt})}window.__verts=R.reduce((I,F)=>I+F.pl.count,0);let L=R.find(I=>I.p.id==="neck").mat,E=[g,S,...R.map(I=>I.mat)],N=[y,x,y+T,x-v],J=()=>{let I=u.getGlobalTransform?u.getGlobalTransform():u.worldTransform,F=I.elements??I.data??I,z=[F[0],F[1],F[2],0],K=[F[4],F[5],F[6],0],X=[F[8],F[9],F[10],0],O=a.position,$=[z[0]*O.x+z[1]*O.y+z[2]*O.z,K[0]*O.x+K[1]*O.y+K[2]*O.z,X[0]*O.x+X[1]*O.y+X[2]*O.z,0];for(let ne of E)ne.data.clipR0=z,ne.data.clipR1=K,ne.data.clipR2=X,ne.data.clipCam=$,ne.data.clipWin=N},ie=I=>{_.data.foil=I?.75:0,S.data.foil=I?.55:0;for(let F of R)F.mat.data.foil=I?.14:0;document.querySelectorAll("[data-finish]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.finish==="secret"===I)))};if(ie(d),document.querySelectorAll("[data-finish]").forEach(I=>I.addEventListener("click",()=>ie(I.dataset.finish==="secret"))),Ke.get("spine")==="1")try{let{createSpineDriver:I}=await import(new URL("../src/spine-driver.js",import.meta.url).href);D.spine=await I(ya,xa,r,D),document.body.dataset.spine="1"}catch(I){console.warn("Spine unavailable, own skeleton only:",I.message),document.body.dataset.spine="missing"}let G={x:0,y:0,tx:0,ty:0},de=Ke.get("pose")?.split(",").map(Number),le=-1e9;t.addEventListener("pointermove",I=>{let F=t.getBoundingClientRect(),z=(I.clientX-F.left)/F.width*2-1,K=(I.clientY-F.top)/F.height*2-1;G.ty=z*24,G.tx=K*16,le=performance.now(),D.pointer=[z,K]}),t.addEventListener("pointerleave",()=>{D.pointer=null}),t.addEventListener("pointerenter",I=>{I.pointerType==="mouse"&&D.poke()}),t.addEventListener("click",()=>D.poke());let oe=window.__prof={ms:0,verts:0},Z=(I,F)=>{let z=performance.now();!de&&!as&&F-le>2500&&(G.tx=Math.sin(F/1500)*8,G.ty=Math.sin(F/2100)*18);let K=1-Math.exp(-I*7);G.x+=(G.tx-G.x)*K,G.y+=(G.ty-G.y)*K,u.rotation.set(G.x*pa,G.y*pa,0),D.spine?.update(I),D.step(I),P.update();for(let $ of R)fa($.pl,$.geometry.positions,$.geometry.normals),$.geometry.attributes.aPosition.buffer.update(),$.geometry.attributes.aNormal.buffer.update();oe.ms+=(performance.now()-z-oe.ms)*.05;let X=L.data.eye;X&&(L.data.eye=[X[0],X[1],X[2],.4+D.glow*3.2]),a.position.set(D.shake.x*.03,D.shake.y*.03,7.3),J();let O=D.t;c.position.set(-2.6+Math.sin(O*.23)*1.2,3.4+Math.cos(O*.17)*.6,6),c.lookAt({x:0,y:0,z:0})};de&&(G.x=G.tx=de[0],G.y=G.ty=de[1]),as?(window.cap={motion:D,rot:G,step(I,F=1){for(let z=0;z<F;z++)Z(I,0);i.render()},setRot(I,F){G.x=G.tx=I,G.y=G.ty=F},poke:()=>D.poke(),trigger:(I,F)=>D.trigger(I,F,1),auto(I){D.auto=I}},Z(0,0),i.render(),window.captureReady=!0):i.ticker.add(I=>Z(Math.min(I.deltaMS,50)/1e3,performance.now())),window.__fps={frames:0,t0:performance.now()},i.ticker.add(()=>{window.__fps.frames++})}hl().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message});
