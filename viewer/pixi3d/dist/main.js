import"./chunk-QCZRRIGP.js";import{a as Zs,b as Js,e as ao}from"./chunk-UY6RMRNI.js";import{$a as io,A as Bs,Aa as Ks,B as Ps,Ba as vt,C as ks,Ca as Ws,Da as $s,E as A,Ea as js,F as le,G as Q,Ga as Wt,H as it,Ha as Ys,I as Rs,Ia as Xs,J as Ms,Ja as Qs,K as Fs,L as Es,M as Ls,N as As,Na as eo,O as Os,Oa as je,Va as to,Wa as ro,Xa as so,Y as Vs,Z as xt,_ as yt,_a as oo,a as wr,ab as Br,b as V,ba as Kt,bb as no,c as bs,ca as ve,d as ws,db as $t,e as Gt,ea as Sr,eb as co,f as Fe,fa as Ir,g as Ts,h as Ht,ha as Ns,i as ye,j as q,k as Ee,ka as zs,l as Cs,m as oe,n as Ds,o as Le,p as Ss,q as U,qa as Ae,r as Dr,ra as Oe,ta as $e,ua as Us,va as be,wa as Gs,x as qt,xa as Hs,z as Is,za as qs}from"./chunk-IYZTZ7FL.js";import{e as _s,f as Nt}from"./chunk-XFOYYSYP.js";import{b as zt}from"./chunk-XRCRXIQD.js";import"./chunk-F3Q4DUOW.js";import{a as vs}from"./chunk-Q2WBALNZ.js";import{g as _t,k as ys}from"./chunk-JHHEGWGO.js";import"./chunk-367KAH2U.js";import{b as Me,n as xs}from"./chunk-I2ZM75GX.js";import{a as ms,j as Vt,q as ps,r as Cr,s as gs,w as Ut}from"./chunk-XXB7WEYN.js";import"./chunk-7UXCF2DN.js";import"./chunk-TRB2O2F4.js";import"./chunk-7PQMMIO2.js";import"./chunk-YWNNKYEG.js";import"./chunk-HSSJOAZK.js";import"./chunk-3TSDBUWL.js";import{A as Ot,C as fs,E as Y,Q as st,R as xe,T as Re,V as me,W as gt,X as ot,a as ue,b as We,d as de,e as Mt,f as Ft,g as Et,h as Lt,n as H,o as At,q as rt,w as W,x as Tr}from"./chunk-E7WXTQDG.js";import"./chunk-EK7ODJWE.js";var lo=class{label;tracks;duration=0;constructor(t){this.label=t.label,this.tracks=t.tracks||[],this.duration=t.duration??this._getDuration()}_getDuration(){let t=0;for(let e=0;e<this.tracks.length;e++){let r=this.tracks[e],s=r.times[r.times.length-1];s>t&&(t=s)}return t}};var $=class jt extends ot{static defaultOptions={topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0};static _empty=null;static get EMPTY(){return jt._empty??=(()=>{let e=new jt({attributes:{}});return e.destroy=Ot,e})()}bounds3D;boundsSphere;get vertexCount(){return As(this.attributes)}_geometryAtlasAllocation=null;_atlasVacated=!1;_meshes=new it("_geometryMeshIndex");_geometryDataIndex=-1;_captureTick=-1;_geometryDataStore=null;dynamic;morphTargetCount=0;_morphDeltaBase=-1;_morphDeltaFloats=0;_morphStore=null;hasMorphNormals;_morphBoundsExpansion=0;_morphTargets=null;_attributeKey=null;_destroyed=!1;get attributeKey(){if(this._attributeKey)return this._attributeKey;let e=this.attributes,r=Object.keys(e).sort(),s="";for(let o=0;o<r.length;o++){let i=r[o],n=e[i];n.instance||(s+=`${i}:${n.format}|`)}return this._attributeKey=s,s}constructor(e){e={...jt.defaultOptions,...e};let{positions:r,uvs:s,normals:o,tangents:i,joints:n,weights:a,colors:c,colors1:h}=e,u=e.shrinkBuffersToFit,l={};if(e.attributes)l=e.attributes;else if(e.interleave)l=Ls(e,u);else{let d=(m,f,p,x,_)=>{let v=Ms(m,f,p,x,_);if(!v)return;let b=new gt({data:v.data,label:`attribute-mesh-${f.toLowerCase().substring(1)}`,shrinkToFit:u,usage:me.VERTEX|me.COPY_DST});l[f]={buffer:b,format:v.format,stride:v.size*v.data.BYTES_PER_ELEMENT,offset:0}};d(r,"aPosition",3),d(s,"aUV",2),d(o,"aNormal",3,"norm",e.quantizeNormals??!0),d(i,"aTangent",4,"norm",e.quantizeTangents??!0),d(n,"aJoints",4,"int"),d(a,"aWeights",4,"norm"),d(c,"aColor",4,"norm"),d(h,"aColor1",4,"norm")}if(super({attributes:l,indexBuffer:e.indices instanceof gt?e.indices:Os(e.indices,l,u),indexCount:e.indexCount,topology:e.topology}),this._morphTargets=e.morphTargets??null,this.morphTargetCount=e.morphTargets?.length??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(d=>!!d.normals),this.dynamic=e.dynamic??!1,e.bounds3D)this.bounds3D=e.bounds3D;else if(r){let{data:d,format:m}=Rs(r);if(m&&!m.startsWith("float32"))throw new Error(`[Geometry3D] ${m} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Es(d)}else this.bounds3D=new oe;this.boundsSphere=new Q().setFromBox(this.bounds3D)}destroy(e){this._destroyed||(this._geometryAtlasAllocation?.atlas.remove(this),this._geometryDataStore?.remove(this),this._geometryDataStore=null,this._morphStore?.freeDeltas(this),super.unload(),this._meshes.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;let e=this._geometryAtlasAllocation;e?.atlas.remove(this);let r=this.buffers;for(let o=0;o<r.length;o++)r[o].unload();if(super.unload(),e===null&&!this.dynamic)return;let s=this._meshes.items;for(let o=0;o<s.length;o++)s[o]._markBatchDirty()}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){return this.attributes.aUV?.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){return this.attributes.aNormal?.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){return this.attributes.aTangent?.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){this.indexBuffer.data=e}};function ho(t){return t.geometry instanceof $}function Yt(t,e){return e===null?null:typeof e=="string"?e==="box"?ho(t)?t.geometry.bounds3D:Ss(t,new oe,!1):e==="geometry"?ho(t)?t.geometry:(H("hitVolume: 'geometry' requires a Mesh3D \u2014 plain Container3D has no geometry; ignoring hitVolume"),null):(H(`hitVolume: unsupported string '${String(e)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):e instanceof oe?e:e instanceof Q?e.radius<0?(H("hitVolume: Sphere has a negative radius (empty) \u2014 ignoring hitVolume. Did you omit the radius argument?"),null):e:e instanceof $||typeof e.raycast=="function"&&typeof e.boundingRadiusSq=="number"?e:(H("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var Pr=class{weights;_weightIndex=0;_slot=-1;_slotSize=0;_store=null;constructor(t){this.weights=t}};var kr=new Q,J=class uo extends U{static defaultOptions={castShadow:!0,receiveShadow:!0,billboardMode:"none"};_geometry;_material;_placeholderMask=0;_billboardMode;_worldBoundsSphere=null;_worldBoundsCacheId=-1;skeleton;receiveShadow;_morph;_enabledPassBits=0;_disabledPassBits=0;_passCache=Object.create(null);_storeIndex=-1;_lastBonePitIndex=-1;_sortKey=0;_batchDirty=!0;didRenderableUpdate=!1;_geometryMeshIndex=-1;_materialMeshIndex=-1;_lastRenderPass=0;_lastDescriptorDirtyId=-1;_lastWorldVisible=1;_skinnedMeshIndex=-1;_morphedMeshIndex=-1;_allMeshIndex=-1;constructor(e={}){let{geometry:r=$.EMPTY,material:s=$e.EMPTY,skeleton:o,castShadow:i,receiveShadow:n,billboardMode:a,weights:c,hitVolume:h,width:u,height:l,depth:d,parent:m,...f}={...uo.defaultOptions,...W(e)};super({label:"Mesh3D",...f}),this._geometry=r,this._material=s,this._updatePlaceholderMask(),this.skeleton=o,i&&(this._enabledPassBits=A.SHADOW),this.receiveShadow=n,this._billboardMode=a,r.morphTargetCount>0&&(this._morph=new Pr(c??new Float32Array(r.morphTargetCount))),h!==void 0&&(this.hitVolume=h),u!==void 0&&(this.width=u),l!==void 0&&(this.height=l),d!==void 0&&(this.depth=d),m?.addChild(this)}get weights(){return this._morph?.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){this._geometry!==e&&(this._view3d&&(this._geometry._meshes.remove(this),e._meshes.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(this._morph?.weights.length??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Yt(this,this._hitVolumeInput)))}_replaceMorph(){let e=this._morph;e?._store?.freeSlot(e);let r=this._geometry.morphTargetCount,s=r>0?new Pr(new Float32Array(r)):void 0;this._morph=s;let o=this._view3d;o&&(e&&!s?o._morphedMeshes.remove(this):!e&&s&&o._morphedMeshes.add(this))}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._view3d&&(this._material._meshes.remove(this),e._meshes.add(this)),this._material=e,this._markBatchDirty(),this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===$.EMPTY||this._material===$e.EMPTY?0:-1}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}_queueMeshUpdate(){this.didRenderableUpdate||!this._view3d||(this.didRenderableUpdate=!0,this._view3d._onRenderableUpdate(this))}get castShadow(){return(this._enabledPassBits&A.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(A.SHADOW):this._disablePassBit(A.SHADOW)}enablePass(e){this._enablePassBit(Dr.getOrAllocate(e))}disablePass(e){let r=Dr.get(e);r!==void 0&&this._disablePassBit(r)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){let e=this._material._passBit,r=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(A.TRANSPARENT|A.TRANSMISSION)?r&~A.SHADOW:r}get boundingSphere(){let e=this._worldBoundsSphere||=new Q;if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;let r=this._geometry;r.dynamic?e.makeEmpty():this._morph&&r._morphBoundsExpansion>0?(kr.copyFrom(r.boundsSphere),kr.radius+=r._morphBoundsExpansion,kr.applyMatrix4(this.worldTransform,e)):r.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){let e=this._storeIndex;if(e<0){this._markStoreDirty();return}let r=this._view3d._sceneBatch.storeBuffer,s=this.worldTransform;if(r.writeWorldTransform(e,s.elements64),r.writesSpheres){let o=this._geometry;r.writeBoundingSphere(e,s.elements,0,o,this._morph?o._morphBoundsExpansion:0)}}_storeWorldVisible(){if(this._worldVisible===this._lastWorldVisible)return;this._lastWorldVisible=this._worldVisible;let e=this._view3d._sceneBatch;this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshes.remove(this),this._material._meshes.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Le(e,"geometry")&&this._destroyGeometry(),Le(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}};var mo=class Xt{animation;player;time=0;animationSpeed=1;loop=!0;weight=1;onComplete=null;onLoop=null;_playing=!1;_completed=!1;_looped=!1;_trackIndices;_accumulators=[];static _scratchBuffer=new Float32Array(4);constructor(e,r){this.player=e,this.animation=r,this._trackIndices=new Int32Array(r.tracks.length);for(let s=0;s<r.tracks.length;s++)r.tracks[s].valueSize>Xt._scratchBuffer.length&&(Xt._scratchBuffer=new Float32Array(r.tracks[s].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(e){return this.time=e,this.play()}gotoAndStop(e){return this.player.destroyed?this:(this.stop(),this.time=e,this._applyPose(),this)}_update(e){if(!this._playing)return;let r=this.animation.duration,s=this.time+e*this.animationSpeed;(s>=r||s<0)&&(this.loop?r>0?(s%=r,s<0&&(s+=r),this._looped=!0):s=0:(s=s<0?0:r,this._completed=!0,this.stop())),this.time=s;let o=this.weight;if(o===0)return;let i=Xt._scratchBuffer,n=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let h=0;h<n.length;h++){let u=n[h],l=a[h];if(!l)continue;let d=c[h];if(!l.dirty)c[h]=u.evaluate(this.time,d,l.values),l.weight=o,l.dirty=!0;else{c[h]=u.evaluate(this.time,d,i);let m=l.weight+o;m>0&&u.blendInto(l.values,i,o/m),l.weight=m}}}_emitCallbacks(){this._looped&&(this._looped=!1,this.onLoop?.()),this._completed&&(this._completed=!1,this.onComplete?.())}_applyPose(){this.player._bind(this);let e=this.animation.tracks,r=this._accumulators,s=this._trackIndices;for(let o=0;o<e.length;o++){let i=r[o];s[o]=e[o].evaluate(this.time,s[o],i.values),i.binding.apply(i.values)}}};var ee=class{};var fo=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){let e=this._target,r=t.length;for(let s=0;s<r;s++)e[s]=t[s]}};var po=class extends ee{_target;_key;constructor(t,e){super(),this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}};var go=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){let e=t[0],r=t[1],s=t[2],o=t[3],i=e*e+r*r+s*s+o*o;if(i===0){this._target.set(0,0,0,1);return}let n=1/Math.sqrt(i);this._target.set(e*n,r*n,s*n,o*n)}};var _o=class extends ee{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localPosition;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var xo=class extends ee{_skel;_offset4;constructor(t,e){super(),this._skel=t,this._offset4=e}apply(t){let e=this._offset4,r=this._skel.localRotation,s=t[0],o=t[1],i=t[2],n=t[3],a=s*s+o*o+i*i+n*n,c=a>0?1/Math.sqrt(a):0;r[e]=s*c,r[e+1]=o*c,r[e+2]=i*c,r[e+3]=c===0?1:n*c,this._skel.dirty=!0}};var yo=class extends ee{_skel;_offset3;constructor(t,e){super(),this._skel=t,this._offset3=e}apply(t){let e=this._offset3,r=this._skel.localScale;r[e]=t[0],r[e+1]=t[1],r[e+2]=t[2],this._skel.dirty=!0}};var vo=class extends ee{_target;constructor(t){super(),this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}};var bo=class extends ee{apply(){}};function wo(t){if(t.skeleton&&t.boneIndex!==void 0&&t.boneIndex!==-1){let o=t.boneIndex;switch(t.channel){case"position":return new _o(t.skeleton,o*3);case"quaternion":return new xo(t.skeleton,o*4);case"scale":return new yo(t.skeleton,o*3)}}let e=t.target;if(!e)return new bo;let r=t.channel,s=e[r];return s instanceof V||s instanceof Ds?new vo(s):s instanceof Ee||s instanceof Cs?new go(s):typeof s=="number"?new po(e,r):Sa(s)?new fo(s):new bo}function Sa(t){return Array.isArray(t)||t instanceof Float32Array||t instanceof Float64Array}var To=class{binding;values;weight=0;dirty=!1;constructor(t,e){this.binding=t,this.values=new Float32Array(e)}};var Co=class Do{static defaultOptions={autoUpdate:!0,autoPlay:!1};target;_states=[];_stateCache=new Map;_animations=new Map;_animationLabels=null;_autoUpdate;_isConnectedToTicker=!1;_updating=!1;_destroyed=!1;_accumulators={};_accumulatorList=[];_nodeMap;_onTick=e=>{this.update(e)};constructor(e){let{target:r,animations:s,nodeMap:o,autoUpdate:i,autoPlay:n}={...Do.defaultOptions,...W(e)};this.target=r,this._nodeMap=o,this._autoUpdate=i,s&&this.addAnimations(s);let a=n===!0?this.animationLabels[0]:n;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??=Array.from(this._animations.keys())}addAnimations(e){Array.isArray(e)?e.forEach(r=>this._animations.set(r.label,r)):Object.entries(e).forEach(([r,s])=>this._animations.set(r,s)),this._animationLabels=null}getAnimation(e){return this._animations.get(e)}play(e){return this.getState(e).play()}stop(){let e=this._states,r=this._updating;this._updating=!0;for(let s=0;s<e.length;s++)e[s].stop();this._updating=r,r||this._removeStopped()}get playing(){let e=this._states;for(let r=0;r<e.length;r++)if(e[r].playing)return!0;return!1}getState(e){if(typeof e=="string"){let s=this._animations.get(e);if(!s)throw new Error(`[AnimationPlayer] Animation "${e}" is not registered.`);e=s}let r=this._stateCache.get(e);return r||(r=new mo(this,e),this._stateCache.set(e,r)),r}get autoUpdate(){return this._autoUpdate}set autoUpdate(e){e!==this._autoUpdate&&(this._autoUpdate=e,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(e){this._destroyed||(this._states.indexOf(e)===-1&&this._states.push(e),this._bind(e),this._autoUpdate&&this._connectTicker())}_bind(e){if(e._accumulators.length>0)return;let r=e.animation.tracks;for(let s=0;s<r.length;s++)e._accumulators[s]=this._getAccumulator(r[s])}_deactivate(){this._updating||this._removeStopped()}update(e){let r=e?e.deltaMS/1e3:.016666666666666666,s=this._states,o=s.length;this._updating=!0;for(let a=0;a<o;a++)s[a]._update(r);let i=this._accumulatorList,n=i.length;for(let a=0;a<n;a++){let c=i[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<o;a++)if(s[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(e=>{e.onComplete=null,e.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){let e=this._states,r=0;for(let s=0;s<e.length;s++)e[s].playing&&(e[r++]=e[s]);e.length=r,r===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(Cr.shared.add(this._onTick,void 0,ps.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(Cr.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(e){let r=e.label;if(this._accumulators[r])return this._accumulators[r];let s=r.split("."),o=s.pop(),i=s.join("."),n,a,c=-1;if(this._nodeMap){let l=parseInt(i,10);if(!isNaN(l)){let d=this._nodeMap[l];d&&(d instanceof U?n=d:(a=d.skeleton,c=d.boneIndex))}}if(!n&&!a){let l=So(this.target,i);n=l?.node,a=l?.skeleton,c=l?.boneIndex??-1}let h=wo({target:n,channel:o,skeleton:a,boneIndex:c}),u=new To(h,e.valueSize);return this._accumulators[r]=u,this._accumulatorList.push(u),u}};function So(t,e){if(t.label===e)return{node:t};if(t instanceof J&&t.skeleton)try{return{skeleton:t.skeleton,boneIndex:t.skeleton.indexOf(e)}}catch{}for(let r of t.children){let s=So(r,e);if(s)return s}}function Ia(t,e,r){let s=0,o=r;for(;o-s>1;){let i=s+o>>1;t[i]<=e?s=i:o=i}return s}var nt=class{label;times;values;interpolation;valueSize=0;constructor(t){this.label=t.label,this.times=t.times instanceof Float32Array?t.times:new Float32Array(t.times),this.values=t.values instanceof Float32Array?t.values:new Float32Array(t.values),this.interpolation=t.interpolation||"LINEAR",this.valueSize=t.valueSize??1}blendInto(t,e,r){let s=this.valueSize;for(let o=0;o<s;o++)t[o]+=(e[o]-t[o])*r}evaluate(t,e,r){let s=this.times,o=this.values,i=s.length,n=this.valueSize;if(t<=s[0]){if(this.interpolation==="CUBICSPLINE"){let l=n;for(let d=0;d<n;d++)r[d]=o[l+d]}else for(let l=0;l<n;l++)r[l]=o[l];return 0}if(t>=s[i-1]){if(this.interpolation==="CUBICSPLINE"){let l=(i-1)*3*n+n;for(let d=0;d<n;d++)r[d]=o[l+d]}else{let l=(i-1)*n;for(let d=0;d<n;d++)r[d]=o[l+d]}return i-2}for(s[e]>t&&(e=Ia(s,t,e));e<i-1&&s[e+1]<=t;)e++;let a=e+1;if(this.interpolation==="STEP"){let l=e*n;for(let d=0;d<n;d++)r[d]=o[l+d];return e}let c=s[e],h=s[a]-c,u=(t-c)/h;return this.interpolate(e,a,u,h,r),e}interpolate(t,e,r,s,o){let i=this.values,n=this.valueSize;if(this.interpolation==="CUBICSPLINE"){let a=n*3,c=t*a,h=e*a,u=r*r,l=u*r,d=3*u-2*l,m=l-u,f=1-d,p=m-u+r;for(let x=0;x<n;x++){let _=i[c+n+x],v=i[c+n*2+x]*s,b=i[h+x]*s,y=i[h+n+x];o[x]=f*_+p*v+d*y+m*b}}else{let a=t*n,c=e*n;for(let h=0;h<n;h++){let u=i[a+h],l=i[c+h];o[h]=u+(l-u)*r}}}};var Io=class extends nt{constructor(t){super({...t,valueSize:4})}blendInto(t,e,r){let s=t[0],o=t[1],i=t[2],n=t[3],a=e[0],c=e[1],h=e[2],u=e[3];s*a+o*c+i*h+n*u<0&&(a=-a,c=-c,h=-h,u=-u),t[0]=s+(a-s)*r,t[1]=o+(c-o)*r,t[2]=i+(h-i)*r,t[3]=n+(u-n)*r}interpolate(t,e,r,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,o);let i=o[0],n=o[1],a=o[2],c=o[3],h=1/Math.sqrt(i*i+n*n+a*a+c*c);o[0]*=h,o[1]*=h,o[2]*=h,o[3]*=h}else Ee.slerpFlat(o,0,this.values,t*4,this.values,e*4,r)}};var Qt=class extends nt{constructor(t){super({...t,valueSize:3})}blendInto(t,e,r){t[0]+=(e[0]-t[0])*r,t[1]+=(e[1]-t[1])*r,t[2]+=(e[2]-t[2])*r}interpolate(t,e,r,s,o){if(this.interpolation==="CUBICSPLINE"){super.interpolate(t,e,r,s,o);return}let i=this.values,n=t*3,a=e*3,c=i[n],h=i[n+1],u=i[n+2];o[0]=c+(i[a]-c)*r,o[1]=h+(i[a+1]-h)*r,o[2]=u+(i[a+2]-u)*r}};var Bo=["right","left","top","bottom","front","back"],Po={extension:{type:ue.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(t){return Fe(t,".cubemap")},async load(t,e,r){let s=await(await fetch(t)).json(),o=t.substring(0,t.lastIndexOf("/")+1),i=await Promise.all(Bo.map(async c=>{let h=o+s[c];return[c,await r.load({src:h,parser:"texture"})]})),n=Object.fromEntries(i),a=zt.basename(t,".cubemap");return ye.from({faces:n,label:a})},async unload(t,e,r){let s=t.source.faces,o=Bo.map(i=>s[i]._sourceOrigin);t.destroy(!0),await r.unload(o)}};var Zt={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function Jt(t,e){if(e!==3)return t;let r=t.constructor,s=t.length/3,o=new r(s*4),i=t instanceof Float32Array?1:t instanceof Uint8Array?255:65535;for(let n=0;n<s;n++){let a=n*3,c=n*4;o[c]=t[a],o[c+1]=t[a+1],o[c+2]=t[a+2],o[c+3]=i}return o}var Rr={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"};var Ba="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}async function a(t){let r=t.data;if(r.type===`init`){e=n(r.jsUrl,r.wasmUrl);return}if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}self.onmessage=a})();",Pa;function ko(){return Pa??=URL.createObjectURL(new Blob([Ba],{type:"text/javascript;charset=utf-8"}))}var we,ka=0,er={},at={};function Ro(t){for(let e in at)at[e](new Error(`Draco worker: ${t}`)),delete er[e],delete at[e];we?.terminate(),we=void 0}function Ra(){return we||(we=new Worker(ko()),we.onmessage=t=>{let{id:e,success:r,indices:s,attributes:o,error:i}=t.data;r&&s&&o?er[e]?.({indices:s,attributes:o}):at[e]?.(new Error(i??"Draco decode failed")),delete er[e],delete at[e]},we.onerror=t=>Ro(t.message||"uncaught error"),we.onmessageerror=()=>Ro("message deserialization failed"),we.postMessage({type:"init",jsUrl:Rr.jsUrl,wasmUrl:Rr.wasmUrl})),we}function Mo(t,e){let r=Ra(),s=ka++;return new Promise((o,i)=>{er[s]=o,at[s]=i,r.postMessage({type:"decode",id:s,bufferViewBytes:t,attributeIds:e},[t])})}async function Fo(t,e,r,s){let o=t.bufferViews[s.bufferView],i=e[o.buffer],n=o.byteOffset??0,a=i.slice(n,n+o.byteLength),c={},h=Object.keys(s.attributes);for(let d=0;d<h.length;d++){let m=h[d],f=r.attributes[m];if(f===void 0)continue;let p=t.accessors[f];c[m]={dracoId:s.attributes[m],componentType:p.componentType}}let u=await Mo(a,c),l={indices:u.indices};for(let d=0;d<h.length;d++){let m=h[d];if(!u.attributes[m])continue;let f=Zt[m];if(f){let p=u.attributes[m];l[f]=f==="colors"||f==="colors1"?Jt(p,t.accessors[r.attributes[m]].type==="VEC3"?3:4):p}else ve(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return l}var Mr;function Ma(){return Mr||(Mr=(async()=>{let{MeshoptDecoder:t}=await import("./meshopt_decoder-F5X5YQKX.js");await t.ready;let e=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return t.useWorkers(e),t})()),Mr}async function Eo(t,e){let r=t.bufferViews;if(!r)return;let s=await Ma();await Promise.all(r.map(async o=>{let i=o.extensions?.EXT_meshopt_compression??o.extensions?.KHR_meshopt_compression;if(!i)return;let n=e[i.buffer],a=new Uint8Array(n,i.byteOffset??0,i.byteLength),c=await s.decodeGltfBufferAsync(i.count,i.byteStride,a,i.mode,i.filter??"NONE"),h=e.length;e.push(c.buffer),o.buffer=h,o.byteOffset=0,o.byteLength=i.count*i.byteStride,delete o.extensions?.EXT_meshopt_compression,delete o.extensions?.KHR_meshopt_compression}))}async function tr(t,e){if(!(t.extensionsUsed?.includes("EXT_meshopt_compression")||t.extensionsUsed?.includes("KHR_meshopt_compression")))return;await Eo(t,e);let r=t.bufferViews;if(!r){e.length=0;return}let s=new Map,o=[];for(let i=0;i<r.length;i++){let n=r[i].buffer;s.has(n)||(s.set(n,o.length),o.push(e[n]))}for(let i=0;i<r.length;i++)r[i].buffer=s.get(r[i].buffer);e.length=0;for(let i=0;i<o.length;i++)e.push(o[i])}var rr=class{textures=[];materials=[];geometries=[];texture={};material={};geometry={};animations={};scene={};destroyed=!1;_descriptor;_imageUrls=[];constructor(t){this._descriptor=t,t.scenes&&t.scenes.forEach(e=>{e.name&&(this.scene[e.name]=e)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(let t of this.geometries)if(t)for(let e of t)e.destroy(!0);for(let t of this.materials)t?.destroy();for(let t of this.textures)t&&!t.destroyed&&!xt.has(t)&&t.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};var Fa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Ea={5126:{raw:"float32",normalized:"float32"},5120:{raw:"sint8",normalized:"snorm8"},5121:{raw:"uint8",normalized:"unorm8"},5122:{raw:"sint16",normalized:"snorm16"},5123:{raw:"uint16",normalized:"unorm16"}},sr={5120:1/127,5121:1/255,5122:1/32767,5123:1/65535};function Lo(t){let e=Fa[t.type];if(!e||e===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${t.type}`);let r=Ea[t.componentType];if(!r)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${t.componentType}`);let s=t.componentType===5126,o=e===3?s?"x3":"x4":`x${e}`;return`${t.normalized?r.normalized:r.raw}${o}`}var Fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},La={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function Te(t,e,r,s=!1){let o=t.accessors[r];if(o.sparse)return Aa(t,e,r);let i=t.bufferViews[o.bufferView],n=e[i.buffer],a=o.componentType,c=Fr[a],h=Ao[o.type],u=(i.byteOffset??0)+(o.byteOffset??0),l=La[a],d=h*l,m=i.byteStride??d,f=o.count;if(m===d){let y=new c(n,u,f*h);return s?y.slice():y}let p=new c(n),x=u/l,_=m/l,v=new c(f*h),b=0;for(let y=0;y<f;y++){let T=x+y*_;for(let w=0;w<h;w++)v[b++]=p[T+w]}return v}function Aa(t,e,r){let s=t.accessors[r],o=s.sparse,i=s.componentType,n=Fr[i],a=Ao[s.type],c=s.count*a,h=new n(c);if(s.bufferView!==void 0){let p=t.bufferViews[s.bufferView],x=(p.byteOffset??0)+(s.byteOffset??0);h.set(new n(e[p.buffer],x,c))}let u=t.bufferViews[o.indices.bufferView],l=Fr[o.indices.componentType],d=new l(e[u.buffer],(u.byteOffset??0)+(o.indices.byteOffset??0),o.count),m=t.bufferViews[o.values.bufferView],f=new n(e[m.buffer],(m.byteOffset??0)+(o.values.byteOffset??0),o.count*a);if(a===3)for(let p=0;p<o.count;p++){let x=d[p]*3,_=p*3;h[x]=f[_],h[x+1]=f[_+1],h[x+2]=f[_+2]}else for(let p=0;p<o.count;p++){let x=d[p]*a,_=p*a;for(let v=0;v<a;v++)h[x+v]=f[_+v]}return h}var Oa={translation:Qt,rotation:Io,scale:Qt},Va={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Vo(t,e,r){t.animations&&t.animations.forEach((s,o)=>{let i=[];s.channels.forEach(a=>{let c=s.samplers[a.sampler],h=a.target,u=Na(h,c,t,e);u&&i.push(u)});let n=s.name||`anim_${o}`;r.animations[n]=new lo({label:n,tracks:i})})}function Oo(t,e,r){let s=Te(t,e,r);if(s instanceof Float32Array)return s;let o=t.accessors[r],i=s,n=new Float32Array(i.length);if(o.normalized===!0){let a=sr[o.componentType]??1;if(o.componentType===5120||o.componentType===5122)for(let c=0;c<i.length;c++){let h=i[c]*a;n[c]=h<-1?-1:h}else for(let c=0;c<i.length;c++)n[c]=i[c]*a}else n.set(i);return n}function Na(t,e,r,s){let o=Oo(r,s,e.input),i=Oo(r,s,e.output),n=`${t.node.toString()}.${Va[t.path]??t.path}`,a=e.interpolation??"LINEAR";if(t.path==="weights"){let c=o.length>0?i.length/o.length:1,h=a==="CUBICSPLINE"?c/3:c;return new nt({label:n,times:o,values:i,interpolation:a,valueSize:h})}return new(Oa[t.path]??Qt)({label:n,times:o,values:i,interpolation:a})}function No(t,e){if(!t.cameras){e.cameras=[];return}e.cameras=t.cameras.map(r=>{if(r.type==="perspective"){let o=r.perspective;return{fov:o.yfov*Mt,near:o.znear,far:o.zfar,mode:0}}let s=r.orthographic;return{orthographicSize:s.xmag,near:s.znear,far:s.zfar,mode:1}})}var bt={name:"alphaMask",bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}};var Ye={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}};var Er={name:"flatMaterial",textures:["baseColor"],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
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
`}}};var zo=class extends $e{colorSpace="display";lit=!1;constructor(t={}){super(t),this._descriptor=new qt({});let e=[Er,Ye,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;let e=[Er,Ye];for(let r=0;r<this.extraBits.length;r++)e.push(this.extraBits[r]);return this._alphaMode==="mask"&&e.push(bt),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};var Uo={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(input.vUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(vUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function Ce(t){let e=Object.entries(t),r=e.filter(([,o])=>o.kind==="colour");class s{_material;_data;_colours=Object.create(null);_tints=Object.create(null);constructor(i){this._material=i,this._data=i.data;for(let[n,a]of r){let c=this._data[a.field].subarray(0,3);this._colours[n]=c,this._tints[n]=de.shared.setValue([Ae(c[0]),Ae(c[1]),Ae(c[2])]).toNumber()}}}for(let[o,i]of e){let n;switch(i.kind){case"lane":{let{field:a,lane:c}=i;n={get(){return this._data[a][c]},set(h){let u=this._data[a];u[c]!==Math.fround(h)&&(u[c]=h,this._material.update())}};break}case"scalar":{let{field:a}=i;n={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":n={get(){return this._tints[o]},set(a){let c=de.shared.setValue(a);this._tints[o]=c.toNumber(),Oe(this._colours[o],0,c),this._material.update()}};break;case"texture":{let{slot:a}=i;n={get(){return this._material.textures[a]}},i.readonly||(n.set=function(c){this._material.textures[a]=c});break}}n.enumerable=!0,n.configurable=!1,Object.defineProperty(s.prototype,o,n)}return s}function Ve(t){let e={};for(let r of Object.keys(Object.getPrototypeOf(t)))e[r]=t[r];return e}var Go=Ce({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}});var Ho="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",qo="normalize(gl_FrontFacing ? vNormal : -vNormal)";function Ko(t){let e=t?`
  let ccTangentNormal = sampleClearcoatNormal(input.vUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Ho}, input.vPosition, input.vUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Ho};
`,r=t?`
  vec3 ccTangentNormal = sampleClearcoatNormal(vUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${qo}, vPosition, vUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${qo};
`;return{name:t?"clearcoat:normalMap":"clearcoat",requires:t?[be,Us]:[be],textures:t?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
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
`}}}}var Wo=Ko(!1),$o=Ko(!0);var Lr={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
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
`}}};var jo={name:"iridescence",requires:[be],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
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
`}}};var za=`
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
`;function Yo(t){let e=`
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
`;return{name:t.name,requires:t.requires,structs:t.structs,bindings:t.bindings,textures:t.textures,gpu:{header:t.header?.gpu,fragment:{lighting:e}},gl:{header:`${za}
${t.header?.gl??""}`,fragment:{lighting:r}}}}var Ar=Yo({name:"pbrLighting",requires:[be],preLighting:{gpu:`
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
`}});var or={name:"pbrMaterial",textures:["baseColor","metallicRoughness","occlusion","normal"],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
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
`}}};var Xo={name:"sheen",requires:[be],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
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
`}}};var Qo={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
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
`}}};var Zo={name:"screenSpaceFuncs",gpu:{header:`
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
`}};var Jo={name:"transmission",requires:[Zo],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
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
`}}};var Ua=Ce({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),Ga=Ce({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),Ha=Ce({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),qa=Ce({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),Ka=Ce({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),Wa=Ce({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),fe=class extends $e{emissive;specular;iridescence;transmission;clearcoat;sheen;anisotropy;_featureBits=[];constructor(t={}){let{emissive:e,specular:r,iridescence:s,transmission:o,clearcoat:i,sheen:n,anisotropy:a}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1}),o&&(this._passBit=this._passBit&~A.MATERIAL_PASS_MASK|A.TRANSMISSION);let c={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??Vs,...t.textures};e&&(c.emissive=e.texture,this._featureBits.push(Uo)),r&&(c.specular=r.colorTexture??r.texture,this._featureBits.push(Qo)),s&&(c.iridescence=s.texture??s.thicknessTexture,this._featureBits.push(jo)),o&&(c.transmission=o.texture,c.thickness=o.thicknessTexture,this._featureBits.push(Jo)),i&&(c.clearcoat=i.texture,c.clearcoatRoughness=i.roughnessTexture,i.normalTexture?(c.clearcoatNormal=i.normalTexture,this._featureBits.push($o)):this._featureBits.push(Wo)),n&&(c.sheen=n.texture??n.roughnessTexture,this._featureBits.push(Xo)),a&&(a.texture?(c.anisotropy=a.texture,this._featureBits.push(Hs)):this._featureBits.push(Gs)),this._deriveLayoutFromBits([or,Ye,...this._featureBits,...this.extraBits],c);let h=this.data;h.pbrParams[0]=t.metallic??0,h.pbrParams[1]=t.roughness??1,h.pbrParams[2]=t.occlusionStrength??1,h.pbrParams[3]=t.ior??1.5,h.normalScale=t.normalScale??1,h.transmissionVolume[2]=1e10;let u=h.attenuationColorIrid;if(Oe(u,0,de.shared.setValue(16777215)),u[3]=1.3,e){let l=this.emissive=new Go(this);l.color=e.color??16777215,l.strength=e.strength??1}if(r){let l=this.specular=new Ua(this);l.color=r.color??16777215,l.factor=r.factor??1}if(s){let l=this.iridescence=new Ga(this);l.factor=s.factor??1,l.ior=s.ior??1.3,l.thicknessMaximum=s.thicknessMaximum??400,l.thicknessMinimum=s.thicknessMinimum??0}if(o){let l=this.transmission=new Ha(this);l.factor=o.factor??1,l.thickness=o.thickness??0,l.attenuationDistance=o.attenuationDistance??1e10,l.attenuationColor=o.attenuationColor??16777215}if(i){let l=this.clearcoat=new qa(this);l.factor=i.factor??1,l.roughness=i.roughness??0,l.normalScale=i.normalScale??1}if(n){let l=this.sheen=new Ka(this);l.color=n.color??16777215,l.roughness=n.roughness??0}if(a){let l=this.anisotropy=new Wa(this);l.strength=a.strength??1,l.rotation=a.rotation??0}}_descriptorByEnvKey=Object.create(null);getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);let e=t._envBit,r=e.name,s=this._descriptorByEnvKey[r];if(s)return s;let o=[or,e],i=[or,e];return t.environment!==null&&(o.push(Lr),i.push(Lr)),o.push(Ar),i.push(Ar),o.push(Ye),i.push(Ye),o.push(...this._featureBits),i.push(...this._featureBits),o.push(...this.extraBits),i.push(...this.extraBits),this._alphaMode==="mask"&&(o.push(bt),i.push(bt)),s=new qt({}),s.update({bitsGpu:o,bitsGl:i}),this._descriptorByEnvKey[r]=s,s}_toOptions(){let{emissive:t,specular:e,iridescence:r,transmission:s,clearcoat:o,sheen:i,anisotropy:n,textures:a}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:a.normal,metallicRoughnessTexture:a.metallicRoughness,occlusionTexture:a.occlusion,emissive:t&&Ve(t),specular:e&&Ve(e),iridescence:r&&Ve(r),transmission:s&&Ve(s),clearcoat:o&&Ve(o),sheen:i&&Ve(i),anisotropy:n&&Ve(n)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;let e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0}};function $a(t){let e=t.pbrMetallicRoughness,r=t.extensions,s=[e?.baseColorTexture,e?.metallicRoughnessTexture,t.normalTexture,t.occlusionTexture,t.emissiveTexture,r?.KHR_materials_transmission?.transmissionTexture,r?.KHR_materials_volume?.thicknessTexture,r?.KHR_materials_clearcoat?.clearcoatTexture,r?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,r?.KHR_materials_clearcoat?.clearcoatNormalTexture,r?.KHR_materials_sheen?.sheenColorTexture,r?.KHR_materials_sheen?.sheenRoughnessTexture,r?.KHR_materials_specular?.specularTexture,r?.KHR_materials_specular?.specularColorTexture,r?.KHR_materials_iridescence?.iridescenceTexture,r?.KHR_materials_iridescence?.iridescenceThicknessTexture,r?.KHR_materials_anisotropy?.anisotropyTexture];for(let o of s){let i=o?.extensions?.KHR_texture_transform;if(i)return i}}var ir=new Set;function te(t,e,r){if(!e)return;let s=e.texCoord??0;if(s!==0){let i=`binding:${t}:${s}`;ir.has(i)||(ir.add(i),H(`[@pixi/3d] ${t} on material "${r}" uses texCoord=${s}; multi-UV-set support is not yet implemented and the texture will sample from UV0 (may apply to other materials in this asset).`))}let o=e.extensions?.KHR_texture_transform?.texCoord;if(o!==void 0&&o!==s){let i=`transform:${t}:${o}`;ir.has(i)||(ir.add(i),H(`[@pixi/3d] KHR_texture_transform on ${t} (material "${r}") overrides texCoord (binding=${s}, transform=${o}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`))}}function ja(t){let e=t.name??"<unnamed>",r=t.pbrMetallicRoughness;te("baseColorTexture",r?.baseColorTexture,e),te("metallicRoughnessTexture",r?.metallicRoughnessTexture,e),te("normalTexture",t.normalTexture,e),te("occlusionTexture",t.occlusionTexture,e),te("emissiveTexture",t.emissiveTexture,e),te("transmissionTexture",t.extensions?.KHR_materials_transmission?.transmissionTexture,e),te("thicknessTexture",t.extensions?.KHR_materials_volume?.thicknessTexture,e),te("clearcoatTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatTexture,e),te("clearcoatRoughnessTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatRoughnessTexture,e),te("clearcoatNormalTexture",t.extensions?.KHR_materials_clearcoat?.clearcoatNormalTexture,e),te("sheenColorTexture",t.extensions?.KHR_materials_sheen?.sheenColorTexture,e),te("sheenRoughnessTexture",t.extensions?.KHR_materials_sheen?.sheenRoughnessTexture,e),te("specularTexture",t.extensions?.KHR_materials_specular?.specularTexture,e),te("specularColorTexture",t.extensions?.KHR_materials_specular?.specularColorTexture,e),te("anisotropyTexture",t.extensions?.KHR_materials_anisotropy?.anisotropyTexture,e)}function Ya(t){let e=t.name??"<unnamed>";te("baseColorTexture",t.pbrMetallicRoughness?.baseColorTexture,e)}function ei(t){let[e,r]=t.offset??[0,0],[s,o]=t.scale??[1,1],i=t.rotation??0,n=Math.cos(i),a=Math.sin(i);return new Lt(s*n,s*a,-o*a,o*n,e,r)}function ti(t){return t.alphaMode==="BLEND"?"blend":t.alphaMode==="MASK"?"mask":"opaque"}function Ne(t){return[Ae(t[0]),Ae(t[1]),Ae(t[2])]}function Xa(t,e){Ya(t);let r={alphaMode:ti(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,vertexColors:!0},s=t.pbrMetallicRoughness;s?.baseColorFactor!==void 0&&(r.baseColor=Ne(s.baseColorFactor),r.alpha=s.baseColorFactor[3]),s?.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[s.baseColorTexture.index]);let o=s?.baseColorTexture?.extensions?.KHR_texture_transform;return o&&(r.uvTransform=ei(o)),new zo(r)}function Qa(t,e){ja(t);let r={alphaMode:ti(t),alphaCutoff:t.alphaCutoff,doubleSided:t.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(t.normalTexture!==void 0&&(r.normalTexture=e.textures[t.normalTexture.index],t.normalTexture.scale!==void 0&&(r.normalScale=t.normalTexture.scale)),t.emissiveFactor||t.emissiveTexture){let l={color:Ne(t.emissiveFactor??[0,0,0]),strength:t.extensions?.KHR_materials_emissive_strength?.emissiveStrength??1};t.emissiveTexture&&(l.texture=e.textures[t.emissiveTexture.index]),r.emissive=l}if(t.occlusionTexture&&(r.occlusionTexture=e.textures[t.occlusionTexture.index],t.occlusionTexture.strength!==void 0&&(r.occlusionStrength=t.occlusionTexture.strength)),t.pbrMetallicRoughness){let l=t.pbrMetallicRoughness;l.baseColorFactor!==void 0&&(r.baseColor=Ne(l.baseColorFactor),r.alpha=l.baseColorFactor[3]),l.metallicFactor!==void 0&&(r.metallic=l.metallicFactor),l.roughnessFactor!==void 0&&(r.roughness=l.roughnessFactor),l.baseColorTexture!==void 0&&(r.baseColorTexture=e.textures[l.baseColorTexture.index]),l.metallicRoughnessTexture!==void 0&&(r.metallicRoughnessTexture=e.textures[l.metallicRoughnessTexture.index])}let s=$a(t);s&&(r.uvTransform=ei(s));let o=t.extensions?.KHR_materials_transmission;if(o){let l={factor:o.transmissionFactor??0};o.transmissionTexture&&(l.texture=e.textures[o.transmissionTexture.index]);let d=t.extensions?.KHR_materials_volume;d&&(l.thickness=d.thicknessFactor??0,l.attenuationDistance=d.attenuationDistance??1/0,l.attenuationColor=Ne(d.attenuationColor??[1,1,1]),d.thicknessTexture&&(l.thicknessTexture=e.textures[d.thicknessTexture.index])),r.transmission=l,((l.factor??0)>0||l.texture!==void 0)&&r.alphaMode!=="opaque"&&(H(`[@pixi/3d] Material "${t.name??"<unnamed>"}" combines KHR_materials_transmission with alphaMode="${t.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),r.alphaMode="opaque")}let i=t.extensions?.KHR_materials_ior;i&&(r.ior=i.ior??1.5);let n=t.extensions?.KHR_materials_iridescence;if(n){let l={factor:n.iridescenceFactor??0,ior:n.iridescenceIor??1.3,thicknessMinimum:n.iridescenceThicknessMinimum??100,thicknessMaximum:n.iridescenceThicknessMaximum??400},d=n.iridescenceTexture?.index,m=n.iridescenceThicknessTexture?.index;d!==void 0&&(l.texture=e.textures[d]),m!==void 0&&(l.thicknessTexture=e.textures[m]),r.iridescence=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_iridescence on material "${t.name??"<unnamed>"}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}let a=t.extensions?.KHR_materials_clearcoat;if(a){let l={factor:a.clearcoatFactor??0,roughness:a.clearcoatRoughnessFactor??0};a.clearcoatTexture&&(l.texture=e.textures[a.clearcoatTexture.index]),a.clearcoatRoughnessTexture&&(l.roughnessTexture=e.textures[a.clearcoatRoughnessTexture.index]),a.clearcoatNormalTexture&&(l.normalTexture=e.textures[a.clearcoatNormalTexture.index],a.clearcoatNormalTexture.scale!==void 0&&(l.normalScale=a.clearcoatNormalTexture.scale)),r.clearcoat=l}let c=t.extensions?.KHR_materials_sheen;if(c){let l={color:Ne(c.sheenColorFactor??[0,0,0]),roughness:c.sheenRoughnessFactor??0},d=c.sheenColorTexture?.index,m=c.sheenRoughnessTexture?.index;d!==void 0&&(l.texture=e.textures[d]),m!==void 0&&(l.roughnessTexture=e.textures[m]),r.sheen=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_sheen on material "${t.name??"<unnamed>"}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}let h=t.extensions?.KHR_materials_specular;if(h){let l={factor:h.specularFactor??1,color:Ne(h.specularColorFactor??[1,1,1])},d=h.specularColorTexture?.index,m=h.specularTexture?.index;d!==void 0&&(l.colorTexture=e.textures[d]),m!==void 0&&(l.texture=e.textures[m]),r.specular=l,d!==void 0&&m!==void 0&&d!==m&&H(`[@pixi/3d] KHR_materials_specular on material "${t.name??"<unnamed>"}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}let u=t.extensions?.KHR_materials_anisotropy;if(u){let l={strength:u.anisotropyStrength??0,rotation:u.anisotropyRotation??0},d=u.anisotropyTexture?.index;d!==void 0&&(l.texture=e.textures[d]),r.anisotropy=l}return new fe(r)}function Za(t,e){return t.extensions?.KHR_materials_unlit?Xa(t,e):Qa(t,e)}function ri(t,e){let r=t.materials??[];r.forEach((s,o)=>{let i=Za(s,e);i.label=s.name,e.materials[o]=i,s.name&&(e.material[s.name]=i)}),t.meshes?.some(s=>s.primitives.some(o=>o.material===void 0))&&(e.materials[r.length]=new fe({metallic:1,roughness:1}))}var Ja={directional:0,point:1,spot:2};function si(t,e){t.extensions?.KHR_lights_punctual?.lights&&(e.lights=t.extensions.KHR_lights_punctual.lights.map(r=>{let s=r.spot?.outerConeAngle??Math.PI/4,o=r.spot?.innerConeAngle??0;return{name:r.name,color:Ne(r.color??[1,1,1]),intensity:r.intensity,type:Ja[r.type],range:r.range??0,coneAngle:s*Mt,penumbra:s>0?Math.max(0,Math.min(1,1-o/s)):0}}))}var nr=5126,ec={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function tc(t,e,r){let s={},o=r.extensions?.KHR_draco_mesh_compression;if(o)Object.assign(s,await Fo(t,e,r,o));else{if(r.indices!==void 0){let a=Te(t,e,r.indices);s.indices=a instanceof Uint8Array?new Uint16Array(a):a}for(let a in r.attributes){let c=Zt[a];if(c){let h=r.attributes[a],u=Te(t,e,h),l=t.accessors?.[h];if((c==="colors"||c==="colors1")&&l){s[c]=Jt(u,l.type==="VEC3"?3:4);continue}s[c]=u}else ve(`pixijs-3d-custom-attribute-${a}`,`[@pixi/3d] custom attribute ${a} skipped`)}if(r.targets){let a=rc(t,e,r.targets);a&&(s.morphTargets=a)}}let i=r.attributes.TEXCOORD_0;i!==void 0&&t.accessors&&(s.uvs=oi(s.uvs,t.accessors[i]));let n=r.attributes.POSITION;if(n!==void 0&&t.accessors){let a=t.accessors[n];s.positions=oi(s.positions,a);let{min:c,max:h}=a;if(c&&h){let u=a.normalized?sr[a.componentType]:1;s.bounds3D=new oe(new V(c[0]*u,c[1]*u,c[2]*u),new V(h[0]*u,h[1]*u,h[2]*u))}else if(a.componentType!==nr)throw new Error(`[@pixi/3d] POSITION accessor ${n} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return s.topology=ec[r.mode??4],new $(s)}function oi(t,e){return e.componentType===nr||!ArrayBuffer.isView(t)?t:{buffer:new gt({data:e.type==="VEC3"?Fs(t):t,usage:me.VERTEX|me.COPY_DST}),format:Lo(e)}}function rc(t,e,r){let s=[],o=0;for(let i=0;i<r.length;i++){let n=r[i].POSITION;if(n===void 0){H(`[@pixi/3d] morph target ${i} has no POSITION deltas; rendering base pose.`);return}let a=t.accessors?.[n];if(a&&a.componentType!==nr){H(`[@pixi/3d] morph target ${i} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}let c={positions:Te(t,e,n,!0)},h=r[i].NORMAL;if(h!==void 0){let u=t.accessors?.[h];u&&u.componentType!==nr?H(`[@pixi/3d] morph target ${i} has non-float NORMAL deltas; morphing positions only.`):(c.normals=Te(t,e,h,!0),o++)}s.push(c)}if(o>0&&o<s.length){H("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(let i of s)i.normals=void 0}return s.length>0?s:void 0}async function ii(t,e,r){t.meshes&&await Promise.all(t.meshes.map(async(s,o)=>{let i=await Promise.all(s.primitives.map(a=>tc(t,e,a))),n=i[0]?.morphTargetCount??0;for(let a=1;a<i.length;a++)i[a].morphTargetCount!==n&&H(`[@pixi/3d] mesh ${o} primitive ${a} has ${i[a].morphTargetCount} morph targets, expected ${n} (all primitives of a mesh must match).`);r.geometries[o]=i,s.name&&i.length>0&&(r.geometry[s.name]=i[0])}))}function ni(t,e){t.nodes&&(e.nodes=t.nodes.map((r,s)=>{let o=r.children??[],i={label:r.name||`node_${s}`,children:o};if(r.matrix&&r.matrix.length===16?(i.position=new Float32Array(3),i.rotation=new Float32Array(4),i.scale=new Float32Array(3),sc(r.matrix,i.position,i.rotation,i.scale)):(r.translation&&(i.position=new Float32Array(r.translation)),r.scale&&(i.scale=new Float32Array(r.scale)),r.rotation&&(i.rotation=new Float32Array(r.rotation))),r.camera!==void 0&&(i.camera=r.camera),r.mesh!==void 0){i.geometry=r.mesh;let n=t.meshes?.[r.mesh];if(n){let a=t.materials?.length??0;i.materials=n.primitives.map(h=>h.material??a);let c=r.weights??n.weights;c&&(i.weights=c)}}return r.extensions&&(r.extensions.KHR_lights_punctual&&(i.light=r.extensions.KHR_lights_punctual.light),r.extensions.KHR_node_visibility?.visible===!1&&(i.visible=!1)),r.skin!==void 0&&(i.skin=r.skin),i}))}function sc(t,e,r,s){let o=t,i=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),n=Math.sqrt(o[4]*o[4]+o[5]*o[5]+o[6]*o[6]),a=Math.sqrt(o[8]*o[8]+o[9]*o[9]+o[10]*o[10]);o[0]*(o[5]*o[10]-o[9]*o[6])-o[4]*(o[1]*o[10]-o[9]*o[2])+o[8]*(o[1]*o[6]-o[5]*o[2])<0&&(i=-i),e[0]=o[12],e[1]=o[13],e[2]=o[14];let c=1/i,h=1/n,u=1/a,l=o[0]*c,d=o[1]*c,m=o[2]*c,f=o[4]*h,p=o[5]*h,x=o[6]*h,_=o[8]*u,v=o[9]*u,b=o[10]*u,y=l+p+b;if(y>0){let T=.5/Math.sqrt(y+1);r[3]=.25/T,r[0]=(x-v)*T,r[1]=(_-m)*T,r[2]=(d-f)*T}else if(l>p&&l>b){let T=2*Math.sqrt(1+l-p-b);r[3]=(x-v)/T,r[0]=.25*T,r[1]=(f+d)/T,r[2]=(_+m)/T}else if(p>b){let T=2*Math.sqrt(1+p-l-b);r[3]=(_-m)/T,r[0]=(f+d)/T,r[1]=.25*T,r[2]=(v+x)/T}else{let T=2*Math.sqrt(1+b-l-p);r[3]=(d-f)/T,r[0]=(_+m)/T,r[1]=(v+x)/T,r[2]=.25*T}s[0]=i,s[1]=n,s[2]=a}function ai(t,e){t.scenes&&(e.scenes=t.scenes.map(r=>({children:r.nodes,name:r.name})),t.scene!==void 0&&t.scene<e.scenes.length&&(e.defaultScene=t.scene))}var ze=new q,oc=new q,ic=new q,wt=new V,Tt=new Ee,Or=new V,nc=new V(1,1,1),ac=1e-6;function li(t,e,r){if(!t.skins){r.skins=[];return}let s=lc(t.nodes),o=new Map,i=[],n=[],a=t.skins.map(u=>({skinRaw:u,parentNode:hc(u.joints,s),nodes:[]})),c=u=>{if(u.nodes=dc(u.skinRaw.joints,u.parentNode,s),!!r.nodes)for(let l of u.nodes){if(hi(t.nodes,l,o))continue;let d=r.nodes[l];d&&(d.isJoint=!0)}};a.forEach(c);let h=!0;for(;h;){h=!1;for(let u of a){let l=uc(u.parentNode,s,t.nodes,r.nodes);l!==u.parentNode&&(u.parentNode=l,c(u),h=!0)}}for(let{skinRaw:u,parentNode:l,nodes:d}of a){let m=Te(t,e,u.inverseBindMatrices),f=u.joints,p=new Map;d.forEach((w,M)=>p.set(w,M));let x=d.length,_=new Int16Array(x),v=new Int32Array(x);for(let w=0;w<x;w++){let M=d[w],B=s[M];v[w]=M;let g=p.get(B);_[w]=g!==void 0?g:-1}let b=new Int16Array(f.length);for(let w=0;w<f.length;w++)b[w]=p.get(f[w]);let y=d.map(w=>t.nodes?.[w]?.name||`node_${w}`),T=i.findIndex(w=>ci(w.skeletonNodes,v)&&ci(w.inverseBindMatrices,m));if(T!==-1){n.push(T);continue}n.push(i.length),i.push({name:u.name,inverseBindMatrices:m,skeletonParent:_,skeletonNodes:v,skeletonJoints:b,skeletonLabels:y,parentNode:l,bindShapeMatrix:cc(f[0],l,s,r.nodes,m)})}if(r.skins=i,r.nodes)for(let u of r.nodes)u.skin!==void 0&&(u.skin=n[u.skin])}function cc(t,e,r,s,o){if(t===void 0||!s)return;ze.identity();for(let c=t;c!==-1&&c!==e;c=r[c]){let h=s[c];h&&(h.position?wt.fromArray(h.position):wt.set(0,0,0),h.rotation?Tt.fromArray(h.rotation):Tt.set(0,0,0,1),ze.premultiply(oc.compose(wt,Tt,h.scale?Or.fromArray(h.scale):nc)))}ze.multiply(ic.fromArray(o));let i=ze.elements,n=!0;for(let c=0;c<16&&n;c++)n=Math.abs(i[c]-(c%5===0?1:0))<ac;if(n)return;let a=ze.determinant();if(!(a===0||!Number.isFinite(a)))return ze.decompose(wt,Tt,Or),ze.compose(wt,Tt,Or),new Float32Array(ze.elements)}function ci(t,e){if(t===e)return!0;if(t.length!==e.length)return!1;for(let r=0;r<t.length;r++)if(t[r]!==e[r])return!1;return!0}function lc(t){let e=new Int32Array(t?.length||0).fill(-1);return t?.forEach((r,s)=>{r.children?.forEach(o=>{e[o]=s})}),e}function hi(t,e,r){let s=r.get(e);if(s!==void 0)return s;r.set(e,!1);let o=t?.[e],i=o?.mesh!==void 0;if(!i&&o?.children){for(let n of o.children)if(hi(t,n,r)){i=!0;break}}return r.set(e,i),i}function hc(t,e){let r=new Set(t),s;for(let o of t){let i=e[o];if(r.has(i))continue;let n=[];for(let a=i;a!==-1;a=e[a])n.push(a);if(s=s?s.filter(a=>n.includes(a)):n,!s.length)return-1}return s?.[0]??-1}function uc(t,e,r,s){let o=t;for(let i=t;i!==-1;i=e[i]){let n=r?.[i];(n?.mesh!==void 0&&n.skin!==void 0||s?.[i]?.isJoint)&&(o=e[i])}return o}function dc(t,e,r){let s=new Set;for(let n of t){let a=n;for(;a!==-1&&a!==e&&!s.has(a);)s.add(a),a=r[a]}let o=new Map,i=n=>{if(o.has(n))return o.get(n);let a=0,c=n;for(;c!==-1;)a++,c=r[c];return o.set(n,a),a};return Array.from(s).sort((n,a)=>i(n)-i(a))}var mc={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function di(t,e,r){t.textures&&t.textures.forEach((s,o)=>{let i=e[s.source],n={...mc,...t.samplers?.[s.sampler]},a=i.source.style;a.addressModeU=ui(n.wrapS),a.addressModeV=ui(n.wrapT),a.magFilter=fc(n.magFilter),a.minFilter=pc(n.minFilter),i.source.autoGenerateMipmaps=!(i.source instanceof Ht)&&gc(n.minFilter),r.textures[o]=i,s.name&&(r.texture[s.name]=i)})}function ui(t){switch(t){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function fc(t){return t===9728?"nearest":"linear"}function pc(t){return t===9728||t===9984||t===9986?"nearest":"linear"}function gc(t){return t!==9728&&t!==9729}async function ar(t,e=[],r=[]){let s={};ni(t,s),ai(t,s),si(t,s),No(t,s);let o=new rr(s);return Vo(t,e,o),li(t,e,s),di(t,r,o),await ii(t,e,o),ri(t,o),o}function mi(t){let e=new DataView(t),r=e.getUint32(0,!0),s=e.getUint32(4,!0),o=e.getUint32(8,!0);if(r!==1179937895)throw new Error(`Invalid GLB magic: ${r.toString(16)}`);if(s<2)throw new Error(`Unsupported GLB version: ${s}`);let i,n=[],a=12;for(;a<o;){let c=e.getUint32(a,!0),h=e.getUint32(a+4,!0);if(a+=8,h===1313821514){let u=new TextDecoder().decode(new Uint8Array(t,a,c));i=JSON.parse(u)}else if(h===5130562){let u=t.slice(a,a+c);n.push(u)}a+=c}if(!i)throw new Error("GLB file contains no JSON chunk");return{json:i,buffers:n}}var fi;At.register({clear:()=>{fi=void 0}});async function cr(t,e,r,s){let o=t.images??[],i=[],n=[],a=Array.from(await xc(t,s),async([h,u])=>{let l=o[h];if(l.uri){let d=l.uri.startsWith("data:")?l.uri:e+l.uri;i.push(d),n[h]=await s.load({src:d,parser:u})}else if(l.bufferView!==void 0){let d=await yc(l.bufferView,l.mimeType,t,await r);i.push(d);try{n[h]=await s.load({src:d,parser:u})}finally{URL.revokeObjectURL(d)}}}),c=(await Promise.allSettled([...a,r])).find(h=>h.status==="rejected");if(c)throw await s.unload(i),c.reason;return{textures:n,urls:i}}var _c=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function xc(t,e){let r=new Map,s=t.textures??[],o={KHR_texture_basisu:e.parsers.some(i=>i.id==="ktx2"),EXT_texture_avif:s.some(i=>i.extensions?.EXT_texture_avif)&&await(fi??=ws.test()),EXT_texture_webp:!0};return s.forEach((i,n)=>{let a=i.extensions??{},c=_c.find(({name:h})=>o[h]&&a[h]);if(c)i.source=a[c.name].source,r.set(i.source,c.parser);else if(i.source!==void 0)r.set(i.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${n} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${n} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${n} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),r}async function yc(t,e,r,s){let o=r.bufferViews[t],i=s[o.buffer],n=new Blob([new Uint8Array(i,o.byteOffset||0,o.byteLength)],{type:e||"image/png"});return URL.createObjectURL(n)}var pi={extension:{type:ue.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(t){return Gt(t,"model/gltf-binary")||Fe(t,".glb")},async load(t,e,r){let s=await(await fetch(t)).arrayBuffer(),o=t.substring(0,t.lastIndexOf("/")+1),{json:i,buffers:n}=mi(s);vc(i.buffers??[],n),await tr(i,n);let a=await cr(i,o,n,r),c=await ar(i,n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};function vc(t,e){for(let r=e.length;r<t.length;r++)t[r].extensions?.EXT_meshopt_compression?.fallback===!0||t[r].extensions?.KHR_meshopt_compression?.fallback===!0||H(`[@pixi/3d] GLB buffer ${r} ("${t[r].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),e.push(new ArrayBuffer(0))}var gi={extension:{type:ue.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(t){return Gt(t,"model/gltf+json")||Fe(t,".gltf")},async load(t,e,r){let s=await(await fetch(t)).json(),o=t.substring(0,t.lastIndexOf("/")+1),i=(s.buffers||[]).map(async h=>{if(h.uri){if(h.uri.startsWith("data:"))return await(await fetch(h.uri)).arrayBuffer();let u=o+h.uri;return await(await fetch(u)).arrayBuffer()}if(h.extensions?.EXT_meshopt_compression?.fallback===!0||h.extensions?.KHR_meshopt_compression?.fallback===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),n=Promise.all(i).then(async h=>(await tr(s,h),h)),a=await cr(s,o,n,r),c=await ar(s,await n,a.textures);return c._imageUrls.push(...a.urls),c},async unload(t,e,r){for(let s of t.materials)s.destroy();await r.unload(t._imageUrls),t.destroy()}};var xi=new Float32Array(1),bc=new Uint32Array(xi.buffer);function Vr(t,e){if(!(t>0))return 0;xi[0]=Math.min(t,js);let r=bc[0],s=(r>>>23&255)-112;if(s<=0)return 0;let o=23-e;return(s<<e|r>>>o&(1<<e)-1)+(r>>>o-1&1)}function wc(t,e,r,s){switch(t){case 0:s[0]=1,s[1]=-r,s[2]=-e;break;case 1:s[0]=-1,s[1]=-r,s[2]=e;break;case 2:s[0]=e,s[1]=1,s[2]=r;break;case 3:s[0]=e,s[1]=-1,s[2]=-r;break;case 4:s[0]=e,s[1]=-r,s[2]=1;break;default:s[0]=-e,s[1]=-r,s[2]=-1}}function Tc(t,e){let r=e>>1;for(let s=0;s<r;s++)for(let o=0;o<r;o++){let i=(s*2*e+o*2)*3,n=i+e*3,a=(s*r+o)*3;for(let c=0;c<3;c++)t[a+c]=.25*(t[i+c]+t[i+3+c]+t[n+c]+t[n+3+c])}}function _i(t,e){let r=new Uint32Array(e);for(let s=0;s<e;s++)r[s]=(Vr(t[s*3],6)|Vr(t[s*3+1],6)<<11|Vr(t[s*3+2],5)<<22)>>>0;return r}function yi(t,e,r){let{width:s,height:o,data:i}=t,n=new Float64Array(3),a=new Float32Array(e*e*3),c=[];for(let p=0;p<6;p++){for(let _=0;_<e;_++){let v=(_+.5)/e*2-1;for(let b=0;b<e;b++){let y=(b+.5)/e*2-1;wc(p,y,v,n);let T=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]),w=(Math.atan2(n[2],n[0])/(2*Math.PI)+.5)*s-.5,M=(.5-Math.asin(n[1]/T)/Math.PI)*o-.5,B=Math.floor(w),g=Math.max(0,Math.floor(M)),C=w-B,S=Math.min(1,Math.max(0,M-g)),k=(B%s+s)%s,P=(k+1)%s,D=Math.min(g,o-1)*s,R=Math.min(g+1,o-1)*s,L=(_*e+b)*3;for(let E=0;E<3;E++){let N=i[(D+k)*3+E]*(1-C)+i[(D+P)*3+E]*C,Z=i[(R+k)*3+E]*(1-C)+i[(R+P)*3+E]*C;a[L+E]=N*(1-S)+Z*S}}}let x=[_i(a,e*e)];for(let _=e;_>1;_>>=1)Tc(a,_),x.push(_i(a,(_>>1)**2));c.push(new Ht({resource:x,format:"rg11b10ufloat",width:e,height:e,label:r}))}let[h,u,l,d,m,f]=c;return ye.from({faces:{right:h,left:u,top:l,bottom:d,front:m,back:f},label:r,mipLevelCount:h.mipLevelCount})}var Cc=new TextDecoder("latin1");function vi(t){let e=new Uint8Array(t),r=0,s=()=>{let l=r;for(;r<e.length&&e[r]!==10;)r++;let d=Cc.decode(e.subarray(l,r));return r++,d};for(let l=s();l!=="";l=s())if(l.startsWith("FORMAT=")&&l!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${l.slice(7)}"; only 32-bit_rle_rgbe is read.`);let o=/^-Y (\d+) \+X (\d+)$/.exec(s().trim());if(!o)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');let i=Number(o[1]),n=Number(o[2]),a=new Float32Array(n*i*3),c=new Uint8Array(n*4),h=n>=8&&n<32768,u=new Float64Array(256);for(let l=1;l<256;l++)u[l]=2**(l-136);for(let l=0;l<i;l++){if(h&&e[r]===2&&e[r+1]===2&&(e[r+2]<<8|e[r+3])===n){r+=4;for(let m=0;m<4;m++){let f=0;for(;f<n;){if(r>=e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let p=e[r++];if(p>128){p-=128;let x=e[r++];for(let _=0;_<p;_++)c[f++*4+m]=x}else for(let x=0;x<p;x++)c[f++*4+m]=e[r++]}}}else{if(r+n*4>e.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(e.subarray(r,r+n*4)),r+=n*4}let d=l*n*3;for(let m=0;m<n;m++){let f=u[c[m*4+3]];a[d]=(c[m*4]+.5)*f,a[d+1]=(c[m*4+1]+.5)*f,a[d+2]=(c[m*4+2]+.5)*f,d+=3}}return{width:n,height:i,data:a}}function Dc(t){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(t/4))))}var bi={extension:{type:ue.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(t){return Fe(t,".hdr")},async load(t,e){let r=await fetch(t);if(!r.ok)throw new Error(`loadHdr: fetching ${t} failed with status ${r.status}.`);let s=vi(await r.arrayBuffer()),o=e?.data?.faceSize??Dc(s.width);return yi(s,o,zt.basename(t,".hdr"))},unload(t){let e=Object.values(t.source.faces);t.destroy(!0);for(let r of e)r.destroy()}};var wi=class{stride=0;offset=0;fields;_store;_baseIndex=0;_size=0;constructor(t,e,r){let{layout:s}=t;this._store=t,this._baseIndex=e,this._size=r,this.stride=s.stride,this.offset=e*s.stride,this.fields=s.offsets}get data(){return this._store.data}get u32Data(){return this._store.u32Data}update(t=0,e=this._size-t){let r=this._size;if(!(t>=0&&e>=0&&t+e<=r))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${r} slots).`);if(e===0)return;let s=this._baseIndex+t;this._store.markDirtyRange(s,s+e-1)}destroy(){this._store=null}};var Ti=class{stride=24;offset=0;_batch;_baseIndex=0;constructor(t,e){this._batch=t,this._baseIndex=e,this.offset=e*24}get data(){return this._batch.storeBuffer.data}update(t=0,e=this._batch.items.length-t){let r=this._batch,s=r.items;if(!(t>=0&&e>=0&&t+e<=s.length))throw new RangeError(`update: slots ${t} to ${t+e-1} are outside the batch (${s.length} slots).`);if(e===0)return;let o=this._baseIndex+t;if(r.storeBuffer.markDirtyRange(o,o+e-1),r.storeBuffer.writesSpheres)for(let i=t,n=t+e;i<n;i++)r._writeSlotSphere(i)}destroy(){this._batch=null}};var Ci=class{geometry=null;shader=null;globalBindGroup=null;batchBindGroup=void 0;state=null;topology=null;batchKey=0;textureSetId=0;merged=!1;dead=!1;leftOut=!1;captures=[]};var Di=class{resource;generation=0;tailOwners=0;geometries;constructor(t,e,r){this.resource=t,this.generation=e,this.geometries=r?[r]:null}};var lr=0;function Si(t){let e=t._resourceId,r=t.style?t.style._resourceId:-1,s=t._capturedResourceId!==void 0&&(t._capturedResourceId!==e||t._capturedStyleId!==r);return t._capturedResourceId=e,t._capturedStyleId=r,s}var Sc={geometry:null,shader:null,state:null,topology:"triangle-list",size:0,instanceCount:0,start:0,baseVertex:0,firstInstance:0},Ii=0,Bi=class{commands=[];count=0;bodyCount=0;dirtyId=0;onCaptureLost;_captures=new Map;_destroyed=!1;captureTick=++Ii;_onCaptureResourceLost=t=>{let e=this._captures.get(t)?.geometries;if(e)for(let r of e)ot.prototype.unload.call(r);else Si(t),lr++;this.onCaptureLost?.()};next(){let t=this.count,e=this.commands[t]??=new Ci;return e.dead=!1,e.leftOut=!1,this.count=t+1,e}captureGeometry(t){let e=t;if(e._captureTick===this.captureTick)return;e._captureTick=this.captureTick;let r=t.buffers;for(let s=0;s<r.length;s++)this._capture(r[s],t)}captureMaterialTextures(t){if(t._captureTick===this.captureTick)return;t._captureTick=this.captureTick;let e=t._textures;for(let r=0;r<e.length;r++)xt.has(e[r])||this._capture(e[r].source,null);this.refreshMaterialBindings(t)}captureTail(t,e,r){let s=t.captures,o=e.buffers;for(let n=0;n<o.length;n++){let a=this._capture(o[n],e,!0);a&&s.push(a)}if(!r)return;let i=r._textures;for(let n=0;n<i.length;n++){if(xt.has(i[n]))continue;let a=this._capture(i[n].source,null,!0);a&&s.push(a)}this.refreshMaterialBindings(r)}releaseTail(t){let e=t.captures,r=t.geometry,s=!1;for(let i=this.bodyCount;i<this.count&&!s;i++){let n=this.commands[i];s=n!==t&&n.geometry===r&&n.captures.length>0}let o=s||r._captureTick===this.captureTick;for(let i=0;i<e.length;i++){let n=e[i];if(--n.tailOwners>0||n.generation===this.captureTick){if(!o&&n.geometries){let a=n.geometries.indexOf(r);a>=0&&n.geometries.splice(a,1)}continue}this._unwatch(n),this._captures.delete(n.resource)}e.length=0}refreshMaterialBindings(t){t._lastTextureDirtyId!==lr&&(t._lastTextureDirtyId=lr,t._refreshTextureBindings())}_capture(t,e,r=!1){if(t instanceof Wt)return;let s=r?-1:this.captureTick,o=this._captures.get(t);return o===void 0?(o=new Di(t,s,e),this._captures.set(t,o),t.on("change",this._onCaptureResourceLost),e===null&&this._watchTexture(t)):(!r&&o.generation!==s&&(o.generation=s,o.geometries&&(o.geometries.length=0)),e&&o.geometries&&!o.geometries.includes(e)&&o.geometries.push(e)),r&&o.tailOwners++,o}_watchTexture(t){t.on("styleChange",this._onCaptureResourceLost),Si(t)&&lr++}_unwatch(t){let e=t.resource;e.off("change",this._onCaptureResourceLost),t.geometries===null&&e.off("styleChange",this._onCaptureResourceLost)}_dropCaptures(){for(let t of this._captures.values())this._unwatch(t);this._captures.clear()}clear(){for(let t=this.bodyCount;t<this.count;t++){let e=this.commands[t].captures;for(let r=0;r<e.length;r++)e[r].tailOwners=0;e.length=0}this.captureTick=++Ii,this.count=0,this.bodyCount=0,this.dirtyId++}endBuild(){this.bodyCount=this.count;let t=this.captureTick;for(let e of this._captures.values())e.generation!==t&&(this._unwatch(e),this._captures.delete(e.resource))}touch(t){for(let e of this._captures.keys())e._gcLastUsed=t}releaseCaptures(){this.clear(),this._dropCaptures()}replayDirect(t,e,r){let s=e.drawCalls,{bindGroup:o}=r,i=Sc;for(let n=0;n<this.count;n++){let a=n*5,c=s[a+1];if(c===0||s[a]===0)continue;let h=this.commands[n];h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=o,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),i.geometry=h.geometry,i.shader=h.shader,i.state=h.state,i.topology=h.topology,i.size=s[a],i.instanceCount=c,i.start=s[a+2],i.baseVertex=s[a+3],i.firstInstance=s[a+4],t.draw(i)}i.geometry=null,i.shader=null,i.state=null}replay(t,e,r,s,o=0,i=this.count){let n=e.getGPUBuffer(r.drawCallsBuffer),{bindGroup:a}=s;for(let c=o;c<i;c++){let h=this.commands[c];if(h.dead){h.leftOut=!0;continue}h.shader.groups[0]=h.globalBindGroup,h.shader.groups[1]=a,h.batchBindGroup&&(h.shader.groups[2]=h.batchBindGroup),t.drawIndirect({geometry:h.geometry,shader:h.shader,state:h.state,topology:h.topology,indirectBuffer:n,indirectOffset:c*20})}}destroy(){this._destroyed||(this._destroyed=!0,this._dropCaptures(),this.onCaptureLost=void 0,this.count=0,this.commands=null)}};var Ic=/^[A-Za-z][A-Za-z0-9_]*$/,Pi=["vec4<f32>","vec4<u32>","vec4<i32>"];function ki(t){let e=Object.keys(t);if(e.length===0)throw new Error("instanceData: no fields declared. Declare at least one, or leave the option out.");let r={};for(let a of e){let c=t[a];if(!Ic.test(a)||a.includes("__"))throw new Error(`instanceData: "${a}" is not a usable field name. Use letters, digits and single underscores, starting with a letter.`);if(!Pi.includes(c.type))throw new Error(`instanceData: field "${a}" is "${c.type}". Use ${Pi.join(", ")}.`);if(c.value?.length!==4)throw new Error(`instanceData: field "${a}" needs a value of four numbers.`);r[a]=c.type}let s=zs(r),o=new Uint32Array(s.size/4),i=new Float32Array(o.buffer),n={};for(let a of s.elements){let c=a.offset/4,{type:h,value:u}=t[a.name],l=h==="vec4<f32>"?i:o;n[a.name]=c;for(let d=0;d<4;d++)l[c+d]=u[d]}return{struct:r,offsets:n,stride:o.length,defaults:o,key:e.map(a=>`${a}:${t[a].type}`).join(",")}}var Bc=()=>{},Ri=class extends Ys{layout;constructor(t,e,r){let s=ki(t),o=e+r;super({stride:s.stride,initialSize:o,indexKey:"_instanceStoreIndex",copier:Bc}),this.layout=s,this.allocateBlock({_instanceStoreIndex:-1},o);let{defaults:i,stride:n}=s,a=this.u32Data;for(let c=e;c<o;c++)a.set(i,c*n)}};var Mi=class{items;count=0;dirty=!0;orderDirtyId=0;indices;renderableIndices;_sortKeys;_localIndices;_uidToLocal=new Map;_sortedCount=-1;_sortedKeys;_mergeIndices;_mergeKeys;_changes=new Uint8Array(0);_hasChanges=!1;_pending=[];_pendingCount=0;_orderForced=!1;_insertionSkip=0;_insertionBackoff=0;constructor(t,e=32){this.items=t,this.renderableIndices=new Uint32Array(e),this._sortKeys=new Float64Array(e),this._localIndices=new Uint32Array(e),this.indices=new Uint32Array(e),this._sortedKeys=new Float64Array(e),this._mergeIndices=new Uint32Array(e),this._mergeKeys=new Float64Array(e)}get orderForced(){return this._orderForced}indexOf(t){let e=this._uidToLocal.get(t);return e===void 0?-1:this.renderableIndices[e]}add(t,e,r){let s=this.count++;s>=this.renderableIndices.length&&this._grow(Math.max(this.renderableIndices.length*2,256)),this.renderableIndices[s]=e,this._sortKeys[s]=r,this._uidToLocal.set(t,s),this.dirty=!0,this._sortedCount>=0&&this._markPending(t,e)}remove(t){let e=this._uidToLocal.get(t);if(e===void 0)return;let r=this.renderableIndices[e],s=--this.count;if(e!==s){let o=this.renderableIndices[s],i=this._sortKeys[s],n=this._getUidAtLocal(s);this.renderableIndices[e]=o,this._sortKeys[e]=i,this._uidToLocal.set(n,e)}this._uidToLocal.delete(t),this.dirty=!0,this._sortedCount>=0&&(this._setChange(r,1),this._changes[r]&=-3)}updateKey(t,e){let r=this._uidToLocal.get(t);if(r!==void 0&&this._sortKeys[r]!==e&&(this._sortKeys[r]=e,this.dirty=!0,this._sortedCount>=0)){let s=this.renderableIndices[r];this._setChange(s,1),this._markPending(t,s)}}sort(){let t=this.count;if(t===0){this._resetOrder(0);return}this.dirty&&((this._sortedCount<0||this._orderForced||this._pendingCount>t>>1||!this._patchOrder())&&this._sortFull(),this.orderDirtyId++,this._orderForced=!1,this.dirty=!1)}sortForced(t){let e=this.count;if(e===0){this._resetOrder(0),this.orderDirtyId++;return}let r=!1;if(this._orderForced&&this._sortedCount===e&&!this._hasChanges&&(this._insertionSkip>0?this._insertionSkip--:r=this._insertionSort(t)),!r){let s=this.items,o=this._sortKeys,i=this.renderableIndices;for(let n=0;n<e;n++)o[n]=t(s[i[n]]);this._sortFull()}this._orderForced=!0,this.dirty=!1}clear(){this.orderDirtyId++,this.count=0,this._uidToLocal.clear(),this.dirty=!0,this._resetOrder(-1),this._orderForced=!1,this._insertionSkip=0,this._insertionBackoff=0}_sortFull(){let t=this.count,e=this._sortKeys,r=this._localIndices,s=this.renderableIndices,o=this.indices,i=this._sortedKeys;for(let n=0;n<t;n++)r[n]=n;r.subarray(0,t).sort((n,a)=>e[n]-e[a]);for(let n=0;n<t;n++){let a=r[n];o[n]=s[a],i[n]=e[a]}this.orderDirtyId++,this._resetOrder(t)}_insertionSort(t){let e=this.count,r=this.items,s=this.indices,o=this._sortedKeys;for(let a=0;a<e;a++)o[a]=t(r[s[a]]);let i=e*32,n=0;for(let a=1;a<e;a++){let c=o[a];if(o[a-1]<=c)continue;let h=s[a],u=a-1;do o[u+1]=o[u],s[u+1]=s[u],u--;while(u>=0&&o[u]>c);if(o[u+1]=c,s[u+1]=h,n+=a-1-u,n>i)return this._insertionBackoff=Math.min(64,Math.max(1,this._insertionBackoff*2)),this._insertionSkip=this._insertionBackoff,!1}return this._insertionBackoff=0,n>0&&this.orderDirtyId++,!0}_patchOrder(){let t=this.count,e=this._sortKeys,r=this.renderableIndices;this._changes.length<this.items.length&&this._growChanges(this.items.length);let s=this._changes,o=this._localIndices,i=0;for(let f=0;f<this._pendingCount;f++){let p=this._uidToLocal.get(this._pending[f]);if(p===void 0)continue;let x=r[p];(s[x]&2)!==0&&(s[x]&=-3,o[i++]=p)}i>1&&o.subarray(0,i).sort((f,p)=>e[f]-e[p]);let n=this.indices,a=this._sortedKeys,c=this._sortedCount,h=this._mergeIndices,u=this._mergeKeys,l=0,d=0,m=0;for(;;){for(;l<c&&(s[n[l]]&1)!==0;)l++;if(l<c&&(d===i||a[l]<=e[o[d]]))h[m]=n[l],u[m++]=a[l++];else if(d<i){let f=o[d++];h[m]=r[f],u[m++]=e[f]}else break}return m!==t?!1:(this.indices=h,this._mergeIndices=n,this._sortedKeys=u,this._mergeKeys=a,this._resetOrder(t),!0)}_markPending(t,e){this._setChange(e,2)&&(this._pending[this._pendingCount++]=t,this._pendingCount>this.renderableIndices.length&&this._resetOrder(-1))}_setChange(t,e){t>=this._changes.length&&this._growChanges(t+1);let r=this._changes,s=r[t];return(s&e)!==0?!1:(r[t]=s|e,this._hasChanges=!0,!0)}_growChanges(t){let e=new Uint8Array(Math.max(t,this._changes.length*2,256));e.set(this._changes),this._changes=e}_resetOrder(t){this._hasChanges&&(this._changes.fill(0),this._hasChanges=!1,this._pendingCount=0),this._sortedCount=t}_getUidAtLocal(t){let e=this.renderableIndices[t];return this.items[e].uid}_grow(t){let e=this.renderableIndices,r=this._sortKeys;this.renderableIndices=new Uint32Array(t),this._sortKeys=new Float64Array(t),this._localIndices=new Uint32Array(t),this.indices=new Uint32Array(t),this._sortedKeys=new Float64Array(t),this._mergeIndices=new Uint32Array(t),this._mergeKeys=new Float64Array(t),this.renderableIndices.set(e),this._sortKeys.set(r),this._resetOrder(-1)}};var Nr=new Uint32Array(0),zr=new Uint32Array(0),hr=-1,Fi=-2,Ur=64,Pc=60;function Ei(t,e){let r=Math.imul(t>>>0,2654435761)^Math.imul(t/4294967296>>>0,2246822507)^Math.imul(e,3266489909);return r^r>>>15}var Li=class{view;drawDirtyId=0;lastDrawDirtyId=-1;lastOrderDirtyId=-1;rangesDirtyId=0;bit=0;commandList=new Bi;drawData=new Zs;gpuData;glData;_rowCommand=new Int32Array(0);_memberCounts=new Uint32Array(0);_left=new Uint8Array(0);_deadCount=0;_recordCount=0;_joining=new Uint32Array(64);_joiningCount=0;_firstEdited=1/0;_readDirtyId=-1;_alwaysRebuilt=!1;_kinds=new Int32Array(0);_kindsUsed=-1;_edited=!1;_quietFrames=0;_lastQuietTick=-1;_destroyed=!1;constructor(t){this.view=new Mi(t.items,t.initialCapacity),this.bit=t.bit,this.glData={indexTexture:null,indexStaging:null,lastVisibilityDirtyId:-1},this.gpuData={instanceBuffer:new Js(t.label),bundleDirtyId:0},this.commandList.onCaptureLost=()=>{this.drawDirtyId++}}get records(){return this.glData.indexStaging??this.gpuData.instanceBuffer.data}isDrawStale(){return this.drawDirtyId!==this.lastDrawDirtyId||this._edited}nextBuild(t,e=!1){if(this._alwaysRebuilt=e,!e&&!this.isDrawStale()){let r=this.commandList;if(r.count===r.bodyCount||t===this._lastQuietTick||(this._lastQuietTick=t,++this._quietFrames<Pc))return!1;this.drawDirtyId++}return this._quietFrames=0,this._edited=!1,this.view.sort(),!0}isOrderStale(){return this.view.orderDirtyId!==this.lastOrderDirtyId}claimDrawBuilt(){this.lastDrawDirtyId=this.drawDirtyId,this.lastOrderDirtyId=this.view.orderDirtyId}claimDrawEmpty(){this.lastDrawDirtyId=this.drawDirtyId}add(t,e){let r=this._editable();this.view.add(t.uid,e,t._sortKey),r&&this._queueJoin(e),this._edited=!0}remove(t){this._editable()&&this._dropFromCommand(t._storeIndex),this.view.remove(t.uid),this._edited=!0}move(t){this._editable()&&this._dropFromCommand(t._storeIndex)&&this._queueJoin(this.view.indexOf(t.uid)),this._edited=!0}applyEdits(){this._edited&&(this._edited=!1,!(this.lastDrawDirtyId<0)&&(!this._editable()||!this._repack())&&(this._joiningCount=0,this.drawDirtyId++))}_editable(){let t=this.commandList;return this.drawDirtyId!==this.lastDrawDirtyId||t.count===0||this._alwaysRebuilt||this.view.orderForced?!1:(this._readDirtyId!==t.dirtyId&&this._readBuild(),!0)}_readBuild(){let t=this.commandList,e=t.count,r=this.drawData.drawCalls,s=this.records,o=this.view.count,i=e+Ur;this._memberCounts.length<i&&(this._memberCounts=new Uint32Array(i*2),this._left=new Uint8Array(i*2));let n=this._memberCounts;this._left.fill(0);let a=this._rowCommand.fill(hr);for(let c=0;c<e;c++){let h=r[c*5+4],u=c+1<e?r[(c+1)*5+4]:o;n[c]=u-h;for(let l=h;l<u;l++){let d=s[l];d>=a.length&&(a=this._growRows(d+1)),a[d]=c}}this._recordCount=o,this._deadCount=0,this._joiningCount=0,this._firstEdited=1/0,this._kindsUsed=-1,this._readDirtyId=t.dirtyId}_growRows(t){let e=Math.min(this._rowCommand.length*2,this.view.items.length+1),r=new Int32Array(Math.max(t,e,256)).fill(hr);return r.set(this._rowCommand),this._rowCommand=r}_queueJoin(t){if(this._joiningCount===this._joining.length){if(this._joiningCount>=this.view.items.length){this._joiningCount=0,this.drawDirtyId++;return}let e=new Uint32Array(this._joining.length*2);e.set(this._joining),this._joining=e}this._joining[this._joiningCount++]=t}_dropFromCommand(t){let e=this._rowCommand;if(t<0||t>=e.length)return!1;let r=e[t];if(r<0)return!1;if(e[t]=hr,this._left[r]=1,r<this._firstEdited&&(this._firstEdited=r),--this._memberCounts[r]>0)return!0;let s=this.commandList;return r>=s.bodyCount?s.releaseTail(s.commands[r]):++this._deadCount*2>s.bodyCount&&this.drawDirtyId++,!0}_repack(){let t=this.view,e=t.items,r=this.bit,s=this._joining,o=this._rowCommand,i=this._firstEdited,n=0;for(let g=0;g<this._joiningCount;g++){let C=e[s[g]];if(!C||(C._lastRenderPass&r)===0)continue;let S=C._storeIndex;if(S>=o.length&&(o=this._growRows(S+1)),o[S]!==hr)continue;let k=C._passCache[r];if(!k)return!1;let P=this._find(C,k);if(P<0&&(P=this._record(C,k),P<0))return!1;this._memberCounts[P]++===0&&P<this.commandList.bodyCount&&this._deadCount--,o[S]=Fi-P,s[n++]=S,P<i&&(i=P)}this._joiningCount=0,this._firstEdited=1/0;let a=this.commandList,c=a.bodyCount,h=this._memberCounts,u=a.count;for(;a.count>c&&h[a.count-1]===0;)a.count--;let l=a.count;if(i===1/0)return!0;i>l&&(i=l);let d=t.count;Nr.length<d&&(Nr=new Uint32Array(Math.ceil(d*1.5))),zr.length<l&&(zr=new Uint32Array(l*2));let m=Nr,f=zr,p=this.records,x=this._recordCount,_=a.commands,v=this.drawData.drawCalls,b=this._left,y=v[i*5+4],T=y,w=!1;for(let g=i;g<l;g++){let C=_[g],S=h[g],k=v[g*5+4],P=g+1<u?v[(g+1)*5+4]:x;if(v[g*5+4]=T,v[g*5+1]=S,b[g]===0)for(let D=k;D<P;D++)m[T++]=p[D];else{b[g]=0;for(let D=k;D<P;D++){let R=p[D];o[R]>=0&&(m[T++]=R)}}f[g]=T,T=v[g*5+4]+S,C.leftOut&&S>0&&g<c&&(w=!0,C.leftOut=!1),C.dead=S===0}if(T!==d)return!1;for(let g=0;g<n;g++){let C=s[g],S=Fi-o[C];o[C]=S,m[f[S]++]=C}let M=m.subarray(y,d),B=this.glData;if(B.indexStaging){let g=B.indexTexture;g.ensureCapacity(d),p.length<g.data.length&&(B.indexStaging=new Uint32Array(g.data.length),B.indexStaging.set(p.subarray(0,y))),B.indexStaging.set(M,y),B.lastVisibilityDirtyId=-1}else{if(d>y){let g=this.gpuData.instanceBuffer,C=g.ensureSize(d);C!==p&&C.set(p.subarray(0,y)),C.set(M,y),g.upload(d,C!==p?0:y)}w&&this.gpuData.bundleDirtyId++}return this._recordCount=d,this.rangesDirtyId++,!0}_find(t,e){this._kindsUsed<0&&this._indexKinds();let r=this._kinds,s=r.length-1,o=this.commandList.commands[0].batchBindGroup?t.material._textureSetId:0;for(let i=Ei(e.batchKey,o)&s;;i=i+1&s){let n=r[i];if(n===0)return-1;if(this._fits(n-1,t,e))return n-1}}_indexKinds(){let t=this.commandList.count,e=256;for(;e<(t+Ur)*2;)e*=2;this._kinds.length===e?this._kinds.fill(0):this._kinds=new Int32Array(e),this._kindsUsed=0;for(let r=0;r<t;r++)this._indexKind(r)}_indexKind(t){let e=this._kinds,r=e.length-1,s=this.commandList.commands[t],o=Ei(s.batchKey,s.textureSetId)&r;for(;e[o]!==0;)o=o+1&r;e[o]=t+1,++this._kindsUsed*2>e.length&&(this._kindsUsed=-1)}_fits(t,e,r){let s=this.commandList,o=s.commands[t];if(r.batchKey!==o.batchKey||t>=s.bodyCount&&this._memberCounts[t]===0)return!1;let i=e.geometry._geometryAtlasAllocation;if(o.geometry!==(i?i.atlas.geometry:e.geometry))return!1;if(i){let a=this.drawData.drawCalls;if(a[t*5]!==i.indexCount||a[t*5+2]!==i.firstIndex)return!1}let n=o.batchBindGroup;return n?o.merged?o.textureSetId===e.material._textureSetId:n===e.material._getBindGroup():!0}_record(t,e){let r=this.commandList,s=r.commands,o=r.bodyCount;for(;o<r.count&&this._memberCounts[o]>0;)o++;if(o===r.count){if(o-r.bodyCount===Ur)return-1;r.next(),this._memberCounts[o]=0,this.drawData.ensureCapacity(o+1)[o*5+4]=this._recordCount}let i=this.glData.indexStaging!==null,n=s[0].batchBindGroup!==void 0,a=t.material,c=t.geometry._geometryAtlasAllocation,h=c?c.atlas.geometry:t.geometry,u=s[o];r.captureTail(u,h,n?a:null),u.geometry=h,u.shader=e.shader,u.globalBindGroup=s[0].globalBindGroup,u.batchBindGroup=n?i?a._getMergedBindGroup():a._getBindGroup():void 0,u.state=Is(e.batchKey,e.state),u.topology=e.topology,u.batchKey=e.batchKey,u.textureSetId=n?a._textureSetId:0,u.merged=n&&i,u.dead=!1,u.leftOut=!1;let l=this.drawData.drawCalls;return l[o*5]=c?c.indexCount:h.indexCount||h.indexBuffer.data.length,l[o*5+2]=c?c.firstIndex:0,l[o*5+3]=c&&!i?c.baseVertex:0,this._kindsUsed>=0&&this._indexKind(o),this._quietFrames=0,o}unload(){this._destroyed||(this.commandList.releaseCaptures(),this.drawDirtyId++,this.gpuData.bundleDirtyId++,this.gpuData.instanceBuffer.unload(),this.glData.indexTexture?.unload())}destroy(){this._destroyed||(this._destroyed=!0,this.gpuData.instanceBuffer.destroy(),this.glData.indexTexture?.destroy(),this.glData.indexTexture=null,this.glData.indexStaging=null,this.view=null,this.commandList.destroy(),this.drawData.destroy())}};var kc=new Float32Array(4),Ai=class{uid=0;_sortKey=0;_storeIndex=0;_batchDirty=!0;_lastRenderPass=0;_lastDescriptorDirtyId=-1;skeleton=void 0;_passCache={};geometry;material;receiveShadow=!0;billboardMode="none";_worldVisible=1;_batch;_boundingSphere=null;constructor(t,e,r){this.uid=t,this._storeIndex=e,this._batch=r}get boundingSphere(){let t=this._boundingSphere||=new Q,e=this._batch.storeBuffer,r=e.boundingSpheres,s=this._storeIndex*4;if(!e.writesSpheres||r===null){let o=this.geometry;if(o===void 0)return t.makeEmpty();r=kc,s=0,Xs(r,0,e.data,this._storeIndex*24,o,0)}return t.center.set(r[s],r[s+1],r[s+2]),t.radius=r[s+3],t}destroy(){this._batch=null}};var Rc=0,Oi=new q,Mc={worldTransform:Oi,_worldVisible:1},ur=class{uid=++Rc;items;storeBuffer;drawLists=Object.create(null);instanceStoreBuffer=null;_batchWorldMatrixIndex=0;renderData;isUserBatch;_dirtyIndices=null;_dirtyCount=0;_editsPending=!1;destroyed=!1;_visibilityDirtyId=0;_cull="off";_lastStoreBufferVersion=0;_baseIndex=0;_matrices=null;_instanceData=null;constructor(t){this.renderData=t.renderData??Mc,this.storeBuffer=new Qs;let e={_storeIndex:-1};if(this._batchWorldMatrixIndex=this.storeBuffer.allocateBlock(e,1),t.items!==void 0)this.items=t.items,this._baseIndex=0,this.isUserBatch=!1;else{let r=t.size,s={_storeIndex:-1};this._baseIndex=this.storeBuffer.allocateBlock(s,r);let o=[],i=new Uint32Array(r);for(let n=0;n<r;n++)o.push(new Ai(n,this._baseIndex+n,this)),i[n]=n;this.storeBuffer.writeVisibilityRange(this._baseIndex,r,1),this.items=o,this._dirtyIndices=i,this._dirtyCount=r,this.isUserBatch=!0,t.instanceData&&(this.instanceStoreBuffer=new Ri(t.instanceData,this._baseIndex,r))}this.writeBatchWorldMatrix(Oi)}writeBatchWorldMatrix(t){let e=this._batchWorldMatrixIndex,r=this.storeBuffer.fl64Data,s=t.elements64,o=e*12;r[o]=s[0],r[o+1]=s[1],r[o+2]=s[2],r[o+3]=s[3],r[o+4]=s[4],r[o+5]=s[5],r[o+6]=s[6],r[o+7]=s[7],this.storeBuffer.markDirty(e)}setMatrixAt(t,e){let r=this._baseIndex+t,s=this.storeBuffer.fl64Data,o=e.elements64,i=r*12;s[i]=o[0],s[i+1]=o[1],s[i+2]=o[2],s[i+3]=o[3],s[i+4]=o[4],s[i+5]=o[5],s[i+6]=o[6],s[i+7]=o[7],this.storeBuffer.markDirty(r),this._writeSlotSphere(t)}_writeSlotSphere(t){let e=this.storeBuffer;if(!e.writesSpheres)return;let r=this.items[t].geometry;if(r===void 0)return;let s=this._baseIndex+t;e.writeBoundingSphere(s,e.data,s*24,r,0)}get matrices(){return this._matrices??=new Ti(this,this._baseIndex)}get instanceData(){if(this._instanceData)return this._instanceData;let t=this.instanceStoreBuffer;if(!t)throw new Error("instanceData: this batch has no instance data. Declare the fields in the instanceData option.");return this._instanceData=new wi(t,this._baseIndex,this.items.length)}setInstanceDataAt(t,e,r,s,o,i){let n=this.instanceStoreBuffer,a=n?.layout.offsets[e];if(!n||a===void 0){let d=n?`It declares: ${Object.keys(n.layout.offsets).join(", ")}.`:"It declares none.";throw new Error(`setInstanceDataAt: this batch has no instanceData field "${e}". ${d}`)}let{layout:c}=n,h=this._baseIndex+t,u=h*c.stride+a,l=c.struct[e]==="vec4<f32>"?n.data:n.u32Data;l[u]=r,l[u+1]=s,l[u+2]=o,l[u+3]=i,n.markDirty(h)}setGeometryAt(t,e){let r=this.items[t];r.geometry=e,this._writeSlotSphere(t),r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t)}setMaterialAt(t,e){let r=this.items[t];if(r.material=e,r._lastDescriptorDirtyId=-1,r._batchDirty||(r._batchDirty=!0,this._dirtyIndices[this._dirtyCount++]=t),e._materialIndex!==-1){let s=this._baseIndex+t;this.storeBuffer.u32Data[s*24+17]=e._materialIndex,this.storeBuffer.markDirty(s)}}invalidate(t){let e=this.items[t];e._batchDirty||(e._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}setVisibleAt(t,e){let r=this.items[t],s=e?1:0;r._worldVisible!==s&&(r._worldVisible=s,this.storeBuffer.writeVisibility(this._baseIndex+t,s),this._visibilityDirtyId++)}getVisibleAt(t){return this.items[t]._worldVisible===1}setPassesAt(t,e){let r=this.items[t],s=r._lastRenderPass,o=e&~s,i=s&~e,n=i;for(;n;){let a=n&-n,c=this.drawLists[a];c.remove(r),c.view.count===0&&(c.drawDirtyId++,c.commandList.releaseCaptures()),n^=a}for(n=o;n;){let a=n&-n,c=this.drawLists[a];c||(c=this.drawLists[a]=new Li({items:this.items,label:`pass_${a}`,bit:a})),c.add(r,t),n^=a}r._lastRenderPass=e,o|i&&(this._editsPending=!0),o&&!r._batchDirty&&(r._batchDirty=!0,this._dirtyIndices&&(this._dirtyIndices[this._dirtyCount++]=t))}get cull(){return this._cull}set cull(t){t!==this._cull&&(this._cull=t,this._visibilityDirtyId++,this.storeBuffer.writesSpheres&&this.storeBuffer.enableSphereWrites(!1))}_ensureSpheres(){let t=this.storeBuffer;t.writesSpheres||(t.enableSphereWrites(!0),this._sweepSpheres())}_sweepSpheres(){if(this.destroyed)return;let t=this.storeBuffer,e=t.data,r=this.items;for(let s=0;s<r.length;s++){let o=r[s];if(o===null)continue;let i=o._storeIndex,n=o.geometry;i<0||n===void 0||t.writeBoundingSphere(i,e,i*24,n,o._morph?n._morphBoundsExpansion:0)}}applyEdits(){if(this._editsPending){this._editsPending=!1;for(let t in this.drawLists)this.drawLists[t].applyEdits()}}invalidateDrawCaches(){for(let t in this.drawLists)this.drawLists[t].drawDirtyId++}invalidateBundleCaches(){for(let t in this.drawLists)this.drawLists[t].gpuData.bundleDirtyId++}unload(){if(!this.destroyed){this.storeBuffer.unload(),this.instanceStoreBuffer?.unload();for(let t in this.drawLists)this.drawLists[t].unload()}}destroy(){if(!this.destroyed){this.destroyed=!0,this.storeBuffer.destroy(),this.instanceStoreBuffer?.destroy(),this.instanceStoreBuffer=null;for(let t in this.drawLists)this.drawLists[t].destroy();if(this.drawLists=null,this.isUserBatch)for(let t of this.items)t.destroy();this._dirtyIndices=null,this._matrices?.destroy(),this._matrices=null,this._instanceData?.destroy(),this._instanceData=null}}};var Vi=class{data;_buffer=null;_bufferResource=null;_boneCount=0;_tick=0;bufferVersion=0;_texture=null;_textureSource=null;_retiredBuffers=[];_slotWorldIds=[];_addCount=0;_changed=!1;constructor(t={}){let e=t.initialBoneCapacity??256;this.data=new Float32Array(Sr(e*12))}get buffer(){return this._buffer??=new Wt({data:this.data,usage:me.STORAGE|me.COPY_DST|me.COPY_SRC,label:"BonePit",shrinkToFit:!1})}get bufferResource(){return this._bufferResource??=new ys({buffer:this.buffer})}get texture(){return this._texture||this._initTexture()}_initTexture(){let{width:t,height:e}=Ir(this.data.length);return this._textureSource=new fs({resource:this.data,width:t,height:e,format:"rgba32float",scaleMode:"nearest",alphaMode:"no-premultiply-alpha"}),this._texture=new Y({source:this._textureSource}),this._texture}clear(){this._boneCount=0,this._addCount=0,this._tick++}add(t){if(t._bonePitTick===this._tick)return t._bonePitIndex;t._bonePitTick=this._tick;let e=this._boneCount,r=this._addCount++;return this._boneCount+=t.jointCount,t._bonePitIndex=e,!this._changed&&this._slotWorldIds[r]===t._worldId||(this._changed=!0,this._slotWorldIds[r]=t._worldId,this._ensureCapacity(this._boneCount),this.data.set(t.worldMatrix,e*12)),e}update(){if(this._slotWorldIds.length!==this._addCount&&(this._slotWorldIds.length=this._addCount),!this._changed||(this._changed=!1,this._boneCount===0))return;let t=this._boneCount*12;this._buffer?.update(t*4,0),this._textureSource&&Ns(this._textureSource,0,t)}_ensureCapacity(t){let e=t*12;if(e<=this.data.length)return;let r=this.data.length;for(;r<e;)r*=2;r=Sr(r);let s=new Float32Array(r);if(s.set(this.data),this.data=s,this._buffer&&(this._retiredBuffers.push(this._buffer),this._buffer=null,this._bufferResource=null),this.bufferVersion++,this._textureSource){let{width:o,height:i}=Ir(this.data.length);this._textureSource.resource=this.data,(this._textureSource.width!==o||this._textureSource.height!==i)&&this._textureSource.resize(o,i),this._textureSource.update()}}_freeRetired(){for(let t=0;t<this._retiredBuffers.length;t++)this._retiredBuffers[t].destroy();this._retiredBuffers.length=0}unload(){this.data&&(this._buffer?.unload(),this._textureSource?.unload(),this._freeRetired())}destroy(){this.data&&(this._bufferResource?.destroy(!1),this._buffer?.destroy(),this._freeRetired(),this._texture?.destroy(!0),this.data=null,this._slotWorldIds=null,this._buffer=null,this._bufferResource=null,this._texture=null,this._textureSource=null)}};var Ni=.01,zi=t=>t>0?t*t:0,Ui=t=>{let e=t>Ni?t:Ni,r=e*e;return r*r},Gi=(t,e,r)=>{let s=-r[8],o=-r[9],i=-r[10],n=1/Math.sqrt(s*s+o*o+i*i);t[e+8]=s*n,t[e+9]=o*n,t[e+10]=i*n},Fc=(t,e,r)=>{let s=t.worldTransform.elements;if(e[r]=s[12],e[r+1]=s[13],e[r+2]=s[14],Oe(e,r+4,t.color,t.intensity),t.type==="directional")e[r+3]=0,e[r+7]=0,Gi(e,r,s);else if(t.type==="point"){e[r+3]=1;let o=t;e[r+7]=zi(o.range),e[r+15]=Ui(o.radius)}else if(t.type==="spot"){e[r+3]=2;let o=t;e[r+7]=zi(o.range),e[r+15]=Ui(o.radius),Gi(e,r,s);let i=o.coneAngle*Ft;e[r+11]=Math.cos(i),e[r+12]=Math.cos(i*(1-o.penumbra))}e[r+13]=t._shadowDataIndex,e[r+14]=so(t)},Hi=class{data=new Float32Array(512);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Fc(t,this.data,this._count*16),this._count++}};var qi={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function Ki(t,e,r){let s,o=1/0;if(r.type===xe.WEBGPU){let n=r.gpu.device.limits;s=n.maxColorAttachments,o=n.maxColorAttachmentBytesPerSample}else{let n=r.gl;s=Math.min(n.getParameter(n.MAX_DRAW_BUFFERS),n.getParameter(n.MAX_COLOR_ATTACHMENTS))}if(e.length>s)throw new Error(`RenderGraph: pass "${t}" attaches ${e.length} colour textures, over this GPU's limit of ${s}: ${e.map((n,a)=>n.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let i=0;for(let n=0;n<e.length;n++){let a=qi[e[n].format];a&&(i=Math.ceil(i/a[1])*a[1]+a[0])}if(i>o){let n=e.map((a,c)=>{let{label:h,format:u}=a;return`${h??`attachment ${c}`} (${u}, ${qi[u]?.[0]??"?"} bytes)`});throw new Error(`RenderGraph: pass "${t}" needs ${i} bytes per pixel for its colour textures, over WebGPU's limit of ${o}: ${n.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var Wi=class{_graph;_current=null;_targetColor;_targetDepth;constructor(t){this._graph=t}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(t){return this._graph.getSceneOutput(t)}writeColor(t){return this._mustBeInSetup("writeColor").accesses.push({handle:t,mode:"write_attachment"}),t}writeDepth(t){return this._mustBeInSetup("writeDepth").accesses.push({handle:t,mode:"write_attachment"}),t}produce(t){return this._mustBeInSetup("produce").accesses.push({handle:t,mode:"produce"}),t}readDepthAttachment(t){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:t,mode:"read_attachment"}),t}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(t,e){let r=this._mustBeInSetup("sample");if(e.styleSlot!==void 0&&t._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return r.accesses.push({handle:t,mode:"sample",binding:e}),t}read(t){return this._mustBeInSetup("read").accesses.push({handle:t,mode:"read"}),t}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(t={}){return this._mustBeInSetup("createColor"),this._graph.createColor(t)}createDepth(t={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(t)}_beginPass(t,e){if(this._current=t,e?.renderTexture){let r=this._graph._cameraTarget(e);this._targetColor=r.color,this._targetDepth=r.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(t){if(!this._current)throw new Error(`PassBuilder.${t}: called outside a pass.setup()`);return this._current}};var $i=class{_targets=Object.create(null);_ownedKeys=new Set;get(t){let e=this._renderTargetKey(t);return this._targets[e]||(this._targets[e]=this._createRenderTarget(t),this._ownedKeys.add(e)),this._targets[e]}addToCache(t,e){let r=this._renderTargetKey(t);this._targets[r]=e,this._ownedKeys.delete(r)}reset(){this._releaseOwned();for(let t in this._targets)delete this._targets[t]}destroy(){this.reset()}_releaseOwned(){for(let t of this._ownedKeys)this._targets[t].destroy();this._ownedKeys.clear()}_createRenderTarget(t){let e={colorAttachments:[]};if(t.colors)for(let r=0;r<t.colors.length;r++)e.colorAttachments[r]={texture:t.colors[r].texture,storeOp:"store"};if(e.colorAttachments.length===0&&!t.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return t.depth&&(e.depthStencilAttachment={texture:t.depth.texture,depthReadOnly:t.depthReadOnly}),new xs(e)}_renderTargetKey(t){let e=[];if(t.colors)for(let r=0;r<t.colors.length;r++)e.push(t.colors[r].texture.uid);return t.depth&&e.push(`depth${t.depth.texture.uid}${t.depthReadOnly?"_ro":""}`),e.join("_")}};var dr="depth24plus-stencil8",Ec=new rt,Lc={target:null,flipY:!1,frame:null},Gr={},Hr=[{texture:Y.EMPTY.source}],qr={texture:Y.EMPTY.source},mr={target:null,viewport:new rt,colorSource:null,depthSource:null};function Kr(t,e,r){return r.x=Math.round(t.x*e),r.y=Math.round(t.y*e),r.width=Math.max(1,Math.round(t.width*e)),r.height=Math.max(1,Math.round(t.height*e)),r}var ji=class{_resources=[];_passes=[];_builder;_renderTargetCache=new $i;_defaultCacheKey={colors:[{texture:Y.EMPTY.source}],depth:{texture:Y.EMPTY.source}};_defaultCacheKeyReadOnlyDepth={colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0};_cameraTargets=new Map;_sceneDrawTarget=null;_camerasSeen=new Set;_cameraTargetColors=new Set;sceneColor;get sceneIsLinear(){let t=this._sceneColorOptions?.format;return t!==void 0&&vt(t)}sceneDepth;sceneOutputs;resolution=1;_sceneOutputsByName=new Map;_clearValueById=Object.create(null);_sceneColorOptions;defaultColor;defaultDepth;_lastColorUid=-1;_lastDepthUid=-1;_lastWidth=-1;_lastHeight=-1;_activePasses=[];_acquireAt=[];_releaseAt=[];_firstUseByResId=new Int32Array(0);_lastUseByResId=new Int32Array(0);_firstWriterByResId=new Int32Array(0);_lastWriterByResId=new Int32Array(0);_lastWrittenHandleByResId=[];_depthResolveByResId=[];_depthResolvedAtByResId=new Int32Array(0);_resolveTick=0;_limitsChecked=!1;_resolveCandidates=[];_resolveStack=[];_savedBind;_bindOptions={target:null,clear:Me.NONE,frame:void 0,flipY:!1};_destroyed=!1;globalTextureBindings;constructor(t){this.globalTextureBindings=t.globalTextureBindings,this.defaultColor=this.importColor(t.defaultColor),this.defaultDepth=this.importDepth(t.defaultDepth);let e=t.sceneColor;if(this.sceneColor=e?this.createColor(e):this.defaultColor,this.sceneDepth=t.sceneDepth?this.createDepth(t.sceneDepth):this.defaultDepth,this._sceneColorOptions=e??null,this.sceneOutputs=t.sceneOutputs??[],this.sceneOutputs.length>0){if(!e)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(let r of this.sceneOutputs){Bs(r);let s=this.createColor({width:e.width,height:e.height,antialias:e.antialias,format:r.format,scaleMode:r.format.includes("int")?"nearest":void 0,label:r.name});this._sceneOutputsByName.set(r.name,{output:r,color:s}),r.clearValue&&(this._clearValueById[s._id]=r.clearValue)}}this._builder=new Wi(this)}getSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);if(!e)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${t.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return e.color}hasSceneOutput(t){let e=this._sceneOutputsByName.get(t.name);return e!==void 0&&Ps(e.output,t)}importColor(t){return this._importResource("color",t)}importDepth(t){return this._importResource("depth",t)}createColor(t={}){let e=t.format??this._sceneColorOptions?.format;return this._createTransient("color",this._describe("color",{...t,format:e}))}createDepth(t={}){return this._createTransient("depth",this._describe("depth",t))}_cameraTarget(t){if(!t.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let e=this._cameraTargets.get(t);if(e)return e;let r={width:0,height:0,format:this._cameraTargetFormat(t),label:"cameraTarget"},s={width:0,height:0,format:dr,label:"cameraTargetDepth"},o=i=>{let{frame:n,source:a}=t.renderTexture;return i.width=Math.max(1,Math.round(n.width*a.resolution)),i.height=Math.max(1,Math.round(n.height*a.resolution)),i};return e={color:this._createTransient("color",()=>(r.format=this._cameraTargetFormat(t),r.antialias=t.renderTexture.source.antialias,o(r))),depth:this._createTransient("depth",()=>(s.antialias=t.renderTexture.source.antialias,o(s))),texture:this._importResource("color",()=>t.renderTexture),draw:null},this._cameraTargetColors.add(e.color._id),this._cameraTargets.set(t,e),e}_cameraTargetFormat(t){return this.sceneIsLinear?this._sceneColorOptions.format:t.renderTexture.source.format}_drawTarget(t,e){let r=t?.renderTexture?this._cameraTarget(t):null,s=this._resources[(r?.color??this.sceneColor)._id],o=this._resources[(r?.depth??this.sceneDepth)._id],i=this._liveSource(s,e),n=this._liveSource(o,e),a=r?r.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==i||a.depthSource!==n){i&&(Hr[0].texture=i),n&&(qr.texture=n),Gr.colors=i?Hr:void 0,Gr.depth=n?qr:void 0;let h=this._renderTargetCache.get(Gr);Hr[0].texture=Y.EMPTY.source,qr.texture=Y.EMPTY.source,a===null?(a={target:h,viewport:new rt,colorSource:i,depthSource:n},r?r.draw=a:this._sceneDrawTarget=a):(a.target=h,a.colorSource=i,a.depthSource=n)}let c=(s.kind==="transient"?s.texture:null)??(o.kind==="transient"?o.texture:null);return c?Kr(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(e.viewport),a}get passes(){let t=[];for(let e=0;e<this._passes.length;e++)t.push(this._passes[e].pass);return t}setViewportUvScale(t,e,r){let s=Vt.getOptimalSize(t,e);r.x=t/s.width,r.y=e/s.height}sceneViewport(t,e){let r=this._sceneColorOptions;return r?(e.x=0,e.y=0,this._contentSize(r,this.resolution,t,e)):e.copyFrom(t.viewport)}_contentSize(t,e,r,s){let o=r.defaultTarget.colorTexture.source.resolution,i=t.width??r.viewport.width/o,n=t.height??r.viewport.height/o;return s.width=Math.max(1,Math.round(i*e)),s.height=Math.max(1,Math.round(n*e)),s}_describe(t,e){let r=t==="depth",s=e.scaleMode??(r?"nearest":void 0),o={width:0,height:0,format:dr,autoGenerateMipmaps:e.autoGenerateMipmaps??!1,label:e.label??(r?"depthTransient":"colorTransient")};return s&&(o.scaleMode=s),e.antialias&&(o.antialias=!0),i=>{let n=typeof e.resolution=="number"?e.resolution:this.resolution;return this._contentSize(e,n,i,o),o.format=e.format??(r?dr:i.defaultTarget.colorTexture.source.format??"bgra8unorm"),o}}addPass(t){let e={accesses:[],hasSideEffect:!1};this._passes.push({pass:t,record:e,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(e,t.camera);try{t.setup(this._builder)}finally{this._builder._endPass()}return t}compile(){this._limitsChecked=!1;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];o.dependsOn.length=0,o.isAnchored=o.record.hasSideEffect,o.attachments=null,o.colorHandles.length=0,o.depthHandle=null,o.sampleAccesses.length=0,o.lastSampleSourceUids.length=0,o.cachedTarget=null}let t=Object.create(null),e=Object.create(null);for(let s=0;s<this._passes.length;s++){let o=this._passes[s],i=o.record.accesses,n=!1,a=!1;for(let h=0;h<i.length;h++){let u=i[h],l=u.handle._id;if(u.mode==="write_attachment"||u.mode==="produce"){let d=t[l]??(t[l]=[]),m=d[d.length-1];m&&m!==o&&!o.dependsOn.includes(m)&&o.dependsOn.push(m),d.push(o),(this._resources[l].kind==="imported"||this._cameraTargetColors.has(l))&&(o.isAnchored=!0)}else{for(let m=0;m<i.length;m++){let f=i[m];if(m!==h&&(f.mode==="write_attachment"||f.mode==="produce")&&f.handle._id===l)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" both writes and reads (mode=${u.mode}) the same resource (id ${l}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}let d=t[l];if(d)for(let m=0;m<d.length;m++){let f=d[m];f!==o&&!o.dependsOn.includes(f)&&o.dependsOn.push(f)}u.mode==="sample"&&(o.sampleAccesses.push(u),o.lastSampleSourceUids.push(-1),u.handle._kind==="depth"&&this._resources[l].kind==="transient"&&this._ensureDepthResolve(u.handle))}if(u.mode==="write_attachment")n=!0,u.handle._kind==="color"?o.colorHandles.push(u.handle):o.depthHandle=u.handle;else if(u.mode==="read_attachment")n=!0,o.depthHandle=u.handle,a=!0;else continue;this._resources[l].kind==="transient"&&(e[l]??=o)}if(!n)continue;let c={};if(o.colorHandles.length>0){let h=[];for(let u=0;u<o.colorHandles.length;u++)h.push({texture:Y.EMPTY.source});c.colors=h}o.depthHandle!==null&&(c.depth={texture:Y.EMPTY.source},a&&(c.depthReadOnly=!0)),o.attachments=c}let r=this.globalTextureBindings.opaqueDepth.group;for(let s=0;s<this._passes.length;s++){let o=this._passes[s];for(let i=0;i<o.sampleAccesses.length;i++){let n=o.sampleAccesses[i],a=e[n.handle._id];if(n.binding.group===r&&a)throw new Error(`RenderGraph.compile: pass "${o.pass.name}" samples resource ${n.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(t){this.resolve(t),this.prepareCameras(t),this.execute(t)}resolve(t){this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(t);let e=++this._resolveTick,r=this._resolveCandidates;r.length=0;for(let m=0;m<this._passes.length;m++){let f=this._passes[m];(f.pass.condition?.(t)??!0)&&(f.candidateTick=e,r.push(f))}if(r.length===0)return;let s=this._resolveStack;s.length=0;for(let m=0;m<r.length;m++){let f=r[m];f.isAnchored&&(f.neededTick=e,s.push(f))}for(;s.length>0;){let m=s.pop().dependsOn;for(let f=0;f<m.length;f++){let p=m[f];p.candidateTick!==e||p.neededTick===e||(p.neededTick=e,s.push(p))}}for(let m=0;m<this._passes.length;m++){let f=this._passes[m];f.neededTick===e&&this._activePasses.push(f)}let o=this._activePasses.length;for(;this._acquireAt.length<o;)this._acquireAt.push([]),this._releaseAt.push([]);for(let m=0;m<o;m++)this._acquireAt[m].length=0,this._releaseAt[m].length=0,this._activePasses[m].copyCameras.length=0,this._activePasses[m].finishedColors.length=0,this._activePasses[m].depthResolves.length=0,this._activePasses[m].resolvesColor=!1;let i=this._resources.length;this._firstUseByResId.length<i&&(this._firstUseByResId=new Int32Array(i),this._lastUseByResId=new Int32Array(i),this._firstWriterByResId=new Int32Array(i),this._lastWriterByResId=new Int32Array(i),this._lastWrittenHandleByResId.length=i,this._depthResolvedAtByResId=new Int32Array(i));let n=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,h=this._lastWriterByResId,u=this._lastWrittenHandleByResId,l=this._depthResolvedAtByResId;n.fill(-1,0,i),a.fill(-1,0,i),c.fill(-1,0,i),h.fill(-1,0,i),l.fill(-1,0,i);for(let m=0;m<o;m++){let f=this._activePasses[m].record.accesses;for(let p=0;p<f.length;p++){let x=f[p],_=x.handle._id,v=this._resources[_];if(v.kind==="transient"&&(n[_]===-1&&(n[_]=m),a[_]=m),x.mode==="write_attachment"||x.mode==="produce")c[_]===-1&&(c[_]=m),h[_]=m,v.type==="color"&&(u[_]=x.handle);else if(x.mode==="sample"&&x.handle._kind==="depth"&&v.kind==="transient"&&h[_]!==-1&&v.describe(t).antialias){let b=h[_],y=this._depthResolveByResId[_]._id;l[_]!==b&&(l[_]=b,this._activePasses[b].depthResolves.push(x.handle),n[y]===-1&&(n[y]=b)),a[y]=m}else x.mode==="sample"&&x.handle._kind==="color"&&v.kind==="transient"&&h[_]!==-1&&!this._activePasses[h[_]].resolvesColor&&v.describe(t).antialias&&(this._activePasses[h[_]].resolvesColor=!0)}}for(let m=0;m<i;m++){let f=n[m];f!==-1&&(this._acquireAt[f].push(m),this._releaseAt[a[m]].push(m));let p=h[m];p!==-1&&this._resources[m].type==="color"&&this._activePasses[p].finishedColors.push(u[m])}let d=this._camerasSeen;d.clear();for(let m=o-1;m>=0;m--){let f=this._activePasses[m],p=f.pass.camera;if(!p?.renderTexture||d.has(p))continue;let x=this._cameraTarget(p);h[x.color._id]===m&&(d.add(p),f.copyCameras.push(p),f.finishedColors.push(x.texture))}}prepareCameras(t){Br(t.view3d.camera,t);for(let e=0;e<this._activePasses.length;e++){let r=this._activePasses[e].pass.camera;r&&(io(r,t),Br(r,t))}}execute(t){this._maybeResetRenderTargetCache(t),this._prepareDefaultTarget(t);let e=t.renderer,r=e.renderPipes.view3d,s=this._savedBind=e.renderTarget.getBindState(this._savedBind),o=s.target,i=!!s.flipY,n=this._bindOptions,a=e.renderTarget.isFrontFaceInverted(t.defaultTarget,i),c=a!==(e.type===xe.WEBGL);t.defaultFrontFaceInverted=a;for(let h=0;h<this._activePasses.length;h++)this._activePasses[h].pass.prepare?.(t);for(let h=0;h<this._activePasses.length;h++){let u=this._activePasses[h],{pass:l}=u,d=this._acquireAt[h];for(let g=0;g<d.length;g++){let C=this._resources[d[g]],S=C.describe(t),k=Vt.getOptimalTexture(S);S.label&&(k.source.label=S.label),C.texture=k}let{target:m,flipY:f,frame:p}=this._resolveTarget(u,h,t,c,i);if(m===t.defaultTarget)t.activeTarget!==m&&(n.target=o,n.clear=Me.NONE,n.frame=je(t.view3d.camera).frame,n.flipY=i,e.renderTarget.bind(n),t.activeTarget=m,t.activeViewport=t.viewport);else if(m!==null&&m!==t.activeTarget){let g=this._resolveClear(u,h);if(n.target=m,n.clear=g,n.frame=p??void 0,n.flipY=f,e.renderTarget.bind(n),(g&Me.DEPTH)!==0&&u.depthHandle!==null&&u.depthHandle._id===this.sceneDepth._id&&(t.needsDepthClear=!1),t.activeTarget=m,p){let C=(m.colorTexture?.source??m.depthStencilTexture.source).resolution;t.activeViewport=Kr(p,C,Ec)}}let x=u.sampleAccesses,_=u.lastSampleSourceUids;for(let g=0;g<x.length;g++){let C=x[g],S=C.binding,k=C.handle;k._kind==="depth"&&this._depthResolvedAtByResId[k._id]!==-1&&(k=this._depthResolveByResId[k._id]);let P=this._bindResource(k,t);S.group.setResource(P,S.slot),S.styleSlot!==void 0&&S.group.setResource(P.style,S.styleSlot);let D=P,R=D?.source?.uid??D?.uid??-1;if(R!==_[g]&&(_[g]=R,e.type===xe.WEBGPU&&l.bit!==void 0)){let L=t.view3d._meshBatches;for(let E=0;E<L.length;E++){let N=L[E].drawLists[l.bit];N&&N.gpuData.bundleDirtyId++}}}let v=m!==null&&l.camera&&l.camera!==t.view3d.camera?l.camera:null,b=v&&oo(v,t,t.activeViewport,this.resolution);if(v===null)l.render(t);else if(b){let g=t.activeViewport;r.setViewport(b),t.activeViewport=b,l.render(t),t.activeViewport=g,r.setViewport(g)}let y=u.depthResolves;for(let g=0;g<y.length;g++)this._resolveDepth(u,y[g],m,r,t);let T=y.length>0;!T&&u.resolvesColor&&(r.resolveColor(),T=!0);let w=u.copyCameras;for(let g=0;g<w.length;g++){let C=w[g],S=C.renderTexture,k=this._drawTarget(C,t),P=S.source.format;this._cameraTargetFormat(C)===P?r.copyColor(k,S,t):(!T&&k.target.colorTexture.source.antialias&&(r.resolveColor(),T=!0),r.outputColor(k,S,t,vt(P)?null:t.view3d.toneMapping))}let M=u.finishedColors;for(let g=0;g<M.length;g++){let C=M[g],S=this.getTexture(C,t).source;!T&&S.antialias&&this._resources[C._id].kind==="transient"&&!this._cameraTargetColors.has(C._id)&&(r.resolveColor(),T=!0),S.autoGenerateMipmaps&&r.generateMips(C,t)}let B=this._releaseAt[h];for(let g=0;g<B.length;g++){let C=this._resources[B[g]];Vt.returnTexture(C.texture),C.texture=null}}e.renderTarget.bind(s),t.activeTarget=null,n.target=null,n.frame=void 0}unload(){if(!this._destroyed)for(let t=0;t<this._passes.length;t++)this._passes[t].pass.unload?.()}destroy(){if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let t=0;t<this._passes.length;t++)this._passes[t].pass.destroy?.();this._renderTargetCache.destroy();for(let t=0;t<this._resources.length;t++){let e=this._resources[t];e.cachedTexture&&(e.cachedTexture.destroy(!1),e.cachedTexture=null),e.cachedDepthView&&(e.cachedDepthView.destroy(),e.cachedDepthView=null,e.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(t,e){let r=this.getTexture(t,e).source;if(t._kind!=="depth")return r;let s=this._resources[t._id];return s.cachedDepthViewSource!==r&&(s.cachedDepthView?.destroy(),s.cachedDepthView=new vs(r,{aspect:"depth-only"}),s.cachedDepthViewSource=r),s.cachedDepthView}getTexture(t,e){let r=this._resources[t._id];if(r.kind==="transient"){if(r.texture===null)throw new Error(`RenderGraph.getTexture: '${r.describe(e).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return r.texture}let s=r.getter(e);if(s instanceof Y)return s;let o=s.source;return(!r.cachedTexture||r.cachedTexture.source!==o)&&(r.cachedTexture?.destroy(!1),r.cachedTexture=new Y({source:o})),r.cachedTexture}_assertAttachmentLimits(t){let e=t.renderer;for(let r=0;r<this._passes.length;r++){let s=this._passes[r];if(s.colorHandles.length<2)continue;let o=[];for(let i=0;i<s.colorHandles.length;i++){let n=this._resources[s.colorHandles[i]._id];o.push(n.kind==="transient"?n.describe(t):n.getter(t).source)}Ki(s.pass.name,o,e)}this._limitsChecked=!0}_attachmentSource(t,e){if(t.kind==="imported")return t.getter(e).source;if(t.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return t.texture.source}_liveSource(t,e){return t.kind==="transient"&&t.texture===null?null:this._attachmentSource(t,e)}_importResource(t,e){let r=this._resources.length;return this._resources.push({kind:"imported",type:t,getter:e,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_ensureDepthResolve(t){let e=t._id;if(this._depthResolveByResId[e])return;let r=this._resources[e],s={width:0,height:0,format:dr,scaleMode:"nearest"};this._depthResolveByResId[e]=this._createTransient("depth",o=>{let i=r.describe(o);return s.width=i.width,s.height=i.height,s.format=i.format,s.label??=`${i.label??"depthTransient"}Resolve`,s})}_resolveDepth(t,e,r,s,o){if(r===null||t.depthHandle===null||t.depthHandle._id!==e._id)throw new Error(`RenderGraph: pass "${t.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);let{frame:i,source:n}=this.getTexture(e,o),a=this.getTexture(this._depthResolveByResId[e._id],o);mr.target=r,Kr(i,n.resolution,mr.viewport),s.copyDepth(mr,a,o),mr.target=null}_createTransient(t,e){let r=this._resources.length;return this._resources.push({kind:"transient",type:t,describe:e,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:t,_id:r}}_resolveTarget(t,e,r,s,o){let i=Lc,n=t.attachments;if(n===null)return i.target=null,i.flipY=o,i.frame=null,i;let a=t.colorHandles,c=!1,h=null,u=o;if(n.colors)for(let l=0;l<a.length;l++){let d=a[l]._id,m=this._resources[d],f=this._attachmentSource(m,r);h===null&&m.kind==="transient"&&(h=m.texture.frame,u=this._cameraTargetColors.has(d)?o:s),n.colors[l].texture!==f&&(n.colors[l].texture=f,c=!0)}if(t.depthHandle!==null){let l=this._resources[t.depthHandle._id],d=this._attachmentSource(l,r);h===null&&l.kind==="transient"&&(h=l.texture.frame,u=s),n.depth.texture!==d&&(n.depth.texture=d,c=!0)}return i.flipY=u,(c||t.cachedTarget===null)&&(t.cachedTarget=this._renderTargetCache.get(n)),i.target=t.cachedTarget,n.colors&&i.target!==r.defaultTarget&&this._setColorAttachments(i.target,t,e),i.frame=h,i}_inputClamp(t,e,r){if(this._resources[t._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${t._id} is imported, not a transient`);let{frame:s,source:o}=this.getTexture(t,e),i=.5/o.pixelWidth,n=.5/o.pixelHeight;r[0]=i,r[1]=n,r[2]=s.width/o.pixelWidth-i,r[3]=s.height/o.pixelHeight-n}_invalidatePerPassTargets(){for(let t=0;t<this._passes.length;t++)this._passes[t].cachedTarget=null;for(let t of this._cameraTargets.values())t.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(t){t.defaultTarget.ensureDepthStencilTexture();let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture.source,s=this._defaultCacheKey;s.colors[0].texture===e&&s.depth.texture===r||(s.colors[0].texture=e,s.depth.texture=r,this._renderTargetCache.addToCache(s,t.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,t.defaultTarget))}_setColorAttachments(t,e,r){let s=t.colorAttachments,o=s.length>1;for(let i=0;i<s.length;i++){let n=s[i],a=e.colorHandles[i]._id,c=this._clearValueById[a];if(n.clearValue!==c&&(n.clearValue=c),o){let h=this._effectiveLoadOp(a,r);n.loadOp!==h&&(n.loadOp=h)}}}_resolveClear(t,e){let r=t.record.accesses,s=!1,o=!1;for(let i=0;i<r.length;i++){let n=r[i];n.mode==="write_attachment"&&this._effectiveLoadOp(n.handle._id,e)==="clear"&&(n.handle._kind==="color"?s=!0:n.handle._kind==="depth"&&(o=!0))}return s&&o?Me.ALL:s?Me.COLOR:o?Me.DEPTH:Me.NONE}_effectiveLoadOp(t,e){return this._firstWriterByResId[t]!==e?"load":this._resources[t].kind==="transient"||t===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(t){let e=t.defaultTarget.colorTexture.source,r=t.defaultTarget.depthStencilTexture?.source,s=e.uid,o=r?r.uid:-1,i=this._lastColorUid!==-1&&s!==this._lastColorUid,n=this._lastDepthUid!==-1&&o!==this._lastDepthUid,a=this._lastWidth!==-1&&(e.pixelWidth!==this._lastWidth||e.pixelHeight!==this._lastHeight);(i||n||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=Y.EMPTY.source,this._defaultCacheKey.depth.texture=Y.EMPTY.source),this._lastColorUid=s,this._lastDepthUid=o,this._lastWidth=e.pixelWidth,this._lastHeight=e.pixelHeight}_releaseTransients(){for(let t=0;t<this._passes.length;t++){let e=this._passes[t].sampleAccesses;for(let r=0;r<e.length;r++){let s=e[r];if(this._resources[s.handle._id].kind!=="transient")continue;let o=s.binding,i=s.handle._kind==="depth"?Kt:Y.EMPTY.source;o.group.setResource(i,o.slot),o.styleSlot!==void 0&&o.group.setResource(Y.EMPTY.source.style,o.styleSlot)}}}};var Yi={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},Wr={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},Xi=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,Qi={vertex:Xi,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},Zi={vertex:Xi,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Ji(){let e=[],r=s=>{let o=[0,1,2,0,2,3];for(let i=0;i<o.length;i++){let n=s[o[i]];e.push(n[0],n[1],n[2])}};return r([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),r([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),r([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),r([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),r([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),r([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new ot({attributes:{aPosition:e}})}function en(){let t=new Ut;return t.depthTest=!1,t.depthMask=!1,t.culling=!1,t.blend=!1,t}var tn=`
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
`,Ac={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${tn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:Qi},Oc={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${tn}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:Zi},rn=class extends le{_geometry;_state;_cubeBindGroup;_skyColor=new Float32Array(3);_groundColor=new Float32Array(3);_up=new Float32Array(3);_gradientUniforms;_gradientBindGroup;_shader=null;_cachedToneBit=null;_cachedBackgroundBit=null;_cachedDecodeBit=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:A.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs}),this._geometry=Ji(),this._state=en(),this._cubeBindGroup=new st({uCube:yt.source,uCubeSampler:yt.source.style}),this._gradientUniforms=new Re({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new st({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){let{view3d:e}=t,r=e.background;if(r===null)return;let s,o,i,n=null;r instanceof ye?(s=Yi,n=Ks(!vt(r.source.format)),o=Ac,this._cubeBindGroup.setResource(r.source,"uCube"),this._cubeBindGroup.setResource(r.source.style,"uCubeSampler"),i=this._cubeBindGroup):(s=Wr,o=Oc,typeof r=="number"?(Oe(this._skyColor,0,de.shared.setValue(r)),this._groundColor.set(this._skyColor),this._up.fill(0)):no(r,this._skyColor,this._groundColor,this._up),i=this._gradientBindGroup);let a=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==a||this._cachedBackgroundBit!==s||this._cachedDecodeBit!==n)&&(this._shader.destroy(),this._shader=null),!this._shader){let c=[s];n&&c.push(n),a&&c.push(a),this._shader=this.pipe.renderer.material3d.compilePassShader(c,o),this._cachedToneBit=a,this._cachedBackgroundBit=s,this._cachedDecodeBit=n,s===Wr&&(this._cubeBindGroup.setResource(yt.source,"uCube"),this._cubeBindGroup.setResource(yt.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=je(this.camera??e.camera).bindGroup,this._shader.groups[2]=i,this.pipe.renderGeometry(this._geometry,this._shader,this._state)}unload(){this._gradientUniforms.buffer?.unload()}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),this._gradientUniforms.buffer?.destroy())}};var Ue=class extends le{_forward;cullResults=new ao;constructor(t){super(t),this._forward={bit:this.bit,bindsMaterial:!this.descriptor?.shaderDescriptor&&(this.bit&A.MATERIAL_PASS_MASK)!==0,cullResults:this.cullResults,camera:this.camera,sort:t.sort,cache:t.cache},this._updatesViewKey=t.sort==="key"}setup(t){this._writeTarget(t)}condition(t){let e=t.view3d._meshBatches;for(let r=0;r<e.length;r++){let s=e[r].drawLists[this.bit];if(s&&s.view.count>0)return!0}return!1}prepare(t){this.pipe.prepareForward(this._forward,t)}render(t){this.pipe.renderForward(this._forward,t)}unload(){this.cullResults.unload()}destroy(){this.cullResults.release(),super.destroy()}};var sn=class extends Ue{opaqueColorHandle;opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:A.BLENDED_REFRACTION,sort:"distance",camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}};var on=class extends le{opaqueDepthHandle;constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:A.NONE,camera:t.camera}),this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){let e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}};var nn=class extends le{opaqueColorHandle;_backBufferWarned=!1;constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:A.NONE,camera:t.camera}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;let r=this.pipe.renderer;r.type===xe.WEBGL&&!r.backBuffer.useBackBuffer&&ve(`pixijs-3d-copy-opaque-backbuffer-${r.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}let e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}};var an=class extends le{constructor(t){super({renderer:t.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:A.NONE,camera:t.camera,attachedOutputs:t.attachedOutputs})}setup(t){this._writeTarget(t)}render(t){if(!this.camera){if(!t.needsDepthClear)return;t.needsDepthClear=!1}this.pipe.clearDepth(t)}};var cn=class extends Ue{constructor(t){super({renderer:t.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:A.OPAQUE,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var ln=class extends Ue{opaqueColorHandle;constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:A.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs}),this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}};var hn=class extends Ue{constructor(t){super({renderer:t.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:A.TRANSPARENT,sort:"distance",camera:t.camera,attachedOutputs:t.attachedOutputs})}};var un={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}};var $r={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}};var dn={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}};var mn={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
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
`}}};var fn={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var pn={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}};var gn=24;function Vc(t,e,r){e.set(t.cameraData.viewProjection.elements,r),e[r+16]=t.bias,e[r+17]=t.normalBias,e[r+18]=t.mapSize,e[r+19]=t.cascadeCount;let s=t.splits;e[r+20]=s?.[0]??1e30,e[r+21]=s?.[1]??1e30,e[r+22]=s?.[2]??1e30,e[r+23]=s?.[3]??1e30}var _n=class{data=new Float32Array(ro*gn);_count=0;get count(){return this._count}reset(){this._count=0}add(t){Vc(t,this.data,this._count*gn),this._count++}};var Nc=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function xn(t,e){return e==="rgba8unorm"&&t.type===xe.WEBGL?!1:Nc.has(e)}var Xe=class yn{origin;direction;type="ray";constructor(e,r){this.origin=e!==void 0?e:new V,this.direction=r!==void 0?r:new V(0,0,-1)}set(e,r){return this.origin.copyFrom(e),this.direction.copyFrom(r),this}copyFrom(e){return this.origin.copyFrom(e.origin),this.direction.copyFrom(e.direction),this}copyTo(e){return e.origin.copyFrom(this.origin),e.direction.copyFrom(this.direction),e}clone(){return new yn().copyFrom(this)}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}at(e,r){return r||=new V,r.x=this.origin.x+this.direction.x*e,r.y=this.origin.y+this.direction.y*e,r.z=this.origin.z+this.direction.z*e,r}closestPointToPoint(e,r){r||=new V;let s=e.x-this.origin.x,o=e.y-this.origin.y,i=e.z-this.origin.z,n=s*this.direction.x+o*this.direction.y+i*this.direction.z;return n<0?r.copyFrom(this.origin):r.copyFrom(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let r=e.x-this.origin.x,s=e.y-this.origin.y,o=e.z-this.origin.z,i=r*this.direction.x+s*this.direction.y+o*this.direction.z;if(i<0)return this.origin.distanceToSquared(e);let n=this.origin.x+this.direction.x*i,a=this.origin.y+this.direction.y*i,c=this.origin.z+this.direction.z*i,h=n-e.x,u=a-e.y,l=c-e.z;return h*h+u*u+l*l}intersectSphere(e,r){let s=this.intersectSphereT(e);return s===-1?null:this.at(s,r)}intersectSphereT(e){if(e.radius<0)return-1;let r=e.center.x-this.origin.x,s=e.center.y-this.origin.y,o=e.center.z-this.origin.z,i=r*this.direction.x+s*this.direction.y+o*this.direction.z,n=r*r+s*s+o*o-i*i,a=e.radius*e.radius;if(n>a)return-1;let c=Math.sqrt(a-n),h=i-c,u=i+c;return u<0?-1:h<0?u:h}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}intersectPlane(e,r){let s=e.normal.dot(this.direction);if(s===0)return e.distanceToPoint(this.origin)===0?(r||=new V,r.copyFrom(this.origin)):null;let o=-e.distanceToPoint(this.origin)/s;return o<0?null:this.at(o,r)}intersectsPlane(e){let r=e.distanceToPoint(this.origin);return r===0?!0:e.normal.dot(this.direction)*r<0}intersectBox(e,r){let s=this.intersectBoxT(e);return s===-1?null:this.at(s,r)}intersectsBox(e){return this.intersectBoxT(e)!==-1}applyMatrix4(e,r=this){return r!==this&&r.copyFrom(this),r.origin.applyAffineMatrix4(e),r.direction.transformDirection(e),r}intersectBoxT(e){let r=1/this.direction.x,s=1/this.direction.y,o=1/this.direction.z,i=this.origin,n,a,c,h,u,l;return r>=0?(n=(e.min.x-i.x)*r,a=(e.max.x-i.x)*r):(n=(e.max.x-i.x)*r,a=(e.min.x-i.x)*r),s>=0?(c=(e.min.y-i.y)*s,h=(e.max.y-i.y)*s):(c=(e.max.y-i.y)*s,h=(e.min.y-i.y)*s),n>h||c>a||((c>n||Number.isNaN(n))&&(n=c),(h<a||Number.isNaN(a))&&(a=h),o>=0?(u=(e.min.z-i.z)*o,l=(e.max.z-i.z)*o):(u=(e.max.z-i.z)*o,l=(e.min.z-i.z)*o),n>l||u>a)||((u>n||Number.isNaN(n))&&(n=u),(l<a||Number.isNaN(a))&&(a=l),a<0)?-1:n>=0?n:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}};var ct=class vn{x=0;y=0;static get shared(){return jr.x=0,jr.y=0,jr}constructor(e=0,r=0){this.x=e,this.y=r}set(e=0,r=e){return this.x=e,this.y=r,this}copyFrom(e){return this.x=e.x,this.y=e.y,this}copyTo(e){return e.set(this.x,this.y),e}equals(e){return e.x===this.x&&e.y===this.y}clone(){return new vn(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(e,r=0){return this.x=e[r],this.y=e[r+1],this}toArray(e=[],r=0){return e[r]=this.x,e[r+1]=this.y,e}add(e,r=this){return r.x=this.x+e.x,r.y=this.y+e.y,r}subtract(e,r=this){return r.x=this.x-e.x,r.y=this.y-e.y,r}multiply(e,r=this){return r.x=this.x*e.x,r.y=this.y*e.y,r}multiplyScalar(e,r=this){return r.x=this.x*e,r.y=this.y*e,r}divide(e,r=this){return r.x=this.x/e.x,r.y=this.y/e.y,r}divideScalar(e,r=this){return this.multiplyScalar(1/e,r)}addScaledVector(e,r,s=this){return s.x=this.x+e.x*r,s.y=this.y+e.y*r,s}negate(e=this){return e.x=-this.x,e.y=-this.y,e}min(e,r=this){return r.x=Math.min(this.x,e.x),r.y=Math.min(this.y,e.y),r}max(e,r=this){return r.x=Math.max(this.x,e.x),r.y=Math.max(this.y,e.y),r}clamp(e,r,s=this){return s.x=wr(this.x,e.x,r.x),s.y=wr(this.y,e.y,r.y),s}normalize(e=this){let r=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*r,e.y=this.y*r,e}setLength(e,r=this){let s=e/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return r.x=this.x*s,r.y=this.y*s,r}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(e){let r=this.x-e.x,s=this.y-e.y;return Math.sqrt(r*r+s*s)}distanceToSquared(e){let r=this.x-e.x,s=this.y-e.y;return r*r+s*s}dot(e){return this.x*e.x+this.y*e.y}angle(){return Math.atan2(this.y,this.x)}cross(e){return this.x*e.y-this.y*e.x}applyMatrix3(e,r=this){let s=this.x,o=this.y,i=e.elements;return r.x=i[0]*s+i[3]*o+i[6],r.y=i[1]*s+i[4]*o+i[7],r}rotate(e,r=this){let s=Math.cos(e),o=Math.sin(e),i=this.x,n=this.y;return r.x=i*s-n*o,r.y=i*o+n*s,r}rotateAround(e,r,s=this){let o=Math.cos(r),i=Math.sin(r),n=this.x-e.x,a=this.y-e.y;return s.x=n*o-a*i+e.x,s.y=n*i+a*o+e.y,s}},jr=new ct;function bn(){return{point:new V,normal:new V,uv:new ct,distance:-1,triangleIndex:-1}}function lt(){return{target:null,point:new V,localPoint:new V,normal:new V,uv:new ct,distance:-1,triangleIndex:-1}}function wn(t,e){e.target=t.target,e.point.copyFrom(t.point),e.localPoint.copyFrom(t.localPoint),e.normal.copyFrom(t.normal),e.uv.copyFrom(t.uv),e.distance=t.distance,e.triangleIndex=t.triangleIndex}function Tn(t,e,r,s=1/0){if(e.topology!=="triangle-list")return-1;let o=e.bounds3D,i=t.intersectBoxT(o);if(i===-1||i>=s&&!o.containsPoint(t.origin))return-1;let n=e.attributes.aPosition;if(!n)return-1;let a=n.buffer.data;if(!(a instanceof Float32Array))return-1;let c=e.indexBuffer,h=c?c.data:null,u=h?h.length/3:a.length/9,l=t.origin.x,d=t.origin.y,m=t.origin.z,f=t.direction.x,p=t.direction.y,x=t.direction.z,_=s,v=-1,b=0,y=0,T=0,w=0,M=0;for(let C=0;C<u;C++){let S=h?h[C*3]:C*3,k=h?h[C*3+1]:C*3+1,P=h?h[C*3+2]:C*3+2,D=a[S*3],R=a[S*3+1],L=a[S*3+2],E=a[k*3],N=a[k*3+1],Z=a[k*3+2],ae=a[P*3],Ze=a[P*3+1],z=a[P*3+2],ie=E-D,re=N-R,se=Z-L,ce=ae-D,I=Ze-R,F=z-L,G=p*F-x*I,j=x*ce-f*F,O=f*I-p*ce,K=ie*G+re*j+se*O;if(K>-1e-7&&K<1e-7)continue;let X=1/K,ne=l-D,Je=d-R,_e=m-L,et=X*(ne*G+Je*j+_e*O);if(et<0||et>1)continue;let ft=Je*se-_e*re,tt=_e*ie-ne*se,Rt=ne*re-Je*ie,pt=X*(f*ft+p*tt+x*Rt);if(pt<0||et+pt>1)continue;let ke=X*(ce*ft+I*tt+F*Rt);ke<1e-7||ke>=_||(_=ke,v=C,b=et,y=pt,T=re*F-se*I,w=se*ce-ie*F,M=ie*I-re*ce)}if(v<0)return-1;let B=Math.sqrt(T*T+w*w+M*M);B>0?r.normal.set(T/B,w/B,M/B):r.normal.set(0,0,0),r.point.set(l+f*_,d+p*_,m+x*_),r.distance=_,r.triangleIndex=v;let g=e.attributes.aUV?.buffer.data;if(g instanceof Float32Array&&h){let C=h[v*3],S=h[v*3+1],k=h[v*3+2],P=1-b-y;r.uv.x=g[C*2]*P+g[S*2]*b+g[k*2]*y,r.uv.y=g[C*2+1]*P+g[S*2+1]*b+g[k*2+1]*y}else if(g instanceof Float32Array){let C=v*3,S=v*3+1,k=v*3+2,P=1-b-y;r.uv.x=g[C*2]*P+g[S*2]*b+g[k*2]*y,r.uv.y=g[C*2+1]*P+g[S*2+1]*b+g[k*2+1]*y}else r.uv.x=b,r.uv.y=y;return _}function Cn(t){if(t instanceof Q){let e=t.center,r=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return r*r}if(t instanceof oe||t instanceof $){let{min:e,max:r}=t instanceof $?t.bounds3D:t,s=Math.max(e.x*e.x,r.x*r.x),o=Math.max(e.y*e.y,r.y*r.y),i=Math.max(e.z*e.z,r.z*r.z);return s+o+i}return t.boundingRadiusSq}function Dn(t,e,r,s=1/0){if(e instanceof oe){let o=t.intersectBoxT(e);return o===-1?-1:(t.at(o,r.point),r.distance=o,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,o)}if(e instanceof Q){let o=t.intersectSphereT(e);return o===-1?-1:(t.at(o,r.point),r.distance=o,r.normal.set(0,0,0),r.uv.x=0,r.uv.y=0,r.triangleIndex=-1,o)}return e instanceof $?Tn(t,e,r,s):e.raycast(t,r)}var Qe={};function De(t){let e=t,r=e._pick3D;return r===void 0&&(r=e._pick3D={token:Qe,hit:lt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(e,Sn)),r}var Sn={hit3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent&&t.hasHit?t.hit:null}},target3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent?t.target:null}},currentTarget3D:{configurable:!0,get(){let t=De(this);return t.token===this.nativeEvent?t.currentTarget:null}}};Object.defineProperties(_s.prototype,Sn);var Pn=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],In=200,zc=6e4,kn=Object.create(null);for(let t of[...Pn,"mouseover","mouseout","wheel"])t.endsWith("outside")||(kn[t]={onKey:"on"+t,captureKey:t+"capture"});function he(t,e,r){let s=t,o=t._events[e];if(o)if("fn"in o)o.once&&s.removeListener(e,o.fn,void 0,!0),o.fn.call(o.context,r);else for(let i=0,n=o.length;i<n&&!r.propagationImmediatelyStopped;i++)o[i].once&&s.removeListener(e,o[i].fn,void 0,!0),o[i].fn.call(o[i].context,r)}var Uc=0,Gc=1,Bn=2,Yr=3;function pe(t,e){return t[e]}var Qr=!1;At.register({clear:()=>{Qr=!1}});function Xr(t){if(t.length===0)return null;let e=t[0];for(let r=1;r<t.length&&t[r].parent===e;r++)e=t[r];return e}var Rn=class{_view;_interactiveList=[];enableGlobalMoveEvents=!0;_dynamicPickCount=0;_clipVolumeCount=0;_currentPick3D=null;_hitAreaShape=null;_hitAreaProxy={contains:(t,e)=>{let r=this._hitAreaShape;return r!==null&&!r.contains(t,e)?(this._currentPick3D=null,!1):this._containsPoint(t,e)}};_pointerRecords=new Map;_recordPool=[];_pathPool=[];_clickHistories=new Map;_clickHistoryPool=[];_movePickToken=Qe;_movePick3D=null;_cursorFallback;_lastHit=lt();_raycastHit=lt();_scratchWorldRay=new Xe;_scratchGlobal=new ct;_scratchLocalRay=new Xe;_scratchNormalMatrix=new q;_scratchWorldPoint=new V;_scratchCenter=new V;_scratchHit=bn();_scratchClipRay=new Xe;_scratchClipPoint=new V;constructor(t){this._view=t,t.eventMode="static";for(let e of Pn)t.on(e,r=>this._dispatch3DEvent(e,r));t.on("wheel",e=>this._forwardToPick(e,"wheel",this._currentPick3D)),t.on("globalpointermove",e=>this._dispatchGlobalMove(e))}destroy(){for(let[e,r]of this._pointerRecords)this._freePointerRecord(e,r);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;let t=this._interactiveList;for(let e=0;e<t.length;e++)t[e]._pickIndex=-1;t.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=Qe,this._clipVolumeCount=0}get _cursor(){return this._currentPick3D?.cursor??this._cursorFallback}set _cursor(t){this._cursorFallback=t}_containsPoint(t,e){if(!Qr&&Nt.defaultEventMode!==void 0&&(Qr=!0,Nt.defaultEventMode!=="passive"&&H(`The renderer eventMode default ('${Nt.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(t,e))return this._currentPick3D=null,!1;let r=this._view;return r.worldTransform.apply(this._scratchGlobal.set(t,e),this._scratchGlobal),r.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(t,e){let r=this._view,s=r.width,o=r.height,i=(t+r.anchor.x*s)/s,n=(e+r.anchor.y*o)/o;return i>=0&&i<=1&&n>=0&&n<=1}_raycast(t,e){let r=this._view,s=r.worldTransform.applyInverse(t,this._scratchGlobal);if(!this._inViewRect(s.x,s.y))return null;r.screenToRay(t,this._scratchWorldRay,!0);let o=e??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,o)?(e||(this._raycastHit=lt()),o):null}_addInteractive(t){t._pickIndex===-1&&(t._pickIndex=this._interactiveList.push(t)-1,t._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(t,e=t._eventMode==="dynamic"){let r=t._pickIndex;if(r===-1)return;let s=this._interactiveList,o=s.pop();o!==t&&(s[r]=o,o._pickIndex=r),t._pickIndex=-1,this._clearPickState(t),e&&this._changeDynamicCount(-1)}_changeDynamicCount(t){this._dynamicPickCount+=t;let e=this._dynamicPickCount>0?"dynamic":"static",r=this._view.eventMode;(r==="static"||r==="dynamic")&&r!==e&&(this._view.eventMode=e)}_clearPickState(t){this._currentPick3D===t&&(this._currentPick3D=null),this._movePick3D===t&&(this._movePick3D=null)}_pickWithWorldRay(t,e){let r=this._interactiveList,s=t.origin.x,o=t.origin.y,i=t.origin.z,n=this._clipVolumeCount>0?++Uc:0,a=1/0,c=null,h=null,u=!1;for(let l=0;l<r.length;l++){let d=r[l],m=d._hitVolumeResolved??d._getDefaultHitVolume();if(!m||d._worldVisible===0)continue;let f=d.worldTransform.elements;this._scratchCenter.set(f[12],f[13],f[14]);let p=Cn(m)*d._getWorldScaleSq();if(t.distanceSqToPoint(this._scratchCenter)>p||n!==0&&!this._passesClipPrefilter(d,t,n))continue;let x=this._toLocalRay(t,d._getInverseWorldTransform());if(Dn(this._scratchLocalRay,m,this._scratchHit,a*x)<0)continue;this._scratchHit.point.applyAffineMatrix4(d.worldTransform,this._scratchWorldPoint);let _=this._scratchWorldPoint.x-s,v=this._scratchWorldPoint.y-o,b=this._scratchWorldPoint.z-i,y=Math.sqrt(_*_+v*v+b*b);if(y>=a)continue;let T=this._resolvePickTarget(d,this._scratchWorldPoint);T&&(a=y,c=T,h=d,u=this._scratchHit.triangleIndex!==-1,e.point.copyFrom(this._scratchWorldPoint),e.localPoint.copyFrom(this._scratchHit.point),e.normal.copyFrom(this._scratchHit.normal),e.uv.copyFrom(this._scratchHit.uv),e.triangleIndex=this._scratchHit.triangleIndex)}return c?(u?(h._getInverseWorldTransform().transpose(this._scratchNormalMatrix),e.normal.transformDirection(this._scratchNormalMatrix)):e.normal.set(0,0,0),e.target=c,e.distance=a,!0):!1}_toLocalRay(t,e){let r=this._scratchLocalRay;t.origin.applyAffineMatrix4(e,r.origin);let s=t.direction,o=e.elements,i=o[0]*s.x+o[4]*s.y+o[8]*s.z,n=o[1]*s.x+o[5]*s.y+o[9]*s.z,a=o[2]*s.x+o[6]*s.y+o[10]*s.z,c=Math.sqrt(i*i+n*n+a*a)||1,h=1/c;return r.direction.x=i*h,r.direction.y=n*h,r.direction.z=a*h,c}_resolvePickTarget(t,e=null){let r=e!==null&&this._clipVolumeCount>0,s=t.isInteractive()?t:null,o=t.parent;for(;o;){if(!o._interactiveChildren||o._eventMode==="none"||r&&o._hitVolumeInput!==null&&!this._clipContains(o,e))return null;s===null&&o.isInteractive()&&(s=o),o=o.parent}return s}_passesClipPrefilter(t,e,r){let s=t.parent;for(;s;){let o=s._hitVolumeInput!==null?s._hitVolumeResolved:null;if(o!==null){if(s._clipRayStamp!==r){s._clipRayStamp=r;let i=e.applyMatrix4(s._getInverseWorldTransform(),this._scratchClipRay);o instanceof oe?s._clipRayHit=i.intersectBoxT(o)!==-1:o instanceof Q?s._clipRayHit=i.intersectSphereT(o)!==-1:o instanceof $?s._clipRayHit=i.intersectBoxT(o.bounds3D)!==-1:s._clipRayHit=!0}if(!s._clipRayHit)return!1}s=s.parent}return!0}_clipContains(t,e){let r=t._hitVolumeResolved;if(r===null)return!0;let s=e.applyAffineMatrix4(t._getInverseWorldTransform(),this._scratchClipPoint);return r instanceof oe||r instanceof Q?r.containsPoint(s):r instanceof $?r.bounds3D.containsPoint(s):r.containsPoint===void 0||r.containsPoint(s)}_dispatch3DEvent(t,e){switch(t){case"pointerout":{let r=this._pointerRecords.get(e.pointerId),s=!1;if(r){r.lastEventTime=e.timeStamp;let o=r.overPath?Xr(r.overPath):null;if(r.overPath&&(this._releasePath(r.overPath),r.overPath=null),this._writeFields(e,o,null),o){let i=e.pointerType==="mouse"||e.pointerType==="pen";s=this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o),this._emitEnterLeaveWalk(e,o,null,!1,i)}r.heldPressCount===0&&this._freePointerRecord(e.pointerId,r)}else this._writeFields(e,null,null);this._currentPick3D=null,s&&this._stopViewPropagation(e);return}case"pointerover":{let r=this._currentPick3D;if(!r){this._writeFields(e,null,null);return}let s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.pointerType==="mouse"||e.pointerType==="pen";this._writeFields(e,r,r);let i=this._emit3DChain(e,"pointerover",r);o&&this._emit3DChain(e,"mouseover",r),this._emitEnterLeaveWalk(e,r,null,!0,o),s.overPath&&this._releasePath(s.overPath),s.overPath=this._capturePath(r),i&&this._stopViewPropagation(e);return}case"pointerdown":{let r=this._currentPick3D,s=this._getPointerRecord(e.pointerId,e.timeStamp),o=e.button??0,i=s.pressPathByButton[o];i?this._releasePath(i):s.heldPressCount++,s.pressPathByButton[o]=r?this._capturePath(r):this._acquirePath(),s.clickToken=Qe,this._forwardToPick(e,t,r);return}case"pointermove":{let r=this._currentPick3D;this._movePickToken=e.nativeEvent,this._movePick3D=r;let s=this._pointerRecords.get(e.pointerId);if(!s&&r&&(s=this._getPointerRecord(e.pointerId,e.timeStamp)),s){s.lastEventTime=e.timeStamp;let o=s.overPath?Xr(s.overPath):null;if(o!==r){let i=e.pointerType==="mouse"||e.pointerType==="pen";o&&(this._writeFields(e,o,r),this._emit3DChain(e,"pointerout",o),i&&this._emit3DChain(e,"mouseout",o),this._isInChain(o,r)||this._emitEnterLeaveWalk(e,o,r,!1,i)),r&&(this._writeFields(e,r,r),this._emit3DChain(e,"pointerover",r),i&&this._emit3DChain(e,"mouseover",r),(!o||!this._isInChain(r,o))&&this._emitEnterLeaveWalk(e,r,o,!0,i)),s.overPath&&this._releasePath(s.overPath),s.overPath=r?this._capturePath(r):null}}this._forwardToPick(e,t,r);return}case"pointerup":{let r=this._currentPick3D,s=r?this._capturePath(r):null,o=!1;this._writeFields(e,r,r),r&&(o=this._emit3DChain(e,t,r,s)),this._reconcileRelease(e,s,!0),s&&this._releasePath(s),o&&this._stopViewPropagation(e);return}case"pointerupoutside":this._writeFields(e,null,null),this._reconcileRelease(e,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{let r=this._pointerRecords.get(e.pointerId);if(r&&r.clickToken===e.nativeEvent){let s=r.clickTarget3D;if(this._writeFields(e,s,this._currentPick3D),!s)return;let o=e.detail;e.detail=r.clickDetail;let i;try{i=this._emit3DChain(e,t,s)}finally{e.detail=o}i&&this._stopViewPropagation(e);return}this._forwardToPick(e,t,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(e,t,this._currentPick3D);return;case"contextmenu":this._forwardToPick(e,t,this._currentPick3D);return}}_forwardToPick(t,e,r){this._writeFields(t,r,r),r&&this._emit3DChain(t,e,r)&&this._stopViewPropagation(t)}_reconcileRelease(t,e,r){let s=this._pointerRecords.get(t.pointerId);s&&(s.lastEventTime=t.timeStamp);let o=t.button??0,i=s?s.pressPathByButton[o]:null;if(!s||!i)return;let n=Xr(i);s.pressPathByButton[o]=null,s.heldPressCount--,this._releasePath(i);let a=n;n&&(e===null||!e.includes(n))&&(a=this._emitUpOutsideWalk(t,n,e)),r?(s.clickTarget3D=a,s.clickDetail=a?this._countClick(t.pointerId,o,a):0,s.clickToken=t.nativeEvent):s.heldPressCount===0&&this._freePointerRecord(t.pointerId,s)}_emitUpOutsideWalk(t,e,r){let s=t.pointerType,o=null,i="";s==="touch"?(o="touchendoutside",i="ontouchendoutside"):(s==="mouse"||s==="pen")&&(o=t.button===2?"rightupoutside":"mouseupoutside",i=t.button===2?"onrightupoutside":"onmouseupoutside");let n=De(t),a=t,c=a.type,h=t.target,u=t.currentTarget,l=n.target,d=n.currentTarget,m=t.path,f=t.eventPhase,p=t.propagationStopped,x=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Yr,t.target=e,n.target=e;let _=e;try{for(;_&&(r===null||!r.includes(_));)_.isInteractive()&&(t.currentTarget=_,n.currentTarget=_,a.type="pointerupoutside",pe(_,"onpointerupoutside")?.call(_,t),he(_,"pointerupoutside",t),o&&(a.type=o,pe(_,i)?.call(_,t),he(_,o,t))),_=_.parent}finally{a.type=c,t.target=h,t.currentTarget=u,n.target=l,n.currentTarget=d,t.path=m,t.eventPhase=f,t.propagationStopped=p,t.propagationImmediatelyStopped=x}return _}_isInChain(t,e){let r=e;for(;r;){if(r===t)return!0;r=r.parent}return!1}_countClick(t,e,r){let s=performance.now(),o=this._clickHistories.get(t);o||(this._sweepClickHistories(s),o=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(t,o)),o.lastClickTime=s;let i=o.byButton[e];return i||(i=o.byButton[e]={clickCount:0,target:null,timeStamp:0}),i.target===r&&s-i.timeStamp<In?i.clickCount++:i.clickCount=1,i.target=r,i.timeStamp=s,i.clickCount}_sweepClickHistories(t){for(let[e,r]of this._clickHistories)if(t-r.lastClickTime>=In){let s=r.byButton;for(let o=0;o<s.length;o++){let i=s[o];i&&(i.clickCount=0,i.target=null,i.timeStamp=0)}this._clickHistoryPool.push(r),this._clickHistories.delete(e)}}_stopViewPropagation(t){t.propagationStopped=!0,t.propagationImmediatelyStopped=!0}_getPointerRecord(t,e){let r=this._pointerRecords.get(t);return r||(this._sweepStaleRecords(e),r=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:Qe},this._pointerRecords.set(t,r)),r.lastEventTime=e,r}_sweepStaleRecords(t){for(let[e,r]of this._pointerRecords)t-r.lastEventTime>=zc&&this._freePointerRecord(e,r)}_freePointerRecord(t,e){this._pointerRecords.delete(t);let r=e.pressPathByButton;for(let s=0;s<r.length;s++){let o=r[s];o&&(this._releasePath(o),r[s]=null)}e.heldPressCount=0,e.overPath&&(this._releasePath(e.overPath),e.overPath=null),e.clickTarget3D=null,e.clickDetail=0,e.clickToken=Qe,this._recordPool.push(e)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(t){t.length=0,this._pathPool.push(t)}_capturePath(t){let e=this._acquirePath(),r=t;for(;r;)e.push(r),r=r.parent;return e.reverse(),e}_writeFields(t,e,r){let s=De(t);r!==null&&wn(this._lastHit,s.hit),s.hasHit=r!==null,s.target=e,s.token=t.nativeEvent}_emit3DChain(t,e,r,s){let o=De(t),i=t,n=i.type,a=t.target,c=t.currentTarget,h=o.currentTarget,u=t.path,l=t.eventPhase,d=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,i.type=e,t.target=r;let{onKey:f,captureKey:p}=kn[e],x=s==null,_=s??this._capturePath(r);t.path=_;let v=!1;try{t.eventPhase=Gc;for(let b=0,y=_.length-1;b<y;b++){let T=_[b];if(T.isInteractive()&&(t.currentTarget=T,o.currentTarget=T,pe(T,f)?.call(T,t),he(T,p,t),t.propagationStopped||t.propagationImmediatelyStopped)){v=!0;break}}if(!v&&r.isInteractive()&&(t.eventPhase=Bn,t.currentTarget=r,o.currentTarget=r,pe(r,f)?.call(r,t),he(r,p,t),he(r,e,t),(t.propagationStopped||t.propagationImmediatelyStopped)&&(v=!0)),!v){t.eventPhase=Yr;for(let b=_.length-2;b>=0;b--){let y=_[b];if(y.isInteractive()&&(t.currentTarget=y,o.currentTarget=y,pe(y,f)?.call(y,t),he(y,e,t),t.propagationStopped||t.propagationImmediatelyStopped)){v=!0;break}}}}finally{x&&this._releasePath(_),i.type=n,t.target=a,t.currentTarget=c,o.currentTarget=h,t.path=u,t.eventPhase=l,t.propagationStopped=d,t.propagationImmediatelyStopped=m}return v}_emitEnterLeaveWalk(t,e,r,s,o){let i=s?"pointerenter":"pointerleave",n=s?"pointerentercapture":"pointerleavecapture",a=s?"onpointerenter":"onpointerleave",c=s?"mouseenter":"mouseleave",h=s?"mouseentercapture":"mouseleavecapture",u=s?"onmouseenter":"onmouseleave",l=De(t),d=t,m=d.type,f=t.target,p=t.currentTarget,x=t.path,_=t.eventPhase,v=t.propagationStopped,b=t.propagationImmediatelyStopped,y=l.target,T=l.currentTarget;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Bn;let w=e;try{for(;w&&(s?w!==r:!this._isInChain(w,r));)w.isInteractive()&&(l.target=w,l.currentTarget=w,t.target=w,t.currentTarget=w,d.type=i,pe(w,a)?.call(w,t),he(w,n,t),he(w,i,t),o&&(d.type=c,pe(w,u)?.call(w,t),he(w,h,t),he(w,c,t))),w=w.parent}finally{l.target=y,l.currentTarget=T,d.type=m,t.target=f,t.currentTarget=p,t.path=x,t.eventPhase=_,t.propagationStopped=v,t.propagationImmediatelyStopped=b}}_dispatchGlobalMove(t){if(!this.enableGlobalMoveEvents)return;let e=this._interactiveList;if(e.length===0)return;let r=this._movePickToken===t.nativeEvent?this._movePick3D:null;this._writeFields(t,r,r);let s=De(t),o=t.pointerType,i=null,n="";o==="touch"?(i="globaltouchmove",n="onglobaltouchmove"):(o==="mouse"||o==="pen")&&(i="globalmousemove",n="onglobalmousemove");let a=t,c=a.type,h=t.currentTarget,u=s.currentTarget,l=t.eventPhase,d=t.propagationStopped,m=t.propagationImmediatelyStopped;t.propagationStopped=!1,t.propagationImmediatelyStopped=!1,t.eventPhase=Yr;try{for(let f=0;f<e.length;f++){let p=e[f],x=p._events;x.globalpointermove===void 0&&!p.onglobalpointermove&&(i===null||x[i]===void 0&&!pe(p,n))||p.isInteractive()&&p._worldVisible!==0&&this._resolvePickTarget(p)&&(t.currentTarget=p,s.currentTarget=p,a.type="globalpointermove",pe(p,"onglobalpointermove")?.call(p,t),he(p,"globalpointermove",t),i&&(a.type=i,pe(p,n)?.call(p,t),he(p,i,t)))}}finally{a.type=c,t.currentTarget=h,s.currentTarget=u,t.eventPhase=l,t.propagationStopped=d,t.propagationImmediatelyStopped=m}}};function ht(t){let e=!1,r=t.parent;for(;r;){let s=r._eventMode;if(s==="none"||!r._interactiveChildren)return 0;(s==="static"||s==="dynamic")&&(e=!0),r=r.parent}return e?2:1}function Zr(t,e,r){let s=t.children;for(let o=0;o<s.length;o++){let i=s[o],n=i._eventMode;if(n==="none")continue;let a=n==="static"||n==="dynamic";(a||n==="auto"||r&&i._hasPickVolume())&&e._addInteractive(i),i._interactiveChildren&&Zr(i,e,r||a)}}function Jr(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s];o._pickIndex!==-1&&e._removeInteractive(o),o._eventMode!=="none"&&o._interactiveChildren&&Jr(o,e)}}function Mn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._hasPickVolume()&&e._addInteractive(o),o._interactiveChildren&&Mn(o,e)))}}function Fn(t,e){let r=t.children;for(let s=0;s<r.length;s++){let o=r[s],i=o._eventMode;i!=="none"&&(i==="static"||i==="dynamic"||(i!=="auto"&&o._pickIndex!==-1&&e._removeInteractive(o),o._interactiveChildren&&Fn(o,e)))}}var En={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(t){let e=this._eventMode??"passive";if(this._eventMode=t,!this._view3d||t===e)return;let r=this._view3d.events,s=e==="dynamic",o=-1,i=!1;t!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(o=ht(this),o!==0&&(i=this._isPickCandidate()||o===2));let n=this._pickIndex!==-1;i!==n?i?r._addInteractive(this):r._removeInteractive(this,s):n&&s!==(t==="dynamic")&&r._changeDynamicCount(t==="dynamic"?1:-1);let a=e==="static"||e==="dynamic",c=t==="static"||t==="dynamic",h=e==="none"||!this._interactiveChildren,u=t==="none"||!this._interactiveChildren;a===c&&h===u||h&&u||this.children.length===0||(o===-1&&(o=ht(this)),o!==0&&(u?Jr(this,r):h?Zr(this,r,c||o===2):o!==2&&(c?Mn(this,r):Fn(this,r))))},get interactive(){return this.isInteractive()},set interactive(t){this.eventMode=t?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(t){let e=this._interactiveChildren;if(this._interactiveChildren=t,!this._view3d||t===e||this.children.length===0||this._eventMode==="none")return;let r=ht(this);if(r===0)return;let s=this._view3d.events;t?Zr(this,s,this.isInteractive()||r===2):Jr(this,s)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(t){let e=this._hitVolumeInput!==null;this._hitVolumeInput=t,this._hitVolumeResolved=Yt(this,t),this._view3d&&(e!==(t!==null)&&(this._view3d.events._clipVolumeCount+=t!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&ht(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new q,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var Ln={containsPoint(t){return this.events._containsPoint(t.x,t.y)},get cursor(){return this.events._cursor},set cursor(t){this.events._cursor=t},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(t){t!==this.events._hitAreaProxy&&(this.events._hitAreaShape=t??null)},raycast(t,e){return this.events._raycast(t,e)}};function es(t,e){return Number.isFinite(t)?Math.max(e,Math.floor(t)):e}var Ct=class fr extends ${static defaultOptions={...$.defaultOptions,width:1,height:1,widthSegments:1,heightSegments:1,flipV:!1};static _spriteQuad=null;static get spriteQuad(){return fr._spriteQuad??=(()=>{let e=new fr({flipV:!0});return e.destroy=Ot,e})()}constructor(e={}){let r={...fr.defaultOptions,...e},{width:s,height:o,flipV:i}=r,n=es(r.widthSegments,1),a=es(r.heightSegments,1),c=(n+1)*(a+1),h=n*a*2,u=new Float32Array(c*3),l=new Float32Array(c*3),d=new Float32Array(c*2),m=c>65536?new Uint32Array(h*3):new Uint16Array(h*3),f=s*.5,p=o*.5,x=1/n,_=1/a,v=0,b=0,y=0;for(let M=0;M<=a;++M){let B=M*_;for(let g=0;g<=n;++g){let C=g*x;u[v++]=C*s-f,u[v++]=B*o-p,u[v++]=0,l[b++]=0,l[b++]=0,l[b++]=1,d[y++]=C,d[y++]=i?1-B:B}}let T=n+1,w=0;for(let M=0;M<a;++M){let B=(M+0)*T,g=(M+1)*T;for(let C=0;C<n;++C){let S=B+C,k=g+C;m[w++]=S,m[w++]=S+1,m[w++]=k,m[w++]=k,m[w++]=S+1,m[w++]=k+1}}super({...r,positions:u,normals:l,uvs:d,indices:m})}};var An={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxClip:"vec4<f32>",uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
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
`}},On={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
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
`}},Vn={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},Nn={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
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
`}},zn={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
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
`}},Un={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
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
`}};var qn={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},Gn=new WeakMap,Hc=0;function qc(t,e){let r=Gn.get(t);if(r)return r;let s=Object.create(null);if(e)for(let o in e.uniformStructures)s[o]=e.uniformStructures[o].type;return r={name:`effectFragment:${Hc++}`,bindings:{fx:s},gpu:{header:t.gpu},gl:{header:t.gl}},Gn.set(t,r),r}function Kc(t,e){let r={};t!==null&&Object.keys(t.uniformStructures).length>0&&(r.fx=t),e.color&&(r.uTexture=Y.WHITE.source,r.uTextureSampler=new Tr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.color2&&(r.uTexture2=Y.WHITE.source,r.uTexture2Sampler=new Tr({scaleMode:"linear",addressMode:"clamp-to-edge"})),e.depth&&(r.uFxDepthTexture=Kt);let s=new st(r);return{group:s,color:e.color?{group:s,slot:"uTexture"}:null,color2:e.color2?{group:s,slot:"uTexture2"}:null,depth:e.depth?{group:s,slot:"uFxDepthTexture"}:null}}var Hn=[0,0,1,1],Se=class extends le{_fragment;_uniforms;_reads;_writes;_extraBits;_isWebGL;_state;_fxBindGroup;_fxhBindGroup;_fxhUniforms;_colorBinding;_color2Binding;_depthBinding;_shader=null;_destroyed=!1;constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:A.NONE}),this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;let e=new Ut;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;let r=Kc(this._uniforms,this._reads);this._fxBindGroup=r.group,this._colorBinding=r.color,this._color2Binding=r.color2,this._depthBinding=r.depth,this._fxhUniforms=new Re({uFxClip:{value:new Float32Array(4),type:"vec4<f32>"},uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(Hn),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(Hn),type:"vec4<f32>"}}),this._fxhBindGroup=new st({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=je(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,this.pipe.renderGeometry(qs(),this._shader,this._state)}_updateHeaderUniforms(t){let e=t.view3d.camera,r=je(e).projection.elements,s=this._fxhUniforms.uniforms.uFxClip;s[0]=e.near,s[1]=e.far,s[2]=r[0],s[3]=this._isWebGL?r[5]:-r[5];let o=this._fxhUniforms.uniforms.uFxTexel;o[0]=1/t.activeViewport.width,o[1]=1/t.activeViewport.height;let i=t.renderer.renderTarget.isFrontFaceInverted();o[2]=(this._isWebGL?0:1)^(i!==t.defaultFrontFaceInverted?1:0),o[3]=t.activeViewport.width/t.viewport.width;let n=t.view3d._graph;this._reads.color&&n._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&n._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){let t=[An];this._reads.color&&t.push(On),this._reads.color2&&t.push(Vn),this._reads.depth&&t.push(this._isWebGL?zn:Nn),t.push(qc(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compilePassShader(t,Un)}destroy(){this._destroyed||(this._destroyed=!0,this._shader?.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}};var Kn=class extends Se{constructor(t){super({renderer:t.renderer,label:"output",fragment:qn,reads:{color:t.source},writes:t.writes??null,extraBits:co(t.toneMapping)})}};var Wn=class{enabled;requiredOutputs;constructor(t={}){this.enabled=t.enabled??!0}destroy(){}};var $n=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/,Dt=class extends Wn{stage;inputMips=!1;fragment;uniforms=null;constructor(t={}){super(t),this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,r,s){t.uniforms[e][r]=s,t.update()}build(t,e){let r=this.fragment;if(!r)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);let s=$n.test(r.gpu)||$n.test(r.gl);t.addPass(new Se({renderer:e.renderer,label:this.constructor.name,fragment:r,uniforms:this.uniforms,reads:{color:e.input,depth:s?t.sceneDepth:void 0},writes:e.output}))}};var St=class extends U{batch;constructor(t){let{size:e,parent:r,cull:s,instanceData:o,...i}=W(t);super({label:"BatchedMesh3D",...i}),this.batch=new ur({size:e,renderData:this,instanceData:o}),this.batch.cull=s??"off",r?.addChild(this)}get items(){return this.batch.items}get cull(){return this.batch.cull}set cull(t){this.batch.cull=t}get size(){return this.batch.items.length}setMatrixAt(t,e){this.batch.setMatrixAt(t,e)}get matrices(){return this.batch.matrices}setInstanceDataAt(t,e,r,s,o,i){this.batch.setInstanceDataAt(t,e,r,s,o,i)}get instanceData(){return this.batch.instanceData}setGeometryAt(t,e){this.batch.setGeometryAt(t,e)}setMaterialAt(t,e){this.batch.setMaterialAt(t,e)}setVisibleAt(t,e){this.batch.setVisibleAt(t,e)}getVisibleAt(t){return this.batch.getVisibleAt(t)}setPassesAt(t,e){this.batch.setPassesAt(t,e)}invalidate(t){this.batch.invalidate(t)}unload(){if(this.destroyed)return;super.unload();let t=new Set,e=this.batch.items;for(let r=0;r<e.length;r++){let s=e[r].geometry;s&&(t.has(s)||(t.add(s),s.unload()),this.batch.invalidate(r))}this.batch.unload()}destroy(t){if(this.destroyed)return;super.destroy(t);let e=Le(t,"geometry"),r=Le(t,"material");if(e||r){let s=new Set,o=new Set;for(let i of this.batch.items)e&&i.geometry&&!s.has(i.geometry)&&(s.add(i.geometry),i.geometry.destroy(!0)),r&&i.material&&!o.has(i.material)&&(o.add(i.material),i.material.destroy(t))}this.batch.destroy()}};var pr=class Ge extends U{static defaultOptions={mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null};projection=new q;view=new q;viewProjection=new q;frustum=new eo;cullFrustum=this.frustum;mode;fov=0;zoom=0;near=0;far=0;orthographicSize=0;clippingPlane;renderTexture;_cameraData=null;viewport=new rt(0,0,1,1);jitter=new Et;_lookAtForwardIsPositiveZ=!1;constructor(e={}){let{mode:r,fov:s,zoom:o,near:i,far:n,orthographicSize:a,clippingPlane:c,renderTexture:h,...u}={...Ge.defaultOptions,...W(e)};super({label:"Camera3D",...u}),this.mode=r,this.fov=s,this.zoom=o,this.near=i,this.far=n,this.orthographicSize=a,this.clippingPlane=c??null,this.renderTexture=h??null}usePerspective(e=Ge.defaultOptions.fov,r=Ge.defaultOptions.near,s=Ge.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=r,this.far=s}useOrthographic(e=Ge.defaultOptions.orthographicSize,r=Ge.defaultOptions.near,s=Ge.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=r,this.far=s}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){this.destroyed||(this._cameraData?.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,r){if(this.mode==="perspective")r.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{let s=this.orthographicSize/this.zoom;r.makeOrthographic(-s,s,s/e,-s/e,this.near,this.far)}return r}_tanHalfFovY(){return Math.tan(this.fov*Ft/2)/this.zoom}};var Ie=class extends U{get color(){return this._color}set color(t){this._color.setValue(t)}intensity=0;castShadow=!1;get canCastShadow(){return this.castShadow}shadow;_lookAtForwardIsPositiveZ=!1;_color;_gpuShadowData=null;_shadowDataIndex=-1;_shadowRefreshRequested=!0;_autoShadowBounds=null;_autoShadowBoundsFrozen=!1;constructor(t){let{color:e,intensity:r,castShadow:s,shadow:o,...i}=t;super(i),this._color=new de(e),this.intensity=r??1,this.castShadow=s??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},o&&(o.bounds!==void 0&&(this.shadow.bounds=o.bounds),o.cascades!==void 0&&(this.shadow.cascades=o.cascades),o.update!==void 0&&(this.shadow.update=o.update),o.maxDistance!==void 0&&(this.shadow.maxDistance=o.maxDistance),o.lambda!==void 0&&(this.shadow.lambda=o.lambda),o.bias!==void 0&&(this.shadow.bias=o.bias),o.normalBias!==void 0&&(this.shadow.normalBias=o.normalBias))}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}_releaseShadowState(){this._gpuShadowData&&(to(this._gpuShadowData),this._gpuShadowData=null)}destroy(t){this.destroyed||(this._releaseShadowState(),this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}};var He=class jn extends Ie{static defaultOptions={color:16777215,intensity:1,castShadow:!1};type="directional";constructor(e={}){super({label:"DirectionalLight",...jn.defaultOptions,...W(e)})}};var Yn=class Xn extends Ie{static defaultOptions={color:16777215,intensity:1,range:0,radius:.1};type="point";range=0;radius=.1;constructor(e={}){let{range:r,radius:s,...o}={...Xn.defaultOptions,...W(e)};super({label:"PointLight",...o}),this.range=r,this.radius=s,this.castShadow&&H("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}};var Qn=class Zn extends Ie{static defaultOptions={color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0};type="spot";range=0;radius=.1;coneAngle=0;penumbra=0;constructor(e={}){let{range:r,radius:s,coneAngle:o,penumbra:i,...n}={...Zn.defaultOptions,...W(e)};super({label:"SpotLight",...n}),this.range=r,this.radius=s,this.coneAngle=o,this.penumbra=i}};var ts=new q,Jn=0,ea=class ta{static defaultOptions={};nodeCount=0;jointCount=0;parent;joints;inverseBindMatrices;localPosition;localRotation;localScale;worldMatrix;dirty=!0;_bonePitIndex=-1;_bonePitTick=-1;_worldId=++Jn;_destroyed=!1;_labelToIndex;_bindShapeInverse;_nodeWorldMatrix;_containerBones=[];constructor(e){e={...ta.defaultOptions,...W(e)};let{parent:r,joints:s,inverseBindMatrices:o,labels:i,bindShapeMatrix:n}=e;this.nodeCount=r.length,this.jointCount=s.length,this.parent=r,this.joints=s,this.inverseBindMatrices=o,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*16),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++){this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;let c=a*16;this._nodeWorldMatrix[c+0]=1,this._nodeWorldMatrix[c+5]=1,this._nodeWorldMatrix[c+10]=1,this._nodeWorldMatrix[c+15]=1}if(i){this._labelToIndex=Object.create(null);for(let a=0;a<i.length;a++)this._labelToIndex[i[a]]=a}n&&(ts.fromArray(n).getInverse(ts,!0),this._bindShapeInverse=new Float32Array(ts.elements))}indexOf(e){let r=this._labelToIndex[e];if(r===void 0)throw new Error(`Unknown bone label: ${e}`);return r}setLocalTRS(e,r,s,o,i,n,a,c,h=1,u=1,l=1){let d=e*3;this.localPosition[d+0]=r,this.localPosition[d+1]=s,this.localPosition[d+2]=o;let m=e*4;this.localRotation[m+0]=i,this.localRotation[m+1]=n,this.localRotation[m+2]=a,this.localRotation[m+3]=c;let f=e*3;this.localScale[f+0]=h,this.localScale[f+1]=u,this.localScale[f+2]=l,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!!this.dirty){for(let e=0;e<this.nodeCount;e++){let r=this.parent[e];this._writeTRSToMat4(e,this._nodeWorldMatrix),r>=0?q.multiplyAffine(this._nodeWorldMatrix,e*16,this._nodeWorldMatrix,r*16,this._nodeWorldMatrix,e*16):this._bindShapeInverse!==void 0&&q.multiplyAffine(this._nodeWorldMatrix,e*16,this._bindShapeInverse,0,this._nodeWorldMatrix,e*16)}for(let e=0;e<this.jointCount;e++){let r=this.joints[e];q.multiplyAffineTo3x4(this.worldMatrix,e*12,this._nodeWorldMatrix,r*16,this.inverseBindMatrices,e*16)}this._worldId=++Jn,this.dirty=!1}}bindContainerBone(e,r){this._containerBones.push({boneIndex:e,src:r})}_syncContainerBones(){let e=this._containerBones;for(let r=0;r<e.length;r++){let{boneIndex:s,src:o}=e[r];o._localTransformDirty&&(o.updateLocalTransform(),o._localTransformDirty=!1);let i=o.localTransform.elements,n=o.quaternion,a=o.scale,c=s*3,h=s*4,u=this.localPosition,l=this.localRotation,d=this.localScale;(u[c]!==i[12]||u[c+1]!==i[13]||u[c+2]!==i[14]||l[h]!==Math.fround(n.x)||l[h+1]!==Math.fround(n.y)||l[h+2]!==Math.fround(n.z)||l[h+3]!==Math.fround(n.w)||d[c]!==Math.fround(a.x)||d[c+1]!==Math.fround(a.y)||d[c+2]!==Math.fround(a.z))&&(u[c]=i[12],u[c+1]=i[13],u[c+2]=i[14],l[h]=n.x,l[h+1]=n.y,l[h+2]=n.z,l[h+3]=n.w,d[c]=a.x,d[c+1]=a.y,d[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}_writeTRSToMat4(e,r){let s=e*3,o=e*4,i=e*3,n=e*16,a=this.localPosition[s+0],c=this.localPosition[s+1],h=this.localPosition[s+2],u=this.localRotation[o+0],l=this.localRotation[o+1],d=this.localRotation[o+2],m=this.localRotation[o+3],f=this.localScale[i+0],p=this.localScale[i+1],x=this.localScale[i+2],_=u+u,v=l+l,b=d+d,y=u*_,T=u*v,w=u*b,M=l*v,B=l*b,g=d*b,C=m*_,S=m*v,k=m*b;r[n+0]=(1-(M+g))*f,r[n+1]=(T+k)*f,r[n+2]=(w-S)*f,r[n+3]=0,r[n+4]=(T-k)*p,r[n+5]=(1-(y+g))*p,r[n+6]=(B+C)*p,r[n+7]=0,r[n+8]=(w+S)*x,r[n+9]=(B-C)*x,r[n+10]=(1-(y+M))*x,r[n+11]=0,r[n+12]=a,r[n+13]=c,r[n+14]=h,r[n+15]=1}};var Wc=new q,ra=new V,sa=new Ee,oa=new V;function na(t,e){if(t instanceof J)e.add(t.material);else if(t instanceof St){let s=t.batch.items;for(let o=0;o<s.length;o++)s[o].material&&e.add(s[o].material)}let r=t.children;for(let s=0;s<r.length;s++){let o=r[s];o instanceof ss||na(o,e)}}function ia(t,e){if(typeof e=="function"){let s=new Map;return t.map(o=>{let i=s.get(o);return i||s.set(o,i=e(o)),i})}if(Array.isArray(e))return t.map((s,o)=>e[o]??s);let r=e;return t.map(s=>s.label!==void 0&&r[s.label]||s)}var ss=class rs extends U{static defaultOptions={castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1};source;player;skeletons=[];cameras=[];_builtMeshes=[];_materials;constructor(e){e instanceof rr&&(e={source:e});let{source:r,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,hitVolume:c,width:h,height:u,depth:l,parent:d,materials:m,...f}={...rs.defaultOptions,...W(e)};super({label:"Model3D",...f}),this.source=r,m&&(this._materials=ia(r.materials,m));let p=r._descriptor,x=this.skeletons,_={nodeMap:{},detachedSkinnedNodes:new Map,castShadow:o,receiveShadow:i},{nodeMap:v,detachedSkinnedNodes:b}=_;if(p.skins&&p.skins.forEach(y=>{let T=new ea({parent:y.skeletonParent,joints:y.skeletonJoints,inverseBindMatrices:y.inverseBindMatrices,labels:y.skeletonLabels,bindShapeMatrix:y.bindShapeMatrix});if(x.push(T),!!y.skeletonNodes)for(let w=0;w<y.skeletonNodes.length;w++){let M=y.skeletonNodes[w],B=p.nodes?.[M];if(B){let g=B.position,C=B.rotation,S=B.scale;T.setLocalTRS(w,g?.[0]??0,g?.[1]??0,g?.[2]??0,C?.[0]??0,C?.[1]??0,C?.[2]??0,C?.[3]??1,S?.[0]??1,S?.[1]??1,S?.[2]??1)}v[M]={skeleton:T,boneIndex:w}}}),p.scenes&&p.scenes.length>0){let y=p.scenes[p.defaultScene??0];s&&(y=r.scene[s]||y),y.children&&y.children.forEach(T=>{let w=this._createNode(T,_);w.length&&this.addChild(...w)})}else if(p.nodes&&p.nodes.length>0){let y=this._createNode(0,_);y.length&&this.addChild(...y)}for(let[y,T]of b){let w=v[T];(w instanceof U?w:this).addChild(v[y])}if(p.skins)for(let y=0;y<p.skins.length;y++){let T=x[y],w=p.skins[y].skeletonNodes;if(w)for(let M=0;M<w.length;M++){let B=w[M];if(b.has(B))continue;let g=v[B];g instanceof U&&T.bindContainerBone(M,g)}}Object.keys(r.animations).length&&(this.player=new Co({target:this,animations:r.animations,nodeMap:v,autoUpdate:n,autoPlay:a})),c!==void 0&&(this.hitVolume=c),h!==void 0&&(this.width=h),u!==void 0&&(this.height=u),l!==void 0&&(this.depth=l),d?.addChild(this)}_createMesh(e,r){let s=this.source.geometries[e.geometry];if(!s)return new U;let o=e.materials||[],i=e.skin!==void 0?this.skeletons[e.skin]:void 0,n=s[0]?.morphTargetCount??0,a;n>0&&(a=new Float32Array(n),e.weights&&e.weights.length===n&&a.set(e.weights));let c=(u,l)=>{let d=o[l],m=new J({geometry:u,material:this.materials[d],skeleton:i,castShadow:r.castShadow,receiveShadow:r.receiveShadow,weights:a});return this._builtMeshes.push({mesh:m,index:d}),m};if(s.length===1)return c(s[0],0);let h=new U;return s.forEach((u,l)=>h.addChild(c(u,l))),a&&(h.weights=a),h}_createLight(e){let r=this.source._descriptor.lights?.[e.light];if(!r)return new U;let{type:s,color:o,intensity:i,range:n,coneAngle:a,penumbra:c}=r;return s===0?new He({color:o,intensity:i}):s===1?new Yn({color:o,intensity:i,range:n}):s===2?new Qn({color:o,intensity:i,range:n,coneAngle:a,penumbra:c}):new U}_createCamera(e){let r=this.source._descriptor.cameras?.[e.camera];if(!r)return new U;let{mode:s,fov:o,near:i,far:n,orthographicSize:a}=r,c=new pr({mode:s===1?"orthographic":"perspective",fov:o,near:i,far:n,orthographicSize:a});return this.cameras.push(c),c}_createNode(e,r){let s=this.source._descriptor,o=s.nodes?.[e];if(!o)return[];let i=o.children?.flatMap(h=>this._createNode(h,r))??[];if(o.isJoint)return i;let n;o.geometry!==void 0?n=this._createMesh(o,r):o.light!==void 0?n=this._createLight(o):o.camera!==void 0?n=this._createCamera(o):n=new U;let a=o.skin!==void 0?s.skins?.[o.skin]:void 0,c=a!==void 0&&o.geometry!==void 0;return c?a.bindShapeMatrix&&(Wc.fromArray(a.bindShapeMatrix).decompose(ra,sa,oa),n.position.copyFrom(ra),n.quaternion.copyFrom(sa),n.scale.copyFrom(oa)):(o.position&&n.position.fromArray(o.position),o.scale&&n.scale.fromArray(o.scale),o.rotation&&n.quaternion.fromArray(o.rotation)),o.label&&(n.label=o.label),o.visible===!1&&(n.visible=!1),i.length&&n.addChild(...i),r.nodeMap[e]=n,c?(r.detachedSkinnedNodes.set(e,a.parentNode??-1),[]):[n]}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&ia(this.source.materials,e);let r=this.materials;for(let{mesh:s,index:o}of this._builtMeshes){let i=s.parent;for(;i&&i!==this;)i=i.parent;i&&(s.material=r[o])}}static from(e,r){return new rs({...r,source:e})}unload(){super.unload();let e=new Set;na(this,e);for(let r of e)r.unload()}destroy(e){if(!this.destroyed){this.player?.destroy(),this.player=void 0;for(let r of this.skeletons)r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}};function aa(t,e){let r=e.passes?.filter(g=>g.enabled)??[],s=r.filter(g=>g.stage==="beforeOpaque"),o=r.filter(g=>g.stage==="afterOpaque"),i=r.filter(g=>g.stage==="afterTransparent"),n=r.filter(g=>g.stage==="beforeToneMapping"),a=r.filter(g=>g.stage==="afterToneMapping");$c(t,n,a);let c=n.length>0,h=e.toneMapping,u=c&&h!=="custom"?h:void 0,l=ks(e.passes??[],e.sceneOutputs),d=n.length+a.length,m=(e.composite??!1)||d>0||l.length>0,f=u||m&&d===0?["outputPass"]:[],p=[...n,...f,...a],x=p[0],_=x instanceof Dt&&x.inputMips,v=t.view.antialias&&l.every(g=>xn(t,g.format)),b=new ji({globalTextureBindings:e.globalTextureBindings,defaultColor:g=>g.defaultTarget.colorTexture,defaultDepth:g=>g.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:v,autoGenerateMipmaps:_,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:v,label:"sceneDepth"}:void 0,sceneOutputs:l}),y=b.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),T=b.createDepth({label:"opaqueDepthCopy"}),w={renderer:t,opaqueColor:y,opaqueDepth:T},M=jc(b,t);for(let g of s)g.build(b,w);b.addPass(new an({renderer:t,attachedOutputs:l})),b.addPass(new rn({renderer:t,attachedOutputs:l})),b.addPass(new cn({renderer:t,attachedOutputs:l}));for(let g of o)g.build(b,w);b.addPass(new on({renderer:t,opaqueDepthHandle:T})),b.addPass(new nn({renderer:t,opaqueColorHandle:y})),b.addPass(new ln({renderer:t,opaqueColorHandle:y,attachedOutputs:l})),b.addPass(new sn({renderer:t,opaqueColorHandle:y,opaqueDepthHandle:T})),b.addPass(new hn({renderer:t,attachedOutputs:l}));for(let g of i)g.build(b,w);let B=b.sceneColor;for(let g=0;g<p.length;g++){let C=p[g],S=p[g+1],k=S===void 0?null:b.createColor({autoGenerateMipmaps:S!=="outputPass"&&S.inputMips,format:u&&g>=n.length?"rgba8unorm":void 0,label:"effectChain"});C==="outputPass"?b.addPass(new Kn({renderer:t,source:B,toneMapping:u,writes:k})):C.build(b,{...w,input:B,output:k}),k&&(B=k)}return b.compile(),{graph:b,handles:{opaqueColor:y,opaqueDepth:T,shadowMap:M}}}function $c(t,e,r){for(let s of[...e,...r])if(!(s instanceof Dt))throw new Error(`${s.constructor.name}: the '${s.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);e.length>0&&Ws(t,`View3D, for the float scene that ${e[0].constructor.name} reads`)}function jc(t,e){let r,s=t.importDepth(()=>r.renderTarget.depthStencilTexture);return r=e.renderPipes.view3d.createShadowPass({shadowMapHandle:s}),t.addPass(r),s}var Yc=new oe,Xc=new Q;function os(t,e,r){let{center:s,radius:o}=Xc.setFromBox(e.getLocalBounds(Yc)),i=o>0?o:1,n=t._tanHalfFovY(),a=Math.atan(n),c=Math.atan(n*r),h=i/Math.sin(Math.min(c,a));t.near=h/100,t.far=h*100,t.position.set(s.x,s.y,s.z+h)}var ca=class{items=[];count=0;_freeList=new Uint32Array(1024);_freeCount=0;_uidToIndex=new Map;add(t){let e;this._freeCount>0?e=this._freeList[--this._freeCount]:e=this.count++,this.items[e]=t,this._uidToIndex.set(t.uid,e)}remove(t){let e=this._uidToIndex.get(t.uid);if(e!==void 0){if(this.items[e]=null,this._uidToIndex.delete(t.uid),this._freeCount>=this._freeList.length){let r=new Uint32Array(this._freeList.length*2);r.set(this._freeList),this._freeList=r}this._freeList[this._freeCount++]=e}}getIndex(t){return this._uidToIndex.get(t.uid)??-1}};var Qc={linear:pn,exponential:fn,exp2:mn},Zc=-1,la=new Lt,ut=new Et,dt=new q,Be=new q,ge=new V,Jc=new Xe,It=class is extends gs{static defaultOptions={width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1};allowChildren=!1;renderPipeId="view3d";batched=!1;root;events;_camera;_anchor=new ms({_onUpdate:()=>this.onViewUpdate()});_width=0;_height=0;autoResize;_frameOnResize=!1;_userOnRender=null;_onRender=e=>{this.autoResize&&this._resize(e.screen.width,e.screen.height),this._userOnRender?.(e)};get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}lights=[];shadowQuality;_shadowFilter="pcf";exposure=1;_background=null;_toneMapping="none";_toneMappingBit=$t.none;_fog=null;_fogBit=null;_environment=null;_envBit=$r;_meshSlots=new ca;meshes=new it("_allMeshIndex");_skinnedMeshes=new it("_skinnedMeshIndex");_morphedMeshes=new it("_morphedMeshIndex");_sceneBatch=new ur({items:this._meshSlots.items});_meshBatches=[this._sceneBatch];_meshBatchesDirtyId=0;passByBit=Object.create(null);_dirtyHookBits=0;_graph;_passesInitialized=!1;_graphGlobalData=null;_buildGraph;_composite;_compositeRequested=!1;_passes=[];_passesEnabledKey=0;_lightDataList=new Hi;_shadowDataList=new _n;_hasShadows=!1;_bonePit=new Vi;_lastBonePitBufferVersion=0;_lastAtlasBufferVersion=0;_childrenToUpdate=Object.create(null);_renderablesToUpdate={list:[],index:0};_updateTick=0;constructor(e={}){super({});let{root:r,camera:s,width:o,height:i,anchor:n,shadowQuality:a,shadowFilter:c,environment:h,background:u,toneMapping:l,exposure:d,fog:m,cull:f,composite:p,resolution:x,graph:_,passes:v,parent:b,autoResize:y,...T}={...is.defaultOptions,...W(e)};this.events=new Rn(this),this.shadowQuality=a,this._shadowFilter=c,this.environment=h??null,this.background=u??null,this._toneMapping=l,this.exposure=d,this._composite=p??!1,this.resolution=x??"inherit",this._buildGraph=_,v&&(this._passes=v.slice()),m&&(this.fog=m),this.anchor=n,this._width=o,this._height=i,this.autoResize=y,this.root=r??new U,this._attach(this.root),this._sceneBatch.cull=f??"gpu",this.camera=s??new pr,Object.assign(this,T),b?.addChild(this)}static from(e,r={}){let{scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:c,light:h,...u}=r,l=new ss({source:e,scene:s,castShadow:o,receiveShadow:i,autoUpdate:n,autoPlay:a,materials:c}),d=u.camera??l.cameras[0],m=new is({...u,root:l,camera:d});return d||(m.autoResize?m._frameOnResize=!0:os(m.camera,l,m.width/m.height)),h!==!1&&!m.lights.length&&m.camera.addChild(new He),m}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,r){this.autoResize=!1,typeof e=="object"&&(r=e.height??e.width,e=e.width),this._resize(e,r??e)}_resize(e,r){e===this._width&&r===this._height||(this._width=e,this._height=r,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,os(this._camera,this.root,e/r)))}getSize(e){return e||={},e.width=this._width,e.height=this._height,e}worldToScreen(e,r,s=!1){let o=this._camera;if(o.getGlobalTransform(Be,s),Be.getInverse(Be),ge.copyFrom(e).applyAffineMatrix4(Be),o.mode==="perspective"&&ge.z>=0)return null;let i=this._width,n=this._height,{x:a,y:c,width:h,height:u}=o.viewport,l=h*i,d=u*n;return!(l>0)||!(d>0)?(ve("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(o.computeProjection(l/d,dt),ge.applyMatrix4(dt),ut.x=(a-this._anchor.x)*i+(ge.x*.5+.5)*l,ut.y=(c-this._anchor.y)*n+(.5-ge.y*.5)*d,this.getGlobalTransform(la,s).apply(ut,r))}screenToRay(e,r=new Xe,s=!1){let o=this._camera,i=this._width,n=this._height,{x:a,y:c,width:h,height:u}=o.viewport,l=h*i,d=u*n;if(!(l>0)||!(d>0))return ve("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),r.origin.set(0),r.direction.set(0),r;this.getGlobalTransform(la,s).applyInverse(e,ut);let m=(ut.x-(a-this._anchor.x)*i)/l*2-1,f=1-(ut.y-(c-this._anchor.y)*n)/d*2;return o.computeProjection(l/d,dt),dt.getInverse(dt),ge.set(m,f,Zc).applyMatrix4(dt),o.getGlobalTransform(Be,s),o.mode==="perspective"?(Be.extractPosition(r.origin),ge.applyAffineMatrix4(Be),r.direction.copyFrom(ge).subtract(r.origin).normalize()):(ge.z=0,ge.applyAffineMatrix4(Be,r.origin),r.direction.set(0,0,-1).transformDirection(Be)),r}screenToWorld(e,r,s,o=!1){let i=this.screenToRay(e,Jc,o);return typeof r=="number"?i.at(r,s):i.intersectPlane(r,s)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=$t[e],this._invalidateMaterialShaders()}}get cull(){return this._sceneBatch.cull}set cull(e){this._sceneBatch.cull=e}resolution;get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._invalidateMaterialShaders())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;let r=e?Qc[e.type??"linear"]:null;r!==this._fogBit&&(this._fogBit=r,this._invalidateMaterialShaders())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let r=0;r<this._passes.length;r++)this._passes[r].enabled&&(e|=1<<(r&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._invalidateMaterialShaders()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;let r=e===null?$r:e instanceof ye?un:dn;r!==this._envBit&&(this._envBit=r,this._invalidateMaterialShaders())}get background(){return this._background}set background(e){this._background=e===null||e instanceof ye||typeof e=="object"&&"skyColor"in e?e:de.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;let e=this.lights,r=0;for(let s=0;s<e.length;s++){let o=e[s];if(!(!o._worldVisible||o.type==="ambient")){if(r>=32)return;if(r++,!!o.canCastShadow){this._hasShadows=!0,this._invalidateMaterialShaders();return}}}}_invalidateMaterialShaders(){let e=this.meshes.items;for(let r=0;r<e.length;r++)e[r]._markBatchDirty();for(let r=1;r<this._meshBatches.length;r++){let s=this._meshBatches[r],o=s.items;for(let i=0;i<o.length;i++)o[i]._batchDirty=!0;if(s._dirtyIndices){for(let i=0;i<o.length;i++)s._dirtyIndices[i]=i;s._dirtyCount=o.length}}}_onRenderableUpdate(e){let r=this._renderablesToUpdate;r.list[r.index++]=e}updateBounds(){let e=this._bounds,r=this._width,s=this._height,{x:o,y:i}=this._anchor;e.minX=-o*r,e.maxX=e.minX+r,e.minY=-i*s,e.maxY=e.minY+s}_attach(e,r=ht(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);let s=e._eventMode,o=s==="none"||!e._interactiveChildren||r===0?0:s==="static"||s==="dynamic"?2:r,i=e.children;for(let n=0;n<i.length;n++)this._attach(i[n],o);e instanceof St?(this._meshBatches.push(e.batch),this._meshBatchesDirtyId++):e instanceof J?(this._meshSlots.add(e),this.meshes.add(e),e.skeleton&&this._skinnedMeshes.add(e),e._morph&&this._morphedMeshes.add(e),e.geometry._meshes.add(e),e.material._meshes.add(e),e._markBatchDirty()):e instanceof Ie&&this.lights.push(e),r!==0&&(e._isPickCandidate()||r===2&&s!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){let r=e.children;for(let s=0;s<r.length;s++)this._detach(r[s]);if(e instanceof St){let s=this._meshBatches.indexOf(e.batch);s>0&&(this._meshBatches.splice(s,1),this._meshBatchesDirtyId++)}else if(e instanceof J){let s=this._meshSlots.getIndex(e);this._sceneBatch.setPassesAt(s,0),this._meshSlots.remove(e),this.meshes.remove(e),this._sceneBatch.storeBuffer.remove(e),e.geometry._meshes.remove(e),e.material._meshes.remove(e),e.didRenderableUpdate=!1,e._lastWorldVisible=1,e._lastBonePitIndex=-1,e.skeleton&&this._skinnedMeshes.remove(e),e._morph&&(this._morphedMeshes.remove(e),e._morph._store?.freeSlot(e._morph))}else if(e instanceof Ie){let s=this.lights.indexOf(e);s>-1&&this.lights.splice(s,1),e._releaseShadowState()}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let r=this._childrenToUpdate[e._relativeSceneDepth];r||(r=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),r.list[r.index++]=e}_invalidateDrawCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateDrawCaches()}_invalidateBundleCaches(){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].invalidateBundleCaches()}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,r){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,r){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,r){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,r){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,r){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,r,s){let o=this.resolution==="inherit"?s:this.resolution,i=this._composite||o!==s;if(this._passesInitialized){let n=this._passes.length>0&&this._passesEnabledKey!==this._computePassesKey(),a=i!==this._compositeRequested&&!(i&&this._graph.sceneColor!==this._graph.defaultColor);(n||a)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==r)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=r;let n={composite:i,passes:this._passes,toneMapping:this._toneMapping,globalTextureBindings:r.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,n):aa(e,n).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:$t[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=i;for(let a in this.passByBit)delete this.passByBit[a];this._dirtyHookBits=0;for(let a of this._graph.passes){let c=a;if(c.bit===A.NONE)continue;let h=this.passByBit[c.bit];if(c.camera){if(h)continue}else if(h&&!h.camera)throw new Error(`Render pass "${c.name}" is used twice in this view; give the second one a camera.`);this.passByBit[c.bit]=c,this._dirtyHookBits|=c.bit}for(let a of this._graph.passes){let c=a;if(!(c.bit===A.NONE||!c.descriptor)&&this.passByBit[c.bit]!==c)throw new Error(`Render pass "${c.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?s:o}unload(){if(!this.destroyed){for(let e=0;e<this._meshBatches.length;e++)this._meshBatches[e].unload();for(let e=0;e<this.lights.length;e++){let r=this.lights[e];r._gpuShadowData&&(r._releaseShadowState(),r.refreshShadows())}this._bonePit.unload(),this._passesInitialized&&this._teardownGraph(),super.unload()}}destroy(e){if(this.destroyed)return;this.unload();let r=this.root;r instanceof J&&!r.destroyed&&(r.geometry._meshes.remove(r),r.material._meshes.remove(r),r.didRenderableUpdate=!1),Le(e,"children")?this.root.destroy(e):(this.root.removeChildren(0,this.root.children.length),this.root._view3d=null),this._passesInitialized&&this._graph&&this._graph.destroy(),this._bonePit.destroy();let s=this._morphedMeshes.items;for(let o=0;o<s.length;o++){let i=s[o]._morph;i._store?.freeSlot(i)}this._sceneBatch.destroy(),this._meshSlots.items.length=0,this._meshSlots.count=0,this.meshes=null,this._skinnedMeshes=null,this._morphedMeshes=null,this._childrenToUpdate=null,this._renderablesToUpdate=null,this.events.destroy(),this.passByBit=null,this._dirtyHookBits=0,super.destroy(e),this.lights=null,this._meshBatches=null}};function ha(){_t.push({type:"mat4x4<f32>",test:t=>t.value.elements?.length===16,uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),_t.push({type:"mat3x3<f32>",test:t=>t.value.elements?.length===9,uniform:`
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
    `}),_t.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.size===1&&t.value.x!==void 0,uniform:`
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
    `}),_t.push({type:"vec3<f32>",test:t=>t.type==="vec3<f32>"&&t.value.r!==void 0&&t.value.g!==void 0&&t.value.b!==void 0,uniform:`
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
    `})}We.add(gi,pi,Po,bi);We.mixin(U,En);We.mixin(It,Ln);var el=[{extension:{type:ue.WebGLLoader,name:"pixijs-3d"},load:()=>import("./init-VLKOH4J5.js")},{extension:{type:ue.WebGPULoader,name:"pixijs-3d"},load:()=>import("./init-KFGZVANN.js")}];ha();We.add(...el);var tl={gpu:`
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
`},rl={gpu:`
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
`},sl={gpu:`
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
`},ol={gpu:`
fn effect(uv: vec2<f32>) -> vec4<f32> {
  let base = sampleColor(uv);
  return vec4<f32>(base.rgb + sampleColor2(uv).rgb * fx.uBloomCombine.x, base.a);
}
`,gl:`
vec4 effect(vec2 uv) {
  vec4 base = sampleColor(uv);
  return vec4(base.rgb + sampleColor2(uv).rgb * uBloomCombine.x, base.a);
}
`},ns=class ua extends Dt{static defaultOptions={threshold:1,intensity:1,radius:.6,levels:5,resolution:.5};levels=0;resolution=0;_brightUniforms=new Re({uBloom:{value:new Float32Array(4),type:"vec4<f32>"}});_upUniforms=new Re({uBloomUp:{value:new Float32Array(4),type:"vec4<f32>"}});_combineUniforms=new Re({uBloomCombine:{value:new Float32Array(4),type:"vec4<f32>"}});constructor(e={}){let{threshold:r,intensity:s,radius:o,levels:i,resolution:n,...a}={...ua.defaultOptions,...W(e)};super(a),this.levels=Math.max(1,Math.round(i)),this.resolution=n,this.threshold=r,this.intensity=s,this.radius=o}build(e,r){let s=e.sceneIsLinear?$s(r.renderer):void 0,o=[];for(let i=0;i<this.levels;i++)o.push(e.createColor({resolution:this.resolution/2**i,format:s,label:`bloomLevel${i}`}));e.addPass(new Se({renderer:r.renderer,label:"bloom:bright",fragment:tl,uniforms:this._brightUniforms,reads:{color:r.input},writes:o[0]}));for(let i=1;i<this.levels;i++)e.addPass(new Se({renderer:r.renderer,label:`bloom:down${i}`,fragment:rl,reads:{color:o[i-1]},writes:o[i]}));for(let i=this.levels-2;i>=0;i--)e.addPass(new Se({renderer:r.renderer,label:`bloom:up${i}`,fragment:sl,uniforms:this._upUniforms,reads:{color:o[i+1]},writes:o[i],blendMode:"normal"}));e.addPass(new Se({renderer:r.renderer,label:"bloom:combine",fragment:ol,uniforms:this._combineUniforms,reads:{color:r.input,color2:o[0]},writes:r.output}))}get threshold(){return this._brightUniforms.uniforms.uBloom[0]}set threshold(e){this.writeLane(this._brightUniforms,"uBloom",0,e),this.writeLane(this._brightUniforms,"uBloom",1,e*.5)}get intensity(){return this._combineUniforms.uniforms.uBloomCombine[0]}set intensity(e){this.writeLane(this._combineUniforms,"uBloomCombine",0,e)}get radius(){return this._upUniforms.uniforms.uBloomUp[0]}set radius(e){this.writeLane(this._upUniforms,"uBloomUp",0,e)}};var il=`{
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
}`,nl=`{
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
}`,Bt={name:"secretFoil",bindings:{material:{foil:"f32",foilMix:"vec4<f32>"}},textures:["foilMask"],gl:{fragment:{lobePostLighting:il}},gpu:{fragment:{lobePostLighting:nl}}},Pt={name:"windowClip",bindings:{material:{clipR0:"vec4<f32>",clipR1:"vec4<f32>",clipR2:"vec4<f32>",clipCam:"vec4<f32>",clipWin:"vec4<f32>"}},gl:{fragment:{material:`{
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
  }`}}};var as=["rx","ry","rz","tx","ty","tz"],al={root:[1.6,.62],body:[2.4,.55],chest:[3,.5],neck1:[2.6,.42],neck2:[3.2,.4],head:[4.2,.38],jaw:[7,.45],arm1:[3.4,.42],arm2:[4.2,.36],tail1:[2.2,.34],tail2:[2,.28,.22],tail3:[1.8,.24,.3],leg_b:[2.6,.4],leg_b2:[2.6,.32,.15],leg_f:[3,.4],l_arm:[2.6,.5],l_fore:[3,.45,.06],l_up:[2.8,.34,.09],l_up2:[2.6,.3,.11],l_mid:[2.6,.32,.1],l_low:[2.4,.3,.12],r_arm:[2.6,.5],r_fore:[3,.45,.06],r_up:[2.8,.34,.09],r_up2:[2.6,.3,.11],r_mid:[2.6,.32,.1],r_low:[2.4,.3,.12]};function ma(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296}}function cl(t){let e=ma(t),r=new Float32Array(256).map(()=>e()*2-1),s=o=>{let i=Math.floor(o),n=o-i,a=n*n*(3-2*n);return r[i&255]*(1-a)+r[i+1&255]*a};return o=>s(o)*.6+s(o*2.1+17)*.28+s(o*4.3+41)*.12}var ll={lin:t=>t,in:t=>t*t*t,out:t=>1-Math.pow(1-t,3),io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};function da(t,e){if(e<=t[0][0])return t[0][1];for(let r=1;r<t.length;r++){let[s,o,i="io"]=t[r];if(e<=s){let[n,a]=t[r-1];return a+(o-a)*ll[i]((e-n)/(s-n||1))}}return t[t.length-1][1]}var fa={roar(t,e){let r=.4+t()*.15,s=r+.18,o=s+.7+t()*.5,i=o+.9;return{dur:i,keys:{"neck1.rx":[[0,0],[r,-.1*e,"in"],[s,.16*e,"out"],[o,.12*e],[i,0,"io"]],"neck1.tz":[[0,0],[r,-.06*e,"in"],[s,.24*e,"out"],[o,.18*e],[i,0,"io"]],"neck1.rz":[[0,0],[r,-.08*e,"in"],[s,.1*e,"out"],[o,.08*e],[i,0,"io"]],"neck2.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[o,.08*e],[i,0]],"head.rx":[[0,0],[r,-.08*e,"in"],[s,.1*e,"out"],[o,.06*e],[i,0]],"head.tz":[[0,0],[s,.08*e,"out"],[o,.06*e],[i,0]],"head.rz":[[0,0],[r,-.06*e,"in"],[s,.12*e,"out"],[o,.1*e],[i,0]],"jaw.rz":[[0,0],[r,.03,"in"],[s,-.2*e,"out"],[o,-.16*e],[i,0]],"chest.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[o,.06*e],[i,0]],"root.tz":[[0,0],[r,-.04*e,"in"],[s,.1*e,"out"],[o,.07*e],[i,0]],"arm1.rz":[[0,0],[r,.1*e,"in"],[s,-.18*e,"out"],[o,-.12*e],[i,0]],"arm1.rx":[[0,0],[s,.25*e,"out"],[o,.2*e],[i,0]],"l_arm.rz":[[0,0],[r,-.12*e,"in"],[s,.1*e,"out"],[i,0]],"r_arm.rz":[[0,0],[r,.12*e,"in"],[s,-.1*e,"out"],[i,0]],"l_arm.ry":[[0,0],[s,.25*e,"out"],[o,.2*e],[i,0]],"r_arm.ry":[[0,0],[s,-.25*e,"out"],[o,-.2*e],[i,0]]},glow:[[0,0],[r,.2],[s,1,"out"],[o,.8],[i,0]],tremor:[s,o,.025*e],shake:[[s,.5*e]]}},flap(t,e){let r=2+Math.floor(t()*3),s=.62+t()*.25,o={},i=[],n=(c,h)=>(o[c]||=[[0,0]]).push(h);for(let c=0;c<r;c++){let h=.1+c*s,u=h+s*.55,l=h+s,d=e*(1-c*.08);n("l_arm.rz",[u,-.4*d,"io"]),n("l_arm.rz",[l,.3*d,"out"]),n("r_arm.rz",[u,.4*d,"io"]),n("r_arm.rz",[l,-.3*d,"out"]),n("l_fore.rz",[u,-.14*d,"io"]),n("l_fore.rz",[l,.16*d,"out"]),n("r_fore.rz",[u,.14*d,"io"]),n("r_fore.rz",[l,-.16*d,"out"]),n("l_arm.ry",[u,-.25*d,"io"]),n("l_arm.ry",[l,.4*d,"out"]),n("r_arm.ry",[u,.25*d,"io"]),n("r_arm.ry",[l,-.4*d,"out"]),n("root.ty",[u,-.03*d,"io"]),n("root.ty",[l+.08,.05*d,"out"]),n("chest.rx",[u,-.05*d]),n("chest.rx",[l,.06*d,"out"]),i.push([u+s*.2,"root.ty",.25*d])}let a=.1+r*s;for(let c of Object.keys(o))o[c].push([a+.7,0,"io"]);return{dur:a+.8,keys:o,impulses:i}},lunge(t,e){let r=.32+t()*.1,s=r+.2,o=s+.5+t()*.5,i=o+1.1;return{dur:i,keys:{"root.tz":[[0,0],[r,-.1*e,"in"],[s,.62*e,"out"],[o,.52*e],[i,0,"io"]],"root.ty":[[0,0],[r,-.05*e,"in"],[s,.06*e,"out"],[o,.04*e],[i,0]],"root.rx":[[0,0],[r,-.08*e,"in"],[s,.12*e,"out"],[o,.08*e],[i,0]],"neck1.rx":[[0,0],[r,-.15*e,"in"],[s,.16*e,"out"],[o,.12*e],[i,0]],"neck1.tz":[[0,0],[r,-.06*e,"in"],[s,.14*e,"out"],[o,.1*e],[i,0]],"head.rx":[[0,0],[r,-.06*e,"in"],[s,.1*e,"out"],[o,.08*e],[i,0]],"jaw.rz":[[0,0],[s,-.22*e,"out"],[o,-.12*e],[i,0]],"arm1.rx":[[0,0],[r,-.2*e,"in"],[s,.55*e,"out"],[o,.45*e],[i,0]],"arm2.rx":[[0,0],[s,.35*e,"out"],[o,.25*e],[i,0]],"arm1.rz":[[0,0],[r,.15*e,"in"],[s,-.2*e,"out"],[i,0]],"l_arm.ry":[[0,0],[r,-.4*e,"in"],[s,.55*e,"out"],[o,.4*e],[i,0]],"r_arm.ry":[[0,0],[r,.4*e,"in"],[s,-.55*e,"out"],[o,-.4*e],[i,0]],"l_arm.rz":[[0,0],[r,-.2*e,"in"],[s,.15*e,"out"],[i,0]],"r_arm.rz":[[0,0],[r,.2*e,"in"],[s,-.15*e,"out"],[i,0]],"tail1.ry":[[0,0],[s,-.3*e,"out"],[i,0]]},glow:[[0,0],[s,.8,"out"],[o,.5],[i,0]],shake:[[s,.8*e]]}},summon(t,e){let o={},i=(n,...a)=>(o[n]||=[[0,0]]).push(...a);i("root.ty",[.35,-.05,"in"],[.63,.08,"out"],[.63+.6,.02],[2.2,0]),i("root.rx",[.35,-.12,"in"],[.63,.1,"out"],[2.2,0]),i("neck1.rx",[.35,-.12,"in"],[.63+.1,.15,"out"],[2.2,0]);for(let[n,a,c]of[["l_arm","l_fore",-1],["r_arm","r_fore",1]])i(`${n}.rz`,[.35,.4*c,"in"],[.63,-.35*c,"out"],[.63+.35,.3*c],[.63+.6,-.25*c,"out"],[.63+.95,.2*c],[.63+1.2,-.12*c,"out"],[2.2,0]),i(`${a}.rz`,[.35,.15*c,"in"],[.63,-.15*c,"out"],[.63+.35,.1*c],[.63+.6,-.1*c,"out"],[2.2,0]),i(`${n}.ry`,[.35,.3*c,"in"],[.63,-.45*c,"out"],[.63+.35,.15*c],[.63+.6,-.3*c,"out"],[.63+.95,.05*c],[2.2,0]);return{dur:2.3,keys:o,glow:[[0,0],[.63,.7,"out"],[2.2,0]],shake:[[.63,.5]],impulses:[[.63,"root.tz",1.2]]}},recall(t,e){let r={},s=(o,...i)=>(r[o]||=[[0,0]]).push(...i);for(let[o,i,n]of[["l_arm","l_fore",-1],["r_arm","r_fore",1]])s(`${o}.rz`,[.3,.45*n,"out"],[.9,.3*n],[1.5,0,"io"]),s(`${o}.ry`,[.3,.5*n,"out"],[.9,.3*n],[1.5,0,"io"]),s(`${i}.rz`,[.3,.4*n,"out"],[1.5,0,"io"]);return s("root.rx",[.3,.1,"out"],[1.5,0]),{dur:1.6,keys:r}},tail(t,e){let r=.3+t()*.15,s=r+.16,o=s+1.4,i=t()<.5?1:-1;return{dur:o,keys:{"tail1.rz":[[0,0],[r,.22*e*i,"in"],[s,-.4*e*i,"out"],[s+.5,-.1*e*i],[o,0]],"tail1.ry":[[0,0],[r,-.2*e,"in"],[s,.5*e,"out"],[o,0]],"tail2.rz":[[0,0],[s,-.2*e*i,"out"],[o,0]],"body.rz":[[0,0],[r,-.03*e*i,"in"],[s,.05*e*i,"out"],[o,0]],"leg_b.rz":[[0,0],[s,.15*e,"out"],[o,0]]}}},look(t,e){let r=(t()*2-1)*.35*e,s=(t()*2-1)*.18*e,o=.18+t()*.1,i=.8+t()*1.4;return{dur:o+i+.6,overlay:!0,keys:{"neck2.ry":[[0,0],[o,r*.5,"out"],[o+i,r*.45],[o+i+.6,0]],"head.ry":[[0,0],[o,r,"out"],[o+i,r*.9],[o+i+.6,0]],"head.rx":[[0,0],[o,s,"out"],[o+i,s],[o+i+.6,0]],"head.rz":[[0,0],[o,-r*.2,"out"],[o+i+.6,0]]}}},claw(t,e){let r=.3+t()*.1,s=r+.12,o=s+1;return{dur:o,keys:{"arm1.rz":[[0,0],[r,.35*e,"in"],[s,-.4*e,"out"],[o,0]],"arm1.rx":[[0,0],[r,-.1*e,"in"],[s,.45*e,"out"],[s+.3,.3*e],[o,0]],"arm2.rz":[[0,0],[r,.2*e,"in"],[s,-.3*e,"out"],[o,0]],"chest.rz":[[0,0],[r,.03*e],[s,-.05*e,"out"],[o,0]],"neck1.rx":[[0,0],[s,.12*e,"out"],[o,0]]},shake:[[s,.25*e]]}}},cs={roar:2,flap:3.5,tail:2,look:2.5,claw:1.5,lunge:1},gr=class{constructor(e,r=1,s={}){this.skel=e,this.r=ma(r),this.t=0,this.active=[],this.last=null,this.next=.6+this.r()*1.2,this.nextLook=2+this.r()*3,this.glow=0,this.shake={x:0,y:0,vx:0,vy:0},this.pointer=null,this.external=null,this.noise=as.map((o,i)=>cl(r*7+i)),this.s={};for(let o of e.bones){let[i,n,a=0]=al[o.id]||[3,.5];this.s[o.id]={w:2*Math.PI*i,z:n,drag:a,x:new Float32Array(6),v:new Float32Array(6),tgt:new Float32Array(6)}}this.log=[],this.auto=s.auto??!0,this.mode="in"}trigger(e,r=.8+this.r()*.45,s=.85+this.r()*.3){let o=fa[e](this.r,r);this.active.push({name:e,a:o,t0:this.t,speed:s}),o.overlay||(this.last=e),this.log.push([+this.t.toFixed(2),e,+r.toFixed(2)]);for(let[i,n]of o.shake||[])o.shakeAt=(o.shakeAt||[]).concat([[i,n]]);return o}busy(){return this.active.some(e=>!e.a.overlay)}schedule(){if(!(!this.auto||this.mode!=="out")){if(this.t>=this.next&&!this.busy()){let e=Object.keys(cs).filter(n=>n!==this.last&&n!=="look"),r=e.reduce((n,a)=>n+cs[a],0),s=this.r()*r,o=e[0];for(let n of e)if(s-=cs[n],s<=0){o=n;break}let i=this.trigger(o);this.next=this.t+i.dur/.9+.6+this.r()*2.6}this.t>=this.nextLook&&(this.active.some(e=>e.name==="look")||this.trigger("look"),this.nextLook=this.t+2.5+this.r()*4)}}poke(){this.toggle()}toggle(){this.active=[],this.mode==="in"?(this.mode="out",this.trigger("summon",1,1),this.next=this.t+2.8+this.r()*1.2,this.nextLook=this.t+3+this.r()*2):(this.mode="in",this.trigger("recall",1,1))}step(e){let r=Math.max(1,Math.ceil(e/.008333333333333333)),s=e/r;for(let o=0;o<r;o++)this.tick(s);this.apply()}tick(e){this.t+=e,this.schedule();let r=this.t,s=this.s,o=this.noise;for(let m in s)s[m].tgt.fill(0);let i=this.mode==="out";this.k=(this.k??0)+((i?1:0)-(this.k??0))*Math.min(1,e*1.5);let n=.2+.8*this.k;i&&(s.root.tgt[5]+=.95,s.root.tgt[4]+=.16,s.root.tgt[0]+=.06,s.l_arm.tgt[1]+=.12,s.r_arm.tgt[1]-=.12);let a=o[4](r*.35+3);s.root.tgt[4]+=n*(.025*Math.sin(r*2.3+a*2)+.012*a),s.root.tgt[0]+=n*.03*o[0](r*.2),s.root.tgt[1]+=n*.06*o[1](r*.17),s.chest.tgt[0]+=.02*Math.sin(r*1.9),s.neck1.tgt[0]+=n*.05*o[2](r*.3+5),s.neck2.tgt[1]+=n*.08*o[3](r*.25+9),s.head.tgt[0]+=n*.05*o[5](r*.4+1),s.head.tgt[2]+=n*.04*o[2](r*.33+20);let c=Math.sin(r*2.3+a*2);s.l_arm.tgt[2]+=-.16*n*c,s.r_arm.tgt[2]+=.16*n*c,s.l_arm.tgt[1]+=.2*n*c,s.r_arm.tgt[1]+=-.2*n*c,s.l_fore.tgt[2]+=-.08*n*c,s.r_fore.tgt[2]+=.08*n*c,s.tail1.tgt[2]+=n*.08*o[1](r*.3+11),s.tail1.tgt[1]+=n*.14*o[3](r*.23+2),this.pointer&&i&&(s.head.tgt[1]+=this.pointer[0]*.25,s.neck2.tgt[0]+=-this.pointer[1]*.12);let h=0;this.active=this.active.filter(m=>{let f=(r-m.t0)*m.speed,p=m.a;if(f>p.dur)return!1;for(let x in p.keys){let[_,v]=x.split(".");s[_].tgt[as.indexOf(v)]+=da(p.keys[x],f)}if(p.glow&&(h=Math.max(h,da(p.glow,f))),p.tremor&&f>p.tremor[0]&&f<p.tremor[1]&&(s.head.tgt[2]+=p.tremor[2]*Math.sin(f*150)*(1-(f-p.tremor[0])/(p.tremor[1]-p.tremor[0])),s.neck2.tgt[0]+=p.tremor[2]*.6*Math.sin(f*131+1)),p.impulses){for(let x of p.impulses)if(!x.done&&f>=x[0]){x.done=!0;let[_,v]=x[1].split(".");s[_].v[as.indexOf(v)]+=x[2]}}if(p.shakeAt){for(let x of p.shakeAt)if(!x.done&&f>=x[0]){x.done=!0;let _=this.r()*Math.PI*2;this.shake.vx+=Math.cos(_)*x[1],this.shake.vy+=Math.sin(_)*x[1]}}return!0}),this.glow+=(h-this.glow)*Math.min(1,e*10);for(let m of this.skel.bones){let f=s[m.id];if(f.drag&&m.p){let p=s[m.p.id].v;f.tgt[0]-=f.drag*p[0],f.tgt[1]-=f.drag*p[1],f.tgt[2]-=f.drag*p[2]}(m.id==="tail1"||m.id==="l_up"||m.id==="r_up"||m.id==="l_mid"||m.id==="r_mid")&&(f.tgt[0]-=.5*s.root.v[4]+.3*s.root.v[5]);for(let p=0;p<6;p++){let x=f.w*f.w*(f.tgt[p]-f.x[p])-2*f.z*f.w*f.v[p];f.v[p]+=x*e,f.x[p]+=f.v[p]*e}}let u=900,l=18,d=this.shake;d.vx+=(-u*d.x-l*d.vx)*e,d.vy+=(-u*d.y-l*d.vy)*e,d.x+=d.vx*e,d.y+=d.vy*e}apply(){let e=this.external;for(let r of this.skel.bones){let s=this.s[r.id].x;if(r.rx=s[0],r.ry=s[1],r.rz=s[2],r.tx=s[3],r.ty=s[4],r.tz=s[5],e&&e[r.id]){let o=e[r.id];r.rz=o.rz+s[2]*.25,r.tx=o.tx,r.ty=o.ty+(r.id==="root"?s[4]:0),(r.id==="l_arm"||r.id==="r_arm")&&(r.ry+=o.rz*1.1)}}this.skel.byId.chest.sc=1+.01*Math.sin(this.t*1.9)}},yx=Object.keys(fa);var hl=[["root",null,[650,860],[650,780]],["body","root",[520,939],[677,678]],["chest","body",[677,678],[703,548]],["neck1","chest",[690,561],[611,417]],["neck2","neck1",[611,417],[637,319]],["head","neck2",[637,319],[989,170]],["jaw","head",[748,326],[976,352]],["arm1","chest",[807,652],[911,822]],["arm2","arm1",[911,822],[1106,743]],["tail1","body",[416,861],[208,848]],["tail2","tail1",[208,848],[65,900]],["tail3","tail2",[65,900],[65,1030]],["leg_b","body",[325,965],[195,1095]],["leg_b2","leg_b",[195,1095],[65,1213]],["leg_f","body",[520,1e3],[535,1180]],["l_arm","chest",[497,644],[430,450]],["l_fore","l_arm",[430,450],[372,250]],["l_up","l_fore",[372,250],[-30,-70]],["l_up2","l_up",[-30,-70],[-430,-380]],["l_mid","l_fore",[372,250],[-390,320]],["l_low","l_fore",[372,250],[72,694]],["r_arm","chest",[840,590],[950,380]],["r_fore","r_arm",[950,380],[1060,185]],["r_up","r_fore",[1060,185],[1330,110]],["r_up2","r_up",[1330,110],[1600,65]],["r_mid","r_fore",[1060,185],[1222,494]],["r_low","r_fore",[1041,261],[1028,600]]],hs=[{id:"wing_far",z:-.34,root:[840,590],rootZ:.03,reach:520,relief:.1,bones:["r_arm","r_fore","r_up","r_up2","r_mid","r_low"],rough:.55},{id:"wing_near",z:-.16,root:[497,644],rootZ:.04,reach:560,relief:.1,bones:["l_arm","l_fore","l_up","l_up2","l_mid","l_low"],rough:.55},{id:"tail",z:-.03,relief:.14,bones:["body","tail1","tail2","tail3","leg_b","leg_b2"],rough:.4},{id:"leg",z:.02,relief:.1,bones:["body","leg_f"],rough:.4},{id:"torso",z:.07,relief:.16,bones:["body","chest"],rough:.38},{id:"neck",z:.17,relief:.14,bones:["chest","neck1","neck2","head","jaw"],rough:.35},{id:"arm",z:.26,relief:.12,bones:["chest","arm1","arm2"],rough:.38}],yr=2,kt=7.3,_r=t=>(kt-t)/kt;function _a(t,e,r){if(!t.root)return t.z;let s=Math.hypot(e-t.root[0],r-t.root[1])/t.reach,o=Math.min(1,s),i=o*o*(3-2*o);return t.rootZ+(t.z-t.rootZ)*i}var qe=13,pa=95,ga=-.05;function xa(t){let[e,r]=t.card,[s,o,i,n]=t.art_rect,a=yr/e,c=r*a,[h,u]=t.offset||[0,0];return{s:a,H:c,aw:i,ah:n,ox:h,oy:u,full:!!t.space,x:l=>(s+l-e/2)*a,y:l=>(r/2-o-l)*a,artRect:[(s-e/2)*a,(r/2-o)*a,i*a,n*a]}}function ul(t,e,r,s){let o=Math.cos(t),i=Math.sin(t),n=Math.cos(e),a=Math.sin(e),c=Math.cos(r),h=Math.sin(r);return s[0]=c*n,s[1]=c*a*i-h*o,s[2]=c*a*o+h*i,s[3]=h*n,s[4]=h*a*i+c*o,s[5]=h*a*o-c*i,s[6]=-a,s[7]=n*i,s[8]=n*o,s}function dl(t,e,r){let s=t.r,o=e.r,i=r.r;for(let n=0;n<3;n++)for(let a=0;a<3;a++)i[n*3+a]=s[n*3]*o[a]+s[n*3+1]*o[3+a]+s[n*3+2]*o[6+a];for(let n=0;n<3;n++)r.t[n]=s[n*3]*e.t[0]+s[n*3+1]*e.t[1]+s[n*3+2]*e.t[2]+t.t[n];return r}var ls=()=>({r:new Float32Array([1,0,0,0,1,0,0,0,1]),t:new Float32Array(3)}),xr=class{constructor(e){this.bones=hl.map(([r,s,o,i])=>{let n=hs.find(d=>d.bones.includes(r)),[a,c]=o,[h,u]=i,l=n?_a(n,a,c):.05;return{id:r,parent:s,headPx:[a,c],tailPx:[h,u],pivot:[e.x(a)*_r(l),e.y(c)*_r(l),l],rx:0,ry:0,rz:0,tx:0,ty:0,tz:0,sc:1,world:ls(),local:ls()}}),this.byId=Object.fromEntries(this.bones.map(r=>[r.id,r]));for(let r of this.bones)r.p=r.parent?this.byId[r.parent]:null}reset(){for(let e of this.bones)e.rx=e.ry=e.rz=e.tx=e.ty=e.tz=0,e.sc=1}update(){let e=ls();for(let r of this.bones){let s=r.local,[o,i,n]=r.pivot;if(ul(r.rx,r.ry,r.rz,s.r),r.sc!==1)for(let a=0;a<9;a++)s.r[a]*=r.sc;s.t[0]=o+r.tx-(s.r[0]*o+s.r[1]*i+s.r[2]*n),s.t[1]=i+r.ty-(s.r[3]*o+s.r[4]*i+s.r[5]*n),s.t[2]=n+r.tz-(s.r[6]*o+s.r[7]*i+s.r[8]*n),r.p?(dl(r.p.world,s,e),r.world.r.set(e.r),r.world.t.set(e.t)):(r.world.r.set(s.r),r.world.t.set(s.t))}}};function ml(t,e,r,s){let o=s[0]-r[0],i=s[1]-r[1],n=Math.max(0,Math.min(1,((t-r[0])*o+(e-r[1])*i)/(o*o+i*i||1)));return Math.hypot(t-r[0]-n*o,e-r[1]-n*i)}function ya(t,e,r,s,o,i,n){let[a,c,h,u]=e,l=h-a,d=u-c,m=Math.ceil(l/qe),f=Math.ceil(d/qe),p=new Uint8Array(m*f);for(let D=0;D<f;D++)for(let R=0;R<m;R++){let L=0;for(let E=D*qe;E<Math.min(d,(D+1)*qe)&&!L;E+=2)for(let N=R*qe;N<Math.min(l,(R+1)*qe);N+=2)if(r[E*l+N]>40){L=1;break}p[D*m+R]=L}let x=new Uint8Array(m*f);for(let D=0;D<f;D++)for(let R=0;R<m;R++){let L=0;for(let E=-1;E<=1;E++)for(let N=-1;N<=1;N++){let Z=R+N,ae=D+E;Z>=0&&ae>=0&&Z<m&&ae<f&&p[ae*m+Z]&&(L=1)}x[D*m+R]=L}let _=new Int32Array((m+1)*(f+1)).fill(-1),v=0;for(let D=0;D<f;D++)for(let R=0;R<m;R++)if(x[D*m+R])for(let[L,E]of[[R,D],[R+1,D],[R,D+1],[R+1,D+1]])_[E*(m+1)+L]<0&&(_[E*(m+1)+L]=v++);let b=new Float32Array(v*3),y=new Float32Array(v*3),T=new Float32Array(v*2),w=new Float32Array(v),M=t.bones.map(D=>n.byId[D]),B=Math.min(3,M.length),g=new Uint8Array(v*B),C=new Float32Array(v*B),S=(D,R)=>s[Math.min(d-1,Math.max(0,Math.round(R)))*l+Math.min(l-1,Math.max(0,Math.round(D)))]/255,k=(D,R)=>_a(t,a+D-i.ox,c+R-i.oy)+t.relief*(S(D,R)-o);for(let D=0;D<=f;D++)for(let R=0;R<=m;R++){let L=_[D*(m+1)+R];if(L<0)continue;let E=Math.min(l,R*qe),N=Math.min(d,D*qe),Z=a+E-i.ox,ae=c+N-i.oy,Ze=i.full?pa:Math.min(Z,ae,i.aw-Z,i.ah-ae),z=Math.max(0,Math.min(1,Ze/pa)),ie=z*z*(3-2*z),re=k(E,N);re=Math.min(re,ga+(re-ga)*ie),b[L*3]=i.x(Z)*_r(re),b[L*3+1]=i.y(ae)*_r(re),b[L*3+2]=re,w[L]=1-ie,T[L*2]=E/l,T[L*2+1]=N/d;let se=6,ce=(k(E+se,N)-k(E-se,N))/(2*se*i.s),I=-(k(E,N+se)-k(E,N-se))/(2*se*i.s),F=1/Math.hypot(ce,I,1);y[L*3]=-ce*F,y[L*3+1]=-I*F,y[L*3+2]=F;let G=M.map((O,K)=>[K,Math.pow(1/(ml(Z,ae,O.headPx,O.tailPx)+35),4)]);G.sort((O,K)=>K[1]-O[1]);let j=0;for(let O=0;O<B;O++)j+=G[O][1];for(let O=0;O<B;O++)g[L*B+O]=G[O][0],C[L*B+O]=G[O][1]/j}let P=[];for(let D=0;D<f;D++)for(let R=0;R<m;R++)if(x[D*m+R]){let L=_[D*(m+1)+R],E=_[D*(m+1)+R+1],N=_[(D+1)*(m+1)+R],Z=_[(D+1)*(m+1)+R+1];P.push(L,N,E,E,N,Z)}return{rest:b,nrm:y,uvs:T,pin:w,wIdx:g,wVal:C,K:B,bones:M,indices:new Uint32Array(P),count:v}}function va(t,e,r){let{rest:s,nrm:o,pin:i,wIdx:n,wVal:a,K:c,bones:h,count:u}=t;for(let l=0;l<u;l++){let d=s[l*3],m=s[l*3+1],f=s[l*3+2],p=o[l*3],x=o[l*3+1],_=o[l*3+2],v=0,b=0,y=0,T=0,w=0,M=0;for(let C=0;C<c;C++){let S=a[l*c+C];if(S<.001)continue;let k=h[n[l*c+C]].world,P=k.r,D=k.t;v+=S*(P[0]*d+P[1]*m+P[2]*f+D[0]),b+=S*(P[3]*d+P[4]*m+P[5]*f+D[1]),y+=S*(P[6]*d+P[7]*m+P[8]*f+D[2]),T+=S*(P[0]*p+P[1]*x+P[2]*_),w+=S*(P[3]*p+P[4]*x+P[5]*_),M+=S*(P[6]*p+P[7]*x+P[8]*_)}let B=i[l];if(B>0){let C=Math.min(1,B*2.5);v+=(d-v)*B,b+=(m-b)*B,y+=(f-y)*C,T+=(p-T)*B,w+=(x-w)*B,M+=(_-M)*B}let g=1/(Math.hypot(T,w,M)||1);e[l*3]=v,e[l*3+1]=b,e[l*3+2]=y,r[l*3]=T*g,r[l*3+1]=w*g,r[l*3+2]=M*g}}var Ke=new URLSearchParams(location.search),Ca=Ke.get("card")||"blue-eyes-white-dragon",Da=`../../cards/jobs/${Ca}/`,mt=`${Da}layers/pixi3d/`,us=Ke.has("capture"),Pe=.6,ba=Math.PI/180,fl=Number(new URLSearchParams(location.search).get("self"))||.1,pl={name:"dragonEye",bindings:{material:{eye:"vec4<f32>",eyeColor:"vec4<f32>"}},gl:{fragment:{material:`{
    float d = length((vUV - material.eye.xy) * vec2(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}},gpu:{fragment:{material:`{
    let d = length((input.vUV - material.eye.xy) * vec2<f32>(1., material.eyeColor.w)) / material.eye.z;
    emissive += material.eyeColor.rgb * material.eye.w * exp(-d * d * 2.);
  }`}}};function wa(t){return new Promise((e,r)=>{let s=new Image;s.onload=()=>{let o=document.createElement("canvas");o.width=s.width,o.height=s.height;let i=o.getContext("2d",{willReadFrequently:!0});i.drawImage(s,0,0);let n=i.getImageData(0,0,s.width,s.height).data;e({w:s.width,h:s.height,d:n})},s.onerror=()=>r(new Error("load "+t)),s.src=t})}var Ta=(t,e)=>{let r=new Uint8Array(t.w*t.h);for(let s=0;s<r.length;s++)r[s]=t.d[s*4+e];return r};async function gl(){let t=document.getElementById("stage"),e=await fetch(mt+"layers.json").then(I=>{if(!I.ok)throw new Error("\u7F3A\u5C11\u5206\u5C42\uFF1Apython3 pipeline/pixi3d_layers.py");return I.json()}),r=xa(e),s=Number(Ke.get("dpr"))||Math.min(2,devicePixelRatio||1),o=new bs;await o.init({preference:Ke.get("renderer")||"webgpu",resizeTo:t,antialias:!0,backgroundAlpha:0,resolution:s,autoDensity:!0,autoStart:!us}),t.appendChild(o.canvas),document.body.dataset.renderer=o.renderer.name;let i=new ns({intensity:.7,radius:.55}),n=new It({autoResize:!0,shadowQuality:"high",shadowFilter:"pcf-high",passes:[i],environment:{skyColor:14673663,groundColor:2893368,intensity:.95}});o.stage.addChild(n);let a=n.camera;a.fov=28,a.position.set(0,0,kt),a.lookAt({x:0,y:0,z:0});let c=new He({color:16774114,intensity:2.7,castShadow:!0,shadow:{bias:.002,normalBias:.02}});c.position.set(-2.6,3.4,6),c.lookAt({x:0,y:0,z:0});let h=new He({color:10467583,intensity:1.3});h.position.set(5,1.5,1.2),h.lookAt({x:0,y:0,z:0}),n.root.addChild(c,h);let u=new U;n.root.addChild(u);let l=I=>Ts.load(I),d=(Ke.get("finish")||"secret")==="secret",[m,f,p,x]=await Promise.all(["face.png","../fx.png","../background.png","bg_n.png"].map(I=>l(mt+I))),_=new fe({baseColorTexture:m,alphaMode:"mask",roughness:.42,metallic:.35,extraBits:[Bt]});_.textures.foilMask=f,_.data.foilMix=[1,1,.35,r.H/yr];let v=new J({geometry:new Ct({width:yr,height:r.H,flipV:!0}),material:_,castShadow:!1});u.addChild(v);let[b,y,T,w]=r.artRect,M=b+T/2,B=y-w/2,g=new fe({baseColor:2763318,roughness:.85,metallic:0,extraBits:[Pt]}),C=(I,F,G,j)=>u.addChild(new J({geometry:new Ct({width:I,height:F}),material:g,position:G,rotation:j,castShadow:!1}));C(Pe,w,{x:b,y:B,z:-Pe/2},{x:0,y:Math.PI/2,z:0}),C(Pe,w,{x:b+T,y:B,z:-Pe/2},{x:0,y:-Math.PI/2,z:0}),C(T,Pe,{x:M,y,z:-Pe/2},{x:Math.PI/2,y:0,z:0}),C(T,Pe,{x:M,y:y-w,z:-Pe/2},{x:-Math.PI/2,y:0,z:0});let S=new fe({baseColorTexture:p,normalTexture:x,roughness:.75,emissive:{texture:p,color:16777215,strength:.5},extraBits:[Bt,Pt]});S.data.foilMix=[.34,.33,.33,w/T];let k=new J({geometry:new Ct({width:T,height:w,flipV:!0}),material:S,position:{x:M,y:B,z:-Pe},castShadow:!1});u.addChild(k);let P=new xr(r),D=new gr(P,Number(Ke.get("seed"))||Math.random()*1e9|0),R=[],L=new fe({alphaMode:"mask",alpha:0,doubleSided:!0});for(let I of hs){let F=e.planes.find(tt=>tt.id===I.id),[G,j,O,K]=await Promise.all([l(`${mt}${I.id}.png`),l(`${mt}${I.id}_n.png`),wa(`${mt}${I.id}.png`),wa(`${mt}${I.id}_d.png`)]),X=ya(I,F.box,Ta(O,3),Ta(K,0),F.depth_mean,r,P),ne=new $({positions:Float32Array.from(X.rest),normals:Float32Array.from(X.nrm),uvs:X.uvs,indices:X.indices,dynamic:!0,quantizeNormals:!1}),Je=I.id==="neck",_e=new fe({baseColorTexture:G,normalTexture:j,normalScale:.8,alphaMode:"blend",doubleSided:!0,roughness:I.rough,metallic:.1,emissive:{texture:G,color:16777215,strength:fl},extraBits:Je?[Bt,Pt,pl]:[Bt,Pt]}),et=new J({geometry:ne,material:L,castShadow:!0,receiveShadow:!1});if(u.addChild(et),_e.data.foilMix=[.34,.33,.33,1],Je&&e.eye){let[tt,Rt,pt]=e.eye,[ke,vr,br,ds]=F.box;_e.data.eye=[(tt-ke)/(br-ke),(Rt-vr)/(ds-vr),pt/(br-ke),0],_e.data.eyeColor=[1.6,.45,1.8,(ds-vr)/(br-ke)]}let ft=new J({geometry:ne,material:_e,castShadow:!1,receiveShadow:!0});u.addChild(ft),R.push({p:I,pl:X,geometry:ne,mat:_e,mesh:ft})}window.__verts=R.reduce((I,F)=>I+F.pl.count,0);let E=R.find(I=>I.p.id==="neck").mat,N=[g,S,...R.map(I=>I.mat)],Z=[b,y,b+T,y-w],ae=()=>{let I=u.getGlobalTransform?u.getGlobalTransform():u.worldTransform,F=I.elements??I.data??I,G=[F[0],F[1],F[2],0],j=[F[4],F[5],F[6],0],O=[F[8],F[9],F[10],0],K=a.position,X=[G[0]*K.x+G[1]*K.y+G[2]*K.z,j[0]*K.x+j[1]*K.y+j[2]*K.z,O[0]*K.x+O[1]*K.y+O[2]*K.z,0];for(let ne of N)ne.data.clipR0=G,ne.data.clipR1=j,ne.data.clipR2=O,ne.data.clipCam=X,ne.data.clipWin=Z},Ze=I=>{_.data.foil=I?.75:0,S.data.foil=I?.55:0;for(let F of R)F.mat.data.foil=0;document.querySelectorAll("[data-finish]").forEach(F=>F.setAttribute("aria-pressed",String(F.dataset.finish==="secret"===I)))};if(Ze(d),document.querySelectorAll("[data-finish]").forEach(I=>I.addEventListener("click",()=>Ze(I.dataset.finish==="secret"))),Ke.get("spine")==="1")try{let{createSpineDriver:I}=await import(new URL("../src/spine-driver.js",import.meta.url).href);D.spine=await I(Da,Ca,r,D),document.body.dataset.spine="1"}catch(I){console.warn("Spine unavailable, own skeleton only:",I.message),document.body.dataset.spine="missing"}let z={x:0,y:0,tx:0,ty:0},ie=Ke.get("pose")?.split(",").map(Number),re=-1e9;t.addEventListener("pointermove",I=>{let F=t.getBoundingClientRect(),G=(I.clientX-F.left)/F.width*2-1,j=(I.clientY-F.top)/F.height*2-1;z.ty=G*24,z.tx=j*16,re=performance.now(),D.pointer=[G,j]}),t.addEventListener("pointerleave",()=>{D.pointer=null}),t.addEventListener("click",()=>D.poke());let se=window.__prof={ms:0,verts:0},ce=(I,F)=>{let G=performance.now();!ie&&!us&&F-re>2500&&(z.tx=Math.sin(F/1500)*8,z.ty=Math.sin(F/2100)*18);let j=1-Math.exp(-I*7);z.x+=(z.tx-z.x)*j,z.y+=(z.ty-z.y)*j,u.rotation.set(z.x*ba,z.y*ba,0),D.spine?.update(I),D.step(I),P.update();for(let X of R)va(X.pl,X.geometry.positions,X.geometry.normals),X.geometry.attributes.aPosition.buffer.update(),X.geometry.attributes.aNormal.buffer.update();se.ms+=(performance.now()-G-se.ms)*.05;let O=E.data.eye;O&&(E.data.eye=[O[0],O[1],O[2],.4+D.glow*3.2]),a.position.set(D.shake.x*.03,D.shake.y*.03,kt),ae();let K=D.t;c.position.set(-2.6+Math.sin(K*.23)*1.2,3.4+Math.cos(K*.17)*.6,6),c.lookAt({x:0,y:0,z:0})};ie&&(z.x=z.tx=ie[0],z.y=z.ty=ie[1]),us?(window.cap={motion:D,rot:z,step(I,F=1){for(let G=0;G<F;G++)ce(I,0);o.render()},setRot(I,F){z.x=z.tx=I,z.y=z.ty=F},poke:()=>D.poke(),trigger:(I,F)=>D.trigger(I,F,1),auto(I){D.auto=I}},ce(0,0),o.render(),window.captureReady=!0):o.ticker.add(I=>ce(Math.min(I.deltaMS,50)/1e3,performance.now())),window.__fps={frames:0,t0:performance.now()},o.ticker.add(()=>{window.__fps.frames++})}gl().catch(t=>{console.error(t),document.getElementById("err").textContent=t.message,window.captureError=t.message});
